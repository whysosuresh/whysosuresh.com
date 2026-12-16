-- Each person's own answer to an event (src/store.ts, src/events.ts, site/app/events.js). Until now an event had one
-- state for everyone, because he registered for everyone; now whoever he shares his Events collection with opens the
-- Events room and registers for themselves, so where each of them stands is a fact of its own.
--
-- `threads.event_mine` is his own answer and `event_goers.state` one of ours: `found` (hasn't applied), `applied`,
-- `waitlist`, `going` or `skipped` (not going). No answer is null for him and no row for anyone else, so "hasn't said"
-- is never mistaken for an answer. `event_state` stays the event's own: while it is on, the furthest along of them, kept
-- in step by every write; `skipped` and `went` are still said of the whole event, by him or the sync alone.
-- `event_self` stays true exactly while his answer is one that isn't `skipped`, for a page open since before this.
--
-- Every event already kept says what its one state said: his answer where he was going himself, and each goer's.
-- Applied by the deploy before the code that writes them; until then the old code writes neither, and a goer it adds
-- reads as not having applied.

ALTER TABLE threads ADD COLUMN event_mine TEXT;
ALTER TABLE event_goers ADD COLUMN state TEXT NOT NULL DEFAULT 'found';

UPDATE threads SET event_mine = CASE event_state WHEN 'went' THEN 'going' WHEN 'skipped' THEN 'found' ELSE event_state END
WHERE event_state IS NOT NULL AND event_self = 1;
UPDATE event_goers SET state = (
  SELECT CASE threads.event_state WHEN 'went' THEN 'going' WHEN 'skipped' THEN 'found' ELSE COALESCE(threads.event_state, 'found') END
  FROM threads WHERE threads.id = event_goers.thread_id
);
