// Events, run as production runs them: the Worker's bundle in workerd (test/harness.ts), with a local D1 and Cloudflare
// Access played for the threads' application. What it holds: any thread can be an event, set by the owner from his own
// page and by the sync, the whole of it at once (where it stands, whether he goes, who of us goes), and his and the
// sync's every shape of a thread says it (`event`, null while it is none: a thread's call, a tab's rows, a
// collection's read). A goer named rather than numbered is always someone new, made only when the write is kept; a
// number nobody has refuses the whole write and makes nobody. An event never moves its thread: the status and when it
// last moved stay, and only its last activity is stamped. Each change is one `event-set` line of his own, naming what
// it was and what it is. The room answers today, the Events collection by its name, every event with its rank there,
// past ones only within 90 days, and the open threads in the collection with no state. Malformed calls, clearing a
// thread that is none and a number nobody has are refused and nothing is written. The calls are the owner's and the
// sync's: an invited person is refused before anything is read, the owner's writes come only from his own page, signed
// out nobody gets in, and an invited person never reads an event, in a thread, their list, a collection shared with
// them or its history; nor does a stranger reading a public thread, a public collection or an ask.

import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { addDays, todayIn } from "../site/app/reminders.js";
import { THREADS, startHarness, type Harness } from "./harness.ts";

const MEERA = "meera@example.com";
const QUESTIONS = '<!doctype html><p data-thread-question="stood-out">What stood out?</p>';

let harness: Harness;

beforeAll(async () => {
  harness = await startHarness();
});
afterAll(async () => {
  await harness.dispose();
});
beforeEach(async () => {
  await harness.reset();
});

type Who = "owner" | "sync" | { readonly email: string };

function token(as: Who): string {
  if (as === "owner") return harness.access.token(harness.access.ownerClaims());
  if (as === "sync") return harness.access.token(harness.access.syncClaims());
  return harness.access.token(harness.access.memberClaims(as.email));
}

/** A call under /threads/api/, by its path after that: a GET with no body, else a POST from the site's own page unless `origin` says otherwise. */
async function call(path: string, request: { as?: Who; body?: unknown; origin?: string | null } = {}): Promise<Response> {
  const headers: Record<string, string> = { "Cf-Access-Jwt-Assertion": token(request.as ?? "owner") };
  if (request.body === undefined) return harness.fetch(`${THREADS}/threads/api${path}`, { headers });
  headers["Content-Type"] = "application/json";
  if (request.origin !== null) headers.Origin = request.origin ?? THREADS;
  return harness.fetch(`${THREADS}/threads/api${path}`, { method: "POST", headers, body: new TextEncoder().encode(JSON.stringify(request.body)) });
}

async function answer<T>(response: Response, status = 200): Promise<T> {
  const text = await response.text();
  expect([response.status, text]).toEqual([status, expect.any(String)]);
  return JSON.parse(text) as T;
}

async function reasonOf(response: Response): Promise<[number, string]> {
  return [response.status, ((await response.json()) as { reason: string }).reason];
}

/** A few milliseconds, so two writes never share a timestamp. */
async function tick(): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 5));
}

async function count(sql: string, ...values: unknown[]): Promise<number> {
  return (await (await harness.db()).prepare(sql).bind(...values).first<{ n: number }>())?.n ?? 0;
}

let refs = 0;
/** A thread the sync adds; answers its number. */
async function thread(fields: Record<string, unknown> = {}): Promise<number> {
  refs += 1;
  const body = { ref: `chat:events-${refs}`, source: "self", title: `Event: Meetup ${refs}`, body: `Body ${refs}`, space: "stigmer", status: "received", ...fields };
  return (await answer<{ thread: { number: number } }>(await call("/threads", { as: "sync", body }), 201)).thread.number;
}

/** A person with no address, made as a meeting's attendee by name makes one; answers their number. */
async function person(name: string): Promise<number> {
  const db = await harness.db();
  const number = ((await db.prepare("SELECT COALESCE(MAX(number), 0) + 1 AS n FROM people").first<{ n: number }>())?.n ?? 1) as number;
  await db.prepare("INSERT INTO people (id, number, email, name, created_at) VALUES (?1, ?2, NULL, ?3, '2026-12-01T00:00:00.000Z')").bind(crypto.randomUUID(), number, name).run();
  return number;
}

interface Goer {
  number: number;
  name: string | null;
  photo: string | null;
}

interface Facet {
  state: string;
  self: boolean;
  goers: Goer[];
  link: string | null;
  closes: string | null;
}

interface Thread {
  number: number;
  status: string;
  event?: Facet | null;
  activityAt: string;
  movedAt: string | null;
}

interface HistoryEvent {
  type: string;
  actor: string;
  data: Record<string, unknown>;
}

/** A thread's event set as `as` sets it; answers the thread. */
async function setEvent(number: number, body: unknown, as: Who = "owner"): Promise<Thread> {
  return (await answer<{ thread: Thread }>(await call(`/threads/${number}/event`, { as, body }))).thread;
}

async function shown(number: number, as: Who = "owner"): Promise<{ thread: Thread; events: HistoryEvent[] }> {
  return answer(await call(`/threads/${number}`, { as }));
}

const CLEAR = { state: null, self: false, goers: [] };

describe("setting an event", () => {
  it("keeps the state, whether he goes and who goes, says it on the thread, its tab and a collection, and never moves the thread", async () => {
    const kiran = await person("Kiran");
    const n = await thread();
    const before = (await shown(n)).thread;
    expect(before.event).toBeNull();
    await tick();
    const set = await setEvent(n, { state: "applied", self: true, goers: [kiran] }, "sync");
    expect(set.event).toEqual({ state: "applied", self: true, goers: [{ number: kiran, name: "Kiran", photo: null }], link: null, closes: null });
    expect([set.status, set.movedAt]).toEqual([before.status, before.movedAt]);
    expect(set.activityAt > before.activityAt).toBe(true);
    const tab = await answer<{ threads: Thread[] }>(await call("/threads?tab=look"));
    expect(tab.threads.find((row) => row.number === n)?.event?.state).toBe("applied");
    const c = (await answer<{ collection: { number: number } }>(await call("/collections", { body: { name: "Events" } }), 201)).collection.number;
    await answer(await call(`/collections/${c}/threads`, { body: { add: n } }));
    const read = await answer<{ threads: Thread[] }>(await call(`/collections/${c}`));
    expect(read.threads.map((row) => row.event?.state)).toEqual(["applied"]);
  });

  it("replaces the whole of it: a goer not given is taken off, and the goers read in name order", async () => {
    const [kiran, asha, dev] = [await person("Kiran"), await person("asha"), await person("Dev")];
    const n = await thread();
    await setEvent(n, { state: "found", self: false, goers: [kiran, asha, dev] });
    expect((await shown(n)).thread.event?.goers.map((goer) => goer.name)).toEqual(["asha", "Dev", "Kiran"]);
    const after = await setEvent(n, { state: "going", self: true, goers: [dev] });
    expect(after.event).toEqual({ state: "going", self: true, goers: [{ number: dev, name: "Dev", photo: null }], link: null, closes: null });
    expect(await count("SELECT COUNT(*) AS n FROM event_goers")).toBe(1);
    // A goer is never invited: nothing opens the thread for them.
    expect(await count("SELECT COUNT(*) AS n FROM members")).toBe(0);
  });

  it("makes someone new for a name, every time, even when People holds that name already", async () => {
    await person("Kiran");
    const n = await thread();
    const set = await setEvent(n, { state: "found", self: false, goers: [{ name: "Kiran" }, { name: "Tara" }] });
    expect(set.event?.goers.map((goer) => goer.name)).toEqual(["Kiran", "Tara"]);
    expect(await count("SELECT COUNT(*) AS n FROM people WHERE name = 'Kiran'")).toBe(2);
    expect(await count("SELECT COUNT(*) AS n FROM people WHERE name = 'Tara' AND email IS NULL")).toBe(1);
  });

  it("refuses a number nobody has, making nobody and writing nothing", async () => {
    const kiran = await person("Kiran");
    const n = await thread();
    const people = await count("SELECT COUNT(*) AS n FROM people");
    const events = await count("SELECT COUNT(*) AS n FROM events");
    // The missing number is the next one a new person would get, so a name made first can't fill it.
    expect(await reasonOf(await call(`/threads/${n}/event`, { body: { state: "going", self: true, goers: [{ name: "Tara" }, kiran + 1] } }))).toEqual([404, "no-person"]);
    expect(await count("SELECT COUNT(*) AS n FROM people")).toBe(people);
    expect(await count("SELECT COUNT(*) AS n FROM events")).toBe(events);
    expect((await shown(n)).thread.event).toBeNull();
    expect(await reasonOf(await call("/threads/999/event", { body: { state: "going", self: true, goers: [{ name: "Tara" }] } }))).toEqual([404, "no-thread"]);
    expect(await count("SELECT COUNT(*) AS n FROM people")).toBe(people);
  });

  it("clears it, taking everyone off, and refuses clearing a thread that is none", async () => {
    const kiran = await person("Kiran");
    const n = await thread();
    await setEvent(n, { state: "waitlist", self: true, goers: [kiran] });
    const cleared = await setEvent(n, CLEAR, "sync");
    expect(cleared.event).toBeNull();
    expect(await count("SELECT COUNT(*) AS n FROM event_goers")).toBe(0);
    expect(await reasonOf(await call(`/threads/${n}/event`, { body: CLEAR }))).toEqual([409, "not-an-event"]);
  });

  it("writes one event-set line of his for each change, with what it was and what it is", async () => {
    const kiran = await person("Kiran");
    const n = await thread();
    await setEvent(n, { state: "found", self: false, goers: [] }, "sync");
    await setEvent(n, { state: "going", self: true, goers: [kiran] });
    await setEvent(n, CLEAR);
    const lines = (await shown(n)).events.filter((event) => event.type === "event-set");
    expect(lines.map((event) => [event.actor, event.data])).toEqual([
      ["sync", { from: null, to: { state: "found", self: false, goers: [], link: null, closes: null } }],
      ["owner", { from: { state: "found", self: false, goers: [], link: null, closes: null }, to: { state: "going", self: true, goers: [{ person: kiran, name: "Kiran" }], link: null, closes: null } }],
      ["owner", { from: { state: "going", self: true, goers: [{ person: kiran, name: "Kiran" }], link: null, closes: null }, to: null }],
    ]);
  });

  it("keeps where he registers and its last day until a write names them, takes one off with null, and clears both with it", async () => {
    const n = await thread();
    const link = "https://example.com/register?from=1";
    const set = await setEvent(n, { state: "found", self: false, goers: [], link, closes: "2026-12-23" }, "sync");
    expect([set.event?.link, set.event?.closes]).toEqual([link, "2026-12-23"]);
    // A page that knows nothing of them, as one open since before they came, leaves them.
    const applied = await setEvent(n, { state: "applied", self: true, goers: [] });
    expect([applied.event?.state, applied.event?.link, applied.event?.closes]).toEqual(["applied", link, "2026-12-23"]);
    const open = await setEvent(n, { state: "applied", self: true, goers: [], closes: null }, "sync");
    expect([open.event?.link, open.event?.closes]).toEqual([link, null]);
    const lines = (await shown(n)).events.filter((event) => event.type === "event-set").map((event) => (event.data as { to: { link: unknown; closes: unknown } }).to);
    expect(lines.map((to) => [to.link, to.closes])).toEqual([
      [link, "2026-12-23"],
      [link, "2026-12-23"],
      [link, null],
    ]);
    await setEvent(n, CLEAR);
    const again = await setEvent(n, { state: "found", self: false, goers: [] }, "sync");
    expect([again.event?.link, again.event?.closes]).toEqual([null, null]);
  });

  it("refuses every malformed call and writes nothing", async () => {
    const n = await thread();
    const events = await count("SELECT COUNT(*) AS n FROM events");
    const bad: unknown[] = [
      {},
      { state: "going", self: true },
      { state: "maybe", self: true, goers: [] },
      { state: "going", self: 1, goers: [] },
      { state: "going", self: true, goers: [0] },
      { state: "going", self: true, goers: [4, 4] },
      { state: "going", self: true, goers: [{ name: "" }] },
      { state: "going", self: true, goers: [{ name: "x".repeat(81) }] },
      { state: "going", self: true, goers: [{ name: "Asha", email: "a@example.com" }] },
      { state: "going", self: true, goers: Array.from({ length: 13 }, (_, i) => i + 1) },
      { state: null, self: true, goers: [] },
      { state: null, self: false, goers: [4] },
      { state: "going", self: true, goers: [], extra: 1 },
      { state: "found", self: false, goers: [], link: "http://example.com/register" },
      { state: "found", self: false, goers: [], link: "javascript:alert(1)" },
      { state: "found", self: false, goers: [], link: "https://me:secret@example.com/" },
      { state: "found", self: false, goers: [], link: `https://example.com/${"x".repeat(1000)}` },
      { state: "found", self: false, goers: [], link: 4 },
      { state: "found", self: false, goers: [], closes: "2026-02-30" },
      { state: "found", self: false, goers: [], closes: "2026-12-23T10:00:00+05:30" },
      { state: null, self: false, goers: [], link: null },
      { state: null, self: false, goers: [], closes: "2026-12-23" },
    ];
    for (const body of bad) expect([body, await reasonOf(await call(`/threads/${n}/event`, { body }))]).toEqual([body, [400, "event"]]);
    expect(await count("SELECT COUNT(*) AS n FROM events")).toBe(events);
  });
});

describe("the room", () => {
  it("answers today, the Events collection, each event with its rank, and the collection's threads with no state", async () => {
    const day = addDays(todayIn(Date.now()), 2);
    const [a, b, c, d, done] = [await thread(), await thread(), await thread(), await thread(), await thread({ status: "act" })];
    await answer(await call(`/threads/${a}/meeting`, { body: { when: `${day}T09:00:00+05:30`, minutes: null, where: "Hitec City" } }));
    await answer(await call(`/threads/${b}/meeting`, { body: { when: `${day}T10:30:00+05:30`, minutes: 120, where: null } }));
    for (const n of [a, b, d]) await setEvent(n, { state: "found", self: false, goers: [] });
    const events = (await answer<{ collection: { number: number } }>(await call("/collections", { body: { name: "events" } }), 201)).collection.number;
    for (const n of [b, a, c, done]) await answer(await call(`/collections/${events}/threads`, { body: { add: n } }));
    await answer(await call(`/threads/${done}`, { body: { action: "done" } }));
    const room = await answer<{ today: string; collection: number; events: (Thread & { rank: number | null; meeting: unknown })[]; unset: unknown[]; truncated: boolean }>(
      await call("/events"),
    );
    expect(room.today).toBe(todayIn(Date.now()));
    expect(room.collection).toBe(events);
    expect(room.events.map((row) => [row.number, row.rank, row.event?.state])).toEqual([
      [a, 2, "found"],
      [b, 1, "found"],
      [d, null, "found"],
    ]);
    // c has no state and is open; done has none but is closed, so it isn't asked about.
    expect(room.unset).toEqual([{ number: c, title: expect.stringMatching(/^Event: Meetup \d+$/) }]);
    expect(room.truncated).toBe(false);
  });

  it("leaves out an event past more than 90 days ago, and keeps one with no date", async () => {
    const today = todayIn(Date.now());
    const [old, recent, undated] = [await thread(), await thread(), await thread()];
    await answer(await call(`/threads/${old}/meeting`, { body: { when: addDays(today, -95), minutes: null, where: null } }));
    await answer(await call(`/threads/${recent}/meeting`, { body: { when: addDays(today, -30), minutes: null, where: null } }));
    for (const n of [old, recent, undated]) await setEvent(n, { state: "went", self: true, goers: [] });
    const room = await answer<{ collection: number | null; events: Thread[]; unset: unknown[] }>(await call("/events"));
    expect(room.collection).toBeNull();
    expect(room.events.map((row) => row.number)).toEqual([recent, undated]);
    expect(room.unset).toEqual([]);
  });

  it("is GET alone and takes no query", async () => {
    const posted = await call("/events", { body: {} });
    expect([posted.status, posted.headers.get("Allow")]).toEqual([405, "GET"]);
    expect(await reasonOf(await call("/events?since=2026-01-01"))).toEqual([400, "query"]);
    expect((await call("/events/x")).status).toBe(404);
  });
});

describe("who may", () => {
  it("refuses an invited person both calls before anything is read, even on their own thread", async () => {
    const n = await thread();
    await setEvent(n, { state: "found", self: false, goers: [] });
    await answer(await call(`/threads/${n}/people`, { body: { add: { email: MEERA, name: "Meera" } } }));
    const meera = { as: { email: MEERA } } as const;
    const events = await count("SELECT COUNT(*) AS n FROM events");
    for (const number of [n, 999]) {
      expect(await reasonOf(await call(`/threads/${number}/event`, { ...meera, body: { state: "going", self: true, goers: [] } }))).toEqual([403, "owner-only"]);
    }
    expect(await reasonOf(await call("/events", meera))).toEqual([403, "owner-only"]);
    expect(await count("SELECT COUNT(*) AS n FROM events")).toBe(events);
  });

  it("takes the owner's writes only from his own page, the sync's from anywhere, and nobody signed out", async () => {
    const n = await thread();
    expect(await reasonOf(await call(`/threads/${n}/event`, { body: { state: "found", self: false, goers: [] }, origin: "https://example.com" }))).toEqual([403, "origin"]);
    expect((await setEvent(n, { state: "found", self: false, goers: [] }, "sync")).event?.state).toBe("found");
    for (const path of [`/threads/api/threads/${n}/event`, "/threads/api/events"]) {
      const signedOut = await harness.fetch(`${THREADS}${path}`, path.endsWith("/event") ? { method: "POST", headers: { "Content-Type": "application/json", Origin: THREADS }, body: "{}" } : {});
      expect(signedOut.status).toBe(401);
    }
  });
});

describe("what others read", () => {
  it("never shows an invited person an event: not on the thread, their list, a collection shared with them or its history", async () => {
    const kiran = await person("Kiran");
    const n = await thread();
    await setEvent(n, { state: "going", self: true, goers: [kiran] });
    await answer(await call(`/threads/${n}/people`, { body: { add: { email: MEERA, name: "Meera" } } }));
    const c = (await answer<{ collection: { number: number } }>(await call("/collections", { body: { name: "Shared" } }), 201)).collection.number;
    await answer(await call(`/collections/${c}/threads`, { body: { add: n } }));
    await answer(await call(`/collections/${c}/people`, { body: { add: { email: MEERA, name: "Meera" } } }));
    const meera = { as: { email: MEERA } } as const;
    const theirs = await shown(n, meera.as);
    expect("event" in theirs.thread).toBe(false);
    expect(theirs.events.some((event) => event.type === "event-set")).toBe(false);
    for (const path of [`/threads/${n}`, "/threads", `/collections/${c}`, "/collections"]) {
      const text = await (await call(path, meera)).text();
      expect([path, /"event"|event-set|goers|Kiran/.test(text)]).toEqual([path, false]);
    }
  });

  it("never shows a stranger one: not on a public thread, a public collection or an ask", async () => {
    const kiran = await person("Kiran");
    const pub = await thread({ title: "Public" });
    await answer(await call(`/threads/${pub}`, { body: { action: "publish" } }));
    await setEvent(pub, { state: "going", self: true, goers: [kiran] });
    const key = (await shown(pub)).thread as Thread & { shareKey: string };
    const c = (await answer<{ collection: { number: number } }>(await call("/collections", { body: { name: "Open" } }), 201)).collection.number;
    await answer(await call(`/collections/${c}/threads`, { body: { add: pub } }));
    const collectionKey = (await answer<{ collection: { shareKey: string } }>(await call(`/collections/${c}`, { body: { public: true } }))).collection.shareKey;

    const asked = await thread({ title: "Asked" });
    const saved = await harness.fetch(`${THREADS}/threads/api/threads/${asked}/pages`, {
      method: "POST",
      headers: { "Content-Type": "text/html; charset=utf-8", "Cf-Access-Jwt-Assertion": token("sync") },
      body: new TextEncoder().encode(QUESTIONS),
    });
    expect(saved.status).toBe(201);
    await answer(await call(`/threads/${asked}/ask`, { as: "sync", body: { slug: "evented" } }));
    await answer(await call(`/threads/${asked}/ask`, { body: { action: "open" } }));
    await setEvent(asked, { state: "found", self: false, goers: [] });

    for (const path of [`/api/threads/${key.shareKey}`, `/api/collections/${collectionKey}`, `/api/collections/${collectionKey}/threads/${pub}`, "/api/asks/evented"]) {
      const response = await harness.fetch(`${THREADS}${path}`);
      const text = await response.text();
      expect([path, response.status, /"event"|event-set|goers|Kiran|going/.test(text)]).toEqual([path, 200, false]);
    }
  });
});
