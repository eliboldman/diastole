# Usability: how a tired teacher plans a class in minutes on a phone (2 January 2027)

Extends `../Pilates platform strategy/live_teaching_ux.md`. Its requirements R1 to R15 still stand unless this file says otherwise. Tags: **[P]** page or data opened, **[S]** search extract only, **[I]** my inference or design judgment. "Prior" means it comes from that earlier file.

**No teacher used anything here. Tap counts are counted from the design, not observed. Every time target is a proposal to test.**

## Verdict

1. **Design around "last time, with changes", not a blank page.** Repeating a class should take 2 taps, and a light edit about 8.
2. **Use three main places: Week, Classes, Kit.** Teaching is a mode you enter from a class. Music lives inside the class. Keep the fourth place empty for studios.
3. **Make moving things safe before making it clever.** Every move works by drag *and* by tapping a destination, and every change can be undone. A rival's reviewer lost whole blocks by moving one exercise.
4. **Don't make teaching view dark by default.** The best glance-reading study we found says light text on dark is the *slowest* to read in a dark room. Offer dark, but with bigger type.
5. **Paste and typing first, photo second, our own voice button never on iPhone web.** Voice recognition inside installed web apps is reported broken on recent iOS versions. The keyboard's own microphone is enough.
6. **Ship the web version first, for planning.** Add a small iPhone and Watch companion when teachers prove they want wrist or lock-screen cues. Rivals already have these, so ask in the first interviews.

## What surprised me

| Finding | What it changes |
|---|---|
| **Dark screen, dark room is the worst case.** Glance reading was slowest with light-on-dark text at simulated night, and worse still with small type. By day it made no difference. [NN/g's account of Dobres 2017](https://www.nngroup.com/articles/dark-mode/) [P], [abstract](https://pubmed.ncbi.nlm.nih.gov/28166901/) [S] | Our first prototype's teaching view is always dark. Change the default |
| **Moving an exercise can destroy a class.** BODYBAR Instruct review, 24 Nov 2026: "Several times it erased the entire block just by me, trying to move an exercise up or down in the lineup." They also wanted a laptop builder. [App Store](https://apps.apple.com/us/app/bodybar-instruct/id6758157954) [P] | Reordering is a data-safety feature. Keep laptop planning |
| **Red and green springs nearly merge** for the two common kinds of red-green colour blindness. In my simulation the gap fell from 105 to about 20. Blue and green merge in the rarer blue-yellow kind | Never show a spring as a colored dot alone |
| **A watch "physical therapy" session stops at 1 hour.** [Apple](https://developer.apple.com/documentation/watchkit/using-extended-runtime-sessions) [P] | That's too tight for a 60-minute class. A watch app would need a workout session, which also logs the teacher's workout |
| **Talking isn't much faster than typing when you're thinking.** Dictation was about 3 times faster for copying short phrases in a [lab study](https://hci.stanford.edu/research/speech) [S]. A [2020 study](https://uwspace.uwaterloo.ca/handle/10012/16184) found it still faster when composing, but by less. One extract put it at 29%; a second search didn't confirm that number [S] | Voice is a convenience, not the headline |
| **Cadence now has most native features**: Watch haptics, Lock Screen, Dynamic Island, AirPlay, and Word and PDF import. Version 1.9, 15 Dec 2026. [App Store](https://apps.apple.com/us/app/cadence-pilates-class-timer/id6797985495) [P] | Don't race it on live features. Win on library and reuse |

---

## 1. Evidence and the decision it leads to

### Building and reordering a list

| Evidence | Decision |
|---|---|
| NN/g: dragging can be "inefficient, imprecise, and even physically challenging", especially over distance. On phones a menu can cause fewer errors. Handle icons aren't universally understood. [P](https://www.nngroup.com/articles/drag-drop/) | Offer both. Label the alternative "Move" in words |
| WCAG 2.2 AA requires a single-tap alternative to every drag. Swiping doesn't count. [P](https://www.w3.org/WAI/WCAG22/Understanding/dragging-movements.html) | Move → tap the gap where it goes |
| Microsoft To Do added up and down buttons and kept focus on the moved item. Long lists took many presses. [S](https://medium.com/android-microsoft/accessible-reordering-for-touch-devices-e7f7a7ef404) | Tap-a-destination beats repeated arrows |
| GitHub found voice control could barely move an item from top to bottom of a scrolling list, and added a move dialog. [S](https://github.blog/engineering/user-experience/exploring-the-challenges-in-creating-an-accessible-sortable-list-drag-and-drop/) | Same pattern |
| Google Tasks reviewer asks to select several items and move them together, March 2024. [P, review feed] | Multi-select from the first version |
| Gym-app reviewers praise reordering and swapping *during* a session, because equipment is taken. [P, review feed] | The same Move and Swap work in teaching view, for today only |

**I found no controlled study timing drag against move buttons on a phone.** Test it.

**Build it like this [I]:**
- Each row is at least 56 points high, with a 44-point handle on the right. Only the handle starts a drag, so scrolling still works.
- While dragging: the row lifts, a line shows the landing place, and the list scrolls at the edges. Dropping outside cancels.
- Long-press or "Select" picks several. A bottom bar then offers Move, Copy, Swap, Remove.
- Section headers move a whole section. Sections collapse to one line each while you do it.
- Both sides of a one-sided exercise are one row ("each side"). Moving it can't split them.

### Getting classes in fast

| Evidence | Decision |
|---|---|
| People type about 36 words a minute on a phone with 2.3% errors left in (37,370 volunteers). People in their 40s are about 10 words a minute slower than teenagers. Word-suggestion use went with *slower* typing. [S](https://www.repository.cam.ac.uk/items/809c909b-9301-4cad-955d-998bdce7e0e0) | A 12-line plan is about 60 words, so roughly 2 minutes of typing [I]. Show at most 3 suggestions, drawn from the teacher's own library first |
| Large AI models read modern English handwriting well. [S](https://arxiv.org/abs/2503.15195) A vendor blog says accuracy above 95% on clean pages can fall below 70% on a dim, creased photo. [S, vendor](https://imagetotable.ai/blog/how-to-ocr-handwritten-notes-to-text) | Support photos, but always check. Put the photo strip above each line that needs checking |
| MySwimPro, which imports handwritten swims, tells users to review the result before saving. [S](https://support.myswimpro.com/en/articles/11677311-import-swims-from-a-picture) | Same |
| WebKit bug 321436: voice recognition starts but returns nothing. Reports cover iOS 26.6, 27.0 and 27.2, including installed web apps. [S](https://bugs.webkit.org/show_bug.cgi?id=321436) | No custom voice button on iPhone web |
| WCAG 2.2: don't ask for the same information twice in one process. [P](https://www.w3.org/WAI/WCAG22/Understanding/redundant-entry.html) I extend that across classes [I] | Remember springs per exercise per studio |

**No study of errors in reps, springs or times was found.** A wrong spring is worse than a missing one. Uncertain numbers are left blank and flagged, never guessed [I].

**Privacy:** note photos may include client names. Crop first, and delete the photo after the class is saved unless the teacher keeps it [I].

### Finding an old class

- A teacher giving 3 new classes a week has about 150 a year, so scrolling stops working within months [I].
- Apple advises one clear search location, recent searches, and a visible scope. [P](https://developer.apple.com/design/human-interface-guidelines/searching)
- **One search box in Classes** covers names, exercises, notes, studios, level and song titles. Typing "short box harbour" works without opening a filter.
- **Four filter chips only:** Studio, Equipment, Length, Not taught lately. Everything else sits behind "More".
- Results say *why* they matched: "has Short box series · last taught 12 Nov at Harbour".

### Sheets or pages

- NN/g: use bottom sheets for short tasks only, never stack them, and always include a close button and working Back. It also says the belief that sheets are easier to reach is "largely incorrect": the middle of the screen is easiest. [P](https://www.nngroup.com/articles/bottom-sheet/)
- Apple: one sheet at a time, and full screen for long tasks. [P](https://developer.apple.com/design/human-interface-guidelines/sheets)
- **Rule:** a sheet if it's done in under about 15 seconds (add, swap, springs, late). A page if it scrolls or you return to it (class, import check, music, share).

### Undo, autosave and conflicts

I read Apple's US review feeds for seven comparable apps: Planning Center's two, Strong, Hevy, Paprika, Things and Google Tasks. That gave 1,291 distinct reviews, 441 of them three stars or lower. They mix most-helpful and most-recent reviews, so **they aren't a representative sample**.

- **Music Stand is the closest comparison**: a plan used live, edited on several devices. Of 86 low-rated reviews, 13 describe their own notes or edits being lost or failing to save. Another 4 were locked out or had no plan without internet.
- 28 Dec 2025: it "will not save annotation changes due to the chart being changed by the leader while the changes were in progress."
- 25 Dec 2022: "I had to leave my iPad on airplane mode ALL of this week ... JUST so my iPad wouldn't delete my notes."

| Rule | Why |
|---|---|
| Save to the phone on every change, before any network call. No Save button in a class | Reviews above |
| Undo is always visible while editing, says what it will undo, and goes back to the start of the session | Apple: predictable, repeatable undo. [P](https://developer.apple.com/design/human-interface-guidelines/undo-and-redo) |
| Don't make undo disappear on a timer | In the spirit of WCAG timing rules [P](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html) [I] |
| No "Are you sure?" for routine edits. Keep it for deleting the account or sending private notes | NN/g: overuse trains people to click through. [P](https://www.nngroup.com/articles/confirmation-dialog/) |
| Deleted classes stay 30 days. Every class keeps its versions | [I] |
| Edits on two devices merge by exercise. If the same detail changed twice, keep both and ask later, never mid-class | Whole-document "last one wins" silently drops edits. [S](https://dzone.com/articles/offline-first-sync-conflict-resolution) |
| Starting a class freezes a copy. Laptop edits can't change it while teaching | [I] |
| Never ask for a login to open a downloaded class | 2018 Music Stand review: forced login "left me stranded with no music several times" |

I found no research on which conflict style people prefer.

### Empty screens, hidden options and learning

- NN/g: an empty screen should say what's going on and give a direct way to start. [P](https://www.nngroup.com/articles/empty-state-interface-design/) Each of ours has one sentence and one button. The first says: "Bring one class you've already taught."
- NN/g: more than two levels of hidden options usually causes trouble. [P](https://www.nngroup.com/articles/progressive-disclosure/) **Nothing in this app is more than one "more" deep.**
- Hiding the main menu cuts discovery almost in half. [P](https://www.nngroup.com/articles/hamburger-menus/) Use labelled tabs, no hamburger.
- People dismiss tutorials quickly and barely read them. [P](https://www.nngroup.com/articles/mobile-instructional-overlay/) No tour. Show one tip at the moment it helps.

### Reading at a glance

- Bigger type, normal width and capitals were faster for one or two words. Lowercase took 26% longer and condensed type 11% longer. [P](https://www.nngroup.com/articles/glanceable-fonts/) **Use capitals only for short labels such as LEFT or NEXT.** The study doesn't cover longer exercise names.

How far each size works on an iPhone [my calculation, same method as Prior]:

| Type size | Bare minimum (16 arcminutes) | Comfortable (22 arcminutes) |
|---|---|---|
| 17 pt (normal body text) | 0.42 m | 0.31 m |
| 28 pt | 0.70 m | 0.51 m |
| 44 pt | 1.1 m | 0.8 m |
| 56 pt | 1.4 m | 1.0 m |
| 64 pt | 1.6 m | 1.2 m |

- **So normal body text fails at arm's length.** In teaching view, nothing needed mid-class goes below 28 pt.
- At 56 pt only about 11 characters fit per line [I]. Allow three lines, and let teachers set a short name ("Lunge" for "Standing lunge stretch").
- A light screen may bother clients in a candlelit class [I]. So the dark option stays, with the main line at least 56 pt and white text. Test both in the room. The study used 3 to 4 mm lettering and a driving-style setup, so the penalty may shrink at our sizes.

### Accessibility

| Need | Rule | Source |
|---|---|---|
| Touch targets | 44 points normally, 64 in teaching view. WCAG AA's minimum is 24 | [Apple](https://developer.apple.com/design/human-interface-guidelines/accessibility) [P], [W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) [P] |
| Larger text | Works at 200% and at 320 px wide with no sideways scrolling. Apple's largest body size is 53 pt | [Apple](https://developer.apple.com/design/human-interface-guidelines/typography) [P], [W3C](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) [P] |
| iPhone text setting on the web | Safari doesn't support the new text-scale tag. Use Apple's system text style and our own A/A+/A++ control | [MDN data](https://github.com/mdn/browser-compat-data/blob/main/html/elements/meta.json) [P]; fix is [I] |
| VoiceOver | Each row offers "Move up", "Move down", "Move to…". Announce "Footwork moved to 3 of 12". Safari 27 added a way for pages to announce this | [Safari 27 notes](https://developer.apple.com/documentation/safari-release-notes/safari-27-release-notes) [P] |
| Colour blindness | Spring = count + letter + shape or pattern: "2R 1B". Yellow on white is only 1.7:1, so outline it | My calculation with the prototype's colors |
| Dyslexia | Roomier spacing, larger type, left-aligned, short lines. Skip special fonts: studies found spacing helped, not letter shapes, and OpenDyslexic gave no gain | [S](https://pubmed.ncbi.nlm.nih.gov/27194598/), [S](https://link.springer.com/article/10.1007%2Fs11881-017-0154-6) |
| Signing in | Apple or Google sign-in, or an emailed link. No puzzles or codes to retype | [W3C](https://www.w3.org/WAI/WCAG22/Understanding/accessible-authentication-minimum.html) [P] |

**One-handed reach.** In a 2013 observation of 1,333 people, 49% used one hand, 36% cradled the phone and 15% used two. [S](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php) Phones have grown since. Put frequent actions in the middle and lower part of the screen, rare or destructive ones at the top, and nothing vital in a corner. Support both hands equally.

### Hands-busy control, sound and microphones

- **Only three live controls:** Next (large), Back, and Late. A Cadence reviewer wished it "wasn't so easy to accidentally pause it" (13 Nov 2026) [P]. So **don't make the whole screen a button**, and Back always reverses a mistaken Next.
- **Never open the phone's microphone during class.** WebKit reports describe Bluetooth sound jumping to the phone speaker, or stopping, when a page starts listening. [S](https://bugs.webkit.org/show_bug.cgi?id=282939) That rules out live voice control on the web.
- **Headset mics belong to the studio's sound system.** I found no first-hand account of teachers routing one through a phone app. Don't build for it.
- **AirPlay:** mirroring the phone may also send its sound and would expose private notes [I]. No client-facing screen in version 1. Cadence sells one if teachers ask.

---

## 2. Where everything lives

**Week · Classes · Kit**, as labelled tabs at the bottom of a phone and down the side on a laptop.

| Place | Question it answers | Holds |
|---|---|---|
| **Week** | "What am I teaching, and is it ready?" | Dated slots, each with a class or a gap |
| **Classes** | "Where's that class I did?" | Every class, search, filters, import |
| **Kit** | "What do I have to work with?" | My exercises, my studios and their springs, my songs, settings and export |
| *(reserved)* **Studio** | "What can my team teach?" | Only if studio demand is proven |

**Why not more?**
- Apple says fewer tabs are easier, and tabs are for places, not actions. [P](https://developer.apple.com/design/human-interface-guidelines/tab-bars) So no "+" tab and no "Teach" tab.
- **No Music tab.** Three of 32 instructor reviews mentioned music (Prior). Teachers meet music as a property of a class. If over 30% of weekly users open songs outside a class, reconsider.
- **No AI tab, feed or home dashboard.** Nothing in the evidence asks for them.
- The app opens on **Week**, or on the class itself from 30 minutes before its start.

**Keep two things distinct [I]:** a *class* is the reusable plan; a *session* is that plan on Tuesday at 9 in Harbour. Changing a session asks nothing. After teaching, one quiet line offers "Keep these changes in the class?"

---

## 3. Core screens

| Screen | Its one job | Main action | Contents, in order | Hidden until asked |
|---|---|---|---|---|
| **1. Week** | Show what's next and what's missing | Next class: **Teach**. Empty slot: **Choose a class** | Next class card (time, studio, name, "On this phone ✓"); the rest of this week; next week | Past weeks, repeat settings, hours total |
| **2. Choose a class** (sheet) | Fill a slot from history | Tap a class | What this slot did last time; 3 you haven't taught lately; search; "Start empty" | Filters |
| **3. Classes** | Find an old class | Search | Search box; 4 chips; recent classes with length, equipment and last taught date | More filters, sort, deleted classes |
| **4. Bring in a class** | Get notes in with no setup | **Paste** | Paste, Photo, Type it; an example | File import, privacy note |
| **5. Check import** | Confirm what was understood | **Save class** | "10 lines read, 2 to check"; flagged lines first, each beside the original words; then the rest | Lines ignored as headings, with "add back" |
| **6. Class** | Edit the plan | **Add**; near class time **Teach** | Name, studio and total time (with over or under); music strip; sections with rows: name, time, springs, side; one line of warnings | Reps, cues, easier and harder options, history, copy, print |
| **7. Exercise** (sheet) | Change one thing | Done | Time − / +; springs; sides; my cue; **Swap**; **Move** | Easier and harder options, notes, "where else I use this" |
| **8. Fit to studio** | Resolve what this room changes | **Next to fix** | "3 springs to set, 1 move needs a box"; each item with this studio's last setting, if any | Exercises that already fit |
| **9. Music** | Make the songs suit this class | **Send to my music app** | Total length against class; songs in order with calm-to-lively bars; any problems; spares | Copy list, licence note, song ratings |
| **10. Teach** | Say what's now and next | **Next** | Now; springs; LEFT, RIGHT or BOTH; my cue; time left in class; Next: name and springs | Back, Late, whole list, text size, swap |
| **11. Running late** (sheet) | Get to cool-down on time | **Use this** | "6 min over"; one suggested set of cuts; new finish time | Choose my own cuts |
| **12. Hand over** | Send a class someone can teach | **Send link** | Exactly what the sub will see; private notes off; expiry date | Include notes, printable page, stop sharing |
| **13. Sub's page** | Understand it in 5 minutes | **Teach this** | Level, length, room, equipment; the plan; allowed changes; music link; questions to ask the studio | Everything about the owner's account |

**Laptop:** same places. Classes shows the library and the open class side by side. Dragging from one to the other is an extra, not the only way.

---

## 4. Flows with tap counts

**How I counted.** One tap is one touch on our screens. System screens (Share, Camera, Face ID) are listed separately because we don't control them. Typing and scrolling aren't taps.

### Flow 1: first import, no account needed to start

| Step | Taps |
|---|---|
| Open the link. See "Bring one class you've already taught" | 0 |
| Tap **Paste** (iPhone may show its own Paste bubble: +1 system) | 1 |
| Fix 2 flagged lines: tap the line, tap the right choice | 4 |
| Tap **Save class**. It's saved on the phone | 1 |
| Tap **Keep it safe with Apple / Google / email** (+ system sign-in) | 1 |
| **Total** | **7**, plus 1–3 system |

- **By photo:** Photo replaces Paste, plus 2 to 3 system camera taps. Same total for us.
- Offer "Add to Home Screen" **after** sign-in, not before. An installed web app may not see what Safari saved [I, test it].
- Target: saved within 3 minutes of landing for typed notes, 4 for a photo.

### Flow 2: plan next week from an old class

| Step | Taps |
|---|---|
| Week: tap the empty Tuesday 9:00 slot | 1 |
| Tap a suggested class. It's now planned | 1 |
| **Same class again: done** | **2** |
| Swap two exercises: tap it, tap Swap, tap a suggestion (× 2) | 6 |
| **Light edit: done, already saved** | **8** |
| Use it for three more slots: "Also use for…", tick 3, Done | +5 |

- Searching instead adds 1 tap plus typing.
- "Move Mermaid earlier" adds 3: tap it, tap Move, tap the gap. Or one drag.
- Music comes along unchanged unless the length changes by more than 3 minutes. Then one line says so.

### Flow 3: adapt for another studio

| Step | First time | Later |
|---|---|---|
| Open the class, tap the studio name, tap "Harbour" | 3 | 3 |
| Tap **Next to fix** | 1 | 0 |
| Set 3 missing springs (2 taps each, moves on by itself) | 6 | 0 |
| Swap the move that needs a missing box | 2 | 0 to 2 |
| **Total** | **12** | **3 to 5** |

- The original stays as it was. Harbour's settings are remembered per exercise.
- **Never convert springs automatically.** Show "North: 2R 1B. Harbour: not set".
- The teacher can stop halfway. Unset springs then show as "SET SPRINGS" in teaching view, never as blank.

### Flow 4: teach and run late

| Step | Taps |
|---|---|
| Week: **Teach** on the next class | 1 |
| Ready check: "On this phone ✓ Screen stays on ✓". Tap **Start** | 1 |
| **Next** for each of 12 exercises (optional; the list view needs none) | 0 to 11 |
| Running over: **Late**, then **Use this** | 2 |
| **Finish**. "Taught" is recorded, with an optional note | 1 |
| **Total without Next** | **5** |

- "Late" shows a number only. It never flashes or buzzes by itself.
- Suggested cuts never leave one side undone and never remove the cool-down. Undo returns everything.

### Flow 5: hand to a sub

| Step | Taps |
|---|---|
| From the class: **Hand over** | 1 |
| Read the preview. Private notes and client details are off | 0 |
| **Send link** (+ 2 system taps to pick a person) | 1 |
| **Total** | **2**, plus 2 system |
| Sub: open the link, tap **Teach this**. No account | 1 |

- The link works for 7 days after the class, then closes. The owner can stop it sooner.
- The sub gets a copy. Nothing they do changes the original.
- **Offline needs care:** the page must say "Saved on this phone" only once it is.

### Flow 6: fix the music

| Step | Taps |
|---|---|
| From the class: tap the music strip | 1 |
| Replace a song that's too busy: tap it, tap one of 3 from my songs | 2 |
| Add 2 calm spares | 1 |
| **Send to my music app**, or **Copy list** | 1 |
| **Total** | **5**, plus the service's own screens |

- Mid-class changes happen in the music app. Switching away releases the screen lock on the web (Prior), so returning must restore the exact step.
- Show energy by *part of class*, not "play this song at this exercise". Apple's rules and teaching drift both point that way (Prior).

---

## 5. Twenty testable requirements

These add to R1–R15. All thresholds are proposals [I], based on the evidence above.

| # | Requirement | Pass |
|---|---|---|
| **U1** | First class saved from pasted notes without an account | Median 3 min or less; 90% finish unaided |
| **U2** | Repeat last week's class in a new slot | 2 taps; median 20 s or less |
| **U3** | Plan a 50-minute class from an old one with 2 swaps and 1 move | 12 taps or fewer; median 5 min or less |
| **U4** | Import never invents a number | 0 wrong springs, sides or times shown as certain across 30 real teachers' notes; unclear ones flagged |
| **U5** | Import reads typed notes well | 90% or more of exercise lines correct before fixing, on those 30 notes |
| **U6** | Every drag has a tap alternative | Every move in the app done with single taps, at most 3 |
| **U7** | Moving never loses anything | 10,000 automated random moves, undos and restarts: 0 exercises lost, doubled or split by side |
| **U8** | Moving is accurate | 95% of first drops land where intended; the rest fixed in 1 tap |
| **U9** | Edits are safe at once | Force-quit 1 second after any edit: nothing missing, 100 of 100 |
| **U10** | Undo is complete | 50 steps back works; each says what it undid; no time limit |
| **U11** | Two devices never lose work | 20 scripted phone and laptop conflicts: both versions recoverable every time |
| **U12** | Find a known class | 90% within 20 s in a library of 200; results in under 300 ms offline |
| **U13** | Nothing is buried | Every function within 1 "more" of its screen; at most 4 main places |
| **U14** | Touch targets | 44 × 44 pt or more; 64 pt high or more in Teach; 8 pt or more apart |
| **U15** | Text grows | No loss or sideways scroll at 200% and 320 px; Teach never truncates a name, spring or side |
| **U16** | Glance size and contrast | Teach: main line 56 pt or more on a stand, nothing essential under 28 pt, contrast 7:1 or more |
| **U17** | Springs without color | With the screen in grayscale, 100% of spring settings read correctly |
| **U18** | VoiceOver works end to end | A VoiceOver user completes flows 2 and 5; each move is announced |
| **U19** | Accidental touches are harmless | In a 50-minute mock class, 0 unrecovered wrong steps; any slip fixed in 1 tap |
| **U20** | Opens ready | Downloaded class usable within 2 s in airplane mode, with no login, even if the session has expired |

**Build gates:** U4, U7, U9, U11 and U20 block release. The others can be improved after launch.

---

## 6. Moderated test

**Who:** 10 teachers, 5 in training or their first two years and 5 with three years or more. Include at least 2 over 45, 2 who teach at more than one studio and 1 with color blindness. Recruit 1 or 2 VoiceOver users separately.

**Why 10:** NN/g recommends about 5 per distinct group for finding problems and 20 for reliable numbers. [P](https://www.nngroup.com/articles/how-many-test-users/) **This test finds problems; it doesn't prove rates.** If 8 of 10 pass, the true rate could be anywhere from 44% to 97%.

**Set-up:** their own phone, one hand where natural, at the end of a teaching day if possible. 60 minutes, paid. They bring one real class in any form, with client names covered. Record the screen with permission. Load a library of 40 classes for Tasks 2 to 5.

**Opening words:** "We're testing the app, not you. Please think aloud. I may stay quiet, even if you ask me something, because I want to see what the app does on its own. You can stop at any time."

**Don't say** "import", "swap", "session", "fit to studio" or "hand over". Those are our words.

| # | Read aloud | Watch for | Pass for one person | Pass for the group |
|---|---|---|---|---|
| **1** | "Here's the app. Get the class you brought into it, so you'd trust it enough to teach from." | Do they check flagged lines? Would they trust it? | Saved unaided in 5 min or less, with no wrong spring or side missed | 8 of 10 |
| **2** | "You teach Tuesday at 9. You're tired. Use something you've done before, but change two things and put one exercise earlier." | Drag or Move? Any fear of losing work? | Unaided in 5 min or less, no lost exercise | 8 of 10; median 12 taps or fewer |
| **3** | "Your Thursday class is at the other studio. Their machines are different and they have no long box. Get it ready." | Do they expect automatic conversion? Do they think the original changed? | All gaps found, and they can say the original is unchanged | 8 of 10 |
| **4** | *Standing, music on, lights low, phone on a stand 1 m away.* "Teach me the first 15 minutes. I'll interrupt." Ask one question for 30 s. Later: "You're 6 minutes behind. Finish on time." | Glance length, lost place, wrong taps, squinting. Half use light, half dark, then swap | Right place within 3 s of the interruption; valid shorter plan in 2 taps; 0 unrecovered slips | 9 of 10 |
| **5** | "You're ill. Get Thursday's class to your friend so they can teach it, and make sure the music suits it first." Then a different person opens the link and explains the class. | Do they worry what the friend sees? Any expected account? | Sent in 3 min or less; they can say what's private. The sub explains level, springs and order after 5 min | 8 of 10 senders, 8 of 10 subs |

**After each task:** "How easy or hard was that, from 1 to 7?" Aim for a median of 6. Then: "What did you expect to happen?"

**At the end:** "How would you have done this yesterday?" "What would stop you using this on Monday?" Don't ask "Would you use it?"

**Decision rules**
- **Any lost work, hidden wrong spring or unrecovered step: stop and fix,** whatever the score.
- Under 6 of 10 on a task: redesign it. 6 or 7: fix it and retest with 5.
- If 7 of 10 never touch the phone in Task 4, make the printed card and whole-class list the main teaching view.
- If people prefer dark but read more slowly in it, keep light as the default and remember their choice.

---

## 7. Web or native?

**Recommendation: web first, for planning, library, sharing and a basic teaching view. High confidence for planning, medium for teaching.** Pasted notes, a laptop builder, and a sub's link that opens without installing anything all favor the web. Go Pilates ships its teaching mode this way on iPhone. [P](https://gopilatesacademy.com/class-plan-builder-app/)

### What an iPhone web app can do today

Safari 27.3 is current. Its notes, and those for 27.0, list no vibration, Live Activity or Home Screen app feature. [P](https://developer.apple.com/documentation/safari-release-notes/safari-27_3-release-notes)

| Need | iPhone web app | Native iPhone or Watch |
|---|---|---|
| Plan, search, paste, photo, offline | Yes | Yes |
| Screen stays awake | Yes, iOS 18.4+ when installed [P] | Yes |
| Icon badge | Yes, if installed [P] | Yes |
| Push reminders | Yes, if installed [S] | Yes |
| Install | By hand: Share, Add to Home Screen, Add. No prompt [S] | App Store |
| Appear in the iPhone Share menu | **No.** Android can [P] | Yes |
| Home Screen icon shortcuts | **No** [P] | Yes |
| Sync while closed | **No** [P] | Yes, within limits |
| Buzz the phone | **No** [P] | Yes |
| Lock Screen, Dynamic Island, StandBy | **No route found** (Prior) | Yes, up to 8 hours [P] |
| Watch app, wrist taps | **No** | Yes |
| Voice recognition | **Unreliable** [S] | Yes |
| Follow the iPhone text size | Partly, with a workaround | Yes |

Go Pilates advertises a 10-second buzz in a browser app. Safari doesn't support page vibration, so check on a real iPhone whether that is silent, a sound, or Android only.

### If we go native, build this and no more

1. **Live Activity:** now, springs, next, and class time left. One **Next** button, since Apple prefers a single control. [P](https://developer.apple.com/design/human-interface-guidelines/live-activities) It is at most 160 points high. StandBy doubles it, which suits a phone charging sideways on a shelf. Show no client details there.
2. **Watch:** the same four facts, a light tap at times the teacher chose, off by default. Apple's double-tap finger gesture can trigger Next on Series 9, Ultra 2 and later. [P](https://developer.apple.com/documentation/watchos-apps/enabling-double-tap) Hands-on teaching might trigger it by accident, so test it and keep it optional.
3. **Run the watch as a workout session**, and ask first, because it affects the teacher's activity record. Kora's notes say its version 2.0 fixed locked screens, missing haptics and skipped exercises. [S](https://apps.apple.com/us/app/id6756240500) Expect the same bugs.
4. **The watch must work alone.** Sync failures run through the low-rated watch reviews of the Strong app. [P, review feed]
5. **Haptics:** confirm a pick-up, a drop and Next. Nothing else. Apple warns against overuse and says to make them optional. [P](https://developer.apple.com/design/human-interface-guidelines/playing-haptics)
6. Keep planning on shared web code. Two planners would drift apart.

### When to change the plan

| Trigger | Do |
|---|---|
| 4 of 10 interviewees describe using a watch or lock screen for timing *before we mention it* | Start the Watch and Live Activity companion now |
| 30% of weekly teachers use Teach in 3 or more classes a month, **and** 25% of those ask for wrist or lock-screen cues | Build it next |
| Under 40% of active iPhone teachers install the web app after 4 weeks, or 10% report a class that wasn't there | Ship an App Store app, even a thin one |
| Screen sleeps, or the place is lost, in over 1% of taught classes after two fixes | Move Teach to native |
| A Safari update breaks offline or wake lock for more than 7 days | Move Teach to native |
| Over 50% of imports start from a photo or another app's Share menu | Native for the Share menu |
| Under 15% of weekly teachers ever open Teach | Don't build native. Improve the printed card |

**Android:** the web app can vibrate and appear in the Share menu there, so it goes further without a native build. [P]

---

## 8. What to do first

1. **Change the prototype:** light teaching view, springs as "2R 1B", three places, and Move by tapping a destination.
2. **Collect 30 real notes,** including 10 photos, and run U4 and U5. This decides whether flow 1 is believable.
3. **Test one evening class in the room:** light against dark at 56 pt, on a stand and in the hand.
4. **Compare drag with Move on a phone** with 8 people. No published answer was found.
5. **Check on real iPhones:** Safari-to-installed data, the Spotify or Apple Music round trip, and one hour awake in low-power mode.

## Confidence

| Claim | Confidence | Why |
|---|---|---|
| Losing work is the worst failure | High | Same pattern in rivals and comparable apps |
| Tap alternative to drag | High | WCAG AA, Apple and NN/g agree |
| Reuse should lead | Medium | Earlier review counts; no observation |
| Three places | Medium | Follows guidance; needs a tree test |
| Light teaching view by default | Medium-low | Strong lab finding, different setting |
| Native can wait | Medium-low | Rivals have it and some users praise it |
| Time and tap targets | Low until tested | Design estimates |

## Gaps

- No teacher, studio or real device was tested. No rival app was used.
- `bugs.webkit.org`, `pubmed.ncbi.nlm.nih.gov` and several others weren't reachable, so those facts are search extracts. The voice bug's current status is unknown.
- No studies were found on phone reordering speed, import errors for springs or reps, conflict preferences, or watch cues for instructors.
- No current figure was found for thumb reach on today's larger phones.
- Color simulation used the prototype's four colors and a standard model (Machado 2009 matrices, simple CIE76 distance). Real springs, lighting and screens vary.
- The review-feed counts started with keyword matching. I read the Planning Center matches individually, but the sample isn't random.

**Effort:** 19 web searches; about 50 pages and data files opened, many read in part; 1,291 app reviews collected from seven apps' public feeds and searched by keyword.
