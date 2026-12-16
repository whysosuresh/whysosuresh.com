// The inbox's command-line client: how the recorder sync, and any session on Suresh's Mac, lists, adds, moves,
// comments on, rewrites and reads the threads in Suresh's private inbox through the threads' calls
// (src/threads.ts), naming each thread by its number, and reads the people he deals with (src/people.ts) by
// theirs, changing nothing about them but filling a handle they have none of (`contact`), as the sync's Cloudflare
// Access service token. Its client
// id is wrangler.jsonc's public var; its secret comes only from the environment (`INBOX_SYNC_CLIENT_SECRET`), is
// sent only in the Access header, and is never printed or written anywhere. Every answer is one JSON line on
// stdout; a refusal exits non-zero with the Worker's reason. Words (a comment, a summary, a main text) come on
// stdin, so quotes and line breaks need no escaping. A page (a Claude artifact's own HTML) comes from a file,
// because pages are large, and is refused here past the Worker's 16 MiB before it is sent; a link is an address on
// claude.ai. A meeting is set on a thread by its when (a day, or a moment always with its zone), and its people are
// added by their person number, or by name as someone new. An ask (a questions page anyone answers by one link) is
// made a draft from a thread whose page holds its questions, and closed; it has no verb that opens one, because
// putting it before strangers is Suresh's own act, from his page. His journal (src/journal.ts) is read and written
// under `journal`: an entry's page text comes on stdin and is saved on the version it was built on, so a save built on
// an older text is refused as stale and the sync reads, rebuilds and writes again; a photo goes up from a file and comes
// back to one, byte for byte. His collections (src/collections.ts), the named sets he keeps threads in, are listed,
// read, made and changed by number: a thread kept, taken out or moved to a place, a rule set or cleared, a collection
// pinned or renamed; sharing one and making it public have no verb, because they are his own acts, from his page.
// Distribution (src/distribution.ts) is read as a product's room, and written as a distribution run ends: its acts from
// stdin, one JSON object a line and one call each, a wrong act voided by its id, a platform's state, and a week's numbers.
// A reminder is set on a thread by the day it starts and its repeat in days, moved for one time, marked done for the
// day it is due (read from the thread first, so a second Done is refused rather than skipping a time), and cleared;
// `reminders` lists every one, soonest first, with whether it is due today in his zone.
// An event (a thread he might go to) is set by its state, whether he goes and who of us goes, keeping what isn't
// given from the thread as it stands, or cleared; `events` reads the Events room and lays it out by day with the
// clashes and double bookings worked out by site/app/events.js, the rule the page draws by, so the sync's report and
// the page never disagree.
// This module is the logic, with fetch, the environment and
// the streams handed in, so the tests drive it with a played fetch; tools/inbox/inbox.ts is the entry point
// that hands it the real ones.

import { readFileSync } from "node:fs";
import { LISTS } from "../../site/app/standing.js";
import { CONTACT_KINDS } from "../../site/app/contacts.js";
import { ANSWERS, STATES, clashes, doubleBooked, glance, isAnswer, isState, layout, needs, type EventThread } from "../../site/app/events.js";

/** The threads' host, where the calls go (site/hosts.js). */
export const ORIGIN = "https://hey.whysosuresh.com";
/** The environment variable that carries the service token's secret. */
export const SECRET_VARIABLE = "INBOX_SYNC_CLIENT_SECRET";
/** The lists the Worker answers, by the one map the page and the Worker share (site/app/standing.js). */
const TABS: readonly string[] = Object.keys(LISTS);
const ACTIONS = ["act", "discuss", "unsort", "done", "drop", "reopen", "space", "file"];
const FIELDS = ["summary", "body"];
/** The largest page the Worker keeps: 16 MiB, claude.ai's own limit. */
export const MAX_PAGE_BYTES = 16 * 1024 * 1024;
/** The pages one `list` follows at most: 50 threads each, far beyond what any tab holds. */
const MAX_PAGES = 200;
/** A thread's number: no sign, no leading zero, at most nine digits. */
const NUMBER_SHAPE = /^[1-9]\d{0,8}$/;
/** Where the threads' calls live. */
const THREADS = "/threads/api/threads";
/** Where the people calls live. */
const PEOPLE = "/threads/api/people";
/** Where the asks' list lives. */
const ASKS = "/threads/api/asks";
/** Where the reminders' list lives. */
const REMINDERS = "/threads/api/reminders";
/** A repeat in days as typed: 1 to 366, which the Worker checks again. */
const EVERY_SHAPE = /^[1-9]\d{0,2}$/;
/** Where the Events room lives. */
const EVENTS = "/threads/api/events";
/** Where the collections' calls live. */
const COLLECTIONS = "/threads/api/collections";
/** Where the journal's calls live. */
const JOURNAL = "/threads/api/journal";
/** Where distribution's calls live. */
const DISTRIBUTION = "/threads/api/distribution";
/** The products with a distribution, as the Worker names them. */
const PRODUCTS = ["stigmer", "capsjump"];
/** An act's id, as its write answered it. */
const ACT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** An ISO week, as a reading names it: 2026-W47; the Worker refuses one that isn't real. */
const WEEK_SHAPE = /^\d{4}-W\d{2}$/;
/** A reading's value as typed: a whole number from 0. */
const VALUE_SHAPE = /^(?:0|[1-9]\d{0,11})$/;
/** A journal entry's key: a day (2026-11-06) or an ISO week (2026-W44); the Worker refuses one that isn't real. */
const KEY_SHAPE = /^\d{4}-(?:\d{2}-\d{2}|W\d{2})$/;
const DAY_SHAPE = /^\d{4}-\d{2}-\d{2}$/;
/** A version as typed: no sign, no leading zero, at most nine digits; a base may also be 0, a new entry's. */
const VERSION_SHAPE = /^[1-9]\d{0,8}$/;
const BASE_SHAPE = /^(?:0|[1-9]\d{0,8})$/;
/** A photo's id, as its upload answered it. */
const PHOTO_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
/** The largest journal photo the Worker keeps: 4 MiB. */
export const MAX_PHOTO_BYTES = 4 * 1024 * 1024;
/** A photo's type, by its file's extension. */
const PHOTO_TYPES: Record<string, string> = { jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png" };

export const USAGE = `Usage: inbox <verb> [arguments]

  list <pending|look|act|discuss|done>
                                  every thread in that list, newest number first, one JSON line each, with
                                  its meeting (null when it isn't one): pending is every open thread, look
                                  the new ones, act the to-dos, discuss those to discuss, done the closed
  add                             threads from stdin, one JSON object per line; one result line each
  move <number> <action> [--reason <text>] [--space <space>] [--link <issue address>]
                                  one move: act, discuss, unsort, done, drop, reopen, space, file
  comment <number> [--only-me]    a comment from stdin (Markdown), added to the thread; --only-me keeps it
                                  from the people the thread is shared with
  edit <number> <summary|body>    the thread's living summary or main text, replaced by stdin;
                                  an empty summary clears it
  show <number>                   the thread with its comments and history, its page's versions, its
                                  link, its meeting and the people it is shared with, as one JSON line; a comment
                                  names where it sits: the comment it replies to (parent), the page's
                                  question it answers (question) or the page's words it is on (quote)
  page <number> <file> [--from <claude.ai address>]
                                  the HTML file as the thread's page, a new version of it; --from names the
                                  artifact it was read from
  link <number> <claude.ai address> [--title <text>]
                                  the thread's link to an artifact that only works on claude.ai
  link <number> --clear           the link removed; the thread shows its page again, or its text
  meeting <number> --when <when> [--minutes <n>] [--where <text>]
                                  the thread is a meeting: --when is a day (2026-11-09, its time not set)
                                  or a moment with its zone (2026-11-09T15:00+05:30); --minutes its length
                                  (5 to 1440), --where one line; setting it again replaces all three
  meeting <number> --clear        the thread is no meeting, and its people are taken off it
  remind <number> --start <day> [--every <days>]
                                  a reminder on the thread: once on the day, or every <days> days from it (7 is
                                  every week, 1 every day); it comes due on Today in Suresh's zone and never
                                  moves the thread; a weekly one started on a day gone by is next due on its
                                  coming day; setting it again replaces it
  remind <number> --snooze <day>  this time only moved to the day (Later); a repeat keeps its rhythm
  remind <number> --done          the reminder done for the day it is due: once, it ends; a repeat goes to its
                                  next day after today, missed times never piling up
  remind <number> --clear         the reminder removed
  reminders                       every thread with a reminder, soonest due first, one JSON line each: its
                                  number, title, status, reminder ({start, on, every}), due and dueSince; a
                                  dropped thread's is never due
  event <number> [--state <${STATES.join("|")}>] [--me | --not-me] [--goer <person number>]...
                [--goer-new <name>]... [--no-goers] [--link <https address> | --no-link]
                [--closes <YYYY-MM-DD> | --no-closes]
                                  the thread is an event: where it stands (found is not applied yet, applied is
                                  a seat not confirmed), whether Suresh goes himself, and who of us goes (each
                                  --goer a person by number, --goer-new someone People doesn't hold, always a
                                  new person); what isn't given is kept from the thread as it stands, and any
                                  goer flag replaces who goes; --link is where he registers and --closes the
                                  last day it is open, which the Events room shows as his next step; never
                                  moves the thread, so keep its status in step yourself
  event <number> --clear          the thread is no event, and nobody goes
  answer <number> <${ANSWERS.join("|")}|none> [--person <number>]
                                  where one person stands on an event, Suresh's own unless --person names one of
                                  ours: skipped is not going, none takes the answer back; the event's state
                                  follows everyone's, and one skipped or gone to takes none
  events                          the Events room as one JSON line: today, the Events collection's number, the
                                  days coming with each event and the day's clashes and doubleBooked, undated,
                                  off (coming, but skipped or on a closed thread),
                                  past (90 days), unanswered, unset (threads in Events with no state), needs
                                  (to apply, to answer) and the room's glance line
  attendees <number> (--add <person number> | --new <name> | --remove <person number>)...
                                  the meeting's people changed, one call each in the order given: --add a
                                  person by their number, --new someone inbox people doesn't hold (a new
                                  person with no address), --remove a person; prints the thread after the
                                  last, and stops at the first refusal, keeping the changes before it
  people                          everyone he deals with, whoever was last in touch first, one JSON line each;
                                  their counts include the meetings they are in (met)
  person <number>                 one person (by their number) with their threads and what they said, as
                                  one JSON line; a thread they are in a meeting on has the role met; people and
                                  person carry their handles (contacts: kind, value, by, at)
  contact <person number> <${CONTACT_KINDS.map((known) => known.kind).join("|")}> <link or handle>
                                  the person's handle of that kind filled, when they have none: prints the
                                  person and contactAdded; the same handle again changes nothing, a different
                                  one is refused (has-contact), as is a handle someone else holds
                                  (contact-taken, with their number); changing or removing one is Suresh's own,
                                  from his page
  asks                            every ask, drafts first, one JSON line each: its thread's number, title,
                                  slug, state, how many answered and when last
  ask <number> --slug <slug>      the thread (his own, its page the questions) made an ask, a draft at
                                  hey.whysosuresh.com/ask/<slug>; he opens it himself, in Asks
  ask <number> --close            the ask closed: it takes no more answers
  collections [--find <words>]    every collection, pinned ones first, then the most recently changed, one JSON
                                  line each: its number, name, description, rule, pinned and how many threads;
                                  --find only those whose name or description holds the words
  collection <number>             the collection with every thread in it, in his order, as one JSON line
  collection new <name> [--description <text>]
                                  a new collection; a name is unique, ignoring case
  collection <number> (--add <thread> | --remove <thread> | --move <thread> --to <place> | --rule <prefix>
                      | --no-rule | --pin | --unpin | --name <text> | --description <text>)...
                                  the collection changed, one call each in the order given: --add keeps a
                                  thread at its end, --remove takes one out, --move puts one at a place (1 is
                                  the top), --rule keeps every new thread whose title begins with the prefix,
                                  --no-rule stops that; prints the collection after the last, and stops at the
                                  first refusal, keeping the changes before it. Sharing a collection and making
                                  it public are Suresh's own, from his page
  journal list                    every journal entry's newest version, newest first, one JSON line each: its key,
                                  kind, version, title, one line, stories, photos and question
  journal read <key> [--version <n>]
                                  one entry (a day, 2026-11-06, or a week, 2026-W44) as one JSON line: its text,
                                  every version and a day's typed answers; --version an earlier text
  journal write <key> --base <version>
                                  the page text on stdin saved as a new version, built on <version> (0 for a new
                                  entry); a save built on an older version is refused, printing
                                  {"reason":"stale","version":<newest>}: read again, rebuild, write again
  journal photo <file>            a JPEG or PNG uploaded for a page, which names it ![caption](photo:<id>)
  journal photo-read <id> <file>  the photo's bytes written to the file, as uploaded
  journal answers <day>           the answers typed to the day's question, oldest first; the newest is the answer
  journal storylines              every storyline's trail across the days, one JSON line each
  distribution [--product <stigmer|capsjump>] [--since <day>]
                                  the product's room as one JSON line (stigmer when not named): its platforms, its
                                  acts since the day (35 days back when not named, 90 at most), newest first, its
                                  readings of the last 12 weeks, the open threads of the Distribution collection
                                  in its space, and the newest Engage log thread
  acts                            acts from stdin, one JSON object per line ({"ref", "at", "product", "platform",
                                  "kind", "line"}, and "audience", "url", "conversation", "person" when known; a
                                  person is a number, {"name"}, or {"name", "contact": {"kind", "value"}} with a
                                  handle seen (not a site), which finds them first and is given to them when
                                  they have none of its kind); one call and one result line each, with
                                  contactAdded; an act whose ref is already there is answered as it stands,
                                  with status 200
  act <id> --void                 the act voided: it stays in the log, and no read or count shows it
  platform <stigmer|capsjump> <platform> --state <active|warming|hold|later> [--note <text>] [--until <day>]
                                  [--pace <n>]
                                  where the platform stands now, replacing what it was (a flag left out clears
                                  it); the change is written as an event act too
  readings <stigmer|capsjump> <week> --<metric> <value>...
                                  the week's numbers (2026-W47), one flag each (--outside-stars 4 is the metric
                                  outside_stars); a second reading that week replaces the first

The service token's secret is read from ${SECRET_VARIABLE}; the client id from wrangler.jsonc.
Exit status: 0 when every request was answered as asked, 1 on any refusal, 2 on a usage error.
`;

/** What the client needs from the world. */
export interface Io {
  readonly fetch: (url: string, init: RequestInit) => Promise<Response>;
  readonly env: Readonly<Record<string, string | undefined>>;
  /** The whole of stdin, read only by `add`, `acts`, `comment`, `edit` and `journal write`. */
  readonly stdin: () => Promise<string>;
  /** A file's bytes, read only by `page` and `journal photo`; throws when it can't be read. */
  readonly readFile: (path: string) => Uint8Array;
  /** Writes a file's bytes, only for `journal photo-read`; throws when it can't be written. */
  readonly writeFile: (path: string, bytes: Uint8Array) => void;
  readonly out: (line: string) => void;
  readonly err: (line: string) => void;
  /** The service token's client id. */
  readonly clientId: string;
  /** The moment it is, read only by `events`; the machine's clock when not given. */
  readonly now?: () => number;
}

/** The sync's client id, read from wrangler.jsonc's vars as the Worker reads it. */
export function readClientId(wranglerPath: URL): string {
  const value = /"INBOX_SYNC_CLIENT_ID": "([^"]+)"/.exec(readFileSync(wranglerPath, "utf8"))?.[1];
  if (value === undefined) throw new Error("wrangler.jsonc names no INBOX_SYNC_CLIENT_ID");
  return value;
}

/** One answer from the inbox: its status and its JSON, or a reason when it isn't the Worker's JSON. */
interface Answer {
  readonly status: number;
  readonly body: Record<string, unknown>;
}

class Usage extends Error {}

async function call(io: Io, secret: string, path: string, init: { method: string; body?: string | Uint8Array; type?: string }): Promise<Answer> {
  const headers: Record<string, string> = { "CF-Access-Client-Id": io.clientId, "CF-Access-Client-Secret": secret };
  if (init.body !== undefined) headers["Content-Type"] = init.type ?? "application/json";
  let response: Response;
  try {
    // A refused service token is sent to Access's sign-in page; following it would only fetch HTML.
    const sent: RequestInit = { method: init.method, headers, redirect: "manual" };
    if (init.body !== undefined) sent.body = init.body;
    response = await io.fetch(`${ORIGIN}${path}`, sent);
  } catch {
    return { status: 0, body: { reason: "unreachable" } };
  }
  if (response.status >= 300 && response.status < 400) return { status: response.status, body: { reason: "sign-in" } };
  const type = response.headers.get("Content-Type") ?? "";
  if (!type.startsWith("application/json")) return { status: response.status, body: { reason: response.status === 401 ? "token" : `http-${response.status}` } };
  try {
    const body: unknown = await response.json();
    if (typeof body === "object" && body !== null && !Array.isArray(body)) return { status: response.status, body: body as Record<string, unknown> };
  } catch {
    // Falls through to the reason below.
  }
  return { status: response.status, body: { reason: "answer" } };
}

function reasonOf(answer: Answer): string {
  return typeof answer.body.reason === "string" ? answer.body.reason : `http-${answer.status}`;
}

/** The thread's number from the command line, or a usage error naming the verb. */
function numberOf(verb: string, given: string | undefined): string {
  if (given === undefined || !NUMBER_SHAPE.test(given)) throw new Usage(`${verb} takes a thread's number, such as 42`);
  return given;
}

/** Prints one key of a 200 or 201 answer, or reports the refusal; answers the exit status. */
function report(io: Io, verb: string, answer: Answer, key: string | null): number {
  if (answer.status !== 200 && answer.status !== 201) {
    io.err(`inbox: ${verb} refused (${answer.status} ${reasonOf(answer)})`);
    return 1;
  }
  io.out(JSON.stringify(key === null ? answer.body : (answer.body[key] ?? null)));
  return 0;
}

async function list(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [tab, ...rest] = args;
  if (tab === undefined || !TABS.includes(tab) || rest.length > 0) throw new Usage(`list takes one list: ${TABS.join(", ")}`);
  let before: string | null = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const query: string = `?tab=${tab}${before === null ? "" : `&before=${before}`}`;
    const answer = await call(io, secret, `${THREADS}${query}`, { method: "GET" });
    if (answer.status !== 200) {
      io.err(`inbox: list refused (${answer.status} ${reasonOf(answer)})`);
      return 1;
    }
    const threads = Array.isArray(answer.body.threads) ? (answer.body.threads as unknown[]) : [];
    for (const one of threads) io.out(JSON.stringify(one));
    before = typeof answer.body.next === "number" && NUMBER_SHAPE.test(String(answer.body.next)) ? String(answer.body.next) : null;
    if (before === null) return 0;
  }
  io.err(`inbox: list stopped after ${MAX_PAGES} pages`);
  return 1;
}

async function add(io: Io, secret: string, args: readonly string[]): Promise<number> {
  if (args.length > 0) throw new Usage("add takes its threads on stdin, one JSON object per line");
  const lines = (await io.stdin()).split("\n");
  let failed = false;
  let any = false;
  for (const [index, text] of lines.entries()) {
    if (text.trim() === "") continue;
    any = true;
    const line = index + 1;
    try {
      JSON.parse(text);
    } catch {
      io.out(JSON.stringify({ line, status: 0, reason: "not-json" }));
      failed = true;
      continue;
    }
    const answer = await call(io, secret, THREADS, { method: "POST", body: text });
    if (answer.status === 200 || answer.status === 201) {
      io.out(JSON.stringify({ line, status: answer.status, thread: answer.body.thread ?? null }));
    } else {
      io.out(JSON.stringify({ line, status: answer.status, reason: reasonOf(answer) }));
      failed = true;
    }
  }
  if (!any) throw new Usage("add read no threads on stdin");
  return failed ? 1 : 0;
}

/** The flags `move` takes, each with a value, and the change key each fills. */
const FLAGS: Record<string, string> = { "--reason": "reason", "--space": "space", "--link": "link" };

async function move(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, action, ...rest] = args;
  const number = numberOf("move", given);
  if (action === undefined || !ACTIONS.includes(action)) throw new Usage(`move takes a thread's number and an action: ${ACTIONS.join(", ")}`);
  const change: Record<string, string> = { action };
  for (let i = 0; i < rest.length; i += 2) {
    const key = FLAGS[rest[i] ?? ""];
    const value = rest[i + 1];
    if (key === undefined || value === undefined) throw new Usage(`move: unknown flag or missing value at ${rest[i] ?? ""}`);
    change[key] = value;
  }
  // The inbox requires a drop's reason key, and an empty one means none.
  if (action === "drop" && change.reason === undefined) change.reason = "";
  return report(io, "move", await call(io, secret, `${THREADS}/${number}`, { method: "POST", body: JSON.stringify(change) }), "thread");
}

/**
 * A comment's Markdown from stdin, as is: quotes and line breaks need no escaping. `--only-me` writes it for the
 * owner alone, never shown to the people a thread is shared with.
 */
async function comment(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, ...rest] = args;
  const number = numberOf("comment", given);
  const onlyMe = rest.length === 1 && rest[0] === "--only-me";
  if (rest.length > 0 && !onlyMe) throw new Usage("comment takes a thread's number and --only-me at most, and its words on stdin");
  const body = await io.stdin();
  if (body.trim() === "") throw new Usage("comment read nothing on stdin");
  const sent = onlyMe ? { body, audience: "owner" } : { body };
  return report(io, "comment", await call(io, secret, `${THREADS}/${number}/comments`, { method: "POST", body: JSON.stringify(sent) }), "comment");
}

/** A thread's living summary or main text, replaced by stdin; nothing on stdin clears the summary. */
async function edit(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, field, ...rest] = args;
  const number = numberOf("edit", given);
  if (field === undefined || !FIELDS.includes(field) || rest.length > 0) throw new Usage(`edit takes a thread's number and ${FIELDS.join(" or ")}, and the text on stdin`);
  const text = await io.stdin();
  if (field === "body" && text.trim() === "") throw new Usage("edit body read nothing on stdin; a thread always has a main text");
  return report(io, "edit", await call(io, secret, `${THREADS}/${number}/text`, { method: "POST", body: JSON.stringify({ field, text }) }), "thread");
}

/** A thread with its comments and history, as the Worker answers it. */
async function show(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, ...rest] = args;
  const number = numberOf("show", given);
  if (rest.length > 0) throw new Usage("show takes one thread's number");
  return report(io, "show", await call(io, secret, `${THREADS}/${number}`, { method: "GET" }), null);
}

/** A file as a new version of the thread's page, refused here when it is larger than the Worker keeps. */
async function page(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, file, ...rest] = args;
  const number = numberOf("page", given);
  if (file === undefined || file.startsWith("--")) throw new Usage("page takes a thread's number and an HTML file");
  let from: string | null = null;
  if (rest.length > 0) {
    if (rest.length !== 2 || rest[0] !== "--from" || rest[1] === undefined) throw new Usage("page takes only --from <claude.ai address> after the file");
    from = rest[1];
  }
  let bytes: Uint8Array;
  try {
    bytes = io.readFile(file);
  } catch {
    io.err(`inbox: page can't read ${file}`);
    return 1;
  }
  if (bytes.byteLength > MAX_PAGE_BYTES) {
    io.err(`inbox: page refused (${file} is ${bytes.byteLength} bytes; the most is ${MAX_PAGE_BYTES})`);
    return 1;
  }
  const query = from === null ? "" : `?${new URLSearchParams({ from }).toString()}`;
  return report(io, "page", await call(io, secret, `${THREADS}/${number}/pages${query}`, { method: "POST", body: bytes, type: "text/html; charset=utf-8" }), "version");
}

/** A thread's link to an artifact on claude.ai, with a title, or removed with --clear. */
async function link(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, address, ...rest] = args;
  const number = numberOf("link", given);
  if (address === undefined) throw new Usage("link takes a thread's number and a claude.ai address, or --clear");
  let change: { url: string; title: string };
  if (address === "--clear") {
    if (rest.length > 0) throw new Usage("link --clear takes nothing more");
    change = { url: "", title: "" };
  } else {
    if (rest.length !== 0 && (rest.length !== 2 || rest[0] !== "--title" || rest[1] === undefined)) throw new Usage("link takes only --title <text> after the address");
    change = { url: address, title: rest[1] ?? "" };
  }
  return report(io, "link", await call(io, secret, `${THREADS}/${number}/link`, { method: "POST", body: JSON.stringify(change) }), "thread");
}

/** A length in minutes as typed: whole digits only, so the Worker sees a number. */
const MINUTES_SHAPE = /^\d{1,4}$/;

/** A thread's meeting set by its when, with a length and a where, or cleared with --clear. */
async function meeting(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, ...rest] = args;
  const number = numberOf("meeting", given);
  // Clearing sends every key null, as the Worker asks.
  const change: { when: string | null; minutes: number | null; where: string | null } = { when: null, minutes: null, where: null };
  if (rest.length !== 1 || rest[0] !== "--clear") {
    for (let i = 0; i < rest.length; i += 2) {
      const flag = rest[i];
      const value = rest[i + 1];
      if (value === undefined) throw new Usage(`meeting: missing value after ${flag ?? ""}`);
      if (flag === "--when" && change.when === null) change.when = value;
      else if (flag === "--minutes" && change.minutes === null && MINUTES_SHAPE.test(value)) change.minutes = Number(value);
      else if (flag === "--where" && change.where === null) change.where = value;
      else throw new Usage(`meeting: unknown, repeated or malformed flag at ${flag ?? ""}`);
    }
    if (change.when === null) throw new Usage("meeting takes a thread's number and --when <day or moment with its zone>, or --clear");
  }
  return report(io, "meeting", await call(io, secret, `${THREADS}/${number}/meeting`, { method: "POST", body: JSON.stringify(change) }), "thread");
}

/** A thread's reminder set, moved for one time, marked done, or cleared: one flag shape each. */
async function remind(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, flag, value, ...rest] = args;
  const number = numberOf("remind", given);
  const path = `${THREADS}/${number}/reminder`;
  const send = async (change: unknown): Promise<number> => report(io, "remind", await call(io, secret, path, { method: "POST", body: JSON.stringify(change) }), "thread");
  if (flag === "--clear" && value === undefined) return send({ start: null, every: null });
  if (flag === "--snooze" && value !== undefined && DAY_SHAPE.test(value) && rest.length === 0) return send({ snooze: value });
  if (flag === "--start" && value !== undefined && DAY_SHAPE.test(value)) {
    if (rest.length === 0) return send({ start: value, every: null });
    if (rest.length === 2 && rest[0] === "--every" && EVERY_SHAPE.test(rest[1] ?? "")) return send({ start: value, every: Number(rest[1]) });
    throw new Usage("remind: --every takes a whole number of days, 1 to 366");
  }
  if (flag === "--done" && value === undefined) {
    // Done names the day it is due as the thread says now, so a second Done finds it moved on and is refused.
    const shown = await call(io, secret, `${THREADS}/${number}`, { method: "GET" });
    if (shown.status !== 200) return report(io, "remind", shown, null);
    const thread = shown.body.thread as { reminder?: { on?: unknown } | null } | undefined;
    const on = thread?.reminder?.on;
    if (typeof on !== "string") {
      io.err("inbox: remind refused (409 not-a-reminder)");
      return 1;
    }
    return send({ action: "done", on });
  }
  throw new Usage("remind takes a thread's number and --start <day> [--every <days>], --snooze <day>, --done or --clear");
}

/** Every reminder, one line each, as the Worker answers them. */
async function reminders(io: Io, secret: string, args: readonly string[]): Promise<number> {
  if (args.length > 0) throw new Usage("reminders takes nothing more");
  const answer = await call(io, secret, REMINDERS, { method: "GET" });
  if (answer.status !== 200) {
    io.err(`inbox: reminders refused (${answer.status} ${reasonOf(answer)})`);
    return 1;
  }
  for (const one of Array.isArray(answer.body.reminders) ? (answer.body.reminders as unknown[]) : []) io.out(JSON.stringify(one));
  return 0;
}

/** An event's goer as the Worker answers it, and as `event` sends it back. */
interface Goer {
  readonly number?: unknown;
}

/**
 * A thread's event set, keeping what isn't given from the thread as it stands (its state, whether he goes, who goes),
 * or cleared with --clear. The Worker replaces the whole of it, so the thread is read first.
 */
async function event(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, ...rest] = args;
  const number = numberOf("event", given);
  const path = `${THREADS}/${number}/event`;
  const send = async (change: unknown): Promise<number> => report(io, "event", await call(io, secret, path, { method: "POST", body: JSON.stringify(change) }), "thread");
  if (rest.length === 1 && rest[0] === "--clear") return send({ state: null, self: false, goers: [] });
  let state: string | null = null;
  let self: boolean | null = null;
  let goers: unknown[] | null = null;
  // Where he registers and its last day: sent only when given, since the Worker keeps the ones left out.
  const registration: { link?: string | null; closes?: string | null } = {};
  for (let i = 0; i < rest.length; i += 1) {
    const flag = rest[i] ?? "";
    if (flag === "--me" || flag === "--not-me") {
      if (self !== null) throw new Usage("event: --me and --not-me are given once");
      self = flag === "--me";
      continue;
    }
    if (flag === "--no-goers") {
      goers = goers ?? [];
      continue;
    }
    if ((flag === "--no-link" && registration.link === undefined) || (flag === "--no-closes" && registration.closes === undefined)) {
      registration[flag === "--no-link" ? "link" : "closes"] = null;
      continue;
    }
    const value = rest[i + 1];
    i += 1;
    if (flag === "--state" && state === null && value !== undefined && isState(value)) state = value;
    else if (flag === "--goer" && value !== undefined && NUMBER_SHAPE.test(value)) goers = [...(goers ?? []), Number(value)];
    else if (flag === "--goer-new" && value !== undefined && value.trim() !== "") goers = [...(goers ?? []), { name: value }];
    else if (flag === "--link" && registration.link === undefined && value !== undefined && value.startsWith("https://")) registration.link = value;
    else if (flag === "--closes" && registration.closes === undefined && value !== undefined && /^\d{4}-\d{2}-\d{2}$/.test(value)) registration.closes = value;
    else throw new Usage(`event: unknown, repeated or malformed flag at ${flag} (a state is one of ${STATES.join(", ")})`);
  }
  if (rest.includes("--no-goers") && rest.some((flag) => flag === "--goer" || flag === "--goer-new")) throw new Usage("event: --no-goers can't go with --goer or --goer-new");
  if (state === null && self === null && goers === null && Object.keys(registration).length === 0) {
    throw new Usage("event takes a thread's number and --state, --me, --not-me, --goer, --goer-new, --no-goers, --link, --no-link, --closes or --no-closes, or --clear");
  }
  // What isn't given is the thread's own, read now.
  const shown = await call(io, secret, `${THREADS}/${number}`, { method: "GET" });
  if (shown.status !== 200) return report(io, "event", shown, null);
  const now = (shown.body.thread as { event?: { state?: unknown; self?: unknown; goers?: unknown } | null } | undefined)?.event ?? null;
  const keptState = state ?? (now !== null && typeof now.state === "string" ? now.state : null);
  if (keptState === null) throw new Usage(`event: #${number} isn't an event yet, so it needs --state`);
  const keptGoers = goers ?? (now !== null && Array.isArray(now.goers) ? (now.goers as Goer[]).map((goer) => goer.number) : []);
  return send({ state: keptState, self: self ?? (now !== null && now.self === true), goers: keptGoers, ...registration });
}

/** Where one person stands on an event: his own answer, or with --person one of ours by number; `none` takes it back. */
async function answerFor(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, said, ...rest] = args;
  const number = numberOf("answer", given);
  if (said !== "none" && !isAnswer(said)) throw new Usage(`answer takes a thread's number and one of ${ANSWERS.join(", ")} or none`);
  const person = rest.length === 2 && rest[0] === "--person" && NUMBER_SHAPE.test(rest[1] ?? "") ? Number(rest[1]) : null;
  if (rest.length > 0 && person === null) throw new Usage("answer takes nothing more than --person and a person's number");
  const body = { state: said === "none" ? null : said, ...(person === null ? {} : { person }) };
  return report(io, "answer", await call(io, secret, `${THREADS}/${number}/answer`, { method: "POST", body: JSON.stringify(body) }), "thread");
}

/** An event as `events` prints it: enough to report on and act on, by number. */
function eventLine(thread: EventThread): Record<string, unknown> {
  return {
    number: thread.number,
    title: thread.title,
    status: thread.status,
    when: thread.meeting?.when ?? null,
    minutes: thread.meeting?.minutes ?? null,
    where: thread.meeting?.where ?? null,
    state: thread.event?.state ?? null,
    self: thread.event?.self ?? false,
    mine: thread.event?.mine ?? null,
    goers: (thread.event?.goers ?? []).map((goer) => ({ number: goer.number ?? null, name: goer.name, state: goer.state ?? null })),
    link: thread.event?.link ?? null,
    closes: thread.event?.closes ?? null,
    rank: thread.rank ?? null,
  };
}

/** The Events room as one line, laid out by site/app/events.js: the days, each day's clashes and double bookings, and what needs him. */
async function events(io: Io, secret: string, args: readonly string[]): Promise<number> {
  if (args.length > 0) throw new Usage("events takes nothing more");
  const answer = await call(io, secret, EVENTS, { method: "GET" });
  if (answer.status !== 200) return report(io, "events", answer, null);
  const now = (io.now ?? Date.now)();
  const room = layout(Array.isArray(answer.body.events) ? (answer.body.events as EventThread[]) : [], now);
  io.out(
    JSON.stringify({
      today: answer.body.today ?? null,
      collection: answer.body.collection ?? null,
      glance: glance(room, now, "en-IN"),
      needs: needs(room),
      days: room.days.map((day) => ({ key: day.key, events: day.events.map(eventLine), clashes: clashes(day), doubleBooked: doubleBooked(day) })),
      undated: room.undated.map(eventLine),
      off: room.off.map(eventLine),
      past: room.past.map(eventLine),
      unanswered: room.unanswered.map((thread) => thread.number),
      unset: answer.body.unset ?? [],
      team: answer.body.team ?? [],
      truncated: answer.body.truncated === true,
    }),
  );
  return 0;
}

/** The flags `attendees` takes, each a change of one person. */
const ATTENDEE_FLAGS = ["--add", "--new", "--remove"];

/** A meeting's people changed, one call per flag in the order given; the thread after the last is printed. */
async function attendees(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, ...rest] = args;
  const number = numberOf("attendees", given);
  const changes: unknown[] = [];
  for (let i = 0; i < rest.length; i += 2) {
    const flag = rest[i] ?? "";
    const value = rest[i + 1];
    if (!ATTENDEE_FLAGS.includes(flag) || value === undefined) throw new Usage(`attendees: unknown flag or missing value at ${flag}`);
    if (flag !== "--new" && !NUMBER_SHAPE.test(value)) throw new Usage(`attendees: ${flag} takes a person's number, such as 7`);
    changes.push(flag === "--add" ? { add: { person: Number(value) } } : flag === "--new" ? { add: { name: value } } : { remove: Number(value) });
  }
  if (changes.length === 0) throw new Usage("attendees takes a thread's number and at least one of --add, --new or --remove");
  let last: Answer | null = null;
  for (const [index, change] of changes.entries()) {
    last = await call(io, secret, `${THREADS}/${number}/attendees`, { method: "POST", body: JSON.stringify(change) });
    if (last.status !== 200) {
      io.err(`inbox: attendees refused at change ${index + 1} of ${changes.length} (${last.status} ${reasonOf(last)}); the changes before it were kept`);
      return 1;
    }
  }
  return last === null ? 1 : report(io, "attendees", last, "thread");
}

/** Everyone, one line each, as the Worker answers them; it says when there were more than it answered. */
async function people(io: Io, secret: string, args: readonly string[]): Promise<number> {
  if (args.length > 0) throw new Usage("people takes nothing more");
  const answer = await call(io, secret, PEOPLE, { method: "GET" });
  if (answer.status !== 200) {
    io.err(`inbox: people refused (${answer.status} ${reasonOf(answer)})`);
    return 1;
  }
  const everyone = Array.isArray(answer.body.people) ? (answer.body.people as unknown[]) : [];
  for (const one of everyone) io.out(JSON.stringify(one));
  if (answer.body.truncated === true) io.err("inbox: people answered only the people last in touch; there are more");
  return 0;
}

/** One person, with their threads and what they said, as the Worker answers them. */
async function person(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, ...rest] = args;
  if (given === undefined || !NUMBER_SHAPE.test(given) || rest.length > 0) throw new Usage("person takes one person's number, such as 7");
  return report(io, "person", await call(io, secret, `${PEOPLE}/${given}`, { method: "GET" }), null);
}

/** A person's handle filled by the sync, as the Worker answers it: the person and whether it was added now. */
async function contact(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, kind, value, ...rest] = args;
  const kinds = CONTACT_KINDS.map((known) => known.kind as string);
  if (given === undefined || !NUMBER_SHAPE.test(given) || kind === undefined || !kinds.includes(kind) || value === undefined || rest.length > 0) {
    throw new Usage(`contact takes a person's number, a kind (${kinds.join(", ")}) and a link or handle`);
  }
  const answer = await call(io, secret, `${PEOPLE}/${given}/contacts`, { method: "POST", body: JSON.stringify({ kind, value }) });
  if (answer.status === 409 && typeof answer.body.number === "number") {
    io.err(`inbox: contact refused (409 ${reasonOf(answer)}: person ${answer.body.number} holds it)`);
    return 1;
  }
  return report(io, "contact", answer, null);
}

/** Every ask, one line each, as the Worker answers them. */
async function asks(io: Io, secret: string, args: readonly string[]): Promise<number> {
  if (args.length > 0) throw new Usage("asks takes nothing more");
  const answer = await call(io, secret, ASKS, { method: "GET" });
  if (answer.status !== 200) {
    io.err(`inbox: asks refused (${answer.status} ${reasonOf(answer)})`);
    return 1;
  }
  for (const one of Array.isArray(answer.body.asks) ? (answer.body.asks as unknown[]) : []) io.out(JSON.stringify(one));
  return 0;
}

/** A thread made an ask, a draft under a slug, or an ask closed; there is no verb that opens one. */
async function ask(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, ...rest] = args;
  const number = numberOf("ask", given);
  let change: { slug: string } | { action: "close" };
  if (rest.length === 2 && rest[0] === "--slug" && rest[1] !== undefined) change = { slug: rest[1] };
  else if (rest.length === 1 && rest[0] === "--close") change = { action: "close" };
  else throw new Usage("ask takes a thread's number and --slug <slug>, or --close");
  return report(io, "ask", await call(io, secret, `${THREADS}/${number}/ask`, { method: "POST", body: JSON.stringify(change) }), "thread");
}

/** Every collection, one line each: the pinned ones, then every page of the rest; with --find, those holding the words. */
async function collections(io: Io, secret: string, args: readonly string[]): Promise<number> {
  let words: string | null = null;
  if (args.length > 0) {
    if (args.length !== 2 || args[0] !== "--find" || args[1] === undefined || args[1].trim() === "") throw new Usage("collections takes --find <words> at most");
    words = args[1];
  }
  let after: string | null = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const query = new URLSearchParams();
    if (words !== null) query.set("q", words);
    if (after !== null) query.set("after", after);
    const answer = await call(io, secret, `${COLLECTIONS}${query.size === 0 ? "" : `?${query.toString()}`}`, { method: "GET" });
    if (answer.status !== 200) {
      io.err(`inbox: collections refused (${answer.status} ${reasonOf(answer)})`);
      return 1;
    }
    if (page === 0) for (const one of Array.isArray(answer.body.pinned) ? (answer.body.pinned as unknown[]) : []) io.out(JSON.stringify(one));
    for (const one of Array.isArray(answer.body.collections) ? (answer.body.collections as unknown[]) : []) io.out(JSON.stringify(one));
    after = typeof answer.body.next === "number" && NUMBER_SHAPE.test(String(answer.body.next)) ? String(answer.body.next) : null;
    if (after === null) return 0;
  }
  io.err(`inbox: collections stopped after ${MAX_PAGES} pages`);
  return 1;
}

/** One collection with every thread in it, in his order, following its pages. */
async function readCollection(io: Io, secret: string, number: string): Promise<number> {
  const threads: unknown[] = [];
  let collection: unknown = null;
  let after: string | null = null;
  for (let page = 0; page < MAX_PAGES; page += 1) {
    const answer = await call(io, secret, `${COLLECTIONS}/${number}${after === null ? "" : `?after=${after}`}`, { method: "GET" });
    if (answer.status !== 200) return report(io, "collection", answer, null);
    collection = answer.body.collection ?? null;
    threads.push(...(Array.isArray(answer.body.threads) ? (answer.body.threads as unknown[]) : []));
    after = typeof answer.body.next === "number" && NUMBER_SHAPE.test(String(answer.body.next)) ? String(answer.body.next) : null;
    if (after === null) {
      io.out(JSON.stringify({ collection, threads }));
      return 0;
    }
  }
  io.err(`inbox: collection stopped after ${MAX_PAGES} pages`);
  return 1;
}

/** The flags `collection <number>` takes that need a value. */
const COLLECTION_VALUES = ["--add", "--remove", "--move", "--rule", "--name", "--description"];

/** A collection read, made, or changed one call per flag in the order given; the collection after the last is printed. */
async function collection(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [given, ...rest] = args;
  if (given === "new") {
    const [name, ...more] = rest;
    if (name === undefined || name.startsWith("--") || name.trim() === "") throw new Usage("collection new takes a name, and --description <text> at most");
    const made: { name: string; description?: string } = { name };
    if (more.length > 0) {
      if (more.length !== 2 || more[0] !== "--description" || more[1] === undefined) throw new Usage("collection new takes a name, and --description <text> at most");
      made.description = more[1];
    }
    return report(io, "collection new", await call(io, secret, COLLECTIONS, { method: "POST", body: JSON.stringify(made) }), "collection");
  }
  if (given === undefined || !NUMBER_SHAPE.test(given)) throw new Usage("collection takes a collection's number, such as 3, or new <name>");
  if (rest.length === 0) return readCollection(io, secret, given);
  const changes: { path: string; body: unknown }[] = [];
  for (let i = 0; i < rest.length; ) {
    const flag = rest[i] ?? "";
    if (flag === "--no-rule" || flag === "--pin" || flag === "--unpin") {
      changes.push({ path: "", body: flag === "--no-rule" ? { rule: null } : { pinned: flag === "--pin" } });
      i += 1;
      continue;
    }
    const value = rest[i + 1];
    if (!COLLECTION_VALUES.includes(flag) || value === undefined) throw new Usage(`collection: unknown flag or missing value at ${flag}`);
    if (flag === "--add" || flag === "--remove" || flag === "--move") {
      if (!NUMBER_SHAPE.test(value)) throw new Usage(`collection: ${flag} takes a thread's number, such as 42`);
      if (flag === "--move") {
        const place = rest[i + 3];
        if (rest[i + 2] !== "--to" || place === undefined || !NUMBER_SHAPE.test(place)) throw new Usage("collection: --move takes a thread's number and --to <place>, 1 being the top");
        changes.push({ path: "/threads", body: { move: Number(value), to: Number(place) } });
        i += 4;
        continue;
      }
      changes.push({ path: "/threads", body: flag === "--add" ? { add: Number(value) } : { remove: Number(value) } });
    } else {
      changes.push({ path: "", body: flag === "--rule" ? { rule: value } : flag === "--name" ? { name: value } : { description: value } });
    }
    i += 2;
  }
  let last: Answer | null = null;
  for (const [index, change] of changes.entries()) {
    last = await call(io, secret, `${COLLECTIONS}/${given}${change.path}`, { method: "POST", body: JSON.stringify(change.body) });
    if (last.status !== 200) {
      io.err(`inbox: collection refused at change ${index + 1} of ${changes.length} (${last.status} ${reasonOf(last)}); the changes before it were kept`);
      return 1;
    }
  }
  return last === null ? 1 : report(io, "collection", last, "collection");
}

/** A journal entry's key from the command line, or a usage error naming the verb. */
function keyOf(verb: string, given: string | undefined, shape: RegExp = KEY_SHAPE): string {
  if (given === undefined || !shape.test(given)) throw new Usage(`journal ${verb} takes ${shape === DAY_SHAPE ? "a day, such as 2026-11-06" : "a day or a week, such as 2026-11-06 or 2026-W44"}`);
  return given;
}
/** The journal's verbs, each one call. */
async function journal(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [sub, ...rest] = args;
  if (sub === "list") {
    if (rest.length > 0) throw new Usage("journal list takes nothing more");
    const answer = await call(io, secret, JOURNAL, { method: "GET" });
    if (answer.status !== 200) {
      io.err(`inbox: journal list refused (${answer.status} ${reasonOf(answer)})`);
      return 1;
    }
    for (const one of Array.isArray(answer.body.entries) ? (answer.body.entries as unknown[]) : []) io.out(JSON.stringify(one));
    return 0;
  }
  if (sub === "read") {
    const key = keyOf("read", rest[0]);
    let query = "";
    if (rest.length > 1) {
      if (rest.length !== 3 || rest[1] !== "--version" || !VERSION_SHAPE.test(rest[2] ?? "")) throw new Usage("journal read takes a key and --version <n> at most");
      query = `?version=${rest[2] ?? ""}`;
    }
    return report(io, "journal read", await call(io, secret, `${JOURNAL}/${key}${query}`, { method: "GET" }), null);
  }
  if (sub === "write") {
    const key = keyOf("write", rest[0]);
    if (rest.length !== 3 || rest[1] !== "--base" || !BASE_SHAPE.test(rest[2] ?? "")) throw new Usage("journal write takes a key and --base <version>, and the page text on stdin");
    const text = await io.stdin();
    if (text.trim() === "") throw new Usage("journal write read nothing on stdin");
    const answer = await call(io, secret, `${JOURNAL}/${key}`, { method: "POST", body: JSON.stringify({ text, base: Number(rest[2]) }) });
    if (answer.status === 409 && answer.body.reason === "stale") {
      io.out(JSON.stringify({ reason: "stale", version: answer.body.version ?? null }));
      io.err(`inbox: journal write refused (409 stale): ${key} is at version ${String(answer.body.version)}; read it again and rebuild`);
      return 1;
    }
    return report(io, "journal write", answer, null);
  }
  if (sub === "photo") {
    const [file, ...more] = rest;
    const type = PHOTO_TYPES[(file ?? "").split(".").pop()?.toLowerCase() ?? ""];
    if (file === undefined || more.length > 0 || type === undefined) throw new Usage("journal photo takes one .jpg or .png file");
    let bytes: Uint8Array;
    try {
      bytes = io.readFile(file);
    } catch {
      io.err(`inbox: journal photo can't read ${file}`);
      return 1;
    }
    if (bytes.byteLength > MAX_PHOTO_BYTES) {
      io.err(`inbox: journal photo refused (${file} is ${bytes.byteLength} bytes; the most is ${MAX_PHOTO_BYTES})`);
      return 1;
    }
    return report(io, "journal photo", await call(io, secret, `${JOURNAL}/photos`, { method: "POST", body: bytes, type }), null);
  }
  if (sub === "photo-read") {
    const [id, file, ...more] = rest;
    if (id === undefined || !PHOTO_ID.test(id) || file === undefined || more.length > 0) throw new Usage("journal photo-read takes a photo's id and a file to write");
    return photoRead(io, secret, id, file);
  }
  if (sub === "answers") {
    const key = keyOf("answers", rest[0], DAY_SHAPE);
    if (rest.length > 1) throw new Usage("journal answers takes one day");
    const answer = await call(io, secret, `${JOURNAL}/${key}`, { method: "GET" });
    if (answer.status !== 200) return report(io, "journal answers", answer, null);
    io.out(JSON.stringify({ key, answers: answer.body.answers ?? [] }));
    return 0;
  }
  if (sub === "storylines") {
    if (rest.length > 0) throw new Usage("journal storylines takes nothing more");
    const answer = await call(io, secret, `${JOURNAL}/storylines`, { method: "GET" });
    if (answer.status !== 200) {
      io.err(`inbox: journal storylines refused (${answer.status} ${reasonOf(answer)})`);
      return 1;
    }
    for (const one of Array.isArray(answer.body.storylines) ? (answer.body.storylines as unknown[]) : []) io.out(JSON.stringify(one));
    return 0;
  }
  throw new Usage("journal takes list, read, write, photo, photo-read, answers or storylines");
}
/** A photo's bytes, fetched as they are and written to a file; a refusal is the Worker's JSON, as every call's. */
async function photoRead(io: Io, secret: string, id: string, file: string): Promise<number> {
  let response: Response;
  try {
    response = await io.fetch(`${ORIGIN}${JOURNAL}/photos/${id}`, {
      method: "GET",
      headers: { "CF-Access-Client-Id": io.clientId, "CF-Access-Client-Secret": secret },
      redirect: "manual",
    });
  } catch {
    io.err("inbox: journal photo-read refused (0 unreachable)");
    return 1;
  }
  const type = response.headers.get("Content-Type") ?? "";
  if (response.status !== 200 || !type.startsWith("image/")) {
    let reason = response.status >= 300 && response.status < 400 ? "sign-in" : `http-${response.status}`;
    if (type.startsWith("application/json")) {
      const body: unknown = await response.json().catch(() => null);
      if (typeof body === "object" && body !== null && typeof (body as { reason?: unknown }).reason === "string") reason = (body as { reason: string }).reason;
    }
    io.err(`inbox: journal photo-read refused (${response.status} ${reason})`);
    return 1;
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  try {
    io.writeFile(file, bytes);
  } catch {
    io.err(`inbox: journal photo-read can't write ${file}`);
    return 1;
  }
  io.out(JSON.stringify({ id, type, bytes: bytes.byteLength }));
  return 0;
}
/** The flag after `--product` or `--since`, one each at most. */
function distributionQuery(args: readonly string[]): URLSearchParams {
  const query = new URLSearchParams({ product: "stigmer" });
  const seen = new Set<string>();
  for (let i = 0; i < args.length; i += 2) {
    const flag = args[i] ?? "";
    const value = args[i + 1];
    if ((flag !== "--product" && flag !== "--since") || value === undefined || seen.has(flag)) throw new Usage("distribution takes --product <stigmer|capsjump> and --since <day>, each at most once");
    if (flag === "--product" && !PRODUCTS.includes(value)) throw new Usage(`distribution: --product is one of ${PRODUCTS.join(", ")}`);
    if (flag === "--since" && !DAY_SHAPE.test(value)) throw new Usage("distribution: --since takes a day, such as 2026-11-12");
    seen.add(flag);
    query.set(flag.slice(2), value);
  }
  return query;
}

/** A product's room, as one line. */
async function distribution(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const query = distributionQuery(args);
  return report(io, "distribution", await call(io, secret, `${DISTRIBUTION}?${query.toString()}`, { method: "GET" }), null);
}

/** Acts from stdin, one JSON object a line, one call each; one result line each, as `add` answers threads. */
async function acts(io: Io, secret: string, args: readonly string[]): Promise<number> {
  if (args.length > 0) throw new Usage("acts takes its acts on stdin, one JSON object per line");
  const lines = (await io.stdin()).split("\n");
  let failed = false;
  let any = false;
  for (const [index, text] of lines.entries()) {
    if (text.trim() === "") continue;
    any = true;
    const line = index + 1;
    try {
      JSON.parse(text);
    } catch {
      io.out(JSON.stringify({ line, status: 0, reason: "not-json" }));
      failed = true;
      continue;
    }
    const answer = await call(io, secret, `${DISTRIBUTION}/acts`, { method: "POST", body: text });
    if (answer.status === 200 || answer.status === 201) {
      io.out(JSON.stringify({ line, status: answer.status, act: answer.body.act ?? null, contactAdded: answer.body.contactAdded === true }));
    } else {
      io.out(JSON.stringify({ line, status: answer.status, reason: reasonOf(answer) }));
      failed = true;
    }
  }
  if (!any) throw new Usage("acts read no acts on stdin");
  return failed ? 1 : 0;
}

/** A wrong act voided by its id. */
async function act(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [id, flag, ...rest] = args;
  if (id === undefined || !ACT_ID.test(id) || flag !== "--void" || rest.length > 0) throw new Usage("act takes an act's id and --void");
  return report(io, "act", await call(io, secret, `${DISTRIBUTION}/acts/${id}/void`, { method: "POST" }), "act");
}

/** The flags `platform` takes, each with a value, and the key each fills. */
const PLATFORM_FLAGS: Record<string, string> = { "--state": "state", "--note": "note", "--until": "until", "--pace": "pace" };

/** Where a product's platform stands, every field sent: a flag left out sends null, which clears it. */
async function platform(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [product, slug, ...rest] = args;
  if (product === undefined || !PRODUCTS.includes(product) || slug === undefined || slug.startsWith("--")) {
    throw new Usage(`platform takes a product (${PRODUCTS.join(", ")}), a platform and --state <state>`);
  }
  const change: Record<string, string | number | null> = { state: null, note: null, until: null, pace: null };
  for (let i = 0; i < rest.length; i += 2) {
    const key = PLATFORM_FLAGS[rest[i] ?? ""];
    const value = rest[i + 1];
    if (key === undefined || value === undefined) throw new Usage(`platform: unknown flag or missing value at ${rest[i] ?? ""}`);
    if (key === "pace") {
      if (!NUMBER_SHAPE.test(value)) throw new Usage("platform: --pace takes a whole number of acts a week, 1 to 14");
      change.pace = Number(value);
    } else change[key] = value;
  }
  if (change.state === null) throw new Usage("platform takes --state <active|warming|hold|later>");
  return report(io, "platform", await call(io, secret, `${DISTRIBUTION}/platforms/${product}/${slug}`, { method: "POST", body: JSON.stringify(change) }), "platform");
}

/** A week's numbers, one flag a metric. */
async function readings(io: Io, secret: string, args: readonly string[]): Promise<number> {
  const [product, week, ...rest] = args;
  if (product === undefined || !PRODUCTS.includes(product) || week === undefined || !WEEK_SHAPE.test(week) || rest.length === 0 || rest.length % 2 !== 0) {
    throw new Usage(`readings takes a product (${PRODUCTS.join(", ")}), a week such as 2026-W47, and --<metric> <value> at least once`);
  }
  const values: Record<string, number> = {};
  for (let i = 0; i < rest.length; i += 2) {
    const flag = rest[i] ?? "";
    const value = rest[i + 1] ?? "";
    if (!/^--[a-z][a-z0-9-]*$/.test(flag) || !VALUE_SHAPE.test(value)) throw new Usage(`readings: --<metric> takes a whole number, at ${flag}`);
    values[flag.slice(2).replaceAll("-", "_")] = Number(value);
  }
  return report(io, "readings", await call(io, secret, `${DISTRIBUTION}/readings/${product}/${week}`, { method: "POST", body: JSON.stringify(values) }), null);
}

/** Runs one command line; answers the exit status. */
export async function run(argv: readonly string[], io: Io): Promise<number> {
  const [verb, ...args] = argv;
  if (verb === undefined || verb === "--help" || verb === "-h" || verb === "help") {
    (verb === undefined ? io.err : io.out)(USAGE);
    return verb === undefined ? 2 : 0;
  }
  const secret = io.env[SECRET_VARIABLE] ?? "";
  if (secret === "") {
    io.err(`inbox: ${SECRET_VARIABLE} is not set`);
    return 2;
  }
  try {
    if (verb === "list") return await list(io, secret, args);
    if (verb === "add") return await add(io, secret, args);
    if (verb === "move") return await move(io, secret, args);
    if (verb === "comment") return await comment(io, secret, args);
    if (verb === "edit") return await edit(io, secret, args);
    if (verb === "show") return await show(io, secret, args);
    if (verb === "page") return await page(io, secret, args);
    if (verb === "link") return await link(io, secret, args);
    if (verb === "meeting") return await meeting(io, secret, args);
    if (verb === "attendees") return await attendees(io, secret, args);
    if (verb === "remind") return await remind(io, secret, args);
    if (verb === "reminders") return await reminders(io, secret, args);
    if (verb === "event") return await event(io, secret, args);
    if (verb === "answer") return await answerFor(io, secret, args);
    if (verb === "events") return await events(io, secret, args);
    if (verb === "people") return await people(io, secret, args);
    if (verb === "person") return await person(io, secret, args);
    if (verb === "contact") return await contact(io, secret, args);
    if (verb === "asks") return await asks(io, secret, args);
    if (verb === "ask") return await ask(io, secret, args);
    if (verb === "collections") return await collections(io, secret, args);
    if (verb === "collection") return await collection(io, secret, args);
    if (verb === "journal") return await journal(io, secret, args);
    if (verb === "distribution") return await distribution(io, secret, args);
    if (verb === "acts") return await acts(io, secret, args);
    if (verb === "act") return await act(io, secret, args);
    if (verb === "platform") return await platform(io, secret, args);
    if (verb === "readings") return await readings(io, secret, args);
    throw new Usage(`unknown verb: ${verb}`);
  } catch (error) {
    if (error instanceof Usage) {
      io.err(`inbox: ${error.message}\n\n${USAGE}`);
      return 2;
    }
    throw error;
  }
}
