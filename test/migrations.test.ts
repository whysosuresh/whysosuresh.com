// The migrations that move data, run on the harness's D1 as the deploy runs them: a table staged as the earlier
// migrations left it, then the next one applied. What it holds for 0006, which makes every inbox row a thread:
// every row is copied with its id, fields and status, numbered from 1 by when it arrived; each copied thread's
// history begins with a `created` event at its arrival, by the visitor or the sync, then an `imported` event
// with where it stood; the threads' list answers each row in its tab with the fields it had; and the
// next new thread is numbered after the copies. For 0007, which retires the inbox's table a deploy later: a row
// the old code added between 0006 and its deploy is copied with its history and numbered after the last thread;
// a move the old code made in that gap wins, with an `imported` event; a thread moved later on the new code
// keeps its own move; a ref a thread already holds is never kept twice; and the table is gone. For 0008, each
// thread's last activity: the latest of its arrival, its events and its comments, the inbox's copy left out. For
// 0010, the people a thread is shared with: every comment written before it is for everyone in the thread and by
// no invited person, and no one is invited. For 0012, which rebuilds `people` in place so everyone he deals with is
// a person: every person keeps their id, each address on a site note or visitor's note and each told name becomes
// one person, all numbered by age; each thread and note is linked to its person, one with no address to nobody; and
// the invitations stay joined, the foreign keys enforced, and the invited person signs in. For 0013, where a comment
// sits: every earlier comment is a general one, and a reply's parent is a comment that is there. For 0014, meetings:
// every earlier thread is no meeting and no one attends, an attendee names a thread and a person that are there, and
// is kept once per thread and person. For 0015, visitors' answers: a note still waiting for his OK is shown, every
// other comment keeps its state, no earlier comment has a visitor's key, and the answers' budget starts empty. For
// 0016, asks: every earlier thread is no ask and answers none, a slug is kept once, a response names a thread that is
// there, one DELETE clears an ask's thread with the threads that answer it, which the harness's reset relies on, and
// the asks' two budgets start empty. For 0018, the home page's feed: every earlier thread, public ones included, is
// off the home page, so nothing he made public before is listed without him, and there is no Now line. For 0019, what
// arrives from outside: it starts empty, so nothing is listed before the first hourly run, a row is a video or a
// release, its picture flag is 0 or 1 and starts at 0, an id is kept once, and the home page reads it by date. For
// 0020, the avatars' photos: nobody has a photo or has been looked up yet, he has none, a person's photo is one that
// is there, and a photo's object is kept once. For 0021, public links: every thread of his that is public gets its
// own 32-character key and keeps its number open for strangers, while a private one, one taken back, a site note made
// public by hand and an ask get neither, and no two threads share a key; the old public thread then opens by both. For
// 0022, preview cards: no thread has one yet, so every public thread's preview shows the site's card; a card names a
// thread that is there, a thread has at most one, and a card's id and object are each kept once. For 0023, collections:
// there are none yet; a name is kept once ignoring case, a thread once per collection, each row names a collection
// and a thread that are there, and a deleted collection's number is never given again. For 0024, collections shared
// with people: nobody is invited to one yet, and an invitation names a collection and a person that are there, once.
// For 0025, public collections: every collection starts private with no key, and a key is kept once. For 0026,
// distribution: it starts empty; an act's origin is kept once, its person is one that is there, and a product, a kind,
// an audience, a state, a pace or a reading outside its set is refused; a platform and a week's metric are one row each.
// For 0027, reminders: every earlier thread has none, and every reader's thread says so. For 0028, his devices' pushes:
// none is kept yet, and an endpoint is kept once. For 0029, the morning's pushes: no day is claimed yet, and a day once.
// For 0030, how to reach a person: nobody has a handle yet, a person has one per kind, a handle belongs to one person,
// and two people may share a site; who kept each is the owner or the sync, nobody else.

import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it } from "vitest";
import { SITE, THREADS, startHarness, type Harness, type Statement } from "./harness.ts";

let harness: Harness | null = null;

afterEach(async () => {
  await harness?.dispose();
  harness = null;
});

/** An inbox row as 0005 left the table. */
interface InboxRow {
  id: string;
  received_at: string;
  source: string;
  topic: string | null;
  body: string;
  name: string | null;
  email: string | null;
  status: string;
  kind: string | null;
  drop_reason: string | null;
  reply_opened_at: string | null;
  title: string | null;
  ref: string | null;
  filed_link: string | null;
  moved_at: string | null;
}

const BLANK = { topic: null, name: null, email: null, kind: null, drop_reason: null, reply_opened_at: null, title: null, ref: null, filed_link: null, moved_at: null };

/** Rows as the live inbox holds them: notes, told and own items, in every tab, two arriving at the same moment. */
const ROWS: InboxRow[] = [
  { ...BLANK, id: "00000000-0000-4000-8000-000000000003", received_at: "2026-11-03T10:00:00.000Z", source: "talk", topic: "stigmer", body: "Feedback.", name: "Asha", email: "asha@example.com", status: "act", kind: "feedback", moved_at: "2026-11-04T08:00:00.000Z" },
  { ...BLANK, id: "00000000-0000-4000-8000-000000000001", received_at: "2026-11-04T09:00:00.000Z", source: "self", topic: "other", body: "**An idea.**", status: "discuss", kind: "idea", title: "An idea", ref: "issue:stigmer/stigmer-cloud#1" },
  { ...BLANK, id: "00000000-0000-4000-8000-000000000002", received_at: "2026-11-04T09:00:00.000Z", source: "told", body: "He said so.", name: "Dev", status: "filed", kind: "feedback", title: "Try this", ref: "recorder:a:1", filed_link: "https://github.com/example/notes/issues/2", moved_at: "2026-11-04T12:00:00.000Z" },
  { ...BLANK, id: "00000000-0000-4000-8000-000000000004", received_at: "2026-11-02T07:00:00.000Z", source: "talk", topic: "videos", body: "Junk.", status: "dropped", drop_reason: "spam", reply_opened_at: "2026-11-03T00:00:00.000Z", moved_at: "2026-11-03T01:00:00.000Z" },
  { ...BLANK, id: "00000000-0000-4000-8000-000000000005", received_at: "2026-11-05T06:00:00.000Z", source: "talk", topic: "capsjump", body: "Hello.", status: "received" },
];

async function stage(rows: InboxRow[]): Promise<Harness> {
  const staged = await startHarness({ through: "0005" });
  const database = await staged.db();
  const columns = Object.keys(BLANK).concat(["id", "received_at", "source", "body", "status"]);
  if (rows.length === 0) return staged;
  await database.batch(
    rows.map((row) =>
      database
        .prepare(`INSERT INTO inbox (${columns.join(", ")}) VALUES (${columns.map((_, i) => `?${i + 1}`).join(", ")})`)
        .bind(...columns.map((column) => row[column as keyof InboxRow])),
    ),
  );
  return staged;
}

async function threadsTab(target: Harness, tab: string): Promise<{ threads: Record<string, unknown>[]; counts: Record<string, number>; next: number | null }> {
  const response = await target.fetch(`${THREADS}/threads/api/threads?tab=${tab}`, { headers: { "Cf-Access-Jwt-Assertion": target.access.token() } });
  expect(response.status).toBe(200);
  return (await response.json()) as { threads: Record<string, unknown>[]; counts: Record<string, number>; next: number | null };
}

describe("0006, every inbox row a thread", () => {
  it("copies every row with its id and fields, numbered from 1 by when it arrived", async () => {
    harness = await stage(ROWS);
    await harness.migrate("0006");
    const threads = (await (await harness.db()).prepare("SELECT * FROM threads ORDER BY number").all<Record<string, unknown>>()).results;
    // By arrival, and by id for the two that arrived at the same moment.
    const order = ["004", "003", "001", "002", "005"].map((n) => `00000000-0000-4000-8000-000000000${n}`);
    expect(threads.map((thread) => [thread.number, thread.id])).toEqual(order.map((id, i) => [i + 1, id]));
    for (const thread of threads) {
      const row = ROWS.find((candidate) => candidate.id === thread.id);
      expect(thread).toEqual({
        id: row?.id,
        number: thread.number,
        created_at: row?.received_at,
        source: row?.source,
        space: row?.topic,
        title: row?.title,
        body: row?.body,
        summary: null,
        status: row?.status,
        kind: row?.kind,
        sender_name: row?.name,
        sender_email: row?.email,
        drop_reason: row?.drop_reason,
        reply_opened_at: row?.reply_opened_at,
        origin_ref: row?.ref,
        filed_link: row?.filed_link,
        moved_at: row?.moved_at,
      });
    }
  });

  it("starts each history with its arrival, by whoever brought it, then where it stood when copied", async () => {
    harness = await stage(ROWS);
    const before = new Date().toISOString();
    await harness.migrate("0006");
    const events = (await (await harness.db()).prepare("SELECT * FROM events ORDER BY id").all<{ id: number; thread_id: string; at: string; actor: string; type: string; data: string }>()).results;
    expect(events).toHaveLength(ROWS.length * 2);
    for (const row of ROWS) {
      const own = events.filter((event) => event.thread_id === row.id);
      expect(own.map((event) => [event.actor, event.type, JSON.parse(event.data)])).toEqual([
        [row.source === "talk" ? "visitor" : "sync", "created", { source: row.source }],
        ["import", "imported", { status: row.status }],
      ]);
      expect(own[0]?.at).toBe(row.received_at);
      expect(own[1]?.at).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
      expect((own[1]?.at ?? "") >= before.slice(0, 19)).toBe(true);
    }
  });

  it("leaves each row on the threads' list in its tab with the fields it had, newest number first", async () => {
    harness = await stage(ROWS);
    // The code that runs now reads what later migrations add, so they are applied too; they move no copied row.
    await harness.migrate();
    const tabs: Record<string, string[]> = { pending: ["received", "act", "discuss"], look: ["received"], act: ["act"], discuss: ["discuss"], done: ["done", "dropped", "filed"] };
    const counts = Object.fromEntries(Object.entries(tabs).map(([tab, statuses]) => [tab, ROWS.filter((row) => statuses.includes(row.status)).length]));
    for (const [tab, statuses] of Object.entries(tabs)) {
      const expected = ROWS.filter((row) => statuses.includes(row.status))
        .sort((a, b) => (a.received_at === b.received_at ? b.id.localeCompare(a.id) : b.received_at.localeCompare(a.received_at)))
        .map((row) => ({
          id: row.id,
          createdAt: row.received_at,
          source: row.source,
          space: row.topic,
          title: row.title,
          body: row.body,
          senderName: row.name,
          senderEmail: row.email,
          status: row.status,
          kind: row.kind,
          dropReason: row.drop_reason,
          replyOpenedAt: row.reply_opened_at,
          ref: row.ref,
          filedLink: row.filed_link,
          movedAt: row.moved_at,
        }));
      const answer = await threadsTab(harness, tab);
      expect(answer.threads).toEqual(expected.map((thread) => expect.objectContaining(thread)));
      expect([answer.counts, answer.next]).toEqual([counts, null]);
    }
  });

  it("numbers the next new thread after the copies", async () => {
    harness = await stage(ROWS);
    await harness.migrate();
    const response = await harness.fetch(`${THREADS}/threads/api/threads`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Cf-Access-Jwt-Assertion": harness.access.token(harness.access.syncClaims()) },
      body: new TextEncoder().encode(JSON.stringify({ ref: "chat:after-the-copy", source: "self", title: "After", body: "After the copy.", space: "company", status: "received" })),
    });
    expect(response.status).toBe(201);
    expect(((await response.json()) as { thread: { number: number } }).thread.number).toBe(ROWS.length + 1);
  });

  it("copies an empty inbox into no threads", async () => {
    harness = await stage([]);
    await harness.migrate("0006");
    const database = await harness.db();
    expect((await database.prepare("SELECT COUNT(*) AS n FROM threads").first<{ n: number }>())?.n).toBe(0);
    expect((await database.prepare("SELECT COUNT(*) AS n FROM events").first<{ n: number }>())?.n).toBe(0);
  });
});

describe("0007, the inbox retired a deploy later", () => {
  /** The live inbox after 0006, then what the old code wrote before the new code was deployed. */
  async function gap(): Promise<Harness> {
    const staged = await stage(ROWS);
    await staged.migrate("0006");
    const database = await staged.db();
    await database.batch([
      // A note that arrived in the gap.
      database
        .prepare("INSERT INTO inbox (id, received_at, source, topic, body, name, email, status) VALUES (?1, ?2, 'talk', 'stigmer', 'Sent in the gap.', NULL, NULL, 'received')")
        .bind("00000000-0000-4000-8000-000000000006", "2026-11-05T06:44:15.000Z"),
      // A move made in the gap: To look at to To discuss.
      database.prepare("UPDATE inbox SET status = 'discuss', kind = 'idea', moved_at = '2026-11-05T06:44:16.000Z' WHERE id = ?1").bind("00000000-0000-4000-8000-000000000005"),
      // A move made in the gap on a thread the new code then moved again, later: the thread's own move stands.
      database.prepare("UPDATE inbox SET status = 'done', moved_at = '2026-11-05T06:44:17.000Z' WHERE id = ?1").bind("00000000-0000-4000-8000-000000000003"),
      database.prepare("UPDATE threads SET status = 'discuss', kind = 'idea', moved_at = '2026-11-05T07:00:00.000Z' WHERE id = ?1").bind("00000000-0000-4000-8000-000000000003"),
      // A gap add whose ref the new code then kept as a thread of its own.
      database
        .prepare("INSERT INTO inbox (id, received_at, source, body, status, title, ref) VALUES (?1, '2026-11-05T06:44:18.000Z', 'self', 'Twice.', 'received', 'Twice', 'chat:twice')")
        .bind("00000000-0000-4000-8000-000000000007"),
      database
        .prepare("INSERT INTO threads (id, number, created_at, source, body, status, title, origin_ref) VALUES (?1, 6, '2026-11-05T06:50:00.000Z', 'self', 'Twice.', 'received', 'Twice', 'chat:twice')")
        .bind("00000000-0000-4000-8000-000000000008"),
    ]);
    return staged;
  }

  async function thread(target: Harness, id: string): Promise<Record<string, unknown> | null> {
    return (await target.db()).prepare("SELECT * FROM threads WHERE id = ?1").bind(id).first<Record<string, unknown>>();
  }

  async function eventsOf(target: Harness, id: string): Promise<[string, string, unknown][]> {
    const rows = (await (await target.db()).prepare("SELECT actor, type, data FROM events WHERE thread_id = ?1 ORDER BY id").bind(id).all<{ actor: string; type: string; data: string }>()).results;
    return rows.map((row) => [row.actor, row.type, JSON.parse(row.data)]);
  }

  it("copies a row the gap added, numbered after the last thread, with its history", async () => {
    harness = await gap();
    await harness.migrate();
    const copied = await thread(harness, "00000000-0000-4000-8000-000000000006");
    expect(copied).toMatchObject({ number: 7, source: "talk", space: "stigmer", body: "Sent in the gap.", status: "received", created_at: "2026-11-05T06:44:15.000Z" });
    expect(await eventsOf(harness, "00000000-0000-4000-8000-000000000006")).toEqual([
      ["visitor", "created", { source: "talk" }],
      ["import", "imported", { status: "received" }],
    ]);
  });

  it("replays a move the gap made, with an imported event", async () => {
    harness = await gap();
    await harness.migrate();
    expect(await thread(harness, "00000000-0000-4000-8000-000000000005")).toMatchObject({ status: "discuss", kind: "idea", moved_at: "2026-11-05T06:44:16.000Z" });
    expect(await eventsOf(harness, "00000000-0000-4000-8000-000000000005")).toEqual([
      ["visitor", "created", { source: "talk" }],
      ["import", "imported", { status: "received" }],
      ["import", "imported", { status: "discuss" }],
    ]);
  });

  it("keeps a thread's own later move over the gap's earlier one", async () => {
    harness = await gap();
    await harness.migrate();
    expect(await thread(harness, "00000000-0000-4000-8000-000000000003")).toMatchObject({ status: "discuss", kind: "idea", moved_at: "2026-11-05T07:00:00.000Z" });
    expect(await eventsOf(harness, "00000000-0000-4000-8000-000000000003")).toHaveLength(2);
  });

  it("never keeps a ref twice, and leaves every other thread as it was", async () => {
    harness = await gap();
    const before = (await (await harness.db()).prepare("SELECT * FROM threads WHERE id NOT IN (?1, ?2) ORDER BY number").bind("00000000-0000-4000-8000-000000000003", "00000000-0000-4000-8000-000000000005").all()).results;
    await harness.migrate();
    const database = await harness.db();
    expect((await database.prepare("SELECT COUNT(*) AS n FROM threads WHERE origin_ref = 'chat:twice'").first<{ n: number }>())?.n).toBe(1);
    expect(await thread(harness, "00000000-0000-4000-8000-000000000007")).toBeNull();
    const after = (await database.prepare("SELECT * FROM threads WHERE id NOT IN (?1, ?2, ?3) ORDER BY number").bind("00000000-0000-4000-8000-000000000003", "00000000-0000-4000-8000-000000000005", "00000000-0000-4000-8000-000000000006").all<Record<string, unknown>>()).results;
    // Later migrations add a thread's last activity, its main section, who it is from, its meeting, its ask, its place
    // on the home page, its public link, its reminder and its event; everything 0007 found stays as it was.
    expect(
      after.map(
        ({
          activity_at: _activity,
          main: _main,
          link_url: _url,
          link_title: _title,
          public_at: _public,
          feed_at: _feed,
          person_id: _person,
          meeting_when: _when,
          meeting_minutes: _minutes,
          meeting_where: _where,
          ask_slug: _slug,
          ask_state: _state,
          ask_thread_id: _asked,
          share_key: _key,
          public_by_number: _byNumber,
          remind_start: _start,
          remind_on: _on,
          remind_every: _every,
          event_state: _eventState,
          event_self: _eventSelf,
          event_link: _eventLink,
          event_closes: _eventCloses,
          event_mine: _eventMine,
          ...rest
        }) => rest,
      ),
    ).toEqual(before);
  });

  it("drops the inbox's table", async () => {
    harness = await gap();
    await harness.migrate();
    const tables = (await (await harness.db()).prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'inbox'").all()).results;
    expect(tables).toEqual([]);
  });
});

describe("0008, each thread's last activity", () => {
  it("is the latest of its arrival, its events and its comments, never the day the inbox became threads", async () => {
    harness = await startHarness({ through: "0007" });
    const database = await harness.db();
    const thread = (id: string, number: number, at: string) =>
      database
        .prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES (?1, ?2, ?3, 'self', 'x', 'received')")
        .bind(id, number, at);
    const event = (id: string, at: string, type: string) =>
      database.prepare("INSERT INTO events (thread_id, at, actor, type, data) VALUES (?1, ?2, 'sync', ?3, '{}')").bind(id, at, type);
    const said = (id: string, at: string) =>
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at) VALUES (?1, ?2, 'sync', 'x', ?3)").bind(crypto.randomUUID(), id, at);
    const [a, b, c] = ["a", "b", "c"].map((n) => `00000000-0000-4000-8000-00000000000${n}`) as [string, string, string];
    await database.batch([
      thread(a, 1, "2026-11-01T00:00:00.000Z"),
      thread(b, 2, "2026-11-01T00:00:00.000Z"),
      thread(c, 3, "2026-11-01T00:00:00.000Z"),
      event(a, "2026-11-01T00:00:00.000Z", "created"),
      event(a, "2026-11-05T00:00:00.000Z", "imported"),
      event(b, "2026-11-02T00:00:00.000Z", "moved"),
      said(b, "2026-11-03T00:00:00.000Z"),
      event(c, "2026-11-04T00:00:00.000Z", "edited"),
      said(c, "2026-11-02T00:00:00.000Z"),
    ]);
    await harness.migrate();
    const rows = (await database.prepare("SELECT id, activity_at FROM threads ORDER BY number").all<{ id: string; activity_at: string }>()).results;
    expect(rows.map((row) => row.activity_at)).toEqual(["2026-11-01T00:00:00.000Z", "2026-11-03T00:00:00.000Z", "2026-11-04T00:00:00.000Z"]);
  });
});

describe("0010, the people a thread is shared with", () => {
  it("leaves every earlier comment for everyone in the thread, by no invited person, with no one invited", async () => {
    harness = await startHarness({ through: "0009" });
    const database = await harness.db();
    await database.batch([
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')"),
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at) VALUES ('c1', 't1', 'owner', 'Mine.', '2026-11-02T00:00:00.000Z')"),
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at) VALUES ('c2', 't1', 'sync', 'Claude.', '2026-11-03T00:00:00.000Z')"),
    ]);
    await harness.migrate();
    const comments = (await database.prepare("SELECT id, author, audience, person_id FROM comments ORDER BY id").all()).results;
    expect(comments).toEqual([
      { id: "c1", author: "owner", audience: "thread", person_id: null },
      { id: "c2", author: "sync", audience: "thread", person_id: null },
    ]);
    for (const table of ["people", "members"]) {
      expect((await database.prepare(`SELECT COUNT(*) AS n FROM ${table}`).first<{ n: number }>())?.n).toBe(0);
    }
  });
});

describe("0011, public threads and the notes on them", () => {
  it("leaves every thread private and every earlier comment shown, with no visitor's name or email", async () => {
    harness = await startHarness({ through: "0010" });
    const database = await harness.db();
    await database.batch([
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')"),
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at, audience) VALUES ('c1', 't1', 'owner', 'Mine.', '2026-11-02T00:00:00.000Z', 'owner')"),
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at) VALUES ('c2', 't1', 'sync', 'Claude.', '2026-11-03T00:00:00.000Z')"),
    ]);
    await harness.migrate();
    expect(await database.prepare("SELECT public_at FROM threads").first()).toEqual({ public_at: null });
    const comments = (await database.prepare("SELECT id, audience, state, sender_name, sender_email FROM comments ORDER BY id").all()).results;
    expect(comments).toEqual([
      { id: "c1", audience: "owner", state: "shown", sender_name: null, sender_email: null },
      { id: "c2", audience: "thread", state: "shown", sender_name: null, sender_email: null },
    ]);
  });
});

describe("0012, everyone he deals with is a person", () => {
  /** The tables as 0011 left them: an invited person with a comment, site notes, told threads and visitors' notes. */
  async function staged(): Promise<Harness> {
    const target = await startHarness({ through: "0011" });
    const database = await target.db();
    const thread = (id: string, number: number, at: string, source: string, name: string | null, email: string | null, status = "received") =>
      database
        .prepare("INSERT INTO threads (id, number, created_at, source, body, status, sender_name, sender_email) VALUES (?1, ?2, ?3, ?4, 'Words.', ?5, ?6, ?7)")
        .bind(id, number, at, source, status, name, email);
    const comment = (id: string, thread: string, at: string, author: string, person: string | null, name: string | null, email: string | null, state = "shown") =>
      database
        .prepare("INSERT INTO comments (id, thread_id, author, body, created_at, audience, state, person_id, sender_name, sender_email) VALUES (?1, ?2, ?3, 'Said.', ?4, 'public', ?5, ?6, ?7, ?8)")
        .bind(id, thread, author, at, state, person, name, email);
    await database.batch([
      thread("t1", 1, "2026-11-01T00:00:00.000Z", "self", null, null),
      // Asha wrote twice from the site, her address typed two ways; the newest name she typed names her.
      thread("t2", 2, "2026-11-02T00:00:00.000Z", "talk", "Asha", "Asha@Example.com"),
      thread("t3", 3, "2026-11-04T00:00:00.000Z", "talk", "Asha S.", " asha@example.com "),
      // A note with no address links to nobody.
      thread("t4", 4, "2026-11-03T00:00:00.000Z", "talk", "Nobody", null),
      // Dev told him things twice, his name said two ways; the newest names him.
      thread("t5", 5, "2026-11-05T00:00:00.000Z", "told", "Dev K.", null),
      thread("t6", 6, "2026-11-06T00:00:00.000Z", "told", " dev k. ", null),
      // The site note of someone he later invited.
      thread("t7", 7, "2026-11-01T12:00:00.000Z", "talk", "Meera from the site", "meera@example.com", "dropped"),
      database.prepare("INSERT INTO people (id, email, name, created_at) VALUES ('p-meera', 'meera@example.com', 'Meera', '2026-11-02T12:00:00.000Z')"),
      database.prepare("INSERT INTO members (thread_id, person_id, added_at) VALUES ('t1', 'p-meera', '2026-11-02T12:00:00.000Z')"),
      comment("c1", "t1", "2026-11-03T00:00:00.000Z", "member", "p-meera", null, null),
      // A visitor's note typed with Meera's address, and one by a stranger, and one with no address.
      comment("c2", "t1", "2026-11-04T00:00:00.000Z", "visitor", null, "M.", "MEERA@example.com", "pending"),
      comment("c3", "t1", "2026-11-01T00:00:00.000Z", "visitor", null, "Lin", "lin@example.net", "dropped"),
      comment("c4", "t1", "2026-11-05T00:00:00.000Z", "visitor", null, "Shy", null),
    ]);
    return target;
  }

  it("keeps every person with their id, adds everyone else he dealt with, and numbers them all by age", async () => {
    harness = await staged();
    await harness.migrate();
    const database = await harness.db();
    const people = (await database.prepare("SELECT id, number, email, name, note, created_at FROM people ORDER BY number").all<Record<string, unknown>>()).results;
    expect(people.map(({ id: _id, ...rest }) => rest)).toEqual([
      { number: 1, email: "lin@example.net", name: "Lin", note: null, created_at: "2026-11-01T00:00:00.000Z" },
      { number: 2, email: "asha@example.com", name: "Asha S.", note: null, created_at: "2026-11-02T00:00:00.000Z" },
      { number: 3, email: "meera@example.com", name: "Meera", note: null, created_at: "2026-11-02T12:00:00.000Z" },
      { number: 4, email: null, name: "dev k.", note: null, created_at: "2026-11-05T00:00:00.000Z" },
    ]);
    expect(people[2]?.id).toBe("p-meera");
    for (const person of people.filter((row) => row.id !== "p-meera")) {
      expect(person.id).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    }
    expect((await database.prepare("SELECT name FROM sqlite_master WHERE name = 'people_before'").all()).results).toEqual([]);
  });

  it("links each site note, told thread and visitor's note to its person, and a note with no address to nobody", async () => {
    harness = await staged();
    await harness.migrate();
    const database = await harness.db();
    const named = async (sql: string): Promise<Record<string, unknown>[]> => (await database.prepare(sql).all<Record<string, unknown>>()).results;
    expect(await named("SELECT threads.id, people.number FROM threads LEFT JOIN people ON people.id = threads.person_id ORDER BY threads.number")).toEqual([
      { id: "t1", number: null },
      { id: "t2", number: 2 },
      { id: "t3", number: 2 },
      { id: "t4", number: null },
      { id: "t5", number: 4 },
      { id: "t6", number: 4 },
      { id: "t7", number: 3 },
    ]);
    expect(await named("SELECT comments.id, people.number FROM comments LEFT JOIN people ON people.id = comments.person_id ORDER BY comments.id")).toEqual([
      { id: "c1", number: 3 },
      { id: "c2", number: 3 },
      { id: "c3", number: 1 },
      { id: "c4", number: null },
    ]);
    // What a visitor typed stays as typed.
    expect(await named("SELECT sender_name, sender_email FROM comments WHERE id = 'c2'")).toEqual([{ sender_name: "M.", sender_email: "MEERA@example.com" }]);
  });

  it("leaves the invitation joined, the foreign keys enforced, and the invited person signing in", async () => {
    harness = await staged();
    await harness.migrate();
    const database = await harness.db();
    expect(await database.prepare("SELECT members.thread_id, people.email FROM members JOIN people ON people.id = members.person_id").all().then((r) => r.results)).toEqual([
      { thread_id: "t1", email: "meera@example.com" },
    ]);
    await expect(database.prepare("INSERT INTO members (thread_id, person_id, added_at) VALUES ('t1', 'p-nobody', 'x')").run()).rejects.toThrow(/FOREIGN KEY/);
    await expect(database.prepare("UPDATE threads SET person_id = 'p-nobody' WHERE id = 't1'").run()).rejects.toThrow(/FOREIGN KEY/);
    const me = await harness.fetch(`${THREADS}/threads/api/me`, { headers: { "Cf-Access-Jwt-Assertion": harness.access.token(harness.access.memberClaims("meera@example.com")) } });
    expect(me.status).toBe(200);
  });

  it("never turns the deferred foreign keys off by hand, which would forget a child left without a parent", async () => {
    // SQLite clears the violations it deferred when the pragma is turned off, so the commit would no longer refuse
    // them; the deferral ends with the commit instead. A rebuild that loses a parent is then refused whole.
    const sql = readFileSync(new URL("../migrations/0012_people.sql", import.meta.url), "utf8");
    expect(sql.split("\n").filter((line) => !line.startsWith("--") && /defer_foreign_keys/i.test(line))).toEqual(["PRAGMA defer_foreign_keys = on;"]);
    harness = await startHarness({ through: "0011" });
    const database = await harness.db();
    await database.batch([
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')"),
      database.prepare("INSERT INTO people (id, email, name, created_at) VALUES ('p1', 'a@example.com', 'A', '2026-11-01T00:00:00.000Z')"),
      database.prepare("INSERT INTO members (thread_id, person_id, added_at) VALUES ('t1', 'p1', '2026-11-01T00:00:00.000Z')"),
    ]);
    const lost = ["PRAGMA defer_foreign_keys = on", "DROP TABLE people", "CREATE TABLE people (id TEXT PRIMARY KEY, email TEXT)"];
    await expect(database.batch(lost.map((statement) => database.prepare(statement)))).rejects.toThrow();
    expect(await database.prepare("SELECT id, email FROM people").all().then((r) => r.results)).toEqual([{ id: "p1", email: "a@example.com" }]);
  });
});

describe("0013, where a comment sits", () => {
  it("leaves every earlier comment a general one, and refuses a reply to a comment that isn't there", async () => {
    harness = await startHarness({ through: "0012" });
    const database = await harness.db();
    await database.batch([
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')"),
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at, audience) VALUES ('c1', 't1', 'owner', 'Mine.', '2026-11-02T00:00:00.000Z', 'owner')"),
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at, state, sender_name) VALUES ('c2', 't1', 'visitor', 'Hi.', '2026-11-03T00:00:00.000Z', 'pending', 'Asha')"),
    ]);
    await harness.migrate("0013");
    const comments = (await database.prepare("SELECT id, audience, state, parent_id, question, quote, quote_prefix, quote_suffix, page_version FROM comments ORDER BY id").all()).results;
    const general = { parent_id: null, question: null, quote: null, quote_prefix: null, quote_suffix: null, page_version: null };
    expect(comments).toEqual([
      { id: "c1", audience: "owner", state: "shown", ...general },
      { id: "c2", audience: "thread", state: "pending", ...general },
    ]);
    await expect(
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at, parent_id) VALUES ('c3', 't1', 'owner', 'Re.', '2026-11-04T00:00:00.000Z', 'c-nobody')").run(),
    ).rejects.toThrow(/FOREIGN KEY/);
  });
});

describe("0015, visitors' answers", () => {
  it("shows every waiting note, leaves every other state alone, and gives no earlier comment a key", async () => {
    harness = await startHarness({ through: "0014" });
    const database = await harness.db();
    await database.batch([
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status, public_at) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act', '2026-11-01T00:00:00.000Z')"),
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at, audience) VALUES ('c1', 't1', 'owner', 'Mine.', '2026-11-02T00:00:00.000Z', 'owner')"),
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at, audience, state, sender_name) VALUES ('c2', 't1', 'visitor', 'Hi.', '2026-11-03T00:00:00.000Z', 'public', 'pending', 'Asha')"),
      database.prepare("INSERT INTO comments (id, thread_id, author, body, created_at, audience, state, sender_name) VALUES ('c3', 't1', 'visitor', 'Spam.', '2026-11-03T00:00:00.000Z', 'public', 'dropped', 'Bot')"),
    ]);
    await harness.migrate();
    expect((await database.prepare("SELECT id, state, visitor_key FROM comments ORDER BY id").all()).results).toEqual([
      { id: "c1", state: "shown", visitor_key: null },
      { id: "c2", state: "shown", visitor_key: null },
      { id: "c3", state: "dropped", visitor_key: null },
    ]);
    expect(await database.prepare("SELECT COUNT(*) AS n FROM answer_senders").first<{ n: number }>()).toEqual({ n: 0 });
    const read = (await (await harness.fetch(`${THREADS}/api/threads/1`)).json()) as { comments: { body: string }[] };
    expect(read.comments.map((comment) => comment.body)).toEqual(["Hi."]);
  });
});

describe("0014, meetings", () => {
  it("leaves every earlier thread no meeting, and keeps an attendee once, only of a thread and a person that are there", async () => {
    harness = await startHarness({ through: "0013" });
    const database = await harness.db();
    await database.batch([
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')"),
      database.prepare("INSERT INTO people (id, number, email, name, created_at) VALUES ('p1', 1, NULL, 'Dev', '2026-11-01T00:00:00.000Z')"),
    ]);
    await harness.migrate();
    expect(await database.prepare("SELECT meeting_when, meeting_minutes, meeting_where FROM threads").all().then((r) => r.results)).toEqual([
      { meeting_when: null, meeting_minutes: null, meeting_where: null },
    ]);
    expect((await threadsTab(harness, "act")).threads.map((row) => row.meeting)).toEqual([null]);
    await database.prepare("INSERT INTO attendees (thread_id, person_id, added_at) VALUES ('t1', 'p1', '2026-11-02T00:00:00.000Z')").run();
    await expect(database.prepare("INSERT INTO attendees (thread_id, person_id, added_at) VALUES ('t1', 'p1', '2026-11-03T00:00:00.000Z')").run()).rejects.toThrow(/UNIQUE|PRIMARY/);
    await expect(database.prepare("INSERT INTO attendees (thread_id, person_id, added_at) VALUES ('t1', 'p-nobody', '2026-11-03T00:00:00.000Z')").run()).rejects.toThrow(/FOREIGN KEY/);
    await expect(database.prepare("INSERT INTO attendees (thread_id, person_id, added_at) VALUES ('t-nobody', 'p1', '2026-11-03T00:00:00.000Z')").run()).rejects.toThrow(/FOREIGN KEY/);
  });
});

describe("0016, asks", () => {
  it("leaves every earlier thread no ask, keeps a slug once, and refuses a response to a thread that isn't there", async () => {
    harness = await startHarness({ through: "0015" });
    const database = await harness.db();
    await database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')").run();
    await harness.migrate();
    expect(await database.prepare("SELECT ask_slug, ask_state, ask_thread_id FROM threads").all().then((r) => r.results)).toEqual([
      { ask_slug: null, ask_state: null, ask_thread_id: null },
    ]);
    expect((await threadsTab(harness, "act")).threads.map((row) => row.ask)).toEqual([null]);
    await database.batch([
      database.prepare("UPDATE threads SET ask_slug = 'demo', ask_state = 'open' WHERE id = 't1'"),
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status, ask_thread_id) VALUES ('t2', 2, '2026-11-02T00:00:00.000Z', 'talk', '', 'received', 't1')"),
    ]);
    await expect(
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status, ask_slug) VALUES ('t3', 3, '2026-11-02T00:00:00.000Z', 'self', 'y', 'act', 'demo')").run(),
    ).rejects.toThrow(/UNIQUE/);
    await expect(
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status, ask_thread_id) VALUES ('t4', 4, '2026-11-02T00:00:00.000Z', 'talk', '', 'received', 't-nobody')").run(),
    ).rejects.toThrow(/FOREIGN KEY/);
    await expect(database.prepare("DELETE FROM threads WHERE id = 't1'").run()).rejects.toThrow(/FOREIGN KEY/);
    await database.prepare("DELETE FROM threads").run();
    expect(await database.prepare("SELECT COUNT(*) AS n FROM threads").first<{ n: number }>()).toEqual({ n: 0 });
    for (const table of ["ask_thread_senders", "ask_answer_senders"]) expect(await database.prepare(`SELECT COUNT(*) AS n FROM ${table}`).first<{ n: number }>()).toEqual({ n: 0 });
  });
});

describe("0018, the home page's feed", () => {
  it("leaves every earlier thread off the home page, a public one included, and starts with no Now line", async () => {
    harness = await startHarness({ through: "0017" });
    const database = await harness.db();
    await database.batch([
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')"),
      database.prepare("INSERT INTO threads (id, number, created_at, source, body, status, public_at) VALUES ('t2', 2, '2026-11-02T00:00:00.000Z', 'self', 'y', 'done', '2026-11-03T00:00:00.000Z')"),
    ]);
    await harness.migrate();
    expect((await database.prepare("SELECT number, public_at, feed_at FROM threads ORDER BY number").all()).results).toEqual([
      { number: 1, public_at: null, feed_at: null },
      { number: 2, public_at: "2026-11-03T00:00:00.000Z", feed_at: null },
    ]);
    expect(await database.prepare("SELECT COUNT(*) AS n FROM now_lines").first<{ n: number }>()).toEqual({ n: 0 });
    const index = await database.prepare("SELECT sql FROM sqlite_master WHERE type = 'index' AND name = 'threads_feed'").first<{ sql: string }>();
    expect(index?.sql).toMatch(/WHERE feed_at IS NOT NULL$/);
  });
});

describe("0019, what arrives from outside", () => {
  it("starts empty, keeps a row of either kind once, its picture not yet kept, and refuses any other kind or flag", async () => {
    harness = await startHarness({ through: "0018" });
    const database = await harness.db();
    await database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')").run();
    await harness.migrate();
    expect(await database.prepare("SELECT COUNT(*) AS n FROM outside_items").first<{ n: number }>()).toEqual({ n: 0 });
    const insert = (id: string, kind: string, thumb = "0"): Promise<unknown> =>
      database
        .prepare(`INSERT INTO outside_items (id, kind, source, ref, title, url, published_at, thumb) VALUES (?1, ?2, 's', 'r', 'T', 'https://example.com', '2026-11-01T00:00:00.000Z', ${thumb})`)
        .bind(id, kind)
        .run();
    await database
      .prepare("INSERT INTO outside_items (id, kind, source, ref, title, url, published_at) VALUES ('video:EPISODE0001', 'video', 'c', 'EPISODE0001', 'An episode', 'https://www.youtube.com/watch?v=EPISODE0001', '2026-11-01T00:00:00.000Z')")
      .run();
    expect(await database.prepare("SELECT thumb, updated_at FROM outside_items").first()).toEqual({ thumb: 0, updated_at: null });
    await insert("release:a/b", "release");
    await expect(insert("release:a/b", "release")).rejects.toThrow(/UNIQUE|PRIMARY/);
    await expect(insert("post:1", "post")).rejects.toThrow(/CHECK/);
    await expect(insert("video:x", "video", "2")).rejects.toThrow(/CHECK/);
    const index = await database.prepare("SELECT sql FROM sqlite_master WHERE type = 'index' AND name = 'outside_items_published'").first<{ sql: string }>();
    expect(index?.sql).toMatch(/\(published_at\)$/);
    expect((await (await harness.fetch(`${SITE}/`)).text())).toContain("An episode");
  });
});

describe("0020, the avatars' photos", () => {
  it("starts with no photo and nobody looked up, his history empty, and a person's photo one that is there", async () => {
    harness = await startHarness({ through: "0019" });
    const database = await harness.db();
    await database.prepare("INSERT INTO people (id, number, email, name, created_at) VALUES ('p1', 1, 'meera@example.com', 'Meera', '2026-11-01T00:00:00.000Z')").run();
    await harness.migrate();
    expect(await database.prepare("SELECT photo_id, photo_checked_at FROM people").first()).toEqual({ photo_id: null, photo_checked_at: null });
    expect(await database.prepare("SELECT COUNT(*) AS n FROM photos").first<{ n: number }>()).toEqual({ n: 0 });
    expect(await database.prepare("SELECT COUNT(*) AS n FROM owner_photos").first<{ n: number }>()).toEqual({ n: 0 });
    await expect(database.prepare("UPDATE people SET photo_id = 'none-such' WHERE id = 'p1'").run()).rejects.toThrow(/FOREIGN KEY/);
    const photo = (id: string, key: string): Promise<unknown> =>
      database.prepare("INSERT INTO photos (id, object_key, type, bytes, created_at) VALUES (?1, ?2, 'image/png', 9, '2026-11-01T00:00:00.000Z')").bind(id, key).run();
    await photo("a", "photos/a.png");
    await expect(photo("b", "photos/a.png")).rejects.toThrow(/UNIQUE/);
    await database.prepare("UPDATE people SET photo_id = 'a' WHERE id = 'p1'").run();
    // His history names a photo that may since be gone, so it holds no key on it, and a null is no photo.
    await database.prepare("INSERT INTO owner_photos (photo_id, set_at) VALUES ('gone', '2026-11-01T00:00:00.000Z'), (NULL, '2026-11-02T00:00:00.000Z')").run();
    expect(await database.prepare("SELECT photo_id FROM owner_photos ORDER BY id DESC LIMIT 1").first()).toEqual({ photo_id: null });
  });
});

describe("0021, public threads' links", () => {
  it("gives every public thread of his its own key and its number, and nothing else either", async () => {
    harness = await startHarness({ through: "0020" });
    const database = await harness.db();
    const row = (id: string, number: number, source: string, publicAt: string | null, slug: string | null = null): Statement =>
      database
        .prepare("INSERT INTO threads (id, number, created_at, source, body, status, public_at, ask_slug) VALUES (?1, ?2, '2026-11-01T00:00:00.000Z', ?3, 'x', 'act', ?4, ?5)")
        .bind(id, number, source, publicAt, slug);
    const when = "2026-11-02T00:00:00.000Z";
    await database.batch([
      row("public-1", 1, "self", when),
      row("public-2", 2, "self", when),
      row("private", 3, "self", null),
      row("taken-back", 4, "self", null),
      row("note-by-hand", 5, "talk", when),
      row("ask", 6, "self", null, "demo"),
    ]);
    await harness.migrate();
    const after = (await database.prepare("SELECT id, share_key, public_by_number FROM threads ORDER BY number").all<{ id: string; share_key: string | null; public_by_number: number }>()).results;
    expect(after.map((one) => [one.id, one.share_key === null ? null : /^[0-9a-f]{32}$/.test(one.share_key), one.public_by_number])).toEqual([
      ["public-1", true, 1],
      ["public-2", true, 1],
      ["private", null, 0],
      ["taken-back", null, 0],
      ["note-by-hand", null, 0],
      ["ask", null, 0],
    ]);
    expect(after[0]?.share_key).not.toBe(after[1]?.share_key);
    await expect(database.prepare("UPDATE threads SET share_key = ?1 WHERE id = 'private'").bind(after[0]?.share_key ?? "").run()).rejects.toThrow(/UNIQUE/);
    // The old public thread opens for a stranger by its key and by its number.
    for (const at of [after[0]?.share_key ?? "", "1"]) expect([at, (await harness.fetch(`${THREADS}/api/threads/${at}`)).status]).toEqual([at, 200]);
  });
});

describe("0022, preview cards", () => {
  it("starts with no card, and keeps one per thread that is there, its id and object once each", async () => {
    harness = await startHarness({ through: "0021" });
    const database = await harness.db();
    await database
      .prepare("INSERT INTO threads (id, number, created_at, source, body, status, public_at, share_key) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act', '2026-11-02T00:00:00.000Z', ?1)")
      .bind("c".repeat(32))
      .run();
    await harness.migrate();
    expect(await database.prepare("SELECT COUNT(*) AS n FROM cards").first<{ n: number }>()).toEqual({ n: 0 });
    // The public thread's preview shows the site's card until his page draws its own.
    expect(await (await harness.fetch(`${THREADS}/threads/${"c".repeat(32)}`)).text()).toContain(`<meta property="og:image" content="${THREADS}/img/card.png">`);
    const card = (thread: string, id: string, key: string): Promise<unknown> =>
      database
        .prepare("INSERT INTO cards (thread_id, id, object_key, bytes, stamp, created_at) VALUES (?1, ?2, ?3, 9, ?4, '2026-11-03T00:00:00.000Z')")
        .bind(thread, id, key, "d".repeat(64))
        .run();
    await expect(card("none-such", "a", "cards/a.png")).rejects.toThrow(/FOREIGN KEY/);
    await card("t1", "a", "cards/a.png");
    await expect(card("t1", "b", "cards/b.png")).rejects.toThrow(/UNIQUE/);
    await database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t2', 2, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')").run();
    await expect(card("t2", "a", "cards/c.png")).rejects.toThrow(/UNIQUE/);
    await expect(card("t2", "c", "cards/a.png")).rejects.toThrow(/UNIQUE/);
  });
});

describe("0023, collections", () => {
  it("starts with none, keeps a name once ignoring case, a thread once per collection, and never a number twice", async () => {
    harness = await startHarness({ through: "0022" });
    const database = await harness.db();
    await database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')").run();
    await harness.migrate();
    expect(await database.prepare("SELECT COUNT(*) AS n FROM collections").first<{ n: number }>()).toEqual({ n: 0 });
    const make = (name: string): Promise<{ number: number } | null> =>
      database.prepare("INSERT INTO collections (name, changed_at, created_at) VALUES (?1, '2026-11-02T00:00:00.000Z', '2026-11-02T00:00:00.000Z') RETURNING number").bind(name).first<{ number: number }>();
    expect(await make("Every screen")).toEqual({ number: 1 });
    await expect(make("every SCREEN")).rejects.toThrow(/UNIQUE/);
    expect(await make("Story deck")).toEqual({ number: 2 });
    const keep = (collection: number, thread: string): Promise<unknown> =>
      database.prepare("INSERT INTO collection_threads (collection_number, thread_id, position, added_at) VALUES (?1, ?2, 0, '2026-11-03T00:00:00.000Z')").bind(collection, thread).run();
    await expect(keep(9, "t1")).rejects.toThrow(/FOREIGN KEY/);
    await expect(keep(1, "none-such")).rejects.toThrow(/FOREIGN KEY/);
    await keep(1, "t1");
    await expect(keep(1, "t1")).rejects.toThrow(/UNIQUE/);
    await keep(2, "t1");
    await database.batch([database.prepare("DELETE FROM collection_threads WHERE collection_number = 2"), database.prepare("DELETE FROM collections WHERE number = 2")]);
    expect(await make("Third")).toEqual({ number: 3 });
  });
});

describe("0024, collections shared with people", () => {
  it("starts with no one, keeps a person once per collection, only of a collection and a person that are there", async () => {
    harness = await startHarness({ through: "0023" });
    const database = await harness.db();
    await database.batch([
      database.prepare("INSERT INTO collections (name, changed_at, created_at) VALUES ('Every screen', '2026-11-18T00:00:00.000Z', '2026-11-18T00:00:00.000Z')"),
      database.prepare("INSERT INTO people (id, number, email, name, created_at) VALUES ('p1', 1, 'meera@example.com', 'Meera', '2026-11-18T00:00:00.000Z')"),
    ]);
    await harness.migrate();
    expect(await database.prepare("SELECT COUNT(*) AS n FROM collection_members").first<{ n: number }>()).toEqual({ n: 0 });
    const share = (collection: number, person: string): Promise<unknown> =>
      database.prepare("INSERT INTO collection_members (collection_number, person_id, added_at) VALUES (?1, ?2, '2026-11-18T01:00:00.000Z')").bind(collection, person).run();
    await expect(share(9, "p1")).rejects.toThrow(/FOREIGN KEY/);
    await expect(share(1, "nobody")).rejects.toThrow(/FOREIGN KEY/);
    await share(1, "p1");
    await expect(share(1, "p1")).rejects.toThrow(/UNIQUE/);
  });
});

describe("0025, public collections", () => {
  it("leaves every collection private with no key, and keeps a key once", async () => {
    harness = await startHarness({ through: "0024" });
    const database = await harness.db();
    const make = (name: string): Promise<unknown> =>
      database.prepare("INSERT INTO collections (name, changed_at, created_at) VALUES (?1, '2026-11-18T00:00:00.000Z', '2026-11-18T00:00:00.000Z')").bind(name).run();
    await make("One");
    await make("Two");
    await harness.migrate();
    expect((await database.prepare("SELECT public_at, share_key FROM collections").all()).results).toEqual([
      { public_at: null, share_key: null },
      { public_at: null, share_key: null },
    ]);
    await database.prepare("UPDATE collections SET share_key = ?1 WHERE number = 1").bind("c".repeat(32)).run();
    await expect(database.prepare("UPDATE collections SET share_key = ?1 WHERE number = 2").bind("c".repeat(32)).run()).rejects.toThrow(/UNIQUE/);
  });
});

describe("0026, distribution", () => {
  it("starts empty, keeps an act's origin once and its person one that is there, refuses what is outside each set, and keeps one row a platform and a week's metric", async () => {
    harness = await startHarness({ through: "0025" });
    const database = await harness.db();
    await database.prepare("INSERT INTO people (id, number, email, name, created_at) VALUES ('p1', 1, NULL, 'Someone', '2026-11-18T00:00:00.000Z')").run();
    await harness.migrate();
    for (const table of ["distribution_acts", "distribution_platforms", "distribution_readings"]) {
      expect(await database.prepare(`SELECT COUNT(*) AS n FROM ${table}`).first<{ n: number }>()).toEqual({ n: 0 });
    }
    const act = (id: string, ref: string, fields: { product?: string; kind?: string; audience?: string | null; person?: string | null } = {}): Promise<unknown> =>
      database
        .prepare("INSERT INTO distribution_acts (id, ref, at, product, platform, kind, audience, person_id, line, created_at) VALUES (?1, ?2, '2026-11-18T01:00:00.000Z', ?3, 'bluesky', ?4, ?5, ?6, 'Replied.', '2026-11-18T01:00:00.000Z')")
        .bind(id, ref, fields.product ?? "stigmer", fields.kind ?? "reply", fields.audience ?? null, fields.person ?? null)
        .run();
    await act("a1", "engage:1", { person: "p1", audience: "peer" });
    await expect(act("a2", "engage:1")).rejects.toThrow(/UNIQUE/);
    await expect(act("a3", "engage:3", { person: "nobody" })).rejects.toThrow(/FOREIGN KEY/);
    await expect(act("a4", "engage:4", { product: "feed-said-so" })).rejects.toThrow(/CHECK/);
    await expect(act("a5", "engage:5", { kind: "like" })).rejects.toThrow(/CHECK/);
    await expect(act("a6", "engage:6", { audience: "friend" })).rejects.toThrow(/CHECK/);
    const platform = (state: string, pace: number | null): Promise<unknown> =>
      database.prepare("INSERT INTO distribution_platforms (product, platform, state, pace_per_week, changed_at) VALUES ('stigmer', 'reddit', ?1, ?2, '2026-11-18T01:00:00.000Z')").bind(state, pace).run();
    await expect(platform("banned", null)).rejects.toThrow(/CHECK/);
    await expect(platform("active", 15)).rejects.toThrow(/CHECK/);
    await platform("hold", null);
    await expect(platform("active", 3)).rejects.toThrow(/UNIQUE|PRIMARY KEY/);
    const reading = (value: number): Promise<unknown> =>
      database.prepare("INSERT INTO distribution_readings (product, metric, week, value, read_at) VALUES ('stigmer', 'outside_stars', '2026-W47', ?1, '2026-11-18T01:00:00.000Z')").bind(value).run();
    await expect(reading(-1)).rejects.toThrow(/CHECK/);
    await reading(4);
    await expect(reading(5)).rejects.toThrow(/UNIQUE|PRIMARY KEY/);
  });
});

describe("0027, reminders", () => {
  it("leaves every earlier thread with no reminder, and every reader's thread says so", async () => {
    harness = await startHarness({ through: "0026" });
    const database = await harness.db();
    await database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-11-01T00:00:00.000Z', 'self', 'x', 'act')").run();
    await harness.migrate();
    expect(await database.prepare("SELECT remind_start, remind_on, remind_every FROM threads").all().then((r) => r.results)).toEqual([
      { remind_start: null, remind_on: null, remind_every: null },
    ]);
    expect((await threadsTab(harness, "act")).threads.map((row) => row.reminder)).toEqual([null]);
  });
});

describe("0028, his devices' pushes", () => {
  it("starts with no device, and keeps an endpoint once", async () => {
    harness = await startHarness({ through: "0027" });
    const database = await harness.db();
    await harness.migrate();
    expect(await database.prepare("SELECT COUNT(*) AS n FROM push_devices").first<{ n: number }>()).toEqual({ n: 0 });
    const keep = (id: string): Promise<unknown> =>
      database
        .prepare("INSERT INTO push_devices (id, endpoint, p256dh, auth, created_at) VALUES (?1, 'https://fcm.googleapis.com/fcm/send/a', 'k', 'a', '2026-11-19T00:00:00.000Z')")
        .bind(id)
        .run();
    await keep("d1");
    await expect(keep("d2")).rejects.toThrow(/UNIQUE/);
  });
});

describe("0029, the morning's pushes", () => {
  it("starts with no day claimed, and keeps a day once", async () => {
    harness = await startHarness({ through: "0028" });
    const database = await harness.db();
    await harness.migrate();
    expect(await database.prepare("SELECT COUNT(*) AS n FROM reminder_pushes").first<{ n: number }>()).toEqual({ n: 0 });
    const claim = (): Promise<unknown> => database.prepare("INSERT INTO reminder_pushes (day, claimed_at) VALUES ('2026-11-23', '2026-11-23T02:17:00.000Z')").run();
    await claim();
    await expect(claim()).rejects.toThrow(/UNIQUE|PRIMARY KEY/);
  });
});

describe("0030, how to reach a person", () => {
  it("starts with no handle, one per person and kind, one person per handle, and a site two people may share", async () => {
    harness = await startHarness({ through: "0029" });
    const database = await harness.db();
    await database
      .prepare("INSERT INTO people (id, number, email, name, created_at) VALUES ('p1', 1, NULL, 'Meera', '2026-12-01T00:00:00.000Z'), ('p2', 2, NULL, 'Dev', '2026-12-01T00:00:00.000Z')")
      .run();
    await harness.migrate();
    expect(await database.prepare("SELECT COUNT(*) AS n FROM contacts").first<{ n: number }>()).toEqual({ n: 0 });
    const keep = (person: string, kind: string, value: string, by = "sync"): Promise<unknown> =>
      database.prepare("INSERT INTO contacts (person_id, kind, value, added_at, added_by) VALUES (?1, ?2, ?3, '2026-12-04T00:00:00.000Z', ?4)").bind(person, kind, value, by).run();
    await keep("p1", "bluesky", "meera.example.social");
    await expect(keep("p1", "bluesky", "meera.example.net")).rejects.toThrow(/UNIQUE|PRIMARY KEY/);
    await expect(keep("p2", "bluesky", "meera.example.social")).rejects.toThrow(/UNIQUE/);
    await keep("p2", "x", "meera.example.social", "owner");
    await keep("p1", "site", "https://acme.example/");
    await keep("p2", "site", "https://acme.example/");
    await expect(keep("p2", "github", "dev", "visitor")).rejects.toThrow(/CHECK/);
    await expect(keep("nobody", "github", "dev")).rejects.toThrow(/FOREIGN KEY/);
    expect(await database.prepare("SELECT COUNT(*) AS n FROM contacts").first<{ n: number }>()).toEqual({ n: 4 });
  });
});

describe("0031, events", () => {
  it("leaves every earlier thread no event, nobody going, and every reader's thread says so", async () => {
    harness = await startHarness({ through: "0030" });
    const database = await harness.db();
    await database.prepare("INSERT INTO threads (id, number, created_at, source, body, status) VALUES ('t1', 1, '2026-12-01T00:00:00.000Z', 'self', 'x', 'act')").run();
    await database.prepare("INSERT INTO people (id, number, email, name, created_at) VALUES ('p1', 1, NULL, 'Kiran', '2026-12-01T00:00:00.000Z')").run();
    await harness.migrate();
    expect(await database.prepare("SELECT event_state, event_self FROM threads").all().then((r) => r.results)).toEqual([{ event_state: null, event_self: 0 }]);
    expect(await database.prepare("SELECT COUNT(*) AS n FROM event_goers").first<{ n: number }>()).toEqual({ n: 0 });
    expect((await threadsTab(harness, "act")).threads.map((row) => row.event)).toEqual([null]);
    const go = (thread: string, person: string): Promise<unknown> =>
      database.prepare("INSERT INTO event_goers (thread_id, person_id, added_at) VALUES (?1, ?2, '2026-12-10T00:00:00.000Z')").bind(thread, person).run();
    await go("t1", "p1");
    await expect(go("t1", "p1")).rejects.toThrow(/UNIQUE|PRIMARY KEY/);
    await expect(go("t1", "nobody")).rejects.toThrow(/FOREIGN KEY/);
    await expect(go("nothing", "p1")).rejects.toThrow(/FOREIGN KEY/);
  });
});
