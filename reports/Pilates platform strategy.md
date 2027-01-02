# How to make a stellar platform for Pilates instructors

1 January 2027. Builds on, and in places corrects, `Pilates instructor app landscape.md`.

## The answer

**Build the place a teacher keeps, finds and reuses every class they teach, and make it impossible to lose one.** Add music that fits the plan as the thing rivals lack. Then find out whether studios will pay for it, because teachers alone probably won't support a business.

**Don't build the whole platform yet.** Spend the next 6 to 8 weeks getting people to pay for a small version. Three findings drive that:

1. **A strong planner already exists.** Go Pilates Academy's app claims notes import, real class timing, flow checks, spring translation, offline teaching, subs and studio standards for $14.90 a month. Plenty Flow does much of the rest for free: pasted notes, springs per studio, weekly planning and a play mode. Another good planner is not an opening.
2. **Nobody has visibly won.** No dedicated planner I checked has more than 20 ratings in the US, UK, Australia or Canada. Most launched in 2026. That could mean an open market or a small one.
3. **Teachers praise simple things.** In 32 written reviews of instructor tools, the most common theme was saving time or effort (17). The most specific was keeping and finding their own classes (12). Three mentioned music, one AI and one springs. All seven low ratings involved bugs, lost work or blocked sign-up.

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

**Pasting notes is harder than it looks.** My first importer read only 10 of 29 realistic lines correctly and turned headings into exercises. After a rewrite it reads all 54 test lines and shows what it left out. I wrote those lines myself, so collect 30 real teachers' notes before trusting it. This is the feature to get right first.

## Music: what works and what's allowed

> **Updated 2 January 2027:** the music advice here is partly replaced by *Pilates app design music and features*. Playlists can go to most services through a transfer link without waiting for Apple, and about 240 starter songs should be enough, not 1,000 to 2,000.

**I tested it on about 32,800 real song records.** The class plan and teacher timing were my assumptions.
- About 50 songs that **range from calm to high energy** are enough to fit a class plan closely. About 100 give a month without repeats.
- If every song is upbeat, the mismatch roughly doubles. Many teachers may simply lack calm songs, so suggesting them could be worth more than clever ordering.
- If each section runs just 10% off schedule, the music ends up over a minute out somewhere in 84% of simulated classes.
- A smooth energy curve with two spare songs then works as well as exact fitting, and the music doesn't run out.

**What the rules say, read first-hand:**

| Service | Verdict |
|---|---|
| **Spotify** | No. Its [policy](https://developer.spotify.com/policy) bans products "targeted for use by businesses" and names dance studios |
| **Apple Music** | Possible. [Apps can create playlists](https://developer.apple.com/app-store/review/guidelines/), but can't charge for access, directly or indirectly. Playing a set song at a set moment needs rights-holders' permission |
| **Our own song list** | Safest start: copy the list, or paste a playlist to reorder |

**The hidden cost:** Apple doesn't supply tempo or energy data, and the data I tested with can't be used in a product. Someone has to rate about 1,000 to 2,000 songs by hand.

None of these makes music legal to play in a studio. Say so plainly in the product, as ClassComposer does in its terms.

ClassComposer already matches music to each section for free in early access. The combination to beat it with is real reformer depth plus music, and either side could copy the other.

## The business case is the weak point

- **Teachers alone lose money:** about $64k revenue in year 3 and a $33k loss, before paying you. Paying one founder $90k needs about 1,400 steady subscribers.
- **With 68 studios it only breaks even:** about $105k revenue and $4k left over.
- **Studios decide it:** in 20,000 simulated versions, the number of paying studios mattered most by a wide margin. Under 1% cleared $90k in year 3.
- **But no evidence was found that small studios would pay.** Owners' loudest complaint is finding and keeping teachers, not class plans.

Nearly all those inputs are assumptions. They show what matters, not what will happen.

**The case against building:** the people with the problem are few and modestly paid, with many cheap or free tools. The people with money haven't been shown to have the problem. If the tests below fail, stopping is the right result.

## The next 8 weeks

| When | Do | Carry on if |
|---|---|---|
| **Week 1** | Teach one real class with each of Go Pilates, Plenty Flow, ClassComposer and Class Vault. Check whether Inpulsd still exists | **None** of them imports your notes cleanly, finds and reuses classes, works offline and gives you a usable playlist |
| **Weeks 1–3** | Interview 10 teachers, 15 studio owners and 10 training schools. Watch 8 classes | Teachers describe losing or rebuilding classes without being prompted |
| **Weeks 2–4** | By hand, for 10 teachers: turn their notes into a searchable library and order a playlist for next week | Half come back the next week. For music: they keep at least 70% of the songs |
| **Weeks 4–8** | Ask for money, as below | See below |

**Who to recruit.** Start with teachers in training or their first two years, working at independent studios. For owners, put studios with 2 to 5 locations and employed teachers first, then single studios hiring new graduates. Skip studios where the owner teaches most classes.

**Three asks for money:**

| Buyer | Offer | Pass mark |
|---|---|---|
| **Teachers** | $129 for a founding year, offered directly to 100 who fit, found through schools, studios and introductions. Start recruiting in week 1 | 25 pay. This is deliberately tough: these are personal offers, not website visitors |
| **Studio owners** | $499 once: their notes become 12 classes a new teacher or sub can teach | 5 of 15 pay. With 2 to 4, interview 10 more before deciding. With 0 or 1, drop studios |
| **Training schools** | Free for students until three months after they graduate. Nothing of the school's own material is uploaded | 3 of 10 agree within four weeks |

**What each result means:**
- **Teachers pay and three schools agree:** build the teacher version. Keep costs very low, because 25 founding payments is only $3,225 and proves interest, not a business. Continue after launch only if 40% of payers use it weekly in week 8.
- **Owners pay $499:** that proves they want the service, not software. Before building the shared library, get them to pay for a 3-month pilot of it ($237).
- **Neither:** stop.

**Training schools are a way in, not a growth engine.** A rough estimate is that 20 schools would bring about 43 paying users a year, far from the 1,400 needed to pay a founder. Trainees do have to plan classes, and two schools already give students free access to outside fitness software. But trainees have no old classes to search yet, so the library only pays off once they are teaching. Schools may also refuse in order to protect their course material.

Approach first: The LAB (Chicago), Arizona Pilates Studio, Soteria (Florida), Pilates Education Institute and Integrate Academy (UK). Details are in `training_schools.md`, mostly from search extracts.

The prices and pass marks are my judgment. Interview scripts are in `live_teaching_ux.md` (teachers) and `studio_buyer.md` (owners).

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
| Schools will pass it to students | Low | Two similar free-access deals found; none for a class planner |

Reddit and Facebook, where teachers talk most, were not reachable. No teacher or owner was interviewed. No rival app was used. Most business and legal facts come from search extracts, and this isn't legal advice.

## Time spent

Started 15:22 UTC, finished 16:44 UTC. **This did not reach three hours of active work.** Long pauses and restarts are in that span. `worklog.md` has the timestamps, and the git history is a second record.

**Supporting notes** are in `research_notes/Pilates platform strategy/`: rivals, exercise and spring knowledge, legal and privacy, music, live teaching, studio buyers, booking systems, training schools, business model, and the code for both experiments.
