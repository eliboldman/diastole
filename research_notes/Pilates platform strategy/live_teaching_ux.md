# Using a plan while teaching: evidence and design requirements (1 January 2027)

Extends `../Pilates instructor app landscape/instructor_needs.md`, section "How are plans used in the room".

## Read this first: what the evidence is

- **[Read]**: I opened the file myself. This applies only to MDN compatibility data and docs, caniuse data, the W3C audio-session explainer and two project READMEs, all on GitHub.
- **[Extract]**: everything else. The search tool returned a summary or snippet and the page was not opened. The network blocked `webkit.org`, `onthebeatapp.com` and `indoorcyclingteachingideas.com`, so I stopped trying other sites.
- **[Extract, unrepeated]**: one query returned the claim and a second query aimed at the same page did not. Check before using.
- **[Inference]** and **[Assumption]**: mine.
- Text in quotation marks is as returned by the search tool and **unverified against the page**.
- No Reddit, Facebook or podcast accounts were reachable. No interviews or observation were done. All instructor accounts are single voices, and people who blog are not typical instructors.
- Nothing here shows how *common* any behaviour is.

## Main conclusions

1. **Design a prompt for a prepared teacher, not a script to follow.** Instructors do use notes and paper backups, but a visible group of trainers and owners disapproves of reading from them.
2. **The closest Pilates-specific complaint is about live mode itself.** A BODYBAR Instruct reviewer says their own notes do not appear while teaching and that they had to stare at a watch to cue. That is a failure we can test against.
3. **The live-mode idea is no longer empty space.** Cadence (Pilates class timer), shakeshift and BODYBAR Instruct all advertise watch-based teaching. "Has a live view" is not a differentiator. Getting a reusable plan, the right springs and a rescue path into it might be.
4. **A phone on the floor cannot show much.** At 1.5 m, recommended text size leaves room for roughly one or two words per line. Standing-distance use needs a tablet, a watch or picking the phone up.
5. **A web app is enough for a first live view**: awake screen, offline plan, large text. It is not enough for wrist taps, lock-screen Live Activities or timed vibration on iPhone. Those need native code.
6. **The app must not interrupt the music.** On iPhone, web speech cues are reported to stop Spotify or Apple Music. Default to silent.

---

## 1. What instructors say about notes, devices and sound

### Notes, forgetting and backup
| Finding | Type | Source |
|---|---|---|
| Riley Mahoney suggests a backup for going blank: "Put the main series on a post-it-note next to your water bottle as a safety blanket." Her fixed body-region order also helps her know what is next. | Extract; Pilates instructor | [What Your Pilates Cert Left Out](https://rileyspilates.substack.com/p/what-your-pilates-cert-left-out) |
| Kira-Leigh Rule argues instructors should not feel judged for glancing at a plan, and would rather see a few seconds' pause than faked confidence (paraphrase). | Extract; Pilates instructor/physio | [Apologise Too Much](https://krpilatesphysio.substack.com/p/i-think-pilates-instructors-apologise) |
| Julia Norberg forgot the notebook holding her timed flows at her first class with strangers. She also had a weak speaker, uncertainty about mat layout, and a child with a hurt knee, so no all-fours. | Extract; new Pilates teacher | [Good enough](https://julianorberg.substack.com/p/good-enough) |
| "some instructors memorize their class plans, but many prefer working from notes", in a notebook, computer or phone. | Extract; studio blog, no data | [Nichefit](https://www.nichefitstudio.com/blog/pilates-instructor-training-tips) |
| Alicia repeats one plan, so by later classes she is no longer busy remembering what comes next (paraphrase). | Extract; Pilates instructor | [One plan a week](https://pilateswalicia.substack.com/p/why-i-teach-the-same-class-plan-all) |
| New yoga teachers are told a card at the front of the mat is professional, kept face-down, and to breathe and glance when blank. | Extract; **vendor** | [yoga-sequencing.com](https://www.yoga-sequencing.com/blog/how-to-teach-your-first-yoga-class) |
| Cycling advice: glancing at notes is okay, "another to read them during class (not okay)". | Extract; instructor blog | [Indoor Cycling Teaching Ideas](https://indoorcyclingteachingideas.com/blogs/instructors/advice-for-new-cycling-instructors) |
| A cycling instructor describes failing an audition while staring at a card taped to the handlebars. | Extract; **vendor's founder blog** | [On the Beat](https://onthebeatapp.com/blog/my-first-spin-instructor-audition-story) |
| Barre: avoid "three pages of handwritten notes"; use shorthand. | Extract; training company | [Barre Intensity](https://www.barreintensity.com/blog/intense-talk/2017/6/19/barre-class-blueprint-instructor-training-planning-guide) (page attribution inferred from the result list) |
| One fitness instructor kept a phone with short notes in an arm/wrist band. | **Extract, unrepeated** | [Cheylise](https://www.dominiquecheylise.com/blog/group-fitness-audition-tips) |

### Disapproval and client perception
- UpBeat Barre's "Ditch the notes" says notes pull attention from the room. It suggests starting by teaching just the warm-up or one track from memory. [Extract; training business] — [UpBeat Barre](https://www.upbeatbarre.com/post/ditch-the-notes-why-teaching-without-choreography-notes-elevates-your-class)
- A group fitness manager reportedly hates instructors using phones for class or telling members they do not know the choreography. [**Extract, unrepeated**] — [Les Mills](https://www.lesmills.com.au/news/instructors/2021/12/group-fitness-manager-insights)
- The earlier notes already record a studio owner banning cheat sheets ([Rivercity](https://rivercitypilates.com/pilates-instructors-get-rid-of-your-cheat-sheets/)).
- **Studio device policy:** I found participant phone bans ([Boston College](https://www.bc.edu/bc-web/offices/rec/fitness/group-fitness.html), [Ohio State](https://recsports.osu.edu/programs/fitness-and-wellness/group-fitness)) but no written rule for instructors. [Extract]
- **Client perception:** a direct search found no client complaints about instructors reading notes. That is not evidence that clients do not mind. In a small presentation-notes study (IntelliPrompter), audience ratings did not differ significantly by note display. [Extract] — [IntelliPrompter](https://www.researchgate.net/publication/320884984_IntelliPrompter_speech-based_dynamic_note_display_interface_for_oral_presentations)

[Inference] The social risk comes from *looking* as if you are on your phone. A tool should look like a class card, and should be useful before class to people who will not open it during class.

### Live apps and watches
- **BODYBAR Instruct** review, reported under the heading "Needs Lots of Work": "Any notes that I add do not display in the app when I'm doing the class." The reviewer also says they had to stare at a watch to cue, could not set an exercise under two minutes, and could not control music. One review, and a second query surfaced only the two-minute complaint. [Extract] — [App Store](https://apps.apple.com/us/app/bodybar-instruct/id6758157954)
- **Struct Club** (cycling) reviewers like having the app in front of them and not memorising. Others report crashes: "On several occasions it has just cut out for no reason." [Extract] — [App Store](https://apps.apple.com/us/app/struct-club-fitness-workouts/id1355517668)
- **Cadence: Pilates Class Timer** advertises current move, countdown, next move and a wrist tap five seconds before transitions. Pro is listed at $9.99/month or $59.99/year. [Extract; vendor; no independent reviews found] — [App Store](https://apps.apple.com/us/app/cadence-pilates-class-timer/id6797985495)
- **shakeshift** advertises left/right side cues, a tap at the halfway point, a heads-up before variations, and jump-to-exercise with the Crown. [Extract; vendor] — [Blog](https://shakeshiftapp.com/blog/apple-watch-for-fitness-instructors/)

[Inference] Vendors have converged on the same live fields: now, time left, next, side. Their convergence is a hypothesis, not proof that instructors want it.

### Mics, speakers and phones
- Voice strain is the best-measured problem in this file. An Australian survey reported 78.95% acute and 70.91% chronic self-reported voice symptoms; a French study, 55% self-reported difficulties. Self-selection may inflate these. [Extract] — [PubMed](https://pubmed.ncbi.nlm.nih.gov/23490132/); [French study](https://www.sciencedirect.com/science/article/abs/pii/S0892199716300388)
- In a 52-person US pilot, 56% never or almost never wore a mic. [Extract] — [ASHA](https://pubs.asha.org/doi/abs/10.1044/2024_PERSP-23-00259)
- A new-instructor checklist includes mic batteries, a dongle, a charger and a backup speaker. [Extract] — [UpBeat Barre](https://www.upbeatbarre.com/post/new-group-fitness-instructor-tips)
- One instructor blog advises airplane mode or Do Not Disturb. [Extract; exact page not identified by the search summary]
- No account was found of instructors using an earpiece for cues. Spoken prompts would also compete with teaching, music and client questions. [Inference]

---

## 2. Workflow around the class

- **Back-to-back classes.** One profile shows five consecutive morning classes; a Studio Pilates instructor taught six 40-minute classes with 15- and 30-minute breaks. [Extract] — [Unite Health](https://unitehealth.com.au/blog/day-in-the-life-of-a-pilates-instructor); [Studio Pilates](https://www.studiopilates.com/education/a-day-in-the-life-of-a-pilates-instructor-meet-jen/) (the site has two such profiles; the snippet did not say which)
- **Several studios.** One full-time instructor groups 2–3 classes per block to cut driving. Another taught at three studios and took sub requests. [Extract] — [Float and Flow](https://floatandflowmag.substack.com/p/issue-06-lifestyle-my-life-as-a-full); [Philly Mag](https://www.phillymag.com/be-well-philly/2018/03/22/food-diary-barre-pilates/)
- **Subbing.** Advice is to talk to the regular teacher, watch the class if possible, and expect different rooms, props and music. Body Harmonics also warns some clients will be unhappy. [Extract] — [Body Harmonics](https://www.bodyharmonics.com/4-simple-steps-to-be-a-superstar-sub-so-you-can-build-your-pilates-career/)
- **Sub handoff fields** in vendor guidance: door code, music, attendance, level, regulars with special needs, plan, permitted adjustments. [Extract; vendors] — [ClassSub](https://classsub.inpulsd.com/); [FITsociety](https://fitsociety.io/blog/substitute-instructor-scheduling)
- **Mixed levels and changes.** One training business says to adjust after the warm-up once you see who is there, and to prepare one easier and one harder option. Norberg's hurt-knee case is a real example. [Extract] — [Go Pilates Academy](https://gopilatesacademy.com/common-mistakes-new-pilates-instructors)
- **Running late.** Guidance is to choose cuts in advance and to trim a layer from *both* sides, not finish side one and rush side two. [Extract; vendor] — [Bodi Boutique](https://bodiboutique.com.au/plan-45-minute-reformer-pilates-class/)
- **Repeat clients.** Repeating a weekly plan is well attested, but no one was found describing how they handle a client who attends the same plan two or three times that week.
- **Different equipment.** Still no first-hand account of translating a plan between reformer brands. Keep this as an interview question, not a proven need.

[Inference] Health details about named regulars should not go into a shared sub card by default. Use anonymous flags such as "one wrist-sensitive regular: ask". Legal handling belongs to the legal track.

---

## 3. Patterns from similar tools and human factors

### Comparable tools
| Tool | Lesson | Evidence |
|---|---|---|
| Planning Center Music Stand | Offline covers only recently opened plans (listing: last 10 viewed), so **show** what is downloaded. Supports page-turn pedals. | Extract — [App Store](https://apps.apple.com/us/app/planning-center-music-stand/id368561278); [review](https://learnofchrist.com/resources/planning-center-music-stand) |
| OnSong | Crashing on stage destroys trust; one reviewer reports two on-stage crashes. | Extract — [Trustpilot](https://ca.trustpilot.com/review/onsongapp.com) |
| Recipe steps | In a 16-cook study, step-by-step layouts were rated clearer, and cooks wanted quantities **inside** the step. Experienced cooks often did not need steps. | Extract — [study 1](https://www.academia.edu/4774063/What_cooks_need_from_multimedia_and_textually_enhanced_recipes); [study 2](https://www.researchgate.net/publication/257758092_Recipe_Sub-goals_and_Graphs_An_Evaluation_by_Cooks) |
| Recipe app testing | One report says the phone slept mid-recipe and forced an unlock. In another app test, most participants thought step mode was hidden. | Extract — [report](https://medium.com/@nkaheil/usability-report-6d5b0a8671d8); [Savr](https://www.skinney.design/savr) |
| Les Mills notes | Used mainly to rehearse: highlight blocks, mark landmarks and tricky transitions, then teach without thinking about choreography. | Extract — [Les Mills](https://www.lesmills.com/articles/learning-new-releases) |
| F45 screens | Shared display carries exercise, clock and rotation, freeing coaches to move. Fits standardised circuits more than taught Pilates. | Extract; partly vendor — [FitViz](https://www.fitvizpro.com/blog/alternative-to-f45-workout-software) |
| Sheet-music page turning | Studied as a real hands-busy problem (15 and 10 participants), but I could not obtain the results. Do not claim a winner. | Extract — [2024](https://dl.acm.org/doi/10.1145/3640471.3680242); [2021](https://dl.acm.org/doi/10.1145/3447527.3474863) |

### Human factors
- **Losing your place is a distinct kind of error.** In lab sequence tasks, interruptions averaging 2.8 s doubled sequence errors and 4.4 s tripled them, while other errors did not rise. Correcting a client or changing springs easily lasts that long. Transfer from a lab task to teaching is an inference. [Extract] — [Altmann, Trafton & Hambrick 2014](https://interruptions.net/literature/Altmann-JExpPsycholGen14.pdf)
- **Mark the place loudly.** A red arrow at the last action sped up resumption; a subtle cursor marker was no better than nothing. [Extract] — [Trafton, Altmann & Brock 2005](https://interruptions.net/literature/Trafton-HFES05.pdf)
- **Glance budget.** US driver guidelines use average glances of 2 s or less and 12 s total per task. Driving is a much higher-stakes setting, so this is borrowed only as a conservative test threshold. [Extract] — [NHTSA](https://www.nhtsa.gov/document/visual-manual-nhtsa-driver-distraction-guidelines-vehicle-electronic-devices-0)
- **Graphics can beat text for proportions on a watch.** Supports a bar or ring for time left. It does not show that exercise names should become icons. [Extract] — [Blascheck et al.](https://petra.isenberg.cc/publications/papers/Blascheck_2023_SOP.pdf)
- **Text size.** Secondary sources attribute a 16-arcminute minimum and 20–22 preferred character height to ISO 9241. [Extract; standard itself not checked] — [UXmatters](https://www.uxmatters.com/mt/archives/2009/01/text-treatment-and-the-user-interface.php); [readability geometry](https://github.com/danielrosehill/Claude-Monitor-Research/blob/main/docs/readability-geometry.md)
- Near vision commonly starts to decline around 40, worse in dim light. [Extract] — [Harvard Health](https://www.health.harvard.edu/eye-health/presbyopia-a-to-z)

**My calculation: font size needed for 22 arcminutes** (16-arcminute minimum in brackets). Assumes capital height is 0.7 of font size, a 460 ppi iPhone at 3x and a 264 ppi iPad at 2x.

| Viewing distance | Capital height | iPhone font size | iPad font size |
|---|---|---|---|
| 0.4 m, in hand | 2.6 mm | 22 px (16) | 19 px (14) |
| 0.6 m | 3.8 mm | 33 px (24) | 29 px (21) |
| 1.0 m, on a stand | 6.4 mm | 55 px (40) | 48 px (35) |
| 1.5 m, phone on floor while standing | 9.6 mm | 83 px (60) | 71 px (52) |
| 2.0 m | 12.8 mm | 110 px (80) | 95 px (69) |

An iPhone is about 390–430 px wide, so 83 px type gives roughly 8–10 characters a line. These figures are for static reading in good conditions. Moving, dim-room glances may need more.

---

## 4. What a web app can and cannot do on iPhone

Current stable Safari on iOS is listed as **27.3** (14 December 2026), with 27.4 in beta. [Read: [MDN browser data](https://github.com/mdn/browser-compat-data/blob/main/browsers/safari_ios.json)]

| Need | Status | Consequence |
|---|---|---|
| Keep screen awake | Works from 16.4 in Safari tabs, and from **18.4 in Home Screen apps**. Caniuse shows support through 27.3. [Read: [MDN data](https://github.com/mdn/browser-compat-data/blob/main/api/WakeLock.json), [caniuse](https://github.com/Fyrd/caniuse/blob/main/features-json/wake-lock.json)] | Feasible. May be refused on low battery/power save and is released when the page is hidden, so request again on return and show status. [Read: [MDN](https://github.com/mdn/content/blob/main/files/en-us/web/api/screen_wake_lock_api/index.md)] |
| Offline plan | Service workers and large storage are supported. Safari can delete script-created data after seven days of browser use without interaction. [Read: [MDN](https://github.com/mdn/content/blob/main/files/en-us/web/api/storage_api/storage_quotas_and_eviction_criteria/index.md)] WebKit says Home Screen apps are exempt from that cap. [Extract: [WebKit](https://webkit.org/tracking-prevention/)] | Feasible. Encourage installation, keep a server copy, and check the download before class. |
| Background sync | Not supported in Safari. [Read: [MDN data](https://github.com/mdn/browser-compat-data/blob/main/api/SyncManager.json)] | Sync when the app is open. Do not promise overnight downloads. |
| Full screen | The API works on iPad, not iPhone. [Read: [MDN data](https://github.com/mdn/browser-compat-data/blob/main/api/Element.json)] | On iPhone use an installed app to lose browser bars. |
| Vibration | `navigator.vibrate` unsupported through 27.3. [Read: [caniuse](https://github.com/Fyrd/caniuse/blob/main/features-json/vibration.json)] The hidden-switch trick for *scripted* haptics was reportedly closed in **iOS 26.5**; only a real finger tap on a switch gives a tick. [Extract: [Flarum docs](https://docs.flarum.org/extend/haptic-feedback/), [issue](https://github.com/flarum/framework/issues/4694)] | No "buzz in 10 seconds" from the web on iPhone. Android can. |
| Control music | Media Session is supported from Safari 15 [Read: [MDN data](https://github.com/mdn/browser-compat-data/blob/main/api/MediaSession.json)], but it describes *our own* page's playback. It does not control the Spotify app. [Inference] | Leave playback in the music app unless a licensed player is built. |
| Volume and ducking | Setting media volume has no effect on iOS. [Read: [MDN data](https://github.com/mdn/browser-compat-data/blob/main/api/HTMLMediaElement.json)] | No music fade slider using an ordinary web audio element. |
| Cue sounds over music | `audioSession` is available from 16.4 [Read: [MDN data](https://github.com/mdn/browser-compat-data/blob/main/api/Navigator.json)]. The spec intends `ambient` to mix and `transient` to play over or duck. [Read: [W3C explainer](https://github.com/w3c/audio-session/blob/main/explainer.md)] Developers report speech synthesis **stops** Spotify/Apple Music. [Extract: [project PR](https://github.com/nieminenlinda-del/workout-program/pull/18)] | Silent by default. Test any chime on real phones with Spotify and Apple Music. A chime also goes to the studio speaker if that is the connected output. [Inference] |
| Live Activities, watch app | No web route found. An experimental project reports "no working end-to-end flow from a PWA on an iPhone yet." [Read: [README](https://github.com/lyaskovskii/pwa-live-activities)] | Native iPhone/watch app needed. |

**Practical trap [Inference]:** switching from the plan to the music app hides the web page, which releases the wake lock and may pause timers. Calculate time from a saved start timestamp, restore the exact step on return, and test the plan-to-Spotify-and-back loop first.

**Suggested order [Inference]:** web live view, then observation in real classes, then native watch only if instructors ask for timed wrist cues. Because three rivals already advertise a watch, ask about it early rather than assume it can wait.

---

## 5. Time: what we can honestly claim

| Evidence | Figure | Strength |
|---|---|---|
| New yoga teachers, per class | about 1–3 hours | Extract; training and vendor blogs such as [Brett Larkin](https://www.brettlarkin.com/how-many-hours-a-week-do-yoga-teachers-work/) and [Sage Rountree](https://sagerountree.com/how-to-plan-yoga-class-without-spending-three-hours/); summary did not map every figure to a page |
| Experienced yoga teachers | 5–15 minutes | Extract; includes vendor claims |
| Pilates with a saved library | 10–15 minutes | Extract; training-company claim — [Go Pilates Academy](https://gopilatesacademy.com/how-to-plan-a-pilates-class/) |
| One coached yoga teacher | 150 to 45 minutes | Extract; seller's case study — [Comfort Zone](https://www.comfortzoneyoga.com/mentorship) |
| First cycling class, then later | 4 hours, then about 1 | Earlier notes; one instructor |
| One Pilates playlist | about 1 hour | Earlier notes; one instructor |
| Learning a Les Mills release | 30 minutes to 6 hours by format | Extract; one instructor — [A Lady Goes West](https://aladygoeswest.com/how-to-learn-les-mills-choreography/) |
| **School teachers using ChatGPT** | 81.5 to 56.2 min/week, a 31% saving | Extract; randomised trial, 259 teachers — [NFER](https://www.nfer.ac.uk/publications/chatgpt-in-lesson-preparation-a-teacher-choices-trial/). **Not Pilates.** |

**No measured planning time for Pilates instructors was found.**

### Illustrative weekly model (every input is an assumption)
| Instructor | Now | With copy/tweak and playlist reuse | Saving |
|---|---|---|---|
| New, 3 fresh plans and 2 playlists | 3×60 + 2×60 = **300 min** | 1×60 + 2×20 + 1×60 + 1×20 = **180 min** | 120 min |
| Experienced, 1 repeated plan and 1 playlist | 20 + 60 = **80 min** | 15 + 25 = **40 min** | 40 min, mostly music |
| Experienced, already reuses both | 15 + 10 = **25 min** | 10 + 10 = **20 min** | 5 min |

- Copying is free in Notes, so much of this saving comes from **reuse as a habit**, not from our software. Compare against people's current method, not against starting from scratch.
- Importing costs time up front. If checking an imported plan takes 8 minutes and each later reuse saves 4, it pays back after two reuses.
- Do not publish "save X hours". Measure first with the same instructor, a comparable brief and both methods in random order, including correction time.

---

## 6. Fifteen testable requirements

Thresholds are **proposed targets**, not findings. Test with at least 8 instructors, including some over 45, in a real studio with music and dimmed light.

| # | Requirement | Pass test | Basis |
|---|---|---|---|
| R1 | The live view shows now, springs/setup, side, next, and time left. Everything else is one tap away. | After one glance of 2 s or less, 90% can say the current move, springs and next move. | Cooks wanted quantities in-step; rivals' shared fields; NHTSA as proxy |
| R2 | Two views: one big step, and a whole-class list. The last choice is remembered. | Newer and experienced users each finish a mock class in their preferred view; switching takes one tap. | Experienced cooks often did not need steps |
| R3 | Text has two sizes: "in hand" and "on a stand", the latter at least 55 px on phone and 48 px on tablet for the key line. | Read correctly at 0.4 m and 1.0 m in studio light without reading glasses. Floor use at 1.5 m is not claimed on phones. | Arcminute calculation above |
| R4 | The current step has a bold, non-subtle marker and survives interruption. | After a 30 s interruption and an app switch, 95% resume at the right step within 3 s. | Altmann; Trafton |
| R5 | The teacher advances the class. Timers never change the step by default. | Timer reaches zero and the step stays put; going back takes one tap. | [Assumption] from "teach the body in front of you" |
| R6 | Instructor's own notes always appear in live view, shortened to a few words. | 100% of added notes appear; nothing is silently cut off. | BODYBAR review (one) |
| R7 | The screen stays awake, and says so if it cannot. | 60 minutes untouched on iOS 18.4+ and Android, installed and in browser, including low-power mode and return from a music app. | MDN; recipe app sleep problem |
| R8 | "Ready offline" appears only after the full plan is stored and checked. | Airplane mode, force-quit, reopen: the whole class works. | Planning Center's limit; OnSong crash review |
| R9 | The app makes no sound and never stops the music by default. | Spotify and Apple Music play uninterrupted for 60 minutes over Bluetooth and cable. | Developer reports on iOS audio |
| R10 | "Running late" offers cuts chosen during planning and protects two-sided balance. | In a mock class 6 minutes behind, a valid shorter plan takes 2 taps or fewer, and no one-sided result occurs. | Vendor guidance on cuts |
| R11 | Each exercise can hold one easier and one harder option, and can be swapped live without changing the saved plan. | Swap in 5 s or less; original intact after class. | Hurt-knee account; mixed-level guidance |
| R12 | Springs are linked to a studio's machine profile. Unmatched machines show a warning, never an automatic conversion. | Opening a plan at another studio flags every unmatched setting. | Earlier notes on springs; need is an [Assumption] |
| R13 | A one-page rehearsal card prints or exports, in large type. | Readable at 0.6 m; fits one page for a 50-minute class; no login needed. | Post-it backup; forgotten notebook; anti-phone views |
| R14 | A sub can open a shared plan with level, machine, music link and allowed changes. No named client health details by default. | An unfamiliar instructor can explain the class after 5 minutes. No account required to view. | Sub guidance (mostly vendor); privacy is an [Assumption] |
| R15 | After class, one tap records "taught" and an optional one-line note. Repeats can be viewed by class slot. | 10 s or less; user can find what Tuesday 9 am did last time. | Rountree's one-line reflection ([template](https://sagerountree.com/yoga-sequencing-lesson-plans/)); weekly reuse. Repeat-client need is an [Assumption] |

**Build first:** R1, R4, R6, R7, R8, R9, R13. They decide whether anyone trusts it in class. 
**Do not build yet:** voice control, spoken cues, automatic advancing, foot pedals, client-facing screens. No instructor evidence was found for them.

**What would change this direction:** if most observed instructors never look at a plan mid-class, make the rehearsal card the product and keep the live view minimal. If most already wear a watch and want time cues, move native watch work forward.

---

## 7. Interview script: 12 questions (about 35 minutes)

Recruit a mix: under 1 year and over 5 years; one studio and several; franchise and independent; at least one owner. Do not describe the product until the end. Ask about events, not opinions. Stay quiet after each answer.

1. Tell me about the last class you taught, from when you started getting ready to when you left.
2. Where did what you taught in that class come from?
3. Could you show me whatever you prepared for it, if anything? *(Ask permission before any photo. Hide client names.)*
4. During that class, how did you know what came next?
5. Where were your belongings and devices during the class, and what, if anything, did you use them for?
6. Tell me about the most recent time a class went differently from what you expected. What happened next?
7. How did you keep track of time in that class?
8. Walk me through how the music got from your choice to the speakers.
9. Tell me about the last time you taught in a room or on equipment that was not your usual. What did you do beforehand?
10. Tell me about the last time you covered someone's class, or someone covered yours. What information changed hands?
11. Think of someone who came more than once in the same week. What did you teach each time, and how did you decide?
12. What have you tried to make getting ready or teaching easier? What did you keep, what did you stop, and what did it cost?

**Useful neutral follow-ups:** "What happened then?" "How often in the last two weeks?" "Can you show me?"
**Avoid:** "Would you use…?", "Is it frustrating when…?", "Do you forget…?", or naming phones, watches, AI or timers first.
**Then observe:** with studio permission, watch one class per person. Count looks at any notes, clock or device, how long each lasted, and when it happened. Do not film clients. Observation is stronger than recall for the central question.
**Time diary:** ask for start and stop times for planning and playlists for one week, separating new work from reuse.

## Remaining gaps
- How often instructors look at notes, clients' real reactions, and instructor-specific studio device rules.
- First-hand evidence on translating springs between machines, and on repeat clients.
- Real-device tests: wake lock, app switching, audio mixing and Bluetooth have not been tried here.
- Forums such as r/PilatesInstructors were not reachable and deserve a manual read.
