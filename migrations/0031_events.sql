-- Events (src/store.ts, src/events.ts, site/app/events.js). Any thread may be an event he might go to, and a thread is
-- one exactly when it has a state, as a thread is a meeting exactly when it has a when (0014): the page decides
-- Meetings, Today and the menu's counts from the thread list, which never names a thread's collections, so being an
-- event has to be a fact on the thread itself. Two facts, each typed, never prose in a summary:
--
-- `event_state` is where it stands, one of `found` (not applied), `applied` (seat not confirmed), `waitlist`, `going`,
-- `skipped` or `went`, null while the thread is no event. One state per event, not per person going: he registers
-- for everyone, so the seat is the event's. The store writes only those values; they are checked in the code
-- (src/wire.ts), as 0014 keeps a meeting's, because SQLite can't alter a CHECK. `event_self` is 1 when Suresh goes
-- himself, else 0; he is never a person, so he can't be a row below.
--
-- `event_goers` says who of us goes besides him. It is not `attendees`, on purpose: an attendee is someone who will be
-- in the room with him, met there, and counts in a person's meetings; a goer is one of us, sent to it. Like an
-- attendee, being a goer grants nothing: it is never `members`, opens no thread and answers no sign-in. Setting the
-- event replaces the whole set, and clearing it takes everyone off. The person index serves a person's events.
-- When and where an event is stays its meeting's (0014): a state is never a second when.
-- Applied by the deploy before the code that writes it; until then the old code reads none of it.

ALTER TABLE threads ADD COLUMN event_state TEXT;
ALTER TABLE threads ADD COLUMN event_self INTEGER NOT NULL DEFAULT 0;
CREATE INDEX threads_event ON threads (event_state) WHERE event_state IS NOT NULL;

CREATE TABLE event_goers (
  thread_id TEXT NOT NULL REFERENCES threads (id),
  person_id TEXT NOT NULL REFERENCES people (id),
  added_at TEXT NOT NULL,
  PRIMARY KEY (thread_id, person_id)
);
CREATE INDEX event_goers_person ON event_goers (person_id);
