# Pilates app: look, retention, usability, music and features

2 January 2027. Follows *Pilates platform strategy*. Detailed notes and every source are in `research_notes/Pilates app design music and features/`.

## The answer

**Build the app around the teacher's last class, not a blank page.** Each week it should already hold last week's class, show what the teacher wrote about it, and need only a small change.

| Question | Recommendation | Confidence |
|---|---|---|
| **Look** | Each class is drawn as a line of black figures that rises with effort. Anything the teacher adds is violet | Medium-high that it stands out, low that looks alone sell |
| **Retention** | Plan from something you have, teach it, note one thing, find it ready next time | Medium |
| **Usability** | Three places: Week, Classes, Kit. Teaching the next class takes one tap | Medium-high |
| **Music** | The teacher rates songs by where they fit in class. One button sends the list to almost any music service | High that it works, **low that people will pay for it** |
| **Features** | 15 plain ones first, then the sub card. No AI class generator | Medium |

**I built a working version to test the design.** It is an interactive prototype with sample data, not the finished app.

**The main gap:** no Pilates teacher has been interviewed or has tried it. Ten conversations would now teach you more than more desk research.

## 1. What it should look like

I looked at the store screens of ten rivals.

- **Six of ten use serif headlines,** mostly over cream, sage, green or terracotta.
- **Kora is the boldest,** in black and neon.
- **All ten show a class as a text list, photo thumbnails or a timer.** I saw none that draws the class as one picture.

| Element | Choice | Why |
|---|---|---|
| **Signature** | A line of figures, rising and falling with effort | The teacher sees the shape of the class before reading it. It also becomes a shareable poster |
| **Colour** | White, near-black ink, flat lilac, violet | Away from the cream and green crowd |
| **Violet** | The teacher's own notes, and the action waiting for them | They can see at once which words are theirs |
| **Type** | Familjen Grotesk for titles, Atkinson Hyperlegible Next for everything else | The second was designed for legibility. Both are free |
| **Springs** | Outlined, lettered discs plus words: "2 red, 1 blue" | Still readable without colour |
| **Figures** | Solid ink, no face, skin or hair, three body builds | No single "Pilates body", and far cheaper than filming |
| **Teaching view** | White by default, with a dark option | Dark text on white is the safer start in a bright studio |

**Limits.** A qualified teacher must correct every figure before launch. I found only weak evidence that beauty raises what people will pay.

## 2. What keeps teachers coming back

> **Plan from something you already have → teach → note one thing → find it ready next time.**

- **What counts as a real start:** two classes taught on different days within 14 days, at least one from a saved class. This is my definition and needs testing.
- **Trial:** 30 days, no card, no automatic charge. Reading and exporting stay free afterwards.
- **Reminders:** at most one per teaching day, for a class they entered.
- **Breaks:** let them pause. Teaching is seasonal.
- **Leave out** streaks, points, badges and leaderboards. Holidays and illness would punish people for things they don't control.

**Reliability comes before all of it.** I checked 2,525 reviews of 23 neighbouring apps:

- 52 described a failure in front of a class, band, congregation or paying client.
- 68 described lost work.
- Leaving out one recipe app's pricing revolt, unreliability explained 30 of 57 departures. Price explained 9.

**Be realistic about the numbers.** Losing 6% of customers a month leaves about 48% after a year. The median business app renews 40% of its annual plans, and health and fitness apps 25% ([RevenueCat](https://www.revenuecat.com/blog/growth/average-subscription-renewal-rates-by-app-category)). No figures exist for Pilates planners.

## 3. How it should work

| Job | Design | Prototype |
|---|---|---|
| Repeat last week's class | Saturday is empty, so it offers what that group did last time | 2 taps |
| Swap one exercise and move another | Tap Move, then tap the gap. Dragging also works | 7 taps |
| Start teaching | One button on the first screen | 1 tap |
| Teach elsewhere | It flags missing springs and equipment. **It never converts springs** | Tested |
| Running late | Enter the minutes left. It suggests cuts, removes both sides together and keeps the closing stretch | Tested |
| Hand to a sub | A plain card. Your cues stay private unless you include them | Tested |
| Undo | Always visible, and names what it will undo | 50 random moves and 50 undos lost nothing |

**Teaching view:** exercise name at least 56 px, springs 40 px, next move 28 px, and three big buttons: Back, Late, Next. It always shows what to change next, such as "red off".

@@REVIEW@@

## 4. Music: every option

### Three separate questions
1. **Can the app build the list?** Yes, for almost every service.
2. **Does the teacher's music account allow use in class?** Personal Spotify, Apple Music and similar plans don't.
3. **Is the room licensed?** That depends on the country, the studio and who runs the class.

Solving the first doesn't solve the other two. The app should never say "licensed" or "you're covered".

### Sending playlists: what to build

**Use [Soundiiz](https://soundiiz.com/api/doc/public_import.md), a playlist transfer service.** Our app sends it a song list and gets back a link. The teacher opens it and picks their music service.

**I tried it.** Ten songs went in and all ten appeared in order. It offered more than 30 services and hadn't asked for a sign-in by that point. I didn't connect a music account, so matching and the finished playlist are untested.

| Service | What outside apps may do | Decision |
|---|---|---|
| **Soundiiz** | Free link, up to 200 songs, no key | **Build now.** Ask them in writing about commercial use |
| **Copy list** | Works anywhere | **Build now** as the fallback |
| **Apple Music** | [May create playlists](https://developer.apple.com/app-store/review/guidelines/) but not charge for access, even indirectly | Direct export later, free, once Apple confirms |
| **Spotify** | [Bans products for businesses](https://developer.spotify.com/policy), song analysis and AI use | Through Soundiiz or a pasted link only |
| **YouTube Music** | The default allowance covers about 5 to 9 playlists a day for *all* users | Same |
| **Amazon Music** | Closed beta | Same |
| **TIDAL** | Non-commercial only, no business products | Same |
| **Deezer** | Approved non-commercial apps only | Same |
| **SoundCloud** | Paid account and case-by-case approval | Same |
| **Pandora, Qobuz, Beatport** | Partners or approval only, as reported | Same |
| **TuneMyMusic** | Similar to Soundiiz, but a key needs a paid plan | Backup |
| **Beatsource** | Merging into Beatport | Skip |

### Music a teacher can use in class

| Situation | Realistic option | Rough cost to the teacher |
|---|---|---|
| **Employed at a licensed US studio** | Known songs from a source that allows class use | $0 for the room licence |
| **US, rented hall** | YogiTunes Professional, tied to the teacher. Or Feed Originals downloads | About $168 or $1,020 a year |
| **UK, community hall, 3 classes a week** | Known songs under PPL, plus PRS if the hall lacks it | £345 + VAT, plus about £217 |
| **Australia, 3 classes a week** | OneMusic instructor licence | About A$917 to A$953 a year |
| **Online or recorded** | No music by default. Otherwise Feed downloads, or YogiTunes Plus in the US | $85 or about $18 a month |

The YogiTunes, UK and Australian prices come from search extracts because those pages were blocked. **Check them before telling a teacher.**

### Streaming inside our own app

| Option | Verdict |
|---|---|
| **Feed.fm** | Possible later. From $75 per location a year, but its location contract covers background music only. Needs a deal that names our teachers |
| **Melodial** | **Not for teachers who move around.** Its licence covers one address, although some of its sales pages say "any venue". Its Canadian licence says all the music is AI-generated |
| **Soundtrack, Rockbot, CloudCover** | Exclude instructor-led classes |
| **Our own library** | About $125,000 in year one with human musicians, or $15,000 with licensed AI tools. Too early |
| **Suno, Udio, ElevenLabs** | Avoid: lawsuits, or terms that don't allow building a library |

### The playlist feature
- **Rate each song with one tap:** Settle, Build, Work or Peak. No tempo data to buy.
- **Default next week to "same list, change 4".**
- **Add two calm spare songs** so the room never goes silent when class runs over.
- **Mark unchecked lyrics "not checked".** Never imply they're clean.
- **Start with about 240 hand-rated songs,** not the 1,000 to 2,000 I suggested before.
- **Don't** match songs to single exercises or show "now playing" as a guess.

**When to stop:** if the first ten teachers only paste a playlist link, ship that and put the effort elsewhere.

## 5. What else it should offer

I scored 90 ideas. The scores are my judgment, tested under different weightings. Teach again, search and autosave stayed in the top ten every time.

| When | Features |
|---|---|
| **First 8 weeks** | Autosave and undo, offline, export, phone and laptop, simple sign-up, class builder, teach again, paste a class, search, your own exercises, teaching view, screen stays on, print, playlist link, hours taught |
| **Next** | Sub card, then AI for lines it can't read, photos of notes, springs by studio, full week view, songs |
| **Later, if people ask** | Apple Watch, filmed exercises, private-client notes, shared studio library, recording a live class |
| **Never** | AI writing whole classes, "safe for pregnancy" labels, automatic spring conversion, payments and bookings, leaderboards |

**Five ideas that could set it apart**
1. **Shoebox:** paste years of notes at once and get a searchable library.
2. **Last time, this time:** open the plan with your own note from last week.
3. **Adjust:** one button for running late or "no wrists today".
4. **Sub card with a reply:** the sub reports what they actually taught.
5. **Teaching record:** hours add up by themselves, with certificates and renewal dates. This gives trainees a reason to join before they have any classes.

**Nobody asked for AI** in the 926 planning-app reviews checked. Use it quietly to tidy notes.

**Planning isn't teachers' biggest worry.** In a [UK survey of 204 teachers](https://www.insure4sport.co.uk/blog/yoga-pilates-teacher-survey-uk-2026/), 47% said finding students was hardest. Don't promise to fix their income.

## 6. Building it

**An installable web app that saves on the phone first, then syncs.** `build_blueprint.md` has the data design, tests and week-by-week plan.

- **Week 1:** check saving and screen-on behaviour on real iPhones before drawing more screens.
- **Week 3:** if two devices can't edit offline without losing work, switch to a ready-made sync service.
- **Running cost, without AI:** about $56 a month for 100 teachers, $192 for 1,000 and $279 for 5,000, plus payment fees. These are estimates, mostly from prices in search extracts.

The prototype shows the full vision, including songs and springs by studio. **The eight-week version is smaller:** a dated list of classes, a playlist link and one set of springs.

## 7. What to do next

| Step | Carry on if |
|---|---|
| **1. Show the prototype to 10 teachers.** Ask for their last three classes and playlists first | 5 raise planning or finding old classes as a chore before you do |
| **2. Turn their notes into a library by hand** | At least 4 teach a second class from it within 14 days, unprompted |
| **3. Collect 30 real notes files,** with permission | At least 80% of classes split correctly and no line is lost |
| **4. Send 20 songs to four music services** | 18 of 20 are right, and a repeat takes under a minute |
| **5. Email Soundiiz, YogiTunes, Feed.fm and Apple** | Clear written answers |

## 8. How far to trust this

- **Strong:** the service rules and contracts I read first-hand, the reliability pattern in reviews, and the prototype checks.
- **Moderate:** the retention model, feature order and look.
- **Weak:** demand for music, willingness to pay, and anything marked as a search extract.
- **Not done:** teacher interviews, real iPhones, hands-on use of rival apps, and legal advice.

**This corrects the earlier report:** export to most services no longer has to wait for Apple, 240 starter songs should be enough, and the teaching view should start light.

@@TIME@@
