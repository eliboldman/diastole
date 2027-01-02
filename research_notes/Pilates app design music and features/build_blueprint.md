# Build blueprint: a web app first, for one founder or a small team (2 January 2027)

**Tags:** [P] page, package or registry record opened. [S] search extract only. [I] my inference or design judgment. [T] my own simulation. [N] earlier project notes. Prices are US list prices before tax.

**Nothing here was run on an iPhone.** Most vendor sites (Supabase, PowerSync, Dexie, Stripe, Paddle, WebKit, MDN) were blocked from this session, so their facts are [S]. Recheck every [S] price before paying.

## 1. Verdict

**Build a static web app that saves every change on the phone first, then sends it to one Postgres database as a small, permanent log entry.**

| Part | Choose | Runner-up |
|---|---|---|
| App | React, TypeScript, Vite, installable web app | Next.js |
| Storage on the phone | IndexedDB through Dexie (the free library) | SQLite in the browser |
| Sync | **Our own small operation log**, one person's devices only | **PowerSync** |
| Server | Supabase: Postgres, sign-in, a few server functions | Cloudflare Workers and D1 |
| Hosting | Cloudflare static hosting | Vercel |
| Payments | **Paddle** | Stripe Managed Payments |
| Import | Plain code first. AI only for lines it can't read, and for photos | Code only |
| iPhone app later | Capacitor shell, plus small Swift parts for Watch and Live Activity | Full Swift app |

**Confidence:** high on saving locally first and on the payment arithmetic; medium-high on the log; medium on Supabase; low on iPhone behaviour until section 11 is done.

### What surprised me

| Finding | What it changes |
|---|---|
| **Lemon Squeezy is closing.** New sign-ups ended 16 November 2026 and payments stop on 31 March 2027 ([TechStartups](https://techstartups.com/2026/11/16/stripe-shuts-down-lemon-squeezy-just-two-years-after-acquisition-giving-businesses-until-march-2027-to-migrate)) [S] | Rule it out |
| **Paddle costs less than Stripe's equivalent service** at our likely prices: $6.95 against $9.46 on a $129 sale | Paddle first |
| **An open WebKit report says saving can hang for good** in an installed iPhone web app after someone accepts push notifications ([bug 315804](https://bugs.webkit.org/show_bug.cgi?id=315804), filed 28 May 2026, last seen as NEW) [S] | **No web push in version 1.** Use calendar files and email |
| **No sync product gives us "keep both versions and ask later" ready-made.** Most settle clashes by a fixed rule, or leave them to us | We write the hard part either way |
| **Two edits that merge cleanly can still be wrong.** The laptop swaps an exercise while the phone changes its springs: a simple merge puts the old springs on the new exercise | A swap must create a new item (section 5) |
| **AI reading can't be made free of invented numbers.** What we can guarantee is that no AI-read number ever *looks confirmed* | The import rule in section 6 |
| Saving whole classes with "last one wins" lost the first device's edit in **16 of 16** test clashes [T] | Forbid it in the instructions given to AI coding tools |

## 2. Sync options compared

Versions and licences come from the npm registry, 2 January 2027 [P]. A licence there covers the client package, not always the server.

| Option | Licence, latest release | Price | Offline edits | How clashes are settled | Fit |
|---|---|---|---|---|---|
| **IndexedDB + own log**, using Dexie | Apache-2.0; 4.4.7, Oct 2026; published since 2014 | Free library | Yes | We decide and can test it | **Choose** |
| **PowerSync** | Client Apache-2.0; 2.7.2, Dec 2026. Server is source-available, [converting after two years](https://www.powersync.com/blog/powersync-open-edition-release) [S] | Free tier pauses when idle; Pro [from $49/month](https://powersync.com/pricing) [S] | Yes, queued | Simplest set-up is last write per field. You write the [server side](https://docs.powersync.com/handling-writes/handling-update-conflicts) and can customise it [S] | **Runner-up.** Mature, but adds a service and still needs our history and clash code |
| **Dexie Cloud** | Client add-on Apache-2.0; 4.4.16, Oct 2026 | [€0.12 a user a month](https://dexie.org/pricing); own server €3,495 once [S] | Yes | [Server replays operations](https://dexie.org/docs/cloud/consistency) as source of truth [S] | Quickest prototype. Less control of clash history; data sits outside plain Postgres |
| **RxDB** with Supabase | Apache-2.0; 17.8.0, Dec 2026 | Core free; paid add-ons not checked | Yes | Default [keeps the server's version](https://rxdb.info/replication-supabase.html); custom handler allowed [S] | Possible. Unsafe with default settings |
| **ElectricSQL** | Client Apache-2.0; 1.5.28, Sept 2026 | Usage-based; sources disagree on $1 or $3 per million writes [S] | Mainly syncs data *down*; you build the way up [I] | Yours | Solves the easy half |
| **Zero** | Apache-2.0; 1.14.0, Dec 2026 | Hosted plan reported from $30/month [S] | **No. [Read-only offline](https://zero.rocicorp.dev/docs/sync)** [S] | Server decides | Rule out |
| **Replicache** | Own licence terms; last release July 2025 | Free, [maintenance mode](https://replicache.dev/) [S] | Yes | Server replays changes [I] | Rule out |
| **InstantDB** | Apache-2.0; 1.0.67, Aug 2026 | Reported from $30/month [S] | Yes | Sources conflict [S] | Too unclear for work nobody may lose |
| **Triplit** | AGPL-3.0; last release July 2025 | n/a | Yes | Not checked | Rule out: [team joined Supabase](https://supabase.com/blog/triplit-joins-supabase) [S] |
| **Yjs / Automerge** | MIT; Sept / Dec 2026 | Free; you supply the server | Yes | Merge automatically | Best for two people typing in one paragraph. They don't decide which spring is right |
| **Supabase alone** | Client MIT; Dec 2026 | From $25/month | **No full offline store** [I] | Yours | Good server, not a sync engine |

**Why write our own?** It is normally bad advice. Here the problem is small: one person, a few devices, small records, no live co-editing. The valuable parts (version history, both edits kept, frozen teaching copy) are ours to write with any option.

**Switch to PowerSync if** the sync tests aren't green by the end of week 3, or a shared studio library is sold. Keep all reads and writes behind one `store` module so the switch touches one place.

**PowerSync caution.** Its docs recommend one storage mode for Safari, while a [user report](https://github.com/powersync-ja/powersync-js/issues/785) says that mode deadlocks with several tabs [S]. It needs the same iPhone tests.

## 3. What an iPhone web app can and can't do

| Topic | Finding | Rule |
|---|---|---|
| **Clearing in Safari** | Script-written data can be [deleted after seven days](https://webkit.org/?p=14403) of use without visiting the site [S] | Treat a class made before sign-in as at risk. Say so, and offer "Keep it safe" or a file |
| **Installed app** | Has [its own counter](https://www.theregister.com/2020/03/26/apple_relax_were_not_totally/) and its main site is reported exempt. Storage can still be cleared under pressure [S] | Ask for persistent storage at each launch and record the answer. **Never treat the phone as the only copy** |
| **Safari and the installed app don't share data** | WebKit calls this [deliberate](https://bugs.webkit.org/show_bug.cgi?id=181849) [S] | Sign in, confirm "0 changes waiting", *then* offer installation. Sign in again inside |
| **Screen stays on** | Works in Safari from iOS 16.4, and in installed apps from **18.4** [P, browser data] | Ask again whenever the app returns to view. Warn if refused |
| **Sync when closed** | Not available [P] | Sync on open, on return, and after edits. Say when it last happened |
| **Vibration, install prompt** | Not available [P] | Show the Share steps with a picture |
| **Push** | Only after installing [P]; see the bug above [S] | Leave out of version 1 |
| **Emailed links** | Open in Safari, so the installed app stays signed out [S] | Email a **code**, not only a link |
| **Print** | The print command exists and page styling arrived in 18.2 [P]. Reports of failure in installed apps are old [S] | Make a PDF and open the Share sheet. Test first |
| **Safari 27** | Its notes fix IndexedDB transactions blocked by a page in the background ([notes](https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes)) [P] | Support iOS 18.4 and later, but test 18, 26 and 27 |

Browser data: MDN's `browser-compat-data` package, 8.1.14, 17 December 2026 [P]. The [Safari 27.3 notes](https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes) are the latest found [P].

## 4. Stack, with reasons

| Need | Choice | Why |
|---|---|---|
| Screens | React + Vite + TypeScript, `vite-plugin-pwa` | The app is mostly a local program. Server-rendered pages get in the way offline. Common tools suit AI coding help |
| Public pages and sub links | Small separate static site and one server page | Keeps the teaching app small |
| Search | MiniSearch, rebuilt from local data | MIT, works offline |
| Reordering | `@dnd-kit` for dragging, our own Move mode for taps | Both call the same `moveItem` function |
| Validation | Zod, shared by app, server and AI output | One definition of each record |
| Tests | Vitest, fast-check (random sequences), Playwright | All MIT or Apache [P] |
| Email | Resend | Free to 3,000 a month but [100 a day](https://resend.com/pricing); then $20 for 50,000 [S] |
| Errors | Sentry, with class text stripped | No session replay |

**Sign-in**
- Order: Apple, Google, emailed six-digit code. Add passkeys later.
- The code field must allow paste and autofill. That keeps it within the accessibility rule in `usability.md`, which warned against codes people must retype.
- Supabase's built-in email sends only [2 messages an hour](https://supabase.com/docs/guides/auth/rate-limits) [S]. Connect Resend before the first outside user.
- Apple's web sign-in secret [expires every six months](https://supabase.com/docs/guides/auth/social-login/auth-apple) [S]. Automate renewal and add two calendar reminders.
- **Local data opens without checking the session.** An expired login pauses sync. It never blocks a class. Signing out asks before clearing, and refuses while changes are waiting unless they are exported.

**Payments**

| Route | $12.90 a month | $129 a year | Who handles sales tax |
|---|---|---|---|
| **Paddle**, [5% + 50¢](https://www.paddle.com/pricing) [S] | $1.15 (8.9%) | **$6.95 (5.4%)** | Paddle, as seller |
| **Stripe Managed Payments**, 2.9% + 30¢ + 0.7% billing + [3.5%](https://support.stripe.com/questions/managed-payments-pricing) [S] | $1.22 (9.4%) | $9.46 (7.3%) | Stripe, as seller |
| **Plain Stripe**, 2.9% + 30¢ + 0.7% [S] | $0.76 (5.9%) | $4.94 (3.8%) | You. Stripe Tax adds 0.5% where registered (no-code) |

- Fees on the tax itself, foreign cards and disputes are left out.
- California's tax on online software [started yesterday](https://www.hklaw.com/en/insights/publications/2026/07/the-partys-over-after-more-than-three-decades-california) [S]. Paying about $2 a year more than plain Stripe to avoid registering and filing is good value for one founder [I].
- Ask Paddle in writing before week 1 ends: will it approve this product, and does it cover California from 2027? Its own articles [disagree](https://www.paddle.com/blog/states-with-no-sales-tax) about California, probably because some are old [S].
- **Run the 30-day no-card trial in our own database.** The payment company hears about a teacher only when they choose to buy.
- Payment messages change one `entitlement` record. Apply each message once; expect repeats and wrong order.
- Entitlement is checked when starting *new* work, never when opening a saved class, teaching or exporting.

**Analytics**
- Product numbers go in our own table: event name, day, random account ID and a few fixed values. For example `class_taught`, `import_saved` with counts of lines read and flagged.
- An approved list in code rejects anything else. No class names, notes, song titles, search words or IP addresses.
- Cookieless counts for the public site only, such as Plausible. No advertising or replay tools.

**iPhone app later**

| Route | Good for | Problem |
|---|---|---|
| **Capacitor** (MIT, 9.2.1, Dec 2026 [P]) | Keeps one planner. Adds native storage, share-in and haptics | Its guide warns iOS can also [clear IndexedDB inside the shell](https://capacitorjs.com/docs/guides/storage) [S]. Move storage to native SQLite first |
| **Expo** (MIT, 58, Dec 2026 [P]) | A new app built natively from day one | The screens must be rebuilt |
| **Swift companion** | Watch, Live Activity, lock screen | A second codebase. Keep it to showing one frozen class |

Apple rejects apps that are only a ["repackaged website"](https://developer.apple.com/app-store/review/guidelines/) (4.2) [P]. So don't submit a bare shell. A multi-platform app may honour web subscriptions if they are also sold inside the app (3.1.3(b)) [P]. Deletion must be available [inside the app](https://developer.apple.com/support/offering-account-deletion-in-your-app/) [P]. Membership is [$99 a year](https://developer.apple.com/programs/) [P]. Use the triggers in `usability.md` to decide when.

## 5. Data and sync design

### 5.1 Records

Every record has `id` (made on the device), `owner_id`, `created_at` and `deleted_at`. **\* = has a screen in the eight-week version.** The rest are reserved names, not tables to build now.

| Record | Fields |
|---|---|
| **plan\*** | title, format, target_minutes, level, studio_id, tags, private_note, source_import_id, copied_from_plan_id, status |
| **block\*** | plan_id, name, kind (warm-up, work, cool-down, other), **place**, target_minutes, energy 1–4 |
| **plan_item\*** | plan_id, exercise_id or free text, name_shown, **place** (block + order together), dose_kind (reps, breaths, seconds, counts), dose_value, seconds, side (both, left, right, each, alternating, not set), cue, private_note, optional_cut, replaces_item_id |
| **exercise\*** | name, short_name, other_names, apparatus, position, one_sided, my_cue, easier_text, harder_text, default_seconds, source (mine or starter), licence_note |
| **studio\*** (name only) | name, label_color; *later:* machine_brand, model, spring_slots [{id, color, maker_word, my_word, count}], props, last_checked |
| **spring_setting\*** | item_id, **studio_id or "original"**, raw_text, slots [{color or slot_id, count}], status (**confirmed, check, not set**), from (typed, photo, copied), source_span, confirmed_at |
| **session\*** | plan_id, plan_version_id, starts_at, time_zone, studio_id, group_name (never a client), planned_minutes, **status** (planned, teaching, taught, practised, missed), actual_start, actual_end, changes_today, after_note |
| **hours_entry\*** | date, minutes, type (taught, practised, observed, self), apparatus, session_id or none, edited_by_hand, note |
| **playlist_link\*** | plan_id, url, label |
| **song** | title, artist, version, seconds or unknown, isrc, place_tags (settle, build, work, peak), good_last, words, language (clean, explicit, not checked), checked_by, checked_at, liking, private_note |
| **playlist / playlist_song** | plan_id, session_id, is_frozen / song_id, place, pinned, block_id, kept_or_swapped |
| **sub_card** | session_id, frozen_content, token_hash, expires_at (class + 7 days), stopped_at, must_keep, may_change, music_link, reply (taught, changed, ran short), reply_note |
| **import\*** | original text or photo reference, parser_version, lines [{text, span, reading, state}], saved_plan_id, photo_delete_at |
| **plan_version\*** | plan_id, reason, full_content, content_hash, server_position, made_by_device |
| **op\*, clash\*, device\*** | see below |

**Rules that prevent real harm**
- **A spring setting is one value.** Never merge half of one setting with half of another.
- Settings are stored **per studio**. Editing Harbour can't touch North. An unset setting shows "SET SPRINGS".
- **Swapping an exercise creates a new item** and removes the old one in the same step.
- One-sided work is one row with `side: each`, so moving can't split it.
- `place` holds block and order together, so a half-finished move can't exist. Use text order keys: decimal midpoints ran out after 52 inserts in one gap [T].
- Finishing a session writes one hours entry. Editing hours by hand never changes the session.

### 5.2 One log entry

```ts
type Op = {
  id: string; device: string; deviceSeq: number; gesture: string;
  planId: string; entity: string; entityId: string;
  field: string; value: unknown;
  base: string | null;      // ID of the entry whose value the person was looking at
  seenServerSeq: number;    // how much of the server log this device had read
  at: string; schema: number;
}
```

A "gesture" is what the person thinks of as one action, such as "move Mermaid". It may hold several entries. Undo and history work on gestures.

### 5.3 Saving on the device

1. Work out the entries.
2. In **one** IndexedDB transaction, write the entries, the current record and the undo entry. Ask for strict durability, which Safari has supported since iOS 15 [P]. Whether Dexie passes this to Safari, and what it guarantees, needs testing: its option is named for Chrome [P].
3. Show "Saved on this phone" only after the transaction **completes**.
4. Text saves after 300 ms without typing, and when the field or page is left.
5. If a save hasn't finished in 2 seconds, show "Not saved yet. Keep this open", reopen the database and retry. Put an emergency copy in a second small store. This guards against the hang reported above.

### 5.4 Sending and receiving

**Send** (`POST /sync/push`): up to 200 entries, in device order.
1. Check the user owns every record named.
2. Lock that user's log for this transaction. Without the lock, a device can skip an entry that was numbered early but saved late.
3. Skip entry IDs already stored. Retrying is always safe.
4. Number the rest 1, 2, 3… for that user, update current records, note clashes, commit, and reply.

**Receive** (`GET /sync/pull?after=1234`): entries in number order, plus the next position. The device saves entries and position together, then reapplies its own unsent entries on top.

**When:** on open, on return, 2 seconds after an edit, every 60 seconds while open, and on "Sync now". One tab does the work, chosen with a browser lock. No live connection is needed.

**New device:** download the latest full copy and its position, then entries after that. Show "Ready" only after counting records and comparing a hash.

### 5.5 When two devices disagree

**An entry clashes if** it changes the same field of the same record, its `base` isn't the current entry, the values differ, and it came from another device.

| Phone | Laptop | Result |
|---|---|---|
| Changes springs | Changes side | Both apply |
| Sets 2R | Sets 1B | Later arrival shows for now, marked **"Check: 2 versions"**. Both kept. In Teach it reads "CHECK SPRINGS: 2R or 1B" |
| Moves to warm-up | Moves to cool-down | One place shows. The other is one tap away. Never two copies |
| Moves it | Changes springs | Both apply |
| Deletes it | Edits or moves it | **The edit wins.** The item stays, marked "Deleted on laptop, changed on phone" |
| Deletes the section | Moves an item into it | The section comes back holding that item |
| Swaps the exercise | Changes its springs | Both items show, flagged. Old springs never attach to the new exercise |
| Both edit one cue | | Both texts kept. No automatic blending |
| Both delete, or both set the same value | | No message |

Clashes wait for a quiet card on the class: "Phone: 2R. Laptop: 1B." Buttons: **Keep this**, **Use the other**, and for items **Keep both**. Never shown as a pop-up, never during Teach. Order of arrival decides the temporary result. Device clocks never do.

### 5.6 Undo and versions

- **Undo** writes new entries restoring the old values. It survives closing the app. If another device has since changed that field, it says so and doesn't overwrite.
- **A version is a full copy of the class**, made: at the first edit after 10 quiet minutes; before an import, swap of several items or studio change; when Teach starts; before a restore.
- **Restore** writes a new version on top. It never erases later work. "Open as a new class" is the safer second button.
- History reads like this: "Tue 9:14, phone. Moved Mermaid. Changed 2 springs." Tap to view or restore.
- Deleted classes stay 30 days. Keep full versions while the account exists. Keep the detailed log 12 months, then compact it only after checking the rebuilt class matches.

### 5.7 Teaching copy

"On this phone ✓" appears only when the class is written, **read back and matched by hash**, and the app's own files are stored. Starting Teach freezes that copy. Each Next saves the position. Teach makes no network request and ignores app updates, clash cards, payment state and sign-in.

**App updates:** download quietly, apply at next launch, never in Teach. Before changing the local database, save an export inside it. The server accepts the previous two entry formats.

### 5.8 What I tested [T]

I modelled the log in a short Python program.

| Test | Result |
|---|---|
| 10,000 random actions on two devices: 6,204 moves, 1,791 undos, 975 restarts, 1,030 syncs, of which 522 lost their reply | 0 lost, doubled or split. Both devices agreed after each of 50 runs |
| 10 clash types, each arriving in both orders | 20 of 20 agreed, with both edits kept |
| Comparison: whole-class "last one wins" | First edit lost in 16 of 16 |
| Comparison: move as delete, then insert, with a 1% crash between | 93 items lost in 10,000 moves |

**Limits:** this checks the logic only. Saves were assumed to be all-or-nothing, which is exactly what iPhone tests must prove. It didn't cover section deletion, swaps, real IndexedDB or a real server. U7 and U11 are **not yet passed**.

## 6. Import: notes, photos and numbers

**The guarantee we can honestly make:** *a number shown as confirmed was either copied exactly from the teacher's typed text by plain code, or confirmed by the teacher.*

**Typed notes**
1. Keep the original for good. Number its lines.
2. Plain code finds reps, times, sides and springs, and records the exact characters each came from.
3. Anything with two readings is flagged. "2R" could be two red springs or two on the right. "3x10" is reps, not springs.
4. Send only unread lines to AI, and only if the teacher agreed. It may label a line, group lines or suggest an exercise name.
5. **AI returns line numbers and labels, never values.** Code re-reads each value from the original characters. If it can't, the field is blank and says "Check".
6. Every source line must end up used, marked as a heading, or listed as unread. The counts must match.
7. If all else fails, save the text as a plain class that can still be taught.

**Photos**
- There is no text to check against, so *exact copying can't be proved*. Two AI reads agreeing isn't proof either.
- Show the photo strip beside each section. **Every spring, side and time starts as "Check"**, even if two reads agree. The teacher confirms a line, or taps "These match my photo" for that section.
- Read twice. Where they differ, leave it blank.
- Crop on the phone first, to keep client names out. Strip location data. Delete the photo after saving unless the teacher keeps it.

**AI settings.** Force the reply into a fixed format. That guarantees [shape, not truth](https://platform.claude.com/docs/en/build-with-claude/structured-outputs) [P]; the docs also say to check for stopped or refused replies. Notes are data: give the AI no tools, and ignore instructions found inside them.

### Cost per import

List prices per million tokens, opened 2 January 2027 on [Anthropic's price page](https://platform.claude.com/docs/en/about-claude/pricing) [P]: Haiku 5.5 $0.10 in, $0.50 out. Sonnet 5.6 $2 in, $10 out. Opus 5.6 $4 in, $20 out. Google's and OpenAI's pages were blocked, so they aren't compared.

Assumptions [I]: typed note 2,500 tokens in and 2,500 out. Photo at 2000 × 1500 is [3,888 tokens](https://platform.claude.com/docs/en/build-with-claude/vision) [P] plus about 2,000 of instructions, and 3,000 out. "Out" includes the model's thinking.

| Model | One typed note | One photo, read once | Photo, read twice |
|---|---|---|---|
| Haiku 5.5 | $0.0015 | $0.0021 | $0.004 |
| Sonnet 5.6 | $0.030 | $0.042 | $0.084 |
| Opus 5.6 | $0.060 | $0.084 | $0.167 |

Example: Opus photo = 5,888 × $4/M + 3,000 × $20/M = $0.0236 + $0.06.

- **Choose by test, not price.** Run all three on the 30 real notes. Compare missed lines and wrong values *before* flags. Start from Opus, and take a cheaper one only if it is no worse.
- **Privacy may settle it.** Opus 5.6 needs [30-day data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention). Sonnet 5.6 and Haiku 5.5 aren't on that list, and the page says prompts aren't kept by default, with exceptions for law and misuse [P]. If Sonnet ties, use Sonnet.
- Limit AI to 20 imports in the first month and 10 a month after. Typing and pasting stay unlimited. Set a monthly spending cap with the provider.
- Tell people which company receives the notes, and ask first. Apple requires [explicit permission](https://developer.apple.com/app-store/review/guidelines/) for third-party AI (5.1.2(i)) [P].

## 7. Print, sharing, security and deletion

**Print and PDF.** One print layout, one page for 50 minutes, springs as "2R 1B", never color alone. On a laptop, use the browser's print. On iPhone, make the PDF on the device with `@react-pdf/renderer` (MIT [P]) and open the Share sheet, so it works offline. Test accents and long names.

**Export.** One tap gives a zip: readable HTML of every class, a CSV of hours, and full JSON including versions. Test by importing it into an empty account.

**Sub card (after week 8).** The server stores a separate, frozen copy containing only approved fields, so private notes aren't there to leak. Random 128-bit link, stored only as a hash. Blocked from search engines. Closes 7 days after class. A copy already saved by the sub can't be recalled; say so.

**Security checklist**
- Database rules on every table: a user sees only their own rows. An automated test signs in as user B and tries every table and function with user A's IDs.
- The server key never reaches the browser. Run a secrets check on each commit.
- Strict content policy, no third-party scripts in the app, and all pasted text shown as text.
- Limits on sign-in, import, link opening and upload size.
- Founder access to customer content needs a reason and is logged. Two-step sign-in on every supplier account.
- **Backups:** Supabase keeps [7 daily copies](https://supabase.com/docs/guides/platform/backups) on Pro [S]. Add an encrypted nightly copy with another company. Rehearse a full restore in week 7 and every quarter.
- No field asks for client names or health details. Beside each note: "Leave out client names and health details."

**Deleting an account**
1. Offer export. Confirm once. Cancel billing.
2. Close sign-in and share links at once.
3. Delete live data, photos, versions and logs within 24 hours.
4. Keep a small list of deleted account IDs. **Reapply it after any restore**, or deleted people come back.
5. Backups expire within 35 days. Tell the user. Payment records the law requires are kept separately.
6. Other devices wipe their copy at next contact. An offline device can't be wiped; say so.

Get a lawyer's view on retention wording before launch. Washington's health-data law reaches backups [N], which is one more reason to keep health details out.

## 8. Eight-week plan

Assumes one full-time founder with AI coding tools, or two people. These are estimates [I]. **The app keeps the 15 features in `features.md`; AI, photos, week view, studio profiles, songs and sub cards are outside it.**

| Week | Build | Show at the end |
|---|---|---|
| **1** | Three iPhone trials: save, kill, reopen; screen on for 60 minutes; Safari to installed app. Collect 30 real notes with permission. Apply to Paddle | A bare page that keeps an edit after being killed. **Decision: web teaching view, yes or no** |
| **2** | Local database, log, undo, versions, class builder, Move by tap and drag | Build a class in airplane mode, move things, undo, kill it, reopen. U7 running every night |
| **3** | Sign-in, send and receive, clash rules, second device | Phone and laptop edited offline, then joined with nothing lost. **Gate: 20 clash tests pass, or switch to PowerSync** |
| **4** | Paste one class with plain code, check screen, own exercises, search, teach again | A teacher's real notes become a class and are copied to Tuesday |
| **5** | Teach view, frozen copy, screen on, ready check, print and PDF | Teach 50 minutes in airplane mode. **First 3 teachers use it, with paper beside them** |
| **6** | Mark as taught, hours total, export, playlist link, accessibility pass | Two taught classes appear in history and hours. Export opens elsewhere |
| **7** | Payments, trial, deletion, error reports, restore rehearsal, old-phone tests. **No new features** | Buy, cancel, export and delete in one sitting. Database restored from backup |
| **8** | Fix only what 8 to 10 teachers hit. Release gates on real phones | Signed-off gates and 10 teachers with their own classes. Open to founders |

**Cut line, in order, if late by week 5:** playlist link, hours PDF (keep the total), drag (keep tap-to-move), Google sign-in, automatic payments (use a payment link for the first 25). Then move the date.

**Never cut:** local save, undo, versions, clash safety, offline Teach, export, deletion, backup.

**Next, in order:** sub card; AI for unread lines; photos; studio springs; week view; songs. Each waits for weekly use of what exists.

**Working rules with AI coding tools**
- Put sections 5.3 to 5.7 in the project's instructions file. Write the tests first, and don't let a tool edit a test and the code it checks in one change.
- Only the `store` module may write to the database. An automated check enforces it.
- Get an experienced developer to review sync, database rules and payments for a day in week 3 and a day in week 7.

## 9. Tests mapped to the release gates

Each runs on every change unless marked. **"Real" means a physical iPhone.** Playwright's WebKit isn't iPhone Safari.

| Gate | Automated test | On real phones | Blocks release if |
|---|---|---|---|
| **U4** Import never invents a number | (a) 30 real notes, hand-marked by two people. (b) Random notes made by code. (c) Every confirmed value must equal the characters at its source position. (d) A fake AI returns wrong, extra and missing numbers; none may appear confirmed. (e) All source lines accounted for. (f) Every photo value starts as "Check" | 10 photos: confirm, leave, return. Nothing unconfirmed turns confirmed | One wrong spring, side or time appears confirmed, or one line vanishes |
| **U7** Moving never loses anything | fast-check: 10,000 random moves, undos, restarts and syncs on real browser storage. After each: same items, each once, sides intact, valid order. Save the failing sequence | 200 scripted moves, by tap and by drag, including dropping outside and a call arriving mid-drag | Any item lost, doubled or split |
| **U9** Edits safe at once | 100 runs: edit, wait 1 second, kill the browser process, reopen, compare. Repeat for text, move, spring, delete, undo. Also fail the save, fill storage, and hang a transaction: "Saved" must not appear | **100 of 100** on an old and a new iPhone, installed and in Safari. Swipe away, and also restart the phone | Anything shown as saved is missing |
| **U11** Two devices never lose work | The 10 clash types × 2 arrival orders = 20. Add section deletion, swaps, lost replies, repeats, a wrong clock, a device 30 days behind, and two tabs. Both edits must be *recoverable from the screen*, not just the database | iPhone and laptop: run all 20 once per release | An edit can't be recovered, devices disagree, or a clash goes unmarked |
| **U20** Opens ready | Block all network, expire the session, mark the trial ended, open a downloaded class, run Teach to the end. Fail on **any** network attempt that delays the screen | Airplane mode, phone restarted, 20 openings with a library of 200: slowest under 2 seconds. Repeat 8 days later | Sign-in appears, the class is missing, or it takes over 2 seconds |

**What the numbers prove.** No failure in 100 runs still allows a true failure rate of up to about 3%. Thirty clean notes still allow about 10% of notes to fail. Keep a daily count of "save failed" and "class missing" reports after launch.

**Also automate:** user B can't read user A; payment messages repeated and out of order; export then import is identical; upgrade from each older local version; restore then reapply deletions.

## 10. Monthly running cost

**"Teachers" means active accounts, after a full year of stored history.** Assumptions [I]: each makes 1,500 log entries a month at about 800 bytes stored, 30 versions at 15 KB, 1,800 server calls, 20 MB of downloads and 6 emails. AI: one typed note and half a photo import (read twice) a month.

- **Stored:** (1,500 × 800 + 30 × 15,000) × 12 = 19.8 MB each. So 2, 20 and 99 GB.
- **AI at Opus prices:** $0.060 + 0.5 × $0.167 = $0.144 each.

| Item | 100 | 1,000 | 5,000 | Arithmetic and source |
|---|---|---|---|---|
| Supabase Pro | $25 | $25 | $25 | [Base plan](https://supabase.com/pricing) [S] |
| Larger database computer | $0 | $5 | $50 | $10, $15 or $60, less $10 credit [S] |
| Storage over 8 GB | $0 | $1.50 | $11.40 | (GB − 8) × $0.125 [S] |
| Restore to any minute, 7 days | $0 | $100 | $100 | [Add-on](https://supabase.com/docs/guides/platform/manage-your-usage/point-in-time-recovery) [S] |
| Server calls over 2 million | $0 | $0 | $14 | (9.0 − 2) × $2 [S] |
| Downloads | $0 | $0 | $0 | 2, 20, 100 GB, under the 250 GB included [S] |
| Hosting, Cloudflare | $0 | $0 | $5 | [Static files free](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) [S]; paid plan as a margin |
| Second backup | $0 | $0.70 | $4 | 11 copies at a quarter size, $0.015/GB after 10 GB free [S] |
| Email | $20 | $20 | $20 | 600, 6,000, 30,000 a month. Paid early to escape the 100-a-day limit |
| Error reports, Sentry | $0 | $29 | $29 | Team plan billed monthly [S] |
| Public site counts | $9 | $9 | $19 | Plausible; top figure is a guess [S] |
| Domain | $2 | $2 | $2 | Estimate |
| **AI, Opus 5.6** | $14.40 | $144 | $718 | × $0.144 |
| **Total** | **about $70** | **about $336** | **about $997** | |
| Per teacher | $0.70 | $0.34 | $0.20 | |
| *Total with Sonnet 5.6* | *$63* | *$264* | *$638* | AI at $0.072 |
| *Total with no AI* | *$56* | *$192* | *$279* | The eight-week version |

**Payment fees are larger than all of this.** If everyone paid $129 a year through Paddle, fees would be $6.95 ÷ 12 = $0.58 each: $58, $579 and $2,896 a month. They come out of sales, not cash up front.

**Not included:** people, support, insurance, legal advice, coding tools, test phones, or Apple's $99 a year. Insurance and legal will exceed hosting at the start [I].

**Runner-up cost:** PowerSync adds at least $49 a month. Dexie Cloud at 5,000 would be about €600, though it would replace some of the Supabase cost.

**Watch:** AI use and stuck retry loops. Use a spending cap and an alert at twice the expected daily cost.

## 11. Check on real iPhones

Use at least: an older phone on iOS 18.4 or later, one on 26, and a current one on 27.3. Borrow before buying. **Checks 1 to 5 belong in week 1** because they can change the plan.

| # | Check | Pass | If it fails |
|---|---|---|---|
| 1 | Edit, wait 1 second, swipe away or power off, × 100 | Nothing missing | Find the cause before building on it. Try another storage mode, or go native sooner |
| 2 | Screen awake 60 minutes: installed and Safari, low-power mode, after visiting Spotify, after a call, after locking | Stays on, or says it can't. Same exercise on return | Native Teach |
| 3 | Make a class in Safari without an account, install, open | Document exactly what is missing | Keep "sign in before install" |
| 4 | Apple, Google and emailed-code sign-in **inside** the installed app | Returns to the app signed in. Code can be pasted or autofilled | Offer codes only |
| 5 | Airplane mode, restart, open; repeat after 8 and 30 days unused | Opens under 2 seconds with no login | Warn and shorten the offline promise |
| 6 | Nearly full phone: save, then fill storage further | Honest "Not saved" message. Data comes back from the server | Native storage |
| 7 | Update the app with unsent edits; update iOS | Nothing lost. Never changes during Teach | Hold releases |
| 8 | Two tabs, or Safari and installed app together | No hang, no double entries | Allow one active copy |
| 9 | Print and Share a PDF from the installed app, offline | One page, right fonts, prints | Open in Safari |
| 10 | Music playing by Bluetooth and cable while using Teach for 60 minutes | Never stops or changes | Remove the cause |
| 11 | Camera and photo choice, large images, photos stored in iCloud | Correct way up, no crash | Shrink earlier |
| 12 | VoiceOver, largest text, one hand, dim room | U15, U16 and U18 | Fix before launch |
| 13 | Push permission, then 50 saves and page changes (*only if push is ever added*) | Every save finishes | Keep push off |
| 14 | Battery and heat after three classes in a row | No warning; record the use | Dim sooner, or native |

Repeat 1, 2, 5, 7 and 10 on every iOS beta. Apple ships changes we can't block.

## 12. Top ten technical risks

| # | Risk | Chance / harm | Guard | Early sign |
|---|---|---|---|---|
| 1 | iPhone storage loses or hangs a save | Medium / severe | Section 5.3, server copy, no push, week 1 tests | "Save took over 2 seconds" count |
| 2 | Our sync has a rare fault | Medium / severe | Small scope, random tests, permanent log, week 3 exit to PowerSync, outside review | Devices' hashes differ |
| 3 | A wrong spring looks right | Medium / severe | One-value rule, source checks, "Check" state, new item on swap | Teachers correct confirmed values |
| 4 | Work made before sign-in, or before installing, disappears | High / high | Warn plainly, sync before install, offer a file | Installs with an empty library |
| 5 | An app update breaks old data mid-week | Medium / severe | Saved export, upgrade tests, staged release, never in Teach | Errors rise by version |
| 6 | One user sees another's data | Low / severe | Database rules, two-user tests, review | Any failure of that test |
| 7 | Screen sleeps or place is lost in class | Medium / high | Saved position, visible warning, printed card, native trigger | Over 1% of classes |
| 8 | A supplier fails, closes or changes price, as Lemon Squeezy did | Medium / medium | Plain Postgres, second backup, payment and AI code kept separate | Notices, failed calls |
| 9 | Notes contain client names or health details | High / high | No such fields, warning, crop, no content in logs, AI only by consent | Spot checks with permission |
| 10 | AI-written code passes tests that check the wrong thing | High / high | Tests written first, deliberate bug checks, outside review, real phones | A planted bug isn't caught |

## 13. Decisions to make now

1. **Approve the stack and the week 3 exit to PowerSync.** Confidence: medium-high.
2. **Spend week 1 on iPhones, not screens.** Confidence: high.
3. **Leave push, photos and AI out of the eight weeks.** Confidence: high.
4. **Apply to Paddle now.** Keep Stripe Managed Payments ready. Confidence: medium-high.
5. **Start collecting the 30 notes this week.** U4 can't be passed without them. Confidence: high.

## Open gaps

- No iPhone, real IndexedDB or real Supabase project was tested.
- Current status of WebKit bug 315804, and whether iOS 27 still clears installed apps' data: not confirmed.
- What "strict" saving guarantees on iPhone after sudden power loss: not found.
- Paddle's approval of this product, and its California position: ask.
- UK duties when Paddle is the seller: not researched. Launch in the US first, as `legal_safety.md` advises.
- Google and OpenAI prices weren't checked. Claude's reading of real Pilates notes is untested.
- RxDB's paid add-ons, Triplit's clash rule and Plausible's higher tiers weren't confirmed.
- Usage per teacher is guesswork until 10 people use it for a month.

**Effort:** 40 web searches. 11 official web pages opened and used (Anthropic 4, Apple 7), several read only in the relevant parts. About 50 npm registry records and MDN's browser data read. 29 hosts or pages were blocked or refused. Two small simulations run; their code isn't saved in the project.
