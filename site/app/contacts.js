// @ts-check
// How to reach a person: the kinds of handle a person's page keeps (migrations/0030_contacts.sql), in the order the
// page lists them, what each takes (a profile link or the bare handle; a phone number as typed), how each is stored
// (the handle alone, lowercased, so one handle is one value and belongs to one person; a number as its digits), and
// how each is drawn (its link and its words).
// The Worker reads it to check a handle before the store keeps it (src/people.ts, src/distribution.ts), the threads
// page to draw a person's "How to reach them" (site/app/threads.js), and the command line for its usage. Plain data
// and pure functions with no page and no side effect, because the Worker imports this file too.

/** @typedef {'phone' | 'linkedin' | 'x' | 'bluesky' | 'github' | 'discord' | 'youtube' | 'reddit' | 'site'} ContactKind */
/** @typedef {{ kind: ContactKind, label: string, hint: string }} Kind */

/** The kinds, in the order a person's page lists them. A kind is part of a stored row. */
/** @type {readonly Kind[]} */
export const CONTACT_KINDS = Object.freeze([
  { kind: 'phone', label: 'Phone', hint: 'their number, with its country code if you know it' },
  { kind: 'linkedin', label: 'LinkedIn', hint: 'linkedin.com/in/… or their profile name' },
  { kind: 'x', label: 'X', hint: 'x.com/… or @handle' },
  { kind: 'bluesky', label: 'Bluesky', hint: 'bsky.app/profile/… or @handle' },
  { kind: 'github', label: 'GitHub', hint: 'github.com/… or their login' },
  { kind: 'discord', label: 'Discord', hint: 'their username' },
  { kind: 'youtube', label: 'YouTube', hint: 'youtube.com/@… or @handle' },
  { kind: 'reddit', label: 'Reddit', hint: 'reddit.com/user/… or u/name' },
  { kind: 'site', label: 'Site', hint: 'their site’s address' },
]);

/** The longest anything given for a handle may be, a site's address included. */
export const MAX_CONTACT = 2048;

/**
 * @param {unknown} kind
 * @returns {kind is ContactKind}
 */
export function isContactKind(kind) {
  return CONTACT_KINDS.some((known) => known.kind === kind);
}

/**
 * Whether a kind names one person, so a handle of it finds them: every kind but a site, which two people may share.
 * @param {ContactKind} kind
 */
export function namesOnePerson(kind) {
  return kind !== 'site';
}

/** Each network's handle, as stored: lowercased, without the `@` or `u/` a person types before it. */
const HANDLE = {
  linkedin: /^[\p{L}\p{N}_-]{2,100}$/u,
  x: /^[a-z0-9_]{1,15}$/,
  // A domain name: labels of letters, digits and inner hyphens, at least two, the last starting with a letter.
  bluesky: /^(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z](?:[a-z0-9-]{0,61}[a-z0-9])?$/,
  github: /^[a-z0-9](?:-?[a-z0-9]){0,38}$/,
  discord: /^[a-z0-9_.]{2,32}$/,
  youtube: /^[a-z0-9._-]{3,30}$/,
  reddit: /^[a-z0-9_-]{3,20}$/,
};

/**
 * Where each network keeps a profile: its hosts, and the handle in a profile address's path. Discord has no profile
 * address by username, so it takes only the handle.
 * @type {{ [K in Exclude<ContactKind, 'site' | 'discord' | 'phone'>]: { hosts: RegExp, path: RegExp } }}
 */
const PROFILE = {
  linkedin: { hosts: /^(?:[a-z]{2,3}\.|www\.)?linkedin\.com$/, path: /^\/in\/([^/]+)\/?/ },
  x: { hosts: /^(?:www\.|mobile\.)?(?:x|twitter)\.com$/, path: /^\/([^/]+)\/?/ },
  bluesky: { hosts: /^bsky\.app$/, path: /^\/profile\/([^/]+)\/?/ },
  github: { hosts: /^(?:www\.)?github\.com$/, path: /^\/([^/]+)\/?/ },
  youtube: { hosts: /^(?:www\.|m\.)?youtube\.com$/, path: /^\/@([^/]+)\/?/ },
  reddit: { hosts: /^(?:www\.|old\.|new\.)?reddit\.com$/, path: /^\/(?:user|u)\/([^/]+)\/?/ },
};

/**
 * An address as given, with or without its scheme; null when it isn't one.
 * @param {string} given
 */
function asAddress(given) {
  if (!/^(?:https?:\/\/)?[a-z0-9.-]+\.[a-z]{2,}\//i.test(given)) return null;
  try {
    return new URL(/^https?:\/\//i.test(given) ? given : 'https://' + given);
  } catch {
    return null;
  }
}

/**
 * A handle as typed or found in a profile address, before its shape is checked.
 * @param {Exclude<ContactKind, 'site' | 'phone'>} kind
 * @param {string} given
 */
function handleIn(kind, given) {
  if (kind !== 'discord') {
    const address = asAddress(given);
    if (address !== null) {
      const profile = PROFILE[kind];
      if (!profile.hosts.test(address.hostname)) return null;
      const found = profile.path.exec(address.pathname);
      if (found === null) return null;
      try {
        return decodeURIComponent(found[1] ?? '');
      } catch {
        return null;
      }
    }
  }
  if (kind === 'reddit') return given.replace(/^\/?u\//i, '');
  return kind === 'linkedin' ? given : given.replace(/^@/, '');
}

/**
 * A site's address as kept: `https:` only (an address typed without its scheme is taken as one), no sign-in in it, its
 * host lowercased, without its query or fragment.
 * @param {string} given
 */
function siteOf(given) {
  let address;
  try {
    address = new URL(/^[a-z][a-z0-9+.-]*:/i.test(given) ? given : 'https://' + given);
  } catch {
    return null;
  }
  if (address.protocol !== 'https:' || address.username !== '' || address.password !== '' || !address.hostname.includes('.')) return null;
  const kept = `${address.origin}${address.pathname}`;
  return kept.length > MAX_CONTACT ? null : kept;
}

/**
 * A phone number as kept: its digits, after a `+` when one was typed, without the spaces, dots, dashes and brackets
 * people write numbers with; 6 to 15 digits, the longest a number may be. A number typed without its country code is
 * kept as typed, because which country it is in isn't known here.
 * @param {string} given
 */
function phoneOf(given) {
  const bare = given.replace(/^tel:/i, '').replace(/[\s().-]/g, '');
  return /^\+?[0-9]{6,15}$/.test(bare) ? bare : null;
}

/**
 * A handle as the store keeps it, from a profile link or the handle itself as a person types it; null when it is
 * neither, which the Worker refuses as 400 `contact`.
 * @param {ContactKind} kind
 * @param {unknown} given
 * @returns {string | null}
 */
export function normalize(kind, given) {
  if (typeof given !== 'string') return null;
  const trimmed = given.trim();
  if (kind === 'phone') return trimmed.length > MAX_CONTACT ? null : phoneOf(trimmed);
  if (trimmed === '' || trimmed.length > MAX_CONTACT || /[\s\u0000-\u001f\u007f]/.test(trimmed)) return null;
  if (kind === 'site') return siteOf(trimmed);
  const handle = handleIn(kind, trimmed)?.toLowerCase() ?? null;
  return handle !== null && HANDLE[kind].test(handle) ? handle : null;
}

/**
 * Each network's profile address, before the handle: the one form the page links, whatever form was given.
 * @type {{ [K in Exclude<ContactKind, 'site' | 'discord' | 'phone'>]: string }}
 */
export const PROFILE_LINKS = {
  linkedin: 'https://www.linkedin.com/in/',
  x: 'https://x.com/',
  bluesky: 'https://bsky.app/profile/',
  github: 'https://github.com/',
  youtube: 'https://www.youtube.com/@',
  reddit: 'https://www.reddit.com/user/',
};

/**
 * Where a kept handle lives on its network, and a number's `tel:` link, which calls it; null for Discord, which has no
 * profile address by username.
 * @param {ContactKind} kind
 * @param {string} value
 */
export function contactLink(kind, value) {
  if (kind === 'site') return value;
  if (kind === 'phone') return 'tel:' + value;
  if (kind === 'discord') return null;
  return PROFILE_LINKS[kind] + encodeURIComponent(value);
}

/**
 * A kind's name, as a person's page labels it.
 * @param {ContactKind} kind
 */
export function contactLabel(kind) {
  return CONTACT_KINDS.find((known) => known.kind === kind)?.label ?? kind;
}

/**
 * A kept handle as a person's page writes it: `@meera.example.social`, `u/meera`, a site without its scheme.
 * @param {ContactKind} kind
 * @param {string} value
 */
export function contactWords(kind, value) {
  switch (kind) {
    case 'x':
    case 'bluesky':
    case 'youtube':
      return `@${value}`;
    case 'reddit':
      return `u/${value}`;
    case 'site':
      return value.replace(/^https:\/\//, '').replace(/\/$/, '');
    default:
      return value;
  }
}

/**
 * The order a person's handles are listed in: the kinds' order.
 * @template {{ kind: string }} T
 * @param {readonly T[]} contacts
 * @returns {T[]}
 */
export function inKindOrder(contacts) {
  const place = (/** @type {string} */ kind) => CONTACT_KINDS.findIndex((known) => known.kind === kind);
  return [...contacts].sort((a, b) => place(a.kind) - place(b.kind));
}

/** A person's page with no handle yet. */
export const NO_CONTACTS = 'No handles yet. Claude adds them as it meets people, and you can add one.';

/** Beside a handle the sync kept, as the byline marks the sync's words. */
export const VIA_CLAUDE = 'via Claude';

/**
 * The line a handle that isn't one of the kind's shapes gets.
 * @param {ContactKind} kind
 */
export function shapeLine(kind) {
  const known = CONTACT_KINDS.find((entry) => entry.kind === kind);
  if (known === undefined) return 'That isn’t a handle.';
  if (kind === 'phone') return 'That isn’t a phone number. Give their number, with its country code if you know it.';
  return kind === 'site' ? 'That isn’t a site’s address. Give it as the browser shows it.' : `That isn’t a handle on ${known.label}. Give ${known.hint}.`;
}
