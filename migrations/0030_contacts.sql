-- How to reach a person (src/store.ts, `setContact` and `personOf`; the kinds and their shapes in site/app/contacts.js):
-- one handle per person and kind (their LinkedIn, X, Bluesky, GitHub, Discord, YouTube, Reddit or site), as the
-- network spells it, lowercased, so one handle is one value. One handle belongs to one person, as one address does,
-- which is what lets a handle on a distribution act find its person; a site doesn't, because two people at one company
-- may share it, so it is kept and linked but never a key. `added_by` says who kept it: the owner, from his page, who
-- sets, replaces and clears any, or the sync, which only ever fills one a person has none of. The kinds are a list in
-- code, not a CHECK, so a new network needs no table rebuild.
-- Applied by the deploy before the code that writes it; until then the old code reads none of it.

CREATE TABLE contacts (
  person_id TEXT NOT NULL REFERENCES people (id),
  kind TEXT NOT NULL,
  value TEXT NOT NULL,
  added_at TEXT NOT NULL,
  added_by TEXT NOT NULL CHECK (added_by IN ('owner', 'sync')),
  PRIMARY KEY (person_id, kind)
);

-- One handle belongs to one person. A site doesn't: two people at one company may share it.
CREATE UNIQUE INDEX contacts_handle ON contacts (kind, value) WHERE kind <> 'site';
