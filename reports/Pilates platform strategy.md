# How to make a stellar platform for Pilates instructors

1 January 2027. Builds on, and in places corrects, `Pilates instructor app landscape.md`.

## The answer

**Build the place a teacher keeps, finds and reuses every class they teach, and make it impossible to lose one.** Add music that fits the plan as the thing rivals lack. Then find out whether studios will pay for it, because teachers alone probably won't support a business.

**Don't build the whole platform yet.** Spend the next 6 to 8 weeks getting people to pay for a small version. Three findings drive that:

1. **A strong planner already exists.** Go Pilates Academy's app claims notes import, real class timing, flow checks, spring translation, offline teaching, subs and studio standards for $14.90 a month. Another good planner is not an opening.
2. **Nobody has visibly won.** No dedicated planner I checked has more than 20 ratings in the US, UK, Australia or Canada. Most launched in 2026. That could mean an open market or a small one.
3. **Teachers praise simple things.** In 32 written reviews of instructor tools, 12 praised keeping and finding their own classes. Three mentioned music, one AI and one springs. All seven low ratings involved bugs, lost work or blocked sign-up.

[Try the prototype](https://claude.ai/artifact/JaJBbZfGE9NoyLSo6GcsAf). It is private to you and uses sample data.

## What changed from the first report

| First report | Now |
|---|---|
| Inpulsd is the main all-in-one rival | Apple's lookup didn't return it in five countries and its site didn't load. Check that it still exists |
| Go Pilates is a low-cost planner with import | It is the strongest planner found, and it never mentions music |
| The gap is songs lined up with exercise blocks | Not worth building. Apple's rules require separate permission, and teaching drifts off schedule anyway |
| Spotify has limits | Spotify is ruled out |
| The Class Plan has no teaching mode | It has one, called "Run Class" |

## What would make it stellar

Ordered by strength of evidence, not by how exciting it sounds.

| | What the teacher gets | Why |
|---|---|---|
| **1. Nothing is ever lost** | Saves as you type, undo everywhere, works offline, export any time | Lost work and failures sit behind the worst reviews |
| **2. Every class, findable** | Paste old notes; search by exercise, studio or note; "teach again" | The most specific praise in reviews; experienced teachers describe reusing plans |
| **3. One plan, many classes** | One weekly plan, with changes for each group and each studio's machines | Five reviews mention several studios or formats |
| **4. Calm in the room** | Current move, springs, side and next, in big type; the teacher moves it on; "running late" offers cuts | Eight reviews mention seeing the plan while teaching, three of them critical |
| **5. Music that fits** | A song order that rises and falls with the class, instrumental when cueing is heavy, two calm spares at the end | Our test and the main gap in Go Pilates. **Demand is unproven** |
| **6. Hand it over** | A card a sub can teach from, with no client health details | Likely the bridge to studios. **Demand is unproven** |

**Leave out for now:** generated classes as the headline, a huge video library, client health notes, bookings, payments, automatic spring conversion and any "safe for" badge. Spring colors mean different things on different brands, and client health notes are the biggest jump in legal exposure.

## Music: what works and what's allowed

**I tested it on about 32,800 real song records.** The class plan and teacher timing were my assumptions.
- About 50 suitable songs are enough to fit a class plan closely. About 100 give a month without repeats.
- If each section runs just 10% off schedule, the music ends up over a minute out somewhere in 84% of simulated classes.
- A smooth energy curve with two spare songs then works as well as exact fitting, and the music doesn't run out.

**What the rules say, read first-hand:**

| Service | Verdict |
|---|---|
| **Spotify** | No. Its [policy](https://developer.spotify.com/policy) bans products "targeted for use by businesses" and names dance studios |
| **Apple Music** | Possible. [Apps can create playlists](https://developer.apple.com/app-store/review/guidelines/), but can't charge for access, directly or indirectly. Playing a set song at a set moment needs rights-holders' permission |
| **Our own song list** | Safest start: copy the list, or paste a playlist to reorder |

None of these makes music legal to play in a studio. Say so plainly in the product, as ClassComposer does in its terms.

ClassComposer already matches music to each section for free in early access. The combination to beat it with is real reformer depth plus music, and either side could copy the other.

## The business case is the weak point

- **Teachers alone:** the base case reaches about $105k revenue in year 3 and roughly breaks even before paying you. Paying one founder $90k needs about 1,400 steady subscribers.
- **Studios decide it:** in 20,000 simulated versions, the number of paying studios mattered most by a wide margin. Under 1% cleared $90k in year 3.
- **But no evidence was found that small studios would pay.** Owners' loudest complaint is finding and keeping teachers, not class plans.

Nearly all those inputs are assumptions. They show what matters, not what will happen.

**The case against building:** the people with the problem are few and modestly paid, with many cheap or free tools. The people with money haven't been shown to have the problem. If the tests below fail, stopping is the right result.

## The next 8 weeks

| When | Do | Carry on if |
|---|---|---|
| **Week 1** | Use Go Pilates, ClassComposer and Class Vault for one real class each. Confirm whether Inpulsd exists | One of them doesn't already solve it |
| **Weeks 1–3** | Interview 10 teachers and 15 studio owners. Watch 8 classes | Teachers describe losing or rebuilding classes without being prompted |
| **Weeks 2–4** | Offer teachers a hand-made service: send your notes, get back a searchable library and a playlist for next week | Half come back the next week |
| **Weeks 4–8** | Ask for money: $129 a year from teachers; from owners, $499 once to turn their notes into 12 classes a new teacher or sub can teach | 25 of 100 teachers pay, **or** 5 owners pay |

The prices and pass marks are my judgment. Interview scripts are in `live_teaching_ux.md` (teachers) and `studio_buyer.md` (owners).

**If teachers pay but owners don't,** keep it a small, cheap-to-run product. **If owners pay,** build the shared studio library next. **If neither does,** stop.

## If it passes: what to build, in order

1. **Teacher version, on the web.** Import, library, weekly plan, teaching view, printable card. A web app can keep an iPhone screen awake and work offline.
2. **Music.** Our own hand-checked song list first, then free Apple Music export once Apple confirms it's acceptable.
3. **Studio version.** Shared library, who taught what, sub handover. Keep it optional for contractors, because dictating class content can affect their employment status.
4. **Watch app,** if watched classes show teachers need it. Kora and Cadence users praise theirs, and complain when it stops.
5. **Booking links.** Calendar first, then Mindbody or Momence. Don't replace the booking system.

Make it a separate product from Diastole, with its own accounts and data. The prototype is for interviews, not a base for the real thing.

## How sure I am

| Claim | Confidence | Why |
|---|---|---|
| Spotify is not usable | High | Policy read directly; the application to us is my reading |
| Go Pilates is the strongest planner | Medium | Its own page read in full; not used |
| Keeping and finding classes matters most | Medium-low | 32 reviews, 20 of them from two apps, possibly some from friends |
| Teachers want plan-matched music | Low | Nobody in the reviews asked for it |
| Studios will pay | Low | No direct evidence found |

Reddit and Facebook, where teachers talk most, were not reachable. No teacher or owner was interviewed. No rival app was used. Most business and legal facts come from search extracts, and this isn't legal advice.

## Time spent

See `worklog.md` for timestamps, including pauses.

**Supporting notes** are in `research_notes/Pilates platform strategy/`: rivals, exercise and spring knowledge, legal and privacy, music, live teaching, studio buyers, booking systems, business model, and the code for both experiments.
