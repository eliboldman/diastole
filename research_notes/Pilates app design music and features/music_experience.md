# Music experience: what teachers need and what to build (2 January 2027)

Extends `../Pilates platform strategy/music_architecture.md` and `music_experiment.md`.
**Tags:** [P] page opened, [S] search extract only, [I] my inference, [T] my simulation, [N] earlier project notes. Not legal advice. Nothing was tried against a live music service.

## 1. Verdict

**Build a song memory, not a playlist generator.** The teacher keeps songs, says where each one fits with one tap, and the app orders them to suit the class. Next week's default is *"last week's list with a few songs changed"*, not a new list.

1. **One-tap rating by place in class** (Settle, Build, Work, Peak). Teachers already sort music this way. In simulation a rough rating captured most of the benefit of exact data.
2. **No tempo or energy data service in v1.** Nothing found supplies legal, reliable energy data for known songs at a small-product price with clear storage terms. The teacher's tap is the data.
3. **One export button that reaches most services.** Soundiiz has a free, keyless import link that accepts song titles and ISRCs. Its terms allow integration without prior agreement. We hold no streaming login.
4. **Don't claim to know what is playing, and don't auto-control music, in the web version.** Show the plan, labelled as the plan.
5. **Start with about 240 hand-rated songs, not 1,000 to 2,000.** Three styles of 80, each spread from calm to strong.
6. **Silence is a real choice** for any block or the whole class.

**Confidence:** high on the technical and terms points read first-hand; medium on the design; **low that music alone makes anyone pay**. Nothing here changes the earlier finding that few reviewers ask for it.

## 2. What changes from the earlier notes

| Earlier | Now | Evidence |
|---|---|---|
| Export is Apple-only, or a plain list | Soundiiz import link: 1–200 tracks, optional ISRC, chosen destination, link lasts 24 hours, no key, 10 requests a minute per IP | [API page](https://soundiiz.com/api), [spec](https://soundiiz.com/api/doc/public_import) [P] |
| "No partner API was confirmed" | Terms of 1 Dec 2026 let you "integrate public API and MCP interfaces without prior agreement", and use standard offers for "your own business needs". You may not resell access or imply official approval | [Terms PDF](https://soundiiz.com/data/termsofservice/Terms_of_Service_SOUNDIIZ20261201EN.pdf) [P] |
| FlowPlaylist writes to Spotify | It now sends people through Soundiiz. It also tells teachers Spotify is for personal listening, even on Premium | [Pricing](https://flowplaylist.com/pricing) [P] |
| Essentia or librosa needed to analyse files | Apple's Music Understanding framework (iOS, macOS 27) gives tempo, pace, loudness, structure and instrument activity, including vocals, offline. **It refuses DRM-protected audio** | [Docs](https://developer.apple.com/documentation/musicunderstanding), [session](https://developer.apple.com/videos/play/wwdc2026/253), [error list](https://developer.apple.com/documentation/musicunderstanding/musicunderstandingerror) [P] |
| Avoid repeats as a core promise | Weak evidence that clients notice. Make it a gentle default | Section 3 |
| 1,000–2,000 starter songs | About 80 *well-spread* songs per style gave a four-week gap | Section 7 [T] |

## 3. How teachers make playlists now

First-hand evidence is thin. Most of it is a handful of individuals, and Reddit could only be seen through extracts.

**Time**
- One Pilates teacher: "a good straight hour of focus" per playlist [N, [McCorry](https://catrionamccorry.substack.com/p/whats-on-my-pilates-playlist-rotation)].
- A cycling instructor with well-sorted music: about 10–30 minutes [S, [Indoor Cycling Association](https://indoorcyclingassociation.com/here-are-thousands-of-songs-categorized-by-bpm-to-help-you-quickly-create-playlists-for-your-profiles/)].
- ClassComposer, a vendor, says a curated pool makes it "a 10-minute task" [P, [guide](https://classcomposer.app/guides/pilates-class-music/)].
- A Peloton figure of 2–3 hours covers building the whole ride, not just music [S, [Peloton](https://www.onepeloton.com/en-GB/blog/how-peloton-instructors-put-together-a-class)].
- **Meaning:** a sorted personal library plausibly saves more time than a generator [I]. Measure it.

**Method**
- Sort by place in class. One yoga teacher keeps five playlists: opening, beginning groove, peak groove, wind down, savasana. Another keeps folders for warm-up, cool-down and tempo [S, [IDEA](https://www.ideafit.com/group-exercise-music-playlists)].
- A Pilates teacher uses "Light build", "Pump" and "Last song", and reuses lists that worked [N, [Paige](https://paigelovespilates.substack.com/p/i-systematize-my-pilates-class-playlists)].
- Discovery comes from Discover Weekly, new-release Fridays, Shazam and other teachers' lists [S, [ClassPass](https://classpass.com/partners/blog/instructors-share-their-secrets-for-finding-new-music), IDEA above].
- Barre matches left- and right-side songs for length and speed, so both sides get equal work [P, [Sculpt Cues](https://www.sculptcues.com/blog/barre-class-music/)]. Useful for side-lying and single-leg reformer work too [I].

**Frustrations**

| Problem | What was found | Strength |
|---|---|---|
| New list every class | A newer Pilates teacher doesn't "love" it. One reply: make three and rotate [S, r/pilates, Dec 2024, seen in search only] | One thread |
| Repeats | Another teacher: same playlist for 1.5 years, "i don't think anyone noticed" [S, same thread]. No client complaints about repeats found | Weak, and points *against* the worry |
| Explicit lyrics | One client left a dance-Pilates class over obscene lyrics [S, [Aish](https://aish.com/?p=89437)]. Some facilities require clean music [S, [ACSM](https://acsm.org/workout-playlist-group-exercise/)]. Les Mills instructors report no complaints [S, [thread](https://www.lesmills.com/jp/articles/lyric-debate)] | Rare but costly |
| Volume | A TikTok teacher describes music "so insanely loud" that the instructor shouted, and classes so quiet they fell flat [P, quoted by [Sculpt Cues](https://www.sculptcues.com/blog/pilates-class-music/)] | Good, both directions |
| Music runs out | A group instructor's RockMyRun review: "a long awkward silence", so don't use it for classes. Also hidden titles and six skips an hour [P, [App Store](https://apps.apple.com/us/app/rockmyrun-workout-music/id546417608), Dec 2019] | One clear account |
| Ending late | Five minutes of class left and 20 of playlist [P, Sculpt Cues barre page, citing Barre & Soul] | Practitioner |
| Calls | iPhone users report Bluetooth music pausing for calls even on Do Not Disturb. Bose suggests call audio routing to iPhone [S, [Apple thread](https://discussions.apple.com/thread/254337029), [Bose](https://support.bose.com/s/article/soundlink-micro-music-interrupted-by-incoming-call)] | Real; not class-specific |
| Ads, lost signal | Only general advice to use Premium and download first [S, [Yoga International](https://yogainternational.com/article/view/making-the-playlist-spotify-pro-tips-for-yoga-teachers/)] | Plausible, no incident found |

**Lagree:** no first-hand playlist method or tempo standard found. Don't publish a Lagree preset without a Lagree teacher.

**Words teachers use:** groove, build, pump, peak, wind down, last song, vibe, chill, beat drop, flat, "too much going on". They describe the *job* a song does. They rarely use energy scores. Tempo matters to barre and sculpt teachers who move on the beat. [I from the sources above; "too much going on" is my own wording to test]

## 4. What research supports

| Question | Finding | Product rule |
|---|---|---|
| **Tempo** | Music improves how exercise feels, but tempo did not significantly change that effect across 139 studies [N, [Terry et al.](https://www.apa.org/pubs/journals/features/bul-bul0000216.pdf)]. Benefits are strongest at low to moderate intensity [S, [BASES statement](https://shura.shu.ac.uk/18180/1/Psychological%20effects%20of%20music.pdf)]. Preference for 125–140 BPM comes from aerobic work, not Pilates [S, [review](https://bura.brunel.ac.uk/bitstream/2438/8817/2/Fulltext.pdf)] | Tempo is an optional note. Required only if the teacher turns on "we move to the beat" |
| **Conflicting advice** | Warm-up is 60–75 BPM at ClassComposer and 90–110 at Sculpt Cues [P, both guides above] | Never present a BPM range as a standard |
| **Words and cueing** | Vocals hurt speech understanding more than instrumentals, and familiar music more than unfamiliar [N, [study](https://pmc.ncbi.nlm.nih.gov/articles/PMC9562996/)]. Reading also suffers most with lyrics in your own language, though verbal-learning results are mixed [S, [2024 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC11027201)]. No trial in Pilates found | Prefer few words in talk-heavy blocks. A preference, never a ban |
| **Familiarity** | Liking often rises then falls with repeats; one study found it only rises [S, [2004](https://pubmed.ncbi.nlm.nih.gov/14979811/), [2017](https://www.frontiersin.org/articles/10.3389/fnins.2017.00147/pdf)]. No number of class plays found | Some repetition is fine. Don't invent a "safe" number |
| **Loudness** | Low-intensity classes averaged 88.9 dBA in 1997–98 and 85.6 in 2009–11. About 85% of instructors found loud music motivating; about a fifth of clients found it stressful [S, [Beach & Nie](https://dspace.nal.gov.au/xmlui/handle/123456789/522)] | Design for the client's ear, not the teacher's |
| **Limits** | NIOSH: 85 dBA for 8 hours, halving for each 3 dB [S, [CDC](https://www.cdc.gov/niosh/noise/prevent/understand.html)]. A teacher with five classes a day has far more exposure than a client [I] | Advice only. No decibel reading in v1: phone accuracy varies |
| **Turning it down** | Cutting spin music by 3 dB did not significantly change effort [S, [trial](https://pubmed.ncbi.nlm.nih.gov/33753680)]. But in a survey of 249, too soft put people off more often than too loud [S, [ASHA](https://pubs.asha.org/doi/abs/10.1044/2022_PERSP-22-00081)] | "Voice clear at the back row", not "as quiet as possible" |
| **Teacher's voice** | 46% of 52 instructors reported a voice problem since starting; 56% never or almost never used a mic [S, via search of [Purdue](https://www.purdue.edu/hhs/news/2021/10/purdue-researchers-aim-to-help-fitness-instructors-keep-their-voices-in-shape) and ASHA papers; exact paper not pinned down] | Same rule protects the teacher |

## 5. What to take from other tools

Vendor claims unless noted. No app was used.

| Tool | Borrow | Avoid |
|---|---|---|
| **[FlowPlaylist](https://flowplaylist.com/)** [P] | Lock a song, "refresh the rest"; reuse is free; photo of a handwritten plan | Metering: 3 lists ever, then $5.99 for 5 a month, $40 unlimited |
| **[ClassComposer](https://classcomposer.app/features/)** [P] | Swap one song; link an existing list; honest licence wording | Opening on a blank "describe a vibe" box |
| **[Sculpt Cues](https://www.sculptcues.com/blog/sculpt-playlist-generator/)** [P] | Free no-sign-up generator as marketing; clean on by default; total time; copy as text | Its pool of 231 songs comes from named public Spotify playlists and SongBPM. Build ours from teachers who agree |
| **[TunaMat](https://apps.apple.com/us/app/tunamat-pilates-class-planner/id6761768756)** [P] | Songs on segments; a shared class carries its music | Letting a playlist change block lengths. It later made that optional, a useful warning |
| **[Struct Club](https://apps.apple.com/us/app/struct-club/id1355517668)** [P] | Songs remember their tags; swap a song but keep the cues; shorten a 60 to a 45 | A reviewer had to copy songs one at a time. Release notes mention Spotify classes stopping after the first song |
| **[iClass Builder](https://apps.apple.com/us/app/iclass-builder-player/id1199667339)** [P] | PDF copy the teacher keeps, praised in a 2025 review | Needing a separate website and a learning curve |
| **Stages, Spivi, Intelligent Cycling** [S] | Stages stores a playlist link for reference only, which is a sane limit | Second-by-second sync: suits bikes, not cue-led Pilates |
| **[RockMyRun](https://apps.apple.com/us/app/rockmyrun-workout-music/id546417608)** [P] | Says plainly that the consumer version isn't for trainers | Hidden track lists, skip caps, silence at the end |
| **[djay](https://apps.apple.com/us/app/djay-dj-app-ai-mixer/id450527929)** [P] | Automatic queueing and loudness levelling as ideas | Mixing. It needs streaming rights we won't have |
| **[Serato smart crates](https://support.serato.com/hc/en-us/articles/203021384-How-to-use-Smart-Crates)** [S] | Saved filters such as "Peak, few words, not played lately". DJs add their own tags because there is no energy field | Exposing rule-builders to teachers |
| **[Setlist Helper](https://apps.apple.com/us/app/id939098002)** [P, store feed] | Time of each set and the whole show; import from a spreadsheet | Sheet-music clutter |
| **[Feed.fm](https://www.feed.fm/music-for-fitness-apps)** [P] | Station swap in one tap | Built for consumer apps, not teacher-chosen songs in a room |
| **FlowKit** [S] | Nothing for music: the one found is a scheduling and mileage app | |

## 6. Song data: what is usable

| Source | Actually supplies | Price | Paid product? | Use |
|---|---|---|---|---|
| **Teacher's own rating** | Place, words, clean, liking | Free | Yes, with clear terms | **Core** |
| **MusicBrainz** | Title, artist, length, ISRC. No tempo or energy | Core data is CC0; free download. The live API is free only for **non-commercial** use, with paid plans [P, [API](https://musicbrainz.org/doc/MusicBrainz_API)] [S for CC0] | Yes: use the download, or pay for the API | **Identity.** Don't call the free API from a paid app |
| **GetSongBPM** | BPM, key, danceability, acousticness. **No energy or explicit flag** | Free, 3,000 requests an hour, visible link mandatory even for commercial use [P, [API](https://getsongbpm.com/api)]. Calls its database CC BY 4.0 [P, [About](https://getsongbpm.com/about)] | Yes, with the link | Optional tempo hint for barre. Later |
| **AcousticBrainz** | Tempo and audio features, frozen 2022 | Free, CC0 [N] | Yes | Research only; its makers doubted the quality |
| **Apple Music API, MusicKit** | Title, artist, length, ISRC, clean/explicit/none. **No tempo or energy** [P, [Song](https://developer.apple.com/documentation/musickit/song), [rating](https://developer.apple.com/documentation/musickit/contentrating)] | Developer account | Only to serve users' Apple Music subscriptions. No charging for it, directly or indirectly. Text and art only with playback or managing playlists [P, [licence 3.3.6 D](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/)] | Later: connected subscribers only. **Not a general song database** |
| **Apple media library** (iPhone) | BPM field, explicit flag, play count, last played [P, [MPMediaItem](https://developer.apple.com/documentation/mediaplayer/mpmediaitem)]. BPM is whatever was typed or tagged | Free | With permission | Later. Expect BPM to be blank for most [I] |
| **Apple Music Understanding** | Tempo, pace, vocals, loudness, sections from unprotected files [P] | Free, OS 27 | No separate restriction seen; check the licence | **Best later option** for teachers who own files |
| **Cyanite** | Mood and genre tags from audio | Quote: subscription plus usage [S, [FAQ](https://cyanite.ai/faq/)] | By contract | Only with a licensed catalogue |
| **Musixmatch** | Lyrics, explicit and instrumental flags [S, [spec mirror](https://apis.guru/apis/musixmatch-com)] | Official price not found | Paid plan | Skip. First choice if clean-checking becomes a real need |
| **Soundcharts** | Tempo, energy, valence and more [S] | $50/month for 10,000 [N]; $250 for 500,000 on another page [S] | Storage terms not found | Ask only if testing shows ratings aren't enough |
| **Chartmetric** | Mainly market data; tempo not confirmed | $350/month, or $0.01 a call [S, [API plans](https://chartmetric.com/plans/api)] | Not checked | No: wrong tool |
| **MeloData** | BPM, key, energy by ISRC | 1,000 a month free, $19 for 25,000 [N] | **No terms found on a second search** | No, until terms and sources are in writing |
| **Essentia** | Full analysis of files | AGPL; commercial licence on request. Its trained models are non-commercial without one [S, [licensing](https://essentia.upf.edu/licensing_information.html)] | Not by default | No. Same for essentia.js, also AGPL [P, npm] |
| **Open code** | librosa (ISC), Beat This! (MIT), web-audio-beat-detector (MIT), realtime-bpm-analyzer (Apache-2.0) [P, package registries] | Free | Yes | Tempo from the teacher's own files |
| **Deezer** | n/a | n/a | **No.** 27 Oct 2026 terms: non-commercial, no separate database, no local copies [P, [terms](https://developers.deezer.com/termsofuse)] | No |
| **Spotify** | n/a | n/a | **No** [N] | No integration |

TIDAL's terms page loads only as an app and its text couldn't be read here; the earlier "don't plan on it" stands.

## 7. Two simulations [T]

Public 2020 dataset, offline only, **not usable in the product**. The plan and behaviour are assumptions. It tests arithmetic, not taste.

**A. How rough can a rating be?** 80 well-spread songs, 50-minute class, 150 libraries. Score is the average gap between song energy and class target (lower is better).

| Rating mistakes | Exact data | 5 levels | 3 levels | 2 levels | Random order |
|---|---|---|---|---|---|
| None | 0.022 | 0.055 | 0.072 | 0.095 | 0.190 |
| Moderate | 0.022 | 0.075 | 0.087 | 0.102 | |
| Large | 0.022 | 0.102 | 0.106 | 0.119 | |

Three levels with moderate mistakes removes over half of the mismatch of a random order. Five levels add little. Four places sits between them.

**B. How many songs avoid repeats?** One new list a week, class time plus 7 spare minutes.

| Songs | Repeat within 2 weeks | Within 4 weeks |
|---|---|---|
| 30 | 90% of the list | 100% |
| 50 | 0% | 98% |
| 80 | 0% | 1% |
| 120 | 0% | 0% |

This is mostly counting: about 16 to 18 songs a list. The library was deliberately spread across calm and strong. Random or all-upbeat libraries need more, as the earlier experiment showed. The rule tested was energy plus recency only; the words, artist and side rules below are untested.

## 8. The feature

### 8.1 What a song stores

| Field | Values | Set by |
|---|---|---|
| Title, artist, version | text | Paste or search |
| Length | seconds, or unknown (assume 3:30 and say so) | MusicBrainz or teacher |
| ISRC | optional | MusicBrainz |
| **Place** | Settle, Build, Work, Peak; more than one allowed | **Teacher, required to auto-order** |
| Good last song | yes/no | Teacher |
| **Words** | Lots, Few, None, Not set | Teacher |
| **Language** | Clean, Explicit, **Not checked** (default), plus who said so and when | Teacher or named source |
| Liking | Favourite, normal, Never | Teacher |
| Tempo | number, source, "counted half or double" | Optional, hidden by default |
| Note | "drop at 2:10", "long intro", "Jo hates this" | Teacher. Private |
| History | date, group, kept or swapped | Automatic |

- Ratings belong to **the teacher**. The same song can be Work for one and Peak for another. Starter ratings are only suggestions.
- A clean edit is a separate recording with its own record.
- Data read from Apple stays apart from ratings, so disconnecting Apple never loses work.
- A playlist is **songs in order, each pinned or not, linked to a plan and a group**. A taught class keeps a frozen copy.

### 8.2 Rating in under five seconds

One card at a time, after pasting a list:

> **Song title** · Artist · 3:42
> **Where would you play it?**
> [ Settle ] [ Build ] [ Work ] [ Peak ]
> Words: lots · few · none     Never use     Skip

- **One tap on a place saves and moves on.** Words sits above the thumb and is optional. Undo stays visible.
- No stars, no 1–10, no BPM. A song she doesn't know: Skip. Listening happens in her own music app.
- Ask for **12 songs**, not the whole library. Then make a list straight away.
- Learn as she goes: moving a song from Work to Peak asks once, "Keep it as Peak?" Swapping a song out means nothing by itself; offer "Not today" or "Never".
- **Target to prove:** median 5 seconds or less for songs she knows, and two weeks later she picks the same or neighbouring place for 85%.

### 8.3 The ordering rule

1. **Shape.** Each block has an intended strength from 1 to 4, prefilled from its type and editable. Join the block middles into one smooth curve. Don't align songs to exercises.
2. **Length.** Fill class time, then add **two calm spare songs, at least 7 minutes**.
3. **Never break:** "Never" songs; explicit songs when Clean only is on; pinned songs keep their place; no song twice.
4. **Pick each next song by lowest score:**

| Consideration | Points |
|---|---|
| Each step away from the target strength | 10 |
| Lots of words in a talk-heavy block (new or complex moves) | 6 (few words: 2) |
| Used in this group's last 3 lists | 6, 4, then 2 |
| Same artist within the previous 3 songs | 5 |
| Jump of more than one step from the previous song | 5 |
| Favourite | −2 |
| Tie | Least recently used |

5. **Finish.** Prefer a "Good last song" in the final slot of class time. For left/right blocks, offer a pair within 20 seconds of each other.
6. **If songs run short,** loosen recency, then words, then strength. Never loosen rule 3. Say what happened: *"Only 2 Settle songs, so one repeats. Add a few?"*
7. **Explain on request,** in a phrase: "Build, few words, last used 3 weeks ago."

The points are starting guesses. No AI is needed, so it works offline and gives the same answer every time.

### 8.4 Repeats
- Track by **group**, not by teacher. One list for Tuesday, Thursday and Saturday is efficient, because different people hear it.
- After class, the default for next time is **"Same list, change 4"**. Also offer "Same list" and "New order from my songs".
- Show "last played for this group: 2 weeks ago". No warnings, no red.

### 8.5 Swap
- Tap a song: **three alternatives** from her own songs, each with a reason and the change in total time ("+0:24"). One tap replaces it. Undo.
- Then: search my songs, type a new one, or "Silence here".
- Pin songs, then "Change the rest". Drag to reorder.
- **Never meter swaps or refreshes.**

### 8.6 Clean lyrics
- "Clean only" is **on by default**, set per studio.
- Anything unverified says **"Not checked"**. Never show an empty space that reads as clean. Apple also treats no rating as unknown, not clean [P].
- With Clean only on, unchecked songs may be *suggested* but the list shows "3 songs not checked" before class. She taps "I've checked it".
- A clean label covers swearing, not theme. Wording: *"Listen to the whole song first. Clean versions can still have adult themes."*
- Export names the clean version and sends its ISRC when known. **Ask her to check the match**, because title matching can return the explicit one [I].
- On Spotify, blocking explicit content skips those songs [S, [support](https://support.spotify.com/us/using_spotify/search_play/content-censor/)], so the list ends early. Spare songs cover one or two skips only.

### 8.7 Getting the list into a music app
- **v1:** "Send to my music app" makes a Soundiiz link; she checks matches and confirms there. Also "Copy as text" and print.
- The link expires in 24 hours, so create it on tap, never in advance. Soundiiz's free plan covers one playlist at a time, up to 200 tracks [P, [pricing](https://soundiiz.com/pricing)].
- Tell her first that the song list goes to another company. Send titles, artists and ISRCs only: no class, studio or client names.
- Keep it **outside the paywall**. Soundiiz bars reselling access, and Apple bars charging for Apple Music.
- **This doesn't make class use allowed.** Show once, in plain words: *"This moves your list. It doesn't license music for class. Spotify and Apple Music personal plans are for personal use. Check what your studio's licence covers."*
- Write to Soundiiz about expected volume before launch: their limit is per IP, and there is no uptime promise.
- **Later:** free Apple Music export on iPhone, after asking Apple.

### 8.8 Offline
- The class, song order and notes work fully offline in our app. **The audio lives in her music app**, so we can't confirm it is downloaded. Ask, don't claim.
- **Two-minute check,** shown on the day and remembered per studio:
  1. Playlist downloaded, and plays in airplane mode
  2. Shuffle, repeat and autoplay off
  3. Focus on. If using Bluetooth, call audio routed to iPhone. Test with a real call once
  4. Speaker connected
  5. Talk from the back row: clear without raising your voice?

### 8.9 When class runs late, or early
- Two calm spares mean no silence. In the earlier experiment, spares cut silence from 7.4% to 0.1% of class when teachers ran late [N].
- Also send a short second playlist, **"Landing"**: three calm songs, about 12 minutes. If she jumps to the stretch early, or the room needs to come down now, she starts Landing. It works in any music app with no control from us.
- Our "running late" help suggests cuts to *moves*. It never tries to rearrange a playlist already playing elsewhere.
- If exercises are cut before class (60 to 45 minutes), offer a shorter list: keep the first and last songs and pinned songs, trim the middle.

### 8.10 Teaching screen
The plan owns the screen. Music gets **one quiet line at the bottom**.

| | v1 web | Later iPhone app |
|---|---|---|
| Line shows | "Music plan: Work, few words" | Real song title and time left |
| Tap opens | Song list and Landing reminder | Play, pause, skip, **Calm now** |
| Volume | Side buttons, speaker or mic | Same |
| Start | She presses play in her music app | She presses play here |

- **Never label a guess "now playing".** A RockMyRun reviewer complained that titles fell out of step [P].
- "Calm now" must be her tap. Apple requires users to start playback and have standard controls, and song-at-a-moment cueing needs separate rights [P, [4.5.2](https://developer.apple.com/app-store/review/guidelines/)].
- No fades, beat-matching or chimes. No automatic volume changes.
- After class, one optional question: **"Music: keep it / change some"**, and a tap on any song that flopped.

### 8.11 Starting with no library
1. **"Paste a playlist you already use."** Accept one song per line. Say what wasn't understood. Don't read it from Spotify.
2. **"Borrow ours."** Pick a style, see 12 songs, tap the ones she knows and likes. That is a first list in about a minute [I, test it].
3. **"I teach without music."** Hides music everywhere until she asks.

**Starter set:** 3 styles × 80 songs: calm instrumental, warm and familiar, upbeat contemporary. In each, aim for 25 Settle, 20 Build, 20 Work, 15 Peak. Weight it to **calm songs**, which the earlier test suggests teachers lack. Two or three paid working teachers choose and rate them; two people check every lyric. Store title, artist, ISRC and our ratings. Don't copy public playlists, previews or lyrics. Time estimate for people: 240 songs at about 5 minutes each, twice, is roughly 40 hours [I].

Show gaps kindly: *"You have 14 Peak songs and 2 Settle songs."* This may be the most useful screen in the feature [I].

## 9. Version 1

| In | Later | No |
|---|---|---|
| Paste list, rate by place, words and clean flag | Apple Music export on iPhone | Spotify integration |
| Order from the plan, pin, swap, refresh | Apple player with Calm now | Song-to-exercise sync |
| Repeats by group; "Same list, change 4" | File analysis with Apple's framework | Tempo or energy data subscription |
| Starter set; gap view | Barre "move to the beat" mode with tempo | Auto-mixing, fades, volume control |
| Soundiiz link, text, print | Left/right song pairs | Decibel meter |
| Two calm spares, Landing list, pre-class check | Sharing song sets between teachers | AI "describe a vibe" as the front door |
| Silence and "no music" | Licensed catalogue for studios | "Licensed for class" claims |

**If time is short, build only:** paste, rate, order, swap, spares, copy as text, Soundiiz link.
**Retention hook [I]:** ratings and history gather value each week. Let her export all of it; the value is convenience, not lock-in.

## 10. What to test

| Test | How | Carry on if |
|---|---|---|
| **Is this wanted?** | Ask 10 teachers to show their last three playlists and how each was made. Don't mention the idea | 5 describe playlist work as a chore unprompted |
| **Rating speed** | 8 teachers rate 30 of their own songs, and again in two weeks | Median ≤5 s; 85% same or neighbouring place |
| **Right four words?** | Same teachers sort cards before seeing ours | Most piles map to our four |
| **Better than their own?** | Each gets two unlabelled orders of *their own songs*: our rule and a shuffle | Ours preferred by 7 of 8, 70% of songs kept |
| **Time saved** | Time their next four playlists | Under 10 minutes by the third |
| **Export** | 100 songs, including clean edits and remixes, to Spotify, Apple Music and YouTube Music | 95% right; **no explicit version for a clean one** |
| **Repeats** | 4 teachers keep a list for 6 weeks; ask clients one neutral question | If nobody notices, drop the recency points |
| **In the room** | 6 real classes: late finish, call, lost signal, early stretch | No silence; music line never needed mid-cue |
| **Starter set** | 5 teachers with no library make a list | 4 would teach with it after 4 or fewer swaps |

**Stop signal:** if teachers keep making lists in their music app and only paste a link, ship "attach a playlist" and put the effort into the class library.

## 11. Open gaps
- **No teacher was interviewed.** Reddit, Facebook and Substack weren't opened. The 1.5-years and rotate-three comments come from one thread's search extract.
- No Lagree evidence, and no measured time for a Pilates playlist beyond one person's hour.
- No study of music and verbal cueing in Pilates, and no speech-to-music level for a studio.
- Soundiiz: match accuracy, clean-version matching, browser calls and volume limits untested.
- Apple developer forum threads on Music Understanding with Apple Music streams were behind a browser check, so any Apple reply there is unread. The documented error covers protected files only.
- Terms not read: Soundcharts, Chartmetric, Cyanite, Musixmatch, MeloData. MusicBrainz commercial prices not found; its licence page failed to load.
- Whether our own rated song list raises rights questions in the UK and EU needs a lawyer's view.
- ClassComposer, FlowPlaylist and TunaMat still need hands-on trials.

**Count:** 44 searches; about 45 pages opened (including two app-store feeds and package registries counted once); 2 simulations.
