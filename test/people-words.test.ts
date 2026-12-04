// What people's pages say (site/app/people.js). What it holds: a person is called by their name, else the address
// they typed, else their number, with up to two initials; their page's address is their number then their name in
// lower case, as a thread's is, and the page's patterns read it back; the line under a name says how he knows them in
// plain counts (the meetings they are in among them), and a thread's line how they are in it (in its meeting too); an address they typed with no invitation behind it says so;
// Everyone keeps its order and folds away those only in dropped threads; and an address another person holds says
// whose it is; and their answers to one of his asks say they answered it. How to reach them (site/app/contacts.js):
// each kind takes a profile link or the handle as a person types it and keeps the handle alone, lowercased, refusing
// anything else; each kept handle draws its link and its words; a handle another person holds says whose it is.

import { describe, expect, it } from "vitest";
import { PEOPLE_PATH, PERSON_PATH, addressLine, folded, handleTakenLine, howLine, initials, nameOf, personPath, roleLine, saidOn, takenLine } from "../site/app/people.js";
import { CONTACT_KINDS, NO_CONTACTS, contactLabel, contactLink, contactWords, inKindOrder, isContactKind, namesOnePerson, normalize, shapeLine, type ContactKind } from "../site/app/contacts.js";

const NONE = { sent: 0, told: 0, invited: 0, removed: 0, commented: 0, noted: 0 };

describe("a person's name and address", () => {
  it("is their name, else the address they typed, else their number", () => {
    expect(nameOf({ number: 7, name: "  Meera K. ", email: "meera@example.com" })).toBe("Meera K.");
    expect(nameOf({ number: 8, name: null, email: "lin@example.net" })).toBe("lin@example.net");
    expect(nameOf({ number: 9, name: " ", email: null })).toBe("Person #9");
  });

  it.each([
    ["Meera K.", "MK"],
    ["Dev K.", "DK"],
    ["tomás", "T"],
    ["lin@example.net", "L"],
    ["మీరా", "మ"],
    ["!!", "?"],
  ])("gives %s the initials %s", (name, letters) => {
    expect(initials(name)).toBe(letters);
  });

  it("is a page at their number and name, which the page's patterns read back", () => {
    expect(personPath({ number: 7, name: "Meera K.", email: null })).toBe("/people/7-meera-k");
    expect(personPath({ number: 8, name: null, email: "Lin.Wu@example.net" })).toBe("/people/8-lin-wu");
    expect(personPath({ number: 9, name: "మీరా", email: null })).toBe("/people/9");
    expect(personPath({ number: 5, name: "Tomás Núñez", email: null })).toBe("/people/5-tomas-nunez");
    expect(PERSON_PATH.exec("/people/7-meera-k")?.[1]).toBe("7");
    expect(PERSON_PATH.exec("/people/9")?.[1]).toBe("9");
    expect(PEOPLE_PATH.test("/people")).toBe(true);
    // The addresses from before the rooms redirect at the Worker, so the page never reads them.
    for (const path of ["/people/", "/people/07", "/people/7/x", "/peoples", "/threads/people", "/threads/people/7", "/threads/7"]) expect([path, PERSON_PATH.test(path) || PEOPLE_PATH.test(path)]).toEqual([path, false]);
  });
});

describe("how he knows them", () => {
  it("counts each way in plain words, one or many, in a fixed order", () => {
    expect(howLine({ ...NONE, sent: 2, invited: 1 })).toBe("2 notes from the site · in 1 thread you shared");
    expect(howLine({ ...NONE, told: 1 })).toBe("Told you 1 thing");
    expect(howLine({ ...NONE, told: 3, commented: 1, noted: 2 })).toBe("Told you 3 things · 1 comment · 2 notes on public threads");
    expect(howLine({ ...NONE, removed: 1, noted: 1 })).toBe("Invitation taken back on 1 thread · 1 note on a public thread");
    expect(howLine(NONE)).toBe("Nothing from them yet");
    expect(howLine({ ...NONE, invited: 1, met: 1 })).toBe("In 1 thread you shared · in 1 meeting");
    expect(howLine({ ...NONE, met: 3 })).toBe("In 3 meetings");
  });

  it("says how they are in a thread", () => {
    expect(roleLine(["sent", "invited"])).toBe("Sent this from the site · invited");
    expect(roleLine(["told"])).toBe("Told you this");
    expect(roleLine(["removed", "wrote"])).toBe("Invitation taken back · wrote here");
    expect(roleLine([])).toBe("");
    expect(roleLine(["invited", "met"])).toBe("Invited · in the meeting");
    expect(roleLine(["met"])).toBe("In the meeting");
  });

  it("marks an address they typed themselves when no invitation stands behind it", () => {
    const known = { number: 5, name: "Tomás", dropped: false };
    expect(addressLine({ ...known, email: "tomas@example.com", invited: false, counts: { ...NONE, noted: 1 } })).toBe("tomas@example.com · typed on the site");
    expect(addressLine({ ...known, email: "tomas@example.com", invited: true, counts: { ...NONE, sent: 1 } })).toBe("tomas@example.com");
    expect(addressLine({ ...known, email: "dev@example.org", invited: false, counts: { ...NONE, told: 2 } })).toBe("dev@example.org");
    expect(addressLine({ ...known, email: null, invited: false, counts: { ...NONE, told: 1 } })).toBe("No address yet");
  });
});

describe("Everyone", () => {
  it("keeps its order and folds away those only ever in dropped threads", () => {
    const people = [
      { number: 5, dropped: false },
      { number: 4, dropped: true },
      { number: 2, dropped: false },
    ];
    expect(folded(people)).toEqual({ live: [people[0], people[2]], dropped: [people[1]] });
  });

  it("says whose an address is when another person holds it", () => {
    expect(takenLine("asha@example.com", { number: 3, name: "Asha", email: "asha@example.com" })).toBe("asha@example.com is Asha's (#3). One address belongs to one person.");
    expect(takenLine("x@example.com", null)).toBe("x@example.com already belongs to someone. One address belongs to one person.");
  });
});

describe("what a person said, by the thread it is on", () => {
  it("is an answer to one of his asks, or words on a thread", () => {
    expect([saidOn("answer"), saidOn("note"), saidOn("comment"), saidOn("public-note")]).toEqual(["answered ", "on ", "on ", "on "]);
  });
});

describe("how to reach a person", () => {
  it("lists nine kinds in a fixed order, and only a site may be shared by two people", () => {
    expect(CONTACT_KINDS.map((known) => known.kind)).toEqual(["phone", "linkedin", "x", "bluesky", "github", "discord", "youtube", "reddit", "site"]);
    expect(CONTACT_KINDS.map((known) => namesOnePerson(known.kind))).toEqual([true, true, true, true, true, true, true, true, false]);
    expect(isContactKind("bluesky")).toBe(true);
    for (const kind of ["hn", "email", "", null, 7, "Site"]) expect([kind, isContactKind(kind)]).toEqual([kind, false]);
  });

  it.each<[ContactKind, string, string]>([
    ["phone", "+1 (555) 010-0199", "+15550100199"],
    ["phone", "555.010.0199", "5550100199"],
    ["phone", "tel:+15550100199", "+15550100199"],
    ["linkedin", "https://www.linkedin.com/in/Meera-K/", "meera-k"],
    ["linkedin", "in.linkedin.com/in/meera-k?originalSubdomain=in", "meera-k"],
    ["linkedin", "meera-k", "meera-k"],
    ["x", "https://twitter.com/MeeraK_", "meerak_"],
    ["x", "x.com/meerak_/status/1", "meerak_"],
    ["x", "@MeeraK_", "meerak_"],
    ["bluesky", "https://bsky.app/profile/Meera.Example.Social/post/3abc", "meera.example.social"],
    ["bluesky", "@meera.example.social", "meera.example.social"],
    ["github", "https://github.com/Meera-K", "meera-k"],
    ["github", "meera-k", "meera-k"],
    ["discord", "Meera.k_", "meera.k_"],
    ["youtube", "https://www.youtube.com/@MeeraBuilds/videos", "meerabuilds"],
    ["youtube", "@MeeraBuilds", "meerabuilds"],
    ["reddit", "https://old.reddit.com/user/Meera_K/", "meera_k"],
    ["reddit", "u/Meera_K", "meera_k"],
    ["reddit", "/u/meera_k", "meera_k"],
    ["site", "https://Meera.Example/blog?ref=x#top", "https://meera.example/blog"],
    ["site", "meera.example", "https://meera.example/"],
  ])("keeps a %s given as %s as %s", (kind, given, kept) => {
    expect(normalize(kind, given)).toBe(kept);
  });

  it.each<[ContactKind, unknown]>([
    ["phone", "12345"],
    ["phone", "+1 555 010 0199 ext 2"],
    ["phone", "1234567890123456"],
    ["phone", "++15550100199"],
    ["linkedin", "https://github.com/in/meera"],
    ["linkedin", "https://www.linkedin.com/company/acme"],
    ["x", "@this_handle_is_too_long"],
    ["x", "https://bsky.app/profile/meera.example.social"],
    ["bluesky", "did:plc:abc123"],
    ["bluesky", "meera"],
    ["github", "-meera"],
    ["github", "meera--k"],
    ["discord", "m"],
    ["youtube", "https://www.youtube.com/channel/UC123"],
    ["reddit", "ab"],
    ["site", "http://meera.example"],
    ["site", "https://user:pass@meera.example"],
    ["site", "javascript:alert(1)"],
    ["site", `https://meera.example/${"a".repeat(2048)}`],
    ["x", "meera k"],
    ["x", ""],
    ["x", null],
    ["x", 7],
  ])("refuses a %s given as %s", (kind, given) => {
    expect(normalize(kind, given)).toBeNull();
  });

  it("draws each kept handle as its link and its words; Discord has no link", () => {
    const drawn = (kind: ContactKind, value: string): [string | null, string] => [contactLink(kind, value), contactWords(kind, value)];
    expect(drawn("phone", "+15550100199")).toEqual(["tel:+15550100199", "+15550100199"]);
    expect(drawn("linkedin", "meera-k")).toEqual(["https://www.linkedin.com/in/meera-k", "meera-k"]);
    expect(drawn("x", "meerak_")).toEqual(["https://x.com/meerak_", "@meerak_"]);
    expect(drawn("bluesky", "meera.example.social")).toEqual(["https://bsky.app/profile/meera.example.social", "@meera.example.social"]);
    expect(drawn("github", "meera-k")).toEqual(["https://github.com/meera-k", "meera-k"]);
    expect(drawn("discord", "meera.k_")).toEqual([null, "meera.k_"]);
    expect(drawn("youtube", "meerabuilds")).toEqual(["https://www.youtube.com/@meerabuilds", "@meerabuilds"]);
    expect(drawn("reddit", "meera_k")).toEqual(["https://www.reddit.com/user/meera_k", "u/meera_k"]);
    expect(drawn("site", "https://meera.example/")).toEqual(["https://meera.example/", "meera.example"]);
    expect(contactLabel("bluesky")).toBe("Bluesky");
  });

  it("reads back every handle it draws in a box, so a change starts from what the page shows", () => {
    const kept: [ContactKind, string][] = [["x", "meerak_"], ["bluesky", "meera.example.social"], ["youtube", "meerabuilds"], ["reddit", "meera_k"], ["github", "meera-k"], ["linkedin", "meera-k"], ["discord", "meera.k_"], ["phone", "+15550100199"]];
    for (const [kind, value] of kept) expect([kind, normalize(kind, contactWords(kind, value))]).toEqual([kind, value]);
  });

  it("lists handles in the kinds' order, and says why one wasn't kept", () => {
    expect(inKindOrder([{ kind: "site" }, { kind: "bluesky" }, { kind: "linkedin" }]).map((one) => one.kind)).toEqual(["linkedin", "bluesky", "site"]);
    expect(shapeLine("github")).toBe("That isn’t a handle on GitHub. Give github.com/… or their login.");
    expect(shapeLine("x")).toBe("That isn’t a handle on X. Give x.com/… or @handle.");
    expect(shapeLine("phone")).toBe("That isn’t a phone number. Give their number, with its country code if you know it.");
    expect(shapeLine("site")).toBe("That isn’t a site’s address. Give it as the browser shows it.");
    expect(handleTakenLine({ number: 31, name: "Meera K.", email: null })).toBe("That handle is Meera K.'s (#31). One handle belongs to one person.");
    expect(NO_CONTACTS).toBe("No handles yet. Claude adds them as it meets people, and you can add one.");
  });
});
