// @ts-check
// Events, as one meaning that the threads page (site/app/threads.js), the Worker (src/wire.ts, src/events.ts) and the
// inbox's command line (tools/inbox/run.ts) all read, so a clash or "to apply" never means two things. A thread is an
// event exactly when it has a state (migrations/0031_events.sql): where it stands (`found`, not applied; `applied`,
// the seat not confirmed; `waitlist`; `going`; `skipped`; `went`), whether Suresh goes himself (`self`) and who of us
// goes besides him (`goers`, people by number). Each of them has their own answer (`mine`, the reader's, null while they
// haven't said; a goer's `state`), so what needs the reader is theirs alone: the same words serve him and a person he
// shares his Events collection with, whose event the Worker shapes from where they stand, Suresh among the goers. When and where it is is its meeting (site/app/meetings.js); a state is
// never a second when. Every day here is a day in his zone (`ZONE` of site/app/reminders.js): the events are where he
// lives, so a reader abroad still sees the morning they happen in. These are the rules and the words: the room's
// layout (the days coming, each event's time, a day's lanes of hours, what clashes and who is down for two at once),
// the line at the room's head, Today's line, the menu's count, a state's and a history line's words. Plain data and
// pure functions with no clock: the moment it is read at is always given.

import { ZONE, addDays, dayWords as reminderDayWords, daysBetween, todayIn } from './reminders.js';
import { dayKey, isDay, lengthWords, startOf } from './meetings.js';

/**
 * @typedef {'found' | 'applied' | 'waitlist' | 'going' | 'skipped' | 'went'} State
 * @typedef {'found' | 'applied' | 'waitlist' | 'going' | 'skipped'} Answer
 * @typedef {{ number?: number, name: string | null, photo?: string | null, owner?: boolean, state?: Answer }} Goer
 * @typedef {{ state: State, self: boolean, mine?: Answer | null, goers: Goer[], link?: string | null, closes?: string | null }} Event
 * @typedef {{ when: string, minutes: number | null, where: string | null }} When
 * @typedef {{ number: number, title: string | null, status: string, summary?: string | null, meeting: When | null, event: Event | null, rank?: number | null }} EventThread
 * @typedef {{ key: string, events: EventThread[] }} Day
 * @typedef {{ days: Day[], undated: EventThread[], off: EventThread[], past: EventThread[], unanswered: EventThread[] }} Layout
 * @typedef {{ self: true } | { number?: number, name: string | null, owner?: boolean }} Who
 * @typedef {{ who: Who, events: number[] }} DoubleBooking
 * @typedef {{ number: number, lane: number, from: number, to: number, state: State, timed: boolean, lengthKnown: boolean }} Bar
 * @typedef {string | undefined} Locale
 */

/** The Events room's address: his, and whoever's he shares his Events collection with. */
export const EVENTS_PATH = '/events';

/** Every state an event may be in, in the order the picker offers them. Wire ids: never renamed. */
export const STATES = /** @type {const} */ (['found', 'applied', 'waitlist', 'going', 'skipped', 'went']);

/** A state as a chip says it. */
export const STATE_WORDS = Object.freeze({ found: 'Not applied', applied: 'Applied', waitlist: 'Waitlist', going: 'Going', skipped: 'Skipped', went: 'Went' });

/** A state as the picker explains it. */
export const STATE_NOTES = Object.freeze({
  found: 'Not applied yet',
  applied: 'Applied, seat not confirmed',
  waitlist: 'On the waitlist',
  going: 'Seat confirmed, or open to all',
  skipped: 'Not going',
  went: 'Someone went',
});

/** What one person may answer, in the order their picker offers them. Wire ids: never renamed. */
export const ANSWERS = /** @type {const} */ (['found', 'applied', 'waitlist', 'going', 'skipped']);

/** An answer as the picker says it. */
export const ANSWER_WORDS = Object.freeze({ found: 'Not applied yet', applied: 'Applied', waitlist: 'On the waitlist', going: 'Going', skipped: 'Not going' });

/** The states of an event still on: skipped and went are done with, so they never clash. */
const LIVE = new Set(['found', 'applied', 'waitlist', 'going']);

/** The most people who go to one event, besides him. */
export const MAX_GOERS = 12;

/**
 * How long an event with no length is taken to last: a morning. Longer on purpose than a meeting's hour
 * (site/app/meetings.js): a meetup runs a morning, and when people are being split between events, a clash shown that
 * wasn't costs less than one missed.
 */
export const EVENT_MINUTES = 180;

/** How far back the room and Today read past events: what came of them stays near, the rest is in the threads. */
export const PAST_DAYS = 90;

/** The name of his collection that holds the events in his order, compared as collection names are, ignoring case. */
export const EVENTS_COLLECTION = 'events';

const MINUTE = 60000;

/** Whether a value is a state. @param {unknown} value @returns {value is State} */
export function isState(value) {
  return typeof value === 'string' && /** @type {readonly string[]} */ (STATES).includes(value);
}

/** Whether a state is still on (not skipped, not went). @param {State} state */
export function isLive(state) {
  return LIVE.has(state);
}

/** Whether a value is an answer. @param {unknown} value @returns {value is Answer} */
export function isAnswer(value) {
  return typeof value === 'string' && /** @type {readonly string[]} */ (ANSWERS).includes(value);
}

/**
 * Where the reader stands on an event: their answer, "not applied" while they haven't said. An event with no answers on
 * it, as a history line's, reads as its own state.
 * @param {Event} event @returns {State}
 */
export function standing(event) {
  return event.mine === undefined ? event.state : (event.mine ?? 'found');
}

/** Whether someone on an event means to be there: anyone but who said they aren't going. @param {Goer} goer */
function isComing(goer) {
  return goer.state !== 'skipped';
}

/** Whether an answer takes the event, rather than waiting on a seat or not going: picked for it, or going. @param {State | undefined} state */
function takesIt(state) {
  return state === undefined || state === 'found' || state === 'going';
}

/** Whether an event is still on: its state is, and its thread isn't done or dropped. @param {EventThread} thread */
export function isOn(thread) {
  return thread.event !== null && isLive(thread.event.state) && thread.status !== 'done' && thread.status !== 'dropped';
}

/** When an event begins, as a moment, for sorting and lanes; a day with no time from its start in his zone. @param {When} meeting */
function startAt(meeting) {
  return startOf(meeting.when, ZONE);
}

/**
 * When an event is taken to end: a day with no time at its last minute (it may be at any hour), a moment after its
 * length, or after `EVENT_MINUTES` when none was said.
 * @param {When} meeting
 */
function endAt(meeting) {
  if (isDay(meeting.when)) return startOf(addDays(meeting.when, 1), ZONE);
  return Date.parse(meeting.when) + (meeting.minutes ?? EVENT_MINUTES) * MINUTE;
}

/** Whether a dated event is over: its day before today in his zone, or its end gone by. @param {When} meeting @param {number} now */
function isOver(meeting, now) {
  if (isDay(meeting.when)) return meeting.when < todayIn(now);
  return endAt(meeting) <= now;
}

/** The rank's order: picked ones first, by pick, then the rest by number. @param {EventThread} a @param {EventThread} b */
function byRank(a, b) {
  const [x, y] = [a.rank ?? null, b.rank ?? null];
  if (x !== y) return x === null ? 1 : y === null ? -1 : x - y;
  return a.number - b.number;
}

/** A day's order: by start, a day with no time first, then by rank. @param {EventThread} a @param {EventThread} b */
function byStart(a, b) {
  const [x, y] = [a.meeting, b.meeting];
  if (x !== null && y !== null) {
    const [dx, dy] = [isDay(x.when), isDay(y.when)];
    if (dx !== dy) return dx ? -1 : 1;
    const gap = startAt(x) - startAt(y);
    if (gap !== 0) return gap;
  }
  return byRank(a, b);
}

/**
 * The room's layout at a moment: the days coming in his zone, soonest first, each with its events by start, then by
 * rank; the events with no date yet, by rank; the ones coming or undated that are off (skipped, or on a thread done or
 * dropped), which no day shows; the past ones of the last `PAST_DAYS`, newest first; and of those, the
 * ones nobody answered (still not applied, applied, waitlisted or going), which ask "Did anyone go?". A thread that
 * isn't an event is left out.
 * @param {readonly EventThread[]} threads @param {number} now
 * @returns {Layout}
 */
export function layout(threads, now) {
  const today = todayIn(now);
  const oldest = addDays(today, -PAST_DAYS);
  /** @type {Map<string, EventThread[]>} */
  const days = new Map();
  /** @type {EventThread[]} */
  const undated = [];
  /** @type {EventThread[]} */
  const off = [];
  /** @type {EventThread[]} */
  const past = [];
  for (const thread of threads) {
    if (thread.event === null) continue;
    const meeting = thread.meeting;
    if (meeting === null) {
      (isOn(thread) ? undated : off).push(thread);
      continue;
    }
    const key = dayKey(meeting.when, ZONE);
    if (isOver(meeting, now)) {
      if (key >= oldest) past.push(thread);
      continue;
    }
    if (!isOn(thread)) {
      off.push(thread);
      continue;
    }
    // An event that began before today and runs on is shown under today.
    const shown = key < today ? today : key;
    days.set(shown, [...(days.get(shown) ?? []), thread]);
  }
  const newest = (/** @type {EventThread} */ a, /** @type {EventThread} */ b) => startAt(/** @type {When} */ (b.meeting)) - startAt(/** @type {When} */ (a.meeting)) || b.number - a.number;
  past.sort(newest);
  return {
    days: [...days.entries()].sort(([a], [b]) => (a < b ? -1 : 1)).map(([key, events]) => ({ key, events: events.sort(byStart) })),
    undated: undated.sort(byRank),
    off: off.sort(byStart),
    past,
    unanswered: past.filter((thread) => thread.event !== null && isLive(thread.event.state)),
  };
}

/** A live dated event's span, as two moments. @param {EventThread} thread */
function spanOf(thread) {
  const meeting = /** @type {When} */ (thread.meeting);
  return { from: startAt(meeting), to: endAt(meeting) };
}

/** Whether two events overlap in time. @param {EventThread} a @param {EventThread} b */
function overlaps(a, b) {
  const [x, y] = [spanOf(a), spanOf(b)];
  return x.from < y.to && y.from < x.to;
}

/** The events of a day that are still on. @param {Day} day */
function liveOf(day) {
  return day.events.filter((thread) => thread.event !== null && thread.meeting !== null && isLive(thread.event.state));
}

/**
 * The clashes on a day: groups of live events that overlap, each group the events joined by overlaps, by thread
 * number in the day's order. An event with no length is taken to last `EVENT_MINUTES`; one with a day and no time may
 * be at any hour, so it clashes with every live event that day. Skipped and went events never clash.
 * @param {Day} day
 * @returns {number[][]}
 */
export function clashes(day) {
  const live = liveOf(day);
  const group = live.map((_, index) => index);
  const root = (/** @type {number} */ index) => {
    let at = index;
    while (group[at] !== at) at = /** @type {number} */ (group[at]);
    return at;
  };
  for (let i = 0; i < live.length; i += 1) {
    for (let j = i + 1; j < live.length; j += 1) {
      if (overlaps(/** @type {EventThread} */ (live[i]), /** @type {EventThread} */ (live[j]))) group[root(j)] = root(i);
    }
  }
  /** @type {Map<number, number[]>} */
  const groups = new Map();
  live.forEach((thread, index) => groups.set(root(index), [...(groups.get(root(index)) ?? []), thread.number]));
  return [...groups.values()].filter((numbers) => numbers.length > 1);
}

/**
 * Who is down for an event, the reader first when they are, then the others: those who take it, or with `waiting` those
 * who applied and have no seat yet. Applying to several at once books nobody twice.
 * @param {Event} event @param {boolean} [waiting] @returns {Who[]}
 */
function whoGoes(event, waiting = false) {
  const counts = (/** @type {State | undefined} */ state) => (waiting ? state === 'applied' || state === 'waitlist' : takesIt(state));
  /** @type {Who[]} */
  const who = event.self && counts(event.mine ?? undefined) ? [{ self: true }] : [];
  for (const goer of event.goers) {
    if (isComing(goer) && counts(goer.state)) who.push({ ...(goer.number === undefined ? {} : { number: goer.number }), name: goer.name, ...(goer.owner ? { owner: true } : {}) });
  }
  return who;
}

/** One who's key, to match them across events: by number, or by name for a reader who is told nobody's. @param {Who} who */
function whoKey(who) {
  if ('self' in who) return 'self';
  if (who.owner) return 'owner';
  return who.number === undefined ? `n${who.name ?? ''}` : `p${who.number}`;
}

/**
 * The double bookings on a day: each person (him or one of us) down for two or more live events that overlap, with
 * those events by number, in the day's order. Louder than a clash: one person can't be in two rooms.
 * @param {Day} day
 * @returns {DoubleBooking[]}
 */
export function doubleBooked(day) {
  const live = liveOf(day);
  /** @type {Map<string, { who: Who, events: Set<number> }>} */
  const found = new Map();
  for (let i = 0; i < live.length; i += 1) {
    for (let j = i + 1; j < live.length; j += 1) {
      const [a, b] = [/** @type {EventThread} */ (live[i]), /** @type {EventThread} */ (live[j])];
      if (!overlaps(a, b)) continue;
      const theirs = new Set(whoGoes(/** @type {Event} */ (b.event)).map(whoKey));
      for (const who of whoGoes(/** @type {Event} */ (a.event))) {
        const key = whoKey(who);
        if (!theirs.has(key)) continue;
        const entry = found.get(key) ?? { who, events: new Set() };
        entry.events.add(a.number).add(b.number);
        found.set(key, entry);
      }
    }
  }
  const order = live.map((thread) => thread.number);
  return [...found.values()]
    .sort((x, y) => whoKey(x.who).localeCompare(whoKey(y.who), 'en', { numeric: true }))
    .map((entry) => ({ who: entry.who, events: [...entry.events].sort((x, y) => order.indexOf(x) - order.indexOf(y)) }));
}

/** The minutes since his midnight on `key` that a moment is at, clamped to that day. @param {number} at @param {string} key */
function minutesOn(at, key) {
  const start = startOf(key, ZONE);
  return Math.max(0, Math.min(24 * 60, Math.round((at - start) / MINUTE)));
}

/**
 * A day's strip of hours: one bar per event, in minutes since his midnight, each in the first lane free when it
 * begins, so events that overlap sit visibly one above the other. A day with no time spans the hours shown and sits
 * in a lane of its own. Skipped and went events are drawn too, quietly; they take a lane but never clash.
 * @param {Day} day
 * @returns {{ bars: Bar[], lanes: number, from: number, to: number }}
 */
export function strip(day) {
  /** @type {Bar[]} */
  const bars = [];
  /** @type {number[]} */
  const laneEnds = [];
  const timed = day.events.filter((thread) => thread.meeting !== null && thread.event !== null && !isDay(thread.meeting.when));
  for (const thread of timed) {
    const meeting = /** @type {When} */ (thread.meeting);
    const from = minutesOn(startAt(meeting), day.key);
    const to = Math.max(from + 15, minutesOn(endAt(meeting), day.key));
    let lane = laneEnds.findIndex((end) => end <= from);
    if (lane === -1) lane = laneEnds.push(to) - 1;
    else laneEnds[lane] = to;
    bars.push({ number: thread.number, lane, from, to, state: /** @type {Event} */ (thread.event).state, timed: true, lengthKnown: meeting.minutes !== null });
  }
  // The hours shown: the day's events rounded out to whole hours, at least four, 9 to 1 when nothing has a time.
  const earliest = bars.length === 0 ? 9 * 60 : Math.min(...bars.map((bar) => bar.from));
  const latest = bars.length === 0 ? 13 * 60 : Math.max(...bars.map((bar) => bar.to));
  let from = Math.floor(earliest / 60) * 60;
  let to = Math.ceil(latest / 60) * 60;
  if (to - from < 4 * 60) to = Math.min(24 * 60, from + 4 * 60);
  if (to - from < 4 * 60) from = to - 4 * 60;
  for (const thread of day.events) {
    if (thread.meeting === null || thread.event === null || !isDay(thread.meeting.when)) continue;
    bars.push({ number: thread.number, lane: laneEnds.push(to) - 1, from, to, state: thread.event.state, timed: false, lengthKnown: false });
  }
  return { bars, lanes: Math.max(1, laneEnds.length), from, to };
}

/** Whether an event needs the reader: upcoming or undated and not applied to by them, on a thread still open. @param {EventThread} thread */
function toApply(thread) {
  return thread.event !== null && standing(thread.event) === 'found' && thread.status !== 'done' && thread.status !== 'dropped';
}

/** Whether a past event needs him to say what came of it, on a thread still open. @param {EventThread} thread */
function toAnswer(thread) {
  return thread.status !== 'done' && thread.status !== 'dropped';
}

/**
 * What needs him: the events coming (or with no date yet) the reader hasn't applied to, and the past ones nobody answered,
 * each on a thread still open. The menu's pill is their sum; Today's line says each.
 * @param {Layout} room
 */
export function needs(room) {
  const coming = [...room.days.flatMap((day) => day.events), ...room.undated];
  return { apply: coming.filter(toApply).length, answer: room.unanswered.filter(toAnswer).length };
}

/**
 * An event's title as its row says it: "Event:" and the date its day already says are left off.
 * @param {string | null} title
 */
export function eventTitle(title) {
  const words = (title ?? '').replace(/^Event:\s*/i, '').replace(/\s+·\s+[^·]*$/, '').trim();
  return words === '' ? 'Untitled' : words;
}

/**
 * An event's name inside a sentence: its title up to a bracket, a comma, a colon or who it is held with, without the
 * month and "Meetup" at its end ("Infra Users x Cloud Club December Meetup" is "Infra Users"). The
 * whole title when that leaves too little to know it by.
 * @param {string | null} title
 */
export function shortTitle(title) {
  const whole = eventTitle(title);
  const head = (whole.split(/\s*\(|,\s|:\s|\s+x\s+/)[0] ?? '').replace(/(?:\s+(?:January|February|March|April|May|June|July|August|September|October|November|December))?\s+Meet-?up$/i, '').trim();
  return head.length < 4 ? whole : head;
}

/** "A", "A and B", "A, B and C". @param {string[]} names */
function listed(names) {
  return names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/**
 * A clash said as a plan: how many overlap, who takes which, who is down for two at once, who applied for which and has
 * no seat yet, and which have nobody: "4 at the same time. You take Agents Day. Kiran applied for Testing Club. Nobody
 * yet for Infra Users."
 * @param {Day} day @param {number[]} group the clash, by thread number
 */
export function planWords(day, group) {
  const events = day.events.filter((thread) => group.includes(thread.number));
  const names = (/** @type {EventThread[]} */ some) => listed(some.map((thread) => shortTitle(thread.title)));
  /** @type {Map<string, { who: Who, takes: EventThread[], waits: EventThread[] }>} */
  const people = new Map();
  for (const thread of events) {
    for (const which of /** @type {const} */ (['takes', 'waits'])) {
      for (const who of whoGoes(/** @type {Event} */ (thread.event), which === 'waits')) {
        const entry = people.get(whoKey(who)) ?? { who, takes: [], waits: [] };
        entry[which].push(thread);
        people.set(whoKey(who), entry);
      }
    }
  }
  const booked = new Map(doubleBooked({ ...day, events }).map((one) => [whoKey(one.who), one.events]));
  const parts = [`${group.length} at the same time.`];
  for (const [key, { who, takes, waits }] of [...people].sort(([a], [b]) => (a === 'self' ? -1 : b === 'self' ? 1 : a.localeCompare(b, 'en', { numeric: true })))) {
    const self = 'self' in who;
    const name = self ? 'You' : who.name?.trim() || 'Someone';
    const twice = booked.get(key);
    if (twice !== undefined) parts.push(`${name} ${self ? 'are' : 'is'} down for ${names(events.filter((thread) => twice.includes(thread.number)))} at once.`);
    else if (takes.length > 0) parts.push(`${name} ${self ? 'take' : 'takes'} ${names(takes)}.`);
    if (waits.length > 0) parts.push(`${name} applied for ${names(waits)}.`);
  }
  const nobody = events.filter((thread) => thread.event !== null && !thread.event.self && !thread.event.goers.some(isComing));
  if (nobody.length > 0) parts.push(`Nobody yet for ${names(nobody)}.`);
  return parts.join(' ');
}

/** What each answer says of one person, of several, and of the reader. */
const SAID = Object.freeze({
  going: ['is going', 'are going', 'you’re going'],
  applied: ['applied', 'applied', 'you applied'],
  waitlist: ['is on the waitlist', 'are on the waitlist', 'you’re on the waitlist'],
  skipped: ['isn’t going', 'aren’t going', 'you’re not going'],
  found: ['hasn’t applied', 'haven’t applied', 'you haven’t applied'],
});

/**
 * Where the others stand, as a row says it, the furthest along first and people with one answer together: "Kiran is
 * going · Tara and Meera haven't applied". @param {readonly Goer[]} goers
 */
export function answersWords(goers) {
  return /** @type {const} */ (['going', 'applied', 'waitlist', 'skipped', 'found'])
    .flatMap((state) => {
      const names = goers.filter((goer) => (goer.state ?? 'found') === state).map((goer) => goer.name?.trim() || 'Someone');
      return names.length === 0 ? [] : [`${listed(names)} ${SAID[state][names.length === 1 ? 0 : 1]}`];
    })
    .join(' · ');
}

/** The reader's own answer, as the notice that it was kept says it. @param {Answer} state */
export function ownWords(state) {
  return SAID[state][2];
}

/**
 * Everyone but the reader on an event: those with an answer, then whoever the room is shared with who hasn't said, so
 * who has applied and who hasn't is always one list. @param {Event} event @param {readonly Goer[]} team @returns {Goer[]}
 */
export function others(event, team) {
  const key = (/** @type {Goer} */ goer) => whoKey({ ...(goer.number === undefined ? {} : { number: goer.number }), name: goer.name, ...(goer.owner ? { owner: true } : {}) });
  const said = new Set(event.goers.map(key));
  return [...event.goers, ...team.filter((one) => !said.has(key(one))).map((one) => ({ ...one, state: undefined }))].map((goer) => {
    const { state, ...who } = goer;
    return state === undefined ? who : { ...who, state };
  });
}

/** Whether the reader applied and waits for a seat. @param {EventThread} thread */
function isWaiting(thread) {
  if (thread.event === null) return false;
  const mine = standing(thread.event);
  return mine === 'applied' || mine === 'waitlist';
}

/** How many days the strip above the list shows, today first. */
export const STRIP_DAYS = 14;

/**
 * The days ahead as the strip shows them, today first, each with its events still on. @param {Layout} room
 * @param {number} now @returns {Day[]}
 */
export function ahead(room, now) {
  const today = todayIn(now);
  return Array.from({ length: STRIP_DAYS }, (_, i) => {
    const key = addDays(today, i);
    return { key, events: room.days.find((day) => day.key === key)?.events ?? [] };
  });
}

/**
 * The line at the room's head: what is next, then what needs him. "Next: Agents Day, Sat 19 Dec, 9:30 am. 4 to apply for.
 * 1 waiting for a seat. 1 to answer."
 * @param {Layout} room @param {number} now @param {Locale} locale
 */
export function headline(room, now, locale) {
  const next = room.days[0]?.events[0];
  const { apply, answer } = needs(room);
  const waiting = [...room.days.flatMap((day) => day.events), ...room.undated].filter(isWaiting).length;
  const when = next?.meeting ? `, ${dayName(room.days[0]?.key ?? '', now, locale)}${isDay(next.meeting.when) ? '' : `, ${timeWords(next.meeting, locale)}`}` : '';
  return [
    next === undefined ? 'Nothing coming up.' : `Next: ${shortTitle(next.title)}${when}.`,
    apply > 0 ? `${apply} to apply for.` : '',
    waiting > 0 ? `${waiting} waiting for a seat.` : '',
    answer > 0 ? `${answer} to answer.` : '',
  ]
    .filter((part) => part !== '')
    .join(' ');
}

/** "9:00 to 1:00", "10:30, no end given": an event's hours on its bar. @param {When} meeting @param {Locale} locale */
export function spanWords(meeting, locale) {
  if (isDay(meeting.when)) return 'Any time';
  const bare = (/** @type {number} */ at) => new Intl.DateTimeFormat(locale, { timeZone: ZONE, hour: 'numeric', minute: '2-digit', hour12: true }).format(new Date(at)).replace(/\s*[ap]\.?m\.?$/i, '');
  const from = Date.parse(meeting.when);
  return meeting.minutes === null ? `${bare(from)}, no end` : `${bare(from)} to ${bare(from + meeting.minutes * MINUTE)}`;
}

/**
 * The line under an event's title: where, how long, and what registration says while he hasn't applied: "applications
 * close Wed 23 Dec", "closes today", "closed Mon 14 Dec". @param {EventThread} thread @param {number} now @param {Locale} locale
 */
export function rowWords(thread, now, locale) {
  const meeting = thread.meeting;
  const parts = meeting === null ? ['date not known yet'] : [meeting.where ?? '', isDay(meeting.when) ? '' : meeting.minutes === null ? 'no end given' : lengthWords(meeting.minutes)];
  const closes = thread.event !== null && standing(thread.event) === 'found' ? (thread.event.closes ?? null) : null;
  if (closes !== null) {
    const today = todayIn(now);
    parts.push(closes < today ? `registration closed ${dayWords(closes, now, locale)}` : closes === today ? 'registration closes today' : `registration closes ${dayWords(closes, now, locale)}`);
  }
  return parts.filter((part) => part !== '').join(' · ');
}

/**
 * Why an event is worth going to and its catch, from its thread's words as the sync writes them ("Why it ranks here:
 * … Its catch: …"); its first paragraph as the why when they are written another way, null for what isn't said.
 * @param {string} body @returns {{ why: string | null, catch: string | null }}
 */
export function reasonsOf(body) {
  const said = /Why it ranks[^:\n]*:\s*([\s\S]*?)(?:\s*Its catch:\s*([\s\S]*?))?(?:\n\s*\n|$)/.exec(body);
  const capital = (/** @type {string | undefined} */ words) => {
    const text = (words ?? '').trim();
    return text === '' ? null : text.charAt(0).toUpperCase() + text.slice(1);
  };
  if (said !== null) return { why: capital(said[1]), catch: capital(said[2]) };
  return { why: capital(body.split(/\n\s*\n/)[0]), catch: null };
}

/** "1 event", "5 events". @param {number} n @param {string} one @param {string} [many] */
function count(n, one, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`;
}

/** "Sat 12 Dec", in his zone's year, in the reader's locale. @param {string} key @param {number} now @param {Locale} locale */
export function dayWords(key, now, locale) {
  return reminderDayWords(key, todayIn(now), locale);
}

/**
 * The line at the room's head: "Next: Sat 12 Dec · 5 events, 1 going · 4 to apply · 1 seat waiting · 1 to answer".
 * A seat waiting is an event applied to or waitlisted, coming or with no date yet. "Nothing coming up" leads when no
 * day is ahead.
 * @param {Layout} room @param {number} now @param {Locale} locale
 */
export function glance(room, now, locale) {
  const next = room.days[0];
  const parts = [];
  if (next === undefined) parts.push('Nothing coming up');
  else {
    const going = next.events.filter((thread) => thread.event?.state === 'going').length;
    parts.push(`Next: ${dayWords(next.key, now, locale)} · ${count(next.events.length, 'event')}${going > 0 ? `, ${going} going` : ''}`);
  }
  const { apply, answer } = needs(room);
  const coming = [...room.days.flatMap((day) => day.events), ...room.undated];
  const waiting = coming.filter(isWaiting).length;
  if (apply > 0) parts.push(`${apply} to apply`);
  if (waiting > 0) parts.push(count(waiting, 'seat') + ' waiting');
  if (answer > 0) parts.push(`${answer} to answer`);
  return parts.join(' · ');
}

/**
 * Today's one Events line, while something needs him: "3 to apply · 1 to answer · next Sat 12 Dec"; null when
 * nothing does, so Today shows no row.
 * @param {Layout} room @param {number} now @param {Locale} locale
 */
export function todayLine(room, now, locale) {
  const { apply, answer } = needs(room);
  if (apply === 0 && answer === 0) return null;
  const next = room.days[0];
  const name = next === undefined ? '' : dayName(next.key, now, locale);
  const when = name === 'Today' || name === 'Tomorrow' ? name.toLowerCase() : name;
  const parts = [apply > 0 ? `${apply} to apply` : '', answer > 0 ? `${answer} to answer` : '', when === '' ? '' : `next ${when}`];
  return parts.filter((part) => part !== '').join(' · ');
}

/** "Today", "Tomorrow", or the day itself, in his zone. @param {string} key @param {number} now @param {Locale} locale */
export function dayName(key, now, locale) {
  const today = todayIn(now);
  if (key === today) return 'Today';
  if (key === addDays(today, 1)) return 'Tomorrow';
  return dayWords(key, now, locale);
}

/** A day's header: "Sat 12 Dec · in 2 days", "Today", "Tomorrow · Sun 13 Dec". @param {string} key @param {number} now @param {Locale} locale */
export function dayHead(key, now, locale) {
  const today = todayIn(now);
  if (key === today) return `Today · ${dayWords(key, now, locale)}`;
  if (key === addDays(today, 1)) return `Tomorrow · ${dayWords(key, now, locale)}`;
  const days = daysBetween(today, key);
  return `${dayWords(key, now, locale)} · in ${count(days, 'day')}`;
}

/** "9:00 am", an event's time in his zone; "Time not set" for a day. @param {When} meeting @param {Locale} locale */
export function timeWords(meeting, locale) {
  if (isDay(meeting.when)) return 'Time not set';
  return new Intl.DateTimeFormat(locale, { timeZone: ZONE, hour: 'numeric', minute: '2-digit' }).format(new Date(meeting.when));
}

/** "Pick 2", an event's place in his Events collection; never "#2", which names a thread. @param {number | null | undefined} rank */
export function rankWords(rank) {
  return rank === null || rank === undefined ? '' : `Pick ${rank}`;
}

/** Who goes, as one line: "You, Kiran", "Kiran and Asha", "Nobody yet". @param {Event} event */
export function goersWords(event) {
  const names = [...(event.self ? ['You'] : []), ...event.goers.filter(isComing).map((goer) => goer.name?.trim() || 'someone')];
  return names.length === 0 ? 'Nobody yet' : names.join(', ');
}

/** "Kiran is down for #138 and #139 at once", "You are down for …": a double booking said. @param {DoubleBooking} booking */
export function doubleWords(booking) {
  const who = 'self' in booking.who ? 'You are' : `${booking.who.name?.trim() || 'Someone'} is`;
  const events = booking.events.map((number) => `#${number}`);
  const list = events.length <= 2 ? events.join(' and ') : `${events.slice(0, -1).join(', ')} and ${events[events.length - 1]}`;
  return `${who} down for ${list} at once`;
}

/** An event as a history line reads it: its state's words, and who goes. @param {unknown} value */
function sideWords(value) {
  if (typeof value !== 'object' || value === null) return null;
  const side = /** @type {Record<string, unknown>} */ (value);
  if (!isState(side.state)) return null;
  const goers = Array.isArray(side.goers) ? side.goers : [];
  /** @type {Event} */
  const event = {
    state: side.state,
    self: side.self === true || side.self === 1,
    // The store keeps them in no promised order, so they are read in name order, as the thread shows them.
    goers: goers
      .map((goer) => ({ name: typeof goer === 'object' && goer !== null && typeof goer.name === 'string' ? goer.name : null }))
      .sort((a, b) => (a.name ?? '').localeCompare(b.name ?? '', 'en', { sensitivity: 'base' })),
  };
  const text = (/** @type {unknown} */ value) => (typeof value === 'string' ? value : null);
  return { state: STATE_WORDS[side.state], who: goersWords(event), link: text(side.link), closes: text(side.closes) };
}

/**
 * An event's line in a thread's history, after who did it: "made it an event: Not applied", "marked the event Going →
 * Went", "set who goes to the event: You, Kiran", "took it off Events"; one person's answer, "answered the event for
 * Kiran: Applied", or without the name when it is their own (`own`). Null for an event that isn't an event's, or
 * data not in the shape the store writes.
 * @param {string} type @param {Record<string, unknown>} data
 */
export function eventEventWords(type, data) {
  if (type === 'event-answer') {
    const whose = typeof data.name === 'string' && !data.own ? ` for ${data.name}` : '';
    if (data.to === null) return `took back the answer${whose} to the event`;
    return isAnswer(data.to) ? `answered the event${whose}: ${ANSWER_WORDS[data.to]}` : null;
  }
  if (type !== 'event-set') return null;
  const from = data.from === null ? null : sideWords(data.from);
  const to = data.to === null ? null : sideWords(data.to);
  if (data.to === null) return 'took it off Events';
  if (to === null) return null;
  if (from === null) return `made it an event: ${to.state}${to.who === 'Nobody yet' ? '' : `; ${to.who} going`}`;
  const parts = [];
  if (from.state !== to.state) parts.push(`marked the event ${from.state} → ${to.state}`);
  if (from.who !== to.who) parts.push(`${parts.length === 0 ? 'set who goes to the event' : 'who goes'}: ${to.who}`);
  if (from.link !== to.link) parts.push(to.link === null ? 'took off its registration link' : 'set its registration link');
  if (from.closes !== to.closes) parts.push(to.closes === null ? 'took off when registration closes' : `set when registration closes: ${to.closes}`);
  return parts.length === 0 ? `set the event: ${to.state}` : parts.join('; ');
}

/** Whether a thread is an event he goes to himself: what Today's next-meeting card may show beside his meetings. @param {{ event?: Event | null }} thread */
export function goingMyself(thread) {
  return thread.event !== null && thread.event !== undefined && standing(thread.event) === 'going' && thread.event.self;
}
