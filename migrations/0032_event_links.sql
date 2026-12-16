-- An event's registration (src/store.ts, site/app/events.js): the two facts the Events room needs to say what to do
-- next, which until now sat only in the thread's words, where no page can act on them.
--
-- `event_link` is the https address he registers at, null when it isn't known; the room opens it. `event_closes` is
-- the last day registration is open, a day of his (`YYYY-MM-DD`), null when the event names none: a day and never a
-- moment, because hosts write it that way and the day before is when it matters. Both belong to the event and go when
-- it is cleared. The code checks them (src/wire.ts), as it checks the state (0031). Applied by the deploy before the
-- code that writes them; until then the old code reads neither.

ALTER TABLE threads ADD COLUMN event_link TEXT;
ALTER TABLE threads ADD COLUMN event_closes TEXT;
