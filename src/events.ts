// The Events room's call, /threads/api/events, behind the threads' Access application and the door's own check of
// who is calling (src/threads.ts routes here once the caller is named): which events are coming, where each stands
// and who goes, read by Suresh and the recorder sync, never by anyone else.
//
//   GET  /threads/api/events    owner and sync: the room
//
// A thread is an event exactly when it has a state (migrations/0031_events.sql); its own call sets it
// (`POST /threads/api/threads/<n>/event`, in src/threads.ts beside its meeting and its reminder). The room answers
// today in his zone; his collection named Events by number (`collection`, null while he has none), whose order is his
// rank of them; every event coming, with no date yet, or past within `PAST_DAYS` (site/app/events.js), each shaped as
// every list's thread is, with its place in that collection (`rank`, null outside it), at most `MAX_EVENTS` with
// `truncated` saying there were more; and the open threads in the collection with no state (`unset`, by number and
// title), so one filed there whose state was never set is seen. How they lay out by day, what clashes and who is down
// for two at once are site/app/events.js's, which the page and the command line both read, so the room never says one
// thing and the sync's report another.
//
// An invited person is refused with 403 `owner-only` before anything is read: events are his alone, as reminders are.
// The room takes no query (400 `query`). Nothing an event says is ever logged.

import type { Caller } from "./access.ts";
import type { Bindings } from "./bindings.ts";
import { json, type JsonValue } from "./json.ts";
import { readEvents } from "./events-store.ts";
import type { ThreadRow } from "./store.ts";
import { refuse } from "./wire.ts";
import { PAST_DAYS } from "../site/app/events.js";
import { addDays, todayIn } from "../site/app/reminders.js";

/** The most events the room answers: far beyond what he keeps in a season. */
const MAX_EVENTS = 500;

/** How the door shapes a thread for its reader (src/threads.ts), so an event reads as every list's thread does. */
export type ThreadView = (row: ThreadRow) => { readonly [key: string]: JsonValue };

/**
 * Answers /threads/api/events for a caller the door has named; `shape` is how the door shapes a thread for them. The
 * address, then the method, then an invited person, then the query, each refused before anything is read.
 */
export async function handleEvents(request: Request, url: URL, env: Bindings, caller: Caller, shape: ThreadView): Promise<Response> {
  if (url.pathname !== "/threads/api/events") return json(404, { reason: "not-found" });
  if (request.method !== "GET") return json(405, { reason: "method" }, { Allow: "GET" });
  if (caller.caller === "member") return refuse(403, "owner-only");
  if (url.search !== "") return refuse(400, "query");
  const today = todayIn(Date.now());
  // A day before the room's oldest, because an instant is in UTC and his day begins five and a half hours earlier.
  const read = await readEvents(env.DB, addDays(today, -PAST_DAYS - 1), MAX_EVENTS + 1);
  return json(200, {
    today,
    collection: read.collection,
    events: read.events.slice(0, MAX_EVENTS).map((row) => ({ ...shape(row), rank: row.rank })),
    truncated: read.events.length > MAX_EVENTS,
    unset: read.unset,
  });
}
