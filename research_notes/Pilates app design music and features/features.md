# Features: what to offer beyond planning and music (2 January 2027)

**Tags:** [P] page or public review feed opened, [S] search extract only, [I] my inference or judgment, [N] earlier project notes. Scores, weights and arithmetic are in `experiments/feature_scores.csv`.

## Verdict

**Offer fewer things, and make them about the teacher's own history.** I listed 90 candidates: 25 for v1, 25 next, 23 later, 17 never. The features that hold up best are plain ones: teach a class again, find any class, and never lose work.

1. **The best extra beyond planning is an hours log that fills itself.** Trainees need logged hours before they have any old classes to search, so it gives them a reason to start. It is the only career or business feature in the top ten. Confidence: medium.
2. **The next best is a sub card that opens from a link.** It reuses the class card, needs no account and puts the app in front of another teacher. Confidence: medium on need, low on spread.
3. **Don't become a business tool.** Money and finding clients are teachers' biggest stated worries, but this app is badly placed to fix either. Offer a pay-by-studio total and a shareable class image, then stop.
4. **Don't compete on feature count.** [Go Pilates Academy](https://gopilatesacademy.com/class-plan-builder-app/) already claims hours, subs, jobs, reels, client cautions, community and studio standards for $14.90 a month [P]. A longer list won't stand out. Joining the steps up might.

## What surprised me

| Finding | What it changes |
|---|---|
| **The biggest problems teachers name are not planning.** In a UK survey of 204 yoga and Pilates teachers (April 2026), 47% said finding students was hardest and 49% named travel as a rising cost ([Insure4Sport](https://www.insure4sport.co.uk/blog/yoga-pilates-teacher-survey-uk-2026/)) [S] | Planning is a smaller, weekly pain. Don't claim to fix a teacher's income |
| **Nobody asked for AI.** None of 926 reviews of yoga, group-fitness and school planning tools asked for it. One told people to use a chatbot instead [P] | Use AI quietly to tidy pasted notes. Don't lead with it |
| **The worst harm gets no requests.** In one survey 58% of group fitness instructors lost part of their voice during class ([Purdue](https://www.purdue.edu/hhs/news/2021/10/purdue-researchers-aim-to-help-fitness-instructors-keep-their-voices-in-shape) was among the results; I couldn't confirm which page holds the figure) [S]. I found no review asking an app to help | Severe is not the same as wanted. Test it before building |
| **Private-session memory sells for more.** [Remo](https://www.remopilates.com/) charges $39 a month to listen to sessions and write the notes [P]. Planners cluster at $10 to $15 [N] | The higher price sits with private clients and health speech, which is also where the legal risk is. That is a later, separate decision |
| **The US certifying body keeps no credit records for teachers.** They need 16 credits every two years and must keep their own proof ([NPCP](https://nationalpilatescertificationprogram.org/NPCP/Renew/Renew.aspx)) [S] | A small credits wallet has a clear job, though it is opened a few times a year |

## How strong is the demand evidence?

**New here:** 1,598 written reviews of 21 neighbouring tools (a 22nd had none), from Apple's public feeds for the US, UK, Canada and Australia [P]. I also re-read the public reviews of Class Vault, Kora, Cadence, The Class Plan and Planoura.

| Group | Reviews | One or two stars |
|---|---|---|
| Yoga planners (7 apps) | 144 | 24 |
| Cycling and group fitness tools (6, one with no reviews) | 290 | 110 |
| School lesson planners (5) | 492 | 132 |
| Personal trainer tools (2) | 272 | 64 |
| Interval timers (2) | 400 | 57 |

The first three groups (926 reviews, 266 of them low) are closest to a planning teacher, so the tally below uses those.

**What people explicitly ask for.** I read the sentences that contained request words and tallied them by hand. Counts are approximate, from one reader.

| Ask | About how many | Who |
|---|---|---|
| Copy, paste, duplicate or reuse part of a plan | 13 | Yoga, cycling, Les Mills and school teachers |
| Use it without internet | 11 | Mostly Les Mills and school teachers |
| More moves in the library | 7 | Yoga |
| Turn, enlarge or cast the screen | 5 | Group fitness |
| Undo; better search; sharing; attendance; calendar | 4 each | Mixed |
| Annotate someone else's notes; Apple Watch | 3 each | Les Mills; cycling and school |
| A plan for a sub | 2 | School teachers |
| AI, income, invoices or mileage | 0 | |

**How badly it hurts is different.** About half of the 266 low reviews (133, by keyword) involve crashes, lost work or failed sign-in. `neighbour_reviews.md` reached the same share separately, from a partly overlapping set of apps. So reliability is rarely *requested* and often *punished*.

**In their words** [P]
- "I have lost SO many lesson plans" (Planbook, 2 stars)
- "I can save my old flows and reuse them instead of planning everything from scratch" (Class Vault, teaches at a few studios)
- "The only thing that's missing is a sub plan option" (GoTeach, 4 stars)
- "I wish it wasn't so easy to accidentally pause it" (Cadence, new instructor)

**Limits.** Reviewers are not typical users. People rarely ask an app for something outside its category, so zero requests for invoices in a yoga planner proves little. I found no survey of Pilates teachers about planning tools. Reddit and Facebook were not searched. Job ads gave little: some ask for class planning and weekend cover, none I saw mention software.

## How the scoring works

Score out of 100 = six ratings from 1 to 5, each divided by 5 and multiplied by its weight.

| Measure | Weight | 5 means |
|---|---|---|
| Demand | 30 | Asked for often and painful when missing |
| Weekly use | 25 | Used for every class |
| Willingness to pay | 15 | People pay for this alone |
| Cost | 15 | Days to build |
| Legal and safety risk | 10 | Almost none |
| Rivals lack it | 5 | Found nowhere |

Demand = the average of frequency and severity, times an evidence factor: A, several direct user voices, 1.0; B, neighbouring tools, a survey or an official rule, 0.9; C, one or two voices or training advice, 0.75; D, vendor claims or my inference, 0.6.

**The ratings are my judgment.** They organise the argument; they don't prove it. Rank also ignores that some features depend on others, so tiers differ from rank in places, with the reason given.

### Do the top ten survive different weights?

**Mostly, but only the first three are solid.** Top ten: teach again, search, autosave, class builder, teaching view, screen stays on, same library on every device, offline, hours log, your own exercises.

| Test | Result |
|---|---|
| 12 other weightings (equal, each of five priorities raised, each measure removed) | 11 keep at least 8 of the ten |
| "Stand out" weighting (rivals lack it raised from 5 to 40) | Only 5 of ten survive. Builder, teaching view, device sync, offline and own exercises drop out because rivals have them |
| 10,000 sets of random weights | 6.2 of ten survive on average. In the worst 5% of cases, 2 or fewer |
| 10,000 runs moving every rating by up to 1 point | 7.4 of ten survive on average |

- **Firm:** teach again, search and autosave stay in the top ten under every named weighting.
- **Fairly firm:** the hours log is in 84% of random top tens.
- **Weak:** your own exercises, in only 17%. Pasting notes ranks 11th because it is costly, but it belongs in v1: without it there is no library to search.
- **Meaning:** the basics win on use, not on difference. They earn trust; the signature features below have to earn attention.

## Five signature features

Each part exists somewhere. What I didn't find is the joined-up version. I read rivals' public pages and did not use their apps.

### 1. The Shoebox: bring every old class at once
- **Moment:** first evening. The teacher pastes a whole notes file, not one class.
- **Screen:** original text on the left, proposed classes on the right, split at dates and headings. Lines it can't read stay highlighted as plain text.
- **Actions:** join, split, rename, "looks right". Nothing is discarded, and the original stays attached to each class.
- **Finish (example):** "31 classes. You've taught Footwork in 28 of them."
- **Evidence:** a Class Vault reviewer called their notes "a literal mess" [P]. Go Pilates describes pasting one class at a time [P]. **Confidence: medium.** Build single-class paste first.
- **Test:** 30 real notes files; at least 80% of classes split correctly with no lost line.

### 2. Last Time, This Time: one plan that moves through the week
- **Moment:** Sunday, or the car park between studios.
- **Screen:** the plan, with a strip of this week's groups. Pick a group to see only what differs: "No box here. 2 moves need a swap. Springs not confirmed on this machine."
- **Loop:** after class, three taps and an optional line: what you skipped, what landed, what to change. Next week's copy opens with those marks showing.
- **Rule:** never convert a spring setting silently. Show the original and ask the teacher to confirm.
- **Evidence:** weekly reuse is the best-described habit among experienced teachers [N]. Two Class Vault reviewers mention several studios [P]. Changing plans between machines is not confirmed by any teacher's own account [N]. **Confidence: medium-high on reuse, low on machine changes.**

### 3. Adjust: one button for when the room isn't what you planned
- **Moment:** six minutes behind, or someone says their wrists hurt.
- **Running late:** asks "How long is left?", then offers cuts the teacher marked beforehand as optional. It always removes both sides of a one-sided move and protects the cool-down. One tap to accept, one to undo.
- **Not today:** chips for no kneeling, no wrist weight, no lying flat. It marks the moves affected and shows the teacher's *own* saved easier option.
- **Limits:** no names, no conditions, no "safe" message. If it knows nothing about a move it says so.
- **Evidence:** training advice covers late cuts and mixed levels; one new teacher described meeting a hurt knee at her first class [N]. I found no rival offering late cuts. **Confidence: medium-low.** Show a paper version in interviews.

### 4. The Sub Card, with a reply
- **Moment:** 9pm, ill, teaching at 7am.
- **Out:** one link that opens without an account: class order, set-up, springs, playlist link, level, "must keep" and "feel free to change". It expires after the class.
- **Protection:** no client names or health details. The app reminds the sender before sharing.
- **Back:** the sub taps "taught it", "changed it" or "ran short", plus one line. That fills the gap in the group's history.
- **Evidence:** IDEA tells the regular teacher to brief the sub on level and music ([article](https://www.ideafit.com/a-setup-for-successful-subbing)) [S]. 16 of 42 reviews of two group-fitness tools mention subs, mostly about *finding* one [P]. Remo already lists "sub briefs" for private sessions [P]. **Confidence: medium.**

### 5. The Teaching Record
- **Moment:** a trainee's first practice class, and later the week a renewal is due.
- **Screen:** one page with hours by type (observed, practised, taught), classes by apparatus and the last 12 months. Below it, a wallet for certificates, credits, insurance and first aid, each with an expiry date.
- **Fills itself:** marking a class as taught adds the time. Observed and self-practice hours take two taps.
- **Output:** a clean PDF for a school or studio. Mentor sign-off comes later by link.
- **Evidence:** the US exam requires training of at least 450 hours, and [each school sets how it is split](https://nationalpilatescertificationprogram.org/NPCP/NPCP/Get_Certified/Requirements.aspx) [S]. Hour-logging spreadsheets sell on Etsy [N]. BASI, Contrology and Go Pilates have logs of their own [N, P]. **Confidence: medium-high that it is needed, medium-low that people pay for it.**
- **Say plainly:** a record to support an application, not proof a school must accept.

## If only eight weeks exist

**Keep 15:** autosave and undo; offline; export; a web app that works on phone and laptop; simple sign-up; the builder; teach again; paste one class; search; your own exercises; a plain teaching view; screen stays on; print; a playlist link; and "mark as taught", which gives an hours total and a dated history.

**Cut these ten v1 items first:**

| Cut | Cheap stand-in |
|---|---|
| Studio profiles | A studio tag and a free-text spring field |
| Week view | A list sorted by date |
| Class-length and missing-side checks | A running total of minutes |
| Easier and harder options | A notes line under each move |
| Structured after-class note | One text box on "mark as taught" |
| Sub card and sharing | Print or save as PDF |
| Starter templates | Three example classes written by hand |
| AI tidying | The plain-code importer already tested |

**If week five is behind,** drop the playlist link first, then the hours PDF. **Never drop** undo, offline or export to save time. Of the signature features, only the plainest versions of the Teaching Record and Last Time, This Time fit.

These are my estimates for a small team [I], not a costed plan.

## Every feature, with its tier and reason

"How often / how badly" are 1 to 5: how often people raise it, and how much it hurts when missing. Evidence codes are explained after the tables.

### Must have for v1 (25)

| Rank | Feature | Who asks | How often / how badly | Evidence | Reason |
|---|---|---|---|---|---|
| 1 | Teach again: copy and change | Experienced, multi-class | 5 / 4 | A: R1, R5, P1 | Best-evidenced habit: one plan, many classes |
| 2 | Search by exercise, studio, tag or note | All | 5 / 4 | A: R1, R5 | The most specific praise in Pilates reviews |
| 3 | Autosave, undo and version history | All | 5 / 5 | A: R3, R8 | Lost work is the least forgivable failure |
| 4 | Fast class builder with reusable blocks | All | 5 / 4 | A: R1, R5 | The core job; rivals have it, so match it |
| 5 | Calm teaching view: now, springs, side, next | New and memory-anxious | 4 / 4 | A: R1, R2 | Praised widely; must show the teacher's own notes |
| 6 | Screen stays on, accidental-tap guard | Anyone using live view | 3 / 4 | A: R1, R2 | Accidental pause is a real complaint |
| 7 | Same library on phone, tablet and laptop | All | 4 / 4 | B: R6 | Plan on a laptop, teach from a phone; comes with web |
| 8 | Works offline once opened | Group teachers | 3 / 5 | A: R4 | Studios have poor signal; fails at the worst moment |
| 9 | Hours log that fills itself from classes taught | Trainees | 4 / 4 | B: S2, V2 | Gives trainees a reason to start before they have a library |
| 10 | Your own exercises, cues and names | All | 4 / 4 | A: R1, R5 | Names vary by school; missing moves are a common complaint |
| 11 | Paste notes in and turn them into classes | Anyone with old notes | 4 / 4 | B: R1, P1, V2 | Gets their past in on day one; hard to do well |
| 12 | Week view: which plan goes to which class | Multi-class | 4 / 3 | B: R1, R5, P6 | The weekly reason to open the app |
| 13 | Real class length including transitions | New teachers | 3 / 4 | C: P7, R9 | Overfull plans are a known new-teacher mistake; plain arithmetic |
| 14 | 20-second note after class | All | 3 / 3 | C: V3, P3 | Feeds next week; rivals mostly stop at the end of class |
| 18 | Easier and harder option saved on each exercise | Mixed-level groups | 3 / 4 | B: P5, V4 | Standard teaching advice and the basis for every other adaptation |
| 19 | Printable one-page class card | Paper users, strict studios | 3 / 3 | B: R7, P2 | Serves teachers whose studios dislike phones |
| 20 | Missing-side and missing-spring check | New teachers | 2 / 4 | C: P7, R1 | Cheap fact check; no opinion about the body |
| 21 | Attach playlist link to a class | All | 3 / 2 | A: R1 | Praised in reviews and nearly free |
| 24 | Sign-up that cannot block (email link, try first) | All | 4 / 5 | A: R3 | Failed sign-up drives one-star reviews |
| 25 | Studio profile: machines, springs, props | Multi-studio | 3 / 4 | C: R1, P7 | Stops impossible springs; needed before any switching |
| 28 | Export everything, any time | Switchers | 3 / 4 | B: R7 | Cheap, and answers fear of a young app closing |
| 30 | Starter templates for a 45 or 50-minute class | New teachers | 3 / 3 | B: V4, R5 | Fixes the blank page for people with no old classes |
| 34 | Tidy pasted notes into structure | Anyone importing | 3 / 4 | C: V4, V2 | Part of paste, not a feature to advertise; always shows the original |
| 36 | Sub card by link, no account needed | Subs, regular teacher | 3 / 4 | B: P5, S4, R5 | Cheap extension of the class card; spreads the app |
| 52 | Send a class to another teacher | Peers | 3 / 3 | A: R1, R5 | Same link as the sub card; teachers recommend by sharing |

### Next: after v1 is used weekly (25)

| Rank | Feature | Who asks | How often / how badly | Evidence | Reason |
|---|---|---|---|---|---|
| 15 | One calendar across all studios, with clash warning | Multi-studio | 3 / 4 | B: R6b, P6 | Calendar sync is a repeated ask in group-fitness tools |
| 16 | Notes on an exercise that follow it into every class | All | 3 / 3 | B: R5, P3 | Les Mills users ask to annotate and cannot |
| 17 | Optional countdown per exercise, with opt-in advance | Timed formats | 4 / 3 | A: R2 | Well liked, but timed formats already have good apps; off by default |
| 22 | Move a class to another studio and show what changes | Multi-studio | 3 / 4 | C: R1, P7 | Signature idea; demand is from a few voices |
| 23 | What did I teach this group lately | Regular groups | 3 / 3 | C: P3, V2 | Falls out of the calendar; feeds reuse |
| 27 | Something I have not taught lately | Regular teachers | 2 / 3 | C: V2, R1 | Novelty from their own past work |
| 29 | Practice-teaching and observation log with mentor sign-off | Trainees, schools | 3 / 4 | B: S2 | Schools differ; agree the format with three first |
| 32 | Save an idea or reel link for later | All | 3 / 3 | C: R1, V5 | Store the link and a note, never the video |
| 33 | Read-only calendar link import | Multi-studio | 3 / 3 | B: R6b | Lowest-effort route to the above |
| 35 | Running late: cut without leaving a side undone | New teachers | 2 / 4 | C: P7, P4 | Signature idea; not found at rivals |
| 37 | Order your own songs to fit the class | Playlist makers | 2 / 3 | C: P1, X1 | Best differentiator to test; demand unproven |
| 38 | Suggest a swap from my own library | Stuck planners | 2 / 3 | C: P10, V2 | Plain rules first; the teacher chooses |
| 42 | Simple drawings or short descriptions of ~150 moves | New teachers | 3 / 3 | B: V4, R5 | Cheaper than video; write our own |
| 43 | Count spring, footbar and position changes | Reformer teachers | 2 / 3 | D: P7, V2 | Useful, but mostly vendors raise it |
| 44 | Set-up checklist before class | New teachers, subs | 2 / 3 | D: V2 | Easy once studio profiles exist |
| 45 | Batch import of a whole notes dump | Two-plus-year teachers | 3 / 4 | C: R1 | Signature idea; needs the one-class importer to work first |
| 47 | Movement limits for today (no kneeling, no wrists) | Group teachers | 2 / 4 | C: P4, P5 | Signature idea; filters the teacher's own options, names no condition |
| 48 | Classes and pay by studio | Multi-studio | 3 / 3 | C: S5, P6 | Calendar already has most of it |
| 49 | Class card or where-I-teach image for Instagram | Self-employed, multi-studio | 3 / 3 | C: S6, M1 | Cheap; each card can carry the app's name |
| 50 | Credits wallet with certificates and renewal dates | Certified teachers | 3 / 3 | B: S1, S3 | The US body keeps no records for them; rarely used, high value |
| 51 | Insurance, first aid and CPR expiry reminders | Contractors | 2 / 4 | B: S3 | One date field and a reminder |
| 56 | Suggest calm and instrumental tracks | Playlist makers | 2 / 3 | D: X1 | Earlier test found calm songs are the shortage |
| 60 | Balance view (flexion, extension, side-bend, rotation) | Trained teachers | 2 / 2 | C: V2, V3 | Show a bar, never a score |
| 63 | Sub reports back what was taught | Regular teacher | 1 / 3 | D: I | Signature idea; closes the gap in class history |
| 68 | Photo of a handwritten plan | Paper users | 2 / 3 | D: V4 | A good add-on to paste; always show the photo beside the result |

### Later: wait for a named trigger (23)

| Rank | Feature | Who asks | How often / how badly | Evidence | Reason |
|---|---|---|---|---|---|
| 26 | Apple Watch app | Lagree, timed formats | 3 / 3 | A: R1, R2 | Liked, but 14 of 30 timer reviews naming it are low ratings |
| 31 | Private-client session notes | Private teachers | 3 / 4 | B: R1, V3 | Strongest price evidence, biggest privacy jump |
| 39 | Weekly load: classes, back-to-backs, rest | Full-time teachers | 2 / 4 | B: W1, W2 | High harm, no requests; show counts only |
| 40 | Filmed exercise library | New teachers | 4 / 3 | A: V4, R5 | Well liked, but costly and two rivals claim 750+ |
| 41 | Shared class library for a team | Owners | 2 / 3 | D: V2, O1 | Only after an owner pays for a pilot |
| 46 | Find a sub within your own circle | Multi-studio | 4 / 4 | B: S4, R1b | Real pain, but WhatsApp and studio tools own it |
| 53 | Multi-week series with progression | Course teachers | 2 / 3 | D: V2 | Copy week to week covers most of it |
| 54 | Weekly ready-made class | New teachers | 3 / 2 | B: V4, R1 | Needs an expert author every week |
| 55 | Mileage and expense log | Contractors | 3 / 3 | B: S5, S6 | Travel cost is real, but tax tools already do this |
| 57 | Record live classes and auto-write notes | Private-session teachers | 2 / 4 | C: V3 | Remo charges $39; client consent and health speech make it heavy |
| 58 | Mentor comments on a plan | Trainees | 2 / 3 | C: P9 | Share a card and message first |
| 59 | Time-lying-flat and similar plan facts for a prenatal class type | Prenatal-trained | 2 / 4 | C: P5 | Only after a physiotherapist approves wording |
| 61 | Save playlist to Apple Music | Apple Music users | 2 / 3 | C: X1 | Needs Apple's view on a paid app first |
| 62 | Record a rehearsal and review your cueing | Trainees | 2 / 3 | C: P8 | Advice exists; private rehearsal only at first |
| 65 | Voice and demo-side reminders | Full-time teachers | 1 / 4 | B: W1, W2 | Serious problem, but nobody asked an app to fix it |
| 66 | Invoice to a studio | Contractors | 2 / 3 | C: S5 | Export a statement first |
| 67 | Small peer circle or cohort | New, isolated | 2 / 3 | C: P9 | Run it by hand with early users first |
| 70 | Anonymous client feedback by QR | New teachers | 2 / 2 | C: S7, V6 | A few replies can mislead a new teacher |
| 71 | TV or studio screen display | Studios, non-English groups | 2 / 2 | B: V4, R5 | A studio purchase, not a teacher need |
| 75 | Spring age and maintenance reminders | Studio owners | 1 / 3 | B: S8 | Real rule, but the owner's job and only every two years |
| 76 | Practice partner that questions my plan | Trainees | 1 / 2 | C: P10 | One or two voices; fits teachers' own rules |
| 77 | Studio standards and approvals | Owners | 1 / 3 | D: V2, O1 | Can count as control over contractors |
| 78 | Home programme for a client | Private teachers | 2 / 3 | D: V7 | Generic trainer tools do this |

### Never (17)

| Rank | Feature | Who asks | How often / how badly | Evidence | Reason |
|---|---|---|---|---|---|
| 64 | Attendance and payroll | Owners | 3 / 3 | B: R6b, V5b | Booking systems do it |
| 69 | Client bookings and waitlists | Self-employed | 2 / 3 | C: V5b | Booking systems already own it |
| 72 | Take client payments | Self-employed | 2 / 3 | C: S6 | Different product with refund and contract law |
| 73 | Live beat and tempo helper | Sculpt and barre | 2 / 2 | D: V5 | Serves a different format; tempo is not the unit in Pilates |
| 74 | Generate a whole class from a prompt | New teachers | 2 / 2 | C: P10, R8b | Never as the product: common, distrusted, weak for beginners |
| 79 | Public feed of classes | New teachers | 2 / 2 | C: V2, R1 | Needs moderation and a crowd; copying disputes |
| 80 | Automatic spring conversion between brands | Multi-brand teachers | 2 / 3 | D: V2 | False precision; offer a prompt to check instead |
| 81 | Safe-for-pregnancy or safe-for-injury badge | New teachers | 2 / 3 | D: L1 | Cannot be supported and creates liability |
| 82 | In-app streaming or song-to-exercise sync | Cycling teachers | 2 / 2 | D: X1 | Rights and platform rules; outages sink cycling apps |
| 83 | Class ratings or teacher leaderboard | None found | 1 / 1 | D: I | Adds pressure, no demand found |
| 84 | Public sub and job marketplace | Job seekers | 2 / 3 | D: V2 | Needs density in every city |
| 85 | Client health intake form | Private teachers | 2 / 3 | D: L1 | Health records for little weekly value |
| 86 | Spoken cues or earpiece prompts | None found | 1 / 2 | D: P2 | Competes with the teacher's voice and the music |
| 87 | Sell plans to other teachers | Creators | 2 / 2 | C: S7b | Small side income; ownership and payout burden |
| 88 | Tax calculation | Contractors | 2 / 3 | D: S5 | Wrong answers cost users money |
| 89 | Diagnosis or rehab programme suggestions | Few | 1 / 3 | D: L1 | Outside an instructor's scope |
| 90 | Auto-made video reels | Creators | 1 / 2 | D: V2 | Costly and off the main job |

**What would move the big "later" items**

| Item | Trigger |
|---|---|
| Apple Watch app | 5 of 10 interviewed teachers ask for it unprompted |
| Private-client notes | A lawyer has reviewed it, and private teachers will pay well above $15 |
| Recording live classes | The same, plus a consent step for everyone in the room. Recording rules vary by state [I] |
| Prenatal plan facts | A physiotherapist approves the wording |
| Shared studio library | One owner pays for a pilot |
| Teacher load and voice | Teachers react strongly when shown a mock-up |

## Evidence codes

| Code | Source |
|---|---|
| R1 | Pilates tool reviews: Class Vault, Kora, Cadence, The Class Plan, Planoura [P]; earlier count of 32 in `app_store_evidence.md` [N] |
| R1b | 16 of 42 GroupEx PRO and Instrukt reviews mention subs [P] |
| R2 | Seconds, Seconds Pro and Struct Club reviews. 30 timer reviews name a watch; 14 of those are one or two stars [P] |
| R3, R4, R8 | Low reviews about failures; offline requests; undo requests (sample above) [P] |
| R5 | Requests to copy, search, annotate, share or add moves [P] |
| R6, R6b | Requests about several devices; about calendars and attendance [P] |
| R7 | Print and export mentions, 28 in the three planning groups by keyword [P] |
| R8b | No requests for AI in 926 reviews [P] |
| R9 | Yoga users asking for time between poses [P] |
| P1, P2, P4, P7 | Weekly reuse; disapproval of reading notes; new teacher meets a hurt knee; overfull plans and transitions [N] |
| P3 | Remo's founder found she barely taught side-bending once she saw her own record [P, she sells the tool] |
| P5 | Mixed-level and subbing advice [N]; [prenatal guidance for instructors](https://ideafit.com/prenatal-pilates) [S] |
| P6 | Podcast advice for multi-studio teachers: put every class in one visible place, color-coded by studio ([episode](https://pilatesteachersmanual.buzzsprout.com/795520/episodes/17845764-staying-on-top-of-your-schedule)) [S] |
| P8 | Podcast advising all teachers to [record themselves](https://www.buzzsprout.com/795520/episodes/8428262-how-to-improve-your-cuing) [S] |
| P9 | Podcast on [loneliness in teaching](https://player.captivate.fm/episode/fc8c8974-a50b-4836-9afc-a38a3c7757f0) [S] |
| P10 | Teachers' mixed views on AI: helpful as a questioner, distrusted as an author [N] |
| V2, V3 | [Go Pilates](https://gopilatesacademy.com/class-plan-builder-app/); [Remo](https://www.remopilates.com/) [P] |
| V4 | [ReformerFlow](https://reformerflow.app/); [StudioPilot](https://www.studiopilotapp.com/) (photo and paste import) [P] |
| V5, V5b | [Sculpt Cues](https://www.sculptcues.com/); StudioPilot's studio version, due spring 2027 [P] |
| V6, V7 | ClassComposer; The Pilates App [N] |
| S1 | [NPCP renewal](https://nationalpilatescertificationprogram.org/NPCP/Renew/Renew.aspx): 16 credits in two years [S] |
| S2 | Hours rules and school logs ([NPCP](https://nationalpilatescertificationprogram.org/NPCP/NPCP/Get_Certified/Requirements.aspx) [S]; `training_schools.md` [N]) |
| S3 | UK: [Body Control Pilates](https://www.bodycontrolpilates.com/wp-content/uploads/2025/12/CPD-Guide-2026.pdf) asks members for 90 points in 2026. Australia: [the alliance](https://pilates.org.au/frequently-asked-questions-faq/) requires insurance and first aid. Its point totals conflict between its own pages [S] |
| S4 | Finding cover falls on the absent instructor, often through WhatsApp and Facebook ([FitPro](https://fitpro.com/blog/group-x-class-cover)) [S] |
| S5 | Income spreadsheets sold to yoga and Pilates teachers ([example](https://megsangiminoyoga.thinkific.com/courses/income-tracking)) and mileage guides [S] |
| S6 | UK teacher survey above [S]. A seller's 2026 report says 37% struggle to find clients and 29% report burnout, with no method shown ([PersonalHour](https://personalhour.com/blogs/pilates-research/the-personalhour-pilates-instructor-salary-report-2026)) [S] |
| S7 | A Pilates instructor warns that a few negative replies shouldn't drive big changes ([newsletter](https://kaleen.beehiiv.com/p/when-client-feedback-leads-you-astray)) [S] |
| S7b | Plan bundles and planners [sold on Etsy](https://www.etsy.com/listing/4516480585) [S] |
| S8 | Merrithew: [replace all springs every 24 months](https://issuu.com/merrithewhealthandfitness/docs/spring-replacement) [S] |
| W1 | Voice-loss survey above [S]; 79% of surveyed Australian instructors reported acute voice symptoms [N] |
| W2 | Brazilian census of 497 gym professionals: Pilates instructors were among those with higher odds of pain ([study](https://scielo.br/j/cadsc/a/cQt5QDxCSQmRHKs8nYh4qhd/abstract/?lang=en)) [S] |
| X1, L1, O1 | Earlier music, legal and studio-buyer notes [N] |
| M1 | Advice that reposting a schedule gets seen but rarely booked ([podcast](https://www.buzzsprout.com/867922/episodes/17466867-how-to-sell-your-studio-offers-using-instagram-stories-without-feeling-salesy?t=0)) [S] |
| I | My inference, no source |

## Recommended decisions

1. **Build v1 around history, not extras.** Confidence: medium-high.
2. **Lead trainees in with the hours log and working teachers with paste and teach again.** Two front doors, one product. Confidence: medium.
3. **Make the sub card the first feature after the eight-week version.** Confidence: medium.
4. **Keep client names and health details out entirely** until private-client notes become a deliberate second product. Confidence: high.
5. **Put Adjust and The Shoebox in interviews as paper sketches** before writing code. Confidence: high that this is the right order.

## Open gaps

- No Pilates teacher has ranked these features. Ten interviews with a card sort would beat this scoring.
- How many teachers work at more than one studio: not found.
- What schools accept as an hours record: not found. Ask three.
- No first-hand Pilates account of teaching from someone else's plan, or of adapting for a pregnant client mid-class.
- No price test for any single feature.
- Rival claims come from their own pages. Class Vault's site could not be reached, and Planoura's didn't load.
- Several survey and association pages were blocked here, so those facts rest on search extracts.

**Count:** 27 web searches. 5 rival pages read in full or large part (Remo, Go Pilates, StudioPilot, ReformerFlow, Sculpt Cues). Public review feeds checked for 28 apps; 26 returned reviews. The 1,598 neighbour reviews were searched by keyword and read in part, not all read in full.
