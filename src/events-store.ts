// The Events room in the database (migrations/0031_events.sql), for src/events.ts: the one read his room and the
// command line take. A thread is an event exactly when it has a state; his collection named Events (found by its name,
// as Distribution finds its own) is his order of them, so an event's place there is its rank, and an event outside it
// has none. The read answers, in one batch, the collection's number, every event coming, with no date, or past since
// a day, each with its rank, and the open threads in the collection that have no state, which the room shows as not
// events yet, so a thread filed there whose state was never set is seen rather than lost.

import { EVENTS_COLLECTION } from "../site/app/events.js";
import { COLUMNS, Params, TABS, statement, type ThreadRow } from "./store.ts";

/** An event as the room reads it: the thread, and its place in his Events collection (1 is the top), null outside it. */
export interface EventRow extends ThreadRow {
  rank: number | null;
}

export interface EventsRoom {
  /** The collection named Events' number, null while he has none. */
  readonly collection: number | null;
  readonly events: EventRow[];
  /** The open threads in the collection with no state, in his order. */
  readonly unset: { number: number; title: string | null }[];
}

/** The collection named Events, as a condition on `collections`' number. */
function eventsCollection(p: Params): string {
  return `(SELECT number FROM collections WHERE lower(name) = ${p.add(EVENTS_COLLECTION)})`;
}

/**
 * The room in one batch: the Events collection's number; up to `limit` events, by number, that have no date or whose
 * when is on or after `since` (a day, `YYYY-MM-DD`: a day's when and an instant both compare as text), each with its
 * rank; and the collection's open threads with no state, in his order.
 */
export async function readEvents(db: D1Database, since: string, limit: number): Promise<EventsRoom> {
  const c = new Params();
  const e = new Params();
  const rank = `(SELECT collection_threads.position + 1 FROM collection_threads WHERE collection_threads.thread_id = threads.id AND collection_threads.collection_number = ${eventsCollection(e)})`;
  const u = new Params();
  const [collection, events, unset] = await db.batch<unknown>([
    statement(db, `SELECT ${eventsCollection(c)} AS number`, c),
    statement(
      db,
      `SELECT ${COLUMNS}, ${rank} AS rank FROM threads
       WHERE threads.event_state IS NOT NULL AND (threads.meeting_when IS NULL OR threads.meeting_when >= ${e.add(since)})
       ORDER BY threads.number LIMIT ${limit}`,
      e,
    ),
    statement(
      db,
      `SELECT threads.number, threads.title FROM collection_threads JOIN threads ON threads.id = collection_threads.thread_id
       WHERE collection_threads.collection_number = ${eventsCollection(u)} AND threads.event_state IS NULL AND threads.status IN (${u.list(TABS.pending)})
       ORDER BY collection_threads.position`,
      u,
    ),
  ]);
  const rows = <T>(result: D1Result<unknown> | undefined): T[] => (result?.results ?? []) as T[];
  return {
    collection: rows<{ number: number | null }>(collection)[0]?.number ?? null,
    events: rows<EventRow>(events),
    unset: rows<{ number: number; title: string | null }>(unset),
  };
}
