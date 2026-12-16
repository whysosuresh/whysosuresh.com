// What the Events room means and says (site/app/events.js), read without a page and without the machine's own clock or
// zone. What it holds: the days coming are his days in India, soonest first, each day's events by start (a day with no
// time first) then by his pick; an event still running today stays under today; events with no date sit apart by
// pick; past ones are newest first, only within 90 days, and those nobody answered ask what came of them. Overlapping
// live events are one clash, joined through each other; an event with no length is taken to run three hours, one with
// no time may be at any hour; skipped and went never clash. One person (him or one of us) down for two overlapping
// events is a double booking. The strip puts overlapping events in lanes and spans the day's hours, at least four. What
// needs him is coming events not applied to and past ones unanswered, on threads still open; the head's line, Today's
// line, a day's header, an event's time, the pick, who goes and each history line read as he says them.
// An event called off or on a closed thread sits apart from the days. The room's own words: its head, the strip of days,
// a clash said as who takes which, a row's line with when registration closes, its hours, and why to go and the catch.
// The same moment reads the same on a machine in Los Angeles.

import { afterEach, describe, expect, it } from "vitest";
import {
  answersWords,
  ownWords,
  others,
  standing,
  EVENT_MINUTES,
  STRIP_DAYS,
  STATES,
  ahead,
  clashes,
  dayHead,
  doubleBooked,
  doubleWords,
  eventEventWords,
  eventTitle,
  glance,
  goersWords,
  goingMyself,
  headline,
  isState,
  layout,
  needs,
  planWords,
  rankWords,
  reasonsOf,
  rowWords,
  shortTitle,
  spanWords,
  strip,
  timeWords,
  todayLine,
  type Event,
  type EventThread,
  type State,
} from "../site/app/events.js";

const IN = "en-IN";
/** Thursday 10 December 2026, noon in India. */
const NOW = Date.parse("2026-12-10T12:00:00+05:30");

let made = 0;
/** An event thread: a moment in India (`09:00`) on a day, a day alone, or no date at all. */
function ev(when: string | null, state: State, fields: { minutes?: number | null; self?: boolean; goers?: number[]; rank?: number | null; status?: string; number?: number } = {}): EventThread {
  made += 1;
  const number = fields.number ?? 100 + made;
  const at = when === null ? null : when.includes(" ") ? `${when.replace(" ", "T")}:00+05:30` : when;
  const event: Event = { state, self: fields.self ?? false, goers: (fields.goers ?? []).map((n) => ({ number: n, name: n === 4 ? "Kiran" : `P${n}` })) };
  return {
    number,
    title: `Event ${number}`,
    status: fields.status ?? "act",
    meeting: at === null ? null : { when: at.includes("T") ? new Date(at).toISOString() : at, minutes: fields.minutes ?? null, where: null },
    event,
    rank: fields.rank ?? null,
  };
}

/** Saturday 12 December as the brief drew it: four events on one morning, one he is going to. */
function saturday(): EventThread[] {
  return [
    ev("2026-12-12 09:00", "found", { number: 138, rank: 3 }),
    ev("2026-12-12 09:30", "found", { number: 139, rank: 4 }),
    ev("2026-12-12 10:30", "going", { number: 134, self: true, rank: 1 }),
    ev("2026-12-12 10:30", "found", { number: 141, rank: 2 }),
  ];
}

describe("the states", () => {
  it("are six wire ids, never more", () => {
    expect(STATES).toEqual(["found", "applied", "waitlist", "going", "skipped", "went"]);
    expect(STATES.every(isState)).toBe(true);
    expect([isState("maybe"), isState(null), isState("Going")]).toEqual([false, false, false]);
  });
});

describe("the layout", () => {
  it("groups the days coming in his zone, each by start then pick, and keeps no-date events and past ones apart", () => {
    const sun = ev("2026-12-13 10:00", "applied", { number: 131 });
    const sat = saturday();
    const undated = [ev(null, "found", { number: 144 }), ev(null, "found", { number: 150, rank: 5 })];
    const pastNear = ev("2026-12-05", "went", { number: 120 });
    const pastFar = ev("2026-08-01", "went", { number: 90 });
    const unanswered = ev("2026-12-08 18:00", "going", { number: 125, self: true });
    const room = layout([sun, ...sat, ...undated, pastNear, pastFar, unanswered, { ...sun, number: 1, event: null }], NOW);
    expect(room.days.map((day) => [day.key, day.events.map((one) => one.number)])).toEqual([
      ["2026-12-12", [138, 139, 134, 141]],
      ["2026-12-13", [131]],
    ]);
    expect(room.undated.map((one) => one.number)).toEqual([150, 144]);
    expect(room.past.map((one) => one.number)).toEqual([125, 120]);
    expect(room.unanswered.map((one) => one.number)).toEqual([125]);
  });

  it("keeps an event running today under today, a day with no time first, and one ended as past", () => {
    const running = ev("2026-12-10 10:00", "going", { number: 1 });
    const ended = ev("2026-12-10 08:00", "going", { number: 2, minutes: 60 });
    const allDay = ev("2026-12-10", "found", { number: 3 });
    const room = layout([running, ended, allDay], NOW);
    expect(room.days.map((day) => [day.key, day.events.map((one) => one.number)])).toEqual([["2026-12-10", [3, 1]]]);
    expect(room.past.map((one) => one.number)).toEqual([2]);
  });

  it("reads the same on a machine in Los Angeles", () => {
    const events = [...saturday(), ev("2026-12-13 23:30", "found", { number: 160 })];
    const here = JSON.stringify(layout(events, NOW));
    const zone = process.env.TZ;
    process.env.TZ = "America/Los_Angeles";
    try {
      expect(JSON.stringify(layout(events, NOW))).toBe(here);
      expect(timeWords(events[4]?.meeting ?? { when: "", minutes: null, where: null }, IN)).toBe("11:30 pm");
    } finally {
      process.env.TZ = zone;
    }
  });
});

describe("clashes and double bookings", () => {
  afterEach(() => {
    made = 0;
  });

  it("makes the brief's Saturday one clash of four, through events of unknown length", () => {
    const room = layout(saturday(), NOW);
    const day = room.days[0];
    expect(day === undefined ? null : clashes(day)).toEqual([[138, 139, 134, 141]]);
    expect(EVENT_MINUTES).toBe(180);
  });

  it("joins a chain of overlaps into one group, and leaves apart what doesn't touch", () => {
    const events = [
      ev("2026-12-12 09:00", "found", { minutes: 120, number: 1 }),
      ev("2026-12-12 10:30", "applied", { minutes: 120, number: 2 }),
      ev("2026-12-12 12:00", "waitlist", { minutes: 60, number: 3 }),
      ev("2026-12-12 15:00", "going", { minutes: 60, number: 4 }),
      ev("2026-12-12 16:00", "going", { minutes: 60, number: 5 }),
    ];
    const day = layout(events, NOW).days[0];
    // 1 ends at 11:00 and 3 starts at 12:00, joined through 2; 4 ends as 5 begins, so they don't touch.
    expect(day === undefined ? null : clashes(day)).toEqual([[1, 2, 3]]);
  });

  it("never counts skipped or went, and lets a day with no time clash with every live event that day", () => {
    const events = [
      ev("2026-12-12", "found", { number: 1 }),
      ev("2026-12-12 09:00", "going", { minutes: 60, number: 2 }),
      ev("2026-12-12 18:00", "found", { minutes: 60, number: 3 }),
      ev("2026-12-12 09:00", "skipped", { minutes: 60, number: 4 }),
    ];
    const day = layout(events, NOW).days[0];
    expect(day === undefined ? null : clashes(day)).toEqual([[1, 2, 3]]);
  });

  it("names whoever is down for two overlapping events, him and one of us, and nobody for events apart", () => {
    const events = [
      ev("2026-12-12 09:00", "going", { minutes: 120, self: true, goers: [4], number: 1 }),
      ev("2026-12-12 10:00", "applied", { minutes: 60, self: true, goers: [7], number: 2 }),
      ev("2026-12-12 10:30", "found", { minutes: 60, goers: [4], number: 3 }),
      ev("2026-12-12 15:00", "going", { minutes: 60, self: true, goers: [4], number: 4 }),
    ];
    const day = layout(events, NOW).days[0];
    const booked = day === undefined ? [] : doubleBooked(day);
    expect(booked).toEqual([
      { who: { number: 4, name: "Kiran" }, events: [1, 3] },
      { who: { self: true }, events: [1, 2] },
    ]);
    expect(booked.map(doubleWords)).toEqual(["Kiran is down for #1 and #3 at once", "You are down for #1 and #2 at once"]);
  });
});

describe("the strip", () => {
  it("puts overlapping events in lanes and spans the morning's whole hours", () => {
    const day = layout(saturday(), NOW).days[0];
    const drawn = day === undefined ? null : strip(day);
    expect(drawn?.bars.map((bar) => [bar.number, bar.lane, bar.from, bar.to, bar.lengthKnown])).toEqual([
      [138, 0, 540, 720, false],
      [139, 1, 570, 750, false],
      [134, 2, 630, 810, false],
      [141, 3, 630, 810, false],
    ]);
    expect([drawn?.lanes, drawn?.from, drawn?.to]).toEqual([4, 540, 840]);
  });

  it("reuses a lane once it is free, gives a day with no time a lane of its own across the hours, and spans at least four", () => {
    const events = [ev("2026-12-12 10:00", "going", { minutes: 30, number: 1 }), ev("2026-12-12 10:30", "found", { minutes: 30, number: 2 }), ev("2026-12-12", "found", { number: 3 })];
    const day = layout(events, NOW).days[0];
    const drawn = day === undefined ? null : strip(day);
    expect(drawn?.bars.map((bar) => [bar.number, bar.lane, bar.from, bar.to, bar.timed])).toEqual([
      [1, 0, 600, 630, true],
      [2, 0, 630, 660, true],
      [3, 1, 600, 840, false],
    ]);
    expect([drawn?.lanes, drawn?.from, drawn?.to]).toEqual([2, 600, 840]);
  });
});

describe("what needs him", () => {
  it("counts coming and undated events not applied to, and past ones unanswered, on threads still open", () => {
    const events = [
      ...saturday(),
      ev(null, "found", { number: 144 }),
      ev(null, "found", { number: 145, status: "dropped" }),
      ev("2026-12-13 10:00", "applied", { number: 131 }),
      ev("2026-12-08 18:00", "going", { number: 125 }),
      ev("2026-12-07 18:00", "went", { number: 124 }),
      ev("2026-12-06 18:00", "applied", { number: 123, status: "done" }),
    ];
    const room = layout(events, NOW);
    expect(needs(room)).toEqual({ apply: 4, answer: 1 });
    expect(glance(room, NOW, IN)).toBe("Next: Sat 12 Dec · 4 events, 1 going · 4 to apply · 1 seat waiting · 1 to answer");
    expect(todayLine(room, NOW, IN)).toBe("4 to apply · 1 to answer · next Sat 12 Dec");
  });

  it("says nothing on Today when nothing needs him, and leads with nothing coming up when no day is ahead", () => {
    const room = layout([ev("2026-12-11 10:00", "going", { self: true }), ev(null, "waitlist")], NOW);
    expect(todayLine(room, NOW, IN)).toBeNull();
    expect(glance(room, NOW, IN)).toBe("Next: Fri 11 Dec · 1 event, 1 going · 1 seat waiting");
    expect(glance(layout([ev(null, "found")], NOW), NOW, IN)).toBe("Nothing coming up · 1 to apply");
    expect(todayLine(layout([ev("2026-12-11", "found")], NOW), NOW, IN)).toBe("1 to apply · next tomorrow");
  });
});

describe("the room's own words", () => {
  const named = (title: string, one: EventThread): EventThread => ({ ...one, title });

  it("keeps an event called off, or on a closed thread, out of the days and the undated, whatever its date", () => {
    const room = layout([...saturday(), ev("2026-12-12 10:00", "skipped", { number: 1 }), ev("2026-12-14", "found", { number: 2, status: "dropped" }), ev(null, "skipped", { number: 3 })], NOW);
    expect(room.days.map((day) => [day.key, day.events.map((one) => one.number)])).toEqual([["2026-12-12", [138, 139, 134, 141]]]);
    expect([room.undated, room.off.map((one) => one.number).sort()]).toEqual([[], [1, 2, 3]]);
  });

  it("says a title without its prefix and date, and short inside a sentence, whole when too little is left", () => {
    expect(["Event: Agents day · Sat 12 Dec", "event: Talks", null, "Event: "].map(eventTitle)).toEqual(["Agents day", "Talks", "Untitled", "Untitled"]);
    expect(["Event: Infra Users x Cloud Club December Meetup", "Event: Testing Club Meetup (TC) · Sat", "Event: Night out: a founders' mixer", "Event: A x B"].map(shortTitle)).toEqual([
      "Infra Users",
      "Testing Club",
      "Night out",
      "A x B",
    ]);
  });

  it("says a clash as a plan: who takes which, who is down for two at once, and what has nobody", () => {
    const plan = (events: EventThread[]): string | null => {
      const day = layout(events, NOW).days[0];
      const group = day === undefined ? undefined : clashes(day)[0];
      return day === undefined || group === undefined ? null : planWords(day, group);
    };
    expect(
      plan([
        named("Event: Agents day", ev("2026-12-12 09:00", "going", { self: true })),
        named("Event: Testing club", ev("2026-12-12 09:30", "applied", { goers: [4] })),
        named("Event: Infra users", ev("2026-12-12 10:00", "found")),
        named("Event: Night out", ev("2026-12-12 10:30", "found")),
      ]),
    ).toBe("4 at the same time. You take Agents day. Kiran takes Testing club. Nobody yet for Infra users and Night out.");
    expect(plan([named("Event: Agents day", ev("2026-12-12 09:00", "going", { self: true, goers: [4] })), named("Event: Testing club", ev("2026-12-12 09:30", "found", { self: true, goers: [4] }))])).toBe(
      "2 at the same time. You are down for Agents day and Testing club at once. Kiran is down for Agents day and Testing club at once.",
    );
  });

  it("heads the room with what is next and what needs him, and says when nothing is coming", () => {
    expect(headline(layout([...saturday(), ev("2026-12-13 10:00", "waitlist"), ev("2026-12-08 18:00", "going")], NOW), NOW, IN)).toBe("Next: Event 138, Sat 12 Dec, 9:00 am. 3 to apply for. 1 waiting for a seat. 1 to answer.");
    expect(headline(layout([ev("2026-12-12", "going", { number: 5 })], NOW), NOW, IN)).toBe("Next: Event 5, Sat 12 Dec.");
    expect(headline(layout([], NOW), NOW, IN)).toBe("Nothing coming up.");
  });

  it("strips the two weeks ahead, today first, each day with its events", () => {
    const days = ahead(layout(saturday(), NOW), NOW);
    expect([days.length, days[0]?.key, days[STRIP_DAYS - 1]?.key]).toEqual([14, "2026-12-10", "2026-12-23"]);
    expect(days.filter((day) => day.events.length > 0).map((day) => [day.key, day.events.length])).toEqual([["2026-12-12", 4]]);
  });

  it("says a row's where, length and when registration closes, the last only while he hasn't applied", () => {
    const row = (state: State, closes: string | null, where: string | null = "T-Hub"): string => {
      const one = ev("2026-12-20 09:00", state, { minutes: 90 });
      return rowWords({ ...one, meeting: one.meeting && { ...one.meeting, where }, event: one.event && { ...one.event, closes } }, NOW, IN);
    };
    expect(row("found", null)).toBe("T-Hub · 1 hr 30 min");
    expect(row("found", "2026-12-12")).toBe("T-Hub · 1 hr 30 min · registration closes Sat 12 Dec");
    expect(row("found", "2026-12-10", null)).toBe("1 hr 30 min · registration closes today");
    expect(row("found", "2026-12-07", null)).toBe("1 hr 30 min · registration closed Mon 7 Dec");
    expect(row("applied", "2026-12-12")).toBe("T-Hub · 1 hr 30 min");
    expect(rowWords(ev("2026-12-20 09:00", "found"), NOW, IN)).toBe("no end given");
    expect(rowWords(ev(null, "found"), NOW, IN)).toBe("date not known yet");
  });

  it("says an event's hours on its bar", () => {
    const at = (when: string, minutes: number | null) => spanWords({ when, minutes, where: null }, IN);
    expect([at("2026-12-12T03:30:00.000Z", 240), at("2026-12-12T05:00:00.000Z", null), at("2026-12-12", null)]).toEqual(["9:00 to 1:00", "10:30, no end", "Any time"]);
  });

  it("reads why to go and the catch from the sync's words, and the first paragraph when they are written another way", () => {
    expect(reasonsOf("Saturday, 9 am.\n\nWhy it ranks here: platform people in one room. Its catch: seats are limited.\n\nMore.")).toEqual({ why: "Platform people in one room.", catch: "Seats are limited." });
    expect(reasonsOf("Why it ranks first: it is close.")).toEqual({ why: "It is close.", catch: null });
    expect(reasonsOf("Found by the search.\n\nMore.")).toEqual({ why: "Found by the search.", catch: null });
    expect(reasonsOf("")).toEqual({ why: null, catch: null });
  });
});

describe("the words", () => {
  it("heads each day, says each time in his zone", () => {
    expect([dayHead("2026-12-10", NOW, IN), dayHead("2026-12-11", NOW, IN), dayHead("2026-12-12", NOW, IN), dayHead("2027-01-02", NOW, IN)]).toEqual([
      "Today · Thu 10 Dec",
      "Tomorrow · Fri 11 Dec",
      "Sat 12 Dec · in 2 days",
      "Sat 2 Jan 2027 · in 23 days",
    ]);
    expect(timeWords({ when: "2026-12-12T03:30:00.000Z", minutes: null, where: null }, IN)).toBe("9:00 am");
    expect(timeWords({ when: "2026-12-12", minutes: null, where: null }, IN)).toBe("Time not set");
  });

  it("says the pick and who goes, and whether he goes himself", () => {
    expect([rankWords(2), rankWords(null), rankWords(undefined)]).toEqual(["Pick 2", "", ""]);
    expect(goersWords({ state: "going", self: true, goers: [{ number: 4, name: "Kiran" }] })).toBe("You, Kiran");
    expect(goersWords({ state: "found", self: false, goers: [] })).toBe("Nobody yet");
    expect(goersWords({ state: "found", self: false, goers: [{ number: 9, name: null }] })).toBe("someone");
    expect(goingMyself({ event: { state: "going", self: true, goers: [] } })).toBe(true);
    expect([goingMyself({ event: { state: "going", self: false, goers: [] } }), goingMyself({ event: { state: "applied", self: true, goers: [] } }), goingMyself({ event: null })]).toEqual([
      false,
      false,
      false,
    ]);
  });

  it("says each history line as the store writes it, and nothing for what isn't its own", () => {
    const side = (state: string, self: boolean, goers: string[]) => ({ state, self, goers: goers.map((name, i) => ({ person: i + 1, name })) });
    expect(eventEventWords("event-set", { from: null, to: side("found", false, []) })).toBe("made it an event: Not applied");
    expect(eventEventWords("event-set", { from: null, to: side("going", true, ["Kiran"]) })).toBe("made it an event: Going; You, Kiran going");
    expect(eventEventWords("event-set", { from: side("going", true, []), to: side("went", true, []) })).toBe("marked the event Going → Went");
    expect(eventEventWords("event-set", { from: side("found", false, []), to: side("found", true, ["Kiran"]) })).toBe("set who goes to the event: You, Kiran");
    expect(eventEventWords("event-set", { from: side("found", false, []), to: side("applied", false, ["Tara"]) })).toBe("marked the event Not applied → Applied; who goes: Tara");
    expect(eventEventWords("event-set", { from: side("found", false, []), to: side("found", false, []) })).toBe("set the event: Not applied");
    expect(eventEventWords("event-set", { from: side("found", false, ["Tara", "Kiran"]), to: side("found", false, ["Kiran", "Tara"]) })).toBe("set the event: Not applied");
    const at = (link: string | null, closes: string | null) => ({ ...side("found", false, []), link, closes });
    expect(eventEventWords("event-set", { from: side("found", false, []), to: at("https://example.com/", "2026-12-23") })).toBe("set its registration link; set when registration closes: 2026-12-23");
    expect(eventEventWords("event-set", { from: at("https://example.com/", "2026-12-23"), to: at(null, null) })).toBe("took off its registration link; took off when registration closes");
    expect(eventEventWords("event-set", { from: side("going", true, []), to: null })).toBe("took it off Events");
    expect(eventEventWords("event-set", { from: null, to: { state: "maybe" } })).toBeNull();
    expect(eventEventWords("reminder-set", { from: null, to: null })).toBeNull();
  });
});

describe("each person's own answer", () => {
  const on = (event: Partial<Event>): Event => ({ state: "applied", self: false, mine: null, goers: [], ...event });

  it("reads what needs the reader from their own answer, never from someone else's", () => {
    expect(standing(on({ mine: null }))).toBe("found");
    expect(standing(on({ mine: "going", self: true }))).toBe("going");
    expect(standing({ state: "applied", self: true, goers: [] })).toBe("applied");
  });

  it("says where each of the others stands, with whoever hasn't said among them", () => {
    const event = on({ goers: [{ number: 4, name: "Kiran", state: "applied" }, { number: 5, name: "Tara", state: "skipped" }] });
    const team = [{ number: 4, name: "Kiran" }, { number: 6, name: "Meera" }];
    expect(answersWords(others(event, team))).toBe("Kiran applied · Tara isn’t going · Meera hasn’t applied");
    expect(answersWords([{ name: "Asha" }, { name: "Dev", state: "found" }, { name: "Kiran", state: "waitlist" }, { name: "Tara", state: "going" }])).toBe("Tara is going · Kiran is on the waitlist · Asha and Dev haven’t applied");
    expect(answersWords([])).toBe("");
    expect(ownWords("applied")).toBe("you applied");
    // To a person he shares with, nobody has a number: he is matched as himself and the rest by name.
    const theirs = on({ goers: [{ name: "Suresh", owner: true, state: "going" }] });
    expect(others(theirs, [{ name: "Suresh", owner: true }, { name: "Tara" }]).map((one) => [one.name, one.state])).toEqual([["Suresh", "going"], ["Tara", undefined]]);
  });

  it("says an answer's history line, with whose it is unless it is their own", () => {
    expect(eventEventWords("event-answer", { person: 4, name: "Kiran", from: null, to: "applied" })).toBe("answered the event for Kiran: Applied");
    expect(eventEventWords("event-answer", { person: 4, name: "Kiran", from: null, to: "skipped", own: true })).toBe("answered the event: Not going");
    expect(eventEventWords("event-answer", { person: null, name: null, from: "applied", to: null })).toBe("took back the answer to the event");
  });
});
