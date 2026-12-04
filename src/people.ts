// The people calls under /threads/api/people, behind the threads' Access application and the door's own check of
// who is calling (src/threads.ts routes here once the caller is named): everyone Suresh deals with, each a person
// with a number (src/store.ts, migrations/0012_people.sql): people he invited, visitors who wrote to him from the
// site or on a public thread with an address, and people who told him something in person.
//
//   GET  /threads/api/people              owner and sync: everyone, whoever was last in touch first
//   GET  /threads/api/people/<n>          owner and sync: one person, their threads, what they said and their distribution acts
//   POST /threads/api/people/<n>          {"name"} | {"email"} | {"note"}   owner
//   POST /threads/api/people/<n>/contacts {"kind", "value"}                  owner: set, replace, clear; sync: fill
//
// A person's page holds what other people said to him, so only he and the sync read it, and only he changes it,
// from his own page: an invited person is refused 403 `owner-only` on every call, and the sync on a change, before
// anything is read, so the refusal says nothing about a number. A number nobody has answers 404 `no-person`.
//
// The one thing about a person the sync may write is a handle they have none of, through the person's own contacts
// call, so the change call above stays his alone by its route. A handle (site/app/contacts.js: a kind, and a profile
// link or the handle itself, 400 `contact` for anything else) is one per kind and belongs to one person, a site
// excepted: 409 `contact-taken` with the holder's number, as for an address. He sets, replaces, or clears with a null
// value, from his own page. The sync only fills: a kind they have none of is kept as its addition, the same value
// again answers 200 unchanged (a rerun is safe), a different one 409 `has-contact`, and a clear 403 `owner-only`. The
// answer is the person as they now stand, with `contactAdded` true when this call kept a new value.
//
// Everyone is answered whoever was last in touch first, each with their photo (`photo`, a Gravatar the hourly run
// copied once they were invited, src/photos.ts), how he knows them (the counts) and whether
// anything of theirs is live (`dropped` when it isn't: only ever in threads he dropped). A person's call adds his
// own notes on them, every thread they are in with how (`roles`: `sent` a site note, `told` him, `invited`, their
// invitation `removed`, `wrote` a comment or note there, `met` in its meeting), shaped as the threads' calls shape a
// thread, its meeting included, and what they said, newest first: their site notes, their comments as an invited
// person, and their notes on public threads with whether each is waiting or dropped. Up to 200 of each; `truncated`
// says there are more. The counts include the meetings they are in (`met`), the collections shared with them now
// (`collections`) and the distribution acts that name them (`acted`), and a person's call names those collections and
// lists those acts, newest first (`acts`, up to 200, voided ones left out; src/distribution.ts); `invited` holds while
// either kind of invitation stands.
//
// A change is one field: their name; their address, given once while they have none (lowercased, never his own,
// 409 `has-email` once they have one, 409 `email-taken` with the number of the person who holds it), because it is
// what an invited person signs in with; or his notes on them, Markdown, which an empty text clears. Nothing about a
// person has a history: a person isn't a thread, and his notes are his own words. Nothing personal is logged.

import type { Caller } from "./access.ts";
import type { Bindings } from "./bindings.ts";
import { json, type JsonValue } from "./json.ts";
import { sameOrigin } from "./request.ts";
import {
  editPerson,
  findPerson,
  listPeople,
  setContact,
  threadsOfPerson,
  wordsOfPerson,
  type PeopleRow,
  type PersonChange,
  type PersonThreadRow,
  type ThreadRow,
  type WordsRow,
} from "./store.ts";
import { inKindOrder } from "../site/app/contacts.js";
import { collectionsOfPerson } from "./collections-store.ts";
import { personActs } from "./distribution.ts";
import { MAX_BODY, MAX_CHANGE_BYTES, MAX_PERSON_NAME, MAX_TEXT_BYTES, exactly, lengthRefusal, line, readContact, readEmail, readJson, refuse, text } from "./wire.ts";

/** The most people the list answers; `truncated` says there are more. */
const EVERYONE = 1000;
/** The most threads, and the most words, one person's call answers. */
const SHOWN = 200;
/** A person's number as a path names it: no sign, no leading zero, at most nine digits. */
const NUMBER_SHAPE = /^[1-9]\d{0,8}$/;

/** How the door shapes a thread for its reader (src/threads.ts), so a person's threads read as every list's do. */
export type ThreadView = (row: ThreadRow) => { readonly [key: string]: JsonValue };

/** A handle as a person's reads carry it. */
interface ContactView {
  readonly kind: string;
  readonly value: string;
  readonly by: string;
  readonly at: string;
  readonly [key: string]: JsonValue;
}

/** A person as the owner and the sync read them. */
export function personView(row: PeopleRow): { readonly [key: string]: JsonValue } {
  return {
    number: row.number,
    name: row.name,
    email: row.email,
    photo: row.photo_id,
    createdAt: row.created_at,
    // In the kinds' order: who kept each (`by`, `owner` or `sync`) and when.
    contacts: inKindOrder(JSON.parse(row.contacts) as ContactView[]),
    lastContact: row.last_contact,
    // Invited to a thread or to a collection: either is what lets them sign in.
    invited: row.invited + row.collections > 0,
    dropped: row.live === 0,
    counts: {
      sent: row.sent,
      told: row.told,
      invited: row.invited,
      removed: row.removed,
      commented: row.commented,
      noted: row.noted,
      met: row.met,
      collections: row.collections,
      acted: row.acted,
    },
  };
}

/** How a person is in a thread, in a fixed order. */
function rolesOf(row: PersonThreadRow): string[] {
  const roles: string[] = [];
  if (row.mine === 1) roles.push(row.source === "told" ? "told" : "sent");
  if (row.membership !== null) roles.push(row.membership);
  if (row.wrote > 0) roles.push("wrote");
  if (row.attends === 1) roles.push("met");
  return roles;
}

function wordsView(row: WordsRow): { readonly [key: string]: JsonValue } {
  return { kind: row.kind, thread: { number: row.number, title: row.title }, body: row.body, at: row.at, state: row.state, audience: row.audience };
}

async function everyone(env: Bindings): Promise<Response> {
  const people = await listPeople(env.DB, EVERYONE + 1);
  return json(200, { people: people.slice(0, EVERYONE).map(personView), truncated: people.length > EVERYONE });
}

async function one(number: number, env: Bindings, shape: ThreadView): Promise<Response> {
  const person = await findPerson(env.DB, number);
  if (person === null) return refuse(404, "no-person");
  const [threads, words, collections, acted] = await Promise.all([
    threadsOfPerson(env.DB, person.id, SHOWN + 1),
    wordsOfPerson(env.DB, person.id, SHOWN + 1),
    collectionsOfPerson(env.DB, person.id),
    personActs(env.DB, person.id),
  ]);
  return json(200, {
    person: { ...personView(person), note: person.note },
    collections,
    threads: threads.slice(0, SHOWN).map((row) => ({ ...shape(row), roles: rolesOf(row) })),
    words: words.slice(0, SHOWN).map(wordsView),
    acts: acted.acts,
    truncated: threads.length > SHOWN || words.length > SHOWN || acted.more,
  });
}

/** The change a request asks for, or the reason it is refused. */
function readChange(value: unknown, env: Bindings): PersonChange | "person" | "owner" {
  const name = exactly(value, ["name"]);
  if (name !== null) {
    const given = line(name.name, MAX_PERSON_NAME);
    return given === null ? "person" : { name: given };
  }
  const email = exactly(value, ["email"]);
  if (email !== null) {
    const given = readEmail(email.email, env);
    return typeof given === "string" ? given : { email: given.email };
  }
  const note = exactly(value, ["note"]);
  if (note === null) return "person";
  const given = text(note.note, MAX_BODY);
  if (given === null) return "person";
  return { note: given === "" ? null : given };
}

async function change(request: Request, number: number, env: Bindings): Promise<Response> {
  const length = lengthRefusal(request, MAX_TEXT_BYTES);
  if (length !== null) return length;
  const asked = readChange(await readJson(request), env);
  if (typeof asked === "string") return refuse(400, asked);
  const changed = await editPerson(env.DB, number, asked);
  if (changed === "no-person") return refuse(404, "no-person");
  if (changed === "has-email") return refuse(409, "has-email");
  if ("taken" in changed) {
    console.log(JSON.stringify({ refused: 409, reason: "email-taken" }));
    return json(409, { reason: "email-taken", number: changed.taken });
  }
  return json(200, { person: { ...personView(changed), note: changed.note } });
}

/** A handle kept or cleared, by the owner or filled by the sync (the header says what each may do). */
async function contact(request: Request, number: number, env: Bindings, by: "owner" | "sync"): Promise<Response> {
  // A handle is one small object: a kind and a site's address of at most 2,048 characters.
  const length = lengthRefusal(request, 4 * MAX_CHANGE_BYTES);
  if (length !== null) return length;
  const asked = readContact(await readJson(request));
  if (asked === "contact") return refuse(400, "contact");
  if (asked.value === null && by === "sync") return refuse(403, "owner-only");
  const kept = await setContact(env.DB, number, asked.kind, asked.value, by);
  if (kept === "no-person") return refuse(404, "no-person");
  if (kept === "has-contact") return refuse(409, "has-contact");
  if ("taken" in kept) {
    console.log(JSON.stringify({ refused: 409, reason: "contact-taken" }));
    return json(409, { reason: "contact-taken", number: kept.taken });
  }
  return json(200, { person: { ...personView(kept.person), note: kept.person.note }, contactAdded: kept.added });
}

/**
 * Answers every request under /threads/api/people for a caller the door has named; `shape` is how the door shapes
 * a thread for them. Every refusal of a caller comes before anything is read.
 */
export async function handlePeople(request: Request, url: URL, env: Bindings, caller: Caller, shape: ThreadView): Promise<Response> {
  const route = /^\/threads\/api\/people(?:\/([^/]+)(\/contacts)?)?$/.exec(url.pathname);
  if (route === null) return json(404, { reason: "not-found" });
  const given = route[1];
  const contacts = route[2] !== undefined;
  const allowed = given === undefined ? "GET" : contacts ? "POST" : "GET, POST";
  if (!allowed.split(", ").includes(request.method)) return json(405, { reason: "method" }, { Allow: allowed });
  if (caller.caller === "member") return refuse(403, "owner-only");
  if (request.method === "POST") {
    // The sync may fill a handle through the contacts call alone; every other change is his.
    if (caller.caller !== "owner" && !contacts) return refuse(403, "owner-only");
    if (caller.caller === "owner" && !sameOrigin(request)) return refuse(403, "origin");
  }
  if (url.search !== "") return refuse(400, "query");
  if (given === undefined) return everyone(env);
  if (!NUMBER_SHAPE.test(given)) return refuse(404, "no-person");
  if (contacts) return contact(request, Number(given), env, caller.caller === "owner" ? "owner" : "sync");
  return request.method === "GET" ? one(Number(given), env, shape) : change(request, Number(given), env);
}
