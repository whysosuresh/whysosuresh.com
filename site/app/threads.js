// @ts-check
// hey.whysosuresh.com: Suresh's threads, one page for all of them (site/threads/index.html, which the Worker hands
// over on the threads' host at every room's address and every thread's). Its root, /, is the door everyone signed in
// enters by, and the menu down the left is drawn for rooms, side by side at the top level (site/app/rail.js lays it
// out): its head is the site, which leads to the home page's host (site/hosts.js), with New beside it, then Find, then
// Today (/), Threads (/threads/), Distribution (/distribution) and Events (/events), then Meetings (/meetings), Asks (/asks), People
// (/people) and Journal (/journal), then the five spaces and his pinned collections as sections that fold, and at its
// foot his name, which opens the account menu (Your photo, Keyboard shortcuts). On a phone the bar holds Today,
// Threads, Find, New and More, with every other room under More in the menu's order. His journal is his alone: the list of days week by week (/journal), a day or a week's chapter
// (/journal/2026-11-06, /journal/2026-W44) drawn from the page text the sync writes, read by site/app/journal.js,
// with Edit for the whole text, saved on the version it was opened at (a save the sync overtook keeps his words in
// the box and says so); the storylines' trail (/journal/storylines) and one storyline (/journal/storylines/the-demo);
// and on Today the latest day's card, its countdowns from today in his own zone, and its question with a box to
// answer it, kept with Undo. The views, each at its own address: Today
// (/: the next meeting as a card, then threads waiting on him, one line for the events that need him, new ones, and
// open threads that sat a week untouched, an event never among them), the Events room (/events: what is coming, by day,
// each event once with his next step beside it, a clash said as who takes which, and the past apart, see
// site/app/events.js), the Threads room (/threads/, or /threads/?only=act&space=company: two tabs, Pending
// and Done, by where a thread stands (site/app/standing.js), Pending with a line of counts that shows one open status
// at a time and a tag on every row, and the five spaces), and a thread
// (/threads/42-who-owns-what): its living
// summary on top, then its main section, then its comments and its history in the order they happened. The main
// section is the thread's text, a page or a link: a page is a Claude artifact's own HTML, shown in a sealed frame
// at its own address (the Worker's src/page.ts sets the seal) with a bar for its versions, Open in Claude and full
// screen; a link is a card that opens an artifact on claude.ai. Everything comes from the threads' private calls
// (threads-store.js); the page holds no data of its own.
//
// It carries the inbox's ways of working: one key or tap sorts a thread (keys.js), no move asks "are you sure"
// (each shows a toast with Undo, which sends the move that reverses it), a move shows at once and is saved behind
// it, and one the server refuses is put back with a line that says so. Reply drafts an email in the thread and
// opens it in Gmail as the address he signed in with, for him to send. On top of that: comments (M), editing the
// title, summary and main text with a preview (W; a visitor's own words are never editable), new threads (N), and
// ⌘K, a search over numbers, titles, summaries and text. On a list the next thread is selected after a move that
// changes where it stands, whether or not it stays listed; on a thread the page stays, so its history shows the move.
//
// A thread can be shared. The owner's Share (S) invites a person by address and name, lists who is in the thread
// and takes an invitation back; his Gmail opens a draft with the thread's `?invite` link for him to send (share.js
// holds the sheet's words and the draft). He can write a comment for himself alone ("Only me", drawn dashed), and
// Today gains "Waiting on you": shared threads where an invited person had the last word. A person he invited
// gets the same page, knowing its caller (`me`): their threads (their home), each thread with its summary, its
// main section, its comments and its history as the Worker shapes them for them, and a comment box; no moves,
// edits, spaces, Reply or Share, and only their own keys. Removed from every thread, they are told "Nothing is
// shared with you now" rather than sent round the sign-in again.
//
// One of his own threads can be public (Share's switch). Anyone who isn't in it (signed out, signed in to other
// threads, or removed from every one) then reads it at its link in the public view, `/threads/<key>`, the key the
// Worker gave it the first time he made it public; its number opens it for strangers only while it was public before
// links had keys. A link's key is resolved to its thread's number once, before the page opens anything
// (`resolveShared`): from the threads already loaded when it is one of his, else by the public read, which the public
// view then draws from. Whoever is in the thread gets the thread itself; anyone else the public view, its calls going
// to the address it was read by; and a key that opens nothing is "Nothing here" for everyone, him included. Every link
// he copies of a public thread (the address bar, the Link row, Copy link) is the key's
// (`linkOf`); everything that navigates, and an invitation, keeps the number. The public view: the thread as the public call
// answers it (`showPublic`, outside Access), the comments written as Public, and "Send Suresh a note on this", a form
// with the site's bot check (../talk-send.js) whose note shows at once. When its page asks questions, a visitor
// answers them too, with no sign-in: they type their name once (in a line above the page, or in the page's bar in full
// screen), and their browser keeps a random key with it (`localStorage`, or for the visit when storage is off), which
// the public call reads to say which answers are theirs; under each question the page shows their answer, and other
// people's once they gave their own. A link to a thread whose main section is a page opens the page full screen, for
// anyone who arrives by it, him included, under a bar with whose site it is, its title and Thread, the conversation
// one click away; a thread opened inside the app opens in the thread view, a reload included, because every entry the
// app makes says so in the history's state, which a copied address never carries (site/app/page-view.js). Thread
// and Esc are a step of their own, so the browser's Back returns to the page, and Full screen goes back to it, so the
// history never grows; neither reloads the page, so what a visitor typed in it stays. An old `?full` link still
// opens full screen. On his side a visitor's note is a comment with Drop and Reply by email, a
// visitor's answer sits under its question and has a line in the history with Drop, and Drop's Undo shows it again;
// a visitor's word makes the thread wait on him, and a globe marks a public thread in every list. A comment on a
// public thread is written for anyone by default (Public), or for the people here, or for him alone. A visitor's words
// are drawn as typed, never as Markdown, wherever they show.
//
// A page that asks questions takes their answers in place, and any page takes comments on its words. The page's frame
// carries the bridge (frame/bridge.js), which speaks to this page by message alone (page-talk.js holds this side's
// checks): it draws an answer box under each of the page's questions, offers Comment beside selected words, and
// underlines the words each discussion is on (on a public thread, the answer boxes alone). Every write is this page's,
// as whoever is signed in or the visitor who named themselves: an answer the page asks for is taken only while the
// frame holds the focus (the reader clicked or typed in it), at most ten a minute,
// for a question the page named; words and replies are typed here, never in the frame. A discussion on the page's
// words sits beside them on a wide screen, in a column under the details; below 1000 px and in full screen its words
// open it in a sheet, and the page's discussions are listed under it. Every comment can have replies, except a
// visitor's note, a comment for anyone, an answer or a reply; the history keeps one line for each answer and
// discussion, with Show, and a discussion whose words this version no longer has stays in the history whole.
//
// Everyone he deals with is a person (people.js holds their words and addresses): People lists everyone at /people,
// whoever was last in touch first, those only ever in threads he dropped folded away; a person's page
// (/people/7-meera) shows the meetings they are in, every thread they are in and how, what they said, newest first,
// his own notes on them (only he reads them; Markdown, saved on ⌘↵ or on leaving the box), their name to change (W)
// and, while they have none, their address to add once. Every name on a thread opens that person for him (who a
// thread is from, a comment's author, a thread's people), and ⌘K finds people too. Invited people get none of this:
// at a people address they get their own home, as the Worker refuses them every people call.
//
// The threads worth keeping sit in his collections (collections.js holds their words): named sets in his own order, at
// /collections, a room with a search, its pinned ones first, then the rest by their last change, 25 at a time; and
// each at /collections/3-every-screen, with an add box, its threads 50 at a time in his order, moved by drag, ⌥↑ and
// ⌥↓ (⇧ to the top or the bottom) or ⋯ (the top, the bottom, a place, out), a search and an Open / Done filter past 20,
// and a side panel with its pin, its rule (a title prefix new threads join by) and Delete. L on a thread opens a picker
// of its collections and the most recently changed, which searches every collection as he types, keeps the thread in
// one or takes it out, and makes one from a new name. The rail lists Collections with its pinned ones under it, the
// thread's panel names the collections it is in, and ⌘K finds them. A thread opened from a collection walks it with J
// and K under a bar that says where it is, because the history entry names the collection (site/app/page-view.js),
// which a reload keeps and a copied address never carries. Collections are his alone: an invited person never sees one.
// A collection lists its open threads, numbered among themselves, with the done and dropped ones folded under them.
//
// The list is read when the page opens, and again when he comes back to the tab or opens a room (`freshen`), so a tab
// left open never shows this morning's threads; it waits while he is typing or has a sheet or a picker open.
//
// Any thread can be one meeting (meetings.js holds their words): a day, its time not set, or a moment shown in the
// reader's own zone, with a length, a where and the people in the room besides him. A meeting's thread opens with
// it as a strip above the summary, and his B (or the strip's button) opens its editor: the day and a time typed in
// his own zone, the length and the where, and the people, picked from everyone he deals with or added by name as
// someone new; clearing it takes its people off, with Undo. A row carries a meeting's date as a chip, solid while it
// is near. The Meetings room lists them, coming soonest first, then past. Being in one grants nothing: an invited
// person reads the meeting of a thread they are in, read only, with their own place marked, and gets Your meetings,
// the ones they are in, and their next one as a card at /, Today.
//
// An ask is one of his own threads whose page asks a few questions, handed to many people by one link, /ask/<slug>
// (asks.js holds their words). Asks lists them for him: drafts first, which only he opens, then every link with Copy
// link and Close (Open again once closed), how many answered and when. An ask's own thread carries a strip with its
// state and link, and Answered by above its page: each person a link to their own thread, new answers first, eight
// until Show all, which lists everyone in a box of its own with a filter by name, and Mark read for the new ones. Each
// person who answers is a thread of their own, a note from the site whose byline says they answered the ask, showing the
// ask's page with their answers under its questions and no box for him to type in (the bridge's `read` hello); new
// answers wait on him, and Today folds several new answers to one ask into one row that opens the ask. The ask's
// address draws its page for anyone, signed in or not, with no call to who is calling: full screen, under a bar with
// a name and an email, both optional, until the first answer, its boxes saying only Suresh reads them (the bridge's
// `private` hello); a closed ask shows its questions with no boxes and a way to send a note instead, and a draft or an
// address no ask has shows "Nothing here".
//
// Signed out at a thread's address, the page shows what a missing address shows ("Nothing here"), so the address
// alone never says a thread exists; a device that has signed in before also gets a small "Sign in". The link in an
// invitation carries `?invite`: signed out, it goes straight to the sign-in and back; signed in, the page drops it
// from the address, so a copied link is the clean one. `?invite` on any number does the same, so it says nothing
// about a thread. At /, /meetings and a people address (which says nothing about whether a person exists) it says
// "Suresh's private space" with a Sign in button, and at /threads/ itself "Threads" with one. An invited person's home is
// Today too: the rail lists their threads under "Shared with you, by Suresh". Either sign-in goes through the
// threads' sign-in call and comes back to the same address. When the sign-in ends mid-use, a line says so and nothing typed
// is lost. Every element is built with DOM calls and every text is set as text, so nothing anyone wrote becomes
// markup; Markdown is parsed into blocks first (markdown.js). The CSP allows no inline script or style attribute.
//
// Each public thread's link shows its own preview card in a chat (site/app/card.js, src/cards.ts), and his page is
// what draws it, in the background, with nothing shown: on every visit it asks which public threads' cards are
// missing or show something else now (a title the sync rewrote, his old photo, an older layout), by each card's stamp,
// and draws and uploads those one at a time (`refreshCards`); it asks again when he makes a thread public, saves a
// public thread's title, or changes his photo. A card that fails is drawn on a later visit; until a thread has its
// own, its preview shows the site's card.

import { homeOrigin, shownAddress } from '../hosts.js';
import { SPACES } from '../spaces.js';
import { MEMBER_COMMANDS, MEMBER_SHEET, SHEET, commandFor } from './keys.js';
import { STATUS_NAMES, TAB_NAMES, TABS, breakdown, countWords, listPath, ordered, routeTab, shows, tabOf, tagOf } from './standing.js';
import { parse, summaryLines } from './markdown.js';
import {
  addDays as addReminderDays,
  afterDone,
  byDue,
  dayWords as reminderDay,
  doneWords,
  dueWords,
  everyWords,
  isDue,
  laterDays,
  laterNote,
  laterWords,
  morningPush,
  PUSH_WORDS,
  previewWords,
  reminderEventWords,
  seriesWords,
  stripLine,
  todayIn,
  ZONE as HIS_ZONE,
} from './reminders.js';
import { cardLines, chipWords, dayWords, isDay, leadWords, lengthWords, momentWords, partsOf, peopleChanges, split, stateOf, todayKey, whenLine, whenOf, withLine } from './meetings.js';
import {
  JOURNAL_PATH,
  STORYLINES_PATH,
  addDays as addJournalDays,
  countdownOn,
  countdownTarget,
  daysBetween,
  entryPath,
  kindOf,
  parse as parsePage,
  storylinePath,
  storylineSlug,
  weekDays,
  weekOf,
} from './journal.js';
import { CARD_NAME, cardStamp } from './card.js';
import { cardBlob } from './card-paint.js';
import { PHOTO_SHEET, VIA, photoProblem, photoSaved, startedLine, viaClaude, writerName } from './byline.js';
import { ASKS_PATH, ASK_PATH, CLOSED_LINE, DRAFTS_HINT, agoWords, FIRST_ANSWERERS, answeredHead, answererName, answerersShown, askEventWords, askLink, askShown, countLine, foldWaiting, foldedTitle, foldedWho, markReadLabel, markedWords, nobodyLine, savedLine, stateWords, summaryNoteFor, talkLinkFor, topicLine, visitorHint } from './asks.js';
import { DRAFT, KEY, discussionFor, helloFor, placesOf, presentingFor, readPageMessage, stack, takesAnswers } from './page-talk.js';
import { pageFull, readPageState, threadLabel } from './page-view.js';
import {
  COLLECTIONS_PAGE,
  COLLECTIONS_PATH,
  COLLECTION_PATH,
  KEPT_PAGE,
  KEPT_SEARCH_FROM,
  MAX_DESCRIPTION,
  MAX_NAME,
  collectionLine,
  collectionPath,
  deleteLine,
  keptToast,
  keptWords as keptHistory,
  makesNew,
  moreLabel,
  closedLine,
  movedTo,
  nameProblem,
  pickList,
  ruleLine,
  threadsLine,
  walkLine,
} from './collections.js';
import { PEOPLE_PATH, PERSON_PATH, addressLine, folded, handleTakenLine, howLine, initials, nameOf, personPath, roleLine, saidOn, takenLine } from './people.js';
import { CONTACT_KINDS, NO_CONTACTS, VIA_CLAUDE, contactLabel, contactLink, contactWords, inKindOrder, isContactKind, normalize, shapeLine } from './contacts.js';
import {
  DISTRIBUTION_PATH,
  DISTRIBUTION_ROUTE,
  GOAL_TEAMS,
  NOT_COUNTED,
  PHASE_ONE_FINISHERS,
  PHASE_ONE_WORDS,
  PHASE_TWO,
  PRODUCTS,
  PRODUCT_NAMES,
  asOfLine,
  buyerConversations,
  dayIn,
  deltaLine,
  distributionPath,
  finishesLine,
  goalTime,
  kindWords,
  newestReading,
  nextMoves,
  noteLine,
  outsideTeam,
  paceLine,
  peerRepliesThisWeek,
  peopleMet,
  phaseOneFinishes,
  platformName,
  platformRows,
  shortDay,
  sinceFor,
  splitWork,
  stateWords as platformStateWords,
  teamLine,
  todayLine,
  waitingActs,
  waitingOn,
} from './distribution.js';
import * as EV from './events.js';
import { FOLDED_KEY, MEETINGS_PATH, MORE_ROOMS, PEOPLE_ROOM, RAIL_WORDS, THREADS_PATH, TODAY_PATH, memberRail, ownerRail, phoneNote, readFolded, toggled } from './rail.js';
import { addressOf, collectionInvitation, collectionPublicLines, collectionSeatsLine, collectionSeesLines, feedLines, invitation, invitationProblem, isAddress, levelOf, linkShown, listed, noteReply, publicLines, seatsLine, seesLines } from './share.js';
import { prepare as prepareBotCheck, sendTo } from '../talk-send.js';
import {
  Failed,
  Missing,
  NotShared,
  SignedOut,
  askAction,
  askPageAddress,
  attendee,
  distribution,
  changeCollection,
  changeKept,
  collectionPeople,
  shareCollection,
  comment,
  edit,
  listCollections,
  makeCollection,
  showCollection,
  editPerson,
  setContact,
  invite,
  answerJournal,
  journalPhoto,
  journalStorylines,
  judge,
  listAll,
  listJournal,
  listAsks,
  listMine,
  listPeople,
  markAskRead,
  me,
  meet,
  pushKey,
  pushOff,
  pushOn,
  pushTest,
  remind,
  answerEvent,
  eventsRoom,
  setEvent as saveEvent,
  move,
  pageAddress,
  people,
  photoAddress,
  listCards,
  setCard,
  readJournal,
  removePhoto,
  setPhoto,
  saveJournal,
  publicPageAddress,
  publicThreadAddress,
  search,
  show,
  showAsk,
  showPerson,
  showPublic,
  showPublicCollection,
  showPublicKept,
  publicKeptPageAddress,
  signInAddress,
  start,
  uninvite,
  readNow,
  saveNow,
} from './threads-store.js';

/**
 * @typedef {import('./threads-store.js').Thread} Thread
 * @typedef {import('./threads-store.js').Shown} Shown
 * @typedef {import('./threads-store.js').Page} Page
 * @typedef {import('./threads-store.js').Event} ThreadEvent
 * @typedef {import('./threads-store.js').Comment} ThreadComment
 * @typedef {import('./page-view.js').PageState} PageState
 * @typedef {import('./standing.js').Tab} Tab
 * @typedef {import('./standing.js').Open} Open
 * @typedef {import('./threads-store.js').Status} Status
 * @typedef {import('./threads-store.js').Action} Action
 * @typedef {import('./threads-store.js').Field} Field
 * @typedef {import('./threads-store.js').Person} Person
 * @typedef {import('./threads-store.js').Audience} Audience
 * @typedef {import('./threads-store.js').PublicShown} PublicShown
 * @typedef {import('./threads-store.js').Judgement} Judgement
 * @typedef {import('./threads-store.js').Someone} Someone
 * @typedef {import('./threads-store.js').PersonShown} PersonShown
 * @typedef {import('./threads-store.js').PersonChange} PersonChange
 * @typedef {import('./threads-store.js').Ask} Ask
 * @typedef {import('./threads-store.js').AskShown} AskShown
 * @typedef {import('./threads-store.js').Answerer} Answerer
 * @typedef {import('./meetings.js').Meeting} Meeting
 * @typedef {import('./threads-store.js').JournalEntry} JournalEntry
 * @typedef {import('./threads-store.js').JournalRead} JournalRead
 * @typedef {import('./threads-store.js').JournalTrail} JournalTrail
 * @typedef {import('./threads-store.js').NowLine} NowLine
 * @typedef {import('./journal.js').Entry} JournalPage
 * @typedef {import('./journal.js').Inline} JournalInline
 * @typedef {import('./journal.js').Block} JournalBlock
 * @typedef {{ key: string, base: number, text: string, stale: boolean, busy: boolean, problem: string }} JournalEdit
 * @typedef {{ number: number, day: string, time: string, minutes: string, where: string, chosen: number[], named: string[], query: string, problem: string, busy: boolean }} MeetingDraft
 * @typedef {{ number: number, kind: 'once' | 'repeat', day: string, n: string, unit: 'days' | 'weeks', busy: boolean }} ReminderDraft
 * @typedef {'checking' | 'safari' | 'unsupported' | 'blocked' | 'off' | 'on'} PushState
 * @typedef {import('./page-talk.js').Places<ThreadComment>} Places
 * @typedef {{ quote: string, prefix: string, suffix: string, top: number }} WordsDraft
 * @typedef {{ ready: boolean, questions: Set<string>, anchors: Map<string, number | null>, questionTops: Map<string, number>, answered: number[], sent: string,
 *   hello: 'member' | 'visitor' | 'private' | 'read' | null }} Talk
 * @typedef {import('./markdown.js').Inline} Inline
 * @typedef {import('./keys.js').Command} Command
 * @typedef {{ view: 'today' } | { view: 'list', tab: Tab, only: Open | null, space: string | null } | { view: 'thread', number: number } | { view: 'people' }
 *   | { view: 'person', number: number } | { view: 'meetings' } | { view: 'asks' } | { view: 'ask', slug: string }
 *   | { view: 'journal' } | { view: 'entry', key: string } | { view: 'storylines' } | { view: 'storyline', slug: string }
 *   | { view: 'shared', shareKey: string } | { view: 'collections' } | { view: 'collection', number: number }
 *   | { view: 'public-collection', key: string, number: number | null } | { view: 'distribution', product: Product }
 *   | { view: 'events' }} Route
 * @typedef {{ number: number, kind: 'state' | 'who', self: boolean, chosen: number[], named: string[], up: boolean }} EventMenu
 *   An event's picker while open: which thread, which picker, for who goes who is ticked and who is new by name, and
 *   whether it opens above its button, which it does when it would run off the bottom and there is room above.
 * @typedef {import('./distribution.js').Product} Product
 * @typedef {import('./threads-store.js').DistributionRoom} DistributionRoom
 * @typedef {import('./threads-store.js').PublicCollection} PublicCollection
 * @typedef {import('./threads-store.js').Collection} Collection
 * @typedef {import('./threads-store.js').CollectionShown} CollectionShown
 * @typedef {import('./threads-store.js').KeptThread} KeptThread
 * @typedef {import('./threads-store.js').KeptIn} KeptIn
 * @typedef {{ words: string, pinned: Collection[], rows: Collection[], next: number | null, count: number, loaded: boolean, ticket: number }} Room
 * @typedef {{ number: number, kept: KeptIn[], found: Collection[] | null, words: string, sel: number, busy: boolean }} Keeping
 * @typedef {{ number: number | null, name: string, description: string, problem: string, busy: boolean }} CollectionDraft
 * @typedef {import('./threads-store.js').PublicAddress} PublicAddress
 * @typedef {{ to: string, subject: string, body: string }} Draft
 * @typedef {{ title: string, summary: string, body: string }} Editing
 * @typedef {{ title: string, space: string, status: 'received' | 'act' | 'discuss', body: string }} NewDraft
 * @typedef {null | 'find' | 'new' | 'keys' | 'drop' | 'space' | 'versions' | 'share' | 'discussion' | 'meeting' | 'reminder' | 'push' | 'more' | 'photo' | 'account' | 'keep' | 'kept-menu' | 'collection-edit' | 'collection-delete' | 'collection-share'} Overlay
 * @typedef {{ number: number, people: Person[], count: number, email: string, name: string, problem: string, invited: { name: string, email: string } | null, busy: boolean }} CollectionSharing
 * @typedef {{ number: number, people: Person[], count: number, email: string, name: string, problem: string,
 *   invited: { name: string, email: string } | null, busy: boolean }} Sharing
 * @typedef {{ label: string, sub: string, side: string, number: number | null, person: number | null, collection?: number | null, photo?: string | null, run: () => void }} FindItem
 * @typedef {{ text: string } | { email: string, holder: { number: number, name: string | null, email: string | null } }} AddressProblem
 * @typedef {{ text: string } | { holder: { number: number, name: string | null, email: string | null } }} ContactProblem
 * @typedef {{ kind: import('./contacts.js').ContactKind, value: string, fixed: boolean }} ContactDraft
 * @typedef {{ name: string, email: string, body: string, sent: boolean, busy: boolean, problem: string }} NoteForm
 * @typedef {{ name: string, key: string, kept: boolean, naming: boolean, missing: boolean }} Visitor
 *   Who answers a public page from this browser: the name they gave, their key, whether the browser keeps both,
 *   whether the name is being typed, and whether a save just asked for it.
 */

/** @type {readonly Status[]} */
const OPEN = ['received', 'act', 'discuss'];

/** How old the list may be before coming back to the tab, or opening a room, reads it again. */
const FRESH_MS = 20_000;

/** The reasons Drop offers, in the order their keys (1 to 4) pick them. */
const REASONS = [
  { label: 'Junk', reason: 'Junk' },
  { label: 'A test', reason: 'A test' },
  { label: 'Said twice', reason: 'Said twice' },
  { label: 'No reason', reason: '' },
];

/** Gmail's compose window; the link names the signed-in account so no other account sends. */
const GMAIL = 'https://mail.google.com/mail/';
/** Where filed issues and moved threads live; a link to one is built from this, so it names no other site. */
const GITHUB = 'https://github.com/';
/** A moved thread's origin, `github:<owner>/<repo>#<n>`. */
const GITHUB_REF = /^github:([\w.-]+\/[\w.-]+)#(\d+)$/;
/** A filed thread's issue address, as the server checks it. */
const ISSUE = /^https:\/\/github\.com\/[\w.-]+\/([\w.-]+)\/issues\/(\d+)$/;
/** The booking page an idea's reply offers. */
const BOOKING = 'https://cal.com/whysosuresh';
/** How much of a note a reply quotes. */
const QUOTE = 400;
/** How long a toast, and so its Undo, stays. */
const TOAST_MS = 6000;
/** An open thread untouched this long shows on Today. */
const WEEK_MS = 7 * 24 * 3600 * 1000;
/** How long ⌘K waits after a key before it searches. */
const SEARCH_WAIT_MS = 150;
/** Telugu script, so text in it gets the taller line its letters need. */
const TELUGU = /[ఀ-౿]/;
/** Marks this device as one that has signed in before, so a signed-out visit shows a small "Sign in". */
const SIGNED_IN_KEY = 'threads:signed-in';
/** Where this browser keeps a visitor's name and key, as JSON. */
const VISITOR_KEY = 'threads:visitor';
/** A visitor's key: 32 random bytes as hex, the Worker's own shape (src/note.ts). */
const VISITOR_KEY_SHAPE = /^[0-9a-f]{64}$/;
/** The longest name a visitor may give, as the Worker takes it. */
const MAX_VISITOR_NAME = 80;
/** The longest Now line, as the Worker takes it (src/wire.ts). */
const MAX_NOW = 140;
/** The sandbox a page's frame runs in, the same tokens its answer's CSP names (src/page.ts). */
const PAGE_SANDBOX = 'allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox';
/** The heights a page may ask its frame for; anything else is ignored. */
const PAGE_HEIGHT = { min: 160, max: 20000 };
/** The most answers one page's frame may ask to save in a minute. */
const ANSWERS_A_MINUTE = 10;
/** How far a card beside the page sits above its words, so its quote lines up with them. */
const CARD_LIFT = 10;
/** The gap between two cards beside the page. */
const CARD_GAP = 8;

/** What a new page's frame has said: nothing yet. @returns {Talk} */
function freshTalk() {
  return { ready: false, questions: new Set(), anchors: new Map(), questionTops: new Map(), answered: [], sent: '', hello: null };
}

/** Whether a comment can have replies: shown, not a reply, an answer or words' discussion's reply, not a visitor's or for anyone. @param {ThreadComment} said */
function repliable(said) {
  return !said.parent && !said.question && said.author !== 'visitor' && said.audience !== 'public' && said.state === 'shown';
}
/** The longest note a visitor may send, as the Worker counts it (trimmed, in UTF-16 code units). */
const MAX_NOTE = 4000;
/** A thread's own address, with its title after the number or not. */
const THREAD_PATH = /^\/threads\/([1-9]\d{0,8})(?:-[^/]*)?$/;
/**
 * A public thread's link: its key, 32 lowercase hex characters, the Worker's `SHARE_KEY_SHAPE` (src/store.ts), which
 * this page can't import. A number is at most nine digits, so the two never overlap.
 */
const SHARED_PATH = /^\/threads\/([0-9a-f]{32})$/;
/** A public collection's link, and one of its threads under it. */
const PUBLIC_COLLECTION_PATH = /^\/collections\/([0-9a-f]{32})(?:\/([1-9]\d{0,8}))?$/;
/** The door everyone signed in enters by: Today for him, their threads for a person he invited. */
const ME = TODAY_PATH;
/** The home page, on its own host: where the site's name leads from every bar. */
const HOME = `${homeOrigin(location.origin)}/`;
/** The Threads room, its first tab and every space. */
const THREADS = THREADS_PATH;
/** The Meetings room: his meetings, or an invited person's own. */
const MEETINGS = MEETINGS_PATH;
/** The People room. */
const PEOPLE = PEOPLE_ROOM;
/** The Asks room: his links that ask a few questions, each answer a thread of its own. */
const ASKS = ASKS_PATH;
/** A journal entry's address: a day or a week by its key's shape (an impossible day says "Nothing here" itself). */
const ENTRY_PATH = /^\/journal\/(\d{4}-\d{2}-\d{2}|\d{4}-W\d{2})$/;
/** One storyline's address, by its name's slug. */
const STORYLINE_PATH = /^\/journal\/storylines\/([a-z0-9]+(?:-[a-z0-9]+)*)$/;
/** How many days the storylines' trail shows, ending on the newest day any storyline moved. */
const TRAIL_DAYS = 14;
/** A storyline with no news for longer than this many days is drawn quiet. */
const QUIET_DAYS = 5;
/** The reader's own locale and zone, which every meeting is said in. */
const LOCALE = undefined;
const ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone;
/** The acts the room's log shows before "Show all". */
const LOG_SHOWN = 30;
/** The lengths the meeting editor offers, in minutes; empty is not said. */
const LENGTHS = [15, 30, 45, 60, 90, 120];
/** How many people the meeting editor's picker shows for what is typed. */
const PICKS = 6;

/**
 * @template {Element} T
 * @param {ParentNode} root
 * @param {string} selector
 * @param {new () => T} kind
 * @returns {T}
 */
function find(root, selector, kind) {
  const found = root.querySelector(selector);
  if (!(found instanceof kind)) throw new Error(`threads: missing ${selector}`);
  return found;
}

/**
 * @param {string} tag
 * @param {Record<string, string>} [attrs]
 * @param {(Node | string)[]} [children]
 * @returns {HTMLElement}
 */
function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  node.append(...children);
  return node;
}

/** @type {HTMLTemplateElement | null} */
let iconTemplate = null;

/**
 * One of the page's icons, copied from its template.
 * @param {string} name
 * @returns {Node}
 */
function icon(name) {
  const found = iconTemplate?.content.querySelector(`svg[data-name="${name}"]`);
  return found ? found.cloneNode(true) : document.createTextNode('');
}

/** @param {string} key */
function kbd(key) {
  return el('kbd', {}, [key]);
}

/** @param {string | null} slug */
function spaceLabel(slug) {
  return SPACES.find((space) => space.slug === slug)?.label ?? 'No space';
}

/** @param {string} value @returns {value is Tab} */
function isTab(value) {
  return /** @type {readonly string[]} */ (TABS).includes(value);
}

/** @param {string} value */
function isSpace(value) {
  return SPACES.some((space) => space.slug === value);
}

/** @param {Thread} thread */
function isOpen(thread) {
  return OPEN.includes(thread.status);
}

/** An ask's own thread's slug and state, or null for a thread that isn't one. @param {Thread} thread */
function askOf(thread) {
  return thread.ask && 'state' in thread.ask ? thread.ask : null;
}

/**
 * The ask a response thread answers (one person's answers to it), or null for any other thread.
 * @param {Thread} thread
 * @returns {{ number?: number, slug: string, title: string | null } | null}
 */
function answeredAsk(thread) {
  return thread.ask && !('state' in thread.ask) ? thread.ask : null;
}

/** @param {string} iso */
function ago(iso) {
  const minutes = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60000));
  if (minutes < 1) return 'now';
  if (minutes < 60) return `${minutes} min`;
  if (minutes < 1440) return `${Math.round(minutes / 60)} h`;
  return `${Math.round(minutes / 1440)} d`;
}

/** @param {string} iso */
function when(iso) {
  const date = new Date(iso);
  const time = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const day = new Date(date);
  day.setHours(0, 0, 0, 0);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((today.getTime() - day.getTime()) / 86400000);
  if (days === 0) return `Today, ${time}`;
  if (days === 1) return `Yesterday, ${time}`;
  const sameYear = date.getFullYear() === today.getFullYear();
  return date.toLocaleDateString([], sameYear ? { day: 'numeric', month: 'short' } : { day: 'numeric', month: 'short', year: 'numeric' });
}

/** A thread's title, or for a visitor's note (which has none) its first words. @param {Thread} thread */
function titleOf(thread) {
  if (thread.title) return thread.title;
  const first = thread.body.split('\n').find((line) => line.trim() !== '')?.trim() ?? '';
  return first.length > 80 ? `${first.slice(0, 80).trimEnd()}…` : first || `A note from ${thread.senderName ?? 'someone'}`;
}

/** The thread's address words: its title, lower case, letters and digits joined by dashes. @param {Thread} thread */
function slugOf(thread) {
  const slug = titleOf(thread)
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60)
    .replace(/-+$/, '');
  return slug === '' ? `${thread.number}` : `${thread.number}-${slug}`;
}

/** @param {Thread} thread */
function threadPath(thread) {
  return `/threads/${slugOf(thread)}`;
}

/**
 * The link to hand out for a thread: a public thread's key link when this reader holds its key (only he does), which
 * opens it for anyone; else its own address, which opens it for him and the people he invited.
 * @param {Thread} thread
 */
function linkOf(thread) {
  return thread.publicAt !== null && thread.shareKey ? `/threads/${thread.shareKey}` : threadPath(thread);
}

/** The line under a row's title: the summary's first line without its label, or the text's. @param {Thread} thread */
function firstLine(thread) {
  const summary = (thread.summary ?? '').split('\n').find((line) => line.trim() !== '');
  const line = summary ? summary.replace(/^\s*\*{0,2}[A-Za-z ]{1,20}:\*{0,2}\s*/, '') : (thread.body.split('\n').find((text) => text.trim() !== '') ?? '');
  return line.replace(/[*#`>|]+/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Who a thread is from, as a row says it. @param {Thread} thread */
function fromWords(thread) {
  if (thread.source === 'talk') return `${thread.senderName?.trim() || 'Someone'} · from the site`;
  if (thread.source === 'told') return `told to you by ${thread.senderName?.trim() || 'someone'}`;
  const moved = thread.ref === null ? null : GITHUB_REF.exec(thread.ref);
  return moved ? `yours · moved from ${moved[1]}#${moved[2]}` : 'yours';
}

/**
 * A GitHub issue as a link and its short name, or null when the address isn't one.
 * @param {string | null} address
 * @returns {{ href: string, name: string } | null}
 */
function issueOf(address) {
  const match = address === null ? null : ISSUE.exec(address);
  return match && address !== null ? { href: `${GITHUB}${address.slice(GITHUB.length)}`, name: `${match[1]}#${match[2]}` } : null;
}

/** @param {Thread} thread @returns {{ href: string, name: string } | null} */
function originOf(thread) {
  const match = thread.ref === null ? null : GITHUB_REF.exec(thread.ref);
  return match ? { href: `${GITHUB}${match[1]}/issues/${match[2]}`, name: `${match[1]}#${match[2]}` } : null;
}

/** @param {string} text */
function quoted(text) {
  const cut = text.length > QUOTE ? `${text.slice(0, QUOTE).trimEnd()}…` : text;
  return cut.split('\n').map((line) => `> ${line}`).join('\n');
}

/** @param {Thread} thread */
function canReply(thread) {
  if (!thread.senderEmail) return false;
  if (answeredAsk(thread)) return thread.status !== 'dropped';
  if (thread.kind === 'idea') return thread.status !== 'dropped';
  return thread.kind === 'feedback' && thread.status === 'done';
}

/**
 * The reply he starts from: an idea's offers a call, a feedback reply asks him to say what changed.
 * @param {Thread} thread
 * @returns {Draft}
 */
function draftReply(thread) {
  const first = (thread.senderName ?? '').trim().split(/\s+/)[0] || 'there';
  const asked = answeredAsk(thread);
  if (asked) {
    const title = asked.title ?? 'my questions';
    return { to: thread.senderEmail ?? '', subject: `Your answers to ${title}`, body: `Hi ${first},\n\nThanks for answering ${title}.\n\n\n\nSuresh` };
  }
  if (thread.kind === 'idea') {
    const about = thread.space === null || thread.space === 'other' ? '' : ` about ${spaceLabel(thread.space)}`;
    return {
      to: thread.senderEmail ?? '',
      subject: 'Your note',
      body: `Hi ${first},\n\nThanks for your note${about}:\n\n${quoted(thread.body)}\n\nI'd like to talk it through. Book a time that suits you: ${BOOKING}\n\nSuresh`,
    };
  }
  return {
    to: thread.senderEmail ?? '',
    subject: 'What changed after your feedback',
    body: `Hi ${first},\n\nYou told me:\n\n${quoted(thread.body)}\n\nHere's what I changed: [say what changed]\n\nThanks for telling me.\n\nSuresh`,
  };
}

/**
 * Gmail's compose link for a draft, as the signed-in account.
 * @param {Draft} draft
 * @param {string} account
 */
function gmailLink(draft, account) {
  const query = new URLSearchParams({ authuser: account, view: 'cm', fs: '1', to: draft.to, su: draft.subject, body: draft.body });
  return `${GMAIL}?${query.toString()}`;
}

/**
 * The thread as a move will leave it, shown before the server answers.
 * @param {Thread} thread
 * @param {Action} action
 * @returns {Thread}
 */
function predict(thread, action) {
  const now = new Date().toISOString();
  const touched = { ...thread, activityAt: now };
  switch (action.action) {
    case 'act':
      return { ...touched, status: 'act', kind: 'feedback', movedAt: now };
    case 'discuss':
      return { ...touched, status: 'discuss', kind: 'idea', movedAt: now };
    case 'unsort':
      return { ...touched, status: 'received', kind: null, movedAt: now };
    case 'done':
      return { ...touched, status: 'done', movedAt: now };
    case 'drop':
      return { ...touched, status: 'dropped', dropReason: action.reason === '' ? null : action.reason, movedAt: now };
    case 'reopen': {
      /** @type {Status} */
      const back = thread.filedLink ? 'filed' : thread.kind === 'feedback' ? 'act' : thread.kind === 'idea' ? 'discuss' : 'received';
      return { ...touched, status: back, dropReason: null, movedAt: now };
    }
    case 'space':
      return { ...touched, space: action.space, movedAt: now };
    case 'reply-opened':
      return { ...touched, replyOpenedAt: now, movedAt: now };
    case 'publish':
      return { ...touched, publicAt: now, movedAt: now };
    case 'unpublish':
      return { ...touched, publicAt: null, feedAt: null, movedAt: now };
    case 'post':
      return { ...touched, feedAt: now, movedAt: now };
    case 'unpost':
      return { ...touched, feedAt: null, movedAt: now };
  }
}

/**
 * The move that puts a thread back as it was before `action`, or null when there is none.
 * @param {Thread} before
 * @param {Action} action
 * @returns {Action | null}
 */
function inverse(before, action) {
  switch (action.action) {
    case 'act':
    case 'discuss':
    case 'unsort':
      if (before.status === 'received') return { action: 'unsort' };
      return before.status === 'act' ? { action: 'act' } : { action: 'discuss' };
    case 'done':
    case 'drop':
      return { action: 'reopen' };
    case 'reopen':
      return before.status === 'dropped' ? { action: 'drop', reason: before.dropReason ?? '' } : { action: 'done' };
    case 'space':
      return before.space !== null && isSpace(before.space) ? { action: 'space', space: before.space } : null;
    case 'reply-opened':
      return null;
    case 'publish':
      return { action: 'unpublish' };
    case 'unpublish':
      // Undo makes it public again and nothing more: back on the home page is his own second act.
      return { action: 'publish' };
    case 'post':
      return { action: 'unpost' };
    case 'unpost':
      return { action: 'post' };
  }
}

/** What a move's toast says. @param {Thread} thread @param {Action} action */
function saidOf(thread, action) {
  switch (action.action) {
    case 'drop':
      return `Dropped #${thread.number}`;
    case 'space':
      return `Moved #${thread.number} to ${spaceLabel(action.space)}`;
    case 'reply-opened':
      return 'Opened in Gmail, as you. Send it there.';
    case 'publish':
      return `#${thread.number} is public. Anyone can read it.`;
    case 'unpublish':
      return thread.feedAt ? `#${thread.number} is no longer public, and off your home page.` : `#${thread.number} is no longer public.`;
    case 'post':
      return `#${thread.number} is on your home page.`;
    case 'unpost':
      return `#${thread.number} is off your home page. It's still public.`;
    default:
      return `Moved #${thread.number} to ${STATUS_NAMES[predict(thread, action).status]}`;
  }
}

/** @param {string} address */
function isThreadAddress(address) {
  return THREAD_PATH.test(address) || SHARED_PATH.test(address);
}

/** Everyone's address or a person's, which a signed-out page treats as a room. @param {string} address */
function isPeopleAddress(address) {
  return PEOPLE_PATH.test(address) || PERSON_PATH.test(address);
}

/** A day's name inside a sentence: "today", "tomorrow" and "yesterday" lower case, a date as it is. @param {string} words */
function inSentence(words) {
  return /^(Today|Tomorrow|Yesterday)\b/.test(words) ? `${words.charAt(0).toLowerCase()}${words.slice(1)}` : words;
}

/** A meeting as an event's `from` or `to` carries it, or null when it is none. @param {unknown} value @returns {{ when: string, minutes: number | null, where: string | null } | null} */
function meetingData(value) {
  if (typeof value !== 'object' || value === null || !('when' in value) || typeof value.when !== 'string') return null;
  const minutes = 'minutes' in value && typeof value.minutes === 'number' ? value.minutes : null;
  const where = 'where' in value && typeof value.where === 'string' ? value.where : null;
  return { when: value.when, minutes, where };
}

/**
 * Whether a view is his alone: the Threads room, the people, the asks, the journal, the Collections room,
 * Distribution and Events, which opens to whoever he shares his Events collection with (`barred`). A
 * collection's own page opens for a person he shared it with, and is "Nothing here" to anyone else.
 * @param {Route} route
 */
function isHis(route) {
  const view = route.view;
  return (
    view === 'collections' ||
    view === 'distribution' ||
    view === 'events' ||
    view === 'list' ||
    view === 'people' ||
    view === 'person' ||
    view === 'asks' ||
    view === 'journal' ||
    view === 'entry' ||
    view === 'storylines' ||
    view === 'storyline'
  );
}

/** The journal's view an address names, or null when it names none. @param {string} path @returns {Route | null} */
function journalRoute(path) {
  if (path === JOURNAL_PATH) return { view: 'journal' };
  if (path === STORYLINES_PATH) return { view: 'storylines' };
  const storyline = STORYLINE_PATH.exec(path);
  if (storyline) return { view: 'storyline', slug: storyline[1] ?? '' };
  const entry = ENTRY_PATH.exec(path);
  return entry ? { view: 'entry', key: entry[1] ?? '' } : null;
}

/** Whether an address is one of the journal's. @param {string} address */
function isJournalAddress(address) {
  return journalRoute(address) !== null;
}

/** A day's date said for a key, in the reader's locale, the same for every zone. @param {string} key @param {Intl.DateTimeFormatOptions} parts */
function keyWords(key, parts) {
  return new Intl.DateTimeFormat(LOCALE, { timeZone: 'UTC', ...parts }).format(new Date(`${key}T12:00:00Z`));
}

/** "Thursday". @param {string} key */
function weekdayWords(key) {
  return keyWords(key, { weekday: 'long' });
}

/** "Thu". @param {string} key */
function shortWeekday(key) {
  return keyWords(key, { weekday: 'short' });
}

/** "T". @param {string} key */
function narrowWeekday(key) {
  return keyWords(key, { weekday: 'narrow' });
}

/** "6 November". @param {string} key */
function longDay(key) {
  return keyWords(key, { day: 'numeric', month: 'long' });
}

/** "Week 44". @param {string} week */
function weekName(week) {
  return `Week ${Number(week.slice(6))}`;
}

/** "Mon 26 Oct – Sun 1 Nov". @param {string} week */
function weekSpan(week) {
  const days = weekDays(week);
  return `${dayWords(days[0] ?? week, LOCALE)} – ${dayWords(days[6] ?? week, LOCALE)}`;
}

/** A countdown said short: "today", "1 day", "6 days". @param {number} left */
function shortLeft(left) {
  if (left === 0) return 'today';
  return `${left} ${left === 1 ? 'day' : 'days'}`;
}

/** @param {Location} at @returns {Route} */
function routeOf(at) {
  const shared = SHARED_PATH.exec(at.pathname);
  if (shared) return { view: 'shared', shareKey: shared[1] ?? '' };
  const thread = THREAD_PATH.exec(at.pathname);
  if (thread) return { view: 'thread', number: Number(thread[1]) };
  if (PEOPLE_PATH.test(at.pathname)) return { view: 'people' };
  const person = PERSON_PATH.exec(at.pathname);
  if (person) return { view: 'person', number: Number(person[1]) };
  if (at.pathname === ME) return { view: 'today' };
  if (at.pathname === MEETINGS) return { view: 'meetings' };
  if (at.pathname === ASKS) return { view: 'asks' };
  if (at.pathname === COLLECTIONS_PATH) return { view: 'collections' };
  if (at.pathname === EV.EVENTS_PATH) return { view: 'events' };
  const room = DISTRIBUTION_ROUTE.exec(at.pathname);
  if (room) return { view: 'distribution', product: room[1] === 'capsjump' ? 'capsjump' : 'stigmer' };
  const open = PUBLIC_COLLECTION_PATH.exec(at.pathname);
  if (open) return { view: 'public-collection', key: open[1] ?? '', number: open[2] === undefined ? null : Number(open[2]) };
  const collection = COLLECTION_PATH.exec(at.pathname);
  if (collection) return { view: 'collection', number: Number(collection[1]) };
  const journal = journalRoute(at.pathname);
  if (journal) return journal;
  const ask = ASK_PATH.exec(at.pathname);
  if (ask) return { view: 'ask', slug: ask[1] ?? '' };
  const query = new URLSearchParams(at.search);
  const space = query.get('space') ?? '';
  // An old tab (?tab=discuss) opens Pending showing what it showed, so a bookmark keeps its meaning.
  return { view: 'list', ...routeTab(query), space: isSpace(space) ? space : null };
}

/** @param {Route} route @param {Map<number, Thread>} threads @param {readonly Someone[]} [people] */
function pathOf(route, threads, people = []) {
  if (route.view === 'today') return ME;
  if (route.view === 'meetings') return MEETINGS;
  if (route.view === 'asks') return ASKS;
  if (route.view === 'collections') return COLLECTIONS_PATH;
  if (route.view === 'distribution') return distributionPath(route.product);
  if (route.view === 'events') return EV.EVENTS_PATH;
  if (route.view === 'collection') return `${COLLECTIONS_PATH}/${route.number}`;
  if (route.view === 'public-collection') return `${COLLECTIONS_PATH}/${route.key}${route.number === null ? '' : `/${route.number}`}`;
  if (route.view === 'ask') return `/ask/${route.slug}`;
  if (route.view === 'journal') return JOURNAL_PATH;
  if (route.view === 'entry') return entryPath(route.key);
  if (route.view === 'storylines') return STORYLINES_PATH;
  if (route.view === 'storyline') return `${STORYLINES_PATH}/${route.slug}`;
  if (route.view === 'people') return PEOPLE;
  if (route.view === 'person') {
    const someone = people.find((one) => one.number === route.number);
    return someone ? personPath(someone) : `${PEOPLE}/${route.number}`;
  }
  if (route.view === 'list') return listPath(route.tab, route.only, route.space);
  if (route.view === 'shared') return `/threads/${route.shareKey}`;
  const thread = threads.get(route.number);
  return thread ? threadPath(thread) : `/threads/${route.number}`;
}

/**
 * Inline runs as nodes: text stays text, a link opens in a new tab, a thread's number opens that thread.
 * @param {Inline[]} runs
 * @returns {(Node | string)[]}
 */
function inlineNodes(runs) {
  return runs.map((run) => {
    switch (run.type) {
      case 'text':
        return run.text;
      case 'code':
        return el('code', {}, [run.text]);
      case 'strong':
        return el('strong', {}, [run.text]);
      case 'em':
        return el('em', {}, [run.text]);
      case 'link':
        return el('a', { href: run.href, target: '_blank', rel: 'noopener' }, [run.text]);
      case 'thread':
        return el('a', { class: 't-ref', href: `/threads/${run.number}`, 'data-thread': String(run.number) }, [`#${run.number}`]);
    }
  });
}

/**
 * Markdown, drawn: headings, paragraphs, quotes, lists, code and rules; a table stays as typed.
 * @param {string} text
 * @returns {HTMLElement}
 */
function prose(text) {
  const box = el('div', { class: 't-prose' });
  if (TELUGU.test(text)) box.setAttribute('lang', 'te');
  for (const block of parse(text)) {
    switch (block.type) {
      case 'h':
        box.append(el('h3', { class: 't-md-h' }, inlineNodes(block.inline)));
        break;
      case 'p':
        box.append(el('p', {}, inlineNodes(block.inline)));
        break;
      case 'quote':
        box.append(el('blockquote', {}, inlineNodes(block.inline)));
        break;
      case 'list':
        box.append(el(block.ordered ? 'ol' : 'ul', {}, block.items.map((item) => el('li', {}, inlineNodes(item)))));
        break;
      case 'pre':
        box.append(el('pre', { class: 't-code' }, [el('code', {}, [block.text])]));
        break;
      case 'rule':
        box.append(el('hr'));
        break;
    }
  }
  return box;
}

/**
 * The living summary: labelled lines as a two-column grid, anything else as Markdown.
 * @param {string} text
 */
function summaryBody(text) {
  const lines = summaryLines(text);
  if (lines === null) return prose(text);
  const grid = el('dl', { class: 't-sum-grid' });
  for (const line of lines) grid.append(el('div', {}, [el('dt', {}, [line.label]), el('dd', {}, inlineNodes(line.inline))]));
  return grid;
}

/** A visitor's own words: plain text, never parsed. @param {string} text */
function plain(text) {
  const box = el('p', { class: 't-plain' }, [text]);
  if (TELUGU.test(text)) box.setAttribute('lang', 'te');
  return box;
}

/** The most a photo may be, as the Worker holds it (src/images.ts): 4 MiB. */
const PHOTO_LIMIT = 4 * 1024 * 1024;

/**
 * A photo in the round, loaded from the site itself (src/photos.ts), never from where it came from.
 * @param {string} photo its id
 * @param {string} [size] a size class beside `t-av`, such as `t-av-lg`
 */
function photoMark(photo, size = '') {
  const mark = el('img', { class: 't-av t-av-photo', src: photoAddress(photo), alt: '', loading: 'lazy', decoding: 'async' });
  if (size) mark.classList.add(size);
  return mark;
}

/**
 * The round mark beside a name: their photo when they have one, else their initial. His own words and the sync's are
 * his, so both show his mark; a visitor's is always an initial, because nobody checked the address they typed.
 * @param {'owner' | 'sync' | 'visitor' | 'member'} who
 * @param {string} name
 * @param {string | null} [photo]
 */
function avatar(who, name, photo = null) {
  if (photo && who !== 'visitor') return photoMark(photo);
  if (who === 'owner' || who === 'sync') return el('span', { class: 't-av t-av-me', 'aria-hidden': 'true' }, ['S']);
  return el('span', { class: 't-av', 'aria-hidden': 'true' }, [(name.trim().charAt(0) || '?').toUpperCase()]);
}

/** What came of a past event: its summary's Decided line, which the sync writes after he says Went. @param {string | null} summary */
function decidedLine(summary) {
  return (summary ?? '').split('\n').map((line) => line.trim()).find((line) => line.startsWith('Decided:')) ?? '';
}

/**
 * One of us going, as a face: their photo, or their initial, ringed when they are down for two at once.
 * @param {{ name: string | null, photo?: string | null }} goer @param {boolean} double
 */
function goerFace(goer, double) {
  const face = goer.photo ? photoMark(goer.photo) : el('span', { class: 't-av', 'aria-hidden': 'true' }, [(goer.name?.trim().charAt(0) || '?').toUpperCase()]);
  if (face instanceof HTMLElement && double) face.dataset.double = '';
  return face;
}

/** Which of the room's filters an event is under for the reader: to apply, in (applied, waiting or going), or neither once they aren't going. @param {import('./events.js').EventThread} thread */
function eventGroup(thread) {
  const mine = thread.event === null ? 'skipped' : EV.standing(thread.event);
  return mine === 'found' ? 'apply' : mine === 'skipped' ? 'none' : 'in';
}

/** Everyone else on an event, by number, as the whole of it is written. @param {import('./events.js').Event | null} event */
function goerNumbers(event) {
  return (event?.goers ?? []).flatMap((goer) => (typeof goer.number === 'number' ? [goer.number] : []));
}

/** An event as its history line reads it. @param {import('./events.js').Event | null} event */
function eventSide(event) {
  return event === null ? null : { state: event.state, self: event.self, goers: event.goers.map((goer) => ({ person: goer.number, name: goer.name })), link: event.link ?? null, closes: event.closes ?? null };
}

/**
 * One row of the menu down the left, as site/app/rail.js lays it out: a room's icon, a space's square, a collection's
 * stack or an open thread's mark first; then its name, cut short with the whole name on hover; then a grey count, or
 * the pill that says someone waits. Its data attribute is the one the page's clicks already read for where it goes.
 * @param {import('./rail.js').Row} row
 */
function navRow(row) {
  const goes =
    row.kind === 'room' ? { 'data-go': row.id } : row.kind === 'space' ? { 'data-space': row.id } : row.kind === 'collection' ? { 'data-collection': String(row.id) } : { 'data-thread': String(row.id) };
  const lead = row.mark
    ? el('span', { class: 't-nav-mark', 'data-status': row.mark.status, title: row.mark.words }, [el('span', { class: 'visually-hidden' }, [`${row.mark.words}: `])])
    : row.kind === 'space'
      ? el('span', { class: 't-nav-glyph', 'aria-hidden': 'true' })
      : row.icon
        ? icon(row.icon)
        : el('span', { class: 't-nav-pad' });
  const tail = row.badge
    ? [el('span', { class: 't-nav-badge', title: row.badge.words }, [el('span', { 'aria-hidden': 'true' }, [String(row.badge.count)]), el('span', { class: 'visually-hidden' }, [row.badge.words])])]
    : row.count !== null
      ? [el('span', { class: 't-nav-count' }, [String(row.count)])]
      : [];
  return el('a', { class: 't-nav-item', href: row.href, title: row.label, ...goes, ...(row.current ? { 'aria-current': 'page' } : {}) }, [lead, el('span', { class: 't-nav-text' }, [row.label]), ...tail]);
}

/** Puts the focus in the element `selector` finds under `root`, when there is one. @param {ParentNode} root @param {string} selector */
function focusIn(root, selector) {
  const found = root.querySelector(selector);
  if (found instanceof HTMLElement) found.focus({ preventScroll: true });
}

/** Whether a page's frame is presenting: alone on the whole screen, as Present put it. @param {HTMLIFrameElement} frame */
function presenting(frame) {
  return document.fullscreenElement === frame;
}

/** Whether a press came from a field being typed in. @param {EventTarget | null} target */
function typingIn(target) {
  return target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement || target instanceof HTMLSelectElement;
}

/** Whether a click asks for a new tab or window, which the page leaves to the browser. @param {MouseEvent} event */
function wantsNewTab(event) {
  return event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
}

/** A row's small marks: a globe for a public thread, and a mark for one that shows a page or a link. @param {Thread} thread @returns {Node[]} */
function rowMark(thread) {
  /** @type {Node[]} */
  const marks = thread.publicAt ? [el('span', { class: 't-row-mark', title: 'Public' }, [icon('globe')])] : [];
  if (thread.main !== 'text') marks.push(el('span', { class: 't-row-mark', title: thread.main === 'page' ? 'A page' : 'A link' }, [icon(thread.main === 'page' ? 'doc' : 'link')]));
  return marks;
}

/** The chip a public thread or a comment for anyone carries. */
function publicChip() {
  return el('span', { class: 't-chip t-chip-public' }, [icon('globe'), 'Public']);
}

/** A day as a public byline says it: "2 Nov". @param {string} iso */
function day(iso) {
  return new Date(iso).toLocaleDateString([], { day: 'numeric', month: 'short' });
}

/**
 * The card a link thread shows: the artifact's title and address, and Open in Claude, in a new tab.
 * @param {{ url: string, title: string | null }} link
 */
function linkCard(link) {
  const shown = link.url.replace(/^https:\/\//, '');
  return el('section', { class: 't-link-card', 'aria-label': 'Link' }, [
    el('div', { class: 't-link-thumb' }, [el('span', {}, ['Claude artifact']), el('b', {}, [link.title ?? 'On claude.ai'])]),
    el('div', { class: 't-link-main' }, [
      el('span', {}, [el('span', { class: 't-chip' }, [icon('link'), 'Claude artifact'])]),
      el('b', {}, [link.title ?? 'A Claude artifact']),
      el('small', {}, [shown]),
      el('p', {}, ['Kept as a link: it opens only on claude.ai, for the people it is shared with there.']),
      el('span', {}, [el('a', { class: 't-btn t-btn-primary', href: link.url, target: '_blank', rel: 'noopener' }, ['Open in Claude'])]),
    ]),
  ]);
}

/**
 * Puts a freshly drawn thread into the pane while keeping the page's frame that is already there, so a move, a
 * comment or a toggle never reloads the page (an iframe taken out of the document loads again). Everything around
 * the frame is replaced: the frame's own bar, and the side column with its details and discussions. False when there
 * is no such frame to keep.
 * @param {HTMLElement} pane
 * @param {HTMLElement} view
 */
function keepFrame(pane, view) {
  const fresh = view.querySelector('.t-page');
  const key = fresh instanceof HTMLElement ? fresh.dataset.pageKey : undefined;
  const kept = key === undefined ? null : pane.querySelector(`.t-page[data-page-key="${key}"]`);
  const doc = kept?.parentElement;
  const freshDoc = fresh?.parentElement;
  const side = pane.querySelector('.t-rail');
  const freshSide = view.querySelector('.t-rail');
  const frame = pane.querySelector('.t-thread');
  if (!(kept instanceof HTMLElement) || !(fresh instanceof HTMLElement) || !doc || !freshDoc || !side || !freshSide || !frame) return false;
  const children = [...freshDoc.children];
  const at = children.indexOf(fresh);
  for (const child of [...doc.children]) if (child !== kept) child.remove();
  kept.before(...children.slice(0, at));
  kept.after(...children.slice(at + 1));
  const bar = fresh.querySelector('.t-page-bar');
  if (bar) kept.querySelector('.t-page-bar')?.replaceWith(bar);
  kept.dataset.full = fresh.dataset.full ?? 'false';
  side.replaceWith(freshSide);
  frame.toggleAttribute('data-rail', view.hasAttribute('data-rail'));
  return true;
}

class Threads {
  constructor() {
    this.app = find(document, '[data-app]', HTMLElement);
    this.main = find(document, '[data-main]', HTMLElement);
    this.nav = find(document, '[data-nav]', HTMLElement);
    this.tabbar = find(document, '[data-tabbar]', HTMLElement);
    this.lost = find(document, '[data-lost]', HTMLElement);
    this.signIn = find(document, '[data-sign-in]', HTMLElement);
    this.lostTitle = find(document, '[data-lost-title]', HTMLElement);
    this.lostText = find(document, '[data-lost-text]', HTMLElement);
    this.signInLink = find(document, '[data-sign-in-link]', HTMLAnchorElement);
    this.banner = find(document, '[data-banner]', HTMLElement);
    this.toast = find(document, '[data-toast]', HTMLElement);
    this.toastText = find(document, '[data-toast-text]', HTMLElement);
    this.toastBar = find(document, '[data-toast-bar]', HTMLElement);
    this.undoButton = find(document, '[data-act="undo"]', HTMLButtonElement);
    this.dialog = find(document, '[data-dialog]', HTMLDialogElement);
    this.pub = find(document, '[data-public]', HTMLElement);
    this.pubDoc = find(document, '[data-public-doc]', HTMLElement);
    this.pubSignIn = find(document, '[data-public-sign-in]', HTMLAnchorElement);
    // The shell's links to the site name the root, which on this host is Today; they lead to the home page instead.
    for (const link of document.querySelectorAll('a[data-home]')) if (link instanceof HTMLAnchorElement) link.href = HOME;
    iconTemplate = find(document, 'template[data-icons]', HTMLTemplateElement);

    /** @type {Route} */
    this.route = routeOf(location);
    /** Where a thread was opened from, so Esc and the pager go back there. @type {'today' | 'list' | 'person' | 'meetings' | 'asks' | 'collection' | 'distribution' | 'events'} */
    this.from = 'today';
    /** The collection a thread was opened from, which J and K walk. @type {number | null} */
    this.fromCollection = null;
    /** That collection's threads in his order, read whole, for the walk. @type {{ number: number, name: string, threads: number[] } | null} */
    this.walking = null;
    /** The Collections room: the words searched, the pinned ones, the rest as paged so far. @type {Room} */
    this.room = { words: '', pinned: [], rows: [], next: null, count: 0, loaded: false, ticket: 0 };
    /** Every pinned collection, the most recently changed ones and how many there are: the rail and the L picker. @type {Collection[]} */
    this.pins = [];
    /** @type {Collection[]} */
    this.recentCollections = [];
    this.collectionsCount = 0;
    /** The collection shown with its threads as paged so far, and the number of one that isn't there. @type {CollectionShown | null} */
    this.collection = null;
    /** @type {number | null} */
    this.collectionMissing = null;
    /** The collection's search and filter, and a ticket so an answer for an older ask is dropped. @type {'open' | 'done' | null} */
    this.keptFilter = null;
    /** The collection's done and dropped threads, read apart from its open ones, and whether he unfolded them. @type {import('./threads-store.js').CollectionShown | null} */
    this.keptClosed = null;
    this.keptClosedOpen = false;
    this.keptWords = '';
    this.keptTicket = 0;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    this.keptTimer = undefined;
    /** The add box's words and the threads it found. @type {Thread[]} */
    this.addFound = [];
    this.addWords = '';
    this.addTicket = 0;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    this.addTimer = undefined;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    this.roomTimer = undefined;
    /** The L picker while it is open. @type {Keeping | null} */
    this.keep = null;
    this.keepTicket = 0;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    this.keepTimer = undefined;
    /** The rule being typed, null while it isn't. @type {string | null} */
    this.ruleDraft = null;
    /** The collection editor's draft. @type {CollectionDraft | null} */
    this.collectionDraft = null;
    /** The thread the ⋯ menu is for, and the thread being dragged. @type {number | null} */
    this.keptMenu = null;
    /** @type {number | null} */
    this.dragging = null;
    /** The people the collection shown is shared with, for its side panel and Share; null until read. @type {Person[] | null} */
    this.collectionShared = null;
    /** The collection's Share sheet while it is open. @type {CollectionSharing | null} */
    this.collectionSharing = null;
    /** The collections shared with an invited person, for their door and rail. @type {Collection[]} */
    this.sharedCollections = [];
    /** The threads shared with an invited person on their own, which their list holds; a collection's are its own. @type {Set<number>} */
    this.ownThreads = new Set();
    /** A public collection as its link reads it, and the thread of it open, by its key. @type {(PublicCollection & { key: string }) | null} */
    this.publicCollection = null;
    /** @type {{ number: number, shown: PublicShown } | null} */
    this.publicKept = null;
    /** The kept thread whose row has the focus, given back after a redraw; null once the focus is anywhere else. @type {number | null} */
    this.keptFocus = null;
    /** The person whose page a thread was opened from. @type {number | null} */
    this.fromPerson = null;
    /** Everyone he deals with, as the people call answered. @type {Someone[]} */
    this.people = [];
    /** The open person with their threads and words. @type {PersonShown | null} */
    this.person = null;
    /** The person's number the page couldn't find. @type {number | null} */
    this.personMissing = null;
    /** Whether Everyone shows the people only in dropped threads. */
    this.peopleFold = false;
    /** What of the open person is being changed: his notes on them, or their name. @type {'note' | 'name' | null} */
    this.personEdit = null;
    /** His notes as typed so far, kept across a redraw. @type {string | null} */
    this.personDraft = null;
    /** The address being added to a person, as typed. */
    this.personAddress = '';
    /** Why that address wasn't added. @type {AddressProblem | null} */
    this.personProblem = null;
    /** A handle being added (`fixed` false) or changed (`fixed` true, its kind kept) on the open person. @type {ContactDraft | null} */
    this.contactDraft = null;
    /** Why that handle wasn't kept. @type {ContactProblem | null} */
    this.contactProblem = null;
    /** Bumped on every person load, so an answer for a person no longer shown is dropped. */
    this.personLoading = 0;
    /** The list's tab, the open status Pending is narrowed to, and the space, kept while a thread is open. @type {Tab} */
    this.tab = 'pending';
    /** @type {Open | null} */
    this.only = null;
    /** @type {string | null} */
    this.space = null;
    /** @type {Map<number, Thread>} */
    this.threads = new Map();
    /** How many times a thread was set here, so a read begun before a change is never laid over it. */
    this.changes = 0;
    /** When the list was last read, and whether it is being read again (`freshen`). */
    this.readAt = 0;
    this.freshening = false;
    this.loaded = false;
    /** Who is signed in: the owner, or a person he invited to a thread. @type {'owner' | 'member'} */
    this.caller = 'owner';
    /** The signed-in address, which Gmail's link names. */
    this.me = '';
    /** His photo, which his words and the sync's show, and an invited reader's own; null while there is none. @type {string | null} */
    this.ownerPhoto = null;
    /** @type {string | null} */
    this.myPhoto = null;
    /** The name he gave an invited reader, which their menu's foot shows; null for him, or when he gave none. @type {string | null} */
    this.myName = null;
    /** The menu's sections this browser folded (site/app/rail.js), kept in it across visits. @type {string[]} */
    this.foldedSections = keptFolded();
    /** Who the menu's foot names, as the menu was last drawn. @type {import('./rail.js').Foot | null} */
    this.foot = null;
    /** His photo sheet: a save on its way, and why the last one wasn't kept. */
    this.photoBusy = false;
    /** A run drawing preview cards, and whether another was asked for while it ran. */
    this.cardsBusy = false;
    this.cardsAgain = false;
    this.photoProblem = '';
    /** Who the comment being written is for, when the writer chose; null for the thread's own default. @type {Audience | null} */
    this.audience = null;
    /** A public thread, as the public view shows it. @type {PublicShown | null} */
    this.publicShown = null;
    /** The address the public view read its thread by, which its page, notes and answers go to. @type {PublicAddress | null} */
    this.publicAddress = null;
    /** The thread the address's link named, by its number and key, once resolved. @type {{ number: number, shareKey: string } | null} */
    this.sharedAs = null;
    /** The public view's note, as it is being written. @type {NoteForm} */
    this.note = { name: '', email: '', body: '', sent: false, busy: false, problem: '' };
    /** Who answers a public page from this browser. @type {Visitor} */
    this.visitor = readVisitor();
    /** Every ask, as Asks lists them; whether the asks call has answered, and whether it failed. @type {Ask[]} */
    this.asks = [];
    this.asksLoaded = false;
    this.asksFailed = false;
    /** Distribution's room for each product, null until its call answers; whether the call failed. @type {Record<Product, DistributionRoom | null>} */
    this.rooms = { stigmer: null, capsjump: null };
    this.roomsFailed = false;
    /** The Events room's call: his pick of each event by thread number, the threads in Events with no state yet, and
     * whether it answered or failed. @type {Map<number, number>} */
    this.eventRanks = new Map();
    /** @type {{ number: number, title: string | null }[]} */
    this.eventsUnset = [];
    /** Who the Events collection is shared with, as the room names them; its number; and for an invited person whether
     * it is shared with them, and the room's events, which their own list never carries. @type {import('./events.js').Goer[]} */
    this.eventsTeam = [];
    /** @type {number | null} */
    this.eventsCollection = null;
    this.eventsShared = false;
    /** @type {Map<number, Thread>} */
    this.guestEvents = new Map();
    this.eventsLoaded = false;
    this.eventsFailed = false;
    /** The Events room's tab, its filter, the day picked on its strip, and the event whose details are open. @type {'upcoming' | 'past'} */
    this.eventsTab = 'upcoming';
    /** @type {'all' | 'apply' | 'in'} */
    this.eventsFilter = 'all';
    /** @type {string | null} */
    this.eventsDay = null;
    /** @type {number | null} */
    this.eventsOpen = null;
    /** @type {EventMenu | null} */
    this.eventMenu = null;
    /** The platforms opened in the room, by product and slug; whether its log shows every act. @type {Set<string>} */
    this.platformsOpen = new Set();
    this.logAll = false;
    /** The product the room was last on, so a thread opened from it goes back there. @type {Product} */
    this.lastRoom = 'stigmer';
    /** His journal: every entry's newest version, newest first, and every storyline's trail; whether they loaded or failed. @type {JournalEntry[]} */
    this.journal = [];
    /** @type {JournalTrail[]} */
    this.trails = [];
    this.journalLoaded = false;
    this.journalFailed = false;
    /** The Now line on his home page, null when there is none; whether it loaded; and his edit of it, null while closed. @type {NowLine | null} */
    this.now = null;
    this.nowLoaded = false;
    /** @type {string | null} */
    this.nowDraft = null;
    /** Entries read whole (their text, versions and answers), by key. @type {Map<string, JournalRead>} */
    this.entries = new Map();
    /** The keys no entry has, as the page last found. @type {Set<string>} */
    this.entryMissing = new Set();
    /** His hand edits, one per entry, each kept while he goes elsewhere and comes back; only Cancel or a save ends one. @type {Map<string, JournalEdit>} */
    this.journalEdits = new Map();
    /** Answers to a day's question as typed so far, by day, kept across a redraw. @type {Map<string, string>} */
    this.answerDrafts = new Map();
    /** Days whose answer box is open again over a kept answer (Change). @type {Set<string>} */
    this.answerOpen = new Set();
    /** The ask a visitor answers at /ask/<slug>, as its public call answered it; null until it did. @type {AskShown | null} */
    this.askShown = null;
    /** The email a visitor gives an ask, kept for this visit only; their name is kept with their key. */
    this.askEmail = '';
    /** Whether an answer to the ask was saved on this visit, so its bar says so. */
    this.askSaved = false;
    /** Whether an ask's Answered by shows everyone, and the name it is filtered by. */
    this.answeredAll = false;
    this.answeredQuery = '';
    /** Dropped notes whose words are shown under their line. @type {Set<string>} */
    this.notesOpened = new Set();
    /** The Share sheet's state while it is open. @type {Sharing | null} */
    this.sharing = null;
    /** The selected row on Today or the list. @type {number | null} */
    this.sel = null;
    /** The open thread with its comments and history. @type {Shown | null} */
    this.shown = null;
    /** The thread's number the page couldn't find. @type {number | null} */
    this.missing = null;
    /** @type {Editing | null} */
    this.editing = null;
    this.editPreview = false;
    /** @type {Draft | null} */
    this.reply = null;
    /** Comments being written, by thread, kept across views and a sign-in that ends. @type {Map<number, string>} */
    this.drafts = new Map();
    this.commentPreview = false;
    /** Which edits show the text they replaced. @type {Set<number>} */
    this.opened = new Set();
    /** The page version shown, by thread; the newest when a thread has none here. @type {Map<number, number>} */
    this.pageVersions = new Map();
    /** Whether the page fills the window, set by the rule wherever a thread becomes current (`fullFor`). */
    this.pageFull = false;
    /** The frame Present last put on the whole screen, until it leaves. @type {HTMLIFrameElement | null} */
    this.presented = null;
    /** What the open page's frame has said. @type {Talk} */
    this.talk = freshTalk();
    /** The comment being written on words selected in the page, and its text. @type {WordsDraft | null} */
    this.wordsDraft = null;
    this.wordsText = '';
    /** The discussion on the page's words shown as chosen. @type {string | null} */
    this.activeDisc = null;
    /** The comment a reply is being written under, and each reply's words so far. @type {string | null} */
    this.replyingTo = null;
    /** @type {Map<string, string>} */
    this.replyDrafts = new Map();
    /** Which discussions the sheet or drawer shows: one by id, the comment being written, or all. @type {string | null} */
    this.discussionShown = null;
    /** Wide enough for discussions beside the page. */
    this.wide = window.matchMedia('(min-width: 1000px)');
    /** @type {Overlay} */
    this.overlay = null;
    /** @type {NewDraft | null} */
    this.newDraft = null;
    /** The meeting being set in its editor. @type {MeetingDraft | null} */
    this.meetingDraft = null;
    /** The reminder being set in its editor. @type {ReminderDraft | null} */
    this.reminderDraft = null;
    /** How this device stands for his reminders' pushes, when it was turned on, and a problem to say. @type {{ state: PushState, since: string | null, busy: boolean, problem: string }} */
    this.push = { state: 'checking', since: null, busy: false, problem: '' };
    /** This device's service worker once the switch has registered it, and the site's key it subscribes with. @type {ServiceWorkerRegistration | null} */
    this.pushRegistration = null;
    /** @type {string | null} */
    this.pushPublicKey = null;
    /** The thread whose Later menu is open, on Today's row or its own strip, and whether it is picking a day. @type {number | null} */
    this.laterOf = null;
    this.laterPicking = false;
    this.newPreview = false;
    /** @type {FindItem[]} */
    this.found = [];
    this.foundSel = 0;
    this.findTicket = 0;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    this.findTimer = undefined;
    /** @type {(() => Promise<void>) | null} */
    this.undo = null;
    /** @type {ReturnType<typeof setTimeout> | undefined} */
    this.toastTimer = undefined;
    this.toastLeft = 0;
    this.toastStart = 0;
    /** Bumped on every thread load, so an answer for a thread no longer shown is dropped. */
    this.loading = 0;
    this.keepScroll = false;

    for (const holder of document.querySelectorAll('[data-icon]')) {
      if (holder instanceof HTMLElement) holder.replaceWith(icon(holder.dataset.icon ?? ''));
    }
    document.addEventListener('click', (event) => this.onClick(event));
    document.addEventListener('keydown', (event) => this.onKey(event));
    document.addEventListener('input', (event) => this.onInput(event));
    document.addEventListener('change', (event) => this.onChange(event));
    document.addEventListener('submit', (event) => this.onSubmit(event));
    document.addEventListener('focusin', (event) => {
      const target = event.target;
      this.keptFocus = target instanceof HTMLElement && target.classList.contains('t-row-kept') ? Number(target.dataset.kept) : null;
    });
    // A click anywhere lets the row go; a click on a row gives it the focus again, and the focusin above says so.
    document.addEventListener('mousedown', () => {
      this.keptFocus = null;
    });
    for (const type of ['dragstart', 'dragover', 'drop', 'dragend']) document.addEventListener(type, (event) => this.onDrag(/** @type {DragEvent} */ (event)));
    // His notes on a person, and their name, are saved when he leaves the box for anywhere outside its own form.
    document.addEventListener('focusout', (event) => {
      const box = event.target;
      const next = event.relatedTarget;
      if (!(box instanceof HTMLElement) || (next instanceof Element && box.closest('form') !== null && next.closest('form') === box.closest('form'))) return;
      if (box.id === 'person-note') void this.savePersonNote();
      if (box.id === 'person-name') void this.savePersonName();
    });
    window.addEventListener('popstate', () => this.onPop());
    // A tab left open shows what the sync and his other devices did since, as soon as he is back on it.
    document.addEventListener('visibilitychange', () => void this.freshen());
    window.addEventListener('focus', () => void this.freshen());
    window.addEventListener('message', (event) => this.onPageMessage(event));
    document.addEventListener('fullscreenchange', () => this.onPresenting());
    this.wide.addEventListener('change', () => {
      if (this.route.view !== 'thread') return;
      this.keepScroll = true;
      this.render();
    });
    // A dialog's close arrives as a task, after another may already have opened in its place; only a dialog still
    // closed is emptied, so nothing in it keeps the focus and keys reach the page again.
    this.dialog.addEventListener('close', () => {
      if (this.dialog.open) return;
      this.overlay = null;
      this.sharing = null;
      this.discussionShown = null;
      this.meetingDraft = null;
      this.keep = null;
      this.keptMenu = null;
      this.collectionDraft = null;
      this.collectionSharing = null;
      this.dialog.replaceChildren();
      this.main.focus({ preventScroll: true });
    });
    this.toast.addEventListener('mouseenter', () => this.pauseToast());
    this.toast.addEventListener('mouseleave', () => this.resumeToast());
  }

  /**
   * Asks who is calling and loads the thread the address names beside it, then that caller's threads: every one
   * for the owner, theirs for an invited person.
   */
  async start() {
    // An ask is answered by anyone, signed in or not, so its page asks nobody who is calling.
    if (this.route.view === 'ask') {
      await this.startAsk(this.route.slug);
      return;
    }
    // A public collection is read by anyone, signed in or not, so its link asks nobody who is calling, as an ask's does.
    if (this.route.view === 'public-collection') {
      await this.openPublicCollection(this.route);
      return;
    }
    // A link names its thread by key: resolved once, here, so everything after it sees a thread's number.
    if (this.route.view === 'shared') this.route = await this.resolveShared(this.route);
    const route = this.route;
    const inviting = (route.view === 'thread' || route.view === 'collection' || route.view === 'events') && new URLSearchParams(location.search).has('invite');
    if (route.view === 'list') {
      this.tab = route.tab;
      this.only = route.only;
      this.space = route.space;
      this.from = 'list';
    }
    const thread = route.view === 'thread' ? this.loadThread(route.number) : Promise.resolve();
    // Its refusal is read below, after who is calling; until then it mustn't count as unhandled.
    thread.catch(() => undefined);
    try {
      const who = await me();
      this.caller = who.caller === 'member' ? 'member' : 'owner';
      this.me = who.email ?? '';
      this.ownerPhoto = who.ownerPhoto ?? null;
      this.myPhoto = who.photo ?? null;
      this.myName = who.name ?? null;
      this.eventsShared = who.events === true;
      if (this.barred(route)) this.route = { view: 'today' };
      const person = this.caller === 'owner' && route.view === 'person' ? this.loadPerson(route.number) : Promise.resolve();
      const collection = this.route.view === 'collection' ? this.loadCollection(this.route.number) : Promise.resolve();
      await Promise.all([this.loadAll(), thread, person, collection]);
    } catch (error) {
      if (error instanceof SignedOut && inviting) location.replace(signInAddress(location.pathname));
      else if (error instanceof SignedOut) {
        if (!(await this.tryPublic(route))) this.showLost();
      } else if (error instanceof NotShared) {
        if (!(await this.tryPublic(route))) this.showNotShared();
      } else this.fail(error, "The threads didn't load.");
      return;
    }
    if (inviting || this.barred(route)) history.replaceState(null, '', this.route.view === 'thread' || this.route.view === 'collection' || this.route.view === 'events' ? location.pathname : ME);
    if (this.route.view === 'events') this.from = 'events';
    this.applyCaller();
    rememberSignedIn();
    if (this.route.view === 'collection') {
      this.from = 'collection';
      this.fromCollection = this.route.number;
      if (!this.member) void this.loadCollectionPeople(this.route.number);
    }
    if (this.member) {
      void this.loadSharedCollections();
      if (this.route.view === 'thread') this.adoptWalk(history.state);
    } else {
      void this.loadCollections();
      if (this.route.view === 'collections') void this.loadRoom();
      if (this.route.view === 'collection') {
        this.from = 'collection';
        this.fromCollection = this.route.number;
      }
      if (this.route.view === 'thread') this.adoptWalk(history.state);
    }
    if (this.route.view === 'entry') void this.openEntry(this.route.key);
    if (this.member && this.missing !== null && (await this.tryPublic(route))) return;
    this.pageFull = this.route.view === 'thread' && this.fullFor(this.shown?.thread.main);
    this.render();
  }

  /**
   * Shows the thread an address names in the public view when it is public, for anyone who can't read it otherwise;
   * false when the address names no thread or the thread isn't public, and nothing is shown.
   * @param {Route} route
   */
  async tryPublic(route) {
    if (route.view !== 'thread') return false;
    // Reached by its link, it is read by its key, never its number, which may not open it.
    /** @type {PublicAddress} */
    const address = this.sharedAs?.number === route.number ? { shareKey: this.sharedAs.shareKey } : { number: route.number };
    const read = this.publicShown?.thread.number === route.number && sameAddress(this.publicAddress, address);
    if (!read) {
      try {
        this.publicShown = await showPublic(address, this.visitor.key);
      } catch {
        return false;
      }
    }
    this.publicAddress = address;
    this.pageFull = this.fullFor(this.publicShown?.thread.main);
    this.renderPublic();
    return true;
  }

  /**
   * A link's thread, as a route by its number: one of the threads loaded when he holds its key, else the public read's,
   * which is kept for the public view. A key that opens nothing (wrong, or of a thread he took back) stays as it is,
   * and shows "Nothing here".
   * @param {{ view: 'shared', shareKey: string }} route
   * @returns {Promise<Route>}
   */
  async resolveShared(route) {
    const known = [...this.threads.values()].find((thread) => thread.publicAt !== null && thread.shareKey === route.shareKey);
    if (known) {
      this.sharedAs = { number: known.number, shareKey: route.shareKey };
      return { view: 'thread', number: known.number };
    }
    try {
      const shown = await showPublic({ shareKey: route.shareKey }, this.visitor.key);
      this.publicShown = shown;
      this.publicAddress = { shareKey: route.shareKey };
      this.sharedAs = { number: shown.thread.number, shareKey: route.shareKey };
      return { view: 'thread', number: shown.thread.number };
    } catch {
      return route;
    }
  }

  /** Every thread the reader has, as the lists answer now. */
  async readThreads() {
    if (this.caller === 'member') return listMine();
    return (await Promise.all(TABS.map((tab) => listAll(tab)))).flatMap((page) => page.threads);
  }

  /**
   * The list as just read, in place of the one held. An invited person's keeps the threads they opened from a
   * collection shared with them, which their own list never names.
   * @param {Thread[]} threads
   */
  holdThreads(threads) {
    const kept = this.member ? [...this.threads.values()].filter((thread) => !this.ownThreads.has(thread.number)) : [];
    this.threads = new Map([...kept, ...threads].map((thread) => [thread.number, thread]));
    if (this.member) this.ownThreads = new Set(threads.map((thread) => thread.number));
    this.readAt = Date.now();
  }

  /** A thread as the page holds it now. @param {number} number @param {Thread} thread */
  put(number, thread) {
    this.changes += 1;
    this.threads.set(number, thread);
  }

  /** Whether he is in the middle of something a redraw would take from him: a sheet, a picker, an edit, a box or a drag. */
  busy() {
    return this.overlay !== null || this.eventMenu !== null || this.laterOf !== null || this.editing !== null || this.reply !== null || this.dragging !== null || typingIn(document.activeElement);
  }

  /**
   * The threads read again when he comes back to the tab or opens a room, at most once in `FRESH_MS`, so a tab left
   * open never shows this morning's list. It waits while he is in the middle of something, gives way to a change made
   * here while it was reading, and a failure leaves what is shown: the next return tries again. A thread being read
   * keeps its page as it is; the menu's counts follow everywhere.
   */
  async freshen() {
    if (!this.loaded || this.freshening || document.hidden || Date.now() - this.readAt < FRESH_MS || this.busy()) return;
    this.freshening = true;
    const changes = this.changes;
    try {
      const threads = await this.readThreads();
      if (changes !== this.changes || this.busy()) return;
      this.holdThreads(threads);
    } catch {
      return;
    } finally {
      this.freshening = false;
    }
    const view = this.route.view;
    if (view === 'today' || view === 'list' || view === 'meetings' || view === 'events') {
      this.keepScroll = true;
      this.render();
    } else this.renderNav();
    if (this.route.view === 'collection') void this.loadCollection(this.route.number, { keep: true });
    if (!this.member || this.eventsShared) void this.loadEvents();
    if (this.member) return;
    void this.loadPins();
  }

  async loadAll() {
    if (this.caller === 'member') {
      this.holdThreads(await this.readThreads());
      if (this.eventsShared) void this.loadEvents();
    } else {
      const [threads, people] = await Promise.all([this.readThreads(), listPeople()]);
      this.holdThreads(threads);
      this.people = people;
      // The asks and the journal load on their own, so a failed call leaves everything else working; each room says it failed.
      void this.loadAsks();
      void this.loadJournal();
      void this.loadNow();
      void this.loadDistribution();
      void this.loadEvents();
      void this.refreshCards();
    }
    this.loaded = true;
  }

  /**
   * Every ask again, as the asks call answers now: the rail's count follows, and Asks is drawn again when it is shown.
   * A failure is Asks' own to say; an ended sign-in says so as everywhere.
   */
  async loadAsks() {
    try {
      this.asks = await listAsks();
      this.asksFailed = false;
    } catch (error) {
      this.asksFailed = true;
      if (error instanceof SignedOut) this.fail(error, "The asks didn't load.");
    }
    this.asksLoaded = true;
    if (!this.loaded) return;
    if (this.route.view === 'asks') {
      this.keepScroll = true;
      this.render();
    } else this.renderNav();
  }

  /**
   * Distribution's rooms again, both products, as the room's call answers now: Today's row and the rail follow, and the
   * room is drawn again when it is shown. A failure is the room's own to say; an ended sign-in says so as everywhere.
   */
  async loadDistribution() {
    const since = sinceFor(todayKey(Date.now(), ZONE));
    try {
      const [stigmer, capsjump] = await Promise.all([distribution('stigmer', since), distribution('capsjump', since)]);
      this.rooms = { stigmer, capsjump };
      this.roomsFailed = false;
    } catch (error) {
      this.roomsFailed = true;
      if (error instanceof SignedOut) this.fail(error, "Distribution didn't load.");
    }
    if (!this.loaded) return;
    if (this.route.view === 'distribution' || this.route.view === 'today') {
      this.keepScroll = true;
      this.render();
    } else this.renderNav();
  }

  /** The products with someone waiting on a reply, each with who. @returns {{ product: Product, acts: import('./distribution.js').Act[] }[]} */
  distributionWaiting() {
    return PRODUCTS.flatMap((product) => {
      const room = this.rooms[product];
      const acts = room === null ? [] : waitingActs(room.acts);
      return acts.length > 0 ? [{ product, acts }] : [];
    });
  }

  /** Everyone again, as the people call answers now, drawn when People is still shown. */
  async loadPeople() {
    try {
      this.people = await listPeople();
    } catch (error) {
      this.fail(error, "People didn't load.");
      return;
    }
    if (this.route.view === 'people') {
      this.keepScroll = true;
      this.render();
    }
  }

  /** @param {number} number */
  async loadPerson(number) {
    const ticket = ++this.personLoading;
    try {
      const shown = await showPerson(number);
      if (ticket !== this.personLoading) return;
      this.person = shown;
      this.personMissing = null;
    } catch (error) {
      if (ticket !== this.personLoading) return;
      if (error instanceof Missing) {
        this.person = null;
        this.personMissing = number;
        return;
      }
      throw error;
    }
  }

  /**
   * Keeps a person as the change call answered them, on their page and in Everyone.
   * @param {Someone} saved
   */
  rememberPerson(saved) {
    if (this.person?.person.number === saved.number) this.person = { ...this.person, person: saved };
    this.people = this.people.map((one) => (one.number === saved.number ? { ...one, ...saved } : one));
  }

  get member() {
    return this.caller === 'member';
  }

  /** Whether a view is closed to who is signed in: his own rooms to anyone else, but Events to whoever he shares it with. @param {Route} route */
  barred(route) {
    return this.member && isHis(route) && !(route.view === 'events' && this.eventsShared);
  }

  /**
   * Keeps a thread as a call answered it, with what only the list says (how many people it is shared with, and
   * whether it waits on him) carried over; a change he made himself means it waits on him no longer.
   * @param {Thread} thread
   * @param {{ acted?: boolean, shared?: number }} [given]
   */
  remember(thread, given = {}) {
    const known = this.threads.get(thread.number);
    this.put(thread.number, {
      ...thread,
      shared: given.shared ?? thread.shared ?? known?.shared ?? 0,
      waiting: given.acted ? false : (thread.waiting ?? known?.waiting ?? false),
    });
  }

  /**
   * The parts of the page that are the owner's alone, hidden from a person he invited: New, the list's tab and the
   * phone's More; the menu's foot names who is signed in, and opens the account menu for either.
   */
  applyCaller() {
    if (this.member) {
      for (const owners of document.querySelectorAll('.t-side-new, .t-tabbar [data-go="list"], .t-tabbar [data-act="more"], .t-tabbar [data-act="new"]')) {
        if (owners instanceof HTMLElement) owners.hidden = true;
      }
      for (const theirs of document.querySelectorAll('.t-tabbar [data-member]')) {
        if (theirs instanceof HTMLElement) theirs.hidden = theirs.dataset.sharedEvents !== undefined && !this.eventsShared;
      }
      const today = this.tabbar.querySelector('[data-go="today"]');
      if (today) today.replaceChildren(icon('people'), 'Yours');
    }
    this.renderNav();
  }

  /** The menu's foot: the photo, or the initial, of whoever is signed in, their name and their role. */
  drawFoot() {
    const me = document.querySelector('.t-side-me');
    if (!(me instanceof HTMLElement)) return;
    me.querySelector('.t-av')?.replaceWith(this.ownFace());
    if (this.foot === null) return;
    const who = me.querySelector('[data-who]');
    const role = me.querySelector('[data-role]');
    if (who) who.textContent = this.foot.name;
    if (role) role.textContent = this.foot.role;
    me.title = this.foot.name;
  }

  /** The mark of whoever is signed in, beside what they are writing: an invited reader's initial from their name when he gave one. */
  ownFace() {
    return this.member ? avatar('member', this.myName?.trim() || this.me, this.myPhoto) : avatar('owner', '', this.ownerPhoto);
  }

  /** @param {number} number */
  async loadThread(number) {
    const ticket = ++this.loading;
    try {
      const shown = await show(number);
      if (ticket !== this.loading) return;
      if (this.shown?.thread.number !== number) this.forgetPage();
      this.shown = shown;
      this.missing = null;
      this.remember(shown.thread, this.member ? {} : { shared: shown.people.length });
    } catch (error) {
      if (ticket !== this.loading) return;
      if (error instanceof Missing) {
        this.shown = null;
        this.missing = number;
        return;
      }
      throw error;
    }
  }

  /**
   * The signed-out page. At /, the door, it says whose space this is and offers Sign in; at /threads/ (the list),
   * which names no thread, it says what it is and offers Sign in. At a thread's address it is what a missing address
   * shows, with a small "Sign in" only on a device that has signed in before, so the address never says whether that
   * thread exists.
   */
  showLost() {
    this.app.hidden = true;
    this.lost.hidden = false;
    const here = location.pathname;
    const room = here === ME || here === MEETINGS || here === ASKS || here === EV.EVENTS_PATH || isPeopleAddress(here) || isJournalAddress(here);
    const index = here === THREADS;
    this.signInLink.href = signInAddress(room || index || isThreadAddress(here) ? here : ME);
    if (room) {
      this.lostTitle.textContent = 'whysosuresh.com';
      this.lostText.textContent = "Suresh's private space. Sign in to open it.";
      this.signInLink.className = 't-btn t-btn-primary';
      this.signIn.hidden = false;
      document.title = 'Sign in · whysosuresh.com';
      return;
    }
    if (index) {
      this.lostTitle.textContent = 'Threads';
      this.lostText.textContent = "Suresh's private threads. Sign in to open them.";
      this.signInLink.className = 't-btn t-btn-primary';
      this.signIn.hidden = false;
      document.title = 'Threads · whysosuresh.com';
      return;
    }
    this.signIn.hidden = !signedInBefore();
    document.title = 'Nothing here · whysosuresh.com';
  }

  /** Signed in, but nothing is shared with this address now: said plainly, with no sign-in to go round again. */
  showNotShared() {
    this.closeOverlay();
    this.app.hidden = true;
    this.lost.hidden = false;
    this.lostTitle.textContent = 'Nothing is shared with you now';
    this.lostText.textContent = 'This address has no threads on whysosuresh.com any more. If you expected one, ask Suresh.';
    this.signIn.hidden = true;
    document.title = 'Nothing shared · whysosuresh.com';
  }

  /**
   * Shows why something failed: an ended sign-in gets a way back in that returns to this address.
   * @param {unknown} error
   * @param {string} what
   */
  fail(error, what) {
    if (error instanceof NotShared) {
      this.showNotShared();
      return;
    }
    if (error instanceof SignedOut) {
      const here = location.pathname;
      const room = here === ME || here === MEETINGS || here === ASKS || here === THREADS || here === EV.EVENTS_PATH || here === COLLECTIONS_PATH || COLLECTION_PATH.test(here);
      const link = el('a', { href: signInAddress(room || isThreadAddress(here) || isPeopleAddress(here) || isJournalAddress(here) ? here : ME) }, ['Sign in again']);
      this.banner.replaceChildren(icon('lock'), 'Your sign-in ended. Nothing you did was lost. ', link);
    } else {
      this.banner.replaceChildren(`${what} Check your connection and try again.`);
      if (!(error instanceof Failed) && !(error instanceof Missing)) console.error(error);
    }
    this.banner.hidden = false;
  }

  clearProblem() {
    this.banner.hidden = true;
  }

  /**
   * Goes to a view, with its own address in the history unless `push` is false (the browser's back and forward).
   * @param {Route} route
   * @param {boolean} [push]
   */
  async go(route, push = true) {
    this.sharedAs = null;
    if (route.view === 'shared') route = await this.resolveShared(route);
    if (this.barred(route)) route = { view: 'today' };
    this.closeOverlay();
    this.eventMenu = null;
    this.pageFull = false;
    this.editing = null;
    this.reply = null;
    this.commentPreview = false;
    if (route.view === 'list') {
      this.tab = route.tab;
      this.only = route.only;
      this.space = route.space;
      this.from = 'list';
    }
    if (route.view === 'today') this.from = 'today';
    if (route.view === 'distribution') {
      this.from = 'distribution';
      if (this.route.view !== 'distribution' || this.route.product !== route.product) this.logAll = false;
    }
    if (route.view === 'meetings') this.from = 'meetings';
    if (route.view === 'events') this.from = 'events';
    if (route.view === 'asks') this.from = 'asks';
    if (route.view === 'collection') {
      // A thread opened from here, by its row or by ⌘K, walks this collection.
      this.from = 'collection';
      this.fromCollection = route.number;
      if (this.collection?.collection.number !== route.number) {
        this.collection = null;
        this.keptWords = '';
        this.keptFilter = null;
        this.keptClosed = null;
        this.keptClosedOpen = false;
      }
      this.collectionMissing = null;
      this.addWords = '';
      this.addFound = [];
      this.ruleDraft = null;
      this.collectionShared = null;
    }
    if (route.view === 'thread' && !push) this.adoptWalk(history.state);
    this.answeredAll = false;
    this.answeredQuery = '';
    this.route = route;
    this.personEdit = null;
    this.personDraft = null;
    this.personAddress = '';
    this.personProblem = null;
    this.contactDraft = null;
    this.contactProblem = null;
    // An entry made inside the app opens its thread in the thread view, a reload included (site/app/page-view.js).
    // A thread opened from a collection says so in its entry, so J and K walk the collection, a reload included.
    const walk = route.view === 'thread' && this.from === 'collection' && this.fromCollection !== null ? { collection: this.fromCollection } : {};
    if (push) history.pushState(/** @type {PageState} */ ({ page: 'thread', ...walk }), '', pathOf(route, this.threads, this.people));
    if (route.view === 'thread' && push && this.fromCollection !== null && this.from === 'collection') void this.loadWalk(this.fromCollection);
    if (route.view === 'person') {
      this.shown = null;
      this.missing = null;
      if (this.person?.person.number !== route.number) this.person = null;
      this.personMissing = null;
      this.render();
      this.main.scrollTop = 0;
      try {
        await this.loadPerson(route.number);
      } catch (error) {
        this.fail(error, "The person didn't load.");
        return;
      }
      if (this.route.view === 'person' && this.route.number === route.number) {
        this.keepScroll = true;
        this.render();
      }
      return;
    }
    if (route.view === 'people') void this.loadPeople();
    if (route.view === 'asks') void this.loadAsks();
    if (route.view === 'distribution') void this.loadDistribution();
    if (route.view === 'events') void this.loadEvents();
    if (route.view !== 'thread') void this.freshen();
    if (route.view === 'collections') void this.loadRoom();
    if (route.view === 'collection') {
      void this.loadCollection(route.number);
      if (!this.member) void this.loadCollectionPeople(route.number);
    }
    if (route.view === 'journal' || route.view === 'storylines' || route.view === 'storyline') void this.loadJournal();
    if (route.view === 'entry') {
      this.shown = null;
      this.missing = null;
      this.render();
      this.main.scrollTop = 0;
      await this.openEntry(route.key);
      return;
    }
    if (route.view !== 'thread') {
      this.shown = null;
      this.missing = null;
      this.render();
      this.main.scrollTop = 0;
      return;
    }
    this.sel = route.number;
    const known = this.threads.get(route.number);
    this.shown = known ? { thread: known, page: null, people: [], comments: [], events: [], truncated: false } : null;
    // The rule reads the list's copy before the first draw. A page shown full screen waits for its page rather than
    // drawing the thread view under it first, so Back to the entry a link opened never flashes the thread view.
    this.pageFull = this.fullFor(known?.main);
    const drawn = !this.pageFull;
    if (drawn) {
      this.render();
      this.main.scrollTop = 0;
    }
    try {
      await this.loadThread(route.number);
    } catch (error) {
      this.fail(error, "The thread didn't load.");
      return;
    }
    if (this.route.view === 'thread' && this.route.number === route.number) {
      if (this.member && this.missing === route.number && (await this.tryPublic(route))) return;
      this.pageFull = this.fullFor(this.shown?.thread.main);
      this.keepScroll = drawn;
      this.render();
      if (!drawn) this.main.scrollTop = 0;
    }
  }

  /**
   * Whether the page fills the window for the history entry shown: its own choice, else `?full` or a page thread
   * (site/app/page-view.js).
   * @param {string | undefined} main the thread's main section, when it is known
   */
  fullFor(main) {
    return pageFull({ full: new URLSearchParams(location.search).has('full'), state: readPageState(history.state), main });
  }

  /**
   * The browser's back and forward. An entry that names the thread already shown differs from it only in full screen
   * or the thread view, so the thread is drawn again by the rule with nothing reloaded, its page's frame kept and what
   * was typed in it with it; any other entry is gone to. The public view never goes, since it has no sign-in to load
   * with, and the only entries it makes are its own thread's.
   */
  onPop() {
    const route = routeOf(location);
    if (route.view === 'public-collection' && this.route.view === 'public-collection') {
      void this.openPublicCollection(route);
      return;
    }
    if (!this.pub.hidden && this.publicShown) {
      const address = this.publicAddress;
      const same =
        (route.view === 'thread' && route.number === this.publicShown.thread.number) ||
        (route.view === 'shared' && address !== null && 'shareKey' in address && address.shareKey === route.shareKey);
      if (same) {
        this.pageFull = this.fullFor(this.publicShown?.thread.main);
        this.renderPublic();
        return;
      }
    } else if (this.route.view === 'thread' && this.shown) {
      const thread = this.shown.thread;
      if ((route.view === 'thread' && route.number === thread.number) || (route.view === 'shared' && thread.shareKey === route.shareKey)) {
        this.closeOverlay();
        this.pageFull = this.fullFor(thread.main);
        this.keepScroll = true;
        this.render();
        return;
      }
    }
    void this.go(route, false);
  }

  /**
   * Leaves full screen for the thread, as a step of its own so the browser's Back returns to the page: the same
   * address without `?full`, marked as made on top of the page (`back`). Both views' Thread and Esc call it.
   */
  showThread() {
    const url = new URL(location.href);
    url.searchParams.delete('full');
    const walk = readPageState(history.state)?.collection;
    history.pushState(/** @type {PageState} */ ({ page: 'thread', back: true, ...(walk === undefined ? {} : { collection: walk }) }), '', `${url.pathname}${url.search}${url.hash}`);
    this.pageFull = false;
    this.redrawPage();
  }

  /**
   * Fills the window with the page: back to the entry Thread made on top of it, which the browser's back draws
   * (`onPop`), or the choice kept in this entry, so going back and forth never grows the history and a reload keeps
   * what he chose.
   */
  showFull() {
    if (readPageState(history.state)?.back) {
      history.back();
      return;
    }
    const walk = readPageState(history.state)?.collection;
    history.replaceState(/** @type {PageState} */ ({ page: 'full', ...(walk === undefined ? {} : { collection: walk }) }), '', location.href);
    this.pageFull = true;
    this.redrawPage();
  }

  /** Draws the thread shown again after its page went in or out of full screen: the public view, or his own. */
  redrawPage() {
    if (!this.pub.hidden) {
      this.renderPublic();
      return;
    }
    this.keepScroll = true;
    this.render();
  }

  /** @param {number} number */
  openThread(number) {
    void this.go({ view: 'thread', number });
  }

  /** Reads an entry for its page, and draws it again while it is still the one shown. @param {string} key */
  async openEntry(key) {
    if (kindOf(key) === null) return;
    try {
      await this.loadEntry(key);
    } catch (error) {
      this.fail(error, "The page didn't load.");
      return;
    }
    if (this.route.view === 'entry' && this.route.key === key) {
      this.keepScroll = true;
      this.render();
    }
  }

  back() {
    if (this.route.view === 'entry' || this.route.view === 'storylines') void this.go({ view: 'journal' });
    else if (this.route.view === 'storyline') void this.go({ view: 'storylines' });
    else if (this.route.view === 'person') void this.go({ view: 'people' });
    else if (this.route.view === 'collection') void this.go(this.member ? { view: 'today' } : { view: 'collections' });
    else if (this.from === 'collection' && this.fromCollection !== null) void this.go({ view: 'collection', number: this.fromCollection });
    else if (this.from === 'person' && this.fromPerson !== null) void this.go({ view: 'person', number: this.fromPerson });
    else if (this.from === 'meetings') void this.go({ view: 'meetings' });
    else if (this.from === 'events') void this.go({ view: 'events' });
    else if (this.from === 'asks') void this.go({ view: 'asks' });
    else if (this.from === 'distribution') void this.go({ view: 'distribution', product: this.roomProduct });
    else void this.go(this.from === 'today' ? { view: 'today' } : { view: 'list', tab: this.tab, only: this.only, space: this.space });
  }

  /**
   * Threads in a tab, in the chosen space, narrowed to one open status by `only`, in the tab's order (standing.js).
   * @param {Tab} tab
   * @param {Open | null} [only]
   */
  inTab(tab, only = null) {
    return ordered(
      tab,
      [...this.threads.values()].filter((thread) => shows(tab, only, thread.status) && (this.space === null || thread.space === this.space)),
    );
  }

  /** Threads where someone else had the last word (a person he invited, or a visitor), the most recent first. */
  waiting() {
    return [...this.threads.values()].filter((thread) => thread.waiting === true).sort((a, b) => b.activityAt.localeCompare(a.activityAt));
  }

  /**
   * New notes, newest first, but for one already waiting on him, for one person's answers to an ask (those are told
   * in Waiting on you while they are new, and once read, Mark read, they are read), and for an event, which Today's one
   * Events row and the Events room tell.
   */
  fresh() {
    const today = todayIn(Date.now());
    return [...this.threads.values()]
      .filter((thread) => thread.status === 'received' && !thread.waiting && !thread.event && answeredAsk(thread) === null && !isDue(thread.reminder ?? null, thread.status, today))
      .sort((a, b) => b.activityAt.localeCompare(a.activityAt));
  }

  /**
   * Threads whose reminder is due today in his zone, the longest due first, but for one waiting on him, which Waiting
   * on you already shows: a thread is on Today once, in the first section that takes it (Waiting, Due, New, Sat a week).
   */
  due() {
    const today = todayIn(Date.now());
    return byDue([...this.threads.values()].filter((thread) => !thread.waiting && isDue(thread.reminder ?? null, thread.status, today)));
  }

  /**
   * Open threads sorted into a tab that sat a week untouched, the longest first, but for one waiting on him, one with
   * a reminder, one whose summary waits on a condition (he set the day or the condition it comes back on, so it
   * isn't sitting forgotten) and an event, which the Events room keeps in view.
   */
  sat() {
    const cutoff = Date.now() - WEEK_MS;
    return [...this.threads.values()]
      .filter((thread) => (thread.status === 'act' || thread.status === 'discuss') && !thread.waiting && !thread.reminder && !thread.event && waitingOn(thread.summary) === '' && new Date(thread.activityAt).getTime() <= cutoff)
      .sort((a, b) => a.activityAt.localeCompare(b.activityAt));
  }

  /** An invited person's threads, those shared with them on their own, most recently active first. */
  mine() {
    return [...this.threads.values()].filter((thread) => !this.member || this.ownThreads.has(thread.number)).sort((a, b) => b.activityAt.localeCompare(a.activityAt) || b.number - a.number);
  }

  /**
   * The meetings the reader is in, coming soonest first and past newest first: his own every one but his events, an
   * invited person's those that mark them as in the room.
   */
  meetings() {
    // A dropped thread's meeting isn't happening, so it is in no list of meetings; an event is the Events room's.
    const theirs = [...this.threads.values()].filter(
      (thread) => thread.meeting && thread.status !== 'dropped' && !thread.event && (!this.member || thread.meeting.attendees.some((one) => one.you === true)),
    );
    return split(theirs, (thread) => thread.meeting ?? null, Date.now(), ZONE);
  }

  /** The threads J and K walk: an invited person's own, Today's, the meetings', the events', or the list's. */
  walk() {
    if (this.from === 'collection') return this.walking !== null && this.walking.number === this.fromCollection ? this.walking.threads : [];
    if (this.from === 'asks' && !this.member) return this.asks.map((ask) => ask.number);
    if (this.from === 'meetings') {
      const { coming, past } = this.meetings();
      return [...coming, ...past].map((thread) => thread.number);
    }
    if (this.from === 'events' && (!this.member || this.eventsShared)) return this.eventOrder();
    if (this.member) return this.mine().map((thread) => thread.number);
    if (this.from === 'person' && this.person) return this.person.threads.map((thread) => thread.number);
    if (this.from !== 'today') return this.inTab(this.tab, this.only).map((thread) => thread.number);
    const seen = new Set();
    // Today's rows as drawn: a folded group of new answers is its ask, so the walk never lands on a thread with no row.
    return [
      ...this.folded().map((entry) => entry.number),
      ...this.due().map((thread) => thread.number),
      ...this.fresh().map((thread) => thread.number),
      ...this.sat().map((thread) => thread.number),
    ].filter((number) =>
      seen.has(number) ? false : (seen.add(number), true),
    );
  }

  /** The thread a key acts on: the open one, or the selected row. */
  target() {
    if (this.route.view === 'thread') return this.shown?.thread ?? null;
    if (this.inJournal() || this.route.view === 'collections' || this.route.view === 'collection' || this.route.view === 'distribution' || this.route.view === 'events') return null;
    if (this.route.view === 'people' || this.route.view === 'person' || this.route.view === 'meetings' || this.route.view === 'asks') return this.route.view === 'meetings' && this.sel !== null ? (this.threads.get(this.sel) ?? null) : null;
    // A folded row is several people's answers, so the moves have nothing to act on; Enter opens the ask.
    if (this.route.view === 'today' && this.sel !== null && this.folded().some((entry) => entry.kind === 'fold' && entry.number === this.sel)) return null;
    return this.sel === null ? null : (this.threads.get(this.sel) ?? null);
  }

  /** @param {number} by */
  step(by) {
    if (
      this.route.view === 'people' ||
      this.route.view === 'person' ||
      this.route.view === 'asks' ||
      this.route.view === 'collections' ||
      this.route.view === 'collection' ||
      this.route.view === 'distribution' ||
      this.inJournal()
    ) {
      return;
    }
    if (this.route.view === 'meetings') this.from = 'meetings';
    if (this.route.view === 'events') this.from = 'events';
    const list = this.walk();
    if (list.length === 0) return;
    if (this.route.view === 'thread') {
      const at = list.indexOf(this.route.number);
      const next = list[Math.max(0, Math.min(list.length - 1, at < 0 ? 0 : at + by))];
      if (next !== undefined && next !== this.route.number) this.openThread(next);
      return;
    }
    const at = this.sel === null ? -1 : list.indexOf(this.sel);
    this.sel = list[at < 0 ? 0 : Math.max(0, Math.min(list.length - 1, at + by))] ?? null;
    this.keepScroll = true;
    this.render();
  }

  render() {
    if (!this.loaded) return;
    this.lost.hidden = true;
    this.pub.hidden = true;
    this.publicShown = null;
    this.app.hidden = false;
    const scroll = this.main.scrollTop;
    // A box being typed in keeps its focus and its cursor across a redraw (a page saying where its words moved).
    const typing = document.activeElement;
    const kept = typing instanceof HTMLTextAreaElement && typing.id !== '' && this.main.contains(typing) ? { id: typing.id, from: typing.selectionStart, to: typing.selectionEnd } : null;

    this.renderNav();
    this.renderTabbar();
    if (this.route.view === 'thread') {
      const view = this.threadView();
      if (!keepFrame(this.main, view)) {
        this.main.replaceChildren(view);
        this.talk = freshTalk();
      }
      this.tellPage();
      this.placeCards();
      if (this.overlay === 'discussion') this.renderDiscussion();
      const thread = this.shown?.thread;
      document.title = thread ? `#${thread.number} ${titleOf(thread)} · Threads` : 'Threads';
      if (thread && location.pathname !== linkOf(thread)) history.replaceState(history.state, '', linkOf(thread));
    } else if (this.route.view === 'shared') {
      this.main.replaceChildren(this.goneView());
      document.title = 'Nothing here · Threads';
    } else if (this.route.view === 'people') {
      this.main.replaceChildren(this.peopleView());
      document.title = 'People · Threads';
    } else if (this.route.view === 'person') {
      this.main.replaceChildren(this.personView());
      const someone = this.person?.person;
      document.title = someone ? `${nameOf(someone)} · People · Threads` : 'People · Threads';
      if (someone && location.pathname !== personPath(someone)) history.replaceState(null, '', personPath(someone));
    } else if (this.route.view === 'asks') {
      this.main.replaceChildren(this.asksView());
      document.title = 'Asks · whysosuresh.com';
    } else if (this.route.view === 'collections') {
      this.main.replaceChildren(this.collectionsView());
      document.title = 'Collections · whysosuresh.com';
    } else if (this.route.view === 'collection') {
      this.main.replaceChildren(this.collectionView());
      const shown = this.collection?.collection;
      document.title = shown ? `${shown.name} · Collections` : 'Collections · whysosuresh.com';
      if (shown && shown.number === this.route.number && location.pathname !== collectionPath(shown)) history.replaceState(history.state, '', collectionPath(shown));
    } else if (this.route.view === 'events') {
      this.ensureSel();
      this.main.replaceChildren(this.eventsView());
      document.title = 'Events · whysosuresh.com';
    } else if (this.route.view === 'distribution') {
      this.main.replaceChildren(this.distributionView());
      document.title = `${PRODUCT_NAMES[this.route.product]} · Distribution`;
    } else if (this.route.view === 'journal') {
      this.main.replaceChildren(this.journalView());
      document.title = 'Journal · whysosuresh.com';
    } else if (this.route.view === 'entry') {
      this.main.replaceChildren(this.entryView());
      const title = this.entries.get(this.route.key)?.text.match(/^## (.+)$/m)?.[1];
      document.title = `${title ?? 'Journal'} · Journal`;
    } else if (this.route.view === 'storylines') {
      this.main.replaceChildren(this.storylinesView());
      // On a narrow screen the trail scrolls sideways; it opens on its newest days, where the news is.
      const box = this.main.querySelector('.j-trail-box');
      if (box instanceof HTMLElement) box.scrollLeft = box.scrollWidth;
      document.title = 'Storylines · Journal';
    } else if (this.route.view === 'storyline') {
      this.main.replaceChildren(this.storylineView());
      const slug = this.route.slug;
      document.title = `${this.trails.find((trail) => storylineSlug(trail.name) === slug)?.name ?? 'Storylines'} · Journal`;
    } else if (this.route.view === 'meetings') {
      this.ensureSel();
      this.main.replaceChildren(this.meetingsView());
      document.title = this.member ? 'Your meetings · whysosuresh.com' : 'Meetings · whysosuresh.com';
    } else if (this.route.view === 'list') {
      this.ensureSel();
      this.main.replaceChildren(this.listView());
      document.title = `${this.space === null ? 'Threads' : `${spaceLabel(this.space)} · Threads`} · whysosuresh.com`;
    } else {
      this.ensureSel();
      this.main.replaceChildren(this.member ? this.mineView() : this.todayView());
      document.title = this.member ? 'Shared with you · whysosuresh.com' : 'Today · whysosuresh.com';
    }
    if (this.keepScroll) this.main.scrollTop = scroll;
    this.keepScroll = false;
    const again = kept === null ? null : this.main.querySelector(`#${kept.id}`);
    if (kept !== null && again instanceof HTMLTextAreaElement && document.activeElement !== again) {
      again.focus({ preventScroll: true });
      again.setSelectionRange(kept.from, kept.to);
    }
    // So does a kept thread's row, which ⌥↑ and ⌥↓ move while it has the focus, whichever redraw took it away.
    if (this.keptFocus !== null && this.route.view === 'collection' && (document.activeElement === null || document.activeElement === document.body)) this.focusKept(this.keptFocus);
    const selected = this.main.querySelector('.t-row[aria-selected="true"], .ev-row[aria-selected="true"], .ev-past[aria-selected="true"]');
    if (selected && this.route.view !== 'thread') selected.scrollIntoView({ block: 'nearest' });
  }

  ensureSel() {
    const list = this.walk();
    if (this.sel === null || !list.includes(this.sel)) this.sel = list[0] ?? null;
  }

  /**
   * The menu down the left, as site/app/rail.js lays it out for whoever is signed in: its groups of rooms, then its
   * sections, each a button that folds it, then the foot.
   */
  renderNav() {
    const rail = this.member ? memberRail(this.memberRailInput()) : ownerRail(this.ownerRailInput());
    /** @type {HTMLElement[]} */
    const parts = rail.groups.map((rows) => el('div', { class: 't-nav-group' }, rows.map(navRow)));
    for (const section of rail.sections) {
      parts.push(
        el('button', { type: 'button', class: 't-nav-sec', 'data-act': 'section', 'data-section': section.id, 'aria-expanded': String(!section.folded), 'aria-controls': `rail-${section.id}` }, [
          section.label,
          icon('chev'),
        ]),
        el('div', { class: 't-nav-group', id: `rail-${section.id}` }, section.rows.map(navRow)),
      );
    }
    this.nav.replaceChildren(...parts);
    this.foot = rail.foot;
    this.drawFoot();
  }

  /** Where the reader is, as the menu reads it: the journal's every view is one. @returns {import('./rail.js').Here} */
  railHere() {
    const route = this.route;
    return {
      view: this.inJournal() ? 'journal' : route.view,
      number: 'number' in route && typeof route.number === 'number' ? route.number : null,
      space: route.view === 'list' ? this.space : null,
    };
  }

  /** What his menu counts. @returns {import('./rail.js').OwnerInput} */
  ownerRailInput() {
    /** @type {Record<string, number>} */
    const spaces = {};
    for (const thread of this.threads.values()) if (isOpen(thread) && thread.space !== null) spaces[thread.space] = (spaces[thread.space] ?? 0) + 1;
    const waitingRooms = this.distributionWaiting();
    const needs = EV.needs(this.eventLayout());
    const eventNeeds = needs.apply + needs.answer;
    return {
      here: this.railHere(),
      tab: this.tab,
      only: this.only,
      today: this.folded().length + this.due().length + this.fresh().length + this.sat().length + waitingRooms.length + this.eventsRows().length,
      waiting: waitingRooms.reduce((sum, room) => sum + room.acts.length, 0),
      events: eventNeeds,
      meetings: this.meetings().coming.length,
      asks: this.asks.filter((ask) => ask.state !== 'closed').length,
      people: folded(this.people).live.length,
      collections: this.collectionsCount,
      spaces,
      // Only the pinned ones sit in the menu; every other is a search away in the room, so the menu stays short at hundreds.
      pinned: this.pins.map((one) => ({ number: one.number, name: one.name, threads: one.threads, href: collectionPath(one) })),
      folded: this.foldedSections,
    };
  }

  /** What an invited reader's menu shows. @returns {import('./rail.js').MemberInput} */
  memberRailInput() {
    return {
      here: this.railHere(),
      name: this.myName,
      email: this.me,
      shared: this.threads.size,
      meetings: this.meetings().coming.length,
      events: this.eventsShared ? EV.needs(this.eventLayout()).apply : null,
      collections: this.sharedCollections.map((one) => ({ number: one.number, name: one.name, threads: one.threads, href: collectionPath(one) })),
      threads: this.mine().map((thread) => ({ number: thread.number, status: thread.status, title: titleOf(thread), href: threadPath(thread) })),
      folded: this.foldedSections,
    };
  }

  /** Folds a section of the menu, or opens it again, and keeps that in this browser. @param {string} id */
  foldSection(id) {
    this.foldedSections = toggled(this.foldedSections, id);
    keepFolded(this.foldedSections);
    this.renderNav();
    const button = this.nav.querySelector(`[data-section="${id}"]`);
    if (button instanceof HTMLElement) button.focus();
  }

  /** The account menu above the menu's foot: who is signed in, then Your photo (his alone) and Keyboard shortcuts. */
  openAccount() {
    const foot = this.foot;
    if (foot === null) return;
    const rows = [
      ...(this.member ? [] : [this.pushRow('t-menu-row')]),
      ...(this.member ? [] : [el('button', { type: 'button', class: 't-menu-row', 'data-act': 'photo' }, [icon('photo'), RAIL_WORDS.photo])]),
      el('button', { type: 'button', class: 't-menu-row', 'data-act': 'keys' }, [icon('keys'), RAIL_WORDS.keys, kbd('?')]),
    ];
    this.openOverlay('account', RAIL_WORDS.account, 'menu', [el('div', { class: 't-menu-head' }, [el('b', {}, [foot.name]), el('small', {}, [foot.detail])]), el('div', { class: 't-menu-list' }, rows)]);
    rows[0]?.focus();
    if (!this.member) void this.readPush();
  }

  /**
   * The Notifications row, in the account menu or More on a phone: On or Off for this device, which opens its sheet.
   * @param {string} kind its class, the menu's row or More's pick
   */
  pushRow(kind) {
    const on = this.push.state === 'on';
    return el('button', { type: 'button', class: kind, 'data-act': 'push' }, [
      icon('bell'),
      PUSH_WORDS.row,
      el('span', { class: 't-push-state', 'data-on': String(on) }, [this.push.state === 'checking' ? '' : on ? 'On' : 'Off']),
    ]);
  }

  /**
   * How this device stands, from the browser alone (it registers nothing): an iPhone in Safari can't get pushes until
   * the site is on its Home Screen; a browser without them can't at all; blocked; on while it holds a subscription.
   */
  async readPush() {
    const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const standalone = matchMedia('(display-mode: standalone)').matches || /** @type {{ standalone?: boolean }} */ (navigator).standalone === true;
    const before = this.push.state;
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !('Notification' in window)) this.push.state = ios && !standalone ? 'safari' : 'unsupported';
    else if (Notification.permission === 'denied') this.push.state = 'blocked';
    else {
      const registration = await navigator.serviceWorker.getRegistration('/');
      const subscription = await registration?.pushManager.getSubscription();
      this.push.state = subscription ? 'on' : 'off';
      if (registration) this.pushRegistration = registration;
    }
    if (before !== this.push.state) this.redrawPushRow();
  }

  /** Puts the row's On or Off right where the menu or the sheet is open. */
  redrawPushRow() {
    for (const row of this.dialog.querySelectorAll('[data-act="push"]')) {
      if (row instanceof HTMLElement) row.replaceWith(this.pushRow(row.className));
    }
    if (this.overlay === 'push') this.renderPush();
  }

  /**
   * Opens the sheet: reads the device, and when it can be turned on, registers the service worker and fetches the
   * site's key now, so Turn on asks the browser at once, inside his tap, as an iPhone requires.
   */
  async openPush() {
    this.push.problem = '';
    this.renderPush();
    await this.readPush();
    if (this.push.state !== 'off' && this.push.state !== 'on') return;
    try {
      this.pushRegistration = await navigator.serviceWorker.register('/sw.js', { scope: '/' });
      const subscription = await this.pushRegistration.pushManager.getSubscription();
      if (subscription) {
        // On means the Worker has it too: sending it again is harmless, and says since when.
        this.push.since = await pushOn(subscription.toJSON());
        this.push.state = 'on';
      } else this.pushPublicKey = await pushKey();
    } catch (error) {
      this.fail(error, 'This device couldn’t be read.');
    }
    if (this.overlay === 'push') this.renderPush();
  }

  /** The sheet, as this device stands. */
  renderPush() {
    const state = this.push.state;
    /** @param {readonly string[]} list @param {boolean} [share] */
    const steps = (list, share = false) =>
      el('ol', { class: 't-push-steps' }, list.map((step, i) => el('li', {}, i === 0 && share ? ['Tap ', icon('share'), ' ', step] : [step])));
    const due = this.due().map((thread) => titleOf(thread));
    const sample = morningPush(due.length > 0 ? due : [PUSH_WORDS.sampleTitle]);
    const banner = [
      el('span', { class: 't-push-lbl' }, [PUSH_WORDS.arrives]),
      el('div', { class: 't-push-banner', 'aria-label': PUSH_WORDS.arrives }, [
        el('img', { src: '/img/icon-192.png', alt: '' }),
        el('b', {}, [sample.title]),
        el('small', {}, ['7:45 AM']),
        el('span', {}, [sample.lines.join(' · ')]),
      ]),
    ];
    const busy = this.push.busy ? { disabled: '' } : {};
    /** @type {(Node | string)[]} */
    const body = [];
    if (state === 'checking') body.push(el('p', {}, [PUSH_WORDS.checking]));
    if (state === 'safari') body.push(el('p', {}, [PUSH_WORDS.safari]), steps(PUSH_WORDS.safariSteps, true), el('p', { class: 't-note' }, [PUSH_WORDS.safariNote]));
    if (state === 'unsupported') body.push(el('p', {}, [PUSH_WORDS.unsupported]));
    if (state === 'blocked') {
      const phone = /iPhone|iPad|iPod/.test(navigator.userAgent);
      body.push(el('p', {}, [PUSH_WORDS.blocked]), phone ? steps(PUSH_WORDS.blockedSteps) : el('p', {}, [PUSH_WORDS.blockedMac]));
    }
    if (state === 'off') {
      body.push(
        el('p', {}, [PUSH_WORDS.off]),
        ...banner,
        el('p', { class: 't-note' }, [PUSH_WORDS.offNote]),
        el('div', { class: 't-push-acts' }, [el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': 'push-on', ...busy }, [PUSH_WORDS.turnOn])]),
        el('p', { class: 't-note' }, [PUSH_WORDS.allowNote]),
      );
    }
    if (state === 'on') {
      const since = this.push.since === null ? '' : reminderDay(todayIn(Date.parse(this.push.since)), todayIn(Date.now()), LOCALE);
      body.push(
        el('p', {}, [since === '' ? PUSH_WORDS.off : PUSH_WORDS.on(since)]),
        ...banner,
        el('div', { class: 't-push-acts' }, [
          el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': 'push-test', ...busy }, [PUSH_WORDS.test]),
          el('button', { type: 'button', class: 't-btn', 'data-act': 'push-off', ...busy }, [PUSH_WORDS.turnOff]),
        ]),
      );
    }
    if (this.push.problem !== '') body.push(el('p', { class: 't-err', role: 'alert' }, [this.push.problem]));
    this.openOverlay('push', PUSH_WORDS.title, 'narrow', [this.sheetHead(PUSH_WORDS.title), el('div', { class: 't-push-body' }, body)]);
  }

  /** The site's key as the browser wants it: bytes. @param {string} key */
  static keyBytes(key) {
    const plain = key.replace(/-/g, '+').replace(/_/g, '/');
    return Uint8Array.from(atob(plain.padEnd(Math.ceil(plain.length / 4) * 4, '=')), (char) => char.charCodeAt(0));
  }

  /** Turn on: the browser asks first, inside his tap; then the Worker keeps the subscription. */
  async turnPushOn() {
    const registration = this.pushRegistration;
    const key = this.pushPublicKey;
    if (!registration || key === null || this.push.busy) return;
    const asked = registration.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: Threads.keyBytes(key) });
    this.push.busy = true;
    this.push.problem = '';
    this.renderPush();
    /** @type {PushSubscription} */
    let subscription;
    try {
      subscription = await asked;
    } catch {
      this.push.busy = false;
      this.push.state = Notification.permission === 'denied' ? 'blocked' : 'off';
      // A tap that wasn't allowed says so in its own state; a browser that failed to subscribe says it here.
      this.push.problem = this.push.state === 'off' ? PUSH_WORDS.couldNot : '';
      this.renderPush();
      return;
    }
    try {
      this.push.since = await pushOn(subscription.toJSON());
    } catch (error) {
      await subscription.unsubscribe();
      this.push.busy = false;
      this.renderPush();
      this.fail(error, 'Reminders weren’t turned on.');
      return;
    }
    this.push.busy = false;
    this.push.state = 'on';
    this.renderPush();
    this.say(PUSH_WORDS.turnedOn, null);
  }

  /** Turn off: the Worker forgets this device, then the browser drops its subscription. */
  async turnPushOff() {
    const subscription = await this.pushRegistration?.pushManager.getSubscription();
    this.push.busy = true;
    this.renderPush();
    try {
      if (subscription) {
        await pushOff(subscription.endpoint);
        await subscription.unsubscribe();
      }
      this.pushPublicKey = await pushKey();
    } catch (error) {
      this.push.busy = false;
      this.renderPush();
      this.fail(error, 'Reminders weren’t turned off.');
      return;
    }
    this.push.busy = false;
    this.push.state = 'off';
    this.push.since = null;
    this.renderPush();
    this.say(PUSH_WORDS.turnedOff, null);
  }

  /** Send a test to this device; one its push service says is gone is off now, and says so. */
  async testPush() {
    const subscription = await this.pushRegistration?.pushManager.getSubscription();
    if (!subscription || this.push.busy) return;
    this.push.busy = true;
    this.push.problem = '';
    this.renderPush();
    try {
      await pushTest(subscription.endpoint);
      this.say(PUSH_WORDS.tested, null);
    } catch (error) {
      if (error instanceof Failed && error.message === 'gone') {
        await subscription.unsubscribe();
        this.push.state = 'off';
        this.push.problem = PUSH_WORDS.gone;
        this.pushPublicKey = await pushKey().catch(() => null);
      } else if (error instanceof Failed && error.message === 'push-failed') {
        const detail = error.detail;
        const status = typeof detail === 'object' && detail !== null && 'status' in detail && typeof detail.status === 'number' ? detail.status : 0;
        this.push.problem = PUSH_WORDS.failed(status);
      } else this.fail(error, 'The test wasn’t sent.');
    }
    this.push.busy = false;
    this.renderPush();
  }

  renderTabbar() {
    const view = this.route.view === 'person' ? 'people' : this.route.view === 'collection' ? 'collections' : this.inJournal() ? 'journal' : this.route.view;
    for (const button of this.tabbar.querySelectorAll('[data-go], [data-act="more"]')) {
      if (!(button instanceof HTMLElement)) continue;
      // Every room but Today and Threads sits under More on his bar, so More is where he is when he is in any of them.
      const current = button.dataset.act === 'more' ? MORE_ROOMS.some((room) => room.go === view) : button.dataset.go === view;
      if (current) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    }
  }

  /**
   * The rooms that don't fit on his phone's bar, in a sheet, in the menu's order (`MORE_ROOMS`); and his photo, whose
   * sheet the menu's account menu opens where there is a menu.
   */
  openMore() {
    const picks = [
      ...MORE_ROOMS.map((room) => el('a', { class: 't-pick', href: room.href, 'data-go': room.go }, [icon(room.icon), room.label])),
      el('button', { type: 'button', class: 't-pick t-pick-photo', 'data-act': 'photo' }, [avatar('owner', '', this.ownerPhoto), PHOTO_SHEET.title]),
      this.pushRow('t-pick'),
    ];
    this.openOverlay('more', 'More rooms', 'narrow', [this.sheetHead('More'), el('div', { class: 't-sheet-body' }, [el('div', { class: 't-pick-list' }, picks)])]);
    picks[0]?.focus();
  }

  /**
   * One thread as a row: its number, title, the line under it, its space, a tag saying where it stands (standing.js)
   * and when it last moved.
   * @param {Thread} thread
   * @param {string | Node} sub
   * @param {{ selectable?: boolean, quiet?: readonly Status[] }} [options] whether the row may show as selected (a
   *   person's page selects none), and the statuses whose tag the list around it already says, so it shows none
   */
  row(thread, sub, { selectable = true, quiet = [] } = {}) {
    const meta = el('span', { class: 't-row-meta' }, [...this.meetingChip(thread), el('span', { class: 't-chip' }, [spaceLabel(thread.space)])]);
    const tag = tagOf(thread, quiet);
    if (tag) meta.append(el('span', { class: 't-chip t-chip-status', 'data-status': tag.status }, [tag.words]));
    if ((thread.shared ?? 0) > 0) meta.append(el('span', { class: 't-people-mark', title: `Shared with ${thread.shared}` }, [icon('people'), String(thread.shared)]));
    meta.append(el('span', {}, [ago(thread.activityAt)]));
    const row = el('a', { class: 't-row', href: threadPath(thread), 'data-thread': String(thread.number), 'aria-selected': String(selectable && this.sel === thread.number) }, [
      el('span', { class: 't-num' }, [`#${thread.number}`]),
      el('span', { class: 't-row-main' }, [el('span', { class: 't-row-title' }, [...rowMark(thread), titleOf(thread)]), el('span', { class: 't-row-sub' }, [sub])]),
      meta,
    ]);
    return row;
  }

  /** A meeting's date on its row, solid while it is near and faint once it is past. @param {Thread} thread */
  meetingChip(thread) {
    const meeting = thread.meeting;
    if (!meeting) return [];
    return [el('span', { class: 't-chip t-chip-meet', 'data-when': stateOf(meeting, Date.now(), ZONE) }, [icon('cal'), chipWords(meeting, Date.now(), LOCALE, ZONE)])];
  }

  /**
   * A meeting as a room's row: its time today or its day where a number goes, the thread's title, then when and who.
   * @param {Thread} thread
   */
  meetingRow(thread) {
    const meeting = thread.meeting;
    if (!meeting) return this.row(thread, firstLine(thread));
    const now = Date.now();
    return el('a', { class: 't-row t-row-meet', href: threadPath(thread), 'data-thread': String(thread.number), 'data-when': stateOf(meeting, now, ZONE), 'aria-selected': String(this.sel === thread.number) }, [
      el('span', { class: 't-num t-meet-lead' }, [leadWords(meeting, now, LOCALE, ZONE)]),
      el('span', { class: 't-row-main' }, [
        el('span', { class: 't-row-title' }, [...rowMark(thread), titleOf(thread)]),
        el('span', { class: 't-row-sub' }, [el('span', { class: 't-row-when' }, [whenLine(meeting, now, LOCALE, ZONE)]), ` · ${withLine(meeting.attendees)}`]),
      ]),
      el('span', { class: 't-row-meta' }, [el('span', { class: 't-num' }, [`#${thread.number}`])]),
    ]);
  }

  /** What Today's next-meeting card takes: his meetings coming, and the events he goes to himself, soonest first. */
  cardMeetings() {
    const going = this.member ? [] : [...this.threads.values()].filter((thread) => thread.meeting && thread.status !== 'dropped' && EV.goingMyself(thread));
    return split([...this.meetings().coming, ...going], (thread) => thread.meeting ?? null, Date.now(), ZONE).coming;
  }

  /**
   * The next meeting as a card, which opens its thread; none when nothing is coming.
   * @param {string} label
   */
  nextMeetingCard(label) {
    const next = this.cardMeetings()[0];
    const meeting = next?.meeting;
    if (!next || !meeting) return [];
    const { head, rest } = cardLines(meeting, titleOf(next), Date.now(), LOCALE, ZONE);
    return [
      el('a', { class: 't-card', href: threadPath(next), 'data-thread': String(next.number) }, [
        el('span', { class: 't-card-lbl' }, [label]),
        el('span', { class: 't-card-big' }, [head]),
        el('span', { class: 't-card-sm' }, [`${rest} · ${withLine(meeting.attendees)}`]),
      ]),
    ];
  }

  /**
   * The Asks room: his links that ask a few questions, each person who answers one a thread of their own. Drafts first,
   * "Ready for you to open", because only he puts one before strangers; then every link, open ones first, each with
   * Copy link and Close, and closed ones with Open again. A row opens the ask's own thread.
   */
  asksView() {
    const drafts = this.asks.filter((ask) => ask.state === 'draft');
    const links = this.asks.filter((ask) => ask.state !== 'draft').sort((a, b) => Number(b.state === 'open') - Number(a.state === 'open') || b.number - a.number);
    /** @param {string} title @param {Ask[]} list @param {string} hint @param {string} empty */
    const section = (title, list, hint, empty) =>
      el('section', { class: 't-section' }, [
        el('div', { class: 't-section-head' }, [el('h2', {}, [title]), el('span', { class: 't-n' }, [String(list.length)]), el('span', { class: 't-hint' }, [hint])]),
        el('div', { class: 't-list' }, list.length > 0 ? list.map((ask) => this.askRow(ask)) : [el('div', { class: 't-empty' }, [empty])]),
      ]);
    return el('div', { class: 't-wrap' }, [
      el('div', { class: 't-head' }, [
        el('div', {}, [el('h1', {}, ['Asks']), el('p', {}, ['One link you hand to many people. Each person who answers becomes a thread of their own, and nobody sees anyone else’s answers.'])]),
      ]),
      ...(this.asksFailed
        ? [el('div', { class: 't-list' }, [el('div', { class: 't-empty', role: 'status' }, ["The asks didn't load. Check your connection, then open Asks again."])])]
        : !this.asksLoaded
          ? [el('div', { class: 't-list' }, [el('div', { class: 't-empty' }, ['Loading…'])])]
          : [
              ...(drafts.length > 0 ? [section('Ready for you to open', drafts, DRAFTS_HINT, '')] : []),
              section('Links', links, 'open first, then closed', 'No asks yet. Ask Claude to make one: “make a form for today’s demo”.'),
            ]),
    ]);
  }

  /**
   * One ask as a row: its title (which opens its thread), its link, how many answered and when last, its state, the
   * Send a note topic that opens it, and what he can do with it now.
   * @param {Ask} ask
   */
  askRow(ask) {
    const topic = topicLine(ask.topic);
    const acts =
      ask.state === 'draft'
        ? [el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': 'ask-open', 'data-number': String(ask.number) }, ['Open'])]
        : ask.state === 'open'
          ? [
              el('button', { type: 'button', class: 't-btn', 'data-act': 'ask-copy', 'data-slug': ask.slug }, [icon('link'), 'Copy link']),
              el('button', { type: 'button', class: 't-btn', 'data-act': 'ask-close', 'data-number': String(ask.number) }, ['Close']),
            ]
          : [el('button', { type: 'button', class: 't-btn', 'data-act': 'ask-open', 'data-number': String(ask.number) }, ['Open again'])];
    return el('div', { class: 't-ask-row', 'data-state': ask.state }, [
      el('a', { class: 't-ask-main', href: `/threads/${ask.number}`, 'data-thread': String(ask.number) }, [
        el('span', { class: 't-row-title' }, [el('span', { class: 't-num' }, [`#${ask.number}`]), ' ', ask.title ?? ask.slug]),
        el('span', { class: 't-ask-sub' }, [
          el('span', { class: 't-ask-link' }, [askShown(location.origin, ask.slug)]),
          el('span', {}, [countLine(ask, ask.lastAnsweredAt === null ? null : ago(ask.lastAnsweredAt))]),
        ]),
      ]),
      el('span', { class: 't-ask-chips' }, [el('span', { class: 't-chip t-ask-state', 'data-state': ask.state }, [stateWords(ask.state)]), ...(topic ? [el('span', { class: 't-chip' }, [topic])] : [])]),
      el('span', { class: 't-ask-acts' }, acts),
    ]);
  }

  /**
   * An ask's own thread's strip, under its byline: its state, its link, and Copy link with Close, or Open (Open again
   * once closed). His alone.
   * @param {Thread} thread
   */
  askStrip(thread) {
    const ask = askOf(thread);
    if (!ask || this.member) return [];
    const acts =
      ask.state === 'open'
        ? [
            el('button', { type: 'button', class: 't-btn', 'data-act': 'ask-copy', 'data-slug': ask.slug }, [icon('link'), 'Copy link']),
            el('button', { type: 'button', class: 't-btn', 'data-act': 'ask-close', 'data-number': String(thread.number) }, ['Close']),
          ]
        : [el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': 'ask-open', 'data-number': String(thread.number) }, [ask.state === 'draft' ? 'Open' : 'Open again'])];
    return [
      el('div', { class: 't-ask-strip', 'data-state': ask.state }, [
        icon('ask'),
        el('span', { class: 't-chip t-ask-state', 'data-state': ask.state }, [stateWords(ask.state)]),
        el('span', { class: 't-ask-link' }, [askShown(location.origin, ask.slug)]),
        el('span', { class: 't-grow' }),
        ...acts,
      ]),
    ];
  }

  /**
   * Who answered an ask, above its page: each person a link to their own thread, new answers first, then the newest;
   * eight until "Show all", which lists everyone in a box of its own with a filter by name. Mark read ends the wait on
   * every new one at once.
   * @param {Thread} thread
   */
  answeredSection(thread) {
    const ask = askOf(thread);
    if (!ask || this.member || !this.shown) return [];
    const all = this.shown.answeredBy ?? [];
    const fresh = all.filter((one) => one.waiting).length;
    const many = all.length > FIRST_ANSWERERS;
    return [
      el('section', { class: 't-answered', 'aria-label': 'Answered by' }, [
        el('div', { class: 't-answered-head' }, [
          el('h2', {}, ['Answered by']),
          el('span', { class: 't-hint' }, [answeredHead(all)]),
          el('span', { class: 't-grow' }),
          ...(fresh > 0 ? [el('button', { type: 'button', class: 't-btn', 'data-act': 'ask-read', 'data-number': String(thread.number) }, [markReadLabel(fresh) ?? ''])] : []),
        ]),
        ...(this.answeredAll && many
          ? [
              el('div', { class: 't-answered-find' }, [
                el('input', { class: 't-field', id: 'answered-find', type: 'search', placeholder: 'Find a name', 'aria-label': 'Find a name', autocomplete: 'off', value: this.answeredQuery }),
              ]),
            ]
          : []),
        el('div', { class: 't-answered-list', 'data-answered-list': '', 'data-all': String(this.answeredAll && many) }, this.answeredRows(all, ask.state)),
        ...(many
          ? [el('button', { type: 'button', class: 't-answered-more', 'data-act': this.answeredAll ? 'answered-less' : 'answered-all' }, [this.answeredAll ? 'Show fewer' : `Show all ${all.length}`])]
          : []),
      ]),
    ];
  }

  /**
   * Answered by's rows as they show now: everyone (filtered by the name typed) once "Show all" is pressed, else eight.
   * @param {Answerer[]} all
   * @param {'draft' | 'open' | 'closed'} state
   */
  answeredRows(all, state) {
    if (all.length === 0) return [el('div', { class: 't-empty' }, [nobodyLine(state)])];
    const shown = this.answeredAll ? answerersShown(all, this.answeredQuery) : answerersShown(all, '').slice(0, FIRST_ANSWERERS);
    if (shown.length === 0) return [el('div', { class: 't-empty' }, ['Nobody by that name.'])];
    return shown.map((one) =>
      el('a', { class: 't-answered-row', href: `/threads/${one.number}`, 'data-thread': String(one.number), ...(one.waiting ? { 'data-new': '' } : {}) }, [
        avatar('visitor', one.name ?? ''),
        el('span', { class: 't-answered-who' }, [el('span', { class: 't-num' }, [`#${one.number}`]), ' ', answererName(one), ...(one.waiting ? [el('span', { class: 't-chip' }, ['new'])] : [])]),
        el('time', { datetime: one.at }, [agoWords(ago(one.at))]),
      ]),
    );
  }

  /** The Meetings room: his every meeting, or an invited person's own, coming soonest first, then past. */
  meetingsView() {
    const { coming, past } = this.meetings();
    /** @param {string} title @param {Thread[]} list @param {string} hint @param {string} empty */
    const section = (title, list, hint, empty) =>
      el('section', { class: 't-section' }, [
        el('div', { class: 't-section-head' }, [el('h2', {}, [title]), el('span', { class: 't-n' }, [String(list.length)]), el('span', { class: 't-hint' }, [hint])]),
        el('div', { class: 't-list' }, list.length > 0 ? list.map((thread) => this.meetingRow(thread)) : [el('div', { class: 't-empty' }, [empty])]),
      ]);
    return el('div', { class: 't-wrap' }, [
      el('div', { class: 't-head' }, [
        el('div', {}, [
          el('h1', {}, [this.member ? 'Your meetings' : 'Meetings']),
          el('p', {}, [this.member ? 'Only the meetings Suresh has with you, in your own time.' : 'What’s coming up, and what each one decided. A meeting opens its thread.']),
        ]),
      ]),
      section('Coming up', coming, 'soonest first', this.member ? 'No meeting with Suresh yet.' : 'Nothing booked. Press B on a thread to make it a meeting.'),
      ...(past.length > 0 ? [section('Past', past, 'newest first', '')] : []),
    ]);
  }

  /** A thread as the Events room holds it: from his list, or for an invited person from the room itself. @param {number} number */
  eventThread(number) {
    return this.member ? this.guestEvents.get(number) : this.threads.get(number);
  }

  /** The event a thread is, as the reader sees it, or null. @param {number} number */
  eventAt(number) {
    return this.eventThread(number)?.event ?? null;
  }

  /**
   * Every thread that is an event, as site/app/events.js reads one: its meeting's when, length and where, its event,
   * and his pick from the room's call (none until it answers, or for an event outside his Events collection).
   * @returns {import('./events.js').EventThread[]}
   */
  eventThreads() {
    return [...(this.member ? this.guestEvents : this.threads).values()].flatMap((thread) => {
      const event = thread.event ?? null;
      if (event === null) return [];
      const meeting = thread.meeting ? { when: thread.meeting.when, minutes: thread.meeting.minutes, where: thread.meeting.where } : null;
      return [{ number: thread.number, title: thread.title, status: thread.status, summary: thread.summary, meeting, event, rank: this.eventRanks.get(thread.number) ?? null }];
    });
  }

  /** The room's layout now, in his zone. */
  eventLayout() {
    return EV.layout(this.eventThreads(), Date.now());
  }

  /** The past events nobody answered, on a thread still open: "Did anyone go?", which is his alone to say. @param {import('./events.js').Layout} room */
  unansweredEvents(room) {
    if (this.member) return [];
    return room.unanswered.filter((thread) => thread.status !== 'done' && thread.status !== 'dropped');
  }

  /**
   * The Upcoming tab as its strip and filter leave it: the days with the events they keep, and the undated ones.
   * @param {import('./events.js').Layout} room
   */
  eventsKept(room) {
    const keep = (/** @type {import('./events.js').EventThread} */ thread) => this.eventsFilter === 'all' || eventGroup(thread) === this.eventsFilter;
    const days = room.days.filter((day) => this.eventsDay === null || day.key === this.eventsDay).map((day) => ({ day, rows: day.events.filter(keep) }));
    return { days: days.filter((one) => one.rows.length > 0), undated: this.eventsDay === null ? room.undated.filter(keep) : [] };
  }

  /** The Past tab: the events someone went to, then those nobody did, newest first, one called off before its day among them. @param {import('./events.js').Layout} room */
  eventsDone(room) {
    // What nobody said of a past event is his to answer, so to anyone else it is neither gone to nor skipped yet.
    const unanswered = this.member ? room.unanswered : this.unansweredEvents(room);
    const done = [...room.off, ...room.past.filter((thread) => !unanswered.includes(thread))];
    return { went: done.filter((thread) => thread.event?.state === 'went'), skipped: done.filter((thread) => thread.event?.state !== 'went') };
  }

  /** The threads J and K walk in the room, as the tab shown lists them. */
  eventOrder() {
    const room = this.eventLayout();
    if (this.eventsTab === 'past') {
      const { went, skipped } = this.eventsDone(room);
      return [...went, ...skipped].map((thread) => thread.number);
    }
    const { days, undated } = this.eventsKept(room);
    const unanswered = this.eventsFilter === 'all' && this.eventsDay === null ? this.unansweredEvents(room) : [];
    return [...unanswered, ...days.flatMap((one) => one.rows), ...undated].map((thread) => thread.number);
  }

  /** The threads filed in Events with no state yet, as the room's call named them and the list still has them. */
  unsetEvents() {
    return this.eventsUnset.filter((one) => {
      const thread = this.threads.get(one.number);
      return thread !== undefined && !thread.event && thread.status !== 'done' && thread.status !== 'dropped';
    });
  }

  /**
   * The room's call again: his pick of each event and the threads in Events with no state yet. The events themselves
   * are on the threads, so the room draws from the list at once and the call only adds the picks.
   */
  async loadEvents() {
    try {
      const room = await eventsRoom();
      this.eventRanks = new Map(room.events.flatMap((one) => (one.rank === null ? [] : [[one.number, one.rank]])));
      this.eventsUnset = room.unset;
      this.eventsTeam = room.team ?? [];
      this.eventsCollection = room.collection;
      if (this.member) this.guestEvents = new Map(room.events.map((one) => [one.number, one]));
      this.eventsFailed = false;
    } catch (error) {
      this.eventsFailed = true;
      if (error instanceof SignedOut) this.fail(error, "Events didn't load.");
    }
    this.eventsLoaded = true;
    if (!this.loaded) return;
    // A redraw would take an open picker from him; the next change or visit draws it.
    if (this.route.view === 'events' && this.eventMenu === null) {
      this.keepScroll = true;
      this.render();
    } else if (this.member) this.renderNav();
  }

  /**
   * The Events room: the line that says what is next and what needs him, then Upcoming or Past. Upcoming is the two
   * weeks ahead as a strip of days that narrows the list, a filter, what still needs an answer or a state, and each
   * day's events, every one once. Past is what came of the rest.
   */
  eventsView() {
    const now = Date.now();
    const room = this.eventLayout();
    const { went, skipped } = this.eventsDone(room);
    const coming = [...room.days.flatMap((day) => day.events), ...room.undated];
    const past = this.eventsTab === 'past';
    /** @param {'upcoming' | 'past'} which @param {string} words */
    const tab = (which, words) => el('button', { type: 'button', 'data-act': 'events-tab', 'data-tab': which, 'aria-pressed': String(this.eventsTab === which) }, [words]);
    /** @type {Node[]} */
    const parts = [
      el('div', { class: 't-head ev-head' }, [
        el('div', {}, [
          el('h1', {}, ['Events']),
          // What nobody said of a past event is his to answer, so a person he shares the room with isn't asked.
          el('p', {}, [this.member && !this.eventsLoaded ? 'Loading…' : EV.headline(this.member ? { ...room, unanswered: [] } : room, now, LOCALE)]),
        ]),
        el('div', { class: 'ev-head-acts' }, [
          el('div', { class: 't-seg ev-tabs' }, [tab('upcoming', `Upcoming ${coming.length}`), tab('past', `Past ${went.length + skipped.length}`)]),
          ...(this.member || this.eventsCollection === null ? [] : [el('button', { type: 'button', class: 't-btn', 'data-act': 'events-share' }, [icon('people'), this.eventsTeam.length === 0 ? 'Share' : `Shared with ${this.eventsTeam.length}`])]),
        ]),
      ]),
    ];
    if (this.eventsFailed) parts.push(el('p', { class: 't-note' }, [this.member ? "Events didn't load. Reload to try again." : "Your picks didn't load. Reload to try again."]));
    parts.push(...(past ? this.eventsPastView(went, skipped) : this.eventsComingView(room, coming, now)));
    return el('div', { class: 't-wrap ev-room' }, parts);
  }

  /**
   * A section of the room: its name, how many, a word on what it is, and its rows in one card.
   * @param {string} title @param {number} n @param {string} hint @param {Node[]} body
   */
  eventSection(title, n, hint, body) {
    return el('section', { class: 't-section' }, [
      el('div', { class: 't-section-head' }, [el('h2', {}, [title]), el('span', { class: 't-n' }, [String(n)]), el('span', { class: 't-hint' }, [hint])]),
      el('div', { class: 'ev-card' }, body),
    ]);
  }

  /** The Upcoming tab. @param {import('./events.js').Layout} room @param {import('./events.js').EventThread[]} coming @param {number} now */
  eventsComingView(room, coming, now) {
    const whole = this.eventsFilter === 'all' && this.eventsDay === null;
    const unanswered = whole ? this.unansweredEvents(room) : [];
    const unset = whole ? this.unsetEvents() : [];
    const { days, undated } = this.eventsKept(room);
    const toApply = coming.filter((thread) => eventGroup(thread) === 'apply').length;
    const isIn = coming.filter((thread) => eventGroup(thread) === 'in').length;
    /** @param {'all' | 'apply' | 'in'} which @param {string} words @param {number} n */
    const filter = (which, words, n) => el('button', { type: 'button', class: 'ev-filter', 'data-act': 'events-filter', 'data-filter': which, 'aria-pressed': String(this.eventsFilter === which) }, [`${words} ${n}`]);
    /** @type {Node[]} */
    const parts = [
      el(
        'div',
        { class: 'ev-ahead' },
        EV.ahead(room, now).map((day, i) => {
          const date = new Date(`${day.key}T12:00:00Z`);
          /** @param {Intl.DateTimeFormatOptions} how */
          const said = (how) => new Intl.DateTimeFormat(LOCALE, { ...how, timeZone: 'UTC' }).format(date);
          const n = day.events.length;
          return el(
            'button',
            { type: 'button', 'data-act': 'events-day', 'data-day': day.key, 'aria-pressed': String(this.eventsDay === day.key), 'aria-label': `${EV.dayWords(day.key, now, LOCALE)}, ${n} event${n === 1 ? '' : 's'}`, ...(n === 0 ? { disabled: '' } : {}) },
            [
              el('span', {}, [i === 0 ? 'Today' : said({ weekday: 'short' })]),
              el('b', {}, [said({ day: 'numeric' })]),
              el('span', { class: 'ev-dots' }, day.events.slice(0, 5).map((thread) => el('i', { 'data-going': String(thread.event !== null && EV.standing(thread.event) === 'going') }))),
            ],
          );
        }),
      ),
      el('div', { class: 'ev-bar-row' }, [
        el('div', { class: 'ev-filters' }, [filter('all', 'All', coming.length), filter('apply', 'To apply', toApply), filter('in', 'Applied or going', isIn)]),
        el('div', { class: 'ev-key', 'aria-hidden': 'true' }, [el('span', {}, [el('i', { 'data-going': 'true' }), 'You’re going']), el('span', {}, [el('i', { 'data-going': 'false' }), 'Not yet'])]),
      ]),
    ];
    if (unanswered.length > 0) parts.push(this.eventSection('Did anyone go?', unanswered.length, 'past, and nobody said', unanswered.map((thread) => this.eventPastRow(thread, true))));
    if (unset.length > 0) {
      parts.push(
        this.eventSection(
          'In Events, not an event yet',
          unset.length,
          'filed but never given a state',
          unset.map((one) => {
            const thread = this.threads.get(one.number);
            return el('div', { class: 'ev-past' }, [
              el('span', { class: 'ev-time' }, ['No state']),
              el('div', { class: 'ev-main' }, [
                el('a', { class: 'ev-title t-row-link', href: thread ? threadPath(thread) : `/threads/${one.number}`, 'data-thread': String(one.number) }, [EV.eventTitle(thread?.title ?? one.title)]),
                el('span', { class: 'ev-sub' }, ['Not on any day until it has a state']),
              ]),
              el('div', { class: 'ev-next' }, [this.stateButton(one.number, 'Make it an event')]),
            ]);
          }),
        ),
      );
    }
    for (const { day, rows } of days) parts.push(this.eventDay(day, rows, now));
    if (undated.length > 0) parts.push(this.eventSection('No date yet', undated.length, 'by your pick', undated.map((thread) => this.eventRow(thread, null, now))));
    if (days.length === 0 && undated.length === 0) {
      parts.push(el('div', { class: 't-list' }, [el('div', { class: 't-empty' }, [coming.length === 0 ? (this.member ? 'Nothing coming up.' : 'Nothing coming up. The sync adds events as it finds them.') : 'Nothing here. Pick another day, or All.'])]));
    }
    return parts;
  }

  /** The Past tab: what someone went to with what came of it, then what nobody did. @param {import('./events.js').EventThread[]} went @param {import('./events.js').EventThread[]} skipped */
  eventsPastView(went, skipped) {
    if (went.length + skipped.length === 0) return [el('div', { class: 't-list' }, [el('div', { class: 't-empty' }, ['Nothing in the last 90 days.'])])];
    return [
      ...(went.length > 0 ? [this.eventSection('Went', went.length, `last ${EV.PAST_DAYS} days, newest first`, went.map((thread) => this.eventPastRow(thread, false)))] : []),
      ...(skipped.length > 0 ? [this.eventSection('Skipped', skipped.length, '', skipped.map((thread) => this.eventPastRow(thread, false)))] : []),
    ];
  }

  /**
   * A day coming: its header, each clash as a plan, then its rows; on a day with a clash every row has its hours drawn
   * on the day's own scale, one under another, so what overlaps shows.
   * @param {import('./events.js').Day} day @param {import('./events.js').EventThread[]} rows @param {number} now
   */
  eventDay(day, rows, now) {
    const groups = EV.clashes(day);
    const strip = groups.length > 0 ? EV.strip(day) : null;
    const [date = '', rest] = EV.dayHead(day.key, now, LOCALE).split(' · ');
    return el('section', { class: 't-section ev-day', 'data-day': day.key }, [
      el('div', { class: 't-section-head' }, [el('h2', {}, [date, ...(rest === undefined ? [] : [el('span', { class: 'ev-in' }, [` · ${rest}`])])])]),
      el('div', { class: 'ev-card' }, [...groups.map((group) => el('p', { class: 'ev-plan' }, [EV.planWords(day, group)])), ...rows.map((thread) => this.eventRow(thread, strip, now))]),
    ]);
  }

  /**
   * An event's row: its time, its title (which opens its details), where and how long, its hours drawn beside the
   * others' on a day with a clash, and his next step; its details under it while open.
   * @param {import('./events.js').EventThread} thread @param {ReturnType<typeof EV.strip> | null} strip @param {number} now
   */
  eventRow(thread, strip, now) {
    const event = /** @type {import('./events.js').Event} */ (thread.event);
    const n = String(thread.number);
    const open = this.eventsOpen === thread.number;
    const bar = strip?.bars.find((one) => one.number === thread.number);
    /** @type {Node[]} */
    const drawn = [];
    if (strip && bar && thread.meeting) {
      const at = (/** @type {number} */ minutes) => ((minutes - strip.from) / (strip.to - strip.from)) * 100;
      const mark = el('span', { 'data-state': EV.standing(event), 'data-len': bar.lengthKnown || !bar.timed ? 'known' : 'unknown' }, [EV.spanWords(thread.meeting, LOCALE)]);
      mark.style.setProperty('left', `${at(bar.from)}%`);
      mark.style.setProperty('width', `${at(bar.to) - at(bar.from)}%`);
      drawn.push(el('div', { class: 'ev-hours', 'aria-hidden': 'true' }, [mark]));
    }
    const rest = EV.answersWords(EV.others(event, this.eventsTeam));
    return el('article', { class: 'ev-item', 'aria-current': String(this.sel === thread.number) }, [
      el('div', { class: 'ev-row', 'data-n': n, 'aria-selected': String(this.sel === thread.number) }, [
        el('span', { class: 'ev-time' }, [thread.meeting === null ? 'No date' : isDay(thread.meeting.when) ? 'Any time' : EV.timeWords(thread.meeting, LOCALE)]),
        el('div', { class: 'ev-main' }, [
          el('button', { type: 'button', class: 'ev-title', 'data-act': 'event-open', 'data-n': n, 'aria-expanded': String(open) }, [EV.eventTitle(thread.title)]),
          el('span', { class: 'ev-sub' }, [EV.rowWords(thread, now, LOCALE)]),
          ...(rest === '' ? [] : [el('span', { class: 'ev-sub ev-others' }, [rest])]),
        ]),
        ...drawn,
        el('div', { class: 'ev-next' }, this.eventNext(thread, event)),
      ]),
      ...(open ? [this.eventDetails(thread, event)] : []),
    ]);
  }

  /** The reader's next step on an event coming: register and say so, say the seat came, or where they stand. @param {import('./events.js').EventThread} thread @param {import('./events.js').Event} event */
  eventNext(thread, event) {
    const n = String(thread.number);
    const mine = EV.standing(event);
    /** @param {import('./events.js').Answer} state @param {string} words */
    const to = (state, words) => el('button', { type: 'button', class: 't-btn', 'data-act': 'event-mine', 'data-n': n, 'data-state': state }, [words]);
    if (mine === 'found') return [...(event.link ? [el('a', { class: 't-btn t-btn-primary', href: event.link, target: '_blank', rel: 'noopener' }, ['Register ↗'])] : []), to('applied', 'I applied')];
    if (mine === 'applied' || mine === 'waitlist') return [el('span', { class: 'ev-wait' }, [mine === 'waitlist' ? 'On the waitlist' : 'Waiting for a seat']), to('going', 'Got it')];
    if (mine === 'going') return [el('b', { class: 'ev-going' }, ['You’re going'])];
    return [el('span', { class: 'ev-wait' }, ['You’re not going'])];
  }

  /**
   * An event's details: why to go and the catch, as its thread says; where everyone stands, the reader's own a tap
   * each, and for him anyone else's too, with the picker for someone not on it yet; its thread, and for him its state's
   * picker and Skip for everyone.
   * @param {import('./events.js').EventThread} thread @param {import('./events.js').Event} event
   */
  eventDetails(thread, event) {
    const n = String(thread.number);
    const held = this.eventThread(thread.number);
    const { why, catch: snag } = EV.reasonsOf(held?.body ?? '');
    /** @param {string} title @param {string | null} words */
    const said = (title, words) => (words === null ? [] : [el('div', {}, [el('h3', {}, [title]), el('p', {}, [words])])]);
    const mine = EV.standing(event);
    const people = EV.others(event, this.eventsTeam).map((goer) =>
      el('div', { class: 'ev-person' }, [
        goer.owner ? avatar('owner', '', this.ownerPhoto) : goerFace(goer, false),
        el('b', {}, [goer.name?.trim() || 'Someone']),
        this.member || goer.number === undefined
          ? el('span', { class: 'ev-said' }, [goer.state === undefined ? EV.ANSWER_WORDS.found : EV.ANSWER_WORDS[goer.state]])
          : el(
              'select',
              { class: 't-field ev-answer', 'data-change': 'event-person', 'data-n': n, 'data-person': String(goer.number), 'aria-label': `Where ${goer.name?.trim() || 'this person'} stands` },
              [
                el('option', { value: '', ...(goer.state === undefined ? { selected: '' } : {}) }, ['Hasn’t said']),
                ...EV.ANSWERS.map((state) => el('option', { value: state, ...(goer.state === state ? { selected: '' } : {}) }, [EV.ANSWER_WORDS[state]])),
              ],
            ),
      ]),
    );
    return el('div', { class: 'ev-more' }, [
      ...(why === null && snag === null ? [] : [el('div', { class: 'ev-why' }, [...said('Why go', why), ...said('The catch', snag)])]),
      el('div', { class: 'ev-who-row', role: 'group', 'aria-label': 'Where you stand' }, [
        el('span', { class: 'ev-label' }, ['You']),
        ...EV.ANSWERS.map((state) => el('button', { type: 'button', class: 'ev-filter', 'data-act': 'event-mine', 'data-n': n, 'data-state': state, 'aria-pressed': String(mine === state) }, [EV.ANSWER_WORDS[state]])),
      ]),
      ...(people.length === 0 ? [] : [el('div', { class: 'ev-who-people' }, people)]),
      el('div', { class: 'ev-who-row' }, [
        ...(this.member
          ? []
          : [this.eventPop(thread.number, 'who', el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'event-who', 'data-n': n, 'aria-haspopup': 'dialog', 'aria-expanded': String(this.menuOpen(thread.number, 'who')) }, ['Add someone else']))]),
        el('span', { class: 't-grow' }),
        el('a', { class: 't-btn t-btn-quiet t-row-link', href: held ? threadPath(held) : `/threads/${n}`, 'data-thread': n }, [`Open #${n}`]),
        ...(this.member
          ? []
          : [this.stateButton(thread.number, 'Change'), el('button', { type: 'button', class: 't-btn', 'data-act': 'event-off', 'data-n': n }, ['Skip for everyone'])]),
      ]),
    ]);
  }

  /** The state's picker under a button that says `words`. @param {number} number @param {string} words */
  stateButton(number, words) {
    return this.eventPop(number, 'state', el('button', { type: 'button', class: 't-btn', 'data-act': 'event-state', 'data-n': String(number), 'aria-haspopup': 'menu', 'aria-expanded': String(this.menuOpen(number, 'state')) }, [words]));
  }

  /**
   * An event over, or called off: its day, its title opening the thread, and what came of it or why not; one nobody
   * answered asks whether anyone went.
   * @param {import('./events.js').EventThread} thread @param {boolean} ask
   */
  eventPastRow(thread, ask) {
    const n = String(thread.number);
    const held = this.eventThread(thread.number);
    const event = /** @type {import('./events.js').Event} */ (thread.event);
    const note = event.state === 'went' ? decidedLine(thread.summary ?? null) : ask ? (thread.meeting?.where ?? '') : (held?.dropReason ?? '');
    return el('div', { class: 'ev-past', 'data-quiet': String(!ask && event.state !== 'went'), 'aria-selected': String(this.sel === thread.number) }, [
      el('span', { class: 'ev-time' }, [thread.meeting ? EV.dayWords(partsOf(thread.meeting.when, HIS_ZONE).day, Date.now(), LOCALE) : 'No date']),
      el('div', { class: 'ev-main' }, [
        el('a', { class: 'ev-title t-row-link', href: held ? threadPath(held) : `/threads/${n}`, 'data-thread': n }, [EV.eventTitle(thread.title)]),
        ...(note === '' ? [] : [el('span', { class: 'ev-sub' }, [note])]),
      ]),
      el('div', { class: 'ev-next' }, [
        ...(ask
          ? [
              el('button', { type: 'button', class: 't-btn', 'data-act': 'event-answer', 'data-state': 'went', 'data-n': n }, ['Went']),
              el('button', { type: 'button', class: 't-btn', 'data-act': 'event-answer', 'data-state': 'skipped', 'data-n': n }, ['Skipped']),
            ]
          : []),
      ]),
    ]);
  }

  /** His own face, from his photo, or his initial, ringed when he is down for two at once. @param {boolean} double */
  myFace(double) {
    const face = avatar('owner', '', this.ownerPhoto);
    if (face instanceof HTMLElement && double) face.dataset.double = '';
    return face;
  }

  /** Whether a thread's picker of this kind is open. @param {number} number @param {'state' | 'who'} kind */
  menuOpen(number, kind) {
    return this.eventMenu !== null && this.eventMenu.number === number && this.eventMenu.kind === kind;
  }

  /**
   * A picker's button with its menu under it while open (on a phone, a sheet over a scrim).
   * @param {number} number @param {'state' | 'who'} kind @param {HTMLElement} button
   */
  eventPop(number, kind, button) {
    const open = this.menuOpen(number, kind);
    return el('span', { class: 'ev-pop' }, [button, ...(open ? [el('span', { class: 'ev-scrim', 'data-act': 'event-close' }), kind === 'state' ? this.stateMenu(number) : this.whoMenu(number)] : [])]);
  }

  /** The state picker: the six states with what each means, 1 to 6, and Not an event. @param {number} number */
  stateMenu(number) {
    const event = this.eventAt(number);
    const now = event === null ? null : EV.isLive(event.state) ? EV.standing(event) : event.state;
    return el('div', { class: 'ev-menu', role: 'menu', 'aria-label': `Where #${number} stands`, ...(this.eventMenu?.up ? { 'data-up': 'true' } : {}) }, [
      el('div', { class: 'ev-menu-head' }, [`Where #${number} stands`]),
      ...EV.STATES.map((state, index) =>
        el('button', { type: 'button', class: 't-menu-row', role: 'menuitemradio', 'aria-checked': String(state === now), 'data-act': 'event-set', 'data-state': state }, [
          el('span', { class: 'ev-dot', 'data-state': state }),
          el('span', { class: 'ev-menu-words' }, [el('b', {}, [EV.STATE_WORDS[state]]), el('small', {}, [EV.STATE_NOTES[state]])]),
          kbd(String(index + 1)),
        ]),
      ),
      ...(now === null ? [] : [el('button', { type: 'button', class: 't-menu-row ev-menu-off', role: 'menuitem', 'data-act': 'event-set', 'data-state': '' }, ['Not an event'])]),
    ]);
  }

  /** The who-goes picker: him, everyone he deals with, and someone new by a name; Done sets them. @param {number} number */
  whoMenu(number) {
    const menu = this.eventMenu;
    if (menu === null) return el('div');
    const chosen = new Set(menu.chosen);
    const answers = new Map((this.eventAt(number)?.goers ?? []).map((goer) => [goer.number, goer.state]));
    const known = this.people.map((one) => ({ number: one.number, name: nameOf(one), photo: one.photo ?? null, state: answers.get(one.number) }));
    // Who goes now comes first, so a long People list never hides them.
    known.sort((a, b) => Number(chosen.has(b.number)) - Number(chosen.has(a.number)));
    /** @param {Node} face @param {(Node | string)[]} words @param {Record<string, string>} attrs */
    const choice = (face, words, attrs) => el('label', { class: 't-menu-row' }, [el('input', { type: 'checkbox', ...attrs }), face, el('span', { class: 'ev-menu-words' }, words)]);
    return el('div', { class: 'ev-menu ev-menu-who', role: 'dialog', 'aria-label': `Who goes to #${number}`, ...(menu.up ? { 'data-up': 'true' } : {}) }, [
      el('div', { class: 'ev-menu-head' }, [`Who goes to #${number}`]),
      choice(this.myFace(false), [el('b', {}, ['You'])], { 'data-event-self': '', ...(menu.self ? { checked: '' } : {}) }),
      el('div', { class: 'ev-people' }, [
        ...known.map((one) => choice(goerFace(one, false), [one.name, ...(one.state === undefined ? [] : [el('small', {}, [EV.ANSWER_WORDS[one.state]])])], { 'data-event-person': String(one.number), ...(chosen.has(one.number) ? { checked: '' } : {}) })),
        ...menu.named.map((name, index) => choice(goerFace({ name }, false), [el('b', {}, [name]), el('small', {}, ['someone new'])], { 'data-event-named': String(index), checked: '' })),
      ]),
      el('form', { class: 'ev-new', 'data-submit': 'event-new' }, [
        el('input', { class: 't-field', id: 'event-new', maxlength: '80', placeholder: 'Someone new', 'aria-label': 'Someone new', autocomplete: 'off' }),
        el('button', { type: 'submit', class: 't-btn' }, ['Add']),
      ]),
      el('p', { class: 'ev-menu-note' }, ['This opens nothing to them. Share is what lets someone in.']),
      el('div', { class: 'ev-menu-foot' }, [
        el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'event-close' }, ['Cancel']),
        el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': 'event-who-done' }, ['Done']),
      ]),
    ]);
  }

  /** Opens a thread's picker, or closes it when it is the one open. @param {number} number @param {'state' | 'who'} kind */
  toggleEventMenu(number, kind) {
    if (this.menuOpen(number, kind)) this.eventMenu = null;
    else {
      const event = this.threads.get(number)?.event ?? null;
      // In the room the pickers sit in an event's details, so S and G open those first.
      if (this.route.view === 'events') this.eventsOpen = number;
      this.eventMenu = { number, kind, self: event?.self ?? false, chosen: (event?.goers ?? []).flatMap((goer) => (typeof goer.number === 'number' ? [goer.number] : [])), named: [], up: false };
    }
    this.keepScroll = true;
    this.render();
    const menu = this.main.querySelector('.ev-menu');
    if (!(menu instanceof HTMLElement) || this.eventMenu === null) return;
    const room = this.main.getBoundingClientRect();
    const box = menu.getBoundingClientRect();
    const button = menu.parentElement?.getBoundingClientRect();
    if (button && box.bottom > room.bottom && button.top - room.top > box.height + 12 && getComputedStyle(menu).position === 'absolute') {
      this.eventMenu.up = true;
      menu.dataset.up = 'true';
    }
    const first = menu.querySelector(kind === 'state' ? '[aria-checked="true"], .t-menu-row' : 'input');
    if (first instanceof HTMLElement) first.focus({ preventScroll: true });
  }

  /** What the who-goes picker shows ticked, read into the open picker, so a redraw keeps it. */
  readWho() {
    const menu = this.eventMenu;
    const box = this.main.querySelector('.ev-menu-who');
    if (menu === null || box === null) return;
    const self = box.querySelector('[data-event-self]');
    menu.self = self instanceof HTMLInputElement && self.checked;
    menu.chosen = [...box.querySelectorAll('[data-event-person]')].flatMap((input) => (input instanceof HTMLInputElement && input.checked ? [Number(input.dataset.eventPerson)] : []));
    menu.named = menu.named.filter((_, index) => {
      const input = box.querySelector(`[data-event-named="${index}"]`);
      return input instanceof HTMLInputElement && input.checked;
    });
  }

  /** Someone new typed into the who-goes picker: ticked, made a person only when Done keeps it. */
  addNamedGoer() {
    const box = this.main.querySelector('#event-new');
    const menu = this.eventMenu;
    if (!(box instanceof HTMLInputElement) || menu === null) return;
    const name = box.value.trim();
    if (name === '') return;
    this.readWho();
    menu.named.push(name.slice(0, 80));
    this.keepScroll = true;
    this.render();
    focusIn(this.main, '#event-new');
  }

  /** Done on the who-goes picker: the event keeps its state, with who is ticked. */
  saveWho() {
    const menu = this.eventMenu;
    const event = menu === null ? null : (this.threads.get(menu.number)?.event ?? null);
    if (menu === null || event === null) return;
    this.readWho();
    void this.changeEvent(menu.number, { state: event.state, self: menu.self, goers: [...menu.chosen, ...menu.named.map((name) => ({ name }))] });
  }

  /**
   * A state picked on his picker. While the event is on, a state it can be on in is his own answer; skipped, went and
   * coming back from either are said of the whole event, everyone's answers kept; a thread that wasn't one becomes one.
   * @param {number} number @param {string} state
   */
  pickState(number, state) {
    const event = this.eventAt(number);
    if (state === '') {
      void this.changeEvent(number, null);
      return;
    }
    if (!EV.isState(state)) return;
    if (event !== null && EV.isLive(event.state) && EV.isLive(state) && EV.isAnswer(state)) {
      void this.answer(number, state);
      return;
    }
    void this.changeEvent(number, { state, self: event === null ? EV.isLive(state) && state !== 'found' : event.self, goers: goerNumbers(event) });
  }

  /**
   * Keeps one person's answer to an event, with Undo: the reader's own, or for him one of ours by number; null takes it
   * back. Saying what is already said changes nothing.
   * @param {number} number @param {import('./events.js').Answer | null} state @param {number | null} [person] @param {boolean} [undoable]
   */
  async answer(number, state, person = null, undoable = true) {
    const event = this.eventAt(number);
    if (event === null) return;
    const goer = person === null ? undefined : event.goers.find((one) => one.number === person);
    const was = person === null ? (event.mine ?? null) : (goer?.state ?? null);
    this.eventMenu = null;
    if (was === state) {
      this.keepScroll = true;
      this.render();
      return;
    }
    /** @type {Thread} */
    let saved;
    try {
      saved = await answerEvent(number, state, person);
    } catch (error) {
      this.fail(error, 'Your answer wasn’t kept.');
      return;
    }
    if (this.member) {
      this.guestEvents.set(number, saved);
      this.keepScroll = true;
      this.render();
    } else {
      this.remember(saved, { acted: true });
      await this.refreshShown(number);
    }
    this.clearProblem();
    if (!undoable) return;
    const name = goer?.name ?? this.eventsTeam.find((one) => one.number === person)?.name ?? null;
    const words = person === null ? (state === null ? 'your answer is taken back' : EV.ownWords(state)) : state === null ? `${name ?? 'their'} answer is taken back` : EV.answersWords([{ name, state }]);
    this.say(`#${number}: ${words}`, () => this.answer(number, was, person, false));
  }

  /** Opens an event's details in the room, or closes them when they are open. @param {number} number */
  openEvent(number) {
    this.eventsOpen = this.eventsOpen === number ? null : number;
    this.eventMenu = null;
    this.sel = number;
    this.keepScroll = true;
    this.render();
    focusIn(this.main, `[data-act="event-open"][data-n="${number}"]`);
  }

  /**
   * Sets a thread's event whole, or clears it, with Undo; the thread's status never moves. The room's picks are read
   * again when a thread starts or stops being an event, since the threads in Events with no state change with it.
   * @param {number} number
   * @param {{ state: import('./events.js').State, self: boolean, goers: (number | { name: string })[], link?: string | null, closes?: string | null } | null} next
   * @param {boolean} [undoable]
   */
  async changeEvent(number, next, undoable = true) {
    const was = this.threads.get(number)?.event ?? null;
    this.eventMenu = null;
    /** @type {Thread} */
    let saved;
    try {
      saved = await saveEvent(number, next);
    } catch (error) {
      await this.refreshShown(number);
      this.fail(error, 'The event wasn’t changed.');
      return;
    }
    this.remember(saved, { acted: true });
    this.clearProblem();
    await this.refreshShown(number);
    if (was === null || next === null) void this.loadEvents();
    if (!undoable) return;
    const words = EV.eventEventWords('event-set', { from: eventSide(was), to: eventSide(saved.event ?? null) }) ?? 'set the event';
    const back = was === null ? null : { state: was.state, self: was.self, goers: goerNumbers(was), link: was.link ?? null, closes: was.closes ?? null };
    this.say(`#${number}: ${words}`, async () => {
      await this.changeEvent(number, back, false);
      if (was !== null) await this.putAnswersBack(number, was);
    });
  }

  /** Each answer as it was before the whole event was written, for Undo, where putting the event back didn't. @param {number} number @param {import('./events.js').Event} was */
  async putAnswersBack(number, was) {
    if (!EV.isLive(was.state)) return;
    if (was.mine !== undefined) await this.answer(number, was.mine, null, false);
    for (const goer of was.goers) if (goer.number !== undefined && goer.state !== undefined) await this.answer(number, goer.state, goer.number, false);
  }

  /**
   * A thread's event as a strip under its meeting: where it stands and who goes, his pick, what it clashes with and
   * who is down for two at once, with Change and Who goes. His alone: an invited person's thread never carries one.
   * @param {Thread} thread
   */
  eventStrip(thread) {
    const event = thread.event ?? null;
    if (this.member || event === null) return [];
    const room = this.eventLayout();
    const day = room.days.find((one) => one.events.some((shown) => shown.number === thread.number));
    const pick = EV.rankWords(this.eventRanks.get(thread.number) ?? null);
    const lines = [pick === '' ? '' : `${pick} in Events`];
    if (day !== undefined) {
      const group = EV.clashes(day).find((numbers) => numbers.includes(thread.number));
      if (group !== undefined) lines.push(`clashes with ${group.filter((n) => n !== thread.number).map((n) => EV.eventTitle(this.threads.get(n)?.title ?? null)).join(', ')}`);
      for (const booking of EV.doubleBooked(day)) if (booking.events.includes(thread.number)) lines.push(EV.doubleWords(booking));
    }
    const line = lines.filter((part) => part !== '').join(' · ');
    return [
      el('section', { class: 't-meet ev-strip-thread', 'aria-label': 'Event', 'data-state': event.state }, [
        el('span', { class: 't-meet-cal', 'aria-hidden': 'true' }, [icon('ticket')]),
        el('span', { class: 't-meet-when' }, [EV.STATE_WORDS[EV.isLive(event.state) ? EV.standing(event) : event.state], el('span', {}, [EV.isLive(event.state) ? [EV.answersWords(EV.others(event, this.eventsTeam))].filter((said) => said !== '').map((said) => ` · ${said}`).join('') : ''])]),
        el('span', { class: 't-meet-with' }, [line === '' ? EV.STATE_NOTES[event.state] : line]),
        el('span', { class: 't-meet-act' }, [
          this.eventPop(thread.number, 'state', el('button', { type: 'button', class: 't-btn', 'data-act': 'event-state', 'data-n': String(thread.number), 'aria-haspopup': 'menu', 'aria-expanded': String(this.menuOpen(thread.number, 'state')) }, ['Change'])),
          this.eventPop(thread.number, 'who', el('button', { type: 'button', class: 't-btn', 'data-act': 'event-who', 'data-n': String(thread.number), 'aria-haspopup': 'dialog', 'aria-expanded': String(this.menuOpen(thread.number, 'who')) }, ['Who goes'])),
        ]),
      ]),
    ];
  }

  /** Today's one Events row, while an event needs him: what needs him and the next day, opening the room. */
  eventsRows() {
    const room = this.eventLayout();
    const line = EV.todayLine(room, Date.now(), LOCALE);
    if (line === null) return [];
    const next = room.days[0];
    const sub = next === undefined ? 'Nothing coming up' : EV.glance({ ...room, days: [next], undated: [], unanswered: [] }, Date.now(), LOCALE).split(' · ').slice(0, 2).join(' · ');
    return [
      el('a', { class: 't-row', href: EV.EVENTS_PATH, 'data-go': 'events' }, [
        el('span', { class: 't-num' }, [icon('ticket')]),
        el('span', { class: 't-row-main' }, [el('span', { class: 't-row-title' }, [`Events: ${line}`]), el('span', { class: 't-row-sub' }, [sub])]),
        el('span', { class: 't-row-meta' }, [el('span', {}, ['Open'])]),
      ]),
    ];
  }

  /** @param {Thread} thread */
  rowLine(thread) {
    const line = firstLine(thread);
    return `${fromWords(thread)}${line ? ` · ${line}` : ''}`;
  }

  /**
   * Waiting on you as rows: one person's new answers to an ask say so ("Ravi answered Tuesday demo") and open their
   * thread; several people's new answers to one ask fold into one row that opens the ask, so a link two hundred people
   * answered is one row, not two hundred.
   * @param {Thread[]} waiting
   */
  waitingRows(waiting) {
    return foldWaiting(waiting, (thread) => answeredAsk(thread)?.number).map((entry) => {
      if (entry.kind === 'fold') {
        const asked = entry.threads[0] ? answeredAsk(entry.threads[0]) : null;
        return this.foldedRow(entry.number, asked?.title ?? (entry.threads[0] ? titleOf(entry.threads[0]) : ''), entry.threads);
      }
      const asked = answeredAsk(entry.thread);
      return asked
        ? this.row(entry.thread, el('span', {}, [`${answererName({ name: entry.thread.senderName })} answered `, el('i', {}, [asked.title ?? titleOf(entry.thread)])]))
        : this.row(entry.thread, firstLine(entry.thread));
    });
  }

  /** Waiting on you as Today folds it: what its rows, its keyboard walk and the rail's count all follow. */
  folded() {
    return foldWaiting(this.waiting(), (thread) => answeredAsk(thread)?.number);
  }

  /**
   * Several new answers to one ask, as one row on Today: the ask's title and how many, who by name, when the newest
   * came; it opens the ask, where the new ones are on top.
   * @param {number} number the ask's own thread
   * @param {string} title
   * @param {Thread[]} group newest first
   */
  foldedRow(number, title, group) {
    const newest = group[0];
    return el('a', { class: 't-row', href: `/threads/${number}`, 'data-thread': String(number), 'aria-selected': String(this.sel === number) }, [
      el('span', { class: 't-num' }, [`#${number}`]),
      el('span', { class: 't-row-main' }, [
        el('span', { class: 't-row-title' }, [el('span', { class: 't-row-mark', title: 'An ask' }, [icon('ask')]), foldedTitle(title, group.length)]),
        el('span', { class: 't-row-sub' }, [foldedWho(group.map((thread) => ({ name: thread.senderName })))]),
      ]),
      el('span', { class: 't-row-meta' }, [el('span', {}, [newest ? ago(newest.activityAt) : ''])]),
    ]);
  }

  /** The product the room shows, or was last on. @returns {Product} */
  get roomProduct() {
    return this.route.view === 'distribution' ? this.route.product : this.lastRoom;
  }

  /** Today's rows for distribution: one per product with someone waiting on a reply, which opens its room. */
  distributionRows() {
    return this.distributionWaiting().map(({ product, acts }) => {
      const newest = acts[0];
      const who = acts.map((act) => `${act.person?.name ?? 'Someone'} on ${platformName(act.platform)}`).join(' · ');
      return el('a', { class: 't-row', href: distributionPath(product), 'data-distribution': product }, [
        el('span', { class: 't-num' }, [icon('trend')]),
        el('span', { class: 't-row-main' }, [
          el('span', { class: 't-row-title' }, [todayLine(acts.length, product)]),
          el('span', { class: 't-row-sub' }, [who]),
        ]),
        el('span', { class: 't-row-meta' }, [el('span', {}, [newest ? ago(newest.at) : ''])]),
      ]);
    });
  }

  /**
   * Distribution's room for one product: the next moves worked out from what happened, the goal against today, a row
   * per platform, the work in the Distribution collection, the people met in public and every act, newest first. It
   * only reads: what changes is said in chat, and the sync writes it.
   */
  distributionView() {
    const product = this.roomProduct;
    this.lastRoom = product;
    const room = this.rooms[product];
    const switcher = el(
      'div',
      { class: 't-seg t-dist-switch', role: 'group', 'aria-label': 'Product' },
      PRODUCTS.map((one) => el('button', { type: 'button', 'data-act': 'room-product', 'data-product': one, 'aria-pressed': String(one === product) }, [PRODUCT_NAMES[one]])),
    );
    const head = (/** @type {(Node | string)[]} */ line) =>
      el('div', { class: 't-head' }, [el('div', {}, [el('h1', {}, ['Distribution']), el('p', {}, line)]), switcher]);
    if (room === null) {
      return el('div', { class: 't-wrap' }, [head(['']), el('div', { class: 't-empty' }, [this.roomsFailed ? "Distribution didn't load. Reload to try again." : 'Loading…'])]);
    }
    const today = todayKey(Date.now(), ZONE);
    const log = room.log;
    return el('div', { class: 't-wrap' }, [
      head([asOfLine(room, ZONE), ...(log ? [' · ', el('a', { href: `/threads/${log.number}`, 'data-thread': String(log.number) }, [log.title ?? 'Engage log'])] : [])]),
      this.movesSection(room, today),
      this.goalSection(room, today),
      this.platformsSection(room, today),
      ...this.workSections(room),
      el('div', { class: 't-dist-two' }, [this.metSection(room), this.logSection(room)]),
    ]);
  }

  /** @param {DistributionRoom} room @param {string} today */
  movesSection(room, today) {
    const moves = nextMoves(room, today, ZONE, PHASE_TWO);
    const rows = moves.map((move) =>
      el('div', { class: 't-dist-move' }, [
        el('span', { class: 't-dist-sev', 'data-sev': move.sev, title: move.sev === 'hot' ? 'Someone or something is waiting' : 'Due' }),
        el('div', { class: 't-dist-move-main' }, [
          move.url === null ? el('b', {}, [move.what]) : el('a', { href: move.url, target: '_blank', rel: 'noopener' }, [el('b', {}, [move.what])]),
          el('span', {}, [move.why]),
        ]),
        el('span', { class: 't-dist-kind' }, [move.kind]),
      ]),
    );
    return el('section', { class: 't-section' }, [
      el('div', { class: 't-section-head' }, [el('h2', {}, ['Next moves']), el('span', { class: 't-n' }, [String(moves.length)]), el('span', { class: 't-hint' }, ['worked out from what happened'])]),
      el('div', { class: 't-list' }, rows.length > 0 ? rows : [el('div', { class: 't-empty' }, ['Nothing needs you here. Every reply is answered and every pace is kept.'])]),
    ]);
  }

  /** @param {DistributionRoom} room @param {string} today */
  goalSection(room, today) {
    const acts = outsideTeam(room.acts);
    /** @param {string} metric */
    const reading = (metric) => newestReading(room.readings, metric);
    /** @param {string} label @param {(Node | string)[]} big @param {(Node | string)[]} sub @param {Node[]} [more] */
    const cell = (label, big, sub, more = []) =>
      el('div', { class: 't-dist-cell' }, [el('div', { class: 't-dist-label' }, [label]), el('div', { class: 't-dist-big' }, big), ...more, el('div', { class: 't-dist-sub' }, sub)]);
    /** @param {{ value: number, before: number | null, readAt: string } | null} read @param {string} unit */
    const number = (read, unit) => (read === null ? [el('small', {}, [NOT_COUNTED])] : [String(read.value), ' ', el('small', {}, [deltaLine(read) === '' ? unit : `${unit} ${deltaLine(read)}`])]);
    /** @param {{ readAt: string } | null} read */
    const readOn = (read) => (read === null ? 'the weekly run writes it' : `read ${shortDay(dayIn(read.readAt, ZONE))}`);
    const stars = reading('outside_stars');
    const downloads = reading('downloads');
    /** @param {string} label @param {string} words */
    const words = (label, words) => el('div', { class: 't-dist-cell' }, [el('div', { class: 't-dist-label' }, [label]), el('p', { class: 't-dist-words' }, [words])]);
    const phaseTwo = PHASE_TWO;
    let cells;
    if (room.product === 'stigmer' && phaseTwo === null) {
      const finishes = phaseOneFinishes(room.acts);
      cells = [
        words('Phase one', PHASE_ONE_WORDS),
        cell('Finished a task', [String(finishes.people), ' ', el('small', {}, [`of about ${PHASE_ONE_FINISHERS}`])], [finishesLine(finishes)]),
        cell('Peer replies', [String(peerRepliesThisWeek(acts, today, ZONE))], ['this week, outside the team']),
        cell('Outside stars', number(stars, 'stars'), [downloads === null ? readOn(stars) : `${downloads.value} release downloads · ${readOn(stars ?? downloads)}`]),
      ];
    } else if (room.product === 'stigmer' && phaseTwo !== null) {
      const teams = reading('teams_trying');
      const time = goalTime(today, phaseTwo);
      const bar = el('div', { class: 't-dist-bar', title: 'The bar is teams; the tick is time used' }, [
        el('i', { style: `width: ${Math.min(100, ((teams?.value ?? 0) / GOAL_TEAMS) * 100)}%` }),
        el('span', { class: 't-dist-tick', style: `left: ${Math.round(time.used * 100)}%` }),
      ]);
      cells = [
        cell(
          `About ${GOAL_TEAMS} teams trying Stigmer and talking to us, by ${shortDay(phaseTwo.day)}`,
          teams === null ? [el('small', {}, [NOT_COUNTED])] : [String(teams.value), ' ', el('small', {}, [`of ${GOAL_TEAMS} teams`])],
          [`${time.left} days left · ${teams === null ? 'you give this number in chat' : readOn(teams)}`],
          [bar],
        ),
        cell('Buyer conversations', [String(buyerConversations(acts))], [`since ${shortDay(phaseTwo.start)} · looked at again on ${shortDay(phaseTwo.checkDay)} if none`]),
        cell('Peer replies', [String(peerRepliesThisWeek(acts, today, ZONE))], ['this week, outside the team']),
        cell('Outside stars', number(stars, 'stars'), [downloads === null ? readOn(stars) : `${downloads.value} release downloads · ${readOn(stars ?? downloads)}`]),
      ];
    } else {
      cells = [
        words("CapsJump's goal", 'The warm-up: learn how distribution is done. No number is the goal.'),
        cell('Outside stars', number(stars, 'stars'), [readOn(stars)]),
        cell('Outside replies', [String(acts.filter((act) => act.kind === 'in').length)], [`since ${shortDay(room.since)}`]),
        cell('Downloads', number(downloads, 'downloads'), [readOn(downloads)]),
      ];
    }
    return el('section', { class: 't-section' }, [el('div', { class: 't-section-head' }, [el('h2', {}, ['The goal'])]), el('div', { class: 't-dist-goal', 'data-cells': String(cells.length) }, cells)]);
  }

  /** @param {DistributionRoom} room @param {string} today */
  platformsSection(room, today) {
    const rows = platformRows(room, today, ZONE).flatMap((row) => {
      const key = `${room.product}:${row.slug}`;
      const open = this.platformsOpen.has(key);
      const marks = Array.from({ length: Math.max(row.pace ?? 0, row.done) }, (_, i) => el('i', { 'data-on': String(i < row.done) }));
      const button = el('button', { type: 'button', class: 't-dist-prow', 'data-act': 'platform', 'data-platform': row.slug, 'aria-expanded': String(open) }, [
        el('span', { class: 't-dist-pname' }, [el('span', { class: 't-dist-chev', 'aria-hidden': 'true' }, ['›']), row.name]),
        el('span', { class: 't-dist-state', 'data-state': row.state ?? 'none' }, [platformStateWords(row.state)]),
        el('span', { class: 't-dist-plast' }, [row.last === null ? 'No act in this time' : `${row.last.line} · ${shortDay(dayIn(row.last.at, ZONE))}`]),
        el('span', { class: 't-dist-pace' }, [...marks, el('span', {}, [paceLine(row)])]),
        el('span', { class: 't-dist-pwait', 'data-has': String(row.waiting > 0) }, [row.waiting > 0 ? `${row.waiting} waiting` : 'nobody waiting']),
      ]);
      if (!open) return [button];
      const note = noteLine(row);
      const detail = el('div', { class: 't-dist-pdetail' }, [
        ...(note === '' ? [] : [el('p', {}, [note])]),
        el(
          'ul',
          {},
          row.acts.length > 0
            ? row.acts.map((act) =>
                el('li', {}, [
                  el('time', { datetime: act.at }, [shortDay(dayIn(act.at, ZONE))]),
                  el('span', { class: 't-dist-kind' }, [kindWords(act.kind)]),
                  act.url === null ? el('span', {}, [act.line]) : el('a', { href: act.url, target: '_blank', rel: 'noopener' }, [act.line]),
                ]),
              )
            : [el('li', {}, ['No acts in this time.'])],
        ),
      ]);
      return [button, detail];
    });
    return el('section', { class: 't-section' }, [
      el('div', { class: 't-section-head' }, [el('h2', {}, ['Platforms']), el('span', { class: 't-hint' }, ['this week against the pace · open one for its acts'])]),
      el('div', { class: 't-list' }, rows.length > 0 ? rows : [el('div', { class: 't-empty' }, ['No platform has a state yet. The next run sets them.'])]),
    ]);
  }

  /** The work in the Distribution collection: what waits on a condition, and what is his to do. @param {DistributionRoom} room */
  workSections(room) {
    if (room.work.collection === null) {
      return [
        el('section', { class: 't-section' }, [
          el('div', { class: 't-section-head' }, [el('h2', {}, ['Waiting on a condition'])]),
          el('div', { class: 't-list' }, [el('div', { class: 't-empty' }, ['Make a collection named Distribution, and its threads show here. ', el('a', { href: COLLECTIONS_PATH, 'data-go': 'collections' }, ['Collections'])])]),
        ]),
      ];
    }
    const { gated, todo } = splitWork(room.work.threads.map((thread) => this.threads.get(thread.number) ?? thread));
    return [
      el('section', { class: 't-section' }, [
        el('div', { class: 't-section-head' }, [el('h2', {}, ['Waiting on a condition']), el('span', { class: 't-n' }, [String(gated.length)]), el('span', { class: 't-hint' }, ["each thread's summary says what it waits on"])]),
        gated.length > 0
          ? el(
              'div',
              { class: 't-dist-gates' },
              gated.map(({ thread, on }) =>
                el('a', { class: 't-dist-gate', href: threadPath(thread), 'data-thread': String(thread.number) }, [el('b', {}, [titleOf(thread)]), el('span', {}, [`Waiting on: ${on}`])]),
              ),
            )
          : el('div', { class: 't-list' }, [el('div', { class: 't-empty' }, ['Nothing waits on a condition.'])]),
      ]),
      el('section', { class: 't-section' }, [
        el('div', { class: 't-section-head' }, [el('h2', {}, ['To do']), el('span', { class: 't-n' }, [String(todo.length)]), el('span', { class: 't-hint' }, ['open threads in Distribution, waiting on you'])]),
        el('div', { class: 't-list' }, todo.length > 0 ? todo.map((thread) => this.row(thread, this.rowLine(thread), { selectable: false })) : [el('div', { class: 't-empty' }, ['Nothing to do here.'])]),
      ]),
    ];
  }

  /** @param {DistributionRoom} room */
  metSection(room) {
    const met = peopleMet(room.acts);
    return el('section', { class: 't-section' }, [
      el('div', { class: 't-section-head' }, [el('h2', {}, ['People met in public']), el('span', { class: 't-n' }, [String(met.length)])]),
      el(
        'div',
        { class: 't-list' },
        met.length > 0
          ? met.map(({ person, last, audience }) =>
              el('a', { class: 't-dist-li', href: personPath({ number: person.number, name: person.name, email: null }), 'data-person': String(person.number) }, [
                el('b', {}, [person.name ?? `#${person.number}`]),
                el('span', { class: 't-dist-sub' }, [`${platformName(last.platform)} · ${last.line}`]),
                ...(audience === null ? [] : [el('span', { class: 't-dist-kind' }, [audience])]),
              ]),
            )
          : [el('div', { class: 't-empty' }, ['Nobody yet.'])],
      ),
    ]);
  }

  /** @param {DistributionRoom} room */
  logSection(room) {
    const acts = outsideTeam(room.acts);
    const shown = this.logAll ? acts : acts.slice(0, LOG_SHOWN);
    const team = teamLine(room.acts);
    const rows = shown.map((act) =>
      el('div', { class: 't-dist-li t-dist-log' }, [
        el('time', { datetime: act.at }, [shortDay(dayIn(act.at, ZONE))]),
        act.url === null ? el('b', {}, [act.line]) : el('a', { href: act.url, target: '_blank', rel: 'noopener' }, [el('b', {}, [act.line])]),
        el('span', { class: 't-dist-kind' }, [kindWords(act.kind)]),
        el('span', { class: 't-dist-sub' }, [`${platformName(act.platform)}${act.audience === null ? '' : ` · ${act.audience}`}`]),
      ]),
    );
    return el('section', { class: 't-section' }, [
      el('div', { class: 't-section-head' }, [el('h2', {}, ['What happened']), el('span', { class: 't-n' }, [String(acts.length)]), el('span', { class: 't-hint' }, ['one row per act'])]),
      el('div', { class: 't-list' }, [
        ...(rows.length > 0 ? rows : [el('div', { class: 't-empty' }, ['No acts in this time.'])]),
        ...(shown.length < acts.length ? [el('button', { type: 'button', class: 't-more', 'data-act': 'log-all' }, [`Show all ${acts.length}`])] : []),
        ...(team === '' ? [] : [el('div', { class: 't-dist-team' }, [team])]),
      ]),
    ]);
  }

  todayView() {
    const waiting = this.waiting();
    const waitingRows = [...this.distributionRows(), ...this.waitingRows(waiting)];
    const due = this.due();
    const fresh = this.fresh();
    const sat = this.sat();
    const eventRows = this.eventsRows();
    const total = waitingRows.length + due.length + fresh.length + sat.length + eventRows.length;
    const date = new Date().toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'long' });
    /**
     * @param {string} title
     * @param {Thread[]} list
     * @param {(Node | string)[]} hint
     * @param {(thread: Thread) => string} sub
     * @param {string} empty
     * @param {readonly Status[]} quiet the statuses the section already says, so its rows carry no tag for them
     */
    const section = (title, list, hint, sub, empty, quiet) =>
      el('section', { class: 't-section' }, [
        el('div', { class: 't-section-head' }, [el('h2', {}, [title]), el('span', { class: 't-n' }, [String(list.length)]), el('span', { class: 't-hint' }, hint)]),
        el('div', { class: 't-list' }, list.length > 0 ? list.map((thread) => this.row(thread, sub(thread), { quiet })) : [el('div', { class: 't-empty' }, [empty])]),
      ]);
    return el('div', { class: 't-wrap' }, [
      el('div', { class: 't-head' }, [
        el('div', {}, [
          el('h1', {}, [date]),
          el('p', {}, [total > 0 ? `${total} thing${total === 1 ? '' : 's'} need${total === 1 ? 's' : ''} you. Everything else can wait.` : 'Nothing needs you. Everything is sorted.']),
        ]),
        el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': 'new' }, [icon('plus'), 'New thread ', kbd('N')]),
      ]),
      ...this.nowCard(),
      ...this.nextMeetingCard('Next meeting'),
      ...this.journalCard(),
      ...(waitingRows.length > 0
        ? [
            el('section', { class: 't-section' }, [
              el('div', { class: 't-section-head' }, [
                el('h2', {}, ['Waiting on you']),
                el('span', { class: 't-n' }, [String(waitingRows.length)]),
                el('span', { class: 't-hint' }, ["the last word is someone else's: a person you invited, a visitor, someone who answered an ask, or someone met in public"]),
              ]),
              el('div', { class: 't-list' }, waitingRows),
            ]),
          ]
        : []),
      ...(due.length > 0
        ? [
            el('section', { class: 't-section' }, [
              el('div', { class: 't-section-head' }, [
                el('h2', {}, ['Due']),
                el('span', { class: 't-n' }, [String(due.length)]),
                el('span', { class: 't-hint' }, ['the day you set came round · ', el('span', { class: 't-keys-hint' }, [kbd('E'), ' done · ', kbd('H'), ' later'])]),
              ]),
              el('div', { class: 't-list t-list-due' }, due.map((thread) => this.dueRow(thread))),
            ]),
          ]
        : []),
      ...(eventRows.length > 0
        ? [
            el('section', { class: 't-section' }, [
              el('div', { class: 't-section-head' }, [el('h2', {}, ['Events']), el('span', { class: 't-n' }, ['1']), el('span', { class: 't-hint' }, ['one line for every event that needs you'])]),
              el('div', { class: 't-list' }, eventRows),
            ]),
          ]
        : []),
      section('New', fresh, [el('span', { class: 't-keys-hint' }, [kbd('A'), ' act · ', kbd('T'), ' talk · ', kbd('D'), ' drop'])], (thread) => this.rowLine(thread), 'All sorted.', ['received']),
      section('Sat a week', sat, ['still open, untouched for 7 days'], (thread) => `${ago(thread.activityAt)} in ${STATUS_NAMES[thread.status]}. Move it, or drop it.`, 'Nothing has sat a week.', [
        'act',
        'discuss',
      ]),
    ]);
  }

  /**
   * The Now line on his home page, which Today's top row shows; a failure leaves the row out, since the home page is
   * unchanged by it. An ended sign-in says so as everywhere.
   */
  async loadNow() {
    try {
      this.now = await readNow();
      this.nowLoaded = true;
    } catch (error) {
      if (error instanceof SignedOut || error instanceof NotShared) this.fail(error, '');
      return;
    }
    if (this.route.view === 'today') {
      this.keepScroll = true;
      this.render();
    }
  }

  /** Today's top row: the line his home page shows under the greeting, with Edit, or a box to write it in. */
  nowCard() {
    if (!this.nowLoaded) return [];
    const head = el('div', { class: 't-now-head' }, [
      el('span', { class: 'j-label' }, ['On your home page']),
      el('a', { class: 'j-more', href: HOME, target: '_blank', rel: 'noopener' }, ['Open whysosuresh.com']),
    ]);
    if (this.nowDraft === null) {
      return [
        el('div', { class: 't-now', role: 'region', 'aria-label': 'Your home page' }, [
          head,
          el('div', { class: 't-now-row' }, [
            el('p', { class: 't-now-line' }, this.now === null ? ['No Now line. Say what you are doing now, in one line.'] : [el('b', {}, ['Now']), ' ', this.now.text]),
            el('button', { type: 'button', class: 't-text-btn', 'data-act': 'now-edit' }, [this.now === null ? 'Write one' : 'Edit']),
          ]),
        ]),
      ];
    }
    const box = el('input', { id: 'now-text', class: 't-field t-now-input', type: 'text', maxlength: String(MAX_NOW), 'aria-label': 'Now', placeholder: 'Getting Stigmer 0.1 into the hands of its first teams' });
    if (box instanceof HTMLInputElement) box.value = this.nowDraft;
    return [
      el('div', { class: 't-now', role: 'region', 'aria-label': 'Your home page' }, [
        head,
        el('form', { class: 't-now-form', 'data-submit': 'now' }, [
          box,
          el('div', { class: 'j-answer-bar' }, [
            el('span', { class: 't-hint' }, ['One line, under your greeting. Empty takes it off.']),
            el('span', { class: 'j-acts' }, [
              el('button', { type: 'button', class: 't-btn', 'data-act': 'now-cancel' }, ['Cancel']),
              el('button', { type: 'submit', class: 't-btn t-btn-primary' }, ['Save']),
            ]),
          ]),
        ]),
      ]),
    ];
  }

  /** Saves the Now line: shown at once, put back if refused, with Undo to the line before it (or none). */
  async saveNowLine() {
    const text = (this.nowDraft ?? '').trim();
    const before = this.now;
    this.now = text === '' ? null : { text, setAt: new Date().toISOString() };
    this.nowDraft = null;
    this.keepScroll = true;
    this.render();
    try {
      this.now = await saveNow(text);
    } catch (error) {
      this.now = before;
      this.nowDraft = text;
      this.keepScroll = true;
      this.render();
      this.fail(error, 'The Now line was not saved.');
      return;
    }
    this.keepScroll = true;
    this.render();
    this.say(text === '' ? 'The Now line is off your home page' : 'The Now line is on your home page', async () => {
      try {
        this.now = await saveNow(before?.text ?? '');
      } catch (error) {
        this.fail(error, 'The Now line was not put back.');
        return;
      }
      this.keepScroll = true;
      this.render();
      this.say('Undone', null);
    });
  }

  /** Whether the view is one of the journal's: the list, a day or a week, the storylines, or one storyline. */
  inJournal() {
    const view = this.route.view;
    return view === 'journal' || view === 'entry' || view === 'storylines' || view === 'storyline';
  }

  /**
   * The journal's index and every storyline's trail, and the latest day read whole for Today's card (its answers). A
   * failure is the journal's own to say; an ended sign-in says so as everywhere.
   */
  async loadJournal() {
    try {
      const [entries, trails] = await Promise.all([listJournal(), journalStorylines()]);
      this.journal = entries;
      this.trails = trails;
      const latest = this.latestDay();
      if (latest !== null && this.entries.get(latest.key)?.newest !== latest.version) await this.loadEntry(latest.key);
      this.journalFailed = false;
    } catch (error) {
      this.journalFailed = true;
      if (error instanceof SignedOut || error instanceof NotShared) this.fail(error, '');
    }
    this.journalLoaded = true;
    if (this.inJournal() || this.route.view === 'today') {
      this.keepScroll = true;
      this.render();
    }
  }

  /** One entry read whole: its newest text, its versions and a day's answers; a key never written is remembered as missing. @param {string} key */
  async loadEntry(key) {
    try {
      this.entries.set(key, await readJournal(key));
      this.entryMissing.delete(key);
    } catch (error) {
      if (!(error instanceof Missing)) throw error;
      this.entries.delete(key);
      this.entryMissing.add(key);
    }
  }

  /** The newest day in the journal, or null before the first. */
  latestDay() {
    return this.journal.find((entry) => entry.kind === 'day') ?? null;
  }

  /** Today in the reader's own zone, which every countdown counts from. */
  today() {
    return todayKey(Date.now(), ZONE);
  }

  /** The storylines still counting down today, soonest first. @returns {{ name: string, left: number }[]} */
  countdowns() {
    const today = this.today();
    return this.trails
      .flatMap((trail) => {
        const count = countdownOn(trail.days, today);
        return count === null ? [] : [{ name: trail.name, left: count.left }];
      })
      .sort((a, b) => a.left - b.left);
  }

  /** A journal page's inline runs as nodes: the site's own links open in place, any other in a new tab. @param {JournalInline[]} runs */
  journalInline(runs) {
    return runs.map((run) => {
      if (run.type === 'strong') return el('strong', {}, [run.text]);
      if (run.type === 'em') return el('em', {}, [run.text]);
      if (run.type === 'link') return el('a', { href: run.href, target: '_blank', rel: 'noopener', class: 'j-out' }, [run.text]);
      if (run.type === 'site') {
        const thread = THREAD_PATH.exec(run.path);
        if (thread) return el('a', { href: run.path, 'data-thread': thread[1] ?? '' }, [run.text]);
        if (journalRoute(run.path) !== null) return el('a', { href: run.path, 'data-journal': run.path }, [run.text]);
        return el('a', { href: run.path }, [run.text]);
      }
      return run.text;
    });
  }

  /** A story's blocks, drawn: paragraphs, its quote, a list, and photos the sync uploaded (any other is its caption). @param {JournalBlock[]} blocks */
  journalBlocks(blocks) {
    return blocks.map((block) => {
      if (block.type === 'quote') return el('blockquote', { class: 'j-quote' }, this.journalInline(block.inline));
      if (block.type === 'list') return el('ul', { class: 'j-list' }, block.items.map((item) => el('li', {}, this.journalInline(item))));
      if (block.type === 'photo') {
        const caption = this.journalInline(block.caption);
        if (block.id === null) return el('p', { class: 'j-caption' }, caption);
        const words = block.caption.map((run) => run.text).join('');
        return el('figure', { class: 'j-photo' }, [el('img', { src: journalPhoto(block.id), alt: words, loading: 'lazy' }), ...(words === '' ? [] : [el('figcaption', {}, caption)])]);
      }
      return el('p', {}, this.journalInline(block.inline));
    });
  }

  /**
   * A day's question with his typed answer: the answer kept, with Change, or a box to answer in, its words kept across
   * a redraw. The newest answer is the answer, and an empty one took it back.
   * @param {string} key @param {string} question @param {string} label
   */
  questionBox(key, question, label) {
    const read = this.entries.get(key);
    const last = read?.answers[read.answers.length - 1];
    const answer = last !== undefined && last.body !== '' ? last : null;
    const open = read !== undefined && (answer === null || this.answerOpen.has(key));
    /** @type {Node[]} */
    const parts = [el('div', { class: 'j-label' }, [label]), el('p', { class: 'j-q' }, [question])];
    if (answer !== null && !open) {
      parts.push(
        el('div', { class: 'j-answered' }, [
          el('p', {}, [answer.body]),
          el('div', { class: 'j-answer-bar' }, [
            el('span', { class: 't-hint' }, [`Your answer, ${ago(answer.createdAt)}. The next sync reads it.`]),
            el('button', { type: 'button', class: 't-text-btn', 'data-act': 'journal-change', 'data-key': key }, ['Change']),
          ]),
        ]),
      );
    }
    if (open) {
      const box = el('textarea', { id: 'journal-answer', class: 'j-answer-box', 'data-key': key, rows: '3', 'aria-label': 'Your answer', placeholder: "If the recorder isn't to hand, answer here." });
      if (box instanceof HTMLTextAreaElement) box.value = this.answerDrafts.get(key) ?? '';
      parts.push(
        el('form', { class: 'j-answer-form', 'data-submit': 'journal-answer', 'data-key': key }, [
          box,
          el('div', { class: 'j-answer-bar' }, [
            el('span', { class: 't-hint' }, [kbd('⌘'), kbd('↵'), ' keeps it; the next sync reads it']),
            el('span', { class: 'j-acts' }, [
              ...(answer !== null ? [el('button', { type: 'button', class: 't-btn', 'data-act': 'journal-keep', 'data-key': key }, ['Cancel'])] : []),
              el('button', { type: 'submit', class: 't-btn t-btn-primary' }, ['Keep the answer']),
            ]),
          ]),
        ]),
      );
    }
    return el('div', { class: 'j-question' }, parts);
  }

  /** Today's Journal card: the latest day's title and line, the countdowns, and its question with a box to answer it. */
  journalCard() {
    const latest = this.latestDay();
    if (!this.journalLoaded || this.journalFailed || latest === null) return [];
    const today = this.today();
    const gap = daysBetween(latest.key, today);
    const label = gap <= 0 ? "Today's page" : gap <= 6 ? `${weekdayWords(latest.key)}'s page` : `The page of ${longDay(latest.key)}`;
    const counts = this.countdowns();
    return [
      el('div', { class: 'j-card', role: 'region', 'aria-label': 'Journal' }, [
        el('div', { class: 'j-card-head' }, [
          el('span', { class: 'j-label' }, [`Journal · ${label}`]),
          el('a', { class: 'j-more', href: JOURNAL_PATH, 'data-go': 'journal' }, ['Every day']),
        ]),
        el('a', { class: 'j-card-title', href: entryPath(latest.key), 'data-journal': entryPath(latest.key) }, [latest.title]),
        ...(latest.oneLine === null ? [] : [el('p', { class: 'j-card-line' }, [latest.oneLine])]),
        ...(counts.length === 0
          ? []
          : [el('div', { class: 'j-counts' }, counts.map((count) => el('a', { class: 'j-pill', href: storylinePath(count.name), 'data-journal': storylinePath(count.name) }, [`${count.name} · ${shortLeft(count.left)}`])))]),
        ...(latest.question === null ? [] : [this.questionBox(latest.key, latest.question, "Tonight's question")]),
      ]),
    ];
  }

  /**
   * The journal's head: the list's, with the way to the storylines, or the storylines', with the way back.
   * @param {'journal' | 'storylines'} room @param {string} line
   */
  journalHead(room, line) {
    const other = room === 'journal' ? STORYLINES_PATH : JOURNAL_PATH;
    return el('div', { class: 't-head' }, [
      el('div', {}, [el('h1', { class: 'j-display' }, [room === 'journal' ? 'Journal' : 'Storylines']), el('p', {}, [line])]),
      el('a', { class: 't-btn', href: other, 'data-journal': other }, [room === 'journal' ? 'Storylines' : 'Every day']),
    ]);
  }

  /** Why the journal shows nothing: loading, failed, or empty. @returns {Node | null} */
  journalState() {
    if (!this.journalLoaded) return el('div', { class: 't-empty' }, ['Loading the journal…']);
    if (this.journalFailed) return el('div', { class: 't-empty' }, ["The journal didn't load. Check your connection and try again."]);
    if (this.journal.length === 0) return el('div', { class: 't-empty' }, ['Nothing yet. The recorder sync writes each day here.']);
    return null;
  }

  /** The journal: every day as its title and line, week by week, newest first, a finished week's chapter opening its group. */
  journalView() {
    const empty = this.journalState();
    const head = this.journalHead('journal', 'Every day, as the recorder told it. Only you can read it.');
    if (empty !== null) return el('div', { class: 't-wrap j-wrap' }, [head, empty]);
    /** @type {Map<string, { chapter: JournalEntry | null, days: JournalEntry[] }>} */
    const weeks = new Map();
    for (const entry of this.journal) {
      const week = entry.kind === 'week' ? entry.key : weekOf(entry.key);
      const group = weeks.get(week) ?? { chapter: null, days: [] };
      if (entry.kind === 'week') group.chapter = entry;
      else group.days.push(entry);
      weeks.set(week, group);
    }
    const groups = [...weeks.entries()].map(([week, group]) =>
      el('section', { class: 'j-week' }, [
        el('div', { class: 'j-week-head' }, [el('h2', {}, [weekName(week)]), el('span', { class: 't-hint' }, [weekSpan(week)])]),
        ...(group.chapter === null
          ? []
          : [
              el('a', { class: 'j-chapter', href: entryPath(group.chapter.key), 'data-journal': entryPath(group.chapter.key) }, [
                el('span', { class: 'j-label' }, ['The week']),
                el('span', { class: 'j-chapter-title' }, [group.chapter.title.replace(/^Week \d+\s*·\s*/, '')]),
              ]),
            ]),
        el('div', { class: 'j-days' }, group.days.map((day) => this.dayRow(day))),
      ]),
    );
    return el('div', { class: 't-wrap j-wrap' }, [head, ...groups]);
  }

  /** One day in the list: its date, its title, its line, and how many stories and photos. @param {JournalEntry} day */
  dayRow(day) {
    const meta = [`${day.stories} ${day.stories === 1 ? 'story' : 'stories'}`, ...(day.photos > 0 ? [`${day.photos} ${day.photos === 1 ? 'photo' : 'photos'}`] : [])].join(' · ');
    return el('a', { class: 'j-day-row', href: entryPath(day.key), 'data-journal': entryPath(day.key) }, [
      el('span', { class: 'j-day-date' }, [shortWeekday(day.key), el('b', {}, [String(Number(day.key.slice(8)))])]),
      el('span', { class: 'j-day-main' }, [el('span', { class: 'j-day-title' }, [day.title]), ...(day.oneLine === null ? [] : [el('span', { class: 'j-day-line' }, [day.oneLine])])]),
      el('span', { class: 'j-day-meta' }, [meta]),
    ]);
  }

  /** "Nothing here", for a key no entry has, or a storyline no day names. @param {string} back @param {string} label */
  journalMissing(back, label) {
    return el('div', { class: 't-wrap j-wrap' }, [
      el('div', { class: 't-head' }, [el('div', {}, [el('h1', {}, ['Nothing here']), el('p', {}, ['The journal has no page at this address.'])])]),
      el('a', { class: 't-btn', href: back, 'data-journal': back }, [label]),
    ]);
  }

  /** A day or a week, read: the card, the stories and the close, or the chapter and its days; Edit opens the whole text. */
  entryView() {
    if (this.route.view !== 'entry') return el('div');
    const key = this.route.key;
    const read = this.entries.get(key);
    if (kindOf(key) === null || (this.entryMissing.has(key) && read === undefined)) return this.journalMissing(JOURNAL_PATH, 'Back to the journal');
    if (read === undefined) return el('div', { class: 't-wrap j-wrap' }, [el('div', { class: 't-empty' }, ['Loading…'])]);
    const editing = this.journalEdits.get(key);
    if (editing !== undefined) return this.journalEditor(read, editing);
    const page = parsePage(read.text);
    const week = read.kind === 'week';
    const crumbs = el('div', { class: 'j-crumbs' }, [
      el('span', {}, [
        el('a', { href: JOURNAL_PATH, 'data-journal': JOURNAL_PATH }, ['Journal']),
        ...(week ? [] : [' · ', el('a', { href: this.journal.some((entry) => entry.key === weekOf(key)) ? entryPath(weekOf(key)) : JOURNAL_PATH, 'data-journal': this.journal.some((entry) => entry.key === weekOf(key)) ? entryPath(weekOf(key)) : JOURNAL_PATH }, [weekName(weekOf(key))])]),
      ]),
      el('span', { class: 'j-crumbs-right' }, [
        el('span', {}, [`Version ${read.version} · ${read.actor === 'owner' ? 'yours' : 'the sync'}, ${ago(read.savedAt)}`]),
        el('button', { type: 'button', class: 't-text-btn', 'data-act': 'journal-edit' }, [icon('pen'), 'Edit']),
      ]),
    ]);
    if (page === null) return el('div', { class: 't-wrap j-wrap' }, [el('article', { class: 'j-page' }, [crumbs, el('pre', { class: 'j-raw' }, [read.text])])]);
    /** @type {Node[]} */
    const card = [el('h1', { class: 'j-title' }, [page.title])];
    if (page.subtitle !== null) card.push(el('p', { class: 'j-sub' }, [page.subtitle]));
    if (page.oneLine !== null) card.push(el('p', { class: 'j-one' }, [page.oneLine]));
    if (page.contents.length > 0 && page.stories.length > 1) {
      card.push(
        el(
          'ol',
          { class: 'j-toc' },
          page.contents.map((line, i) =>
            el('li', {}, [
              el('button', { type: 'button', class: 'j-toc-item', 'data-act': 'journal-jump', 'data-story': String(i) }, [
                el('span', { class: 'j-toc-when' }, [line.when ?? '']),
                el('span', { class: 'j-toc-what' }, [line.title]),
              ]),
            ]),
          ),
        ),
      );
    }
    const margin = this.marginRows(page);
    if (margin.length > 0) card.push(el('div', { class: 'j-margin' }, margin));
    /** @type {Node[]} */
    const body = [];
    if (week) body.push(el('div', { class: 'j-story' }, this.journalBlocks(page.body)));
    page.stories.forEach((story, i) => {
      body.push(el('div', { class: 'j-sep', 'aria-hidden': 'true' }, ['· · ·']));
      body.push(
        el('section', { class: 'j-story', 'data-story': String(i) }, [
          ...(story.title === null ? [] : [el('h2', {}, [story.title])]),
          ...(story.when === null ? [] : [el('p', { class: 'j-when' }, [story.when])]),
          ...this.journalBlocks(story.blocks),
        ]),
      );
    });
    const close = this.closeOf(key, page, week);
    if (close.length > 0) body.push(el('div', { class: 'j-sep', 'aria-hidden': 'true' }, ['· · ·']), el('div', { class: 'j-close' }, close));
    if (week) {
      const days = this.journal.filter((entry) => entry.kind === 'day' && weekOf(entry.key) === key);
      if (days.length > 0) body.push(el('section', { class: 'j-week' }, [el('div', { class: 'j-week-head' }, [el('h2', {}, ['The days'])]), el('div', { class: 'j-days' }, days.map((day) => this.dayRow(day)))]));
    }
    return el('div', { class: 't-wrap j-wrap' }, [el('article', { class: 'j-page' }, [crumbs, ...card, ...body, this.pager(key)])]);
  }

  /** The margin: people (each opens their page when the name is one person's), wins, storylines, and a week's own lines. @param {JournalPage} page */
  marginRows(page) {
    /** @param {string} label @param {(Node | string)[]} value */
    const row = (label, value) => el('div', { class: 'j-margin-row' }, [el('span', { class: 'j-label' }, [label]), el('span', { class: 'j-margin-value' }, value)]);
    /** @type {Node[]} */
    const rows = [];
    if (page.people.length > 0) {
      rows.push(
        row('People', [
          el(
            'span',
            { class: 'j-chips' },
            page.people.map((name) => {
              const matches = this.people.filter((one) => (one.name ?? '').trim().toLowerCase() === name.trim().toLowerCase());
              const one = matches.length === 1 ? matches[0] : undefined;
              return one === undefined ? el('span', { class: 'j-chip' }, [name]) : el('a', { class: 'j-chip', href: personPath(one), 'data-person': String(one.number) }, [name]);
            }),
          ),
        ]),
      );
    }
    if (page.wins.length > 0) rows.push(row('Wins', [page.wins.join(' · ')]));
    if (page.storylines.length > 0) {
      const today = this.today();
      rows.push(
        row('Storylines', [
          el(
            'span',
            { class: 'j-lines' },
            page.storylines.map((line) => {
              const trail = this.trails.find((one) => one.name === line.name);
              const count = trail === undefined ? null : countdownOn(trail.days, today);
              return el('a', { class: 'j-line', href: storylinePath(line.name), 'data-journal': storylinePath(line.name), ...(line.mark === null ? {} : { 'data-mark': line.mark }) }, [
                el('b', {}, [line.name, ...(line.mark === null ? [] : [el('small', {}, [` ${line.mark}`])])]),
                el('span', { class: 'j-line-state' }, [line.state]),
                ...(count === null ? [] : [el('span', { class: 'j-pill' }, [shortLeft(count.left)])]),
              ]);
            }),
          ),
        ]),
      );
    }
    if (page.quiet !== null) rows.push(row('Quiet', [page.quiet]));
    for (const note of page.notes) rows.push(row(note.label, [note.text]));
    return rows;
  }

  /** A day's close (sitting with, still asking, the question with its answer, what came of it, the note), or a week's ahead. @param {string} key @param {JournalPage} page @param {boolean} week */
  closeOf(key, page, week) {
    /** @type {Node[]} */
    const close = [];
    /** @param {string} label @param {string} words */
    const said = (label, words) => el('div', {}, [el('div', { class: 'j-label' }, [label]), el('p', { class: 'j-said' }, [words])]);
    if (page.sittingWith !== null) close.push(said('Sitting with', page.sittingWith));
    if (page.stillAsking !== null) close.push(said('Still asking', page.stillAsking));
    if (page.question !== null && !week) close.push(this.questionBox(key, page.question, "Tomorrow's question"));
    if (page.weekAhead !== null) close.push(said('The week ahead', page.weekAhead));
    if (page.arrows.length > 0) close.push(el('div', {}, [el('div', { class: 'j-label' }, ['What came of it']), el('ul', { class: 'j-made' }, page.arrows.map((runs) => el('li', {}, this.journalInline(runs))))]));
    if (page.note !== null) close.push(el('p', { class: 'j-note' }, [page.note]));
    return close;
  }

  /** The previous and next entry of the same kind. @param {string} key */
  pager(key) {
    const kind = kindOf(key);
    const same = this.journal.filter((entry) => entry.kind === kind);
    const at = same.findIndex((entry) => entry.key === key);
    const newer = at > 0 ? same[at - 1] : undefined;
    const older = at >= 0 ? same[at + 1] : undefined;
    /** @param {JournalEntry | undefined} entry @param {string} label */
    const link = (entry, label) =>
      entry === undefined ? el('span') : el('a', { href: entryPath(entry.key), 'data-journal': entryPath(entry.key) }, [label, el('b', {}, [entry.title])]);
    return el('nav', { class: 'j-pager', 'aria-label': 'Days' }, [link(older, '← Earlier'), link(newer, 'Later →')]);
  }

  /** His hand edit: the entry's whole text in one box, saved on the version it was opened at. @param {JournalRead} read @param {JournalEdit} editing */
  journalEditor(read, editing) {
    const box = el('textarea', { id: 'journal-edit', class: 'j-edit-box', spellcheck: 'true', 'aria-label': 'The page' });
    if (box instanceof HTMLTextAreaElement) box.value = editing.text;
    return el('div', { class: 't-wrap j-wrap' }, [
      el('form', { class: 'j-page', 'data-submit': 'journal-edit' }, [
        el('div', { class: 'j-crumbs' }, [
          el('span', {}, [el('a', { href: JOURNAL_PATH, 'data-journal': JOURNAL_PATH, title: 'Your words stay here until you save or cancel' }, ['← Journal'])]),
          el('span', {}, [`Opened at version ${editing.base}`]),
        ]),
        el('h1', { class: 'j-edit-title' }, [`Editing ${parsePage(read.text)?.title ?? read.key}`]),
        ...(editing.stale
          ? [
              el('div', { class: 'j-stale', role: 'alert' }, [
                'The sync changed this day since you opened it. Copy your change, reload, and paste it in. ',
                el('button', { type: 'button', class: 't-text-btn', 'data-act': 'journal-reload' }, ['Reload']),
              ]),
            ]
          : []),
        ...(editing.problem === '' ? [] : [el('div', { class: 'j-stale', role: 'alert' }, [editing.problem])]),
        box,
        el('div', { class: 'j-edit-bar' }, [
          el('span', { class: 't-hint' }, [kbd('⌘'), kbd('↵'), ' saves · your words stay until you save or cancel']),
          el('span', { class: 'j-acts' }, [
            el('button', { type: 'button', class: 't-btn', 'data-act': 'journal-cancel' }, ['Cancel']),
            el('button', { type: 'submit', class: 't-btn t-btn-primary', ...(editing.busy ? { disabled: '' } : {}) }, [editing.busy ? 'Saving…' : 'Save']),
          ]),
        ]),
        el('dl', { class: 'j-grammar' }, [
          ...[
            ['## Title', 'the day, with its italic line under it'],
            ['### Story', 'a story, with its own italic when'],
            ['· · ·', 'between the card, each story and the close'],
            ['> words', 'the quote of a story'],
            ['**Label:** …', 'a margin line: People, Wins, Storyline · name, Sitting with'],
            ['![caption](photo:…)', 'a photo the sync uploaded'],
          ].flatMap(([form, means]) => [el('dt', {}, [el('code', {}, [form ?? ''])]), el('dd', {}, [means ?? ''])]),
        ]),
      ]),
    ]);
  }

  /** The storylines: every trail across the last two weeks of days, quiet ones greyed after five days with no news. */
  storylinesView() {
    const empty = this.journalState();
    const head = this.journalHead('storylines', 'Every storyline, and the days it moved.');
    if (empty !== null) return el('div', { class: 't-wrap j-wrap' }, [head, empty]);
    if (this.trails.length === 0) return el('div', { class: 't-wrap j-wrap' }, [head, el('div', { class: 't-empty' }, ['No storyline yet. A day names one in its margin.'])]);
    const today = this.today();
    const last = this.trails.reduce((latest, trail) => (trail.last > latest ? trail.last : latest), '');
    const days = Array.from({ length: TRAIL_DAYS }, (_, i) => addJournalDays(last, i - TRAIL_DAYS + 1));
    const rows = this.trails.map((trail) => {
      const touched = new Map(trail.days.map((touch) => [touch.key, touch]));
      const count = countdownOn(trail.days, today);
      const quiet = trail.mark === 'closed' || daysBetween(trail.last, today) > QUIET_DAYS;
      return el('tr', quiet ? { 'data-quiet': '' } : {}, [
        el('th', { scope: 'row', class: 'j-trail-name' }, [el('a', { href: storylinePath(trail.name), 'data-journal': storylinePath(trail.name) }, [trail.name])]),
        ...days.map((day) => {
          const touch = touched.get(day);
          return el('td', { class: 'j-trail-cell' }, [touch === undefined ? el('span', { class: 'j-none' }) : el('span', { class: 'j-dot', title: touch.state, ...(touch.mark === null ? {} : { 'data-mark': touch.mark }) })]);
        }),
        el('td', { class: 'j-trail-state' }, [trail.state, ...(count === null ? [] : [' ', el('span', { class: 'j-pill' }, [shortLeft(count.left)])])]),
      ]);
    });
    return el('div', { class: 't-wrap j-wrap' }, [
      head,
      el('div', { class: 'j-trail-box' }, [
        el('table', { class: 'j-trail' }, [
          el('thead', {}, [el('tr', {}, [el('th', { scope: 'col' }, ['Storyline']), ...days.map((day) => el('th', { scope: 'col' }, [narrowWeekday(day), el('br'), String(Number(day.slice(8)))])), el('th', { scope: 'col' }, ['Where it stands'])])]),
          el('tbody', {}, rows),
        ]),
      ]),
      el('p', { class: 'j-legend' }, [el('span', { class: 'j-dot' }), ' moved that day · ', el('span', { class: 'j-dot', 'data-mark': 'new' }), ' new · ', el('span', { class: 'j-dot', 'data-mark': 'closed' }), ` closed · grey: no news for ${QUIET_DAYS} days`]),
    ]);
  }

  /** One storyline: its countdown, then every day it touched, oldest first, with what each day said. */
  storylineView() {
    if (this.route.view !== 'storyline') return el('div');
    const empty = this.journalState();
    if (empty !== null) return el('div', { class: 't-wrap j-wrap' }, [this.journalHead('storylines', ''), empty]);
    const slug = this.route.slug;
    const trail = this.trails.find((one) => storylineSlug(one.name) === slug);
    if (trail === undefined) return this.journalMissing(STORYLINES_PATH, 'Every storyline');
    const count = countdownOn(trail.days, this.today());
    return el('div', { class: 't-wrap j-wrap' }, [
      el('article', { class: 'j-page' }, [
        el('div', { class: 'j-crumbs' }, [el('span', {}, [el('a', { href: STORYLINES_PATH, 'data-journal': STORYLINES_PATH }, ['Storylines'])])]),
        el('h1', { class: 'j-title' }, [trail.name]),
        el('p', { class: 'j-sub' }, [`${trail.days.length} ${trail.days.length === 1 ? 'day' : 'days'}, from ${longDay(trail.first)}${trail.mark === 'closed' ? `, closed on ${longDay(trail.last)}` : ''}`]),
        ...(count === null ? [] : [el('p', { class: 'j-big' }, [shortLeft(count.left), el('small', {}, [` to ${longDay(count.target)}`])])]),
        el(
          'ol',
          { class: 'j-touches' },
          trail.days.map((touch) => {
            const target = countdownTarget(touch.state, touch.key);
            return el('li', touch.mark === null ? {} : { 'data-mark': touch.mark }, [
              el('div', { class: 'j-touch-day' }, [el('a', { href: entryPath(touch.key), 'data-journal': entryPath(touch.key) }, [longDay(touch.key)]), ...(touch.mark === null ? [] : [' · ', touch.mark])]),
              el('div', { class: 'j-touch-state' }, [touch.state]),
              ...(target === null ? [] : [el('div', { class: 't-hint' }, [`counts down to ${longDay(target)}`])]),
            ]);
          }),
        ),
      ]),
    ]);
  }

  /** Opens his hand edit of the entry shown, from its newest text, or the words he was writing when he left it. */
  startJournalEdit() {
    if (this.route.view !== 'entry') return;
    const read = this.entries.get(this.route.key);
    if (read === undefined) return;
    if (!this.journalEdits.has(read.key)) this.journalEdits.set(read.key, { key: read.key, base: read.newest, text: read.text, stale: false, busy: false, problem: '' });
    this.render();
    const box = this.main.querySelector('#journal-edit');
    if (box instanceof HTMLTextAreaElement) box.focus();
  }

  /** Saves his hand edit on the version it was opened at; a save the sync overtook keeps his words in the box. */
  async saveJournalEdit() {
    const editing = this.route.view === 'entry' ? this.journalEdits.get(this.route.key) : undefined;
    if (editing === undefined || editing.busy) return;
    editing.busy = true;
    editing.stale = false;
    editing.problem = '';
    this.keepScroll = true;
    this.render();
    /** @type {number} */
    let version;
    try {
      version = await saveJournal(editing.key, editing.text, editing.base);
    } catch (error) {
      editing.busy = false;
      if (error instanceof Failed && error.message === 'stale') editing.stale = true;
      else if (error instanceof Failed && error.message === 'journal') editing.problem = 'This page needs a "## " title on its first line, and must be under 64,000 characters.';
      else if (error instanceof Failed && error.message === 'photo') editing.problem = "A photo on this page isn't one the sync uploaded. Keep each photo line as it was.";
      else this.fail(error, "The page wasn't saved. Your words are still in the box.");
      this.keepScroll = true;
      this.render();
      return;
    }
    // Saved: the draft ends here, whatever the read after it does.
    this.journalEdits.delete(editing.key);
    this.say(`Saved as version ${version}`, null);
    try {
      await this.loadEntry(editing.key);
    } catch (error) {
      this.fail(error, `Saved as version ${version}, but the page didn't load again.`);
    }
    void this.loadJournal();
    this.keepScroll = true;
    this.render();
  }

  /** After a refused save: the day as the sync left it, opened again in the box, once he has copied his change. */
  async reloadJournalEdit() {
    const editing = this.route.view === 'entry' ? this.journalEdits.get(this.route.key) : undefined;
    if (editing === undefined) return;
    try {
      await this.loadEntry(editing.key);
    } catch (error) {
      this.fail(error, "The day didn't load.");
      return;
    }
    const read = this.entries.get(editing.key);
    if (read === undefined) this.journalEdits.delete(editing.key);
    else this.journalEdits.set(read.key, { key: read.key, base: read.newest, text: read.text, stale: false, busy: false, problem: '' });
    this.keepScroll = true;
    this.render();
  }

  /**
   * Keeps his typed answer to a day's question: shown at once, with Undo, which brings back the answer before it (or
   * none), since every answer is kept and the newest is the answer.
   * @param {string} key
   */
  async saveJournalAnswer(key) {
    const body = (this.answerDrafts.get(key) ?? '').trim();
    const read = this.entries.get(key);
    if (body === '' || read === undefined) return;
    const before = read.answers[read.answers.length - 1]?.body ?? '';
    this.entries.set(key, { ...read, answers: [...read.answers, { id: 0, body, createdAt: new Date().toISOString() }] });
    this.answerDrafts.delete(key);
    this.answerOpen.delete(key);
    this.keepScroll = true;
    this.render();
    try {
      await answerJournal(key, body);
      await this.loadEntry(key);
    } catch (error) {
      this.entries.set(key, read);
      this.answerDrafts.set(key, body);
      this.answerOpen.add(key);
      this.keepScroll = true;
      this.render();
      this.fail(error, "Your answer wasn't kept.");
      return;
    }
    this.keepScroll = true;
    this.render();
    this.say('Answer kept', async () => {
      try {
        await answerJournal(key, before);
        await this.loadEntry(key);
      } catch (error) {
        this.fail(error, "The answer wasn't put back.");
        return;
      }
      this.keepScroll = true;
      this.render();
      this.say('Undone', null);
    });
  }

  /** An invited person's home: the threads shared with them, most recently active first. */
  mineView() {
    const mine = this.mine();
    return el('div', { class: 't-wrap' }, [
      el('div', { class: 't-head' }, [el('div', {}, [el('h1', {}, ['Shared with you']), el('p', {}, ['What Suresh shared with you: collections first, then threads, newest activity first.'])])]),
      ...this.nextMeetingCard('Your next meeting'),
      ...(this.sharedCollections.length > 0
        ? [
            el('section', { class: 't-section' }, [
              el('div', { class: 't-section-head' }, [el('h2', {}, ['Collections']), el('span', { class: 't-n' }, [String(this.sharedCollections.length)])]),
              el('div', { class: 't-list' }, this.sharedCollections.map((one) => this.collectionRow(one))),
            ]),
          ]
        : []),
      el('section', { class: 't-section' }, [
        ...(this.sharedCollections.length > 0 ? [el('div', { class: 't-section-head' }, [el('h2', {}, ['Threads']), el('span', { class: 't-n' }, [String(mine.length)])])] : []),
        el('div', { class: 't-list' }, mine.length > 0 ? mine.map((thread) => this.row(thread, firstLine(thread), { quiet: ['received'] })) : [el('div', { class: 't-empty' }, [this.sharedCollections.length > 0 ? 'No thread is shared with you on its own.' : 'Nothing is shared with you yet.'])]),
      ]),
      el('p', { class: 't-note' }, ['Only what Suresh invites you to shows here. A collection shows every thread in it, the ones he adds later too.']),
    ]);
  }

  listView() {
    const list = this.inTab(this.tab, this.only);
    const filters = el('div', { class: 't-filters', role: 'group', 'aria-label': 'Space' }, [
      el('a', { class: 't-filter', href: listPath(this.tab, this.only, null), 'data-space': '', 'aria-current': String(this.space === null) }, ['All spaces']),
      ...SPACES.map((space) =>
        el('a', { class: 't-filter', href: listPath(this.tab, this.only, space.slug), 'data-space': space.slug, 'aria-current': String(this.space === space.slug) }, [space.label]),
      ),
    ]);
    const tabs = el(
      'div',
      { class: 't-tabs', role: 'tablist', 'aria-label': 'Where it stands' },
      // The keys 1 and 2 also open each tab (keys.js, and the keys sheet lists them); the tabs show only their counts.
      TABS.map((tab) =>
        el('a', { class: 't-tab', role: 'tab', href: listPath(tab, null, this.space), 'data-tab': tab, 'aria-selected': String(this.tab === tab) }, [
          TAB_NAMES[tab],
          el('span', { class: 't-nav-count' }, [String(this.inTab(tab).length)]),
        ]),
      ),
    );
    // Pending's counts, in the space shown: each shows only its own status, and pressed again shows them all.
    const counts =
      this.tab === 'pending'
        ? [
            el(
              'div',
              { class: 't-counts', role: 'group', 'aria-label': 'Show only' },
              countWords(breakdown(this.inTab('pending'))).flatMap(({ status, words }, at) => [
                ...(at > 0 ? [el('span', { class: 't-counts-dot', 'aria-hidden': 'true' }, ['·'])] : []),
                el('button', { type: 'button', class: 't-count', 'data-act': 'only', 'data-only': status, 'aria-pressed': String(this.only === status) }, [words]),
              ]),
            ),
          ]
        : [];
    const empty = this.tab === 'done' ? 'Nothing done yet.' : this.only === 'received' ? 'All sorted.' : 'Nothing pending.';
    return el('div', { class: 't-wrap' }, [
      el('div', { class: 't-head' }, [
        el('div', {}, [
          el('h1', {}, [this.space === null ? 'Threads' : spaceLabel(this.space)]),
          el('p', {}, [this.space === null ? "What's still open, and what's done." : `Threads in ${spaceLabel(this.space)}: what's still open, and what's done.`]),
        ]),
        el('button', { type: 'button', class: 't-btn', 'data-act': 'new' }, [icon('plus'), 'New thread']),
      ]),
      filters,
      el('div', {}, [
        tabs,
        ...counts,
        el(
          'div',
          { class: 't-list t-list-tabbed', role: 'tabpanel' },
          list.length > 0
            ? list.map((thread) => this.row(thread, this.rowLine(thread), { quiet: this.tab === 'done' ? ['done'] : [] }))
            : [el('div', { class: 't-empty' }, [empty])],
        ),
      ]),
    ]);
  }

  /** "Nothing here", at a link that opens no thread: a wrong key, or one of a thread he took back from public. */
  goneView() {
    return el('div', { class: 't-wrap' }, [
      el('div', { class: 't-missing' }, [
        el('h1', {}, ['Nothing here']),
        el('p', {}, [this.member ? "There's no public thread at this link." : "There's no public thread at this link. If you took it back, the thread is still in your list."]),
        el('a', { href: ME, 'data-go': 'today' }, [this.member ? 'Back to your threads' : 'Back to Today']),
      ]),
    ]);
  }

  threadView() {
    if (this.missing !== null || this.shown === null) {
      return el('div', { class: 't-wrap' }, [
        el('div', { class: 't-missing' }, [
          el('h1', {}, [this.missing !== null ? 'Nothing here' : 'Loading…']),
          el('p', {}, [this.missing !== null ? `There's no thread #${this.missing}.` : '']),
          el('a', { href: ME, 'data-go': 'today' }, [this.member ? 'Back to your threads' : 'Back to Today']),
        ]),
      ]);
    }
    const thread = this.shown.thread;
    if (this.editing) return this.editorView(thread, this.editing);
    const list = this.walk();
    const at = list.indexOf(thread.number);
    const visitor = thread.source === 'talk';
    const pager = el('span', { class: 't-pager' }, [
      el('button', { type: 'button', 'data-act': 'prev', 'aria-label': 'Previous thread (K)', ...(at <= 0 ? { disabled: '' } : {}) }, [icon('up')]),
      el('button', { type: 'button', 'data-act': 'next', 'aria-label': 'Next thread (J)', ...(at < 0 || at >= list.length - 1 ? { disabled: '' } : {}) }, [icon('down')]),
      el('button', { type: 'button', 'data-act': 'back', 'aria-label': this.from === 'collection' ? 'Back to the collection (Esc)' : 'Back to the list (Esc)' }, [icon('x')]),
    ]);
    const crumbs = el('div', { class: 't-crumbs' }, [
      thread.space === null || this.member
        ? el('span', {}, [spaceLabel(thread.space)])
        : el('a', { href: listPath(tabOf(thread.status), null, thread.space), 'data-space': thread.space }, [spaceLabel(thread.space)]),
      el('span', {}, ['/']),
      el('span', {}, [`#${thread.number}`]),
      el('span', { class: 't-chip' }, [STATUS_NAMES[thread.status]]),
      ...(thread.publicAt ? [publicChip()] : []),
      pager,
    ]);
    const sender = thread.senderName?.trim() || 'Someone';
    const asked = answeredAsk(thread);
    const by = this.member
      ? ['Suresh shared this with you']
      : asked
        ? [
            this.nameNode(thread.senderNumber, sender),
            '· answered',
            asked.number === undefined ? el('i', {}, [asked.title ?? '']) : el('a', { href: `/threads/${asked.number}`, 'data-thread': String(asked.number) }, [el('i', {}, [asked.title ?? ''])]),
          ]
      : visitor
        ? [this.nameNode(thread.senderNumber, sender), ' sent this from the site']
        : thread.source === 'told'
          ? [this.nameNode(thread.senderNumber, sender), ' told you this']
          : [startedLine(this.shown.events[0]?.actor, this.member)];
    // An ask's summary is his private label: strangers read its title alone, so the head says so.
    const summaryNote = summaryNoteFor(askOf(thread) !== null, this.member);
    const summary = thread.summary
      ? el('section', { class: 't-summary', 'aria-label': 'Summary' }, [
          el('div', { class: 't-summary-head' }, [el('span', {}, ['Summary']), el('span', {}, [summaryNote])]),
          summaryBody(thread.summary),
        ])
      : this.member
        ? el('section', { class: 't-summary t-summary-empty', 'aria-label': 'Summary' }, ['No summary yet.'])
        : el('section', { class: 't-summary t-summary-empty', 'aria-label': 'Summary' }, ['No summary yet. The sync writes one at its next pass, or press ', kbd('W'), ' to write it.']);
    const text = this.mainSection(thread, this.shown.page);
    const places = placesOf(this.shown.comments);
    const paged = thread.main === 'page' && this.shown.page !== null;
    const beside = paged && !this.columnless() && (places.words.length > 0 || this.wordsDraft !== null);
    const doc = el('article', { class: 't-doc' }, [
      ...this.walkBar(thread),
      crumbs,
      el('h1', { class: 't-title' }, [el('span', { class: 't-tn' }, [`#${thread.number}`]), ' ', titleOf(thread)]),
      // The byline's last words and its time sit in one box, so the line's gaps never part a link from its comma.
      el('div', { class: 't-byline' }, [...by.slice(0, -1), el('span', {}, [...by.slice(-1), `, ${when(thread.createdAt)} · updated ${ago(thread.activityAt)} ago`])]),
      ...(this.member ? [] : [this.moves(thread)]),
      ...this.askStrip(thread),
      ...this.meetingStrip(thread),
      ...this.eventStrip(thread),
      ...this.reminderStrip(thread),
      summary,
      ...(this.reply ? [this.replyPanel(this.reply)] : []),
      ...this.answeredSection(thread),
      ...text,
      ...(paged && this.columnless() ? this.pageDiscussions(places, thread) : []),
      el('div', { class: 't-feed' }, this.feed(this.shown, thread, places)),
      ...(this.shown.truncated ? [el('p', { class: 't-note' }, ['Only the first 500 comments and events are shown.'])] : []),
      this.composer(thread),
    ]);
    const details = this.member ? this.memberDetails(thread) : this.details(thread);
    const cards = beside
      ? [
          el('div', { class: 't-rail-head' }, ['Discussions on the page']),
          el('div', { class: 't-rail-cards', 'data-rail-cards': '' }, [
            ...places.words.filter((said) => this.talk.anchors.get(said.id) !== null).map((said) => this.discCard(said, places, thread)),
            ...(this.wordsDraft ? [this.draftCard()] : []),
          ]),
        ]
      : [];
    return el('div', beside ? { class: 't-thread', 'data-rail': '' } : { class: 't-thread' }, [doc, el('div', { class: 't-rail' }, [details, ...cards])]);
  }

  /**
   * A thread's main section: its page, its link, or its text (a visitor's own words as typed, else Markdown). A page
   * thread still waiting for its call shows nothing in the page's place, so nothing jumps when it arrives.
   * @param {Thread} thread
   * @param {Page | null} page
   * @returns {HTMLElement[]}
   */
  mainSection(thread, page) {
    if (thread.main === 'page') return page ? [this.pageSection(thread, page)] : [];
    if (thread.main === 'link' && thread.link) return [linkCard(thread.link)];
    if (thread.source !== 'talk') return [prose(thread.body)];
    const name = thread.senderName?.trim() || 'Someone';
    return [
      el('div', { class: 't-byline' }, [
        avatar('visitor', thread.senderName ?? ''),
        el('span', {}, [el('b', {}, [this.nameNode(thread.senderNumber, name)]), ` wrote, ${when(thread.createdAt)}${thread.senderEmail ? ` · ${thread.senderEmail}` : ''}`]),
      ]),
      plain(thread.body),
    ];
  }

  /**
   * A thread's page: its bar (the version shown, when it was saved, Versions, Open in Claude for the owner when
   * the version names its claude.ai address, Present, Full screen) over its frame, which loads the version from the
   * thread's own call. The frame is 600 px tall until the page says its height.
   * @param {Thread} thread
   * @param {Page} page
   */
  pageSection(thread, page) {
    const version = this.pageVersions.get(thread.number) ?? page.version;
    const shown = page.versions.find((one) => one.version === version) ?? page.versions[page.versions.length - 1];
    const number = shown?.version ?? page.version;
    const older = number !== page.version;
    const bar = el('div', { class: 't-page-bar' }, [
      icon('doc'),
      el('b', {}, ['Page']),
      el('span', {}, [`version ${number} · saved ${shown ? when(shown.savedAt) : ''}`]),
      ...(older ? [el('span', { class: 't-page-old' }, [`An earlier version. The newest is ${page.version}.`])] : []),
      el('span', { class: 't-grow' }),
      ...(page.versions.length > 1 ? [el('button', { type: 'button', class: 't-btn', 'data-act': 'page-versions' }, ['Versions'])] : []),
      ...(shown?.source ? [el('a', { class: 't-btn', href: shown.source, target: '_blank', rel: 'noopener' }, ['Open in Claude'])] : []),
      ...(this.pageFull && this.shown && placesOf(this.shown.comments).words.length > 0
        ? [el('button', { type: 'button', class: 't-btn', 'data-act': 'discussions' }, [`Discussions · ${placesOf(this.shown.comments).words.filter((said) => this.talk.anchors.get(said.id) !== null).length}`])]
        : []),
      ...this.presentButton(),
      el('button', { type: 'button', class: 't-btn', 'data-act': 'page-full' }, [this.pageFull ? 'Back to thread' : 'Full screen']),
    ]);
    const frame = el('iframe', { class: 't-page-frame', sandbox: PAGE_SANDBOX, src: pageAddress(thread.number, number), title: `Page, version ${number}`, loading: 'lazy' });
    return el('section', { class: 't-page', 'aria-label': 'Page', 'data-page-key': `${thread.number}-${number}`, 'data-full': String(this.pageFull) }, [bar, frame]);
  }

  /**
   * Present, the button in a page's bar that puts the page alone on the whole screen: none where the browser offers
   * no full screen.
   */
  presentButton() {
    if (document.fullscreenEnabled !== true) return [];
    return [el('button', { type: 'button', class: 't-btn', 'data-act': 'page-present' }, ['Present'])];
  }

  /**
   * Puts the page whose bar holds `button` alone on the whole screen, and the keyboard in it, so arrow keys and a
   * clicker move a deck with no click inside first. The threads page asks on the frame's behalf: a sealed page has no
   * full-screen right of its own. The browser's own Esc leaves. A refusal leaves everything as it is.
   * @param {HTMLElement} button
   */
  async present(button) {
    const frame = button.closest('.t-page')?.querySelector('.t-page-frame');
    if (!(frame instanceof HTMLIFrameElement)) return;
    this.presented = frame;
    try {
      await frame.requestFullscreen();
    } catch {
      this.presented = null;
      return;
    }
    frame.focus();
  }

  /**
   * Tells the page Present put on the whole screen that it presents, and when it leaves, that it no longer does
   * (`presentingFor`), so the bridge draws none of the thread's marks on it meanwhile: no underline, no Comment.
   */
  onPresenting() {
    const frame = this.presented;
    if (frame === null) return;
    const on = presenting(frame);
    frame.contentWindow?.postMessage(presentingFor(on), '*');
    if (!on) this.presented = null;
  }

  /**
   * A message from a page's frame (frame/bridge.js), taken only from the open page's own frame and only as one of the
   * kinds page-talk.js reads. Its height, as a number in range, sizes the frame wherever it is, except while the page
   * presents, when the screen sizes it. Everything else is the signed-in thread's: `ready` (a page loaded) is answered
   * with `hello` and the discussion on it; `anchors` says where each discussion's words sit; and the three that ask
   * for something (`selected`, `answer`, `open`) are taken only while the frame holds the focus, which it does when
   * the reader clicked or typed in it or pressed Present, so a page script acting on its own at load is refused.
   * Present is the threads page's act on the frame, the page itself is never given full screen, and while it presents
   * the thread takes its answers and nothing else: a comment box or a discussion opened behind it would take the
   * keyboard where nobody can see. The page is told it presents (`onPresenting`), so it draws no marks meanwhile. An answer also has to name a question the page named in `ready`, at most ten a
   * minute from one frame, and is saved here as whoever is signed in. The public view answers its own frame
   * (`onPublicPageMessage`).
   * @param {MessageEvent} event
   */
  onPageMessage(event) {
    const signedIn = this.pub.hidden;
    const frame = (signedIn ? this.main : this.pubDoc).querySelector('.t-page-frame');
    if (!(frame instanceof HTMLIFrameElement) || event.source !== frame.contentWindow) return;
    const said = readPageMessage(/** @type {unknown} */ (event.data));
    if (said === null) return;
    if (said.kind === 'height') {
      // While it presents the screen sizes the frame; a height taken then would stay after leaving.
      if (!presenting(frame) && said.height >= PAGE_HEIGHT.min && said.height <= PAGE_HEIGHT.max) frame.style.height = `${Math.round(said.height)}px`;
      return;
    }
    if (this.route.view === 'ask') {
      this.onAskPageMessage(said, frame);
      return;
    }
    // A public collection's page is read only: it gets no greeting, so its questions show with no boxes.
    if (this.route.view === 'public-collection') return;
    if (!signedIn) {
      this.onPublicPageMessage(said, frame);
      return;
    }
    const thread = this.shown?.thread;
    if (this.route.view !== 'thread' || !thread || thread.main !== 'page') return;
    if (said.kind === 'ready') {
      this.talk = { ...freshTalk(), ready: true, questions: new Set(said.questions) };
      this.wordsDraft = null;
      // He reads an ask and the answers to it; he doesn't answer his own questions in someone else's thread.
      this.talk.hello = !this.member && thread.ask ? 'read' : 'member';
      frame.contentWindow?.postMessage(helloFor(this.talk.hello), '*');
      // A page that loads again while it presents hears so again.
      if (presenting(frame)) frame.contentWindow?.postMessage(presentingFor(true), '*');
      this.tellPage();
      return;
    }
    if (said.kind === 'anchors') {
      // Only a discussion found or lost changes what is drawn; the comment being written is drawn already.
      const found = (/** @type {Iterable<[string, number | null]>} */ pairs) => [...pairs].filter(([id]) => id !== DRAFT).map(([id, top]) => `${id}:${top === null}`).join(',');
      const before = found(this.talk.anchors);
      this.talk.anchors = new Map(said.anchors.map((one) => [one.id, one.top]));
      this.talk.questionTops = new Map(said.questions.map((one) => [one.id, one.top]));
      const after = found(this.talk.anchors);
      if (before !== after) {
        this.keepScroll = true;
        this.render();
      } else this.placeCards();
      return;
    }
    if (document.activeElement !== frame) return;
    if (presenting(frame) && said.kind !== 'answer') return;
    if (said.kind === 'selected') {
      this.wordsDraft = { quote: said.quote, prefix: said.prefix, suffix: said.suffix, top: said.top };
      this.wordsText = '';
      this.activeDisc = null;
      this.keepScroll = true;
      this.render();
      if (this.columnless()) this.openDiscussion(DRAFT);
      else focusIn(this.main, '#words-text');
    } else if (said.kind === 'open') {
      this.showDisc(said.id);
    } else if (said.kind === 'answer') {
      const now = Date.now();
      this.talk.answered = this.talk.answered.filter((at) => now - at < 60_000);
      // A page he only reads draws no box, so an answer from it is a page script's own: refused, nothing saved.
      if (this.talk.hello === null || !takesAnswers(this.talk.hello) || !this.talk.questions.has(said.question) || this.talk.answered.length >= ANSWERS_A_MINUTE) {
        frame.contentWindow?.postMessage({ [KEY]: 'saved', question: said.question, ok: false }, '*');
        return;
      }
      this.talk.answered.push(now);
      void this.saveAnswer(thread, said.question, said.body);
    }
  }

  /**
   * What a public thread's page says, for a visitor: a page that asks questions is answered `hello` as a visitor's, so
   * it draws its answer boxes alone, and is told the answers the public call gave; an answer is taken under the same
   * gates as a signed-in one (the frame's focus, ten a minute, a question the page named), needs the visitor's name
   * first (asking for it leaves a presenting page's full screen, so the box can be seen), and is sent with the site's
   * bot check as this browser's.
   * @param {import('./page-talk.js').FromPage} said
   * @param {HTMLIFrameElement} frame
   */
  onPublicPageMessage(said, frame) {
    const shown = this.publicShown;
    if (!shown || shown.thread.main !== 'page' || !shown.page) return;
    if (said.kind === 'ready') {
      this.talk = { ...freshTalk(), ready: true, questions: new Set(said.questions) };
      // A page that asks nothing is read as it is, as every public page was.
      if (said.questions.length === 0) return;
      this.talk.hello = 'visitor';
      frame.contentWindow?.postMessage(helloFor(this.talk.hello), '*');
      prepareBotCheck();
      this.renderPublic();
      this.tellPublicPage();
      return;
    }
    if (said.kind !== 'answer' || document.activeElement !== frame) return;
    const tell = (/** @type {string} */ problem) => frame.contentWindow?.postMessage({ [KEY]: 'saved', question: said.question, ok: false, problem }, '*');
    const now = Date.now();
    this.talk.answered = this.talk.answered.filter((at) => now - at < 60_000);
    if (!this.talk.questions.has(said.question) || this.talk.answered.length >= ANSWERS_A_MINUTE) {
      tell('That answer didn’t save. It is still in the box.');
      return;
    }
    if (this.visitor.naming) this.takeVisitorName();
    if (this.visitor.name === '') {
      tell(this.pageFull ? 'Add your name in the bar at the top first.' : 'Add your name above the page first.');
      this.visitor = { ...this.visitor, naming: true, missing: true };
      if (presenting(frame)) void document.exitFullscreen();
      this.renderPublic();
      focusIn(this.pubDoc, '#visitor-name');
      return;
    }
    this.talk.answered.push(now);
    void this.saveVisitorAnswer(shown.thread.number, said.question, said.body);
  }

  /**
   * Tells a public page the answers the public call gave, as given: the visitor's own, and other people's under the
   * questions they answered. Only when that changed.
   */
  tellPublicPage() {
    const shown = this.publicShown;
    const frame = this.pubDoc.querySelector('.t-page-frame');
    if (!this.talk.ready || shown === null || !(frame instanceof HTMLIFrameElement)) return;
    const comments = shown.comments.map((said) => ({
      id: '',
      author: said.author,
      name: said.name,
      state: 'shown',
      body: said.body,
      createdAt: said.createdAt,
      question: said.question ?? null,
      mine: said.mine === true,
    }));
    const message = discussionFor(placesOf(comments), { ownerName: 'Suresh', draft: null, active: null, asGiven: true });
    const text = JSON.stringify(message);
    if (text === this.talk.sent) return;
    this.talk.sent = text;
    frame.contentWindow?.postMessage(message, '*');
  }

  /**
   * Sends a visitor's answer as this browser's, with the name they gave, tells the page whether it was kept (and why
   * not), and reads the thread again, so their answer and the ones it opens show.
   * @param {number} number
   * @param {string} question
   * @param {string} body
   */
  async saveVisitorAnswer(number, question, body) {
    const frame = this.pubDoc.querySelector('.t-page-frame');
    const tell = (/** @type {boolean} */ ok, /** @type {string | null} */ problem) =>
      frame instanceof HTMLIFrameElement ? frame.contentWindow?.postMessage({ [KEY]: 'saved', question, ok, ...(problem === null ? {} : { problem }) }, '*') : undefined;
    try {
      await sendTo(`${publicThreadAddress(this.publicAddress ?? { number })}/answers`, { question, body, name: this.visitor.name, key: this.visitor.key });
    } catch (error) {
      const reason = error instanceof Error && 'reason' in error ? error.reason : 'failed';
      tell(
        false,
        reason === 'limit'
          ? 'Today’s limit for answers is reached. Your answer is still in the box; try again tomorrow.'
          : reason === 'gone'
            ? 'This page doesn’t take answers any more.'
            : 'That answer didn’t save. It is still in the box.',
      );
      return;
    }
    tell(true, null);
    await this.refreshPublic(number);
  }

  /** Reads a public thread again, as this visitor, by the address it was read by, and draws it, its page and what the page is told. @param {number} number */
  async refreshPublic(number) {
    try {
      this.publicShown = await showPublic(this.publicAddress ?? { number }, this.visitor.key);
    } catch {
      return;
    }
    this.renderPublic();
    this.tellPublicPage();
  }

  /** Takes the name typed in the public view's name box, when there is one, and keeps it with the key. */
  takeVisitorName() {
    const field = this.pubDoc.querySelector('#visitor-name');
    const name = field instanceof HTMLInputElement ? field.value.trim().slice(0, MAX_VISITOR_NAME) : this.visitor.name;
    if (name === '') return;
    this.visitor = { ...this.visitor, name, naming: false, missing: false, kept: keepVisitor(name, this.visitor.key) };
  }

  /** Forgets what the open page's frame said and what was being written on it, as another thread opens. */
  forgetPage() {
    this.talk = freshTalk();
    this.wordsDraft = null;
    this.wordsText = '';
    this.activeDisc = null;
    this.replyingTo = null;
  }

  /** Whether discussions open in a sheet rather than beside the page: below 1000 px, and in full screen. */
  columnless() {
    return !this.wide.matches || this.pageFull;
  }

  /** The page version shown on the open thread, or null when it shows no page. */
  shownVersion() {
    const shown = this.shown;
    if (!shown?.page) return null;
    return this.pageVersions.get(shown.thread.number) ?? shown.page.version;
  }

  /**
   * Tells the open page the discussion on it, once its frame said it is ready, and only when that changed: each
   * person's newest answer by name, the words of every discussion and of the comment being written, and the one
   * chosen. The frame has no address of its own, so it is posted to `*`, and holds only what the reader may read.
   */
  tellPage() {
    if (!this.talk.ready || !this.shown) return;
    const frame = this.main.querySelector('.t-page-frame');
    if (!(frame instanceof HTMLIFrameElement)) return;
    const words = this.wordsDraft ? { quote: this.wordsDraft.quote, prefix: this.wordsDraft.prefix, suffix: this.wordsDraft.suffix } : null;
    const message = discussionFor(placesOf(this.shown.comments), { ownerName: 'Suresh', draft: words, active: this.activeDisc ?? (words ? DRAFT : null) });
    const text = JSON.stringify(message);
    if (text === this.talk.sent) return;
    this.talk.sent = text;
    frame.contentWindow?.postMessage(message, '*');
  }

  /** Puts each card beside the page level with its words, pushed down where two would overlap. */
  placeCards() {
    const box = this.main.querySelector('[data-rail-cards]');
    const frame = this.main.querySelector('.t-page-frame');
    if (!(box instanceof HTMLElement) || !(frame instanceof HTMLElement)) return;
    const offset = frame.getBoundingClientRect().top - box.getBoundingClientRect().top;
    const cards = [...box.querySelectorAll('[data-card]')].filter((card) => card instanceof HTMLElement);
    const wanted = cards.map((card) => {
      const id = card.dataset.card ?? '';
      const top = id === DRAFT ? (this.wordsDraft?.top ?? 0) : (this.talk.anchors.get(id) ?? 0);
      return { id, want: offset + top - CARD_LIFT, height: card.offsetHeight };
    });
    const { placed, bottom } = stack(wanted, CARD_GAP);
    for (const card of cards) card.style.top = `${Math.round(placed.get(card.dataset.card ?? '') ?? 0)}px`;
    box.style.height = `${Math.round(bottom)}px`;
  }

  /**
   * Opens one discussion on the page's words, or all of them, or the comment being written, where there is no room
   * beside the page: a sheet, or in full screen a drawer.
   * @param {string} which a discussion's id, `draft`, or `all`
   */
  openDiscussion(which) {
    this.discussionShown = which;
    this.renderDiscussion();
    focusIn(this.dialog, which === DRAFT ? '#words-text' : '#reply-text');
  }

  /** Draws the open sheet or drawer of discussions again, as the thread now stands. */
  renderDiscussion() {
    const shown = this.shown;
    const which = this.discussionShown;
    if (!shown || which === null) return;
    const places = placesOf(shown.comments);
    const thread = shown.thread;
    const here = places.words.filter((said) => this.talk.anchors.get(said.id) !== null);
    const one = places.words.find((said) => said.id === which);
    const body =
      which === DRAFT && this.wordsDraft ? [this.draftCard()] : which === 'all' ? here.map((said) => this.discCard(said, places, thread)) : one ? [this.discCard(one, places, thread)] : [];
    const title = which === DRAFT ? 'Comment on these words' : which === 'all' ? 'Discussions on this page' : 'Discussion';
    this.openOverlay('discussion', title, this.pageFull ? 'drawer' : 'narrow', [this.sheetHead(title), el('div', { class: 't-sheet-body t-disc-list' }, body)]);
  }

  /**
   * Shows one discussion on the page's words: chosen in the page, beside it when there is room (scrolled to), else in
   * a sheet; in full screen the page scrolls to its words.
   * @param {string} id
   */
  showDisc(id) {
    this.activeDisc = id;
    this.keepScroll = true;
    this.render();
    const frame = this.main.querySelector('.t-page-frame');
    if (this.pageFull && frame instanceof HTMLIFrameElement) frame.contentWindow?.postMessage({ [KEY]: 'focus', id, scroll: true }, '*');
    if (this.columnless()) this.openDiscussion(id);
    else this.main.querySelector(`.t-rail [data-card="${id}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }

  /** Scrolls the thread to a question on its page, where the page said it sits. @param {string} question */
  showAnswer(question) {
    const frame = this.main.querySelector('.t-page-frame');
    if (!(frame instanceof HTMLElement)) return;
    const top = frame.getBoundingClientRect().top - this.main.getBoundingClientRect().top + this.main.scrollTop + (this.talk.questionTops.get(question) ?? 0) - 80;
    this.main.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  }

  /**
   * Saves an answer the page asked for, as whoever is signed in, and tells the page whether it was kept.
   * @param {Thread} thread
   * @param {string} question
   * @param {string} body
   */
  async saveAnswer(thread, question, body) {
    const frame = this.main.querySelector('.t-page-frame');
    const tell = (/** @type {boolean} */ ok) => (frame instanceof HTMLIFrameElement ? frame.contentWindow?.postMessage({ [KEY]: 'saved', question, ok }, '*') : undefined);
    try {
      await comment(thread.number, body, { question });
    } catch (error) {
      tell(false);
      this.fail(error, "That answer didn't save. It is still in its box on the page.");
      return;
    }
    tell(true);
    this.clearProblem();
    this.touchThread(thread.number);
    await this.refreshShown(thread.number);
    this.say(this.member ? `Answer saved on #${thread.number} as ${this.me}` : `Answer saved on #${thread.number}`, null);
  }

  /** Saves the comment written on the page's selected words, on the version shown. @param {Thread} thread */
  async sendWords(thread) {
    const draft = this.wordsDraft;
    const text = this.wordsText.trim();
    const version = this.shownVersion();
    if (!draft || text === '' || version === null) return;
    let saved;
    try {
      saved = await comment(thread.number, text, { quote: draft.quote, prefix: draft.prefix, suffix: draft.suffix, version });
    } catch (error) {
      this.fail(error, "The comment didn't save. It is still in the box.");
      return;
    }
    this.wordsDraft = null;
    this.wordsText = '';
    this.activeDisc = saved.id;
    if (this.overlay === 'discussion') this.discussionShown = saved.id;
    this.clearProblem();
    this.touchThread(thread.number);
    await this.refreshShown(thread.number);
    this.say(`Commented on the page's words on #${thread.number}`, null);
  }

  /** Saves the reply being written, under its comment, in that comment's audience. @param {Thread} thread */
  async sendReply(thread) {
    const parent = this.replyingTo;
    const text = (parent === null ? '' : (this.replyDrafts.get(parent) ?? '')).trim();
    if (parent === null || text === '') return;
    try {
      await comment(thread.number, text, { parent });
    } catch (error) {
      this.fail(error, "The reply didn't save. It is still in the box.");
      return;
    }
    this.replyDrafts.delete(parent);
    this.replyingTo = null;
    this.clearProblem();
    this.touchThread(thread.number);
    await this.refreshShown(thread.number);
    this.say(`Replied on #${thread.number}`, null);
  }

  /** Marks a thread active now, and for the owner no longer waiting on him. @param {number} number */
  touchThread(number) {
    const known = this.threads.get(number);
    if (known) this.put(number, { ...known, activityAt: new Date().toISOString(), waiting: this.member ? (known.waiting ?? false) : false });
  }

  /** @param {Thread} thread @param {Page} page */
  openVersions(thread, page) {
    const current = this.pageVersions.get(thread.number) ?? page.version;
    const picks = [...page.versions].reverse().map((one) =>
      el('button', { type: 'button', class: 't-pick', 'data-act': 'page-version', 'data-version': String(one.version), ...(one.version === current ? { 'aria-current': 'true' } : {}) }, [
        `Version ${one.version} · ${when(one.savedAt)}`,
        ...(one.version === page.version ? [el('span', { class: 't-chip' }, ['newest'])] : []),
      ]),
    );
    this.openOverlay('versions', `Versions of #${thread.number}'s page`, 'narrow', [this.sheetHead('Versions'), el('div', { class: 't-sheet-body' }, [el('div', { class: 't-pick-list' }, picks)])]);
    picks.find((pick) => pick.getAttribute('aria-current') === 'true')?.focus();
  }

  /** @param {Thread} thread */
  moves(thread) {
    /** @param {string} act @param {string} label @param {string} key @param {boolean} primary */
    const button = (act, label, key, primary) =>
      primary
        ? el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': act }, [label, ' ', kbd(key)])
        : el('button', { type: 'button', class: 't-btn', 'data-act': act }, [label, ' ', kbd(key)]);
    const status = thread.status;
    /** @type {(Node | string)[]} */
    const out = [];
    if (status === 'received') out.push(button('act', 'Act on it', 'A', true), button('discuss', 'Talk it through', 'T', false), button('drop', 'Drop', 'D', false));
    if (status === 'act' || status === 'discuss') out.push(button('done', 'Done', 'E', true), button('drop', 'Drop', 'D', false));
    if (status === 'filed') out.push(button('done', 'Done', 'E', true));
    if (status === 'done' || status === 'dropped') out.push(button('reopen', 'Reopen', 'U', false));
    if (canReply(thread)) out.push(el('button', { type: 'button', class: 't-btn', 'data-act': 'reply' }, [icon('reply'), 'Reply ', kbd('R')]));
    out.push(el('button', { type: 'button', class: 't-btn', 'data-act': 'share' }, [icon('people'), 'Share ', kbd('S')]));
    out.push(el('button', { type: 'button', class: 't-btn', 'data-act': 'keep' }, [icon('stack'), 'Keep ', kbd('L')]));
    if (!thread.reminder) out.push(el('button', { type: 'button', class: 't-btn', 'data-act': 'remind' }, [icon('bell'), 'Remind ', kbd('Y')]));
    if (!thread.event) out.push(this.eventPop(thread.number, 'state', el('button', { type: 'button', class: 't-btn', 'data-act': 'event-state', 'data-n': String(thread.number), 'aria-haspopup': 'menu', 'aria-expanded': String(this.menuOpen(thread.number, 'state')) }, [icon('ticket'), 'Event'])));
    out.push(el('span', { class: 't-grow' }));
    out.push(el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'edit' }, [icon('pen'), 'Edit ', kbd('W')]));
    return el('div', { class: 't-moves' }, out);
  }

  /**
   * A thread's meeting as a strip above its summary: its day as a calendar leaf, the when, length and where, and who is
   * in the room, each name opening their page for him; his Change (B). A thread with no meeting offers him "Make it a
   * meeting" and nothing to anyone else.
   * @param {Thread} thread
   */
  meetingStrip(thread) {
    const meeting = thread.meeting;
    if (!meeting) {
      return this.member ? [] : [el('button', { type: 'button', class: 't-btn t-meet-add', 'data-act': 'meeting' }, [icon('cal'), 'Make it a meeting ', kbd('B')])];
    }
    const now = Date.now();
    const leaf = partsOf(meeting.when, ZONE).day;
    const noon = new Date(`${leaf}T12:00:00Z`);
    // The reader's own place comes first, as everywhere a meeting says who is in it.
    const people = [...meeting.attendees.filter((one) => one.you === true), ...meeting.attendees.filter((one) => one.you !== true)];
    /** @type {(Node | string)[]} */
    const names = [];
    people.forEach((one, i) => {
      if (i > 0) names.push(i === people.length - 1 ? ' and ' : ', ');
      names.push(one.you ? 'you' : this.nameNode(typeof one.number === 'number' ? one.number : null, one.name?.trim() || 'someone'));
    });
    const [day = '', ...rest] = whenLine(meeting, now, LOCALE, ZONE).split(' · ');
    return [
      el('section', { class: 't-meet', 'aria-label': 'Meeting', 'data-when': stateOf(meeting, now, ZONE) }, [
        el('span', { class: 't-meet-cal', 'aria-hidden': 'true' }, [
          el('small', {}, [noon.toLocaleDateString(LOCALE, { timeZone: 'UTC', month: 'short' })]),
          el('b', {}, [String(noon.getUTCDate())]),
        ]),
        el('span', { class: 't-meet-when' }, [day, ...rest.map((part) => el('span', {}, [` · ${part}`]))]),
        el('span', { class: 't-meet-with' }, people.length === 0 ? ['No one added yet'] : ['With ', ...names]),
        ...(this.member ? [] : [el('button', { type: 'button', class: 't-btn t-meet-act', 'data-act': 'meeting' }, ['Change ', kbd('B')])]),
      ]),
    ];
  }

  /**
   * A row under Due: its title opening the thread, when it was due and its repeat, the space (and the thread's status
   * when it is done or new), and Done and Later. A row with buttons in it can't be a link, so its title is the link and
   * a click anywhere else on it opens the thread too.
   * @param {Thread} thread
   */
  dueRow(thread) {
    const reminder = thread.reminder;
    if (!reminder) return this.row(thread, firstLine(thread));
    const today = todayIn(Date.now());
    const meta = el('span', { class: 't-row-meta' }, []);
    const tag = tagOf(thread, ['act', 'discuss']);
    if (tag) meta.append(el('span', { class: 't-chip t-chip-status', 'data-status': tag.status }, [tag.words]));
    meta.append(el('span', { class: 't-chip' }, [spaceLabel(thread.space)]), ...this.reminderActs(thread, false));
    return el('div', { class: 't-row t-row-due', 'data-thread': String(thread.number), 'data-late': String(reminder.on < today), 'aria-selected': String(this.sel === thread.number) }, [
      el('span', { class: 't-num' }, [`#${thread.number}`]),
      el('span', { class: 't-row-main' }, [
        el('a', { class: 't-row-title t-row-link', href: threadPath(thread), 'data-thread': String(thread.number) }, [...rowMark(thread), titleOf(thread)]),
        el('span', { class: 't-row-sub' }, [el('span', { class: 't-row-when' }, [dueWords(reminder, thread.status, today, LOCALE)]), ` · ${everyWords(reminder.every)}`]),
      ]),
      meta,
    ]);
  }

  /**
   * Done and Later for a due reminder, with Later's menu under it while open.
   * @param {Thread} thread @param {boolean} strip whether they sit on the thread's own strip
   */
  reminderActs(thread, strip) {
    const open = this.laterOf === thread.number;
    return [
      el('button', { type: 'button', class: 't-btn', 'data-act': 'remind-done', 'data-thread-act': String(thread.number) }, ['Done']),
      el('span', { class: 't-later' }, [
        el('button', { type: 'button', class: 't-btn', 'data-act': 'remind-later', 'data-thread-act': String(thread.number), 'aria-haspopup': 'menu', 'aria-expanded': String(open) }, [
          'Later',
          ...(strip ? [' ', kbd('H')] : []),
        ]),
        ...(open ? [this.laterMenu(thread)] : []),
      ]),
    ];
  }

  /** Later's menu: tomorrow, next Monday, or a day he picks, each moving this time only. @param {Thread} thread */
  laterMenu(thread) {
    const today = todayIn(Date.now());
    const { tomorrow, monday } = laterDays(today);
    const note = thread.reminder ? laterNote(thread.reminder, LOCALE) : null;
    /** @param {string} day @param {string} label @param {string} key */
    const pick = (day, label, key) =>
      el('button', { type: 'button', class: 't-menu-row', role: 'menuitem', 'data-act': 'later-day', 'data-day': day }, [label, el('small', {}, [reminderDay(day, today, LOCALE)]), kbd(key)]);
    const day = el('input', { class: 't-field', type: 'date', id: 'later-day', min: today, value: addReminderDays(today, 3), 'aria-label': 'Day' });
    return el('div', { class: 't-later-menu', role: 'menu', 'aria-label': 'Later' }, [
      pick(tomorrow, 'Tomorrow', '1'),
      pick(monday, 'Next Monday', '2'),
      el('button', { type: 'button', class: 't-menu-row t-later-own', role: 'menuitem', 'data-act': 'later-pick' }, ['Pick a day', kbd('3')]),
      ...(this.laterPicking ? [el('form', { class: 't-later-pick', 'data-submit': 'later' }, [day, el('button', { type: 'submit', class: 't-btn t-btn-primary' }, ['Move'])])] : []),
      ...(note === null ? [] : [el('div', { class: 't-later-note' }, [note])]),
    ]);
  }

  /** Opens or closes a thread's Later menu. @param {number} number @param {boolean} [picking] */
  toggleLater(number, picking = false) {
    this.laterOf = this.laterOf === number && !picking ? null : number;
    this.laterPicking = picking;
    this.keepScroll = true;
    this.render();
    if (picking) focusIn(this.main, '#later-day');
  }

  /**
   * His reminder as a strip under the meeting: when it is due and its series, what Done will do or when it comes back,
   * and Done, Later and Change (Y) while it is due, Change alone while it is ahead. His alone: the thread an invited
   * person reads never carries one.
   * @param {Thread} thread
   */
  reminderStrip(thread) {
    const reminder = thread.reminder;
    if (this.member || !reminder) return [];
    const today = todayIn(Date.now());
    const due = isDue(reminder, thread.status, today);
    return [
      el('section', { class: 't-meet t-remind', 'aria-label': 'Reminder', 'data-when': due ? 'due' : 'later' }, [
        el('span', { class: 't-meet-cal', 'aria-hidden': 'true' }, [icon('bell')]),
        el('span', { class: 't-meet-when' }, [dueWords(reminder, thread.status, today, LOCALE), el('span', {}, [` · ${seriesWords(reminder, today, LOCALE)}`])]),
        el('span', { class: 't-meet-with' }, [stripLine(reminder, thread.status, today, LOCALE)]),
        el('span', { class: 't-meet-act' }, [...(due ? this.reminderActs(thread, true) : []), el('button', { type: 'button', class: 't-btn', 'data-act': 'remind' }, ['Change ', kbd('Y')])]),
      ]),
    ];
  }

  /**
   * Done for the day it was due: a repeat goes to its next day after today, once ends; the thread's status never moves.
   * Undo sets it back, due again (a day gone by comes back as today, since no day before today can be set).
   * @param {Thread} thread
   */
  async finishReminder(thread) {
    const reminder = thread.reminder;
    if (!reminder) return;
    const today = todayIn(Date.now());
    this.laterOf = null;
    try {
      this.remember(await remind(thread.number, { action: 'done', on: reminder.on }), { acted: true });
    } catch (error) {
      await this.refreshShown(thread.number);
      this.fail(error, 'The reminder wasn’t marked done.');
      return;
    }
    this.clearProblem();
    await this.refreshShown(thread.number);
    this.say(doneWords(reminder, afterDone(reminder, today), today, LOCALE), () => this.putReminderBack(thread.number, reminder));
  }

  /** Later: this time only moves to `day`; the series stays. @param {Thread} thread @param {string} day */
  async snoozeReminder(thread, day) {
    const reminder = thread.reminder;
    const today = todayIn(Date.now());
    if (!reminder || day < today) return;
    this.laterOf = null;
    this.laterPicking = false;
    try {
      this.remember(await remind(thread.number, { snooze: day }), { acted: true });
    } catch (error) {
      await this.refreshShown(thread.number);
      this.fail(error, 'The reminder wasn’t moved.');
      return;
    }
    this.clearProblem();
    await this.refreshShown(thread.number);
    this.say(laterWords(reminder, day, today, LOCALE), () => this.putReminderBack(thread.number, reminder));
  }

  /**
   * Sets a reminder back as it was, for Undo: its series again (once on a day gone by from today), then its day,
   * which can't be before today.
   * @param {number} number @param {import('./reminders.js').Reminder} was
   */
  async putReminderBack(number, was) {
    const today = todayIn(Date.now());
    try {
      let back = await remind(number, { start: was.every === null && was.start < today ? today : was.start, every: was.every });
      const on = was.on < today ? today : was.on;
      if (back.reminder && back.reminder.on !== on) back = await remind(number, { snooze: on });
      this.remember(back, { acted: true });
    } catch (error) {
      this.fail(error, 'The reminder wasn’t put back.');
    }
    await this.refreshShown(number);
  }

  /** Opens the reminder editor, filled with the thread's reminder, or every week from next Monday. @param {Thread} thread */
  openReminder(thread) {
    if (this.member) return;
    const reminder = thread.reminder;
    const today = todayIn(Date.now());
    this.laterOf = null;
    this.reminderDraft = !reminder
      ? { number: thread.number, kind: 'repeat', day: laterDays(today).monday, n: '1', unit: 'weeks', busy: false }
      : reminder.every === null
        ? { number: thread.number, kind: 'once', day: reminder.on, n: '1', unit: 'weeks', busy: false }
        : { number: thread.number, kind: 'repeat', day: reminder.start, n: String(reminder.every % 7 === 0 ? reminder.every / 7 : reminder.every), unit: reminder.every % 7 === 0 ? 'weeks' : 'days', busy: false };
    this.renderReminder();
    focusIn(this.dialog, '#remind-day');
  }

  /** The series the editor holds: once on its day, or every N days or weeks from it, at most a year. */
  reminderSeries() {
    const draft = this.reminderDraft;
    if (draft === null) return null;
    if (draft.kind === 'once') return { start: draft.day, every: null };
    const n = Math.max(1, Math.floor(Number(draft.n) || 1));
    return { start: draft.day, every: Math.min(366, draft.unit === 'weeks' ? n * 7 : n) };
  }

  /** The editor's line saying what the series will do, or what is wrong with it. */
  reminderPreview() {
    const series = this.reminderSeries();
    if (series === null || series.start === '') return el('p', { class: 't-remind-next', 'data-problem': 'true' }, ['Pick a day.']);
    const said = previewWords(series, todayIn(Date.now()), LOCALE);
    if ('problem' in said) return el('p', { class: 't-remind-next', 'data-problem': 'true', role: 'alert' }, [said.problem]);
    return el('p', { class: 't-remind-next', 'data-problem': 'false' }, [said.lead, el('b', {}, [said.day]), said.rest]);
  }

  /** The reminder editor, drawn from its draft. */
  renderReminder() {
    const draft = this.reminderDraft;
    const thread = draft === null ? null : this.threads.get(draft.number);
    if (draft === null || !thread) return;
    const today = todayIn(Date.now());
    const preview = this.reminderPreview();
    const quick = /** @type {const} */ ([
      ['1', 'days', 'Every day'],
      ['1', 'weeks', 'Every week'],
      ['2', 'weeks', 'Every 2 weeks'],
    ]);
    const day = el('input', { class: 't-field', type: 'date', id: 'remind-day', value: draft.day, required: '', ...(draft.kind === 'once' ? { min: today } : {}) });
    const n = el('input', { class: 't-field', type: 'number', id: 'remind-n', min: '1', max: '366', value: draft.n });
    const unit = el('select', { class: 't-field', id: 'remind-unit', 'aria-label': 'Days or weeks' }, [
      el('option', { value: 'days', ...(draft.unit === 'days' ? { selected: '' } : {}) }, ['days']),
      el('option', { value: 'weeks', ...(draft.unit === 'weeks' ? { selected: '' } : {}) }, ['weeks']),
    ]);
    this.openOverlay('reminder', thread.reminder ? `Change the reminder on #${thread.number}` : `Remind me about #${thread.number}`, 'form', [
      this.sheetHead(`Reminder · #${thread.number}`),
      el('form', { class: 't-remind-form', 'data-submit': 'reminder' }, [
        el('div', { class: 't-sheet-body' }, [
          el('div', { class: 't-fld' }, [
            el('span', { class: 't-lbl' }, [
              'Comes back',
              el('span', { class: 't-seg', role: 'group', 'aria-label': 'How often' }, [
                el('button', { type: 'button', 'data-act': 'remind-kind', 'data-kind': 'once', 'aria-pressed': String(draft.kind === 'once') }, ['Once']),
                el('button', { type: 'button', 'data-act': 'remind-kind', 'data-kind': 'repeat', 'aria-pressed': String(draft.kind === 'repeat') }, ['Repeats']),
              ]),
            ]),
          ]),
          ...(draft.kind === 'once'
            ? [el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['On']), day])]
            : [
                el(
                  'div',
                  { class: 't-remind-quick', role: 'group', 'aria-label': 'Common repeats' },
                  quick.map(([count, per, label]) =>
                    el('button', { type: 'button', 'data-act': 'remind-quick', 'data-n': count, 'data-unit': per, 'aria-pressed': String(draft.n === count && draft.unit === per) }, [label]),
                  ),
                ),
                el('div', { class: 't-remind-every' }, [
                  el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Every']), n]),
                  el('div', { class: 't-fld' }, [el('span', { class: 't-lbl', 'aria-hidden': 'true' }, [' ']), unit]),
                  el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Starting']), day]),
                ]),
              ]),
          preview,
        ]),
        el('div', { class: 't-sheet-foot' }, [
          ...(thread.reminder ? [el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'remind-clear' }, ['Clear reminder'])] : []),
          el('span', { class: 't-grow' }),
          el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'close' }, ['Cancel ', kbd('Esc')]),
          el('button', { type: 'submit', class: 't-btn t-btn-primary', ...(draft.busy || preview.dataset.problem === 'true' ? { disabled: '' } : {}) }, ['Save ', kbd('⌘↵')]),
        ]),
      ]),
    ]);
  }

  /** Reads what the reminder editor holds into its draft, and says again what it will do. */
  readReminder() {
    const draft = this.reminderDraft;
    if (draft === null) return;
    /** @param {string} id */
    const value = (id) => {
      const field = this.dialog.querySelector(`#${id}`);
      return field instanceof HTMLInputElement || field instanceof HTMLSelectElement ? field.value : null;
    };
    draft.day = value('remind-day') ?? draft.day;
    draft.n = value('remind-n') ?? draft.n;
    const unit = value('remind-unit');
    if (unit === 'days' || unit === 'weeks') draft.unit = unit;
    const preview = this.reminderPreview();
    this.dialog.querySelector('.t-remind-next')?.replaceWith(preview);
    const save = this.dialog.querySelector('.t-remind-form [type="submit"]');
    if (save instanceof HTMLButtonElement) save.disabled = draft.busy || preview.dataset.problem === 'true';
    for (const one of this.dialog.querySelectorAll('[data-act="remind-quick"]')) {
      if (one instanceof HTMLElement) one.setAttribute('aria-pressed', String(one.dataset.n === draft.n && one.dataset.unit === draft.unit));
    }
  }

  /** Saves the editor's series, with Undo back to the reminder it replaced, or none. */
  async saveReminder() {
    this.readReminder();
    const draft = this.reminderDraft;
    const thread = draft === null ? null : this.threads.get(draft.number);
    const series = this.reminderSeries();
    if (draft === null || !thread || series === null || draft.busy || 'problem' in previewWords(series, todayIn(Date.now()), LOCALE)) return;
    const had = thread.reminder ?? null;
    draft.busy = true;
    try {
      this.remember(await remind(thread.number, series), { acted: true });
    } catch (error) {
      draft.busy = false;
      this.renderReminder();
      this.fail(error, 'The reminder didn’t save.');
      return;
    }
    this.closeOverlay();
    this.clearProblem();
    await this.refreshShown(thread.number);
    const saved = this.threads.get(thread.number)?.reminder;
    const today = todayIn(Date.now());
    this.say(saved ? `Reminder on #${thread.number}: ${dueWords(saved, thread.status, today, LOCALE).toLowerCase()}, ${everyWords(saved.every).toLowerCase()}` : `Reminder set on #${thread.number}`, () =>
      had ? this.putReminderBack(thread.number, had) : this.clearReminderOf(thread.number),
    );
  }

  /** Clears a reminder: none undone, as Undo uses it. @param {number} number */
  async clearReminderOf(number) {
    try {
      this.remember(await remind(number, { start: null, every: null }), { acted: true });
    } catch (error) {
      this.fail(error, 'The reminder wasn’t cleared.');
    }
    await this.refreshShown(number);
  }

  /** Clears the editor's reminder, with Undo that sets it back. */
  async clearReminder() {
    const draft = this.reminderDraft;
    const thread = draft === null ? null : this.threads.get(draft.number);
    const had = thread?.reminder;
    if (!thread || !had) return;
    this.closeOverlay();
    try {
      this.remember(await remind(thread.number, { start: null, every: null }), { acted: true });
    } catch (error) {
      this.fail(error, 'The reminder wasn’t cleared.');
      return;
    }
    this.clearProblem();
    await this.refreshShown(thread.number);
    this.say(`Cleared the reminder on #${thread.number}`, () => this.putReminderBack(thread.number, had));
  }

  /** Opens the meeting editor for a thread, filled with its meeting, or tomorrow when it is none. @param {Thread} thread */
  openMeeting(thread) {
    if (this.member) return;
    const meeting = thread.meeting;
    const tomorrow = new Date(Date.now() + 24 * 3600 * 1000);
    const parts = meeting ? partsOf(meeting.when, ZONE) : { day: partsOf(tomorrow.toISOString(), ZONE).day, time: '' };
    this.meetingDraft = {
      number: thread.number,
      day: parts.day,
      time: parts.time,
      minutes: meeting?.minutes === null || meeting?.minutes === undefined ? '' : String(meeting.minutes),
      where: meeting?.where ?? '',
      chosen: (meeting?.attendees ?? []).flatMap((one) => (typeof one.number === 'number' ? [one.number] : [])),
      named: [],
      query: '',
      problem: '',
      busy: false,
    };
    this.renderMeeting();
    focusIn(this.dialog, '#meet-day');
  }

  /** The meeting editor, drawn from its draft. */
  renderMeeting() {
    const draft = this.meetingDraft;
    const thread = draft === null ? null : this.threads.get(draft.number);
    if (draft === null || !thread) return;
    const zone = new Intl.DateTimeFormat(LOCALE, { timeZoneName: 'long' }).formatToParts(new Date()).find((part) => part.type === 'timeZoneName')?.value ?? ZONE;
    const words = draft.query.trim().toLowerCase();
    const found = this.people.filter((one) => !draft.chosen.includes(one.number) && (words === '' || nameOf(one).toLowerCase().includes(words))).slice(0, PICKS);
    const exact = this.people.some((one) => nameOf(one).toLowerCase() === words) || draft.named.some((name) => name.toLowerCase() === words);
    const lengths = [['', 'Not said'], ...LENGTHS.map((minutes) => [String(minutes), lengthWords(minutes)])];
    /** @param {string} name @param {boolean} known @param {string} act @param {string} id @param {string | null} [photo] */
    const chosenChip = (name, known, act, id, photo = null) =>
      el('span', { class: 't-attendee' }, [
        photo ? photoMark(photo) : el('span', { class: 't-av', 'aria-hidden': 'true' }, [initials(name)]),
        name,
        ...(known ? [] : [el('small', {}, ['someone new'])]),
        el('button', { type: 'button', 'data-act': act, 'data-id': id, 'aria-label': `Take ${name} off` }, [icon('x')]),
      ]);
    const chips = [
      ...draft.chosen.map((number) => {
        const someone = this.people.find((one) => one.number === number);
        const named = thread.meeting?.attendees.find((one) => one.number === number)?.name;
        return chosenChip(someone ? nameOf(someone) : named?.trim() || `Person #${number}`, true, 'meet-unchoose', String(number), someone?.photo ?? null);
      }),
      ...draft.named.map((name, i) => chosenChip(name, false, 'meet-unname', String(i))),
    ];
    const day = el('input', { class: 't-field', type: 'date', id: 'meet-day', value: draft.day, required: '' });
    const time = el('input', { class: 't-field', type: 'time', id: 'meet-time', value: draft.time, step: '300' });
    const minutes = el(
      'select',
      { class: 't-field', id: 'meet-minutes' },
      lengths.map(([value = '', label = '']) => el('option', { value, ...(value === draft.minutes ? { selected: '' } : {}) }, [label])),
    );
    const where = el('input', { class: 't-field', id: 'meet-where', value: draft.where, maxlength: '200', placeholder: 'Google Meet', autocomplete: 'off' });
    const find = el('input', { class: 't-field', id: 'meet-find', value: draft.query, placeholder: 'Add a person: type a name', autocomplete: 'off', 'aria-label': 'Find a person to add' });
    const picks = [
      ...found.map((one, i) =>
        el('button', { type: 'button', class: 't-picker-item', 'data-act': 'meet-choose', 'data-person': String(one.number), 'aria-selected': String(i === 0 && words !== '') }, [
          this.personMark(one, false),
          el('span', {}, [nameOf(one)]),
          el('small', {}, [`#${one.number}${one.email === null ? ' · no address' : ''}`]),
        ]),
      ),
      ...(words !== '' && !exact
        ? [el('button', { type: 'button', class: 't-picker-item t-picker-new', 'data-act': 'meet-name' }, [icon('plus'), el('span', {}, [`Add “${draft.query.trim()}” as someone new`]), el('small', {}, ['no address'])])]
        : []),
    ];
    this.openOverlay('meeting', thread.meeting ? `Change the meeting on #${thread.number}` : `Make #${thread.number} a meeting`, 'wide', [
      this.sheetHead(thread.meeting ? `Change the meeting · #${thread.number}` : `Make it a meeting · #${thread.number}`),
      el('form', { class: 't-meet-form', 'data-submit': 'meeting' }, [
        el('div', { class: 't-sheet-body' }, [
          el('div', { class: 't-meet-time' }, [
            el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Day']), day]),
            el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Time ', el('small', {}, ['empty until it’s agreed'])]), time]),
            el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Length']), minutes]),
          ]),
          el('p', { class: 't-meet-zone' }, [draft.time ? `In your time, ${zone}. Everyone in the thread sees it in their own.` : 'A day with no time shows as “time not set” to everyone.']),
          el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Where ', el('small', {}, ['one line: a call, an office'])]), where]),
          el('div', { class: 't-fld' }, [
            el('span', { class: 't-lbl' }, ['Who will be there ', el('small', {}, ['besides you; this invites no one'])]),
            el('div', { class: 't-attendees' }, chips.length > 0 ? chips : [el('span', { class: 't-note' }, ['No one yet.'])]),
            el('div', { class: 't-picker' }, [find, el('div', { class: 't-picker-list', role: 'listbox', 'aria-label': 'People' }, picks)]),
          ]),
          ...(draft.problem ? [el('p', { class: 't-err', role: 'alert' }, [draft.problem])] : []),
        ]),
        el('div', { class: 't-sheet-foot' }, [
          ...(thread.meeting ? [el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'meet-clear' }, ['Clear meeting'])] : []),
          el('span', { class: 't-grow' }),
          el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'close' }, ['Cancel ', kbd('Esc')]),
          el('button', { type: 'submit', class: 't-btn t-btn-primary', ...(draft.busy ? { disabled: '' } : {}) }, ['Save ', kbd('⌘↵')]),
        ]),
      ]),
    ]);
  }

  /** Reads what the meeting editor holds into its draft. */
  readMeeting() {
    const draft = this.meetingDraft;
    if (draft === null) return;
    /** @param {string} id */
    const value = (id) => {
      const field = this.dialog.querySelector(`#${id}`);
      return field instanceof HTMLInputElement || field instanceof HTMLSelectElement ? field.value : '';
    };
    draft.day = value('meet-day');
    draft.time = value('meet-time');
    draft.minutes = value('meet-minutes');
    draft.where = value('meet-where');
    draft.query = value('meet-find');
  }

  /** Redraws the editor keeping the box being typed in and its cursor. @param {string} [focus] */
  redrawMeeting(focus) {
    const typing = document.activeElement;
    const id = focus ?? (typing instanceof HTMLInputElement && this.dialog.contains(typing) ? typing.id : '');
    const at = typing instanceof HTMLInputElement && typing.type === 'text' ? typing.selectionStart : null;
    this.renderMeeting();
    const again = id === '' ? null : this.dialog.querySelector(`#${id}`);
    if (again instanceof HTMLElement) {
      again.focus();
      if (again instanceof HTMLInputElement && again.type === 'text' && at !== null) again.setSelectionRange(at, at);
    }
  }

  /**
   * Saves the meeting editor: the when (the day alone, or the moment with his zone's offset that day), the length and
   * the where in one call, then each person added, named and taken off, in turn; the thread is read again after.
   */
  async saveMeeting() {
    this.readMeeting();
    const draft = this.meetingDraft;
    const thread = draft === null ? null : this.threads.get(draft.number);
    if (draft === null || !thread || draft.busy) return;
    const offset = draft.time === '' ? 0 : -new Date(`${draft.day}T${draft.time}`).getTimezoneOffset();
    const when = whenOf(draft.day, draft.time, offset);
    if (when === null) {
      draft.problem = 'Pick a day, and a time if one is agreed.';
      this.redrawMeeting('meet-day');
      return;
    }
    const before = (thread.meeting?.attendees ?? []).flatMap((one) => (typeof one.number === 'number' ? [one.number] : []));
    const changes = peopleChanges(before, draft.chosen, draft.named);
    draft.busy = true;
    draft.problem = '';
    this.redrawMeeting();
    const had = thread.meeting;
    const asked = { when, minutes: draft.minutes === '' ? null : Number(draft.minutes), where: draft.where.trim() === '' ? null : draft.where.trim() };
    // The when, length and where go only when one of them changed, so a change of people alone writes no meeting line.
    // A day compares as itself; a moment by its instant, since the Worker keeps it in UTC and the editor sends an offset.
    const sameWhen = had !== null && had !== undefined && (isDay(had.when) || isDay(when) ? had.when === when : Date.parse(had.when) === Date.parse(when));
    const same = sameWhen && had?.minutes === asked.minutes && had?.where === asked.where;
    try {
      let saved = same ? thread : await meet(thread.number, asked);
      for (const number of changes.add) saved = await attendee(thread.number, { add: { person: number } });
      for (const name of changes.named) saved = await attendee(thread.number, { add: { name } });
      for (const number of changes.remove) saved = await attendee(thread.number, { remove: number });
      this.remember(saved, { acted: true });
    } catch (error) {
      draft.busy = false;
      draft.problem = 'That didn’t all save. What did is on the thread; check it and try again.';
      await this.refreshShown(thread.number);
      this.redrawMeeting();
      this.fail(error, 'The meeting didn’t save.');
      return;
    }
    this.closeOverlay();
    this.clearProblem();
    // Someone new is a person now, so People and the picker know them.
    if (changes.named.length > 0) void this.loadPeople();
    await this.refreshShown(thread.number);
    this.say(had ? `Changed the meeting on #${thread.number}` : `#${thread.number} is a meeting`, null);
  }

  /** Clears the meeting, its people with it, with Undo that sets it back and adds the same people by number. */
  async clearMeeting() {
    const draft = this.meetingDraft;
    const thread = draft === null ? null : this.threads.get(draft.number);
    const had = thread?.meeting;
    if (!thread || !had) return;
    this.closeOverlay();
    try {
      this.remember(await meet(thread.number, { when: null, minutes: null, where: null }), { acted: true });
    } catch (error) {
      this.fail(error, 'The meeting wasn’t cleared.');
      return;
    }
    this.clearProblem();
    await this.refreshShown(thread.number);
    this.say(`Cleared the meeting on #${thread.number}`, async () => {
      try {
        let back = await meet(thread.number, { when: had.when, minutes: had.minutes, where: had.where });
        for (const one of had.attendees) if (typeof one.number === 'number') back = await attendee(thread.number, { add: { person: one.number } });
        this.remember(back, { acted: true });
        await this.refreshShown(thread.number);
        this.say('Undone', null);
      } catch (error) {
        this.fail(error, "The undo didn't save.");
      }
    });
  }

  /** @param {Draft} draft */
  replyPanel(draft) {
    const to = el('input', { class: 't-field', id: 'reply-to', type: 'email', readonly: '', value: draft.to });
    const subject = /** @type {HTMLInputElement} */ (el('input', { class: 't-field', id: 'reply-subject', type: 'text', value: draft.subject }));
    const body = /** @type {HTMLTextAreaElement} */ (el('textarea', { class: 't-field', id: 'reply-body', rows: '9' }, [draft.body]));
    const open = /** @type {HTMLAnchorElement} */ (el('a', { class: 't-btn t-btn-primary', target: '_blank', rel: 'noopener', 'data-act': 'reply-opened' }, [icon('mail'), 'Open in Gmail']));
    const link = () => {
      draft.subject = subject.value;
      draft.body = body.value;
      open.href = gmailLink(draft, this.me);
    };
    link();
    subject.addEventListener('input', link);
    body.addEventListener('input', link);
    const first = draft.body.split(',')[0]?.replace(/^Hi\s+/, '') ?? '';
    return el('section', { class: 't-reply', 'aria-label': 'Reply' }, [
      el('div', { class: 't-reply-head' }, [icon('reply'), el('h2', {}, ['Reply, drafted for you']), el('span', {}, ['Nothing is sent from here'])]),
      el('div', { class: 't-reply-body' }, [
        el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['To']), to]),
        el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Subject']), subject]),
        el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Message']), body]),
      ]),
      el('div', { class: 't-reply-actions' }, [
        open,
        el('button', { type: 'button', class: 't-btn', 'data-act': 'reply-copy' }, ['Copy']),
        el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'reply-close' }, ['Not now']),
        el('span', { class: 't-note' }, [`Opens as the account you signed in with, ${first}'s note quoted.`]),
      ]),
    ]);
  }

  /**
   * The history and the comments, in the order they happened: each general comment with its replies, and one line
   * for each answer and each discussion on the page's words.
   * @param {Shown} shown
   * @param {Thread} thread
   * @param {Places} places
   */
  feed(shown, thread, places) {
    /** @type {{ at: string, order: number, node: HTMLElement }[]} */
    const entries = [];
    shown.events.forEach((event, i) => entries.push({ at: event.at, order: i, node: this.eventNode(event, thread) }));
    shown.comments.forEach((said, i) => {
      const order = shown.events.length + i;
      if (said.parent) return;
      // A dropped answer, like a dropped note, is drawn only on its drop's line, which can show it again.
      if (said.question) {
        if (said.state !== 'dropped') entries.push({ at: said.createdAt, order, node: this.answerLine(said, thread) });
      }
      else if (said.quote) {
        // Words this version no longer has keep their whole discussion here, marked with the version they were on.
        if (this.talk.anchors.get(said.id) === null || thread.main !== 'page') entries.push({ at: said.createdAt, order, node: this.goneDisc(said, places, thread) });
        else entries.push({ at: said.createdAt, order, node: this.wordsLine(said, places, thread) });
      } else for (const node of this.commentNode(said, thread, places)) entries.push({ at: said.createdAt, order, node });
    });
    entries.sort((a, b) => (a.at === b.at ? a.order - b.order : a.at.localeCompare(b.at)));
    return entries.map((entry) => entry.node);
  }

  /** Who an event or a comment is by: his own and the sync's under his name (byline.js). @param {string} actor @param {Thread} thread */
  actorName(actor, thread) {
    const his = writerName(actor, this.member);
    if (his !== null) return his;
    if (actor === 'import') return 'The inbox';
    return thread.senderName?.trim() || 'Someone';
  }

  /**
   * One event of a thread's history as a line: who, what, when, and for an edit the text it replaced.
   * @param {ThreadEvent} event
   * @param {Thread} thread
   */
  eventNode(event, thread) {
    const data = event.data;
    /** @param {unknown} value */
    const word = (value) => el('b', {}, [typeof value === 'string' ? value : '']);
    /** @param {unknown} status */
    const statusWord = (status) => word(typeof status === 'string' && status in STATUS_NAMES ? STATUS_NAMES[/** @type {Status} */ (status)] : String(status));
    let name = 'move';
    /** @type {(Node | string)[]} */
    let words = [event.type];
    /** @type {string | null | undefined} */
    let before;
    switch (event.type) {
      case 'created':
        if (event.actor === 'visitor' && answeredAsk(thread)) [name, words] = ['ask', ['answered ', el('i', {}, [answeredAsk(thread)?.title ?? titleOf(thread)])]];
        else if (event.actor === 'visitor') [name, words] = ['mail', ['sent this from the site']];
        else if (event.actor === 'owner') [name, words] = ['plus', ['started this thread']];
        else if (data.source === 'told') [name, words] = ['mic', ['added this, as told by ', word(thread.senderName ?? 'someone')]];
        else [name, words] = ['mic', ['added this']];
        break;
      case 'moved': {
        const issue = issueOf(typeof data.link === 'string' ? data.link : null);
        if (data.to === 'dropped') [name, words] = ['x', ['dropped this', ...(typeof data.reason === 'string' && data.reason !== '' ? [': ', word(data.reason)] : [])]];
        else if (data.to === 'filed' && issue && data.from !== 'done') [name, words] = ['link', ['filed this as ', el('a', { href: issue.href, target: '_blank', rel: 'noopener' }, [issue.name])]];
        else [name, words] = [data.to === 'done' ? 'check' : data.from === 'done' || data.from === 'dropped' ? 'reopen' : 'move', ['moved this from ', statusWord(data.from), ' to ', statusWord(data.to)]];
        break;
      }
      case 'space':
        [name, words] = ['space', ['moved this from ', word(spaceLabel(typeof data.from === 'string' ? data.from : null)), ' to ', word(spaceLabel(typeof data.to === 'string' ? data.to : null))]];
        break;
      case 'reply-opened':
        [name, words] = ['mail', ['opened a reply in Gmail']];
        break;
      case 'imported':
        [name, words] = ['doc', ['became a thread when the inbox did, in ', statusWord(data.status)]];
        break;
      case 'page-saved':
        [name, words] = ['doc', ['saved a page ', el('b', {}, [`(version ${typeof data.version === 'number' ? data.version : '?'})`])]];
        break;
      case 'link-set':
        if (typeof data.url === 'string') [name, words] = ['link', ['linked a Claude artifact', ...(typeof data.title === 'string' ? [': ', word(data.title)] : [])]];
        else [name, words] = ['link', ['removed the link']];
        break;
      case 'edited': {
        const field = data.field === 'body' ? 'main text' : data.field === 'title' ? 'title' : 'summary';
        name = 'pen';
        words = [`edited the ${field}`];
        // An invited person's history carries no earlier text at all, so it offers none.
        if ('before' in data) before = typeof data.before === 'string' ? data.before : null;
        break;
      }
      case 'invited':
        [name, words] = ['people', ['invited ', word(data.name ?? 'someone')]];
        break;
      case 'kept':
      case 'unkept':
        [name, words] = ['stack', [keptHistory(event.type, data)]];
        break;
      case 'removed':
        [name, words] = ['people', ['removed ', word(data.name ?? 'someone')]];
        break;
      case 'published':
        [name, words] = ['globe', ['made this public']];
        break;
      case 'unpublished':
        [name, words] = ['globe', ['made this no longer public']];
        break;
      case 'posted':
        [name, words] = ['globe', ['put this on the home page']];
        break;
      case 'unposted':
        [name, words] = ['globe', ['took this off the home page']];
        break;
      case 'note-shown':
        [name, words] = ['check', ['showed ', this.visitorWordsOf(data.note), ' from ', word(data.name ?? 'someone')]];
        break;
      case 'note-dropped':
        [name, words] = ['x', ['dropped ', this.visitorWordsOf(data.note), ' from ', word(data.name ?? 'someone')]];
        break;
      case 'note-held':
        [name, words] = ['reopen', ['put a note from ', word(data.name ?? 'someone'), ' back to wait']];
        break;
      case 'meeting-set': {
        const from = meetingData(data.from);
        const to = meetingData(data.to);
        const now = Date.now();
        if (to === null) break;
        if (from === null) [name, words] = ['cal', ['made this a meeting for ', word(inSentence(momentWords(to.when, now, LOCALE, ZONE)))]];
        else if (from.when !== to.when) {
          [name, words] = ['cal', ['moved the meeting from ', word(inSentence(momentWords(from.when, now, LOCALE, ZONE))), ' to ', word(inSentence(momentWords(to.when, now, LOCALE, ZONE)))]];
        }
        else {
          const said = [lengthWords(to.minutes), to.where ?? ''].filter((part) => part !== '').join(' · ');
          [name, words] = ['cal', said === '' ? ['changed the meeting'] : ['changed the meeting: ', word(said)]];
        }
        break;
      }
      case 'meeting-cleared': {
        const from = meetingData(data.from);
        [name, words] = ['cal', ['cleared the meeting', ...(from ? [' for ', word(inSentence(momentWords(from.when, Date.now(), LOCALE, ZONE)))] : [])]];
        break;
      }
      case 'attendee-added':
        [name, words] = ['people', ['added ', word(data.name ?? 'someone'), ' to the meeting']];
        break;
      case 'attendee-removed':
        [name, words] = ['people', ['took ', word(data.name ?? 'someone'), ' off the meeting']];
        break;
      case 'event-set':
      case 'event-answer':
        [name, words] = ['ticket', [EV.eventEventWords(event.type, { ...data, own: event.actor === 'member' }) ?? event.type]];
        break;
      case 'reminder-set':
      case 'reminder-cleared':
      case 'reminder-snoozed':
      case 'reminder-done':
        [name, words] = ['bell', [reminderEventWords(event.type, data, todayIn(Date.now()), LOCALE) ?? event.type]];
        break;
      case 'ask-drafted':
      case 'ask-opened':
      case 'ask-closed':
      case 'ask-read':
        [name, words] = ['ask', [askEventWords(event.type, typeof data.slug === 'string' ? data.slug : null) ?? event.type]];
        break;
    }
    const line = el('div', { class: 't-ev' }, [
      el('span', { class: 't-pip' }, [icon(name)]),
      el('span', { class: 't-ev-text' }, [el('b', {}, [event.actor === 'member' && typeof data.name === 'string' ? data.name : this.actorName(event.actor, thread)]), ' ', ...words, ...(viaClaude(event.actor) ? [' ', el('span', { class: 't-via' }, [`· ${VIA}`])] : [])]),
      el('time', { datetime: event.at }, [when(event.at)]),
    ]);
    if (before !== undefined) {
      const shownBefore = this.opened.has(event.id);
      line.querySelector('.t-ev-text')?.append(
        ' · ',
        el('button', { type: 'button', class: 't-text-btn', 'data-act': 'before', 'data-event': String(event.id), 'aria-expanded': String(shownBefore) }, [
          shownBefore ? 'Hide the earlier one' : 'Show the earlier one',
        ]),
      );
      if (shownBefore) line.append(el('div', { class: 't-ev-before' }, [before ?? '(none)']));
    }
    // A dropped note or answer is drawn nowhere else; the line of its latest drop can show its words and show it again.
    const latest = event.type === 'note-dropped' && this.shown?.events.findLast((one) => one.type === 'note-dropped' && one.data.note === data.note)?.id === event.id;
    const dropped = latest && !this.member ? this.shown?.comments.find((said) => said.id === data.note && said.state === 'dropped') : undefined;
    if (dropped) {
      const open = this.notesOpened.has(dropped.id);
      line.querySelector('.t-ev-text')?.append(
        ' · ',
        el('button', { type: 'button', class: 't-text-btn', 'data-act': 'note-peek', 'data-note': dropped.id, 'aria-expanded': String(open) }, [open ? 'Hide the words' : 'Show the words']),
      );
      if (open) {
        line.append(
          el('div', { class: 't-ev-before' }, [
            plain(dropped.body),
            el('button', { type: 'button', class: 't-text-btn', 'data-act': 'note-show', 'data-note': dropped.id }, ['Show it again']),
          ]),
        );
      }
    }
    return line;
  }

  /**
   * A comment: the owner's, the sync's, an invited person's, or a visitor's note on a public thread, whose words are
   * drawn as typed and which he may drop (Undo shows it again) or answer from his Gmail; a dropped one is drawn only on
   * its event's line. Given the thread's places, a comment that can have replies is followed by them, and by Reply or
   * its box.
   * @param {ThreadComment} said
   * @param {Thread} thread
   * @param {Places | null} [places]
   * @returns {HTMLElement[]}
   */
  commentNode(said, thread, places = null) {
    if (said.state === 'dropped') return [];
    const who = said.author === 'owner' ? 'owner' : said.author === 'member' ? 'member' : said.author === 'visitor' ? 'visitor' : 'sync';
    const name = who === 'member' || who === 'visitor' ? (said.name?.trim() || 'Someone') : this.actorName(said.author, thread);
    const onlyMe = said.audience === 'owner';
    const email = who === 'visitor' && !this.member && said.senderEmail ? [el('span', { class: 't-cm-from' }, [`${said.senderEmail} · only you see this`])] : [];
    return [
      el('div', { class: 't-cm', 'data-audience': said.audience }, [
        avatar(who, name, who === 'member' ? (said.photo ?? null) : this.ownerPhoto),
        el('div', { class: 't-cm-box' }, [
          el('div', { class: 't-cm-head' }, [
            el('b', {}, [who === 'member' || who === 'visitor' ? this.nameNode(said.personNumber, name) : name]),
            ...(viaClaude(said.author) ? [el('span', { class: 't-via' }, [VIA])] : []),
            ...(onlyMe ? [el('span', { class: 't-chip' }, [icon('lock'), 'Only me'])] : []),
            ...(said.audience === 'public' ? [publicChip()] : []),
            ...email,
            el('time', { datetime: said.createdAt }, [when(said.createdAt)]),
          ]),
          el('div', { class: 't-cm-body' }, [who === 'visitor' ? plain(said.body) : prose(said.body)]),
          ...(who === 'visitor' && !this.member ? [this.visitorActions(said, thread)] : []),
        ]),
      ]),
      ...(places && repliable(said) ? this.repliesOf(said, places, thread) : []),
    ];
  }

  /**
   * What he can do with a visitor's note: drop it (Undo shows it again), and reply from his own Gmail when they gave an
   * address.
   * @param {ThreadComment} said
   * @param {Thread} thread
   */
  visitorActions(said, thread) {
    const reply = said.senderEmail
      ? [
          el('a', { class: 't-btn t-btn-quiet', target: '_blank', rel: 'noopener', href: gmailLink(noteReply({ number: thread.number, title: titleOf(thread) }, { name: said.name, email: said.senderEmail, body: said.body }), this.me) }, [
            icon('mail'),
            'Reply by email',
          ]),
        ]
      : [];
    return el('div', { class: 't-cm-actions' }, [el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'note-drop', 'data-note': said.id }, ['Drop']), ...reply]);
  }

  /** "a note" or "an answer", as the history names a visitor's words by their id. @param {unknown} id */
  visitorWordsOf(id) {
    return this.shown?.comments.find((said) => said.id === id)?.question ? 'an answer' : 'a note';
  }

  /**
   * A comment's replies, oldest first, then the reply box when a reply is being written under it, else Reply.
   * @param {ThreadComment} said
   * @param {Places} places
   * @param {Thread} thread
   * @returns {HTMLElement[]}
   */
  repliesOf(said, places, thread) {
    const replies = places.replies.get(said.id) ?? [];
    const writing = this.replyingTo === said.id;
    const nodes = replies.flatMap((reply) => this.commentNode(reply, thread));
    return [
      ...(nodes.length > 0 || writing ? [el('div', { class: 't-replies' }, [...nodes, ...(writing ? [this.replyBox(said, 't-composer')] : [])])] : []),
      ...(writing ? [] : [el('button', { type: 'button', class: 't-reply-to', 'data-act': 'reply-open', 'data-id': said.id }, [icon('reply'), replies.length > 0 ? `Reply · ${replies.length}` : 'Reply'])]),
    ];
  }

  /**
   * The box a reply is written in, under the comment it answers: in a card beside the page, or in the history.
   * @param {ThreadComment} said
   * @param {'t-composer' | 't-disc-reply'} kind
   */
  replyBox(said, kind) {
    const onlyMe = said.audience === 'owner';
    const box = el('textarea', { id: 'reply-text', 'aria-label': 'Reply', placeholder: onlyMe ? 'Reply, for you alone' : 'Reply' }, [this.replyDrafts.get(said.id) ?? '']);
    const send = [
      el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'reply-cancel' }, ['Cancel']),
      el('button', { type: 'submit', class: 't-btn t-btn-primary' }, ['Reply ', kbd('⌘↵')]),
    ];
    const note = el('span', { class: 't-note' }, [onlyMe ? 'Only you and Claude read this reply.' : 'Everyone in the thread reads this reply.']);
    if (kind === 't-disc-reply') return el('form', { class: 't-disc-reply', 'data-submit': 'reply', 'data-parent': said.id }, [box, el('div', { class: 't-disc-bar' }, [note, ...send])]);
    return el('form', { class: 't-composer', 'data-submit': 'reply', 'data-parent': said.id, 'data-audience': said.audience }, [
      this.ownFace(),
      el('div', { class: 't-composer-box' }, [box, el('div', { class: 't-composer-bar' }, [note, ...send])]),
    ]);
  }

  /** Who wrote a comment, as a discussion card names them. @param {ThreadComment} said @param {Thread} thread */
  writerOf(said, thread) {
    if (said.mine) return 'You';
    if (said.author === 'member' || said.author === 'visitor') return said.name?.trim() || 'Someone';
    return this.actorName(said.author, thread);
  }

  /**
   * A discussion on the page's words: the words, the comment and its replies, then Reply or its box.
   * @param {ThreadComment} said
   * @param {Places} places
   * @param {Thread} thread
   */
  discCard(said, places, thread) {
    const replies = places.replies.get(said.id) ?? [];
    const writing = this.replyingTo === said.id;
    const message = (/** @type {ThreadComment} */ one) =>
      el('div', { class: 't-msg' }, [
        avatar(one.author === 'owner' ? 'owner' : 'member', one.name ?? '', one.author === 'owner' ? this.ownerPhoto : (one.photo ?? null)),
        el('div', {}, [
          el('div', { class: 't-msg-head' }, [el('b', {}, [this.writerOf(one, thread)]), el('time', { datetime: one.createdAt }, [when(one.createdAt)])]),
          el('div', { class: 't-msg-body' }, [prose(one.body)]),
        ]),
      ]);
    const version = said.quote?.version;
    const shown = this.shownVersion();
    return el('div', { class: 't-disc', 'data-card': said.id, ...(this.activeDisc === said.id ? { 'aria-current': 'true' } : {}) }, [
      el('p', { class: 't-disc-quote' }, [
        el('q', {}, [said.quote?.text ?? '']),
        ...(version !== undefined && version !== shown ? [el('span', { class: 't-chip t-disc-old' }, [`version ${version}`])] : []),
      ]),
      message(said),
      ...replies.map(message),
      writing
        ? this.replyBox(said, 't-disc-reply')
        : el('div', { class: 't-disc-reply' }, [
            el('button', { type: 'button', class: 't-disc-open', 'data-act': 'reply-open', 'data-id': said.id }, [replies.length > 0 ? `Reply · ${replies.length} ${replies.length === 1 ? 'reply' : 'replies'}` : 'Reply']),
          ]),
    ]);
  }

  /** The comment being written on selected words, as a card. */
  draftCard() {
    return el('form', { class: 't-disc', 'data-card': DRAFT, 'data-submit': 'words', 'aria-current': 'true' }, [
      el('p', { class: 't-disc-quote' }, [el('q', {}, [this.wordsDraft?.quote.trim() ?? ''])]),
      el('div', { class: 't-disc-reply' }, [
        el('textarea', { id: 'words-text', 'aria-label': 'Comment on the selected words', placeholder: 'Comment on these words' }, [this.wordsText]),
        el('div', { class: 't-disc-bar' }, [
          el('span', { class: 't-note' }, ['Everyone in the thread reads this.']),
          el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'words-cancel' }, ['Cancel']),
          el('button', { type: 'submit', class: 't-btn t-btn-primary' }, ['Comment ', kbd('⌘↵')]),
        ]),
      ]),
    ]);
  }

  /**
   * The page's discussions under it, where there is no room beside it: every one whose words this version has.
   * @param {Places} places
   * @param {Thread} thread
   * @returns {HTMLElement[]}
   */
  pageDiscussions(places, thread) {
    const here = places.words.filter((said) => this.talk.anchors.get(said.id) !== null);
    if (here.length === 0 && this.wordsDraft === null) return [];
    return [
      el('section', { class: 't-page-discs', 'aria-label': 'Discussions on this page' }, [
        el('div', { class: 't-section-head' }, [el('h2', {}, ['Discussions on this page']), el('span', { class: 't-n' }, [String(here.length)]), el('span', { class: 't-hint' }, ['Tap underlined words to open theirs'])]),
        ...(this.wordsDraft && !this.pageFull ? [this.draftCard()] : []),
        ...here.map((said) => this.discCard(said, places, thread)),
      ]),
    ];
  }

  /**
   * A discussion whose words the version shown no longer has (or a thread that no longer shows its page): whole, in
   * the history, under a line that says so.
   * @param {ThreadComment} said
   * @param {Places} places
   * @param {Thread} thread
   */
  goneDisc(said, places, thread) {
    const version = said.quote?.version;
    const why = thread.main !== 'page' ? 'on words of the page' : `on words of version ${version ?? '?'} that this version no longer has`;
    return el('div', { class: 't-gone' }, [
      el('div', { class: 't-ev' }, [el('span', { class: 't-pip' }, [icon('doc')]), el('span', { class: 't-ev-text' }, [el('b', {}, [this.writerOf(said, thread)]), ` commented ${why}`]), el('time', { datetime: said.createdAt }, [when(said.createdAt)])]),
      this.discCard(said, places, thread),
    ]);
  }

  /**
   * One line in the history for a discussion on the page's words, with Show.
   * @param {ThreadComment} said
   * @param {Places} places
   * @param {Thread} thread
   */
  wordsLine(said, places, thread) {
    const replies = (places.replies.get(said.id) ?? []).length;
    return el('div', { class: 't-ev' }, [
      el('span', { class: 't-pip' }, [icon('doc')]),
      el('span', { class: 't-ev-text' }, [
        el('b', {}, [this.writerOf(said, thread)]),
        ' commented on ',
        el('span', { class: 't-ev-on' }, [`“${(said.quote?.text ?? '').trim()}”`]),
        ...(replies > 0 ? [` · ${replies} ${replies === 1 ? 'reply' : 'replies'}`] : []),
        ' ',
        el('button', { type: 'button', class: 't-text-btn', 'data-act': 'disc-show', 'data-id': said.id }, ['Show']),
      ]),
      el('time', { datetime: said.createdAt }, [when(said.createdAt)]),
    ]);
  }

  /**
   * One line in the history for an answer to the page's question: who, its words, Show, and for a visitor's, Drop.
   * @param {ThreadComment} said
   * @param {Thread} thread
   */
  answerLine(said, thread) {
    const words = said.body.length > 140 ? `${said.body.slice(0, 140).trimEnd()}…` : said.body;
    return el('div', { class: 't-ev' }, [
      el('span', { class: 't-pip' }, [icon('check')]),
      el('span', { class: 't-ev-text' }, [
        el('b', {}, [this.writerOf(said, thread)]),
        ' answered on the page ',
        el('span', { class: 't-ev-on' }, [`“${words}”`]),
        ...(thread.main === 'page' ? [' ', el('button', { type: 'button', class: 't-text-btn', 'data-act': 'answer-show', 'data-q': said.question ?? '' }, ['Show'])] : []),
        ...(said.author === 'visitor' && !this.member ? [' · ', el('button', { type: 'button', class: 't-text-btn', 'data-act': 'note-drop', 'data-note': said.id }, ['Drop'])] : []),
      ]),
      el('time', { datetime: said.createdAt }, [when(said.createdAt)]),
    ]);
  }

  /**
   * The audiences the comment box offers on a thread, the one it starts on first: on a public thread, Public, then the
   * people here (for the owner, only when it has people) and his Only me; elsewhere the thread and Only me, as before.
   * @param {Thread} thread
   * @returns {Audience[]}
   */
  audiences(thread) {
    if (this.member) return thread.publicAt ? ['public', 'thread'] : ['thread'];
    const people = (this.shown?.people ?? []).length > 0;
    if (thread.publicAt) return people ? ['public', 'thread', 'owner'] : ['public', 'owner'];
    return ['thread', 'owner'];
  }

  /** Who the comment being written is for: the writer's choice when the thread offers it, else its first. @param {Thread} thread */
  audienceOf(thread) {
    const offered = this.audiences(thread);
    return this.audience !== null && offered.includes(this.audience) ? this.audience : (offered[0] ?? 'thread');
  }

  /** @param {Thread} thread */
  composer(thread) {
    const draft = this.drafts.get(thread.number) ?? '';
    const audience = this.audienceOf(thread);
    const onlyMe = audience === 'owner';
    const box = this.commentPreview
      ? el('div', { class: 't-preview-pane', id: 'comment-preview' }, [draft.trim() === '' ? el('span', { class: 't-note' }, ['Nothing to preview.']) : prose(draft)])
      : el('textarea', {
          id: 'comment-text',
          'aria-label': 'Comment',
          placeholder: onlyMe ? 'A note for you alone. Markdown works.' : audience === 'public' ? 'A comment anyone can read. Markdown works.' : 'Comment. Markdown works.',
        }, [draft]);
    const others = (this.shown?.people ?? []).filter((person) => !person.owner).map((person) => person.name ?? 'someone');
    const note =
      audience === 'public'
        ? 'Anyone can read this.'
        : this.member
          ? 'Suresh and everyone in this thread read this.'
          : onlyMe
            ? 'Only you and Claude read this.'
            : others.length > 0
              ? `${listed(others)} read${others.length === 1 ? 's' : ''} this too.`
              : 'Only you read this thread.';
    /** @type {Record<Audience, (Node | string)[]>} */
    const labels = {
      public: [icon('globe'), ' Public'],
      thread: [thread.publicAt ? 'People here' : 'Thread'],
      owner: [icon('lock'), ' Only me'],
    };
    const offered = this.audiences(thread);
    const choice =
      offered.length > 1
        ? [
            el(
              'span',
              { class: 't-seg', role: 'group', 'aria-label': 'Who reads it' },
              offered.map((one) => el('button', { type: 'button', 'data-act': 'audience', 'data-audience': one, 'aria-pressed': String(audience === one) }, labels[one])),
            ),
          ]
        : [];
    return el('form', { class: 't-composer', 'data-submit': 'comment', 'data-audience': audience }, [
      this.ownFace(),
      el('div', { class: 't-composer-box' }, [
        box,
        el('div', { class: 't-composer-bar' }, [
          el('span', { class: 't-note' }, [note]),
          ...choice,
          el('span', { class: 't-seg', role: 'group', 'aria-label': 'Comment view' }, [
            el('button', { type: 'button', 'data-act': 'comment-view', 'data-view': 'write', 'aria-pressed': String(!this.commentPreview) }, ['Write']),
            el('button', { type: 'button', 'data-act': 'comment-view', 'data-view': 'preview', 'aria-pressed': String(this.commentPreview) }, ['Preview']),
          ]),
          el('button', { type: 'submit', class: 't-btn t-btn-primary' }, ['Comment ', kbd('⌘↵')]),
        ]),
      ]),
    ]);
  }

  /**
   * A person's name as a link to their page, for the owner; plain words for an invited person, and for a name that
   * names no person (a visitor who gave no address).
   * @param {number | null | undefined} number
   * @param {string} name
   * @returns {Node | string}
   */
  nameNode(number, name) {
    if (this.member || typeof number !== 'number') return name;
    const known = this.people.find((one) => one.number === number);
    return el('a', { class: 't-name-link', href: known ? personPath(known) : `${PEOPLE}/${number}`, 'data-person': String(number) }, [name]);
  }

  /** Who a thread is from, as the details column's Started row says it, the name opening their page. @param {Thread} thread */
  fromNodes(thread) {
    const name = thread.senderName?.trim();
    if (thread.source === 'talk') return [this.nameNode(thread.senderNumber, name || 'Someone'), ' · from the site'];
    if (thread.source === 'told') return ['told to you by ', this.nameNode(thread.senderNumber, name || 'someone')];
    return [fromWords(thread)];
  }

  /**
   * A person's round mark: their photo when the site has one (invited people's Gravatars), else their initials, dashed
   * while they have no address.
   * @param {Someone} someone
   * @param {boolean} large
   */
  personMark(someone, large) {
    if (someone.photo) return photoMark(someone.photo, large ? 't-av-lg' : '');
    const letters = initials(nameOf(someone));
    if (large) return someone.email === null ? el('span', { class: 't-av t-av-lg t-av-faint', 'aria-hidden': 'true' }, [letters]) : el('span', { class: 't-av t-av-lg', 'aria-hidden': 'true' }, [letters]);
    return someone.email === null ? el('span', { class: 't-av t-av-faint', 'aria-hidden': 'true' }, [letters]) : el('span', { class: 't-av', 'aria-hidden': 'true' }, [letters]);
  }

  /** Everyone, whoever was last in touch first; those only in threads he dropped fold away. */
  peopleView() {
    const { live, dropped } = folded(this.people);
    /** @param {Someone} someone */
    const rowOf = (someone) =>
      el('a', { class: 't-row t-row-person', href: personPath(someone), 'data-person': String(someone.number) }, [
        this.personMark(someone, false),
        el('span', { class: 't-row-main' }, [
          el('span', { class: 't-row-name' }, [el('b', {}, [nameOf(someone)]), el('small', {}, [someone.name?.trim() ? (someone.email ?? 'no address') : ''])]),
          el('span', { class: 't-row-sub' }, [howLine(someone.counts)]),
        ]),
        el('span', { class: 't-row-meta' }, [
          ...(someone.invited ? [el('span', { class: 't-people-mark', title: 'Invited to a thread' }, [icon('people')])] : []),
          el('span', {}, [ago(someone.lastContact)]),
        ]),
      ]);
    const fold = el('button', { type: 'button', class: 't-fold', 'data-act': 'people-fold', 'aria-expanded': String(this.peopleFold) }, [
      icon('down'),
      `Only in dropped threads (${dropped.length})`,
    ]);
    return el('div', { class: 't-wrap' }, [
      el('div', { class: 't-head' }, [el('div', {}, [el('h1', {}, ['People']), el('p', {}, ['Everyone you deal with, whoever was last in touch first.'])])]),
      el('section', { class: 't-section' }, [
        el('div', { class: 't-section-head' }, [el('h2', {}, ['Everyone']), el('span', { class: 't-n' }, [String(live.length)])]),
        el('div', { class: 't-list' }, [
          ...(live.length > 0 ? live.map(rowOf) : [el('div', { class: 't-empty' }, ['Nobody yet. People arrive with the threads: a note from the site, an invite, or something someone told you.'])]),
          ...(dropped.length > 0 ? [fold, ...(this.peopleFold ? [el('div', { class: 't-fold-rows' }, dropped.map(rowOf))] : [])] : []),
        ]),
      ]),
      el('p', { class: 't-note' }, ["People come from the threads: you invite them, they write to you, or the recorder hears that they told you something. There's no new person button."]),
    ]);
  }

  /** A person's page: who they are, every thread they are in and how, what they said, and his notes on them. */
  personView() {
    if (this.person === null) {
      return el('div', { class: 't-wrap' }, [
        el('div', { class: 't-missing' }, [
          el('h1', {}, [this.personMissing !== null ? 'Nothing here' : 'Loading…']),
          el('p', {}, [this.personMissing !== null ? `There's no person #${this.personMissing}.` : '']),
          el('a', { href: PEOPLE, 'data-go': 'people' }, ['Back to People']),
        ]),
      ]);
    }
    const { person, threads, words, truncated } = this.person;
    const acts = this.person.acts ?? [];
    const name = nameOf(person);
    const first = name.split(/\s+/)[0] ?? name;
    const crumbs = el('div', { class: 't-crumbs' }, [
      el('a', { href: PEOPLE, 'data-go': 'people' }, ['People']),
      el('span', {}, ['/']),
      el('span', {}, [`#${person.number}`]),
      ...(person.invited ? [el('span', { class: 't-chip' }, [icon('people'), 'Invited'])] : []),
      el('span', { class: 't-pager' }, [el('button', { type: 'button', 'data-act': 'back', 'aria-label': 'Back to People (Esc)' }, [icon('x')])]),
    ]);
    const title =
      this.personEdit === 'name'
        ? el('form', { class: 't-person-rename', 'data-submit': 'person-name' }, [
            el('input', { class: 't-field', id: 'person-name', value: person.name ?? '', maxlength: '80', autocomplete: 'off', 'aria-label': 'Name' }),
          ])
        : el('h1', {}, [name, el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'person-rename', 'aria-label': 'Rename (W)' }, [icon('pen'), kbd('W')])]);
    const head = el('header', { class: 't-person-head' }, [
      crumbs,
      el('div', { class: 't-person-id' }, [
        this.personMark(person, true),
        el('div', {}, [title, el('div', { class: 't-person-sub' }, [el('span', {}, [addressLine(person)]), el('span', {}, [howLine(person.counts)])])]),
      ]),
    ]);
    const rows = threads.map((thread) => this.row(thread, roleLine(thread.roles), { selectable: false }));
    const met = split(
      threads.filter((thread) => thread.roles.includes('met')),
      (thread) => thread.meeting ?? null,
      Date.now(),
      ZONE,
    );
    const meetingRows = [...met.coming, ...met.past].map((thread) => this.meetingRow(thread));
    const said = words.map((word) => {
      const number = word.thread.number;
      const known = this.threads.get(number);
      const chip =
        word.kind === 'note'
          ? el('span', { class: 't-chip' }, ['From the site'])
          : word.kind === 'answer'
            ? el('span', { class: 't-chip' }, [icon('ask'), 'An answer'])
          : word.state === 'dropped'
            ? el('span', { class: 't-chip' }, ['Dropped'])
            : word.audience === 'public'
              ? publicChip()
              : el('span', { class: 't-chip' }, [icon('people'), 'People here']);
      const title = known ? titleOf(known) : (word.thread.title ?? '');
      const on = el('a', { class: 't-said-on', href: `/threads/${number}`, 'data-thread': String(number) }, [
        saidOn(word.kind),
        el('b', {}, [`#${number}`]),
        el('span', {}, [word.kind === 'answer' ? el('i', {}, [title]) : title]),
      ]);
      return el('div', { class: 't-cm' }, [
        el('div', { class: 't-cm-box' }, [
          el('div', { class: 't-cm-head' }, [on, chip, el('time', { datetime: word.at }, [when(word.at)])]),
          el('div', { class: 't-cm-body' }, [word.kind === 'comment' ? prose(word.body) : plain(word.body)]),
        ]),
      ]);
    });
    /** @param {string} label @param {(Node | string)[]} value */
    const row = (label, value) => el('div', { class: 't-drow' }, [el('span', { class: 't-dlabel' }, [label]), ...value]);
    return el('div', { class: 't-person' }, [
      head,
      el('div', { class: 't-person-main' }, [
        ...(meetingRows.length > 0
          ? [
              el('section', { class: 't-section' }, [
                el('div', { class: 't-section-head' }, [el('h2', {}, ['Meetings']), el('span', { class: 't-n' }, [String(meetingRows.length)]), el('span', { class: 't-hint' }, ['coming first, soonest first; then past'])]),
                el('div', { class: 't-list' }, meetingRows),
              ]),
            ]
          : []),
        el('section', { class: 't-section' }, [
          el('div', { class: 't-section-head' }, [el('h2', {}, ['Threads']), el('span', { class: 't-n' }, [String(threads.length)]), el('span', { class: 't-hint' }, ["how they're in each"])]),
          el('div', { class: 't-list' }, rows.length > 0 ? rows : [el('div', { class: 't-empty' }, ['No threads yet.'])]),
        ]),
        el('section', { class: 't-section' }, [
          el('div', { class: 't-section-head' }, [el('h2', {}, ['What they said']), el('span', { class: 't-n' }, [String(words.length)]), el('span', { class: 't-hint' }, ['newest first'])]),
          el('div', { class: 't-said' }, said.length > 0 ? said : [el('p', { class: 't-note' }, [`Nothing in ${first}'s own words yet. What they told you is in the threads above, in yours.`])]),
        ]),
        ...(acts.length > 0
          ? [
              el('section', { class: 't-section' }, [
                el('div', { class: 't-section-head' }, [el('h2', {}, ['Met in public']), el('span', { class: 't-n' }, [String(acts.length)]), el('span', { class: 't-hint' }, ['what distribution did with them, newest first'])]),
                el(
                  'div',
                  { class: 't-list' },
                  acts.map((act) =>
                    el('div', { class: 't-dist-li t-dist-log' }, [
                      el('time', { datetime: act.at }, [shortDay(dayIn(act.at, ZONE))]),
                      act.url === null ? el('b', {}, [act.line]) : el('a', { href: act.url, target: '_blank', rel: 'noopener' }, [el('b', {}, [act.line])]),
                      el('span', { class: 't-dist-kind' }, [kindWords(act.kind)]),
                      el('a', { class: 't-dist-sub', href: distributionPath(act.product === 'capsjump' ? 'capsjump' : 'stigmer'), 'data-distribution': act.product }, [
                        `${act.product === 'capsjump' ? PRODUCT_NAMES.capsjump : PRODUCT_NAMES.stigmer} · ${platformName(act.platform)}`,
                      ]),
                    ]),
                  ),
                ),
              ]),
            ]
          : []),
        ...(truncated ? [el('p', { class: 't-note' }, ['Only the newest 200 threads and words are shown.'])] : []),
      ]),
      el('div', { class: 't-person-side' }, [
        this.notesBox(person, first),
        ...(person.email === null ? [this.addressForm()] : []),
        this.reachBox(person),
        el('aside', { class: 't-details', 'aria-label': `About ${name}` }, [
          row('Their page', [el('span', { class: 't-linkline' }, [shownAddress(location.origin, personPath(person))])]),
          row('First in touch', [el('span', { class: 't-dval t-dval-soft' }, [when(person.createdAt)])]),
          row('Last in touch', [el('span', { class: 't-dval t-dval-soft' }, [`${ago(person.lastContact)} ago`])]),
        ]),
      ]),
    ]);
  }

  /**
   * His notes on a person, which only he reads: drawn as Markdown, and a box to write in once he clicks them.
   * @param {Someone} person
   * @param {string} first
   */
  notesBox(person, first) {
    const head = el('div', { class: 't-mine-head' }, [el('span', {}, [`Your notes on ${first}`]), el('span', { class: 't-chip' }, [icon('lock'), 'Only you'])]);
    if (this.personEdit === 'note') {
      return el('form', { class: 't-mine', 'data-submit': 'person-note', 'aria-label': `Your notes on ${first}` }, [
        head,
        el('textarea', { id: 'person-note', 'aria-label': `Your notes on ${first}`, placeholder: 'How you know them, what they care about, what you owe them. Markdown works.' }, [this.personDraft ?? person.note ?? '']),
        el('div', { class: 't-mine-bar' }, [el('span', { class: 't-note' }, ['Saved when you leave the box']), el('button', { type: 'submit', class: 't-btn t-btn-primary' }, ['Save ', kbd('⌘↵')])]),
      ]);
    }
    return el('section', { class: 't-mine', 'aria-label': `Your notes on ${first}` }, [
      head,
      el('div', { class: 't-mine-body', role: 'button', tabindex: '0', 'data-act': 'person-note', 'aria-label': `Edit your notes on ${first}` }, [
        person.note ? prose(person.note) : el('span', { class: 't-mine-empty' }, [`Nothing yet. Write how you know ${first}, what they care about, what you owe them.`]),
      ]),
    ]);
  }

  /** Adding an address to a person who has none: once, never one another person holds. */
  addressForm() {
    const problem = this.personProblem;
    /** @type {(Node | string)[]} */
    const said =
      problem === null
        ? []
        : 'text' in problem
          ? [problem.text]
          : [takenLine(problem.email, problem.holder), ' ', this.nameNode(problem.holder.number, `Open ${nameOf(problem.holder)}`)];
    return el('form', { class: 't-addr', 'data-submit': 'person-email' }, [
      el('label', { class: 't-lbl', for: 'person-email' }, ['Add their email', el('small', {}, ['Once. An invite to this address then lands on this person.'])]),
      el('div', { class: 't-addr-row' }, [
        el('input', { class: 't-field', id: 'person-email', type: 'email', autocomplete: 'off', placeholder: 'name@example.com', value: this.personAddress }),
        el('button', { type: 'submit', class: 't-btn' }, ['Add']),
      ]),
      ...(said.length > 0 ? [el('p', { class: 't-err', role: 'alert' }, said)] : []),
    ]);
  }

  /**
   * How to reach a person: each handle in the kinds' order, as a link that opens in a new tab (Discord, which has no
   * profile address, as words), one the sync kept marked "via Claude", each with Change and Remove; Add for a kind
   * they have none of; and the form that keeps one, with the line that says why it wasn't kept.
   * @param {Someone} person
   */
  reachBox(person) {
    const contacts = inKindOrder(person.contacts ?? []);
    const left = CONTACT_KINDS.filter((known) => !contacts.some((one) => one.kind === known.kind));
    const draft = this.contactDraft;
    const head = el('div', { class: 't-mine-head' }, [
      el('span', {}, ['How to reach them']),
      ...(draft === null && left.length > 0 ? [el('button', { type: 'button', class: 't-btn t-btn-quiet t-reach-add', 'data-act': 'contact-add' }, [icon('plus'), 'Add'])] : []),
    ]);
    const rows = contacts.map((one) => {
      const link = contactLink(one.kind, one.value);
      const words = contactWords(one.kind, one.value);
      return el('div', { class: 't-reach-row' }, [
        el('span', { class: 't-dlabel' }, [contactLabel(one.kind)]),
        link === null ? el('span', { class: 't-reach-value' }, [words]) : el('a', { class: 't-reach-value', href: link, ...(link.startsWith('tel:') ? {} : { target: '_blank', rel: 'noopener' }) }, [words]),
        ...(one.by === 'sync' ? [el('span', { class: 't-reach-via' }, [VIA_CLAUDE])] : []),
        el('span', { class: 't-reach-acts' }, [
          el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'contact-change', 'data-kind': one.kind, 'aria-label': `Change their ${contactLabel(one.kind)}` }, [icon('pen')]),
          el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'contact-remove', 'data-kind': one.kind, 'aria-label': `Remove their ${contactLabel(one.kind)}` }, [icon('x')]),
        ]),
      ]);
    });
    const body = rows.length > 0 ? rows : draft === null ? [el('p', { class: 't-mine-empty t-reach-empty' }, [NO_CONTACTS])] : [];
    return el('section', { class: 't-mine t-reach', 'aria-label': 'How to reach them' }, [head, ...body, ...(draft === null ? [] : [this.contactForm(draft, left)])]);
  }

  /**
   * The form that keeps a handle: a kind they have none of (or the kind being changed), and a link or the handle.
   * @param {ContactDraft} draft
   * @param {readonly import('./contacts.js').Kind[]} left
   */
  contactForm(draft, left) {
    const problem = this.contactProblem;
    /** @type {(Node | string)[]} */
    const said = problem === null ? [] : 'text' in problem ? [problem.text] : [handleTakenLine(problem.holder), ' ', this.nameNode(problem.holder.number, `Open ${nameOf(problem.holder)}`)];
    const known = CONTACT_KINDS.find((one) => one.kind === draft.kind);
    const kind = draft.fixed
      ? el('span', { class: 't-dlabel' }, [contactLabel(draft.kind)])
      : el(
          'select',
          { class: 't-select', id: 'contact-kind', 'aria-label': 'Which network' },
          left.map((one) => el('option', { value: one.kind, ...(one.kind === draft.kind ? { selected: '' } : {}) }, [one.label])),
        );
    return el('form', { class: 't-addr t-reach-form', 'data-submit': 'contact' }, [
      kind,
      el('div', { class: 't-addr-row' }, [
        el('input', { class: 't-field', id: 'contact-value', autocomplete: 'off', spellcheck: 'false', placeholder: known?.hint ?? '', value: draft.value, 'aria-label': 'Their link or handle' }),
        el('button', { type: 'submit', class: 't-btn' }, ['Save']),
      ]),
      el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'contact-cancel' }, ['Cancel']),
      ...(said.length > 0 ? [el('p', { class: 't-err', role: 'alert' }, said)] : []),
    ]);
  }

  /**
   * Opens the handle form: for a kind they have none of, or to change the one of `kind`, its handle in the box.
   * @param {string | null} kind
   */
  startContact(kind) {
    const person = this.person?.person;
    if (!person) return;
    const kept = (person.contacts ?? []).find((one) => one.kind === kind);
    const first = CONTACT_KINDS.find((known) => !(person.contacts ?? []).some((one) => one.kind === known.kind));
    if (kept === undefined && first === undefined) return;
    this.contactDraft = kept !== undefined ? { kind: kept.kind, value: kept.kind === 'site' ? kept.value : contactWords(kept.kind, kept.value), fixed: true } : { kind: first?.kind ?? 'site', value: '', fixed: false };
    this.contactProblem = null;
    this.keepScroll = true;
    this.render();
    focusIn(this.main, '#contact-value');
  }

  /**
   * Keeps the handle in the form, or clears the one of `clear`: shown once the server keeps it, and the form stays
   * open with a line when it refuses (a shape that isn't the network's, or a handle another person holds).
   * @param {import('./contacts.js').ContactKind | null} clear
   */
  async saveContact(clear) {
    const person = this.person?.person;
    const draft = this.contactDraft;
    if (!person || (clear === null && draft === null)) return;
    const kind = clear ?? draft?.kind ?? 'site';
    const value = clear === null ? normalize(kind, draft?.value ?? '') : null;
    if (clear === null && value === null) {
      this.contactProblem = { text: shapeLine(kind) };
      this.keepScroll = true;
      this.render();
      focusIn(this.main, '#contact-value');
      return;
    }
    try {
      this.rememberPerson(await setContact(person.number, kind, value));
    } catch (error) {
      if (clear !== null || !(error instanceof Failed) || (error.message !== 'contact-taken' && error.message !== 'contact')) {
        this.fail(error, clear === null ? "That handle wasn't saved." : "That handle wasn't removed.");
        return;
      }
      const detail = /** @type {{ number?: unknown }} */ (error.detail ?? {});
      const number = typeof detail.number === 'number' ? detail.number : null;
      this.contactProblem =
        error.message === 'contact' || number === null ? { text: shapeLine(kind) } : { holder: this.people.find((one) => one.number === number) ?? { number, name: null, email: null } };
      this.keepScroll = true;
      this.render();
      focusIn(this.main, '#contact-value');
      return;
    }
    this.contactDraft = null;
    this.contactProblem = null;
    this.keepScroll = true;
    this.render();
    this.say(clear === null ? `Saved their ${contactLabel(kind)}.` : `Removed their ${contactLabel(kind)}.`, null);
  }

  /** Starts changing a person's notes or name, the box focused with its text. @param {'note' | 'name'} what */
  startPersonEdit(what) {
    if (this.person === null) return;
    this.personEdit = what;
    this.personDraft = null;
    this.keepScroll = true;
    this.render();
    const box = this.main.querySelector(what === 'note' ? '#person-note' : '#person-name');
    if (box instanceof HTMLTextAreaElement || box instanceof HTMLInputElement) {
      box.focus();
      if (what === 'name') box.select();
      else box.setSelectionRange(box.value.length, box.value.length);
    }
  }

  /**
   * Saves a change to a person, shown at once and put back with a line when the server refuses it; the toast offers
   * `undo`, the change that puts it back, when there is one.
   * @param {Someone} person
   * @param {PersonChange} change
   * @param {string} said
   * @param {PersonChange | null} undo
   */
  async changePerson(person, change, said, undo) {
    const before = this.person;
    if (this.person?.person.number === person.number) {
      const shown = 'note' in change ? { ...person, note: change.note === '' ? null : change.note } : 'name' in change ? { ...person, name: change.name } : person;
      this.person = { ...this.person, person: shown };
    }
    this.keepScroll = true;
    this.render();
    try {
      this.rememberPerson(await editPerson(person.number, change));
    } catch (error) {
      this.person = before;
      this.keepScroll = true;
      this.render();
      this.fail(error, "That change wasn't saved.");
      return;
    }
    this.keepScroll = true;
    this.render();
    const saved = this.person?.person;
    this.say(said, undo === null || !saved ? null : async () => this.changePerson(saved, undo, 'Undone', null));
  }

  async savePersonNote() {
    const person = this.person?.person;
    if (this.personEdit !== 'note' || !person) return;
    const box = this.main.querySelector('#person-note');
    const text = box instanceof HTMLTextAreaElement ? box.value.trim() : (this.personDraft ?? '').trim();
    this.personEdit = null;
    this.personDraft = null;
    const before = person.note ?? '';
    if (text === before) {
      this.keepScroll = true;
      this.render();
      return;
    }
    await this.changePerson(person, { note: text }, `Saved your notes on ${nameOf(person)}.`, { note: before });
  }

  async savePersonName() {
    const person = this.person?.person;
    if (this.personEdit !== 'name' || !person) return;
    const box = this.main.querySelector('#person-name');
    const name = box instanceof HTMLInputElement ? box.value.trim() : '';
    this.personEdit = null;
    if (name === '' || name === (person.name ?? '')) {
      this.keepScroll = true;
      this.render();
      return;
    }
    if (name.length > 80) {
      this.keepScroll = true;
      this.render();
      this.say('Keep the name to one short line.', null);
      return;
    }
    await this.changePerson(person, { name }, `Renamed to ${name}. Threads and their history keep the name they were written with.`, person.name ? { name: person.name } : null);
  }

  async savePersonEmail() {
    const person = this.person?.person;
    if (!person || person.email !== null) return;
    const typed = this.personAddress;
    const email = addressOf(typed);
    const problem = !isAddress(typed) ? "That isn't an email address." : this.me !== '' && email === this.me.toLowerCase() ? "That's your own address. No person can hold it." : null;
    if (problem === null) {
      try {
        this.rememberPerson(await editPerson(person.number, { email }));
        this.personAddress = '';
        this.personProblem = null;
        this.keepScroll = true;
        this.render();
        this.say(`${nameOf(person)}'s address is ${email}. An invite to it now lands on this person.`, null);
        return;
      } catch (error) {
        if (!(error instanceof Failed) || (error.message !== 'email-taken' && error.message !== 'has-email')) {
          this.fail(error, "The address wasn't added.");
          return;
        }
        const detail = /** @type {{ number?: unknown }} */ (error.detail ?? {});
        const number = typeof detail.number === 'number' ? detail.number : null;
        const holder = number === null ? null : (this.people.find((one) => one.number === number) ?? { number, name: null, email });
        this.personProblem = holder === null ? { text: takenLine(email, null) } : { email, holder };
      }
    } else this.personProblem = { text: problem };
    this.keepScroll = true;
    this.render();
    focusIn(this.main, '#person-email');
  }

  /** @param {Thread} thread */
  details(thread) {
    const select = el(
      'select',
      { class: 't-select', 'data-change': 'space', 'aria-label': 'Space' },
      SPACES.map((space) => el('option', { value: space.slug, ...(space.slug === thread.space ? { selected: '' } : {}) }, [space.label])),
    );
    if (thread.space === null) select.prepend(el('option', { value: '', selected: '', disabled: '' }, ['No space']));
    /** @param {string} label @param {(Node | string)[]} value @param {boolean} [wide] */
    const row = (label, value, wide = false) => el('div', { class: 't-drow', ...(wide ? { 'data-wide': '' } : {}) }, [el('span', { class: 't-dlabel' }, [label]), ...value]);
    const origin = originOf(thread);
    const issue = issueOf(thread.filedLink);
    const address = shownAddress(location.origin, linkOf(thread));
    return el('aside', { class: 't-details', 'aria-label': 'About this thread' }, [
      row('Where it stands', [
        el('span', { class: 't-dval' }, [STATUS_NAMES[thread.status], ...(thread.status === 'dropped' && thread.dropReason ? [el('span', { class: 't-chip' }, [thread.dropReason])] : [])]),
      ]),
      row('Space', [el('span', { class: 't-dval' }, [select])]),
      row('Collections', [
        this.keptIn().length === 0
          ? el('span', { class: 't-dval t-dval-soft' }, ['Not kept anywhere yet'])
          : el('span', { class: 't-dpeople' }, this.keptIn().map((one) => el('a', { href: collectionPath(one), 'data-collection': String(one.number) }, [one.name]))),
        el('span', {}, [el('button', { type: 'button', class: 't-text-btn', 'data-act': 'keep' }, ['Keep… L'])]),
      ]),
      row('Who can see it', [this.level(thread), el('span', {}, [el('button', { type: 'button', class: 't-text-btn', 'data-act': 'share' }, ['Share…'])])]),
      row('Started', [el('span', { class: 't-dval t-dval-soft' }, [`${when(thread.createdAt)}, `, ...this.fromNodes(thread)])]),
      row('Last activity', [el('span', { class: 't-dval t-dval-soft' }, [`${ago(thread.activityAt)} ago`])]),
      ...(origin ? [row('Moved from', [el('a', { class: 't-linkline', href: origin.href, target: '_blank', rel: 'noopener' }, [origin.name])], true)] : []),
      ...(issue ? [row('Filed as', [el('a', { class: 't-linkline', href: issue.href, target: '_blank', rel: 'noopener' }, [issue.name])], true)] : []),
      row(
        'People',
        [
          (this.shown?.people ?? []).length === 0
            ? el('span', { class: 't-dval t-dval-soft' }, ['Only you'])
            : el(
                'span',
                { class: 't-dpeople' },
                (this.shown?.people ?? []).map((person) =>
                  el('span', {}, [this.nameNode(person.number, person.name ?? 'Someone'), ' ', el('small', {}, [person.through ? `through ${person.through.name}` : (person.email ?? '')])]),
                ),
              ),
          el('span', {}, [el('button', { type: 'button', class: 't-text-btn', 'data-act': 'share' }, ['Share…'])]),
        ],
        true,
      ),
      row('Link', [el('span', { class: 't-linkline' }, [address]), el('span', {}, [el('button', { type: 'button', class: 't-text-btn', 'data-act': 'copy-link' }, ['Copy link'])])], true),
    ]);
  }

  /** Who can see a thread: Public, Invited or Private, with its mark. @param {Thread} thread */
  level(thread) {
    const level = levelOf(thread.publicAt, this.member ? 1 : (this.shown?.people ?? []).length);
    const listed = level === 'Public' && thread.feedAt ? ' · on the home page' : '';
    return el('span', { class: 't-dval' }, [el('span', { class: 't-level' }, [icon(level === 'Public' ? 'globe' : level === 'Invited' ? 'people' : 'lock'), `${level}${listed}`])]);
  }

  /** The details beside a thread, as an invited person sees them: where it stands, its people by name, its link. @param {Thread} thread */
  memberDetails(thread) {
    /** @param {string} label @param {(Node | string)[]} value @param {boolean} [wide] */
    const row = (label, value, wide = false) => el('div', { class: 't-drow', ...(wide ? { 'data-wide': '' } : {}) }, [el('span', { class: 't-dlabel' }, [label]), ...value]);
    const address = shownAddress(location.origin, linkOf(thread));
    return el('aside', { class: 't-details', 'aria-label': 'About this thread' }, [
      row('Where it stands', [el('span', { class: 't-dval' }, [STATUS_NAMES[thread.status]])]),
      ...(thread.publicAt ? [row('Who can see it', [this.level(thread)])] : []),
      row(
        'People',
        [el('span', { class: 't-dpeople' }, (this.shown?.people ?? []).map((person) => el('span', {}, [person.name ?? 'Someone', ...(person.owner ? [' ', el('small', {}, ['shared it'])] : [])])))],
        true,
      ),
      row('Last activity', [el('span', { class: 't-dval t-dval-soft' }, [`${ago(thread.activityAt)} ago`])]),
      row('Link', [el('span', { class: 't-linkline' }, [address]), el('span', {}, [el('button', { type: 'button', class: 't-text-btn', 'data-act': 'copy-link' }, ['Copy link'])])], true),
    ]);
  }

  /** @param {Thread} thread @param {Editing} editing */
  editorView(thread, editing) {
    const visitor = thread.source === 'talk';
    const title = el('input', { class: 't-field', id: 'edit-title', value: editing.title, maxlength: '200', autocomplete: 'off' });
    const summary = el('textarea', { class: 't-field t-field-mono', id: 'edit-summary', rows: '5' }, [editing.summary]);
    const body = el('textarea', { class: 't-field t-field-mono', id: 'edit-body', rows: visitor ? '4' : '16', ...(visitor ? { readonly: '' } : {}) }, [editing.body]);
    return el('form', { class: 't-editor', 'data-submit': 'edit', 'data-preview': String(this.editPreview) }, [
      el('div', { class: 't-editor-top' }, [
        el('h1', {}, [`Editing #${thread.number}`]),
        el('span', { class: 't-seg t-only-narrow', role: 'group', 'aria-label': 'Edit view' }, [
          el('button', { type: 'button', 'data-act': 'edit-view', 'data-view': 'write', 'aria-pressed': String(!this.editPreview) }, ['Write']),
          el('button', { type: 'button', 'data-act': 'edit-view', 'data-view': 'preview', 'aria-pressed': String(this.editPreview) }, ['Preview']),
        ]),
        el('span', { class: 't-grow' }),
        el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'edit-cancel' }, ['Cancel ', kbd('Esc')]),
        el('button', { type: 'submit', class: 't-btn t-btn-primary' }, ['Save ', kbd('⌘↵')]),
      ]),
      el('div', { class: 't-editor-form' }, [
        el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Title ', el('small', {}, ['one line, at most 200'])]), title]),
        el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Summary ', el('small', {}, ['four lines: Decided, Open, Waiting on, Next'])]), summary]),
        el('label', { class: 't-fld' }, [
          el('span', { class: 't-lbl' }, [
            thread.main === 'text' ? 'Text ' : 'Text, read by the command line and in email; this thread shows its ',
            ...(thread.main === 'text' ? [] : [thread.main === 'page' ? 'page ' : 'link ']),
            el('small', {}, [visitor ? 'their words, never edited' : 'Markdown']),
          ]),
          body,
        ]),
        el('p', { class: 't-note' }, ['Every save keeps the earlier text in the history.']),
      ]),
      el('div', { class: 't-editor-preview', id: 'edit-preview', 'aria-label': 'Preview' }, this.editorPreview(thread, editing)),
    ]);
  }

  /** @param {Thread} thread @param {Editing} editing */
  editorPreview(thread, editing) {
    return [
      el('span', { class: 't-tag' }, ['Preview']),
      el('h2', { class: 't-title' }, [el('span', { class: 't-tn' }, [`#${thread.number}`]), ' ', editing.title.trim() || 'Untitled']),
      ...(editing.summary.trim() ? [el('section', { class: 't-summary' }, [el('div', { class: 't-summary-head' }, [el('span', {}, ['Summary'])]), summaryBody(editing.summary)])] : []),
      thread.source === 'talk' ? plain(editing.body) : prose(editing.body),
    ];
  }

  /* ---------- Overlays: one dialog, filled for each ---------- */

  /**
   * @param {Overlay} overlay
   * @param {string} label
   * @param {'narrow' | 'wide' | 'find' | 'form' | 'drawer' | 'menu'} kind
   * @param {(Node | string)[]} body
   */
  openOverlay(overlay, label, kind, body) {
    this.overlay = overlay;
    this.dialog.setAttribute('aria-label', label);
    this.dialog.dataset.kind = kind;
    this.dialog.replaceChildren(...body);
    if (!this.dialog.open) this.dialog.showModal();
  }

  closeOverlay() {
    if (this.dialog.open) this.dialog.close();
    this.overlay = null;
    this.sharing = null;
  }

  /** @param {string} title */
  sheetHead(title) {
    return el('div', { class: 't-sheet-head' }, [el('h2', {}, [title]), el('button', { type: 'button', class: 't-x', 'data-act': 'close', 'aria-label': 'Close' }, [icon('x')])]);
  }

  /** @param {Thread} thread */
  openDrop(thread) {
    const picks = REASONS.map((pick, i) => el('button', { type: 'button', class: 't-pick', 'data-act': 'drop-why', 'data-reason': String(i) }, [pick.label, kbd(String(i + 1))]));
    this.openOverlay('drop', `Drop #${thread.number}`, 'narrow', [this.sheetHead(`Drop #${thread.number}: why?`), el('div', { class: 't-sheet-body' }, [el('div', { class: 't-pick-list' }, picks)])]);
    picks[0]?.focus();
  }

  /** @param {Thread} thread */
  openSpace(thread) {
    const picks = SPACES.map((space, i) =>
      el('button', { type: 'button', class: 't-pick', 'data-act': 'space-to', 'data-space': space.slug, ...(thread.space === space.slug ? { 'aria-current': 'true' } : {}) }, [space.label, kbd(String(i + 1))]),
    );
    this.openOverlay('space', `Move #${thread.number} to a space`, 'narrow', [this.sheetHead(`Move #${thread.number} to a space`), el('div', { class: 't-sheet-body' }, [el('div', { class: 't-pick-list' }, picks)])]);
    picks[0]?.focus();
  }

  /** His photo sheet: the photo he has, or his initial, with Choose and, while he has one, Remove. */
  openPhoto() {
    if (this.member) return;
    const has = this.ownerPhoto !== null;
    const busy = this.photoBusy ? { disabled: '' } : {};
    this.openOverlay('photo', PHOTO_SHEET.title, 'narrow', [
      this.sheetHead(PHOTO_SHEET.title),
      el('div', { class: 't-sheet-body t-photo' }, [
        el('div', { class: 't-photo-preview' }, [has && this.ownerPhoto ? photoMark(this.ownerPhoto, 't-av-xl') : el('span', { class: 't-av t-av-me t-av-xl', 'aria-hidden': 'true' }, ['S']), el('p', {}, [PHOTO_SHEET.shows])]),
        el('p', { class: 't-note' }, [PHOTO_SHEET.rule]),
        ...(this.photoProblem ? [el('p', { class: 't-err', role: 'alert' }, [this.photoProblem])] : []),
        el('input', { type: 'file', class: 't-photo-file', id: 'photo-file', accept: 'image/jpeg,image/png', 'data-change': 'photo', tabindex: '-1', 'aria-hidden': 'true' }),
      ]),
      el('div', { class: 't-sheet-foot' }, [
        ...(has ? [el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'photo-remove', ...busy }, [PHOTO_SHEET.remove])] : []),
        el('span', { class: 't-grow' }),
        el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'close' }, [PHOTO_SHEET.cancel]),
        el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': 'photo-choose', ...busy }, [PHOTO_SHEET.choose(has)]),
      ]),
    ]);
    const choose = this.dialog.querySelector('[data-act="photo-choose"]');
    if (choose instanceof HTMLElement) choose.focus();
  }

  /**
   * Makes the chosen file his photo, or takes his photo down when there is none. A file that isn't a JPEG or PNG, or is
   * over 4 MB, is refused here in the words the Worker's own refusal gets, before anything is sent.
   * @param {File | null} file
   */
  async savePhoto(file) {
    if (this.photoBusy) return;
    if (file !== null && file.type !== 'image/jpeg' && file.type !== 'image/png') return this.photoRefused('type');
    if (file !== null && file.size > PHOTO_LIMIT) return this.photoRefused('too-large');
    this.photoBusy = true;
    this.photoProblem = '';
    if (this.overlay === 'photo') this.openPhoto();
    try {
      this.ownerPhoto = file === null ? await removePhoto() : await setPhoto(file);
    } catch (error) {
      this.photoBusy = false;
      if (error instanceof Failed) return this.photoRefused(error.message);
      if (this.overlay === 'photo') this.openPhoto();
      this.fail(error, photoProblem('network'));
      return;
    }
    this.photoBusy = false;
    this.closeOverlay();
    this.drawFoot();
    this.keepScroll = true;
    this.render();
    this.say(photoSaved(this.ownerPhoto !== null), null);
    // Every card shows his photo, so each is drawn again with the new one.
    void this.refreshCards();
  }

  /**
   * Draws and uploads every public thread's preview card that is missing or shows something else now, for him alone,
   * one run at a time: asked while a run is going, it runs once more after it, so a thread made public meanwhile is
   * never missed. A failure ends a run with nothing said: the card is a picture beside a link, the next visit tries
   * again, and the site's card is shown until then.
   */
  async refreshCards() {
    if (this.caller !== 'owner') return;
    if (this.cardsBusy) {
      this.cardsAgain = true;
      return;
    }
    this.cardsBusy = true;
    do {
      this.cardsAgain = false;
      try {
        await this.drawCards();
      } catch {
        // Left for the next run; see above.
      }
    } while (this.cardsAgain);
    this.cardsBusy = false;
  }

  /**
   * One run: each public thread's card stamp against what its card would show now (the layout, its number and title,
   * his photo as this page knows it), and each that differs drawn and uploaded in turn. His photo is loaded once; if
   * it doesn't load the run stops, because a card drawn with his initial but stamped with his photo would never be
   * drawn again. The font is the page's own, and isn't in the stamp, so another device never redraws every card.
   */
  async drawCards() {
    const photo = this.ownerPhoto;
    /** @type {{ card: { number: number, title: string | null }, stamp: string }[]} */
    const stale = [];
    for (const due of await listCards()) {
      const card = { number: due.number, title: due.title };
      const stamp = await cardStamp(card, photo);
      if (stamp !== due.stamp) stale.push({ card, stamp });
    }
    if (stale.length === 0) return;
    await document.fonts.ready;
    let face = null;
    if (photo !== null) {
      face = new Image();
      face.src = photoAddress(photo);
      await face.decode();
    }
    const style = { family: getComputedStyle(document.documentElement).getPropertyValue('--font').trim(), name: CARD_NAME };
    for (const { card, stamp } of stale) await setCard(card.number, stamp, await cardBlob(card, style, face));
  }

  /** Says in the sheet why a photo wasn't kept. @param {string} reason */
  photoRefused(reason) {
    this.photoProblem = photoProblem(reason);
    if (this.overlay === 'photo') this.openPhoto();
  }

  openKeys() {
    const groups = (this.member ? MEMBER_SHEET : SHEET).map((group) =>
      el('div', {}, [
        el('h3', {}, [group.title]),
        ...group.rows.map((row) =>
          el('div', { class: 't-key-row' }, [el('span', {}, row.keys.split(' ').map((key) => (key === '–' ? '–' : kbd(key)))), el('span', {}, [row.label])]),
        ),
      ]),
    );
    this.openOverlay('keys', 'Keys', 'wide', [
      this.sheetHead('Keys'),
      el('div', { class: 't-sheet-body' }, [
        el('div', { class: 't-keys' }, groups),
        el('p', { class: 't-note' }, [phoneNote(this.member)]),
      ]),
    ]);
  }

  /** @param {Partial<NewDraft>} [given] */
  openNew(given = {}) {
    if (this.member) return;
    this.newDraft = { title: '', space: this.space ?? 'company', status: 'received', body: '', ...given };
    this.newPreview = false;
    this.renderNew();
    find(this.dialog, '#new-title', HTMLInputElement).focus();
  }

  renderNew() {
    const draft = this.newDraft;
    if (draft === null) return;
    const statuses = /** @type {const} */ ([
      ['received', STATUS_NAMES.received],
      ['act', STATUS_NAMES.act],
      ['discuss', STATUS_NAMES.discuss],
    ]);
    const text = this.newPreview
      ? el('div', { class: 't-preview-pane', id: 'new-preview' }, [draft.body.trim() === '' ? el('span', { class: 't-note' }, ['Nothing to preview.']) : prose(draft.body)])
      : el('textarea', { class: 't-field t-field-mono', id: 'new-body', rows: '6', 'aria-label': 'Text', placeholder: 'Markdown.' }, [draft.body]);
    this.openOverlay('new', 'New thread', 'form', [
      this.sheetHead('New thread'),
      el('form', { class: 't-sheet-body t-form', 'data-submit': 'new' }, [
        el('label', { class: 't-fld' }, [
          el('span', { class: 't-lbl' }, ['Title']),
          el('input', { class: 't-field', id: 'new-title', value: draft.title, placeholder: 'Something you can say out loud', maxlength: '200', autocomplete: 'off' }),
        ]),
        el('div', { class: 't-two' }, [
          el('label', { class: 't-fld' }, [
            el('span', { class: 't-lbl' }, ['Space']),
            el('select', { class: 't-field', id: 'new-space' }, SPACES.map((space) => el('option', { value: space.slug, ...(space.slug === draft.space ? { selected: '' } : {}) }, [space.label]))),
          ]),
          el('label', { class: 't-fld' }, [
            el('span', { class: 't-lbl' }, ['Where it starts']),
            el('select', { class: 't-field', id: 'new-status' }, statuses.map(([value, label]) => el('option', { value, ...(value === draft.status ? { selected: '' } : {}) }, [label]))),
          ]),
        ]),
        el('div', { class: 't-fld' }, [
          el('span', { class: 't-lbl' }, [
            'Text ',
            el('span', { class: 't-seg', role: 'group', 'aria-label': 'Text view' }, [
              el('button', { type: 'button', 'data-act': 'new-view', 'data-view': 'write', 'aria-pressed': String(!this.newPreview) }, ['Write']),
              el('button', { type: 'button', 'data-act': 'new-view', 'data-view': 'preview', 'aria-pressed': String(this.newPreview) }, ['Preview']),
            ]),
          ]),
          text,
        ]),
        el('div', { class: 't-moves' }, [
          el('span', { class: 't-note' }, ['It gets the next number.']),
          el('span', { class: 't-grow' }),
          el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'close' }, ['Cancel']),
          el('button', { type: 'submit', class: 't-btn t-btn-primary' }, ['Start thread ', kbd('⌘↵')]),
        ]),
      ]),
    ]);
  }

  readNew() {
    const draft = this.newDraft;
    if (draft === null) return;
    const title = this.dialog.querySelector('#new-title');
    const space = this.dialog.querySelector('#new-space');
    const status = this.dialog.querySelector('#new-status');
    const body = this.dialog.querySelector('#new-body');
    if (title instanceof HTMLInputElement) draft.title = title.value;
    if (space instanceof HTMLSelectElement) draft.space = space.value;
    if (status instanceof HTMLSelectElement && (status.value === 'received' || status.value === 'act' || status.value === 'discuss')) draft.status = status.value;
    if (body instanceof HTMLTextAreaElement) draft.body = body.value;
  }

  openFind() {
    const input = el('input', {
      id: 'find-words',
      class: 't-find-input',
      placeholder: this.member ? 'A number, or words from your threads' : 'A number, or words from a title, summary or text',
      autocomplete: 'off',
      'aria-label': 'Find',
      'aria-controls': 'find-list',
    });
    this.openOverlay('find', 'Find', 'find', [
      el('div', { class: 't-find-head' }, [icon('search'), input, kbd('Esc')]),
      el('div', { class: 't-find-list', id: 'find-list', role: 'listbox', 'aria-label': 'Results' }),
      el('div', { class: 't-find-foot' }, [
        el('span', {}, [kbd('↑'), ' ', kbd('↓'), ' choose']),
        el('span', {}, [kbd('↵'), ' open']),
        el('span', {}, ['Type ', el('b', {}, ['61']), ' or ', el('b', {}, ['#61']), ' to jump; words search titles, summaries and text']),
      ]),
    ]);
    input.focus();
    this.findFor('');
  }

  /** The actions ⌘K offers beside threads, matched by their words. @param {string} words @returns {FindItem[]} */
  findActions(words) {
    const query = words.toLowerCase();
    /** @type {{ label: string, hay: string, key: string, run: () => void }[]} */
    const actions = this.member
      ? [
          { label: 'Go to your threads', hay: 'threads home mine yours', key: '', run: () => void this.go({ view: 'today' }) },
          { label: 'Go to your meetings', hay: 'meetings calendar when', key: '', run: () => void this.go({ view: 'meetings' }) },
          { label: 'Show the keys', hay: 'keys keyboard shortcuts help', key: '?', run: () => this.openKeys() },
        ]
      : [
          { label: 'Go to Today', hay: 'today', key: '', run: () => void this.go({ view: 'today' }) },
          { label: 'Go to Threads', hay: 'threads all list', key: '', run: () => void this.go({ view: 'list', tab: this.tab, only: this.only, space: null }) },
          { label: 'Go to Collections', hay: 'collections kept keep sets groups saved', key: '', run: () => void this.go({ view: 'collections' }) },
          { label: 'Go to people', hay: 'people person everyone who', key: '', run: () => void this.go({ view: 'people' }) },
          { label: 'Go to Meetings', hay: 'meetings calendar when', key: '', run: () => void this.go({ view: 'meetings' }) },
          { label: 'Go to Asks', hay: 'asks forms questions links answers', key: '', run: () => void this.go({ view: 'asks' }) },
          { label: 'Go to Distribution', hay: 'distribution posts platforms engage stigmer capsjump launch', key: '', run: () => void this.go({ view: 'distribution', product: 'stigmer' }) },
          { label: 'Go to Events', hay: 'events meetups conferences going applied clash who goes', key: '', run: () => void this.go({ view: 'events' }) },
          { label: 'Go to Journal', hay: 'journal days diary story stories today page', key: '', run: () => void this.go({ view: 'journal' }) },
          { label: 'Go to Storylines', hay: 'storylines journal countdown trail', key: '', run: () => void this.go({ view: 'storylines' }) },
          { label: 'New thread', hay: 'new thread start create', key: 'N', run: () => this.openNew({ title: words !== '' && !/^#?\d+$/.test(words) ? words : '' }) },
          { label: 'Show the keys', hay: 'keys keyboard shortcuts help', key: '?', run: () => this.openKeys() },
        ];
    return actions
      .filter((action) => query === '' || action.hay.includes(query) || action.label.toLowerCase().includes(query))
      .map((action) => ({ label: action.label, sub: '', side: action.key, number: null, person: null, run: action.run }));
  }

  /** Searches for the words after a short pause; nothing typed shows the five most recently active. @param {string} words */
  findFor(words) {
    const trimmed = words.trim();
    clearTimeout(this.findTimer);
    const ticket = ++this.findTicket;
    if (trimmed === '') {
      const recent = [...this.threads.values()].sort((a, b) => b.activityAt.localeCompare(a.activityAt)).slice(0, 5);
      this.showFound(trimmed, recent, 'Recent', []);
      return;
    }
    this.findTimer = setTimeout(() => {
      search(trimmed).then(
        (found) => {
          if (ticket === this.findTicket && this.overlay === 'find') this.showFound(trimmed, found.threads, 'Threads', found.people, found.collections);
        },
        (error) => {
          if (ticket === this.findTicket) this.fail(error, "The search didn't run.");
        },
      );
    }, SEARCH_WAIT_MS);
  }

  /**
   * @param {string} words
   * @param {Thread[]} threads
   * @param {string} group
   * @param {Someone[]} people
   * @param {Collection[]} [collections]
   */
  showFound(words, threads, group, people, collections = []) {
    const list = this.dialog.querySelector('#find-list');
    if (!(list instanceof HTMLElement)) return;
    const query = words.toLowerCase().replace(/^#/, '');
    const numeric = /^\d+$/.test(query);
    /** @param {Thread} thread */
    const snippet = (thread) => {
      if (query === '' || numeric) return `${spaceLabel(thread.space)} · ${STATUS_NAMES[thread.status]}`;
      const hay = `${thread.summary ?? ''}\n${thread.body}`.replace(/[|*#`>]+/g, ' ').replace(/\s+/g, ' ');
      const at = hay.toLowerCase().indexOf(query);
      return at < 0 ? `${spaceLabel(thread.space)} · ${STATUS_NAMES[thread.status]}` : `…${hay.slice(Math.max(0, at - 30), at + 50).trim()}…`;
    };
    this.found = [
      ...people.map((someone) => ({
        label: nameOf(someone),
        sub: someone.name?.trim() ? (someone.email ?? 'no address') : howLine(someone.counts),
        side: `#${someone.number}`,
        number: null,
        person: someone.number,
        photo: someone.photo ?? null,
        run: () => void this.go({ view: 'person', number: someone.number }),
      })),
      ...collections.map((collection) => ({
        label: collection.name,
        sub: collectionLine(collection),
        side: ago(collection.changedAt),
        number: null,
        person: null,
        collection: collection.number,
        run: () => void this.go({ view: 'collection', number: collection.number }),
      })),
      ...threads.map((thread) => ({ label: titleOf(thread), sub: snippet(thread), side: ago(thread.activityAt), number: thread.number, person: null, run: () => this.openThread(thread.number) })),
      ...this.findActions(words.trim()),
    ];
    this.foundSel = 0;
    /** @param {string} text */
    const marked = (text) => {
      if (query === '' || numeric) return [text];
      const at = text.toLowerCase().indexOf(query);
      return at < 0 ? [text] : [text.slice(0, at), el('mark', {}, [text.slice(at, at + query.length)]), text.slice(at + query.length)];
    };
    /** @type {Node[]} */
    const nodes = [];
    let last = '';
    this.found.forEach((item, i) => {
      const heading = item.person !== null ? 'People' : typeof item.collection === 'number' ? 'Collections' : item.number === null ? 'Do' : group;
      if (heading !== last) nodes.push(el('div', { class: 't-find-group', role: 'presentation' }, [(last = heading)]));
      nodes.push(
        el('button', { type: 'button', class: 't-find-item', role: 'option', id: `find-${i}`, 'data-act': 'found', 'data-index': String(i), 'aria-selected': String(i === 0) }, [
          item.person !== null
            ? el('span', { class: 't-num' }, [item.photo ? photoMark(item.photo) : el('span', { class: 't-av', 'aria-hidden': 'true' }, [initials(item.label)])])
            : typeof item.collection === 'number'
              ? el('span', { class: 't-num' }, [icon('stack')])
              : el('span', { class: 't-num' }, item.number === null ? [icon(item.label.startsWith('New') ? 'plus' : item.label.startsWith('Show') ? 'keys' : 'move')] : [`#${item.number}`]),
          el('span', { class: 't-find-text' }, [el('span', {}, marked(item.label)), ...(item.sub ? [el('small', {}, marked(item.sub))] : [])]),
          el('span', { class: 't-find-side' }, item.side.length === 1 ? [kbd(item.side)] : [item.side]),
        ]),
      );
    });
    if (threads.length === 0 && people.length === 0 && collections.length === 0 && words.trim() !== '') {
      const none = this.member ? `None of your threads matches "${words.trim()}".` : `No thread matches "${words.trim()}". Press ↵ to start one with this title.`;
      nodes.unshift(el('div', { class: 't-empty' }, [none]));
    }
    list.replaceChildren(...nodes);
  }

  /** @param {number} by */
  moveFound(by) {
    if (this.found.length === 0) return;
    this.foundSel = (this.foundSel + by + this.found.length) % this.found.length;
    for (const option of this.dialog.querySelectorAll('.t-find-item')) {
      option.setAttribute('aria-selected', String(option.id === `find-${this.foundSel}`));
    }
    this.dialog.querySelector(`#find-${this.foundSel}`)?.scrollIntoView({ block: 'nearest' });
  }

  /** @param {number} index */
  runFound(index) {
    const item = this.found[index];
    this.closeOverlay();
    item?.run();
  }

  /* ---------- Collections: the room, a collection, the L picker, and their saves ---------- */

  /** The pinned collections and how many there are, read into the menu alone; a failure leaves the menu as it was. */
  async loadPins() {
    try {
      this.holdCollections(await listCollections('', null));
    } catch {
      return;
    }
    this.renderNav();
  }

  /** @param {import('./threads-store.js').CollectionList} listed */
  holdCollections(listed) {
    this.pins = listed.pinned;
    this.recentCollections = [...listed.pinned, ...listed.collections].sort((a, b) => b.changedAt.localeCompare(a.changedAt) || b.number - a.number);
    this.collectionsCount = listed.pinned.length + listed.count;
  }

  /** The pinned collections and how many there are, for the rail and the L picker, read again after every change. */
  async loadCollections() {
    try {
      this.holdCollections(await listCollections('', null));
    } catch (error) {
      this.fail(error, "The collections didn't load.");
      return;
    }
    if (this.loaded && this.overlay === null) {
      this.keepScroll = true;
      this.render();
    }
  }

  /**
   * The room's list, searched by the words typed: a fresh first page, or the next page after the last row shown. Only
   * the list is drawn again, so the search box keeps its focus and its cursor.
   * @param {boolean} more
   */
  async loadRoom(more = false) {
    const room = this.room;
    const ticket = ++room.ticket;
    try {
      const listed = await listCollections(room.words, more ? room.next : null);
      if (ticket !== room.ticket) return;
      room.pinned = listed.pinned;
      room.rows = more ? [...room.rows, ...listed.collections] : listed.collections;
      room.next = listed.next;
      room.count = listed.count;
      room.loaded = true;
    } catch (error) {
      if (ticket === room.ticket) this.fail(error, "The collections didn't load.");
      return;
    }
    this.drawRoomList();
  }

  drawRoomList() {
    if (this.route.view !== 'collections') return;
    const list = this.main.querySelector('[data-collections-list]');
    if (list instanceof HTMLElement) list.replaceChildren(...this.roomList());
    else this.render();
  }

  /** The Collections room: a search, the pinned ones, then the rest, the most recently changed first, 25 at a time. */
  collectionsView() {
    const find = el('input', {
      class: 't-field',
      id: 'collections-find',
      type: 'search',
      placeholder: 'Find a collection',
      'aria-label': 'Find a collection',
      autocomplete: 'off',
      value: this.room.words,
    });
    return el('div', { class: 't-wrap' }, [
      el('div', { class: 't-head' }, [
        el('div', {}, [el('h1', {}, ['Collections']), el('p', {}, ['Threads worth keeping, in sets. A thread can be in more than one.'])]),
        el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': 'collection-new' }, [icon('plus'), 'New']),
      ]),
      el('label', { class: 't-search' }, [icon('search'), find, kbd('/')]),
      el('div', { class: 't-collections', 'data-collections-list': '' }, this.roomList()),
      el('p', { class: 't-note' }, ['Pin the few you use most: only those sit in the menu. ', kbd('⌘K'), ' finds collections too.']),
    ]);
  }

  /** The room's sections as they stand: the pinned ones while nothing is searched, then the rest or the matches. */
  roomList() {
    const room = this.room;
    if (!room.loaded) return [el('div', { class: 't-empty' }, ['Loading…'])];
    const words = room.words.trim();
    /** @type {HTMLElement[]} */
    const out = [];
    if (words === '' && room.pinned.length > 0) {
      out.push(
        el('section', { class: 't-section' }, [
          el('div', { class: 't-section-head' }, [el('h2', {}, ['Pinned to the menu']), el('span', { class: 't-n' }, [String(room.pinned.length)])]),
          el('div', { class: 't-list' }, room.pinned.map((one) => this.collectionRow(one))),
        ]),
      );
    }
    const head = words !== '' ? `Matching “${words}”` : room.pinned.length > 0 ? 'Everything else, recently changed first' : 'Recently changed first';
    const more = moreLabel(room.rows.length, room.count, COLLECTIONS_PAGE);
    /** @type {HTMLElement[]} */
    const rows =
      room.rows.length > 0
        ? room.rows.map((one) => this.collectionRow(one))
        : words !== ''
          ? [el('div', { class: 't-empty' }, [`No collection called “${words}”. `, el('button', { type: 'button', class: 't-text-btn', 'data-act': 'collection-new-named' }, ['Make it'])])]
          : [el('div', { class: 't-empty' }, [room.pinned.length > 0 ? 'Every collection is pinned.' : 'No collections yet. Press L on any thread to keep it in one, or make one here.'])];
    out.push(
      el('section', { class: 't-section' }, [
        el('div', { class: 't-section-head' }, [el('h2', {}, [head]), el('span', { class: 't-n' }, [String(room.count)])]),
        el('div', { class: 't-list' }, [...rows, ...(more ? [el('button', { type: 'button', class: 't-more', 'data-act': 'collections-more' }, [more])] : [])]),
      ]),
    );
    return out;
  }

  /** One collection in the room: its name, how many threads and its rule, when it last changed, and its pin. @param {Collection} collection */
  collectionRow(collection) {
    return el('div', { class: 't-row t-row-collection' }, [
      el('span', { class: 't-num' }, [icon('stack')]),
      el('a', { class: 't-row-main', href: collectionPath(collection), 'data-collection': String(collection.number) }, [
        el('span', { class: 't-row-title' }, [collection.name]),
        el('span', { class: 't-row-sub' }, [collectionLine(collection)]),
      ]),
      el('span', { class: 't-row-meta' }, [
        el('span', {}, [ago(collection.changedAt)]),
        ...(this.member
          ? []
          : [
        el(
          'button',
          {
            type: 'button',
            class: 't-pin',
            'data-act': 'collection-pin',
            'data-number': String(collection.number),
            'aria-pressed': String(collection.pinned),
            'aria-label': collection.pinned ? `Unpin ${collection.name} from the menu` : `Pin ${collection.name} to the menu`,
            title: collection.pinned ? 'Unpin from the menu' : 'Pin to the menu',
          },
          [icon('pin')],
        ),
            ]),
      ]),
    ]);
  }

  /**
   * A collection with its threads as paged so far, searched and filtered by what is asked now: a fresh first page, or
   * the next after the last place shown; `keep` asks again for at least as many rows as show now, as after a change.
   * In his order the open threads are the list, and the done and dropped ones are read beside them for the fold under
   * it; `more` pages the list and `moreClosed` the fold.
   * @param {number} number
   * @param {{ more?: boolean, moreClosed?: boolean, keep?: boolean }} [how]
   */
  async loadCollection(number, how = {}) {
    const ticket = ++this.keptTicket;
    const folded = this.keptInOrder();
    /**
     * @param {import('./threads-store.js').CollectionQuery} asked @param {import('./threads-store.js').CollectionShown | null} held @param {boolean} more
     */
    const read = async (asked, held, more) => {
      if (more && held === null) return null;
      const want = how.keep ? Math.max(held?.threads.length ?? 0, KEPT_PAGE) : 0;
      let shown = await showCollection(number, { ...asked, after: more ? (held?.next ?? null) : null });
      if (more && held) shown = { ...shown, threads: [...held.threads, ...shown.threads] };
      while (shown.threads.length < want && shown.next !== null) {
        const page = await showCollection(number, { ...asked, after: shown.next });
        shown = { ...page, threads: [...shown.threads, ...page.threads] };
      }
      return shown;
    };
    try {
      const [shown, closed] = await Promise.all([
        how.moreClosed ? this.collection : read({ words: this.keptWords, status: folded ? 'open' : this.keptFilter }, this.collection, how.more === true),
        !folded ? null : how.more ? this.keptClosed : read({ status: 'done' }, this.keptClosed, how.moreClosed === true),
      ]);
      if (ticket !== this.keptTicket) return;
      this.collection = shown;
      this.keptClosed = closed;
      this.collectionMissing = null;
    } catch (error) {
      if (ticket !== this.keptTicket) return;
      if (error instanceof Missing) {
        this.collection = null;
        this.collectionMissing = number;
      } else {
        this.fail(error, "The collection didn't load.");
        return;
      }
    }
    if (this.route.view === 'collection' && this.route.number === number) this.drawKept();
  }

  /**
   * Draws a collection again: while its search or add box is being typed in, only its list, the search's line and the
   * side panel, so the box keeps its focus and its cursor; otherwise the whole page.
   */
  drawKept() {
    const body = this.main.querySelector('[data-kept-body]');
    const head = this.main.querySelector('[data-kept-head]');
    const side = this.main.querySelector('.t-thread > .t-rail');
    const typing = document.activeElement instanceof HTMLInputElement && (document.activeElement.id === 'kept-find' || document.activeElement.id === 'kept-add');
    if (typing && body instanceof HTMLElement && head instanceof HTMLElement && side instanceof HTMLElement && this.collection) {
      body.replaceChildren(...this.keptBody(this.collection));
      head.replaceChildren(...this.keptHead(this.collection));
      side.replaceChildren(this.collectionDetails(this.collection.collection));
      return;
    }
    this.keepScroll = true;
    this.render();
  }

  /** Whether the collection shows its threads in his order, the closed ones folded under it, so its rows can be moved. */
  keptInOrder() {
    return this.keptWords.trim() === '' && this.keptFilter === null;
  }

  /** A collection's page: its threads in his order, an add box, a search past 20, and its side panel. */
  collectionView() {
    const shown = this.collection;
    if (shown === null || (this.route.view === 'collection' && shown.collection.number !== this.route.number)) {
      return el('div', { class: 't-wrap' }, [
        el('div', { class: 't-missing' }, [
          el('h1', {}, [this.collectionMissing !== null ? 'Nothing here' : 'Loading…']),
          el('p', {}, [this.collectionMissing !== null ? `There's no collection #${this.collectionMissing}.` : '']),
          this.member ? el('a', { href: ME, 'data-go': 'today' }, ['Back to your threads']) : el('a', { href: COLLECTIONS_PATH, 'data-go': 'collections' }, ['Back to Collections']),
        ]),
      ]);
    }
    const collection = shown.collection;
    if (this.member) {
      // A person he shared it with reads it, in his order, and opens each thread; none of his controls.
      return el('div', { class: 't-thread' }, [
        el('article', { class: 't-doc' }, [
          el('div', { class: 't-crumbs' }, [el('a', { href: ME, 'data-go': 'today' }, ['Shared with you']), el('span', {}, ['/']), el('span', {}, [collection.name])]),
          el('h1', { class: 't-title' }, [collection.name]),
          ...(collection.description ? [el('p', { class: 't-byline' }, [collection.description])] : []),
          el('div', { class: 't-kept-head', 'data-kept-head': '' }, this.keptHead(shown)),
          el('div', { class: 't-section', 'data-kept-body': '' }, this.keptBody(shown)),
        ]),
        el('div', { class: 't-rail' }, [
          el('aside', { class: 't-details', 'aria-label': 'About this collection' }, [
            el('div', { class: 't-drow' }, [el('span', { class: 't-dlabel' }, ['Shared with you']), el('span', { class: 't-dval t-dval-soft' }, ['By Suresh, with every thread in it, the ones he adds later too.'])]),
            el('div', { class: 't-drow' }, [el('span', { class: 't-dlabel' }, ['Threads']), el('span', { class: 't-dval t-dval-soft' }, [threadsLine(collection.threads)])]),
          ]),
        ]),
      ]);
    }
    const add = el('input', { class: 't-field', id: 'kept-add', placeholder: 'Add a thread: its number, or words from it', autocomplete: 'off', 'aria-label': 'Add a thread', value: this.addWords });
    const doc = el('article', { class: 't-doc' }, [
      el('div', { class: 't-crumbs' }, [el('a', { href: COLLECTIONS_PATH, 'data-go': 'collections' }, ['Collections']), el('span', {}, ['/']), el('span', {}, [`#${collection.number}`])]),
      el('h1', { class: 't-title' }, [collection.name]),
      ...(collection.description ? [el('p', { class: 't-byline' }, [collection.description])] : []),
      el('div', { class: 't-moves' }, [
        el('button', { type: 'button', class: 't-btn', 'data-act': 'collection-share' }, [icon('people'), 'Share ', kbd('S')]),
        el('button', { type: 'button', class: 't-btn', 'data-act': 'kept-add-focus' }, [icon('plus'), 'Add a thread ', kbd('L')]),
        el('span', { class: 't-grow' }),
        el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'collection-edit' }, [icon('pen'), 'Edit ', kbd('W')]),
      ]),
      el('div', { class: 't-picker' }, [add, el('div', { class: 't-picker-list', role: 'listbox', 'aria-label': 'Threads to add', 'data-kept-add-list': '' }, this.addPicks())]),
      el('div', { class: 't-kept-head', 'data-kept-head': '' }, this.keptHead(shown)),
      el('div', { class: 't-section', 'data-kept-body': '' }, this.keptBody(shown)),
    ]);
    return el('div', { class: 't-thread' }, [doc, el('div', { class: 't-rail' }, [this.collectionDetails(collection)])]);
  }

  /** The search and the Open / Done filter, once a collection holds more than 20 threads, or while either is in use. @param {CollectionShown} shown */
  keptHead(shown) {
    const searching = !this.keptInOrder();
    if (shown.collection.threads <= KEPT_SEARCH_FROM && !searching) return [];
    const existing = this.main.querySelector('#kept-find');
    const find =
      existing instanceof HTMLInputElement
        ? existing
        : el('input', { class: 't-field', id: 'kept-find', type: 'search', placeholder: `Find in ${shown.collection.name}`, 'aria-label': 'Find in this collection', autocomplete: 'off', value: this.keptWords });
    /** @param {'all' | 'open' | 'done'} which @param {string} label */
    const chip = (which, label) =>
      el('button', { type: 'button', 'data-act': 'kept-filter', 'data-filter': which, 'aria-pressed': String((this.keptFilter ?? 'all') === which) }, [label]);
    return [el('label', { class: 't-search' }, [icon('search'), find, kbd('/')]), el('span', { class: 't-seg' }, [chip('all', 'All'), chip('open', 'Open'), chip('done', 'Done')])];
  }

  /** The rows, Show more, and the line under them. @param {CollectionShown} shown */
  keptBody(shown) {
    const inOrder = this.keptInOrder() && !this.member;
    const total = shown.collection.threads;
    const more = moreLabel(shown.threads.length, shown.count, KEPT_PAGE);
    const closed = this.keptInOrder() ? this.keptClosed : null;
    const rows =
      total === 0
        ? [el('div', { class: 't-empty' }, ['Nothing kept here yet. Press ', kbd('L'), ' on any thread, or add one above.'])]
        : shown.threads.length === 0
          ? [el('div', { class: 't-empty' }, [this.keptInOrder() ? 'Nothing open here.' : `Nothing in ${shown.collection.name} matches.`])]
          : shown.threads.map((thread, i) => this.keptRow(thread, this.keptInOrder() ? i + 1 : null, inOrder));
    const moreClosed = closed === null ? '' : moreLabel(closed.threads.length, closed.count, KEPT_PAGE);
    const fold =
      closed === null || closed.count === 0
        ? []
        : [
            el('div', { class: 't-list t-kept-closed' }, [
              el('button', { type: 'button', class: 't-fold', 'data-act': 'kept-closed', 'aria-expanded': String(this.keptClosedOpen) }, [closedLine(closed.count), icon('chev')]),
              ...(this.keptClosedOpen
                ? [el('div', { class: 't-fold-rows' }, closed.threads.map((thread) => this.keptRow(thread, null, false))), ...(moreClosed ? [el('button', { type: 'button', class: 't-more', 'data-act': 'kept-more-closed' }, [moreClosed])] : [])]
                : []),
            ]),
          ];
    return [
      el('div', { class: 't-list', 'data-kept-list': '' }, [...rows, ...(more ? [el('button', { type: 'button', class: 't-more', 'data-act': 'kept-more' }, [more])] : [])]),
      ...fold,
      el('p', { class: 't-note' }, [
        ...(inOrder
          ? shown.threads.length > 1
            ? ['Drag to set the order they are read in. ', kbd('⌥'), kbd('↑'), kbd('↓'), ' moves the focused one; ⋯ moves it to the top, the bottom or any place.']
            : []
          : this.member && this.keptInOrder()
            ? ['In the order Suresh set. ', kbd('J'), ' and ', kbd('K'), ' walk them once you open one.']
          : [`${shown.count} of ${total} match. Clear the search to reorder.`]),
      ]),
    ];
  }

  /**
   * One thread in a collection: its place among the open ones, its title, where it stands, and ⋯. In his order it is
   * dragged, and moved with ⌥↑ and ⌥↓ while it has the focus. A closed one, or one a search found, shows no place.
   * @param {KeptThread} thread
   * @param {number | null} nth
   * @param {boolean} movable
   */
  keptRow(thread, nth, movable) {
    const meta = el('span', { class: 't-row-meta' }, []);
    const tag = tagOf(thread, []);
    if (tag) meta.append(el('span', { class: 't-chip t-chip-status', 'data-status': tag.status }, [tag.words]));
    if (!this.member) meta.append(
      el('button', { type: 'button', class: 't-icon-button', 'data-act': 'kept-menu', 'data-number': String(thread.number), 'aria-haspopup': 'dialog', 'aria-label': `More for #${thread.number}` }, [icon('more')]),
    );
    return el('div', { class: 't-row t-row-kept', tabindex: '0', 'data-kept': String(thread.number), 'data-place': String(thread.place), ...(movable ? { draggable: 'true' } : {}) }, [
      el('span', { class: 't-num' }, [nth === null ? '' : String(nth)]),
      el('a', { class: 't-row-main', href: threadPath(thread), 'data-thread': String(thread.number), 'data-from-kept': '' }, [
        el('span', { class: 't-row-title' }, [...rowMark(thread), `#${thread.number} `, titleOf(thread)]),
        // An invited person's rows say what the thread says, as their own list's do, never whose it is.
        el('span', { class: 't-row-sub' }, [this.member ? firstLine(thread) : this.rowLine(thread)]),
      ]),
      meta,
    ]);
  }

  /** The add box's matches: threads the search answered for the words typed, those already here marked. */
  addPicks() {
    const here = new Set([...(this.collection?.threads ?? []), ...(this.keptClosed?.threads ?? [])].map((thread) => thread.number));
    return this.addFound.slice(0, PICKS).map((thread, i) =>
      el('button', { type: 'button', class: 't-picker-item', 'data-act': 'kept-add', 'data-number': String(thread.number), 'aria-selected': String(i === 0) }, [
        icon(here.has(thread.number) ? 'check' : 'plus'),
        el('span', {}, [el('span', { class: 't-tn' }, [`#${thread.number}`]), ' ', titleOf(thread)]),
        el('small', {}, [here.has(thread.number) ? 'already here' : STATUS_NAMES[thread.status]]),
      ]),
    );
  }

  /** Searches for threads to add as the words are typed, after a short pause. @param {string} words */
  findToAdd(words) {
    this.addWords = words;
    clearTimeout(this.addTimer);
    const ticket = ++this.addTicket;
    const draw = () => this.main.querySelector('[data-kept-add-list]')?.replaceChildren(...this.addPicks());
    if (words.trim() === '') {
      this.addFound = [];
      draw();
      return;
    }
    this.addTimer = setTimeout(() => {
      search(words.trim()).then(
        (found) => {
          if (ticket !== this.addTicket) return;
          this.addFound = found.threads;
          draw();
        },
        (error) => {
          if (ticket === this.addTicket) this.fail(error, "The search didn't run.");
        },
      );
    }, SEARCH_WAIT_MS);
  }

  /** A collection's side panel: who can see it, the menu, its rule, when it started, and Delete. @param {Collection} collection */
  collectionDetails(collection) {
    /** @param {string} label @param {(Node | string)[]} value */
    const row = (label, value) => el('div', { class: 't-drow' }, [el('span', { class: 't-dlabel' }, [label]), ...value]);
    const rule =
      this.ruleDraft !== null
        ? [
            el('form', { class: 't-rule-form', 'data-submit': 'rule' }, [
              el('input', { class: 't-field', id: 'rule-text', value: this.ruleDraft, maxlength: String(MAX_NAME), placeholder: 'Design page:', autocomplete: 'off', 'aria-label': 'Title prefix' }),
              el('span', { class: 't-dval' }, [
                el('button', { type: 'submit', class: 't-text-btn' }, ['Save']),
                el('button', { type: 'button', class: 't-text-btn', 'data-act': 'rule-cancel' }, ['Cancel']),
              ]),
            ]),
          ]
        : [
            el('span', { class: 't-dval t-dval-soft' }, [ruleLine(collection.rule)]),
            el('span', { class: 't-dval' }, [
              el('button', { type: 'button', class: 't-text-btn', 'data-act': 'rule-edit' }, [collection.rule ? 'Change' : 'Add a rule…']),
              ...(collection.rule ? [el('button', { type: 'button', class: 't-text-btn', 'data-act': 'rule-stop' }, ['Stop'])] : []),
            ]),
          ];
    return el('aside', { class: 't-details', 'aria-label': 'About this collection' }, [
      row('Who can see it', [
        el('span', { class: 't-dval' }, [
          (this.collectionShared ?? []).length === 0
            ? el('span', { class: 't-level' }, [icon('lock'), 'Only you'])
            : el('span', { class: 't-level' }, [icon('people'), listed((this.collectionShared ?? []).map((one) => one.name ?? 'Someone'))]),
        ]),
        el('span', { class: 't-dval t-dval-soft' }, [(this.collectionShared ?? []).length === 0 ? 'Share it, and each person reads every thread in it.' : 'Every thread in it, and every one you add later.']),
        el('span', {}, [el('button', { type: 'button', class: 't-text-btn', 'data-act': 'collection-share' }, ['Share…'])]),
      ]),
      row('In the menu', [
        el('span', { class: 't-dval' }, [
          el('button', { type: 'button', class: 't-text-btn', 'data-act': 'collection-pin', 'data-number': String(collection.number) }, [collection.pinned ? 'Pinned. Unpin it' : 'Pin it to the menu']),
        ]),
      ]),
      row('Joins on its own', rule),
      row('Threads', [el('span', { class: 't-dval t-dval-soft' }, [threadsLine(collection.threads), ...(this.keptInOrder() && this.keptClosed !== null && this.keptClosed.count > 0 ? [`, ${this.keptClosed.count} closed`] : [])])]),
      row('Started', [el('span', { class: 't-dval t-dval-soft' }, [when(collection.createdAt)])]),
      row('Last change', [el('span', { class: 't-dval t-dval-soft' }, [`${ago(collection.changedAt)} ago`])]),
      el('div', { class: 't-drow' }, [el('span', {}, [el('button', { type: 'button', class: 't-text-btn', 'data-act': 'collection-delete' }, ['Delete the collection…'])])]),
    ]);
  }

  /**
   * The bar above a thread opened from a collection, while that collection's walk holds it: the collection, where the
   * thread is in it, and J and K's buttons.
   * @param {Thread} thread
   */
  walkBar(thread) {
    const walking = this.walking;
    if (this.from !== 'collection' || walking === null || walking.number !== this.fromCollection) return [];
    const at = walking.threads.indexOf(thread.number);
    if (at < 0) return [];
    return [
      el('div', { class: 't-walk' }, [
        icon('stack'),
        el('a', { href: collectionPath(walking), 'data-collection': String(walking.number) }, [walking.name]),
        el('span', { class: 't-n' }, [walkLine(at, walking.threads.length)]),
      ]),
    ];
  }

  /**
   * The collection a thread was opened from, read whole in his order, so J and K walk it; nothing is read again while it
   * is the one walked.
   * @param {number} number
   */
  async loadWalk(number) {
    if (this.walking?.number === number) return;
    try {
      // As its page lists them: the open ones in his order, then the closed ones.
      let shown = await showCollection(number, { status: 'open' });
      const threads = [...shown.threads];
      for (const status of /** @type {const} */ (['open', 'done'])) {
        if (status === 'done') {
          shown = await showCollection(number, { status });
          threads.push(...shown.threads);
        }
        while (shown.next !== null) {
          shown = await showCollection(number, { status, after: shown.next });
          threads.push(...shown.threads);
        }
      }
      if (!this.member) for (const thread of threads) if (!this.threads.has(thread.number)) this.remember(thread);
      this.walking = { number, name: shown.collection.name, threads: threads.map((thread) => thread.number) };
    } catch {
      this.walking = null;
      return;
    }
    if (this.route.view === 'thread' && this.from === 'collection' && this.fromCollection === number) {
      this.keepScroll = true;
      this.render();
    }
  }

  /**
   * Walks the collection a history entry names, when it names one: J and K go through it, a reload included.
   * @param {unknown} state
   */
  adoptWalk(state) {
    const collection = readPageState(state)?.collection;
    if (collection === undefined) return;
    this.from = 'collection';
    this.fromCollection = collection;
    void this.loadWalk(collection);
  }

  /** The collections a thread is kept in, as its own read answered them. */
  keptIn() {
    return this.shown?.collections ?? [];
  }

  /**
   * The L picker: the thread's collections, then the most recently changed; typing searches every collection, ↵ keeps
   * the thread in the one chosen or takes it out, and a name no collection has makes one.
   * @param {Thread} thread
   */
  openKeep(thread) {
    if (this.member) return;
    const kept = this.route.view === 'thread' && this.shown?.thread.number === thread.number ? this.keptIn() : [];
    this.keep = { number: thread.number, kept: [...kept], found: null, words: '', sel: 0, busy: false };
    const input = el('input', { id: 'keep-find', class: 't-find-input', placeholder: 'Find a collection, or name a new one', autocomplete: 'off', 'aria-label': 'Collection', 'aria-controls': 'keep-list' });
    this.openOverlay('keep', `Keep #${thread.number} in a collection`, 'find', [
      el('div', { class: 't-find-head' }, [icon('stack'), input, kbd('Esc')]),
      el('div', { class: 't-find-list', id: 'keep-list', role: 'listbox', 'aria-label': 'Collections' }),
      el('div', { class: 't-find-foot' }, [el('span', {}, [kbd('↑'), ' ', kbd('↓'), ' choose']), el('span', {}, [kbd('↵'), ' keep it there, or take it out']), el('span', {}, ['A new name makes a collection'])]),
    ]);
    input.focus();
    this.drawKeep();
    // A thread kept anywhere is read whole when it isn't the one shown, so the picker knows where it already is.
    if (!(this.route.view === 'thread' && this.shown?.thread.number === thread.number)) {
      show(thread.number).then(
        (shown) => {
          if (this.keep?.number !== thread.number) return;
          this.keep.kept = shown.collections ?? [];
          this.drawKeep();
        },
        (error) => this.fail(error, "The thread didn't load."),
      );
    }
  }

  /** The L picker's choices as they stand. */
  keepItems() {
    const keep = this.keep;
    if (keep === null) return [];
    const words = keep.words.trim();
    const list = pickList(keep.kept, this.recentCollections, words === '' ? null : keep.found);
    const fresh = words !== '' && keep.found !== null && makesNew(words, [...keep.found, ...keep.kept]);
    return [...list.map((one) => ({ ...one, make: false })), ...(fresh ? [{ number: 0, name: words, kept: false, make: true }] : [])];
  }

  drawKeep() {
    const list = this.dialog.querySelector('#keep-list');
    if (!(list instanceof HTMLElement) || this.keep === null) return;
    const items = this.keepItems();
    this.keep.sel = Math.min(this.keep.sel, Math.max(0, items.length - 1));
    const nodes = items.map((item, i) =>
      el(
        'button',
        { type: 'button', class: 't-find-item', role: 'option', id: `keep-${i}`, 'data-act': 'keep-pick', 'data-index': String(i), 'aria-selected': String(i === this.keep?.sel), 'aria-checked': String(item.kept) },
        [
          el('span', { class: 't-num' }, [item.make ? icon('plus') : el('span', { class: 't-box', 'data-on': String(item.kept) }, item.kept ? [icon('check')] : [])]),
          el('span', { class: 't-find-text' }, [el('span', {}, [item.make ? `New collection “${item.name}”` : item.name])]),
          el('span', { class: 't-find-side' }, [item.kept ? 'kept here' : '']),
        ],
      ),
    );
    if (nodes.length === 0) nodes.push(el('div', { class: 't-empty' }, [this.keep.words.trim() === '' ? 'No collections yet. Type a name to make the first.' : 'Searching…']));
    list.replaceChildren(...nodes);
  }

  /** Searches every collection for the L picker's words after a short pause. @param {string} words */
  findKeep(words) {
    const keep = this.keep;
    if (keep === null) return;
    keep.words = words;
    keep.found = null;
    keep.sel = 0;
    clearTimeout(this.keepTimer);
    const ticket = ++this.keepTicket;
    this.drawKeep();
    if (words.trim() === '') return;
    this.keepTimer = setTimeout(() => {
      listCollections(words, null).then(
        (listed) => {
          if (ticket !== this.keepTicket || this.keep === null) return;
          this.keep.found = listed.collections;
          this.drawKeep();
        },
        (error) => {
          if (ticket === this.keepTicket) this.fail(error, "The collections didn't load.");
        },
      );
    }, SEARCH_WAIT_MS);
  }

  /** Keeps the thread in the chosen collection, or takes it out, or makes the collection named; the picker stays open. @param {number} index */
  async pickKeep(index) {
    const keep = this.keep;
    const item = this.keepItems()[index];
    if (keep === null || item === undefined || keep.busy) return;
    keep.busy = true;
    try {
      let target = item.number;
      let name = item.name;
      if (item.make) {
        const made = await makeCollection(item.name);
        target = made.number;
        name = made.name;
      }
      await this.toggleKept(keep.number, target, name, !item.kept);
      if (this.keep === keep) {
        keep.kept = item.kept ? keep.kept.filter((one) => one.number !== target) : [...keep.kept, { number: target, name }];
        if (item.make) {
          keep.words = '';
          keep.found = null;
          const box = this.dialog.querySelector('#keep-find');
          if (box instanceof HTMLInputElement) box.value = '';
        }
        this.drawKeep();
      }
    } catch (error) {
      if (error instanceof Failed && error.message === 'name-taken') this.say(nameProblem(error.message), null);
      else this.fail(error, "The collection wasn't changed.");
    } finally {
      keep.busy = false;
    }
  }

  /**
   * Keeps a thread in a collection or takes it out, says so with Undo, and reads again whatever shows it.
   * @param {number} number the thread's
   * @param {number} collection
   * @param {string} name
   * @param {boolean} keeping
   */
  async toggleKept(number, collection, name, keeping) {
    const was = keeping ? null : this.placeBefore(collection, number);
    const answer = await changeKept(collection, keeping ? { add: number } : { remove: number });
    const place = keeping ? answer.place : null;
    void this.afterKept(collection);
    this.say(keptToast(number, name, keeping), async () => {
      try {
        if (keeping) await changeKept(collection, { remove: number });
        else {
          await changeKept(collection, { add: number });
          if (was !== null) await changeKept(collection, { move: number, to: was });
        }
      } catch (error) {
        this.fail(error, "The change wasn't undone.");
      }
      void this.afterKept(collection);
    });
    return place;
  }

  /**
   * Where a thread was in a collection before a take-out, as the collection's page shows it, for Undo to put it back.
   * @param {number} collection
   * @param {number} number
   * @returns {number | null}
   */
  placeBefore(collection, number) {
    const row = this.collection?.collection.number === collection ? this.keptThread(number) : undefined;
    return row?.place ?? null;
  }

  /**
   * After a collection or its threads changed: the rail and the picker's recent list, the walk, the thread shown and
   * the collection shown are read again; answers once the collection shown is drawn again.
   * @param {number} collection
   */
  async afterKept(collection) {
    if (this.walking?.number === collection) this.walking = null;
    void this.loadCollections();
    const shown = this.route.view === 'collection' && this.route.number === collection ? this.loadCollection(collection, { keep: true }) : Promise.resolve();
    if (this.route.view === 'collections') void this.loadRoom();
    if (this.route.view === 'thread' && this.shown) void this.refreshShown(this.shown.thread.number);
    if (this.from === 'collection' && this.fromCollection === collection) void this.loadWalk(collection);
    await shown;
  }

  /** A thread of the collection shown, open or closed, as its page holds it. @param {number} number */
  keptThread(number) {
    return [...(this.collection?.threads ?? []), ...(this.keptClosed?.threads ?? [])].find((thread) => thread.number === number);
  }

  /**
   * Moves a thread to the nth place among the open ones, from 1, as the page counts them: its place in the collection
   * is the one the thread there has, the closed ones between them keeping theirs. A place not paged in yet is read first.
   * @param {number} number
   * @param {number} nth
   * @param {boolean} [focus]
   */
  async moveKeptToNth(number, nth, focus = false) {
    while (this.collection && this.collection.threads.length < nth && this.collection.next !== null) {
      const held = this.collection;
      await this.loadCollection(held.collection.number, { more: true });
      if (this.collection === held) return;
    }
    const to = this.collection?.threads[nth - 1]?.place;
    if (to !== undefined) await this.moveKeptTo(number, to, focus);
  }

  /**
   * Moves a thread in the collection shown to a place, from 1: shown at once, saved behind it, read again after, with
   * Undo back to where it was.
   * @param {number} number
   * @param {number} to
   * @param {boolean} [focus] whether its row keeps the focus, as after ⌥↑
   */
  async moveKeptTo(number, to, focus = false) {
    const shown = this.collection;
    if (shown === null) return;
    const collection = shown.collection;
    const from = shown.threads.find((thread) => thread.number === number)?.place;
    if (from === undefined || from === to) return;
    // Shown at once while both places are on the page; the server's order is read back either way.
    const rows = shown.threads.filter((thread) => thread.number !== number);
    const moving = shown.threads.find((thread) => thread.number === number);
    const at = rows.findIndex((thread) => thread.place >= to + (to > from ? 1 : 0));
    if (moving) rows.splice(at < 0 ? rows.length : at, 0, moving);
    this.collection = { ...shown, threads: rows.map((thread, i) => ({ ...thread, place: shown.threads[i]?.place ?? thread.place })) };
    const nth = rows.findIndex((thread) => thread.number === number) + 1;
    this.drawKept();
    if (focus) this.focusKept(number);
    try {
      await changeKept(collection.number, { move: number, to });
    } catch (error) {
      this.fail(error, "The thread wasn't moved.");
    }
    await this.afterKept(collection.number);
    if (focus) this.focusKept(number);
    this.say(`#${number} moved to place ${nth}.`, async () => {
      try {
        await changeKept(collection.number, { move: number, to: from });
      } catch (error) {
        this.fail(error, "The move wasn't undone.");
      }
      void this.afterKept(collection.number);
    });
  }

  /** Gives a kept thread's row the focus once it is drawn again. @param {number} number */
  focusKept(number) {
    const row = this.main.querySelector(`.t-row-kept[data-kept="${number}"]`);
    if (row instanceof HTMLElement) row.focus({ preventScroll: false });
  }

  /** The ⋯ menu of a thread in the collection shown: the top, the bottom, a place, or out. @param {number} number */
  openKeptMenu(number) {
    const shown = this.collection;
    const thread = this.keptThread(number);
    if (!shown || !thread) return;
    const count = shown.count;
    const nth = shown.threads.findIndex((one) => one.number === number) + 1;
    const closed = this.keptInOrder() && nth === 0;
    const inOrder = this.keptInOrder() && !closed;
    const place = el('input', { class: 't-field', id: 'kept-place', type: 'number', min: '1', max: String(count), value: String(nth), 'aria-label': 'Place' });
    this.keptMenu = number;
    this.openOverlay('kept-menu', `#${number} in ${shown.collection.name}`, 'narrow', [
      this.sheetHead(`#${number} in ${shown.collection.name}`),
      el('div', { class: 't-sheet-body' }, [
        el('div', { class: 't-pick-list' }, [
          ...(inOrder
            ? [
                el('button', { type: 'button', class: 't-pick', 'data-act': 'kept-top', ...(nth === 1 ? { disabled: '' } : {}) }, ['Move to the top', kbd('⌥⇧↑')]),
                el('button', { type: 'button', class: 't-pick', 'data-act': 'kept-bottom', ...(nth === count ? { disabled: '' } : {}) }, ['Move to the bottom', kbd('⌥⇧↓')]),
                el('form', { class: 't-place-form', 'data-submit': 'kept-place' }, [el('span', {}, ['Move to place']), place, el('span', {}, [`of ${count}`]), el('button', { type: 'submit', class: 't-btn' }, ['Move'])]),
              ]
            : closed
              ? []
              : [el('p', { class: 't-note' }, ['Clear the search to move it.'])]),
          el('button', { type: 'button', class: 't-pick', 'data-act': 'kept-out' }, [`Take it out of ${shown.collection.name}`]),
        ]),
      ]),
    ]);
    const first = this.dialog.querySelector('.t-pick:not([disabled])');
    if (first instanceof HTMLElement) first.focus();
  }

  /** Takes the thread the ⋯ menu is for out of the collection shown, with Undo. */
  async takeOutKept() {
    const number = this.keptMenu;
    const shown = this.collection;
    this.closeOverlay();
    if (number === null || !shown) return;
    try {
      await this.toggleKept(number, shown.collection.number, shown.collection.name, false);
    } catch (error) {
      this.fail(error, "The thread wasn't taken out.");
    }
  }

  /** The editor for a new collection or this one's name and description. @param {{ number: number | null, name: string, description: string, keepThread?: number }} draft */
  openCollectionEditor(draft) {
    this.collectionDraft = { ...draft, problem: '', busy: false };
    this.renderCollectionEditor();
    focusIn(this.dialog, '#coll-name');
  }

  renderCollectionEditor() {
    const draft = this.collectionDraft;
    if (draft === null) return;
    const title = draft.number === null ? 'New collection' : 'Edit the collection';
    this.openOverlay('collection-edit', title, 'wide', [
      this.sheetHead(title),
      el('form', { 'data-submit': 'collection' }, [
        el('div', { class: 't-sheet-body' }, [
          el('label', { class: 't-fld' }, [
            el('span', { class: 't-lbl' }, ['Name ', el('small', {}, ['one line; no two alike'])]),
            el('input', { class: 't-field', id: 'coll-name', value: draft.name, maxlength: String(MAX_NAME), autocomplete: 'off', required: '' }),
          ]),
          el('label', { class: 't-fld' }, [
            el('span', { class: 't-lbl' }, ['What it is for ', el('small', {}, ['optional'])]),
            el('input', { class: 't-field', id: 'coll-description', value: draft.description, maxlength: String(MAX_DESCRIPTION), autocomplete: 'off' }),
          ]),
          ...(draft.problem ? [el('p', { class: 't-err', role: 'alert' }, [draft.problem])] : []),
        ]),
        el('div', { class: 't-sheet-foot' }, [
          el('span', { class: 't-grow' }),
          el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'close' }, ['Cancel ', kbd('Esc')]),
          el('button', { type: 'submit', class: 't-btn t-btn-primary', ...(draft.busy ? { disabled: '' } : {}) }, [draft.number === null ? 'Make it ' : 'Save ', kbd('⌘↵')]),
        ]),
      ]),
    ]);
  }

  /** Saves the editor: a new collection, which it then opens, or this one's name and description. */
  async saveCollectionDraft() {
    const draft = this.collectionDraft;
    if (draft === null || draft.busy) return;
    /** @param {string} id */
    const value = (id) => {
      const field = this.dialog.querySelector(`#${id}`);
      return field instanceof HTMLInputElement ? field.value.trim() : '';
    };
    draft.name = value('coll-name');
    draft.description = value('coll-description');
    if (draft.name === '') {
      draft.problem = nameProblem('collection');
      this.renderCollectionEditor();
      return;
    }
    draft.busy = true;
    try {
      if (draft.number === null) {
        const made = await makeCollection(draft.name, draft.description === '' ? undefined : draft.description);
        this.closeOverlay();
        this.room.words = '';
        void this.loadCollections();
        void this.go({ view: 'collection', number: made.number });
        this.say(`${made.name} made.`, null);
        return;
      }
      const before = this.collection?.collection;
      if (before && before.name !== draft.name) await changeCollection(draft.number, { name: draft.name });
      if (before && (before.description ?? '') !== draft.description) await changeCollection(draft.number, { description: draft.description });
      this.closeOverlay();
      void this.afterKept(draft.number);
    } catch (error) {
      draft.busy = false;
      if (error instanceof Failed && (error.message === 'name-taken' || error.message === 'collection')) {
        draft.problem = nameProblem(error.message);
        this.renderCollectionEditor();
      } else this.fail(error, "The collection wasn't saved.");
    }
  }

  /** Pins a collection to the menu or unpins it. @param {number} number */
  async togglePin(number) {
    const known = [...this.room.pinned, ...this.room.rows, ...this.pins, ...(this.collection ? [this.collection.collection] : [])].find((one) => one.number === number);
    if (!known) return;
    try {
      await changeCollection(number, { pinned: !known.pinned });
    } catch (error) {
      this.fail(error, "The menu wasn't changed.");
      return;
    }
    this.say(known.pinned ? `${known.name} unpinned. It's still in Collections.` : `${known.name} pinned to the menu.`, null);
    void this.afterKept(number);
  }

  /** Saves the rule being typed: a title prefix, or none when empty. */
  async saveRule() {
    const box = this.main.querySelector('#rule-text');
    const shown = this.collection;
    if (!(box instanceof HTMLInputElement) || !shown) return;
    const rule = box.value.trim();
    await this.setRule(shown.collection, rule === '' ? null : rule);
  }

  /**
   * Sets a collection's rule, with Undo back to the one before.
   * @param {Collection} collection
   * @param {string | null} rule
   */
  async setRule(collection, rule) {
    const before = collection.rule;
    try {
      await changeCollection(collection.number, { rule });
    } catch (error) {
      this.fail(error, "The rule wasn't saved.");
      return;
    }
    this.ruleDraft = null;
    void this.afterKept(collection.number);
    this.say(rule === null ? 'The rule is off. Threads join when you add them.' : `New threads titled “${rule} …” will join.`, async () => {
      try {
        await changeCollection(collection.number, { rule: before });
      } catch (error) {
        this.fail(error, "The rule wasn't put back.");
      }
      void this.afterKept(collection.number);
    });
  }

  /** The people a collection is shared with, for its side panel, read again after a change. @param {number} number */
  async loadCollectionPeople(number) {
    try {
      const read = await collectionPeople(number);
      if (this.route.view !== 'collection' || this.route.number !== number) return;
      this.collectionShared = read.people;
      if (this.collectionSharing?.number === number) {
        this.collectionSharing.people = read.people;
        this.collectionSharing.count = read.invitedCount;
      }
    } catch (error) {
      if (!(error instanceof Missing)) this.fail(error, "Who it is shared with didn't load.");
      return;
    }
    this.drawKept();
  }

  /** The collections shared with an invited person, for their door and rail. */
  async loadSharedCollections() {
    try {
      this.sharedCollections = (await listCollections('', null)).collections;
    } catch (error) {
      this.fail(error, "The collections didn't load.");
      return;
    }
    if (this.overlay === null) {
      this.keepScroll = true;
      this.render();
    }
  }

  /** The collection's Share: who it is shared with, an invitation, and what they read. */
  async openCollectionShare() {
    const shown = this.collection;
    if (this.member || !shown) return;
    const number = shown.collection.number;
    this.collectionSharing = { number, people: this.collectionShared ?? [], count: 0, email: '', name: '', problem: '', invited: null, busy: false };
    this.renderCollectionShare();
    focusIn(this.dialog, '#cshare-email');
    try {
      const read = await collectionPeople(number);
      if (this.collectionSharing?.number !== number) return;
      this.collectionSharing.people = read.people;
      this.collectionSharing.count = read.invitedCount;
      this.redrawCollectionShare();
    } catch (error) {
      this.fail(error, "Who it is shared with didn't load.");
    }
  }

  /** Whether a collection is the Events room's, which sharing it opens. @param {{ name: string }} collection */
  isEvents(collection) {
    return collection.name.trim().toLowerCase() === EV.EVENTS_COLLECTION;
  }

  /** Share from the Events room: its collection's sheet, read first, since the room itself holds no collection. */
  async openEventsShare() {
    const number = this.eventsCollection;
    if (this.member || number === null) return;
    try {
      const read = await showCollection(number, { status: 'open' });
      if (this.route.view !== 'events') return;
      this.collection = read;
    } catch (error) {
      this.fail(error, "Who it is shared with didn't load.");
      return;
    }
    this.collectionShared = null;
    await this.openCollectionShare();
  }

  /** Redraws the sheet keeping the box being typed in and its cursor. */
  redrawCollectionShare() {
    const typing = document.activeElement;
    const id = typing instanceof HTMLInputElement && this.dialog.contains(typing) ? typing.id : '';
    const at = typing instanceof HTMLInputElement ? typing.selectionStart : null;
    this.renderCollectionShare();
    if (id !== '') {
      const again = this.dialog.querySelector(`#${id}`);
      if (again instanceof HTMLInputElement) {
        again.focus();
        if (at !== null && again.type !== 'email') again.setSelectionRange(at, at);
      }
    }
  }

  renderCollectionShare() {
    const sharing = this.collectionSharing;
    const shown = this.collection;
    if (sharing === null || !shown || shown.collection.number !== sharing.number) return;
    const collection = shown.collection;
    const lines = collectionSeesLines(collection.threads, this.isEvents(collection));
    const form = el('form', { class: 't-invite', 'data-submit': 'cshare', novalidate: '' }, [
      el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Email']), el('input', { class: 't-field', id: 'cshare-email', type: 'email', autocomplete: 'off', placeholder: 'meera@example.com', value: sharing.email })]),
      el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Name']), el('input', { class: 't-field', id: 'cshare-name', autocomplete: 'off', placeholder: 'Meera', value: sharing.name })]),
      el('button', { type: 'submit', class: 't-btn t-btn-primary', ...(sharing.busy ? { disabled: '' } : {}) }, ['Invite ', kbd('↵')]),
    ]);
    const rows = [
      el('div', { class: 't-prow' }, [avatar('owner', '', this.ownerPhoto), el('span', { class: 't-prow-name' }, [el('b', {}, ['You']), el('small', {}, ['owner'])]), el('span', { class: 't-prow-role' }, ['Everything'])]),
      ...sharing.people.map((person) =>
        el('div', { class: 't-prow' }, [
          avatar('member', person.name ?? '', person.photo ?? null),
          el('span', { class: 't-prow-name' }, [el('b', {}, [person.name ?? 'Someone']), el('small', {}, [person.email ?? ''])]),
          el('button', { type: 'button', class: 't-text-btn', 'data-act': 'cshare-remove', 'data-person': person.id ?? '', ...(sharing.busy ? { disabled: '' } : {}) }, ['Remove']),
        ]),
      ),
    ];
    const invited = sharing.invited;
    const draft = invited === null ? null : collectionInvitation({ name: collection.name, path: this.isEvents(collection) ? EV.EVENTS_PATH : collectionPath(collection), events: this.isEvents(collection) }, invited, location.origin);
    this.openOverlay('collection-share', `Share ${collection.name}`, 'form', [
      this.sheetHead(`Share ${collection.name}`),
      el('div', { class: 't-sheet-body' }, [
        form,
        ...(sharing.problem ? [el('p', { class: 't-err', role: 'alert' }, [sharing.problem])] : []),
        el('div', { class: 't-plist' }, rows),
        el('div', { class: 't-sees' }, [el('span', {}, [el('b', {}, ['They see']), ' ', lines.sees]), el('span', {}, [el('b', {}, ['Never']), ' ', lines.never])]),
        el('div', { class: 't-seats' }, [el('meter', { class: 't-seat-bar', min: '0', max: '50', value: String(sharing.count), 'aria-label': 'People with access' }), el('span', {}, [collectionSeatsLine(sharing.count)])]),
        this.collectionPublicSwitch(collection),
        ...(draft === null || invited === null
          ? []
          : [
              el('div', { class: 't-reply' }, [
                el('div', { class: 't-reply-head' }, [el('h2', {}, [`Send ${invited.name} the link`]), el('span', {}, [`to ${invited.email}`])]),
                el('div', { class: 't-reply-body' }, [el('span', { class: 't-note' }, ['Nothing is sent from the site. Gmail opens a draft as you; read it, change it if you like, and press Send there.'])]),
                el('div', { class: 't-reply-actions' }, [el('a', { class: 't-btn t-btn-primary', href: gmailLink(draft, this.me), target: '_blank', rel: 'noopener' }, [icon('mail'), 'Open the draft in Gmail'])]),
              ]),
            ]),
      ]),
    ]);
  }

  /**
   * The collection's Public switch: anyone with its link reads the threads of his own words in it, read only; its link
   * with Copy link once the Worker has given its key.
   * @param {Collection} collection
   */
  collectionPublicSwitch(collection) {
    const on = collection.publicAt !== null && collection.publicAt !== undefined;
    const said = collectionPublicLines(location.origin, collection, on);
    return el('div', { class: 't-switch-row' }, [
      el('b', { id: 'cpublic-label' }, [icon('globe'), ' ', said.label]),
      el('button', { type: 'button', class: 't-switch', role: 'switch', 'aria-checked': String(on), 'aria-labelledby': 'cpublic-label', 'aria-describedby': 'cpublic-note', 'data-act': 'collection-public' }),
      el('small', { id: 'cpublic-note' }, [said.note]),
      ...(said.link === null
        ? []
        : [
            el('div', { class: 't-full-link' }, [
              el('span', {}, [el('b', {}, ['Link']), ' ', el('span', { class: 't-linkline' }, [shownAddress(location.origin, said.link.slice(location.origin.length))])]),
              el('button', { type: 'button', class: 't-btn', 'data-act': 'collection-copy-link' }, ['Copy link']),
            ]),
          ]),
    ]);
  }

  /** Turns the collection shown public, or back; the sheet and the page show where it stands once the Worker answers. */
  async toggleCollectionPublic() {
    const shown = this.collection;
    if (!shown || this.member) return;
    const on = shown.collection.publicAt !== null && shown.collection.publicAt !== undefined;
    try {
      const changed = await changeCollection(shown.collection.number, { public: !on });
      if (changed && this.collection?.collection.number === changed.number) this.collection = { ...this.collection, collection: changed };
    } catch (error) {
      this.fail(error, "The collection wasn't changed.");
      return;
    }
    this.say(on ? `${shown.collection.name} is no longer public. Its link opens nothing now.` : `${shown.collection.name} is public at its link.`, null);
    this.renderCollectionShare();
    this.drawKept();
  }

  /** Reads the sheet's fields into its state. */
  readCollectionShare() {
    const sharing = this.collectionSharing;
    if (sharing === null) return;
    const email = this.dialog.querySelector('#cshare-email');
    const name = this.dialog.querySelector('#cshare-name');
    if (email instanceof HTMLInputElement) sharing.email = email.value;
    if (name instanceof HTMLInputElement) sharing.name = name.value;
    sharing.problem = '';
  }

  /** Invites the person typed to the collection, then offers the draft. */
  async sendCollectionInvite() {
    this.readCollectionShare();
    const sharing = this.collectionSharing;
    if (sharing === null || sharing.busy) return;
    const email = addressOf(sharing.email);
    const name = sharing.name.trim();
    const problem = invitationProblem(sharing.email, sharing.name, this.me, sharing.people);
    if (problem !== null) {
      sharing.problem = problem.replace('this thread', 'this collection').replace("You're in every thread.", 'Everything here is yours.');
      this.redrawCollectionShare();
      return;
    }
    sharing.busy = true;
    this.redrawCollectionShare();
    try {
      const read = await shareCollection(sharing.number, { add: { email, name } });
      sharing.people = read.people;
      sharing.count = read.invitedCount;
      sharing.invited = { name, email };
      sharing.email = '';
      sharing.name = '';
      this.collectionShared = read.people;
    } catch (error) {
      this.fail(error, "The invitation wasn't kept.");
    }
    sharing.busy = false;
    this.renderCollectionShare();
    this.drawKept();
    if (this.route.view === 'events') void this.loadEvents();
  }

  /** Takes a person's invitation to the collection back: every thread it opened to them closes at once. @param {string} id */
  async removeCollectionPerson(id) {
    const sharing = this.collectionSharing;
    if (sharing === null || sharing.busy) return;
    sharing.busy = true;
    try {
      const read = await shareCollection(sharing.number, { remove: id });
      sharing.people = read.people;
      sharing.count = read.invitedCount;
      this.collectionShared = read.people;
    } catch (error) {
      this.fail(error, "The invitation wasn't taken back.");
    }
    sharing.busy = false;
    this.renderCollectionShare();
    this.drawKept();
    if (this.route.view === 'events') void this.loadEvents();
  }

  /** Asks to delete the collection shown, saying what goes and what stays. */
  openDeleteCollection() {
    const shown = this.collection;
    if (!shown) return;
    this.openOverlay('collection-delete', 'Delete the collection', 'narrow', [
      this.sheetHead('Delete the collection'),
      el('div', { class: 't-sheet-body' }, [el('p', {}, [deleteLine(shown.collection.name, shown.collection.threads)])]),
      el('div', { class: 't-sheet-foot' }, [
        el('span', { class: 't-grow' }),
        el('button', { type: 'button', class: 't-btn t-btn-quiet', 'data-act': 'close' }, ['Cancel ', kbd('Esc')]),
        el('button', { type: 'button', class: 't-btn t-btn-primary', 'data-act': 'collection-delete-confirm' }, ['Delete it']),
      ]),
    ]);
    focusIn(this.dialog, '.t-sheet-foot [data-act="close"]');
  }

  /** Deletes the collection shown, for good, and goes back to the room. */
  async deleteCollection() {
    const shown = this.collection;
    this.closeOverlay();
    if (!shown) return;
    try {
      await changeCollection(shown.collection.number, { delete: true });
    } catch (error) {
      this.fail(error, "The collection wasn't deleted.");
      return;
    }
    this.collection = null;
    if (this.walking?.number === shown.collection.number) this.walking = null;
    void this.loadCollections();
    void this.go({ view: 'collections' });
    this.say(`${shown.collection.name} deleted. Its threads are as they were.`, null);
  }

  /**
   * A drag in a collection's rows: the row picked up, the row it is over, and where it is dropped.
   * @param {DragEvent} event
   */
  onDrag(event) {
    const target = event.target instanceof Element ? event.target.closest('.t-row-kept') : null;
    if (!(target instanceof HTMLElement) || target.draggable !== true || this.route.view !== 'collection' || !this.keptInOrder()) return;
    const number = Number(target.dataset.kept);
    if (event.type === 'dragstart') {
      this.dragging = number;
      target.dataset.dragging = '';
      event.dataTransfer?.setData('text/plain', `#${number}`);
      if (event.dataTransfer) event.dataTransfer.effectAllowed = 'move';
    } else if (event.type === 'dragover' && this.dragging !== null) {
      event.preventDefault();
      for (const row of this.main.querySelectorAll('.t-row-kept[data-over]')) if (row !== target) delete (/** @type {HTMLElement} */ (row)).dataset.over;
      target.dataset.over = '';
    } else if (event.type === 'drop' && this.dragging !== null) {
      event.preventDefault();
      const moving = this.dragging;
      this.dragging = null;
      const to = Number(target.dataset.place);
      if (moving !== number && to >= 1) void this.moveKeptTo(moving, to);
    } else if (event.type === 'dragend') {
      this.dragging = null;
      for (const row of this.main.querySelectorAll('.t-row-kept[data-over], .t-row-kept[data-dragging]')) {
        if (row instanceof HTMLElement) {
          delete row.dataset.over;
          delete row.dataset.dragging;
        }
      }
    }
  }

  /* ---------- The toast: six seconds, Undo or Z, paused while the pointer is on it ---------- */

  /**
   * @param {string} text
   * @param {(() => Promise<void>) | null} undo
   */
  say(text, undo) {
    this.undo = undo;
    this.toastText.textContent = text;
    this.undoButton.hidden = undo === null;
    const bar = this.toastBar.cloneNode(false);
    if (bar instanceof HTMLElement) {
      this.toastBar.replaceWith(bar);
      this.toastBar = bar;
    }
    this.toast.hidden = false;
    clearTimeout(this.toastTimer);
    this.toastLeft = TOAST_MS;
    this.toastStart = Date.now();
    this.toastTimer = setTimeout(() => this.endToast(), this.toastLeft);
  }

  pauseToast() {
    clearTimeout(this.toastTimer);
    this.toastLeft -= Date.now() - this.toastStart;
  }

  resumeToast() {
    if (this.toast.hidden) return;
    this.toastStart = Date.now();
    this.toastTimer = setTimeout(() => this.endToast(), Math.max(this.toastLeft, 800));
  }

  endToast() {
    this.toast.hidden = true;
    this.undo = null;
  }

  async runUndo() {
    const undo = this.undo;
    if (undo === null) return;
    this.endToast();
    await undo();
  }

  /* ---------- Writes: shown at once, saved behind, put back when refused ---------- */

  /**
   * Makes one move: shown at once, saved behind it, put back if the server refuses, undoable from the toast.
   * @param {Thread} thread
   * @param {Action} action
   */
  async makeMove(thread, action) {
    const list = this.walk();
    const at = list.indexOf(thread.number);
    const predicted = { ...predict(thread, action), waiting: false };
    this.put(thread.number, predicted);
    if (this.shown?.thread.number === thread.number) this.shown = { ...this.shown, thread: predicted };
    this.closeOverlay();
    this.reply = null;
    if (this.route.view !== 'thread') {
      const after = this.walk();
      // A move that changes where it stands is done with this thread, so the next row below is selected even when the
      // thread stays listed (Pending lists every open status): sorting down a list is A, T, D, and Z comes back to it.
      // A reply or a change of space keeps it selected while it is listed.
      const below = predicted.status !== thread.status && at >= 0 ? list.slice(at + 1).find((number) => after.includes(number)) : undefined;
      this.sel = below ?? (after.includes(thread.number) ? thread.number : (after[Math.min(Math.max(at, 0), after.length - 1)] ?? null));
    }
    this.keepScroll = true;
    this.render();
    /** @type {Thread} */
    let saved;
    try {
      saved = await move(thread.number, action);
    } catch (error) {
      this.put(thread.number, thread);
      if (this.shown?.thread.number === thread.number) this.shown = { ...this.shown, thread };
      this.keepScroll = true;
      this.render();
      this.fail(error, `That didn't save, so #${thread.number} is back where it was.`);
      return;
    }
    this.remember(saved, { acted: true });
    this.clearProblem();
    await this.refreshShown(saved.number);
    const back = inverse(thread, action);
    this.say(saidOf(thread, action), back === null ? null : () => this.revert(saved, back));
  }

  /**
   * Sends the move that undoes the last one.
   * @param {Thread} moved
   * @param {Action} back
   */
  async revert(moved, back) {
    try {
      const restored = await move(moved.number, back);
      this.remember(restored, { acted: true });
      if (this.route.view !== 'thread') this.sel = restored.number;
      await this.refreshShown(restored.number);
      this.say('Undone', null);
    } catch (error) {
      this.fail(error, "The undo didn't save.");
    }
  }

  /** Reloads the open thread when it is `number`, so its history shows what just happened. @param {number} number */
  async refreshShown(number) {
    if (this.route.view === 'thread' && this.route.number === number) {
      try {
        await this.loadThread(number);
      } catch (error) {
        this.fail(error, "The thread didn't reload.");
      }
    }
    this.keepScroll = true;
    this.render();
  }

  /** @param {Thread} thread */
  async sendComment(thread) {
    const text = (this.drafts.get(thread.number) ?? '').trim();
    if (text === '') return;
    const audience = this.audienceOf(thread);
    const onlyMe = audience === 'owner';
    try {
      await comment(thread.number, text, audience);
    } catch (error) {
      this.fail(error, "The comment didn't save. It is still in the box.");
      return;
    }
    this.drafts.delete(thread.number);
    this.commentPreview = false;
    this.audience = null;
    this.clearProblem();
    this.touchThread(thread.number);
    await this.refreshShown(thread.number);
    this.main.scrollTo({ top: this.main.scrollHeight });
    this.say(onlyMe ? `Noted on #${thread.number}, for you alone` : audience === 'public' ? `Commented on #${thread.number}, for anyone` : `Commented on #${thread.number}`, null);
  }

  /* ---------- Share: the owner invites people to a thread, and takes invitations back ---------- */

  /** Opens the Share sheet for a thread, then fills it with its people. @param {Thread} thread */
  async openShare(thread) {
    if (this.member) return;
    this.sharing = { number: thread.number, people: [], count: 0, email: '', name: '', problem: '', invited: null, busy: true };
    this.renderShare();
    try {
      const answer = await people(thread.number);
      if (this.sharing?.number !== thread.number) return;
      this.sharing = { ...this.sharing, people: answer.people, count: answer.invitedCount, busy: false };
    } catch (error) {
      this.closeOverlay();
      this.fail(error, "The people on this thread didn't load.");
      return;
    }
    this.renderShare();
    focusIn(this.dialog, '#share-email');
  }

  renderShare() {
    const sharing = this.sharing;
    const thread = sharing === null ? undefined : this.threads.get(sharing.number);
    if (sharing === null || thread === undefined) return;
    const shown = this.shown?.thread.number === sharing.number ? this.shown : null;
    const comments = shown?.comments ?? [];
    // Invited people read the comments for the thread or for anyone that are shown, never a note waiting or dropped.
    const lines = seesLines(comments.filter((said) => said.audience !== 'owner' && said.state === 'shown').length, comments.filter((said) => said.audience === 'owner').length);
    const form = el('form', { class: 't-invite', 'data-submit': 'invite', novalidate: '' }, [
      el('label', { class: 't-fld' }, [
        el('span', { class: 't-lbl' }, ['Email']),
        el('input', { class: 't-field', id: 'share-email', type: 'email', autocomplete: 'off', placeholder: 'meera@example.com', value: sharing.email }),
      ]),
      el('label', { class: 't-fld' }, [
        el('span', { class: 't-lbl' }, ['Name']),
        el('input', { class: 't-field', id: 'share-name', autocomplete: 'off', placeholder: 'Meera', value: sharing.name }),
      ]),
      el('button', { type: 'submit', class: 't-btn t-btn-primary', ...(sharing.busy ? { disabled: '' } : {}) }, ['Invite ', kbd('↵')]),
    ]);
    const rows = [
      el('div', { class: 't-prow' }, [avatar('owner', '', this.ownerPhoto), el('span', { class: 't-prow-name' }, [el('b', {}, ['You']), el('small', {}, ['owner'])]), el('span', { class: 't-prow-role' }, ['Everything'])]),
      ...sharing.people.map((person) =>
        el('div', { class: 't-prow' }, [
          avatar('member', person.name ?? '', person.photo ?? null),
          el('span', { class: 't-prow-name' }, [el('b', {}, [person.name ?? 'Someone']), el('small', {}, [person.email ?? ''])]),
          // Someone a shared collection reaches is changed in that collection's Share, not here.
          person.through
            ? el('a', { class: 't-prow-role', href: collectionPath(person.through), 'data-collection': String(person.through.number) }, [`through ${person.through.name}`])
            : el('button', { type: 'button', class: 't-text-btn', 'data-act': 'share-remove', 'data-person': person.id ?? '', ...(sharing.busy ? { disabled: '' } : {}) }, ['Remove']),
        ]),
      ),
    ];
    const invited = sharing.invited;
    const draft = invited === null ? null : invitation({ number: thread.number, title: titleOf(thread), path: threadPath(thread) }, invited, location.origin);
    this.openOverlay('share', `Share #${thread.number}`, 'form', [
      this.sheetHead(`Share #${thread.number} ${titleOf(thread)}`),
      el('div', { class: 't-sheet-body' }, [
        form,
        ...(sharing.problem ? [el('p', { class: 't-err', role: 'alert' }, [sharing.problem])] : []),
        el('div', { class: 't-plist' }, rows),
        this.publicSwitch(thread),
        this.feedSwitch(thread),
        el('div', { class: 't-sees' }, [el('span', {}, [el('b', {}, ['They see']), ' ', lines.sees]), el('span', {}, [el('b', {}, ['Never']), ' ', lines.never])]),
        el('div', { class: 't-seats' }, [el('meter', { class: 't-seat-bar', min: '0', max: '50', value: String(sharing.count), 'aria-label': 'People with access' }), el('span', {}, [seatsLine(sharing.count)])]),
        ...(draft === null || invited === null
          ? []
          : [
              el('div', { class: 't-reply' }, [
                el('div', { class: 't-reply-head' }, [el('h2', {}, [`Send ${invited.name} the link`]), el('span', {}, [`to ${invited.email}`])]),
                el('div', { class: 't-reply-body' }, [el('span', { class: 't-note' }, ['Nothing is sent from the site. Gmail opens a draft as you; read it, change it if you like, and press Send there.'])]),
                el('div', { class: 't-reply-actions' }, [el('a', { class: 't-btn t-btn-primary', href: gmailLink(draft, this.me), target: '_blank', rel: 'noopener' }, [icon('mail'), 'Open the draft in Gmail'])]),
              ]),
            ]),
      ]),
    ]);
  }

  /**
   * Share's one switch: the thread is public, or not. Off and disabled, with the reason, for words that aren't his.
   * @param {Thread} thread
   */
  publicSwitch(thread) {
    const on = thread.publicAt !== null;
    const said = publicLines(location.origin, thread, on);
    return el('div', { class: 't-switch-row', ...(said.allowed ? {} : { 'aria-disabled': 'true' }) }, [
      el('b', { id: 'public-label' }, [icon('globe'), ' ', said.label]),
      el('button', {
        type: 'button',
        class: 't-switch',
        role: 'switch',
        'aria-checked': String(on),
        'aria-labelledby': 'public-label',
        'aria-describedby': 'public-note',
        'data-act': 'public',
        ...(said.allowed ? {} : { disabled: '' }),
      }),
      el('small', { id: 'public-note' }, [said.note]),
      // The link sits under the switch once the Worker gave it; a first publish shows it when its answer arrives.
      ...(said.link === null
        ? []
        : [
            el('div', { class: 't-full-link' }, [
              el('span', {}, [el('b', {}, ['Link']), ' ', el('span', { class: 't-linkline' }, [said.link])]),
              el('button', { type: 'button', class: 't-btn', 'data-act': 'copy-link' }, ['Copy link']),
            ]),
          ]),
    ]);
  }

  /**
   * Share's second switch, under Public: the thread is on his home page, or not. Off and disabled until it is public.
   * @param {Thread} thread
   */
  feedSwitch(thread) {
    const on = Boolean(thread.feedAt);
    const said = feedLines(thread.publicAt !== null, on);
    return el('div', { class: 't-switch-row', ...(said.allowed ? {} : { 'aria-disabled': 'true' }) }, [
      el('b', { id: 'feed-label' }, [icon('globe'), ' ', said.label]),
      el('button', {
        type: 'button',
        class: 't-switch',
        role: 'switch',
        'aria-checked': String(on),
        'aria-labelledby': 'feed-label',
        'aria-describedby': 'feed-note',
        'data-act': 'feed',
        ...(said.allowed ? {} : { disabled: '' }),
      }),
      el('small', { id: 'feed-note' }, [said.note]),
    ]);
  }

  /**
   * Makes a thread public or not, from Share's first switch, or puts it on his home page or takes it off, from the
   * second: shown at once and saved behind it, put back if refused, with Undo. The sheet stays open.
   * @param {Thread} thread
   * @param {'public' | 'feed'} which
   */
  async toggleLevel(thread, which) {
    /** @type {Action} */
    const action = which === 'public' ? { action: thread.publicAt === null ? 'publish' : 'unpublish' } : { action: thread.feedAt ? 'unpost' : 'post' };
    const predicted = predict(thread, action);
    this.put(thread.number, { ...predicted, shared: thread.shared ?? 0 });
    if (this.shown?.thread.number === thread.number) this.shown = { ...this.shown, thread: predicted };
    this.keepScroll = true;
    this.render();
    this.renderShare();
    /** @type {Thread} */
    let saved;
    try {
      saved = await move(thread.number, action);
    } catch (error) {
      this.put(thread.number, thread);
      if (this.shown?.thread.number === thread.number) this.shown = { ...this.shown, thread };
      this.keepScroll = true;
      this.render();
      this.renderShare();
      this.fail(error, `That didn't save, so #${thread.number} is as it was.`);
      return;
    }
    this.remember(saved, { acted: true });
    this.clearProblem();
    // A thread just made public gets its card drawn now, so its link's preview shows it within seconds.
    if (saved.publicAt !== null) void this.refreshCards();
    await this.refreshShown(saved.number);
    this.renderShare();
    const back = inverse(thread, action);
    this.say(saidOf(thread, action), back === null ? null : async () => {
      await this.revert(saved, back);
      this.renderShare();
    });
  }

  /**
   * His ruling on a visitor's note or answer: dropped, or shown again, each undone by the other from the toast.
   * @param {Thread} thread
   * @param {string} note
   * @param {Judgement} action
   */
  async judgeNote(thread, note, action) {
    const what = this.visitorWordsOf(note) === 'an answer' ? 'answer' : 'note';
    try {
      await judge(thread.number, note, action);
    } catch (error) {
      this.fail(error, `That didn't save, so the ${what} is as it was.`);
      return;
    }
    this.clearProblem();
    this.notesOpened.delete(note);
    await this.refreshShown(thread.number);
    this.keepScroll = true;
    this.render();
    const said = action === 'show' ? `The ${what} is on the thread again, for anyone.` : `${what === 'answer' ? 'Answer' : 'Note'} dropped. Nobody else sees it.`;
    this.say(said, () => this.judgeNote(thread, note, action === 'show' ? 'drop' : 'show'));
  }

  /**
   * Opens an ask (a draft, or one closed) or closes one, with Undo; the thread, Asks and its row follow.
   * @param {number} number
   * @param {'open' | 'close'} action
   */
  async changeAsk(number, action) {
    /** @type {Thread} */
    let thread;
    try {
      thread = await askAction(number, action);
    } catch (error) {
      this.fail(error, action === 'open' ? "The ask didn't open." : "The ask didn't close.");
      return;
    }
    this.clearProblem();
    this.remember(thread);
    const title = titleOf(thread);
    this.say(action === 'open' ? `${title} is open to anyone with the link` : `Closed ${title}. Nobody can answer it now.`, () => this.changeAsk(number, action === 'open' ? 'close' : 'open'));
    if (this.route.view === 'thread' && this.route.number === number) await this.refreshShown(number);
    await this.loadAsks();
    this.keepScroll = true;
    this.render();
  }

  /**
   * Marks an ask's new answers read: each response thread that waited on him stops waiting, so Today lets them go.
   * Events are never taken back, so there is no Undo.
   * @param {number} number
   */
  async markRead(number) {
    /** @type {number} */
    let marked;
    try {
      marked = await markAskRead(number);
    } catch (error) {
      this.fail(error, "The answers weren't marked read.");
      return;
    }
    this.clearProblem();
    for (const thread of this.threads.values()) if (answeredAsk(thread)?.number === number && thread.waiting) this.put(thread.number, { ...thread, waiting: false });
    this.say(markedWords(marked), null);
    await this.refreshShown(number);
  }

  /* ---------- The public view: a public thread, for anyone who isn't in it ---------- */

  /** Draws the public view of `publicShown`, its note form last. */
  renderPublic() {
    const shown = this.publicShown;
    if (shown === null) return;
    const thread = shown.thread;
    this.app.hidden = true;
    this.lost.hidden = true;
    this.pub.hidden = false;
    this.pubSignIn.hidden = !signedInBefore() || this.loaded;
    this.pubSignIn.href = signInAddress(location.pathname);
    const title = thread.title ?? `#${thread.number}`;
    document.title = `#${thread.number} ${title} · whysosuresh.com`;
    /** @type {HTMLElement[]} */
    let main = [];
    if (thread.main === 'page' && shown.page) main = [this.publicPage(thread.number, shown.page)];
    else if (thread.main === 'link' && thread.link) main = [linkCard(thread.link)];
    else if (thread.body !== null) main = [prose(thread.body)];
    // Answers sit under their questions in the page; the feed is the notes and the comments written for anyone.
    const comments = shown.comments.filter((said) => !said.question).map((said) => {
      const who = said.author === 'owner' ? 'owner' : said.author === 'member' ? 'member' : 'visitor';
      const name = who === 'owner' ? 'Suresh' : said.name?.trim() || 'Someone';
      return el('div', { class: 't-cm' }, [
        avatar(who, name, who === 'owner' ? (shown.ownerPhoto ?? null) : who === 'member' ? (said.photo ?? null) : null),
        el('div', { class: 't-cm-box' }, [
          el('div', { class: 't-cm-head' }, [el('b', {}, [name]), el('time', { datetime: said.createdAt }, [day(said.createdAt)])]),
          el('div', { class: 't-cm-body' }, [who === 'visitor' ? plain(said.body) : prose(said.body)]),
        ]),
      ]);
    });
    const view = [
      el('div', { class: 't-crumbs' }, [el('span', {}, [spaceLabel(thread.space)]), el('span', {}, ['/']), el('span', {}, [`#${thread.number}`]), publicChip()]),
      el('h1', { class: 't-title' }, [el('span', { class: 't-tn' }, [`#${thread.number}`]), ' ', title]),
      el('div', { class: 't-byline' }, [el('span', {}, [el('b', {}, ['Suresh']), `, ${day(thread.createdAt)}`])]),
      ...(thread.summary ? [el('section', { class: 't-summary', 'aria-label': 'Summary' }, [el('div', { class: 't-summary-head' }, [el('span', {}, ['Summary'])]), summaryBody(thread.summary)])] : []),
      ...(this.answering() && !this.pageFull ? [this.answeringNode(false)] : []),
      ...main,
      ...(comments.length > 0 ? [el('div', { class: 't-feed' }, comments)] : []),
      ...(shown.truncated ? [el('p', { class: 't-note' }, ['Only the first 500 comments are shown.'])] : []),
      el('div', { 'data-note-area': '' }, [this.noteForm()]),
    ];
    this.placePublic(view);
  }

  /**
   * Puts a view drawn for someone with no sign-in (a public thread, or an ask) into the public view. The page's frame
   * already loaded stays where it is, and only its bar and what is around it are redrawn: moving a frame in the
   * document reloads its page, which would lose what the visitor typed and say `ready` again.
   * @param {HTMLElement[]} view
   */
  placePublic(view) {
    const frame = this.pubDoc.querySelector('.t-page');
    const fresh = view.find((node) => node.classList.contains('t-page'));
    if (frame instanceof HTMLElement && frame.parentElement === this.pubDoc && fresh && frame.dataset.pageKey === fresh.dataset.pageKey) {
      const bar = fresh.querySelector('.t-page-bar');
      if (bar) frame.querySelector('.t-page-bar')?.replaceWith(bar);
      frame.dataset.full = fresh.dataset.full ?? 'false';
      const at = view.indexOf(fresh);
      for (const child of [...this.pubDoc.children]) if (child !== frame) child.remove();
      frame.before(...view.slice(0, at));
      frame.after(...view.slice(at + 1));
      return;
    }
    this.pubDoc.replaceChildren(...view);
  }

  /* ---------- A public collection, for anyone with its link: /collections/<key> ---------- */

  /**
   * Opens a public collection's link, or one of its threads under it, for whoever opened it, with no sign-in: the
   * collection is read once, a thread each time one opens. A key that opens nothing, a thread strangers may not read,
   * or a call that fails shows "Nothing here".
   * @param {{ view: 'public-collection', key: string, number: number | null }} route
   */
  async openPublicCollection(route) {
    this.route = route;
    try {
      if (this.publicCollection?.key !== route.key) this.publicCollection = { ...(await showPublicCollection(route.key)), key: route.key };
      this.publicKept = route.number === null ? null : { number: route.number, shown: await showPublicKept(route.key, route.number) };
    } catch (error) {
      if (!(error instanceof Missing)) console.error(error);
      this.publicCollection = null;
      this.publicKept = null;
      this.lostTitle.textContent = 'Nothing here';
      this.lostText.textContent = "There's nothing at this address.";
      this.signIn.hidden = true;
      this.app.hidden = true;
      this.pub.hidden = true;
      this.lost.hidden = false;
      document.title = 'Nothing here · whysosuresh.com';
      return;
    }
    this.renderPublicCollection();
    window.scrollTo(0, 0);
  }

  /**
   * Goes to a public collection's list or one of its threads, as a step of the browser's history.
   * @param {number | null} number
   */
  goPublic(number) {
    const key = this.publicCollection?.key;
    if (key === undefined) return;
    /** @type {{ view: 'public-collection', key: string, number: number | null }} */
    const route = { view: 'public-collection', key, number };
    history.pushState(null, '', pathOf(route, this.threads));
    void this.openPublicCollection(route);
  }

  /** Where the open thread is in the public collection, and the threads before and after it. */
  publicWalk() {
    const threads = this.publicCollection?.threads ?? [];
    const at = this.publicKept === null ? -1 : threads.findIndex((one) => one.number === this.publicKept?.number);
    return { at, count: threads.length, prev: threads[at - 1]?.number ?? null, next: at < 0 ? null : (threads[at + 1]?.number ?? null) };
  }

  /** The public view of a collection: its list, or one of its threads read only, a page full screen under its bar. */
  renderPublicCollection() {
    const open = this.publicCollection;
    if (open === null) return;
    this.app.hidden = true;
    this.lost.hidden = true;
    this.pub.hidden = false;
    this.pubSignIn.hidden = true;
    const kept = this.publicKept;
    if (kept === null) {
      document.title = `${open.collection.name} · whysosuresh.com`;
      const rows = open.threads.map((thread) =>
        el('a', { class: 't-row', href: `${COLLECTIONS_PATH}/${open.key}/${thread.number}`, 'data-public-kept': String(thread.number) }, [
          el('span', { class: 't-num' }, [String(thread.place)]),
          el('span', { class: 't-row-main' }, [
            el('span', { class: 't-row-title' }, [...(thread.main === 'page' ? [el('span', { class: 't-row-mark' }, [icon('doc')])] : []), thread.title ?? `#${thread.number}`]),
            el('span', { class: 't-row-sub' }, [thread.main === 'page' ? 'A page' : thread.main === 'link' ? 'A link' : (thread.body ?? '').split('\n').find((line) => line.trim() !== '')?.replace(/[#*>`_]/g, '').trim() ?? '']),
          ]),
          el('span', { class: 't-row-meta' }, [el('span', {}, [day(thread.createdAt)])]),
        ]),
      );
      this.pubDoc.replaceChildren(
        el('div', { class: 't-byline' }, [avatar('owner', '', open.ownerPhoto ?? null), el('span', {}, [el('b', {}, ['Suresh']), ' keeps these together'])]),
        el('h1', { class: 't-title' }, [open.collection.name]),
        ...(open.collection.description ? [el('p', { class: 't-public-lede' }, [open.collection.description])] : []),
        el('div', { class: 't-list' }, rows.length > 0 ? rows : [el('div', { class: 't-empty' }, ['Nothing here yet.'])]),
        el('p', { class: 't-note' }, [`${threadsLine(open.threads.length)}, read only. Each opens on its own; J and K go from one to the next.`]),
      );
      return;
    }
    const thread = kept.shown.thread;
    const title = thread.title ?? `#${thread.number}`;
    document.title = `${title} · ${open.collection.name}`;
    const walk = this.publicWalk();
    const steps = [
      el('button', { type: 'button', class: 't-btn', 'data-act': 'public-prev', 'aria-label': 'Previous (K)', ...(walk.prev === null ? { disabled: '' } : {}) }, [icon('up')]),
      el('button', { type: 'button', class: 't-btn', 'data-act': 'public-next', 'aria-label': 'Next (J)', ...(walk.next === null ? { disabled: '' } : {}) }, [icon('down')]),
    ];
    const where = [
      icon('stack'),
      el('a', { href: `${COLLECTIONS_PATH}/${open.key}`, 'data-public-collection': '' }, [open.collection.name]),
      el('span', { class: 't-n' }, [walk.at < 0 ? '' : walkLine(walk.at, walk.count)]),
    ];
    const page = kept.shown.page;
    if (thread.main === 'page' && page) {
      // A page opens full screen under the collection's bar: the threads either side, Present, and back to the collection.
      const bar = el('div', { class: 't-page-bar', 'data-answering': '' }, [
        el('span', { class: 't-page-site' }, [el('b', {}, ['whysosuresh.com']), ` · ${open.collection.name}${walk.at < 0 ? '' : ` · ${walkLine(walk.at, walk.count)}`} · ${title}`]),
        el('span', { class: 't-grow' }),
        ...steps,
        ...this.presentButton(),
        el('a', { class: 't-btn', href: `${COLLECTIONS_PATH}/${open.key}`, 'data-public-collection': '' }, ['Back']),
      ]);
      const frame = el('iframe', { class: 't-page-frame', sandbox: PAGE_SANDBOX, src: publicKeptPageAddress(open.key, thread.number, page.version), title: `Page, version ${page.version}` });
      this.pubDoc.replaceChildren(el('section', { class: 't-page', 'aria-label': 'Page', 'data-full': 'true' }, [bar, frame]));
      return;
    }
    const comments = kept.shown.comments.map((said) => {
      const who = said.author === 'owner' ? 'owner' : said.author === 'member' ? 'member' : 'visitor';
      const name = who === 'owner' ? 'Suresh' : said.name?.trim() || 'Someone';
      return el('div', { class: 't-cm' }, [
        avatar(who, name, who === 'owner' ? (kept.shown.ownerPhoto ?? null) : who === 'member' ? (said.photo ?? null) : null),
        el('div', { class: 't-cm-box' }, [
          el('div', { class: 't-cm-head' }, [el('b', {}, [name]), el('time', { datetime: said.createdAt }, [day(said.createdAt)])]),
          el('div', { class: 't-cm-body' }, [who === 'visitor' ? plain(said.body) : prose(said.body)]),
        ]),
      ]);
    });
    this.pubDoc.replaceChildren(
      el('div', { class: 't-walk' }, [...where, el('span', { class: 't-grow' }), ...steps]),
      el('h1', { class: 't-title' }, [title]),
      el('div', { class: 't-byline' }, [el('span', {}, [el('b', {}, ['Suresh']), `, ${day(thread.createdAt)}`])]),
      ...(thread.summary ? [el('section', { class: 't-summary', 'aria-label': 'Summary' }, [el('div', { class: 't-summary-head' }, [el('span', {}, ['Summary'])]), summaryBody(thread.summary)])] : []),
      ...(thread.main === 'link' && thread.link ? [linkCard(thread.link)] : thread.body !== null ? [prose(thread.body)] : []),
      ...(comments.length > 0 ? [el('div', { class: 't-feed' }, comments)] : []),
    );
  }

  /**
   * A click in a public collection: a thread's row, the way back to the collection, the steps either side, and Present.
   * @param {Element} target
   * @param {MouseEvent} event
   */
  onPublicCollectionClick(target, event) {
    const link = target.closest('a[data-public-kept], a[data-public-collection]');
    if (link instanceof HTMLAnchorElement && !wantsNewTab(event)) {
      event.preventDefault();
      this.goPublic(link.dataset.publicKept === undefined ? null : Number(link.dataset.publicKept));
      return;
    }
    const button = target.closest('[data-act]');
    if (!(button instanceof HTMLElement)) return;
    const walk = this.publicWalk();
    if (button.dataset.act === 'public-prev' && walk.prev !== null) this.goPublic(walk.prev);
    if (button.dataset.act === 'public-next' && walk.next !== null) this.goPublic(walk.next);
    if (button.dataset.act === 'page-present') void this.present(button);
  }

  /**
   * Keys in a public collection: J and K go to the next and previous thread (from the list, the first), Esc back to the list.
   * @param {KeyboardEvent} event
   */
  onPublicCollectionKey(event) {
    if (typingIn(event.target) || event.metaKey || event.ctrlKey || event.altKey || this.publicCollection === null) return;
    const walk = this.publicWalk();
    const key = event.key.toLowerCase();
    if (key === 'j' || key === 'k') {
      const to = this.publicKept === null ? (key === 'j' ? (this.publicCollection.threads[0]?.number ?? null) : null) : key === 'j' ? walk.next : walk.prev;
      if (to !== null) {
        event.preventDefault();
        this.goPublic(to);
      }
    } else if (event.key === 'Escape' && this.publicKept !== null) {
      event.preventDefault();
      this.goPublic(null);
    }
  }

  /* ---------- An ask, for anyone answering it: /ask/<slug> ---------- */

  /**
   * Opens the ask an address names for whoever opened it, with no sign-in: its page full screen once its public call
   * answers; a draft, a slug no ask has, or a call that fails shows "Nothing here".
   * @param {string} slug
   */
  async startAsk(slug) {
    try {
      this.askShown = await showAsk(slug, this.visitor.key);
    } catch (error) {
      this.showNoAsk(error instanceof Missing);
      return;
    }
    this.renderAsk();
  }

  /** What an ask's address shows when there is no ask to show: nothing here, or that it didn't load. @param {boolean} missing */
  showNoAsk(missing) {
    this.app.hidden = true;
    this.pub.hidden = true;
    this.lost.hidden = false;
    this.lostTitle.textContent = missing ? 'Nothing here' : 'This didn’t load';
    this.lostText.textContent = missing ? 'This link doesn’t lead anywhere now.' : 'Check your connection, then load the page again.';
    this.signIn.hidden = true;
    document.title = `${missing ? 'Nothing here' : 'Not loaded'} · whysosuresh.com`;
  }

  /** Draws the ask a visitor answers: its page, full screen, under one bar with who answers and what happens next. */
  renderAsk() {
    const shown = this.askShown;
    if (shown === null) return;
    this.app.hidden = true;
    this.lost.hidden = true;
    this.pub.hidden = false;
    this.pubSignIn.hidden = true;
    const title = shown.ask.title ?? 'Questions from Suresh';
    document.title = `${title} · whysosuresh.com`;
    this.placePublic(
      shown.page
        ? [this.askPage(shown.ask.slug, title, shown.page)]
        : [el('div', { class: 't-missing' }, [el('h1', {}, [title]), el('p', {}, ['This has no questions yet.'])])],
    );
  }

  /**
   * An ask's page, full screen: a bar with the site and the ask's title, who answers (a name and an email, both
   * optional, until the first answer, then "Answering as"), and under it what was saved or that it is closed.
   * @param {string} slug
   * @param {string} title
   * @param {import('./threads-store.js').PublicPage} page
   */
  askPage(slug, title, page) {
    const shown = this.askShown;
    const state = shown?.ask.state ?? 'open';
    const answered = (shown?.answers.length ?? 0) > 0;
    const visitor = this.visitor;
    /** @type {(Node | string)[]} */
    let who = [];
    if (state === 'open' && answered) {
      who = [
        el('div', { class: 't-answering', 'data-full': 'true' }, [
          el('span', {}, visitor.name === '' ? ['Answering without a name'] : ['Answering as ', el('b', {}, [visitor.name])]),
          ...(this.askEmail !== '' ? [el('span', { class: 't-ask-email' }, [`· ${this.askEmail}`])] : []),
        ]),
      ];
    } else if (state === 'open') {
      who = [
        el('div', { class: 't-answering', 'data-full': 'true' }, [
          el('input', { class: 't-field t-answering-field', id: 'ask-name', autocomplete: 'name', maxlength: String(MAX_VISITOR_NAME), value: visitor.name, placeholder: 'Your name', 'aria-label': 'Your name, optional' }),
          el('input', { class: 't-field t-answering-field', id: 'ask-email', type: 'email', autocomplete: 'email', maxlength: '200', value: this.askEmail, placeholder: 'Email, for a reply', 'aria-label': 'Your email, optional' }),
          el('span', { class: 't-answering-hint' }, [visitorHint(visitor.kept)]),
        ]),
      ];
    }
    const line =
      state === 'closed'
        ? [el('div', { class: 't-ask-line', role: 'status' }, [CLOSED_LINE, ' ', el('a', { class: 't-btn', href: talkLinkFor(HOME, slug) }, ['Send Suresh a note'])])]
        : this.askSaved
          ? [el('div', { class: 't-ask-line', role: 'status' }, [el('b', {}, ['Saved.']), ' ', savedLine(visitor.kept)])]
          : [];
    const bar = el('div', { class: 't-page-bar', 'data-answering': '' }, [el('span', { class: 't-page-site' }, [el('b', {}, ['whysosuresh.com']), ` · ${title}`]), ...who, ...line]);
    const frame = el('iframe', { class: 't-page-frame', sandbox: PAGE_SANDBOX, src: askPageAddress(slug, page.version), title, loading: 'lazy' });
    return el('section', { class: 't-page', 'aria-label': 'Questions', 'data-page-key': `ask-${slug}-${page.version}`, 'data-full': 'true' }, [bar, frame]);
  }

  /** Takes the name and email typed above an ask's page, while they are still there; the name is kept with the key. */
  takeAskFields() {
    const name = this.pubDoc.querySelector('#ask-name');
    const email = this.pubDoc.querySelector('#ask-email');
    if (email instanceof HTMLInputElement) this.askEmail = email.value.trim();
    if (name instanceof HTMLInputElement) {
      const given = name.value.trim().slice(0, MAX_VISITOR_NAME);
      if (given !== this.visitor.name) this.visitor = { ...this.visitor, name: given, naming: false, kept: keepVisitor(given, this.visitor.key) };
    }
  }

  /**
   * What an ask's page says, for whoever answers it: a page that asks questions while the ask is open is answered
   * `hello` as a private visitor's, so it draws boxes that say only Suresh reads them, and is told this browser's own
   * answers; a closed ask's page gets no hello, so it shows its questions with no boxes. An answer is taken under the
   * same gates as every other (the frame's focus, ten a minute, a question the page named) and sent with the site's bot
   * check as this browser's, with the name and email if given.
   * @param {import('./page-talk.js').FromPage} said
   * @param {HTMLIFrameElement} frame
   */
  onAskPageMessage(said, frame) {
    const shown = this.askShown;
    if (!shown || !shown.page) return;
    if (said.kind === 'ready') {
      this.talk = { ...freshTalk(), ready: true, questions: new Set(said.questions) };
      if (said.questions.length === 0 || shown.ask.state !== 'open') return;
      this.talk.hello = 'private';
      frame.contentWindow?.postMessage(helloFor(this.talk.hello), '*');
      prepareBotCheck();
      this.tellAskPage();
      return;
    }
    if (said.kind !== 'answer' || document.activeElement !== frame) return;
    const tell = (/** @type {string} */ problem) => frame.contentWindow?.postMessage({ [KEY]: 'saved', question: said.question, ok: false, problem }, '*');
    const now = Date.now();
    this.talk.answered = this.talk.answered.filter((at) => now - at < 60_000);
    if (!this.talk.questions.has(said.question) || this.talk.answered.length >= ANSWERS_A_MINUTE) {
      tell('That answer didn’t save. It is still in the box.');
      return;
    }
    this.takeAskFields();
    if (this.askEmail !== '' && !isAddress(this.askEmail)) {
      tell('That email doesn’t look right. Fix it at the top, or leave it empty.');
      focusIn(this.pubDoc, '#ask-email');
      return;
    }
    this.talk.answered.push(now);
    void this.saveAskAnswer(shown.ask.slug, said.question, said.body);
  }

  /** Tells an ask's page this browser's own answers, the newest per question, as the public call gave them. */
  tellAskPage() {
    const shown = this.askShown;
    const frame = this.pubDoc.querySelector('.t-page-frame');
    if (!this.talk.ready || shown === null || !(frame instanceof HTMLIFrameElement)) return;
    const comments = shown.answers.map((one) => ({ id: '', author: 'visitor', name: this.visitor.name || 'You', state: 'shown', body: one.body, createdAt: one.at, question: one.question, mine: true }));
    const message = discussionFor(placesOf(comments), { ownerName: 'Suresh', draft: null, active: null, asGiven: true });
    const text = JSON.stringify(message);
    if (text === this.talk.sent) return;
    this.talk.sent = text;
    frame.contentWindow?.postMessage(message, '*');
  }

  /**
   * Sends an answer to an ask as this browser's, tells the page whether it was kept (and why not), and reads the ask
   * again, so the answer shows as theirs and the bar says it saved, or that the ask closed meanwhile.
   * @param {string} slug
   * @param {string} question
   * @param {string} body
   */
  async saveAskAnswer(slug, question, body) {
    const frame = this.pubDoc.querySelector('.t-page-frame');
    const tell = (/** @type {boolean} */ ok, /** @type {string | null} */ problem) =>
      frame instanceof HTMLIFrameElement ? frame.contentWindow?.postMessage({ [KEY]: 'saved', question, ok, ...(problem === null ? {} : { problem }) }, '*') : undefined;
    try {
      await sendTo(`/api/asks/${encodeURIComponent(slug)}/answers`, { question, body, name: this.visitor.name, email: this.askEmail, key: this.visitor.key });
    } catch (error) {
      const reason = error instanceof Error && 'reason' in error ? error.reason : 'failed';
      tell(
        false,
        reason === 'limit'
          ? 'Today’s limit for answers is reached. Your answer is still in the box; try again tomorrow.'
          : reason === 'gone'
            ? 'These questions aren’t here any more.'
            : 'That answer didn’t save. It is still in the box.',
      );
      // A close that came first refuses the answer: read the ask again, so the page says it is closed.
      await this.refreshAsk(slug);
      return;
    }
    tell(true, null);
    this.askSaved = true;
    await this.refreshAsk(slug);
  }

  /** Reads an ask again, as this browser, and draws it and what its page is told. @param {string} slug */
  async refreshAsk(slug) {
    try {
      this.askShown = await showAsk(slug, this.visitor.key);
    } catch {
      return;
    }
    this.renderAsk();
    this.tellAskPage();
  }

  /**
   * A public thread's page: its bar over its frame, from the public page address. In the thread, the bar says the
   * version shown, Versions, Present and Full screen (no claude.ai address, which is his). Full screen, where a link
   * to a page thread lands, it says whose site this is and the thread's title, the visitor's name when the page asks
   * questions, Versions, Present, and Thread with the notes a stranger reads there counted (site/app/page-view.js),
   * the way to the conversation.
   * @param {number} number
   * @param {import('./threads-store.js').PublicPage} page
   */
  publicPage(number, page) {
    const version = this.pageVersions.get(number) ?? page.version;
    const shown = page.versions.find((one) => one.version === version) ?? page.versions[page.versions.length - 1];
    const at = shown?.version ?? page.version;
    const full = this.pageFull;
    // In full screen a page that asks questions puts the visitor's name in its bar, where they can see it.
    const naming = full && this.answering();
    const notes = this.publicShown?.comments.filter((said) => !said.question).length ?? 0;
    const bar = el('div', { class: 't-page-bar', ...(full ? { 'data-answering': '' } : {}) }, [
      ...(full
        ? [el('span', { class: 't-page-site' }, [el('b', {}, ['whysosuresh.com']), ` · #${number} ${this.publicShown?.thread.title ?? ''}`]), ...(naming ? [this.answeringNode(true)] : [])]
        : [icon('doc'), el('b', {}, ['Page']), el('span', {}, [`version ${at} of ${page.version} · saved ${shown ? day(shown.savedAt) : ''}`])]),
      el('span', { class: 't-grow' }),
      ...(page.versions.length > 1 ? [el('button', { type: 'button', class: 't-btn', 'data-act': 'public-versions' }, ['Versions'])] : []),
      ...this.presentButton(),
      el('button', { type: 'button', class: 't-btn', 'data-act': 'page-full' }, [full ? threadLabel(notes) : 'Full screen']),
    ]);
    const frame = el('iframe', { class: 't-page-frame', sandbox: PAGE_SANDBOX, src: publicPageAddress(this.publicAddress ?? { number }, at), title: `Page, version ${at}`, loading: 'lazy' });
    return el('section', { class: 't-page', 'aria-label': 'Page', 'data-page-key': `${number}-${at}`, 'data-full': String(this.pageFull) }, [bar, frame]);
  }

  /** Whether the public page asks questions, so the visitor answers it: its frame said so. */
  answering() {
    return this.talk.ready && this.talk.questions.size > 0 && this.publicShown?.thread.main === 'page';
  }

  /**
   * Who answers the public page: the name box until they give a name, then "Answering as" with Change; above the page,
   * with what their answers do, or in full screen in the page's bar.
   * @param {boolean} full
   */
  answeringNode(full) {
    const visitor = this.visitor;
    const lines = [
      full
        ? "Type your name once, then answer in the box under each question. Your answers show on this page with your name, and other people's open under a question once you've given yours."
        : "Your answers show on this page with your name. Under each question, other people's answers open once you've given yours.",
      ...(visitor.kept ? [] : ["This browser won't keep your answers, so you can't change them after you leave."]),
    ];
    const hint = lines.length > 0 && (!full || visitor.naming || visitor.name === '') ? [el('span', { class: 't-answering-hint' }, [lines.join(' ')])] : [];
    if (!visitor.naming && visitor.name !== '') {
      return el('div', { class: 't-answering', 'data-full': String(full) }, [
        el('span', {}, ['Answering as ', el('b', {}, [visitor.name])]),
        el('button', { type: 'button', class: 't-text-btn', 'data-act': 'visitor-rename' }, ['Change']),
        ...hint,
      ]);
    }
    return el('div', { class: 't-answering', 'data-full': String(full) }, [
      el('label', { class: 't-answering-label', for: 'visitor-name' }, [full ? 'Answering as' : 'Your name']),
      el('input', {
        class: 't-field t-answering-field',
        id: 'visitor-name',
        autocomplete: 'name',
        maxlength: String(MAX_VISITOR_NAME),
        value: visitor.name,
        placeholder: full ? 'Your name' : 'Shown with your answers',
        ...(visitor.missing ? { 'aria-invalid': 'true' } : {}),
      }),
      el('button', { type: 'button', class: 't-btn', 'data-act': 'visitor-name' }, ['Done']),
      ...hint,
    ]);
  }

  /** "Send Suresh a note on this", or its Sent state. */
  noteForm() {
    const note = this.note;
    if (note.sent) {
      return el('section', { class: 't-noteform', 'aria-label': 'Send Suresh a note' }, [
        el('div', { class: 't-noteform-sent', role: 'status' }, [
          el('b', {}, [icon('check'), ' Sent']),
          el('p', {}, ["It's on the thread now, with your name. Your email stays with Suresh."]),
          el('button', { type: 'button', class: 't-text-btn', 'data-act': 'note-again' }, ['Send another']),
        ]),
      ]);
    }
    const count = note.body.trim().length;
    return el('form', { class: 't-noteform', 'data-submit': 'note', novalidate: '', 'aria-label': 'Send Suresh a note' }, [
      el('h2', {}, ['Send Suresh a note on this']),
      el('div', { class: 't-two' }, [
        el('label', { class: 't-fld' }, [el('span', { class: 't-lbl' }, ['Your name']), el('input', { class: 't-field', id: 'note-name', autocomplete: 'name', maxlength: '80', value: note.name || this.visitor.name })]),
        el('label', { class: 't-fld' }, [
          el('span', { class: 't-lbl' }, ['Email, if you want an answer']),
          el('input', { class: 't-field', id: 'note-email', type: 'email', autocomplete: 'email', maxlength: '200', value: note.email }),
        ]),
      ]),
      el('label', { class: 't-fld' }, [
        el('span', { class: 't-lbl' }, ['Your note', el('small', { 'data-note-count': '' }, [`${count} / ${MAX_NOTE}`])]),
        el('textarea', { class: 't-field', id: 'note-body', rows: '4', ...(note.problem === 'empty' ? { 'aria-invalid': 'true' } : {}) }, [note.body]),
      ]),
      ...(note.problem !== '' && note.problem !== 'empty' ? [el('p', { class: 't-err', role: 'alert' }, [note.problem])] : []),
      el('div', { class: 't-noteform-bar' }, [
        el('span', { class: 't-note' }, ['It shows here at once, with your name. Your email is never shown.']),
        el('button', { type: 'submit', class: 't-btn t-btn-primary', ...(note.busy ? { disabled: '' } : {}) }, [note.busy ? 'Sending…' : 'Send']),
      ]),
    ]);
  }

  /** Redraws the note form alone, so the thread above it, and its page, stay as they are. */
  renderNote() {
    this.pubDoc.querySelector('[data-note-area]')?.replaceChildren(this.noteForm());
  }

  /** Reads the note form's fields into its state. */
  readNote() {
    for (const [id, key] of /** @type {const} */ ([['note-name', 'name'], ['note-email', 'email'], ['note-body', 'body']])) {
      const field = this.pubDoc.querySelector(`#${id}`);
      if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) this.note[key] = field.value;
    }
  }

  /** Sends the note on the public thread through the site's bot check; it shows at once. */
  async sendNote() {
    this.readNote();
    const shown = this.publicShown;
    const note = this.note;
    if (shown === null || note.busy) return;
    const body = note.body.trim();
    if (body === '') {
      this.note = { ...note, problem: 'empty' };
      this.renderNote();
      focusIn(this.pubDoc, '#note-body');
      return;
    }
    if (body.length > MAX_NOTE) {
      this.note = { ...note, problem: `Keep it to ${MAX_NOTE} characters.` };
      this.renderNote();
      return;
    }
    this.note = { ...note, busy: true, problem: '' };
    this.renderNote();
    try {
      await sendTo(`${publicThreadAddress(this.publicAddress ?? { number: shown.thread.number })}/notes`, { body, name: note.name.trim(), email: note.email.trim() });
    } catch (error) {
      const reason = error instanceof Error && 'reason' in error ? error.reason : 'failed';
      const problem =
        reason === 'limit'
          ? "Today's limit for notes is reached. Your note is still here; try again tomorrow."
          : reason === 'gone'
            ? "This thread isn't public any more, so the note can't be sent."
            : "That didn't send. Your note is still here; try again.";
      this.note = { ...this.note, busy: false, problem };
      this.renderNote();
      return;
    }
    this.note = { name: note.name, email: note.email, body: '', sent: true, busy: false, problem: '' };
    await this.refreshPublic(shown.thread.number);
  }

  /** Reads the sheet's two fields into its state. */
  readShare() {
    if (this.sharing === null) return;
    const email = this.dialog.querySelector('#share-email');
    const name = this.dialog.querySelector('#share-name');
    if (email instanceof HTMLInputElement) this.sharing.email = email.value;
    if (name instanceof HTMLInputElement) this.sharing.name = name.value;
  }

  async sendInvite() {
    this.readShare();
    const sharing = this.sharing;
    if (sharing === null || sharing.busy) return;
    const problem = invitationProblem(sharing.email, sharing.name, this.me, sharing.people.filter((person) => !person.through));
    if (problem !== null) {
      this.sharing = { ...sharing, problem };
      this.renderShare();
      focusIn(this.dialog, problem.startsWith('Add') || problem.startsWith('Keep') ? '#share-name' : '#share-email');
      return;
    }
    const person = { name: sharing.name.trim(), email: addressOf(sharing.email) };
    this.sharing = { ...sharing, busy: true, problem: '' };
    this.renderShare();
    /** @type {import('./threads-store.js').People} */
    let answer;
    try {
      answer = await invite(sharing.number, person.email, person.name);
    } catch (error) {
      const said = error instanceof Failed && error.message === 'owner' ? "That's your own address. You're in every thread." : null;
      this.sharing = { ...sharing, busy: false, problem: said ?? "The invitation didn't save. Check the address and try again." };
      this.renderShare();
      if (said === null) this.fail(error, "The invitation didn't save.");
      return;
    }
    this.sharing = { ...sharing, people: answer.people, count: answer.invitedCount, email: '', name: '', problem: '', invited: person, busy: false };
    const known = this.threads.get(sharing.number);
    if (known) this.remember(known, { shared: answer.people.length });
    await this.refreshShown(sharing.number);
    this.renderShare();
    this.say(`${person.name} can open #${sharing.number}. Open the draft to send them the link.`, null);
  }

  /** @param {string} id */
  async removePerson(id) {
    const sharing = this.sharing;
    const person = sharing?.people.find((one) => one.id === id);
    if (sharing === null || sharing.busy || person === undefined) return;
    this.sharing = { ...sharing, busy: true };
    this.renderShare();
    /** @type {import('./threads-store.js').People} */
    let answer;
    try {
      answer = await uninvite(sharing.number, id);
    } catch (error) {
      this.sharing = { ...sharing, busy: false };
      this.renderShare();
      this.fail(error, `${person.name ?? 'They'} wasn't removed.`);
      return;
    }
    const invited = sharing.invited?.email === person.email ? null : sharing.invited;
    this.sharing = { ...sharing, people: answer.people, count: answer.invitedCount, invited, busy: false };
    const known = this.threads.get(sharing.number);
    if (known) this.remember(known, { shared: answer.people.length });
    await this.refreshShown(sharing.number);
    this.renderShare();
    this.say(`${person.name ?? 'They'} removed. Their next click is refused.`, null);
  }

  readEditor() {
    if (this.editing === null) return;
    const title = this.main.querySelector('#edit-title');
    const summary = this.main.querySelector('#edit-summary');
    const body = this.main.querySelector('#edit-body');
    if (title instanceof HTMLInputElement) this.editing.title = title.value;
    if (summary instanceof HTMLTextAreaElement) this.editing.summary = summary.value;
    if (body instanceof HTMLTextAreaElement) this.editing.body = body.value;
  }

  /** @param {Thread} thread */
  async saveEdit(thread) {
    this.readEditor();
    const editing = this.editing;
    if (editing === null) return;
    const title = editing.title.trim();
    if (title === '') {
      this.say("A title can't be empty", null);
      return;
    }
    /** @type {[Field, string, string][]} */
    const wanted = [
      ['title', title, thread.title ?? ''],
      ['summary', editing.summary.trim(), thread.summary ?? ''],
      ...(thread.source === 'talk' || editing.body.trim() === '' ? [] : /** @type {[Field, string, string][]} */ ([['body', editing.body.trim(), thread.body]])),
    ];
    const changes = wanted.filter(([, after, before]) => after !== before);
    /** @type {string[]} */
    const saved = [];
    for (const [field, text] of changes) {
      try {
        this.remember(await edit(thread.number, field, text), { acted: true });
        saved.push(field === 'body' ? 'text' : field);
      } catch (error) {
        this.fail(error, saved.length > 0 ? `Saved the ${saved.join(' and ')}, but not the rest. It is still in the editor.` : "That didn't save. It is still in the editor.");
        await this.refreshShown(thread.number);
        return;
      }
    }
    this.editing = null;
    this.editPreview = false;
    this.clearProblem();
    // A public thread's card shows its title, so a new title draws it again; the summary and text aren't on it.
    if (saved.includes('title') && this.threads.get(thread.number)?.publicAt) void this.refreshCards();
    await this.refreshShown(thread.number);
    this.say(saved.length > 0 ? `Saved the ${saved.join(', ')}. The earlier ${saved.length > 1 ? 'versions are' : 'one is'} in the history` : 'Nothing changed', null);
  }

  async saveNew() {
    this.readNew();
    const draft = this.newDraft;
    if (draft === null) return;
    if (draft.title.trim() === '') {
      this.say('Give it a title first', null);
      find(this.dialog, '#new-title', HTMLInputElement).focus();
      return;
    }
    /** @type {Thread} */
    let thread;
    try {
      thread = await start({ title: draft.title.trim(), body: draft.body.trim(), space: draft.space, status: draft.status });
    } catch (error) {
      this.fail(error, "The thread didn't start. It is still in the form.");
      return;
    }
    this.newDraft = null;
    this.closeOverlay();
    this.clearProblem();
    this.put(thread.number, thread);
    this.tab = tabOf(thread.status);
    this.only = null;
    this.from = 'list';
    // A collection's rule may have kept it, so the rail's counts are read again.
    void this.loadCollections();
    this.openThread(thread.number);
    this.say(`Started #${thread.number}`, null);
  }

  /** @param {Thread} thread */
  startEdit(thread) {
    this.editing = { title: thread.title ?? titleOf(thread), summary: thread.summary ?? '', body: thread.body };
    this.editPreview = false;
    this.reply = null;
    this.render();
    find(this.main, '#edit-title', HTMLInputElement).focus();
  }

  /** @param {Thread} thread */
  startReply(thread) {
    this.reply = draftReply(thread);
    this.keepScroll = true;
    this.render();
    find(this.main, '#reply-body', HTMLTextAreaElement).focus();
  }

  /* ---------- Input ---------- */

  /** @param {MouseEvent} event */
  onClick(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target === this.dialog) {
      this.closeOverlay();
      return;
    }
    // An ask's page has nothing to click but its own links, which go where they say.
    if (this.route.view === 'ask') return;
    if (this.route.view === 'public-collection') {
      this.onPublicCollectionClick(target, event);
      return;
    }
    if (!this.pub.hidden) {
      this.onPublicClick(target);
      return;
    }
    const link = target.closest('a[data-thread], a[data-go], a[data-space], a[data-tab], a[data-person], a[data-journal], a[data-collection]');
    if (link instanceof HTMLAnchorElement && !wantsNewTab(event)) {
      event.preventDefault();
      if (link.dataset.thread !== undefined) {
        if (this.route.view === 'person' && this.person) {
          this.from = 'person';
          this.fromPerson = this.person.person.number;
        } else if (link.dataset.fromKept !== undefined && this.collection) {
          this.from = 'collection';
          this.fromCollection = this.collection.collection.number;
        } else if (link.classList.contains('t-row') || link.classList.contains('t-row-link') || link.classList.contains('t-card') || link.classList.contains('t-ask-main')) {
          this.from =
            this.route.view === 'today'
              ? 'today'
              : this.route.view === 'list'
                ? 'list'
                : this.route.view === 'meetings'
                  ? 'meetings'
                  : this.route.view === 'asks'
                    ? 'asks'
                    : this.route.view === 'distribution'
                      ? 'distribution'
                      : this.route.view === 'events'
                        ? 'events'
                        : this.from;
        }
        this.openThread(Number(link.dataset.thread));
      } else if (link.dataset.person !== undefined) void this.go({ view: 'person', number: Number(link.dataset.person) });
      else if (link.dataset.collection !== undefined) void this.go({ view: 'collection', number: Number(link.dataset.collection) });
      else if (link.dataset.go === 'collections') void this.go({ view: 'collections' });
      else if (link.dataset.go === 'distribution') void this.go({ view: 'distribution', product: 'stigmer' });
      else if (link.dataset.go === 'events') void this.go({ view: 'events' });
      else if (link.dataset.distribution === 'stigmer' || link.dataset.distribution === 'capsjump') void this.go({ view: 'distribution', product: link.dataset.distribution });
      else if (link.dataset.journal !== undefined) {
        const route = journalRoute(link.dataset.journal);
        if (route !== null) void this.go(route);
      } else if (link.dataset.go === 'journal') void this.go({ view: 'journal' });
      else if (link.dataset.go === 'people') void this.go({ view: 'people' });
      else if (link.dataset.go === 'meetings') void this.go({ view: 'meetings' });
      else if (link.dataset.go === 'asks') void this.go({ view: 'asks' });
      else if (link.dataset.go === 'today') void this.go({ view: 'today' });
      else if (link.dataset.go === 'list') void this.go({ view: 'list', tab: this.tab, only: this.only, space: null });
      else if (link.dataset.tab !== undefined && isTab(link.dataset.tab)) {
        this.sel = null;
        void this.go({ view: 'list', tab: link.dataset.tab, only: null, space: this.space });
      } else if (link.dataset.space !== undefined) {
        this.sel = null;
        // A thread's crumb opens the tab its thread is in; a space anywhere else keeps the tab and its filter.
        const crumb = this.route.view === 'thread' && this.shown !== null;
        void this.go({
          view: 'list',
          tab: crumb && this.shown ? tabOf(this.shown.thread.status) : this.tab,
          only: crumb ? null : this.only,
          space: link.dataset.space === '' ? null : link.dataset.space,
        });
      }
      return;
    }
    // A click anywhere but Later's own menu and button closes the menu.
    if (this.laterOf !== null && !target.closest('.t-later')) {
      this.laterOf = null;
      this.laterPicking = false;
      this.keepScroll = true;
      this.render();
    }
    // A click anywhere but an open event picker and its button closes the picker; so does its scrim, on a phone.
    if (this.eventMenu !== null && (!target.closest('.ev-pop') || target.closest('.ev-scrim'))) {
      this.eventMenu = null;
      this.keepScroll = true;
      this.render();
      if (target.closest('.ev-scrim')) return;
    }
    // An event's row holds its next step, so it isn't a link: a click on it anywhere but its controls opens its details.
    const eventRow = target.closest('.ev-row');
    if (eventRow instanceof HTMLElement && !target.closest('button, a, input, form, label') && !wantsNewTab(event)) {
      this.openEvent(Number(eventRow.dataset.n));
      return;
    }
    // A row under Due holds buttons, so it isn't a link: a click on it anywhere but its controls opens its thread.
    const dueRow = target.closest('.t-row-due');
    if (dueRow instanceof HTMLElement && !target.closest('button, input, form, .t-later') && !wantsNewTab(event)) {
      this.from = 'today';
      this.openThread(Number(dueRow.dataset.thread));
      return;
    }
    const button = target.closest('[data-act], [data-go]');
    // A card beside the page, clicked anywhere but its controls, is the discussion chosen: its words light up.
    const card = button === null ? target.closest('.t-rail [data-card]') : null;
    if (card instanceof HTMLElement && card.dataset.card !== DRAFT && card.dataset.card !== this.activeDisc && !target.closest('textarea')) {
      this.activeDisc = card.dataset.card ?? null;
      this.keepScroll = true;
      this.render();
      return;
    }
    if (!(button instanceof HTMLElement)) return;
    if (
      button.dataset.go === 'today' ||
      button.dataset.go === 'list' ||
      button.dataset.go === 'people' ||
      button.dataset.go === 'meetings' ||
      button.dataset.go === 'asks' ||
      button.dataset.go === 'journal' ||
      button.dataset.go === 'collections' ||
      button.dataset.go === 'distribution' ||
      button.dataset.go === 'events'
    ) {
      event.preventDefault();
      const go = button.dataset.go;
      if (go === 'events') {
        void this.go({ view: 'events' });
        return;
      }
      if (go === 'distribution') {
        void this.go({ view: 'distribution', product: 'stigmer' });
        return;
      }
      void this.go(go === 'collections' ? { view: 'collections' } : go === 'today' ? { view: 'today' } : go === 'people' ? { view: 'people' } : go === 'meetings' ? { view: 'meetings' } : go === 'asks' ? { view: 'asks' } : go === 'journal' ? { view: 'journal' } : { view: 'list', tab: this.tab, only: this.only, space: this.space });
      return;
    }
    const thread = this.target();
    switch (button.dataset.act) {
      case 'room-product': {
        const product = button.dataset.product;
        if (product === 'stigmer' || product === 'capsjump') void this.go({ view: 'distribution', product });
        break;
      }
      case 'platform': {
        const key = `${this.roomProduct}:${button.dataset.platform ?? ''}`;
        if (this.platformsOpen.has(key)) this.platformsOpen.delete(key);
        else this.platformsOpen.add(key);
        this.keepScroll = true;
        this.render();
        break;
      }
      case 'log-all':
        this.logAll = true;
        this.keepScroll = true;
        this.render();
        break;
      case 'only': {
        const status = button.dataset.only;
        if (this.route.view !== 'list' || (status !== 'received' && status !== 'act' && status !== 'discuss')) break;
        this.sel = null;
        void this.go({ view: 'list', tab: 'pending', only: this.only === status ? null : status, space: this.space });
        break;
      }
      case 'find':
        this.openFind();
        break;
      case 'journal-edit':
        this.startJournalEdit();
        break;
      case 'journal-cancel':
        if (this.route.view === 'entry') this.journalEdits.delete(this.route.key);
        this.render();
        break;
      case 'journal-reload':
        void this.reloadJournalEdit();
        break;
      case 'journal-jump':
        this.main.querySelector(`.j-story[data-story="${button.dataset.story ?? ''}"]`)?.scrollIntoView({ block: 'start' });
        break;
      case 'journal-change': {
        const key = button.dataset.key ?? '';
        const read = this.entries.get(key);
        this.answerOpen.add(key);
        if (!this.answerDrafts.has(key)) this.answerDrafts.set(key, read?.answers[read.answers.length - 1]?.body ?? '');
        this.keepScroll = true;
        this.render();
        const box = this.main.querySelector('#journal-answer');
        if (box instanceof HTMLTextAreaElement) box.focus();
        break;
      }
      case 'now-edit': {
        this.nowDraft = this.now?.text ?? '';
        this.keepScroll = true;
        this.render();
        const box = this.main.querySelector('#now-text');
        if (box instanceof HTMLInputElement) box.focus();
        break;
      }
      case 'now-cancel':
        this.nowDraft = null;
        this.keepScroll = true;
        this.render();
        break;
      case 'journal-keep': {
        const key = button.dataset.key ?? '';
        this.answerOpen.delete(key);
        this.answerDrafts.delete(key);
        this.keepScroll = true;
        this.render();
        break;
      }
      case 'new':
        this.openNew();
        break;
      case 'keys':
        this.openKeys();
        break;
      case 'more':
        this.openMore();
        break;
      case 'account':
        this.openAccount();
        break;
      case 'section':
        this.foldSection(button.dataset.section ?? '');
        break;
      case 'photo':
        this.photoProblem = '';
        this.openPhoto();
        break;
      case 'photo-choose': {
        const file = this.dialog.querySelector('#photo-file');
        if (file instanceof HTMLInputElement) file.click();
        break;
      }
      case 'photo-remove':
        void this.savePhoto(null);
        break;
      case 'meeting':
        if (thread && this.route.view === 'thread') this.openMeeting(thread);
        break;
      case 'remind': {
        const which = this.route.view === 'thread' ? thread : this.threads.get(Number(button.dataset.threadAct));
        if (which) this.openReminder(which);
        break;
      }
      case 'event-state':
      case 'event-who':
        this.toggleEventMenu(Number(button.dataset.n), button.dataset.act === 'event-who' ? 'who' : 'state');
        break;
      case 'event-set':
        if (this.eventMenu !== null) this.pickState(this.eventMenu.number, button.dataset.state ?? '');
        break;
      case 'event-answer':
        this.pickState(Number(button.dataset.n), button.dataset.state ?? '');
        break;
      case 'event-who-done':
        this.saveWho();
        break;
      case 'event-close':
        this.eventMenu = null;
        this.keepScroll = true;
        this.render();
        break;
      case 'events-tab':
        this.eventsTab = button.dataset.tab === 'past' ? 'past' : 'upcoming';
        this.eventsOpen = null;
        this.keepScroll = true;
        this.render();
        focusIn(this.main, `[data-act="events-tab"][data-tab="${this.eventsTab}"]`);
        break;
      case 'events-filter': {
        const which = button.dataset.filter;
        this.eventsFilter = which === 'apply' || which === 'in' ? which : 'all';
        this.eventsDay = null;
        this.keepScroll = true;
        this.render();
        focusIn(this.main, `[data-act="events-filter"][data-filter="${this.eventsFilter}"]`);
        break;
      }
      case 'events-day': {
        const day = button.dataset.day ?? null;
        this.eventsDay = this.eventsDay === day ? null : day;
        this.eventsFilter = 'all';
        this.keepScroll = true;
        this.render();
        focusIn(this.main, `[data-act="events-day"][data-day="${day}"]`);
        break;
      }
      case 'event-open':
        this.openEvent(Number(button.dataset.n));
        break;
      case 'event-mine':
        if (EV.isAnswer(button.dataset.state)) void this.answer(Number(button.dataset.n), button.dataset.state);
        break;
      case 'event-off':
        this.pickState(Number(button.dataset.n), 'skipped');
        break;
      case 'events-share':
        void this.openEventsShare();
        break;
      case 'remind-done':
      case 'remind-later': {
        const which = this.threads.get(Number(button.dataset.threadAct));
        if (!which) break;
        if (button.dataset.act === 'remind-done') void this.finishReminder(which);
        else this.toggleLater(which.number);
        break;
      }
      case 'later-day': {
        const which = this.laterOf === null ? undefined : this.threads.get(this.laterOf);
        if (which && button.dataset.day) void this.snoozeReminder(which, button.dataset.day);
        break;
      }
      case 'later-pick':
        if (this.laterOf !== null) this.toggleLater(this.laterOf, true);
        break;
      case 'remind-kind': {
        const draft = this.reminderDraft;
        const kind = button.dataset.kind;
        if (draft === null || (kind !== 'once' && kind !== 'repeat')) break;
        this.readReminder();
        draft.kind = kind;
        // Once can't be on a day gone by, so a repeat's start in the past turns into today.
        const today = todayIn(Date.now());
        if (kind === 'once' && draft.day < today) draft.day = today;
        this.renderReminder();
        break;
      }
      case 'remind-quick': {
        const draft = this.reminderDraft;
        const unit = button.dataset.unit;
        if (draft === null || (unit !== 'days' && unit !== 'weeks')) break;
        this.readReminder();
        draft.n = button.dataset.n ?? '1';
        draft.unit = unit;
        this.renderReminder();
        break;
      }
      case 'remind-clear':
        void this.clearReminder();
        break;
      case 'push':
        if (!this.member) void this.openPush();
        break;
      case 'push-on':
        void this.turnPushOn();
        break;
      case 'push-off':
        void this.turnPushOff();
        break;
      case 'push-test':
        void this.testPush();
        break;
      case 'meet-choose':
      case 'meet-unchoose':
      case 'meet-name':
      case 'meet-unname': {
        const draft = this.meetingDraft;
        if (draft === null) break;
        this.readMeeting();
        const act = button.dataset.act;
        if (act === 'meet-choose') draft.chosen.push(Number(button.dataset.person));
        if (act === 'meet-unchoose') draft.chosen = draft.chosen.filter((number) => number !== Number(button.dataset.id));
        if (act === 'meet-name' && draft.query.trim() !== '') draft.named.push(draft.query.trim());
        if (act === 'meet-unname') draft.named = draft.named.filter((_, i) => i !== Number(button.dataset.id));
        if (act === 'meet-choose' || act === 'meet-name') draft.query = '';
        this.redrawMeeting('meet-find');
        break;
      }
      case 'meet-clear':
        void this.clearMeeting();
        break;
      case 'close':
        this.closeOverlay();
        break;
      case 'share':
        if (thread) void this.openShare(thread);
        break;
      case 'share-remove':
        void this.removePerson(button.dataset.person ?? '');
        break;
      case 'public':
        if (thread && thread.source === 'self' && !this.member) void this.toggleLevel(thread, 'public');
        break;
      case 'feed':
        if (thread && thread.publicAt !== null && !this.member) void this.toggleLevel(thread, 'feed');
        break;
      case 'note-show':
      case 'note-drop':
        if (thread && !this.member && button.dataset.note) void this.judgeNote(thread, button.dataset.note, button.dataset.act === 'note-show' ? 'show' : 'drop');
        break;
      case 'keep': {
        const kept = this.target();
        if (kept && !this.member) this.openKeep(kept);
        break;
      }
      case 'keep-pick':
        void this.pickKeep(Number(button.dataset.index));
        break;
      case 'collection-new':
        this.openCollectionEditor({ number: null, name: '', description: '' });
        break;
      case 'collection-new-named':
        this.openCollectionEditor({ number: null, name: this.room.words.trim(), description: '' });
        break;
      case 'collection-edit':
        if (this.collection) this.openCollectionEditor({ number: this.collection.collection.number, name: this.collection.collection.name, description: this.collection.collection.description ?? '' });
        break;
      case 'collection-pin':
        void this.togglePin(Number(button.dataset.number));
        break;
      case 'collections-more':
        void this.loadRoom(true);
        break;
      case 'collection-delete':
        this.openDeleteCollection();
        break;
      case 'collection-delete-confirm':
        void this.deleteCollection();
        break;
      case 'collection-share':
        void this.openCollectionShare();
        break;
      case 'collection-public':
        void this.toggleCollectionPublic();
        break;
      case 'collection-copy-link': {
        const key = this.collection?.collection.shareKey;
        if (key) {
          navigator.clipboard.writeText(`${location.origin}${COLLECTIONS_PATH}/${key}`).then(
            () => this.say('Copied the link.', null),
            () => this.say("Couldn't copy the link.", null),
          );
        }
        break;
      }
      case 'cshare-remove':
        void this.removeCollectionPerson(button.dataset.person ?? '');
        break;
      case 'kept-more':
        if (this.collection) void this.loadCollection(this.collection.collection.number, { more: true });
        break;
      case 'kept-more-closed':
        if (this.collection) void this.loadCollection(this.collection.collection.number, { moreClosed: true });
        break;
      case 'kept-closed':
        this.keptClosedOpen = !this.keptClosedOpen;
        this.drawKept();
        focusIn(this.main, '[data-act="kept-closed"]');
        break;
      case 'kept-filter': {
        const which = button.dataset.filter;
        this.keptFilter = which === 'open' || which === 'done' ? which : null;
        if (this.collection) void this.loadCollection(this.collection.collection.number);
        break;
      }
      case 'kept-add-focus': {
        const box = this.main.querySelector('#kept-add');
        if (box instanceof HTMLInputElement) box.focus();
        break;
      }
      case 'kept-add': {
        const number = Number(button.dataset.number);
        const shown = this.collection;
        if (!shown) break;
        this.addWords = '';
        this.addFound = [];
        const box = this.main.querySelector('#kept-add');
        if (box instanceof HTMLInputElement) box.value = '';
        this.toggleKept(number, shown.collection.number, shown.collection.name, true).catch((error) => this.fail(error, "The thread wasn't added."));
        break;
      }
      case 'kept-menu':
        this.openKeptMenu(Number(button.dataset.number));
        break;
      case 'kept-top':
      case 'kept-bottom': {
        const number = this.keptMenu;
        const count = this.collection?.count ?? 0;
        this.closeOverlay();
        if (number !== null) void this.moveKeptToNth(number, button.dataset.act === 'kept-top' ? 1 : count);
        break;
      }
      case 'kept-out':
        void this.takeOutKept();
        break;
      case 'rule-edit':
        this.ruleDraft = this.collection?.collection.rule ?? '';
        this.keepScroll = true;
        this.render();
        focusIn(this.main, '#rule-text');
        break;
      case 'rule-cancel':
        this.ruleDraft = null;
        this.keepScroll = true;
        this.render();
        break;
      case 'rule-stop':
        if (this.collection) void this.setRule(this.collection.collection, null);
        break;
      case 'people-fold':
        this.peopleFold = !this.peopleFold;
        this.keepScroll = true;
        this.render();
        break;
      case 'person-note':
        // A link in his notes opens; anywhere else on them starts writing.
        if (!target.closest('a')) this.startPersonEdit('note');
        break;
      case 'person-rename':
        this.startPersonEdit('name');
        break;
      case 'contact-add':
        this.startContact(null);
        break;
      case 'contact-change':
        this.startContact(button.dataset.kind ?? null);
        break;
      case 'contact-remove': {
        const kind = button.dataset.kind;
        if (isContactKind(kind)) void this.saveContact(kind);
        break;
      }
      case 'contact-cancel':
        this.contactDraft = null;
        this.contactProblem = null;
        this.keepScroll = true;
        this.render();
        break;
      case 'note-peek': {
        const id = button.dataset.note ?? '';
        if (this.notesOpened.has(id)) this.notesOpened.delete(id);
        else this.notesOpened.add(id);
        this.keepScroll = true;
        this.render();
        break;
      }
      case 'audience':
        this.audience = button.dataset.audience === 'owner' ? 'owner' : button.dataset.audience === 'public' ? 'public' : 'thread';
        this.keepScroll = true;
        this.render();
        focusIn(this.main, '#comment-text');
        break;
      case 'undo':
        void this.runUndo();
        break;
      case 'act':
      case 'discuss':
      case 'done':
      case 'reopen':
        if (thread) void this.makeMove(thread, { action: button.dataset.act });
        break;
      case 'drop':
        if (thread) this.openDrop(thread);
        break;
      case 'drop-why': {
        const pick = REASONS[Number(button.dataset.reason)];
        if (thread && pick) void this.makeMove(thread, { action: 'drop', reason: pick.reason });
        break;
      }
      case 'space-to':
        if (thread && button.dataset.space && button.dataset.space !== thread.space) void this.makeMove(thread, { action: 'space', space: button.dataset.space });
        else this.closeOverlay();
        break;
      case 'prev':
      case 'next':
        this.step(button.dataset.act === 'next' ? 1 : -1);
        break;
      case 'back':
        this.back();
        break;
      case 'edit':
        if (thread) this.startEdit(thread);
        break;
      case 'edit-cancel':
        this.editing = null;
        this.render();
        break;
      case 'edit-view':
        this.readEditor();
        this.editPreview = button.dataset.view === 'preview';
        this.render();
        break;
      case 'reply':
        if (thread) this.startReply(thread);
        break;
      case 'reply-close':
        this.reply = null;
        this.keepScroll = true;
        this.render();
        break;
      case 'reply-copy': {
        const draft = this.reply;
        if (draft) {
          navigator.clipboard.writeText(`To: ${draft.to}\nSubject: ${draft.subject}\n\n${draft.body}`).then(
            () => this.say('Copied the reply', null),
            () => this.say("Couldn't copy. Select the text instead.", null),
          );
        }
        break;
      }
      case 'reply-opened':
        // The link opens Gmail itself; the move only marks that he opened it.
        if (thread) void this.makeMove(thread, { action: 'reply-opened' });
        break;
      case 'ask-copy': {
        const slug = button.dataset.slug ?? '';
        navigator.clipboard.writeText(askLink(location.origin, slug)).then(
          () => this.say(`Copied ${askShown(location.origin, slug)}`, null),
          () => this.say("Couldn't copy the link.", null),
        );
        break;
      }
      case 'ask-open':
      case 'ask-close':
        void this.changeAsk(Number(button.dataset.number), button.dataset.act === 'ask-open' ? 'open' : 'close');
        break;
      case 'ask-read':
        void this.markRead(Number(button.dataset.number));
        break;
      case 'answered-all':
      case 'answered-less':
        this.answeredAll = button.dataset.act === 'answered-all';
        this.answeredQuery = '';
        this.keepScroll = true;
        this.render();
        if (this.answeredAll) focusIn(this.main, '#answered-find');
        break;
      case 'copy-link':
        if (thread) {
          navigator.clipboard.writeText(`${location.origin}${linkOf(thread)}`).then(
            () => this.say(`Copied ${linkShown(location.origin, linkOf(thread))}`, null),
            () => this.say("Couldn't copy the link.", null),
          );
        }
        break;
      case 'before': {
        const id = Number(button.dataset.event);
        if (this.opened.has(id)) this.opened.delete(id);
        else this.opened.add(id);
        this.keepScroll = true;
        this.render();
        break;
      }
      case 'comment-view':
        this.commentPreview = button.dataset.view === 'preview';
        this.keepScroll = true;
        this.render();
        break;
      case 'new-view':
        this.readNew();
        this.newPreview = button.dataset.view === 'preview';
        this.renderNew();
        break;
      case 'found':
        this.runFound(Number(button.dataset.index));
        break;
      case 'page-full':
        if (this.pageFull) this.showThread();
        else this.showFull();
        break;
      case 'page-present':
        void this.present(button);
        break;
      case 'discussions':
        this.openDiscussion('all');
        break;
      case 'reply-open':
        this.replyingTo = button.dataset.id ?? null;
        if (this.shown && placesOf(this.shown.comments).words.some((said) => said.id === this.replyingTo)) this.activeDisc = this.replyingTo;
        this.keepScroll = true;
        this.render();
        focusIn(this.overlay === 'discussion' ? this.dialog : this.main, '#reply-text');
        break;
      case 'reply-cancel':
        this.replyingTo = null;
        this.keepScroll = true;
        this.render();
        break;
      case 'words-cancel':
        this.wordsDraft = null;
        this.wordsText = '';
        if (this.overlay === 'discussion') this.closeOverlay();
        this.keepScroll = true;
        this.render();
        break;
      case 'disc-show':
        this.showDisc(button.dataset.id ?? '');
        break;
      case 'answer-show':
        this.showAnswer(button.dataset.q ?? '');
        break;
      case 'page-versions':
        if (thread && this.shown?.page) this.openVersions(thread, this.shown.page);
        break;
      case 'page-version':
        if (thread) {
          this.pageVersions.set(thread.number, Number(button.dataset.version));
          this.closeOverlay();
          this.keepScroll = true;
          this.render();
        }
        break;
    }
  }

  /**
   * A click in the public view: its page's bar, its versions, and the note form's Send another. Links (a thread's
   * number in the text among them) are left to the browser, which loads that address as a page of its own.
   * @param {Element} target
   */
  onPublicClick(target) {
    const button = target.closest('[data-act]');
    const shown = this.publicShown;
    if (!(button instanceof HTMLElement) || shown === null) return;
    switch (button.dataset.act) {
      case 'page-full':
        if (this.pageFull) this.showThread();
        else this.showFull();
        break;
      case 'page-present':
        void this.present(button);
        break;
      case 'visitor-name':
        this.takeVisitorName();
        if (this.visitor.name === '') {
          this.visitor = { ...this.visitor, missing: true };
          this.renderPublic();
          focusIn(this.pubDoc, '#visitor-name');
        } else this.renderPublic();
        break;
      case 'visitor-rename':
        this.visitor = { ...this.visitor, naming: true };
        this.renderPublic();
        focusIn(this.pubDoc, '#visitor-name');
        break;
      case 'public-versions':
        if (shown.page) {
          const page = shown.page;
          const current = this.pageVersions.get(shown.thread.number) ?? page.version;
          const picks = [...page.versions].reverse().map((one) =>
            el('button', { type: 'button', class: 't-pick', 'data-act': 'public-version', 'data-version': String(one.version), ...(one.version === current ? { 'aria-current': 'true' } : {}) }, [
              `Version ${one.version} · ${day(one.savedAt)}`,
              ...(one.version === page.version ? [el('span', { class: 't-chip' }, ['newest'])] : []),
            ]),
          );
          this.openOverlay('versions', `Versions of #${shown.thread.number}'s page`, 'narrow', [this.sheetHead('Versions'), el('div', { class: 't-sheet-body' }, [el('div', { class: 't-pick-list' }, picks)])]);
        }
        break;
      case 'public-version':
        this.pageVersions.set(shown.thread.number, Number(button.dataset.version));
        this.closeOverlay();
        this.renderPublic();
        break;
      case 'close':
        this.closeOverlay();
        break;
      case 'note-again':
        this.note = { ...this.note, sent: false };
        this.renderNote();
        focusIn(this.pubDoc, '#note-body');
        break;
    }
  }

  /** @param {Event} event */
  onInput(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    if (target.id === 'find-words' && target instanceof HTMLInputElement) this.findFor(target.value);
    else if (target.id === 'keep-find' && target instanceof HTMLInputElement) this.findKeep(target.value);
    else if (target.id === 'kept-add' && target instanceof HTMLInputElement) this.findToAdd(target.value);
    else if (target.id === 'collections-find' && target instanceof HTMLInputElement) {
      // The list alone is drawn again when the server answers, so the box keeps its focus and its cursor.
      this.room.words = target.value;
      clearTimeout(this.roomTimer);
      this.roomTimer = setTimeout(() => void this.loadRoom(), SEARCH_WAIT_MS);
    } else if (target.id === 'kept-find' && target instanceof HTMLInputElement) {
      this.keptWords = target.value;
      clearTimeout(this.keptTimer);
      const number = this.collection?.collection.number;
      if (number !== undefined) this.keptTimer = setTimeout(() => void this.loadCollection(number), SEARCH_WAIT_MS);
    }
    else if (target.id === 'answered-find' && target instanceof HTMLInputElement) {
      // Only the list is drawn again, so the box keeps its focus and its cursor.
      this.answeredQuery = target.value;
      const ask = this.shown ? askOf(this.shown.thread) : null;
      if (ask && this.shown) this.main.querySelector('[data-answered-list]')?.replaceChildren(...this.answeredRows(this.shown.answeredBy ?? [], ask.state));
    } else if ((target.id === 'ask-name' || target.id === 'ask-email') && target instanceof HTMLInputElement) this.takeAskFields();
    else if (target.id === 'comment-text' && target instanceof HTMLTextAreaElement && this.shown) this.drafts.set(this.shown.thread.number, target.value);
    else if (target.id === 'words-text' && target instanceof HTMLTextAreaElement) this.wordsText = target.value;
    else if (target.id === 'reply-text' && target instanceof HTMLTextAreaElement && this.replyingTo !== null) this.replyDrafts.set(this.replyingTo, target.value);
    else if (target.id.startsWith('edit-') && this.editing && this.shown) {
      this.readEditor();
      this.main.querySelector('#edit-preview')?.replaceChildren(...this.editorPreview(this.shown.thread, this.editing));
    } else if (target.id.startsWith('new-')) this.readNew();
    else if (target.id.startsWith('remind-') && this.reminderDraft !== null) this.readReminder();
    else if (target.id.startsWith('meet-') && this.meetingDraft !== null) {
      const timed = this.meetingDraft.time !== '';
      this.readMeeting();
      // The line under the time says whose zone it is in only once there is a time; the picker follows the name typed.
      if (target.id === 'meet-find' || (target.id === 'meet-time' && timed !== (this.meetingDraft.time !== ''))) this.redrawMeeting();
    }
    else if (target.id.startsWith('share-')) this.readShare();
    else if (target.id.startsWith('cshare-')) this.readCollectionShare();
    else if (target.id === 'person-note' && target instanceof HTMLTextAreaElement) this.personDraft = target.value;
    else if (target.id === 'journal-edit' && target instanceof HTMLTextAreaElement && this.route.view === 'entry') {
      const editing = this.journalEdits.get(this.route.key);
      if (editing !== undefined) editing.text = target.value;
    }
    else if (target.id === 'journal-answer' && target instanceof HTMLTextAreaElement) this.answerDrafts.set(target.dataset.key ?? '', target.value);
    else if (target.id === 'now-text' && target instanceof HTMLInputElement) this.nowDraft = target.value;
    else if (target.id === 'person-email' && target instanceof HTMLInputElement) {
      this.personAddress = target.value;
      this.personProblem = null;
    }
    else if (target.id === 'contact-value' && target instanceof HTMLInputElement && this.contactDraft !== null) {
      this.contactDraft = { ...this.contactDraft, value: target.value };
      this.contactProblem = null;
    }
    else if (target.id.startsWith('note-')) {
      this.readNote();
      prepareBotCheck();
      const count = this.pubDoc.querySelector('[data-note-count]');
      if (count) count.textContent = `${this.note.body.trim().length} / ${MAX_NOTE}`;
    }
  }

  /** @param {Event} event */
  onChange(event) {
    const target = event.target;
    if (target instanceof HTMLInputElement && target.dataset.change === 'photo') {
      // A chosen file, never none: taking his photo down is Remove's alone.
      const file = target.files?.[0];
      if (file) void this.savePhoto(file);
      return;
    }
    if (target instanceof HTMLSelectElement && target.id === 'contact-kind' && this.contactDraft !== null && isContactKind(target.value)) {
      this.contactDraft = { ...this.contactDraft, kind: target.value };
      this.contactProblem = null;
      this.keepScroll = true;
      this.render();
      focusIn(this.main, '#contact-value');
      return;
    }
    if (target instanceof HTMLSelectElement && target.dataset.change === 'event-person') {
      const state = target.value;
      void this.answer(Number(target.dataset.n), EV.isAnswer(state) ? state : null, Number(target.dataset.person));
      return;
    }
    if (target instanceof HTMLSelectElement && target.dataset.change === 'space') {
      const thread = this.target();
      if (thread && target.value !== '' && target.value !== thread.space) void this.makeMove(thread, { action: 'space', space: target.value });
    }
  }

  /** @param {SubmitEvent} event */
  onSubmit(event) {
    const form = event.target;
    if (!(form instanceof HTMLFormElement)) return;
    event.preventDefault();
    this.submit(form.dataset.submit ?? '');
  }

  /** @param {string} kind */
  submit(kind) {
    const thread = this.shown?.thread;
    if (kind === 'comment' && thread) void this.sendComment(thread);
    if (kind === 'words' && thread) void this.sendWords(thread);
    if (kind === 'reply' && thread) void this.sendReply(thread);
    if (kind === 'edit' && thread) void this.saveEdit(thread);
    if (kind === 'new') void this.saveNew();
    if (kind === 'meeting') void this.saveMeeting();
    if (kind === 'reminder') void this.saveReminder();
    if (kind === 'event-new') this.addNamedGoer();
    if (kind === 'later') {
      const box = this.main.querySelector('#later-day');
      const thread = this.laterOf === null ? undefined : this.threads.get(this.laterOf);
      if (box instanceof HTMLInputElement && thread && box.value !== '') void this.snoozeReminder(thread, box.value);
    }
    if (kind === 'invite') void this.sendInvite();
    if (kind === 'note') void this.sendNote();
    if (kind === 'person-note') void this.savePersonNote();
    if (kind === 'person-name') void this.savePersonName();
    if (kind === 'person-email') void this.savePersonEmail();
    if (kind === 'contact') void this.saveContact(null);
    if (kind === 'journal-edit') void this.saveJournalEdit();
    if (kind === 'now') void this.saveNowLine();
    if (kind === 'collection') void this.saveCollectionDraft();
    if (kind === 'cshare') void this.sendCollectionInvite();
    if (kind === 'rule') void this.saveRule();
    if (kind === 'kept-place') {
      const box = this.dialog.querySelector('#kept-place');
      const number = this.keptMenu;
      const count = this.collection?.count ?? 0;
      const to = box instanceof HTMLInputElement ? Math.max(1, Math.min(count, Math.round(Number(box.value)) || 1)) : 1;
      this.closeOverlay();
      if (number !== null) void this.moveKeptToNth(number, to);
    }
    if (kind === 'journal-answer') {
      const box = this.main.querySelector('#journal-answer');
      if (box instanceof HTMLTextAreaElement) void this.saveJournalAnswer(box.dataset.key ?? '');
    }
  }

  /** @param {KeyboardEvent} event */
  onKey(event) {
    if (this.route.view === 'public-collection') {
      this.onPublicCollectionKey(event);
      return;
    }
    if (!this.pub.hidden) {
      if (event.key === 'Enter' && event.target instanceof HTMLInputElement && event.target.id === 'visitor-name') {
        event.preventDefault();
        this.takeVisitorName();
        this.renderPublic();
        return;
      }
      const form = event.target instanceof Element ? event.target.closest('form[data-submit="note"]') : null;
      if ((event.metaKey || event.ctrlKey) && event.key === 'Enter' && form) {
        event.preventDefault();
        void this.sendNote();
        return;
      }
      // Esc leaves a full-screen page for its thread, as Thread does, unless a box of the visitor's own has the key.
      // A key pressed inside the page is the page's and never arrives here (site/app/keys.js).
      const naming = event.target instanceof HTMLInputElement && event.target.id === 'visitor-name';
      if (event.key === 'Escape' && this.pageFull && this.publicShown?.page && !naming && !form) {
        event.preventDefault();
        this.showThread();
      }
      return;
    }
    if (!this.loaded || !this.lost.hidden) return;
    const target = event.target;
    const typing = typingIn(target);
    const command = commandFor(event);

    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      const form = target instanceof Element ? target.closest('form[data-submit]') : null;
      if (form instanceof HTMLFormElement) {
        event.preventDefault();
        this.submit(form.dataset.submit ?? '');
      }
      return;
    }
    if (command === 'find') {
      event.preventDefault();
      this.openFind();
      return;
    }
    if (this.overlay !== null) {
      this.onOverlayKey(event, typing);
      return;
    }
    // An event's picker: Esc closes it, and on the state picker 1 to 6 pick a state.
    if (this.eventMenu !== null && !event.metaKey && !event.ctrlKey && !event.altKey) {
      if (event.key === 'Escape') {
        event.preventDefault();
        this.eventMenu = null;
        this.keepScroll = true;
        this.render();
        return;
      }
      if (!typing && this.eventMenu.kind === 'state' && /^[1-6]$/.test(event.key)) {
        event.preventDefault();
        this.pickState(this.eventMenu.number, EV.STATES[Number(event.key) - 1] ?? '');
        return;
      }
    }
    // In the Events room, S picks the selected event's state and G who goes; nothing there is shared by a key.
    if (this.route.view === 'events' && !this.member && !typing && !event.metaKey && !event.ctrlKey && !event.altKey && this.sel !== null && (event.key === 's' || event.key === 'g')) {
      if (this.threads.get(this.sel)?.event) {
        event.preventDefault();
        this.toggleEventMenu(this.sel, event.key === 's' ? 'state' : 'who');
      }
      return;
    }
    // Later's menu: 1 tomorrow, 2 next Monday, 3 pick a day; Esc closes it.
    if (this.laterOf !== null && !event.metaKey && !event.ctrlKey && !event.altKey) {
      const open = this.threads.get(this.laterOf);
      if (event.key === 'Escape' && !typing) {
        event.preventDefault();
        this.toggleLater(this.laterOf);
        return;
      }
      if (!typing && open && /^[123]$/.test(event.key)) {
        event.preventDefault();
        const { tomorrow, monday } = laterDays(todayIn(Date.now()));
        if (event.key === '3') this.toggleLater(open.number, true);
        else void this.snoozeReminder(open, event.key === '1' ? tomorrow : monday);
        return;
      }
    }
    // A kept thread's row with the focus: ⌥↑ and ⌥↓ move it one place, with ⇧ to the top or the bottom; ↵ opens it.
    const kept = target instanceof HTMLElement && target.classList.contains('t-row-kept') ? target : null;
    if (kept && event.altKey && !event.metaKey && !event.ctrlKey && (event.key === 'ArrowUp' || event.key === 'ArrowDown')) {
      event.preventDefault();
      if (!this.collection || !this.keptInOrder()) return;
      const number = Number(kept.dataset.kept);
      const nth = this.collection.threads.findIndex((thread) => thread.number === number) + 1;
      if (nth === 0) return;
      const to = movedTo(nth, this.collection.count, event.key === 'ArrowUp' ? 'up' : 'down', event.shiftKey);
      if (to !== null) void this.moveKeptToNth(number, to, true);
      return;
    }
    if (kept && event.key === 'Enter') {
      event.preventDefault();
      const link = kept.querySelector('a[data-thread]');
      if (link instanceof HTMLElement) link.click();
      return;
    }
    if (event.key === 'Enter' && target instanceof HTMLInputElement && target.id === 'kept-add') {
      // Enter in the add box adds the first thread it found.
      event.preventDefault();
      const first = this.main.querySelector('[data-kept-add-list] .t-picker-item');
      if (first instanceof HTMLElement) first.click();
      return;
    }
    if (event.key === 'Escape' && this.personEdit === 'name') {
      event.preventDefault();
      this.personEdit = null;
      this.keepScroll = true;
      this.render();
      return;
    }
    if ((event.key === 'Enter' || event.key === ' ') && target instanceof HTMLElement && target.dataset.act === 'person-note') {
      event.preventDefault();
      this.startPersonEdit('note');
      return;
    }
    if (event.key === 'Escape') {
      if (this.wordsDraft !== null || this.replyingTo !== null) {
        event.preventDefault();
        this.wordsDraft = null;
        this.replyingTo = null;
        this.keepScroll = true;
        this.render();
      } else if (this.pageFull) {
        event.preventDefault();
        this.showThread();
      } else if (this.editing) {
        event.preventDefault();
        this.editing = null;
        this.render();
      } else if (this.reply) {
        event.preventDefault();
        this.reply = null;
        this.keepScroll = true;
        this.render();
      } else if (typing && target instanceof HTMLElement) target.blur();
      // From an edit, Esc goes back to the journal and keeps the words: the edit opens again where he left it.
      else if (this.route.view === 'thread' || this.route.view === 'person' || this.route.view === 'entry' || this.route.view === 'storyline' || this.route.view === 'storylines' || this.route.view === 'collection') {
        event.preventDefault();
        this.back();
      }
      return;
    }
    if (typing || command === null) return;
    if (command === 'open' && target instanceof Element && target.closest('button, a, summary')) return;
    event.preventDefault();
    this.run(command);
  }

  /**
   * Keys while a dialog is open: its own picks by number, and in ⌘K the arrows and Enter.
   * @param {KeyboardEvent} event
   * @param {boolean} typing
   */
  onOverlayKey(event, typing) {
    if (this.overlay === 'keep' && event.target instanceof HTMLInputElement && event.target.id === 'keep-find' && this.keep !== null) {
      const count = this.keepItems().length;
      if ((event.key === 'ArrowDown' || event.key === 'ArrowUp') && count > 0) {
        event.preventDefault();
        this.keep.sel = (this.keep.sel + (event.key === 'ArrowDown' ? 1 : -1) + count) % count;
        this.drawKeep();
        this.dialog.querySelector(`#keep-${this.keep.sel}`)?.scrollIntoView({ block: 'nearest' });
      } else if (event.key === 'Enter') {
        event.preventDefault();
        void this.pickKeep(this.keep.sel);
      }
      return;
    }
    if (this.overlay === 'meeting' && event.key === 'Enter' && event.target instanceof HTMLInputElement && event.target.id === 'meet-find') {
      // Enter in the people box picks the first match, or adds the name typed as someone new.
      event.preventDefault();
      const first = this.dialog.querySelector('.t-picker-item');
      if (first instanceof HTMLElement) first.click();
      return;
    }
    if (this.overlay === 'find' && event.target instanceof HTMLInputElement && event.target.id === 'find-words') {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        this.moveFound(event.key === 'ArrowDown' ? 1 : -1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        const words = event.target.value.trim();
        if (this.found.length > 0) this.runFound(this.foundSel);
        else if (words !== '') this.openNew({ title: words });
      }
      return;
    }
    if (typing || event.metaKey || event.ctrlKey || event.altKey) return;
    const thread = this.target();
    if (this.overlay === 'drop' && /^[1-4]$/.test(event.key)) {
      const pick = REASONS[Number(event.key) - 1];
      event.preventDefault();
      if (thread && pick) void this.makeMove(thread, { action: 'drop', reason: pick.reason });
    } else if (this.overlay === 'space' && /^[1-5]$/.test(event.key)) {
      const space = SPACES[Number(event.key) - 1];
      event.preventDefault();
      if (thread && space && space.slug !== thread.space) void this.makeMove(thread, { action: 'space', space: space.slug });
      else this.closeOverlay();
    }
  }

  /** @param {Command} command */
  run(command) {
    if (this.member && !MEMBER_COMMANDS.has(command)) return;
    const thread = this.target();
    const status = thread?.status;
    switch (command) {
      case 'next':
        this.step(1);
        break;
      case 'prev':
        this.step(-1);
        break;
      case 'open':
        if (this.route.view !== 'thread' && !this.inJournal() && this.sel !== null) this.openThread(this.sel);
        break;
      case 'back':
        if (this.route.view === 'thread' || this.route.view === 'person' || this.route.view === 'entry' || this.route.view === 'storyline' || this.route.view === 'storylines' || this.route.view === 'collection') this.back();
        break;
      case 'keep':
        if (this.route.view === 'collection') focusIn(this.main, '#kept-add');
        else if (thread) this.openKeep(thread);
        break;
      case 'search': {
        const box = this.main.querySelector('#collections-find, #kept-find') ?? this.main.querySelector('#kept-add');
        if (box instanceof HTMLInputElement) {
          box.focus();
          box.select();
        }
        break;
      }
      case 'tab-pending':
      case 'tab-done': {
        const tab = command.slice(4);
        if (isTab(tab)) {
          this.sel = null;
          void this.go({ view: 'list', tab, only: null, space: this.space });
        }
        break;
      }
      case 'find':
        this.openFind();
        break;
      case 'act':
      case 'discuss':
        if (thread && status === 'received') void this.makeMove(thread, { action: command });
        break;
      case 'drop':
        if (thread && isOpen(thread)) this.openDrop(thread);
        break;
      case 'done':
        // On Today a row under Due is its reminder's: E marks this time done and never moves the thread.
        if (thread && this.route.view === 'today' && this.due().some((one) => one.number === thread.number)) void this.finishReminder(thread);
        else if (thread && (status === 'act' || status === 'discuss' || status === 'filed')) void this.makeMove(thread, { action: 'done' });
        break;
      case 'remind':
        if (thread && (this.route.view === 'thread' || this.route.view === 'today' || this.route.view === 'list')) this.openReminder(thread);
        break;
      case 'later':
        if (thread?.reminder && isDue(thread.reminder, thread.status, todayIn(Date.now())) && (this.route.view === 'thread' || this.route.view === 'today')) this.toggleLater(thread.number);
        break;
      case 'reopen':
        if (thread && (status === 'done' || status === 'dropped')) void this.makeMove(thread, { action: 'reopen' });
        break;
      case 'space':
        if (thread) this.openSpace(thread);
        break;
      case 'undo':
        void this.runUndo();
        break;
      case 'comment': {
        if (this.route.view !== 'thread') break;
        this.commentPreview = false;
        this.keepScroll = true;
        this.render();
        const box = this.main.querySelector('#comment-text');
        if (box instanceof HTMLTextAreaElement) {
          box.focus();
          box.scrollIntoView({ block: 'center' });
        }
        break;
      }
      case 'edit':
        if (this.route.view === 'thread' && thread) this.startEdit(thread);
        if (this.route.view === 'person') this.startPersonEdit('name');
        if (this.route.view === 'entry') this.startJournalEdit();
        if (this.route.view === 'collection' && this.collection) {
          const shown = this.collection.collection;
          this.openCollectionEditor({ number: shown.number, name: shown.name, description: shown.description ?? '' });
        }
        break;
      case 'reply':
        if (this.route.view === 'thread' && thread && canReply(thread)) this.startReply(thread);
        break;
      case 'new':
        this.openNew();
        break;
      case 'share':
        if (this.route.view === 'thread' && thread) void this.openShare(thread);
        if (this.route.view === 'collection') void this.openCollectionShare();
        break;
      case 'meeting':
        if (this.route.view === 'thread' && thread) this.openMeeting(thread);
        break;
      case 'keys':
        this.openKeys();
        break;
    }
  }
}

/** Whether this device has signed in to the threads before; storage may be off, which reads as no. */
function signedInBefore() {
  try {
    return localStorage.getItem(SIGNED_IN_KEY) === '1';
  } catch {
    return false;
  }
}

/** The menu's sections this browser folded; storage may be off, which reads as none. */
function keptFolded() {
  try {
    return readFolded(localStorage.getItem(FOLDED_KEY));
  } catch {
    return [];
  }
}

/** Keeps the menu's folded sections in this browser. @param {readonly string[]} folded */
function keepFolded(folded) {
  try {
    localStorage.setItem(FOLDED_KEY, JSON.stringify(folded));
  } catch {
    // Storage may be off; the sections then open again on the next visit.
  }
}

function rememberSignedIn() {
  try {
    localStorage.setItem(SIGNED_IN_KEY, '1');
  } catch {
    // Storage may be off; the page then shows no "Sign in" when signed out, as for a stranger.
  }
}

/** Whether two public addresses name a thread the same way. @param {PublicAddress | null} a @param {PublicAddress} b */
function sameAddress(a, b) {
  if (a === null) return false;
  return 'shareKey' in a ? 'shareKey' in b && a.shareKey === b.shareKey : 'number' in b && a.number === b.number;
}

/**
 * Who answers a public page from this browser, as it kept them: their name and key, or a fresh key when it kept none
 * (or keeps nothing at all, when the key lasts this visit only, which `kept` says).
 * @returns {Visitor}
 */
function readVisitor() {
  /** @type {unknown} */
  let kept = null;
  let works = true;
  try {
    kept = JSON.parse(localStorage.getItem(VISITOR_KEY) ?? 'null');
  } catch {
    works = false;
  }
  if (typeof kept === 'object' && kept !== null && 'key' in kept && 'name' in kept && typeof kept.key === 'string' && VISITOR_KEY_SHAPE.test(kept.key) && typeof kept.name === 'string') {
    const name = kept.name.trim().slice(0, MAX_VISITOR_NAME);
    return { name, key: kept.key, kept: true, naming: name === '', missing: false };
  }
  const bytes = crypto.getRandomValues(new Uint8Array(32));
  const key = [...bytes].map((byte) => byte.toString(16).padStart(2, '0')).join('');
  return { name: '', key, kept: works && keepVisitor('', key), naming: true, missing: false };
}

/** Keeps a visitor's name and key in this browser, and says whether it could. @param {string} name @param {string} key */
function keepVisitor(name, key) {
  try {
    localStorage.setItem(VISITOR_KEY, JSON.stringify({ name, key }));
    return true;
  } catch {
    return false;
  }
}

void new Threads().start();
