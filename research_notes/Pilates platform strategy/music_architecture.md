# Music architecture: from Pilates class plan to playlist (as of 1 Jan 2027)

Extends `../Pilates instructor app landscape/music_and_playlists.md`; facts there are not repeated unless corrected. Apple's developer terms are being covered in a separate note, so Apple conclusions here are conditional on it.

**Evidence labels**
- **[S]** search extract only. The page itself could not be opened (developer.spotify.com and most sites are outside this session's network). Wording is as relayed by the search tool.
- **[G]** GitHub page opened through a summarising fetch tool. Good evidence of what that developer wrote, second-hand evidence of what the terms say.
- **[R]** package registry record read directly.
- **[I]** my inference or judgement.

Not legal advice. Nothing was tested against a live API.

## 1. Decision

**Build a service-neutral music engine that produces a song list from the class plan. Do not make any streaming API the core.**

1. **Core:** plan blocks -> music brief per block (energy, vocals, beat strength, tempo band, duration) -> tracks chosen from our own hand-checked library, identified by ISRC -> ordered list with timings.
2. **Output at launch:** the list itself, copyable text, and per-song search links. Add Apple Music playlist export, free of charge, if the Apple review clears it.
3. **Spotify:** no Spotify API integration for now. Policy III.10 (below) appears to exclude this product category, not just one feature. Ask Spotify in writing; build only on a written yes.
4. **Own playlists:** let instructors paste a song list, then reorder it to fit the plan. Avoid reading it from Spotify's API.
5. **Later, for studios that need music cleared for classes:** a partner catalogue. Feed Originals first, Melodial second, Epidemic Sound third.

**Fallback:** if Apple export is blocked, ship items 1, 2 (list and links only) and 4. The product still works because export is a convenience, not a dependency.

## 2. Spotify: what changed and what it means

### Access tiers
| | Personal (was Development Mode) | Business (was Extended Quota) | Partner |
|---|---|---|---|
| For | Personal, non-commercial | Company with a public product | Large strategic integrations (secondary source) |
| Users | Up to 5 allowlisted. Sources differ on whether the owner is extra | No published cap found | Not found |
| Gate | Owner needs Premium | Registered business, KYB check, then app review against Terms and Policy | Not found |
| Limits | Quota shared across the developer's apps | Rate limits exist, numbers not published | Not found |

- Sources: [announcement](https://developer.spotify.com/blog/2026-12-08-updates-to-spotify-for-developers), [access tiers](https://developer.spotify.com/personal/documentation/web-api/concepts/access-tiers), [Business page](https://developer.spotify.com/business), [Dec changelog](https://developer.spotify.com/personal/documentation/web-api/references/changes/december-2026) [S]. Premium requirement: [project notes](https://github.com/bmoussaud/github-copilot-concert-plugin/issues/6) [G].
- 250k-user threshold is gone. New terms bind existing developers on 7 Jan 2027; continued use counts as acceptance. New developers are bound from sign-up. [Spotify Community thread](https://community.spotify.com/forum/en/discussion/7564912/changes-to-spotify-for-developers-new-tiers-and-updated-terms) [S]
- Approval is uncertain: no set review time; Spotify was still "reviewing" whether sole traders qualify; a Belgian sole trader reported three rejections on 31 Dec over website verification. Same thread [S]
- No Business fee was found. That is absence of evidence, not proof it is free.

### Endpoints
- December restored the "Get Several" catalogue endpoints and some fields (label, available_markets) to Personal, and relaxed the owner-only limit on reading playlist items. `external_ids` (where ISRC sits) came back in March 2026. [Dec changelog](https://developer.spotify.com/personal/documentation/web-api/references/changes/december-2026), [Mar changelog](https://developer.spotify.com/personal/documentation/web-api/references/changes/march-2026) [S]
- Playlist creation remains (`POST /me/playlists`, previous note).
- **Audio features, recommendations: plan as unavailable.** Developers list them as not available to new apps ([example](https://github.com/shirelsallary/VibeTogether/pull/9/files) [G]).
- **Conflict:** the Business docs still have reference pages for recommendations and audio features ([reference](https://developer.spotify.com/business/documentation/web-api/reference/get-recommendations) [S]). This may only serve apps with older access. Nothing found says new Business apps get them.

### Policy clauses that matter (policy effective 7 Jan 2027)
| Clause | What it says | Effect on us |
|---|---|---|
| **III.10** | Do not build products "targeted for use by businesses"; Spotify cannot be "played publicly from a business, such as... dance studios" ([Policy](https://developer.spotify.com/policy)) [S] | **Most serious.** An app for teaching paid studio classes is squarely in the risk zone, even if it never plays audio |
| **III.3** | Do not create "an agent or assistant (including any AI agent or AI assistant)" ([Policy](https://developer.spotify.com/policy)) [S] | An AI playlist assistant may be caught. Scope is disputed; no Spotify answer found ([thread](https://community.spotify.com/forum/en/discussion/7564912), [issue](https://github.com/openonion/connectonion/issues/4211)) |
| **III.13** | Do not analyse Spotify Content "for any purpose" ([community quote](https://community.spotify.com/t5/Spotify-for-Developers/API-Compliance-Custom-User-Metrics/td-p/6688528)) [S] | Blocks scoring or reordering playlists read through the API |
| **III.14** | Do not "ingest Spotify Content into a machine learning or AI model" ([quoted here](https://github.com/Sh1n1230/SpotifyEmbedded/issues/655)) [G] | Track names from the API cannot go into an LLM. A Spotify Community Star, not staff, said inference counts too |
| **III.5** | No product integrated with streams or content from another service ([thread](https://community.spotify.com/forum/en/discussion/7565926/policy-questions-before-a-business-application)) [S] | Supporting Apple Music and Spotify in one app is questionable. A moderator said it is judged across the whole app |
| **IV** | Non-streaming apps may be sold, but not access to Spotify or a feature where it is "a material component" ([Policy](https://developer.spotify.com/policy)) [S] | Paywalled Spotify export is unsafe |

Also: short-term caching only, Spotify attribution, deletion within 5 days of disconnect, privacy policy and end-user agreement ([summary](https://github.com/shirelsallary/VibeTogether/pull/9/files) [G]).

### Is creating playlists in a paid planner allowed?
- **For:** Spotify's Compliance Tips gives a $5/month playlist manager as an acceptable non-streaming example ([tips](https://developer.spotify.com/compliance-tips), about six years old) [S].
- **Against:** III.10 (business venue), IV (material component), III.3 (assistant) and III.5 (other services).
- **Reading [I]:** generic paid playlist managers can be allowed; one built for studio teaching probably is not. Free Spotify export reduces the IV risk but not III.10.

### If Spotify ever says yes
Use one-way flow: the engine picks songs without Spotify data, Spotify only resolves them to IDs, and nothing read from Spotify returns to the model. [music-gippity](https://github.com/r4iju/music-gippity) is a working open-source example with a test that fails if Spotify text reaches a prompt [G]. This handles III.14 only, not III.10.

Spotify's own connectors in Claude and ChatGPT can create playlists ([write-up](https://randytseng.substack.com/p/claude-can-now-make-your-spotify), [Tom's Guide](https://www.tomsguide.com/ai/i-used-chatgpt-to-make-the-perfect-spotify-playlist-here-are-5-prompts-to-get-you-started)) [S]. A "copy this prompt" button could feed them without us holding an integration [I]. Plan availability is reported inconsistently.

## 3. Tempo and energy data

### Options
| Source | Gives | Price found | Commercial terms | Matching | Verdict |
|---|---|---|---|---|---|
| **ReccoBeats** | 9 Spotify-style features incl. tempo, energy | Free, no key | Terms allow personal and commercial use; as-is; may stop without notice | Spotify ID; ISRC lookup works but is undocumented | Good bootstrap, never sole source |
| **SoundStat** | Tempo, energy, more | $0.01 to $0.005/track, or $15/$49/$149 monthly (older terms page uses euros) | Marketing says paid products allowed | Spotify track reference | Candidate second source; confirm terms |
| **MeloData** | BPM, key, energy | 1,000/mo free; $19/mo for 25,000 | None found | ISRC | Built from 30s previews plus AcousticBrainz; provenance risk |
| **FreqBlog** | BPM, key, mood | Free non-commercial; paid from GBP 9.99/mo | Paid plan for commercial, credit required | Name, ISRC, MBID, Spotify ID | Self-reported 85.7% within +/-2 BPM on only 35 tracks |
| **Soundcharts** | Tempo, energy, valence, others | $50/mo for 10k requests; $250; $500; up to $4,500 | Not found | Official ISRC endpoint | Best documented; ask about caching and data origin |
| **GetSongBPM** | BPM, key | Free | Visible backlink mandatory incl. commercial; 3,000 requests/hour | Title/artist | BPM cross-check only |
| **AcousticBrainz** | BPM, other low-level features | Free dump | CC0 | MusicBrainz ID, via ISRC | Safe to store; frozen 2022, weak quality |
| **Cyanite** | Mood, energy, BPM from audio | Quote-based. Third-party figures conflict, so none relied on | By contract | Needs audio | For a licensed catalogue, not chart songs |
| **Musixmatch** | Lyrics | Third-party: $49/$199/$499 monthly | Paid plan for commercial | Not checked | Skip; store our own explicit and vocal flags |
| **Deezer** | BPM field, previews | No paid API | Prohibitive, see below | ISRC | **Do not use** |
| **TIDAL** | BPM, key, playlists | Not found | Non-commercial; formal approval for production; AI ban reported | ISRC | **Do not plan on it** |

Sources: ReccoBeats [terms](https://reccobeats.com/docs/documentation/terms-of-service) [S], [ISRC test](https://github.com/curtwire/AutoVinyl/pull/2) [G]; SoundStat [site](https://soundstat.info/), [terms](https://soundstat.info/terms.html) [S]; MeloData [site](https://melodata.voltenworks.com/), [how built](https://www.voltenworks.com/blog/posts/building-melodata-music-features-api/) [S]; FreqBlog [home](https://freqblog.com/), [about](https://freqblog.com/about.html), [comparison](https://freqblog.com/compare/freqblog-vs-getsongbpm/) [S]; Soundcharts [pricing](https://developers.soundcharts.com/pricing), [features](https://soundcharts.com/en/audio-features-api), [metadata](https://soundcharts.com/en/music-metadata-api) [S]; [GetSongBPM API](https://getsongbpm.com/api) [S]; AcousticBrainz [home](https://similarity.acousticbrainz.org/), [closure post](https://blog.metabrainz.org/2022/02/16/acousticbrainz-making-a-hard-decision-to-end-the-project/) [S]; [Cyanite FAQ](https://cyanite.ai/faq/) [S]; [Musixmatch via PricingSaaS](https://pricingsaas.com/companies/musixmatch) [S]; TIDAL [terms](https://developer.tidal.com/documentation/guidelines/guidelines-developer-terms) [S], [production access findings](https://github.com/wrzonance/WrzDJ/issues/980) [G].

### Reliability
- **No independent benchmark of these services was found**, and none measuring energy accuracy for any of them.
- ReccoBeats returned values for 7 of 9 tracks in one developer's test ([PR](https://github.com/curtwire/AutoVinyl/pull/2)) [G]. Far too small to generalise.
- AcousticBrainz holds about 29.5M analyses of 7.56M recordings (reported in search results citing the June 2022 dump; exact listing page not pinned down) [S]. MeloData cites about 1.85M tracks from its "full archive" import; the gap may reflect tracks with an ISRC [I].
- MetaBrainz itself said the data "simply isn't of high enough quality to be useful for much at all" ([post](https://blog.metabrainz.org/2022/02/16/acousticbrainz-making-a-hard-decision-to-end-the-project/)) [S]. That covers its wider machine-learning aims, not BPM alone.
- Half/double tempo errors are normal. One project saw two databases disagree by an octave on 7.9% of 734 shared songs ([PR](https://github.com/gr8monk3ys/spotify/pull/70)) [S]. Treat 70 and 140 as candidates for the same pulse and have a person decide.
- LLM-only lists need checking: a vendor estimates 10-20% of suggested tracks will not resolve ([musicapi](https://musicapi.com/blog/building-ai-powered-playlists-music-apis-llms)) [S]. This supports a fixed library over free generation.

### Can we analyse 30-second previews?
**Treat as no.**
- **Deezer:** official terms bar use of Content with AI systems, text and data mining, and local copies or separate databases ([terms](https://developers.deezer.com/termsofuse) III.4, III.8) [S]. Secondary readings add that access is only for developers "expressly selected and approved" and one project removed its preview analysis for this reason ([repo](https://github.com/Karnaf0katom/spotify-bpm)) [G]. **Conflict:** another developer reads the terms as silent on preview analysis ([issue](https://github.com/skuill/ConcertBuddy/issues/84)) [S].
- **Apple/iTunes:** Search API terms say previews are "streamed only, and not downloaded, saved, cached" and for promoting store content ([quoted here](https://github.com/phranck/musiccloud/issues/290)) [G]. Whether that binds Apple Music API previews is unclear. No explicit analysis rule was found; defer to the Apple note.
- **Buying from a vendor that analyses previews** moves the work, not necessarily the risk. Ask for source and licence warranties.
- **Safe audio analysis:** files we license or the instructor owns. librosa (ISC) and Beat This! (MIT) suit commercial use. Essentia is AGPL-3.0. madmom includes non-commercial CC BY-NC-SA material. PyPI records [R].

### Recommended data approach [I]
Start with a fixed library of roughly 1,000-2,000 songs chosen with working instructors. Each record stores ISRC, title, artist, duration, clean/explicit, vocal level, beat strength, energy 1-5, tempo with half/double flag, block suitability, source and reviewer. People set energy and vocals; services only pre-fill tempo.
- At SoundStat's listed $0.005-$0.01 per track, pre-filling 2,000 songs is $10-$20 in lookups (arithmetic, if terms allow storage). Curation labour is the real cost.
- Instructor swaps and "didn't work" taps become our own data. Keep them separate from any streaming-service data.

## 4. Catalogues licensed for classes

| Provider | In-person instructed classes? | Price found | Integration route |
|---|---|---|---|
| **Feed Originals** (Feed.fm) | Terms let customers publicly perform in venues incl. gyms; group fitness listed as a use | "Starting at $75 per location" (period not stated; another page says annual flat fee); $25/track | Signed agreement for in-person and in-app. Has an [Arketa page](https://www.feed.fm/originals-arketa) and a [partner page](https://www.feed.fm/originals-partner-page), so a studio-software route exists |
| **Feed.fm main catalogue/API** | **No by default:** general terms bar public performance in venues unless the customer holds its own rights | From $1,000/mo | API and SDK; suits in-app and home workouts |
| **Melodial** | Yes, instructor-led classes incl. Pilates, one location and one device, Melodial tracks only | $6.99 or $13.99/mo per location; $9.99/mo personal cover (market unclear) | No API found; approach for referral or bulk deal |
| **Epidemic Sound** | Unclear. 2021 Mindbody deal covered live, on-demand and streaming classes; a comparison site says standard plans exclude in-person classes | API by contract. Free API tier: 50 downloads, no commercial licence | Strong API: mood, genre, BPM, vocals, stems. Rights set in order form |
| **Soundstripe** | Not found. Terms are built around projects, not music on its own | API by negotiation | Poor fit |
| **Power Music** | Music source; US venue still needs PRO cover. UK: PRS fee paid, PPL-free | See earlier note | No API or partner programme found |
| **FITRADIO** | Own page says public performance licence not covered | Coach PRO $19.99/mo; gym tier $59.99/mo on one page version | No API found |
| **Soundtrack** | Excludes or warns on instructed classes | See earlier note | API exists, wrong rights |

Sources: Feed Originals [home](https://www.feed.fm/originals), [gyms](https://www.feed.fm/originals/background-music-for-gyms), [FAQ](https://www.feed.fm/originals-faq), [terms](https://www.feed.fm/originals/terms-and-conditions); Feed.fm [general terms](https://www.feed.fm/terms-and-conditions), [pricing](https://www.feed.fm/partnership); Melodial [Pilates](https://www.melodial.com/en-us/yoga-pilates-barre-studio-music/), [US licence](https://melodial.com/en-us/licensing/); Epidemic [Mindbody release](https://www.mindbodyonline.com/company/press/mindbody-and-epidemic-sound-announce-partnership-to-soundtrack-fitness-experiences), [Mindbody listing](https://integrations.mindbodyonline.com/partners/epidemic-sound), [API terms](https://www.epidemicsound.com/policy/v2/api-esa/), [contrary claim](https://fabric.so/comparison/best-music-for-fitness-content); [Soundstripe API](https://www.soundstripe.com/api); [Power Music PPL](https://www.powermusic.com/ppl-ppca-information); [FITRADIO](https://www.fitradio.com/upgrade); [Soundtrack US](https://www.soundtrack.io/licensing/united-states/). All [S], mostly vendor claims.

**Main conflict:** Feed's Originals pages say performance rights are included, while its general terms make the studio responsible for venue rights and its [older blog](https://blog.feed.fm/music-licensing-for-fitness) says studios need all four US PROs. They may describe different catalogues. Get the in-person class position, and whether instructors moving between studios are covered, in the signed agreement.

**Trade-off:** these catalogues mostly give up songs clients know.

## 5. What music suits Pilates?

### Research
- Little Pilates-specific evidence. Blažević, Vidulin and Trajkovski (2015) compared genres: funk and soul did well, jazz was most distracting. Tracks were ordered by speed to follow the class. Sample size and BPM not retrieved. [Paper](https://www.researchgate.net/publication/283100396_The_efficiency_of_exercising_Pilates_to_different_music_genres) [S]
- **Be careful with the "2023 Pilates study" quoted in trade articles** ([OneMusic](https://onemusic.com.au/news/pilates-in-perfect-rhythm-music-tips-to-boost-flow-and-focus)). The reference appears to be a flow-state editorial, not a Pilates trial [S].
- Meta-analysis of 139 studies, 3,599 people: music improves how exercise feels (g = 0.48), but **tempo did not significantly change that effect**. Faster tempo did help performance. [Terry et al.](https://www.apa.org/pubs/journals/features/bul-bul0000216.pdf) [S]
- Same source: self-selected music had a larger effect on perceived exertion (g = .31 v .18) but not performance (.32 v .29) [S].
- The common 120-140 BPM preference comes from treadmill and cycling work ([review](https://shura.shu.ac.uk/18185/1/Revisiting%20the%20exercise%20heart%20rate%20music%20tempo%20preference%20relationship_SHURA.pdf)) [S]. Do not carry it over to Pilates.
- Vocals hurt speech understanding more than instrumentals, and familiar music interfered more than unfamiliar ([study](https://pmc.ncbi.nlm.nih.gov/articles/PMC9562996/)) [S]. Important for a cue-heavy class.
- Spotify's energy score tracked listeners' sense of arousal strongly (244 people, 40 excerpts) ([validation](https://online.ucpress.edu/mp/article-abstract/44/1/40/217840/Validating-Spotify-s-Valence-Energy-and?redirectedFrom=fulltext)) [S]. Energy is a sound concept; copies of the score are not validated by this.
- Stretching studies are mixed: [no added benefit](https://archivosdemedicinadeldeporte.com/articulos/upload/or01_cameiro-ingles.pdf) in about 250 students, [flexibility gains](https://dergipark.org.tr/en/pub/igusabder/article/1417431) in 34 people [S].

### What practitioners and products use
| Source | Warm-up | Main work | Cool-down |
|---|---|---|---|
| [Power Music Mat Pilates Vol. 2](https://www.powermusic.com/mat-pilates-powermix-vol-2.html) | 100 | 95 | 85, then 70 |
| [Sculpt Cues](https://www.sculptcues.com/blog/pilates-class-music/) | 90-110 | about 90-110 | Slower |
| [VibeBeats](https://vibebeats.ai/blog/pilates-yoga-studio-music-guide), [power guide](https://vibebeats.ai/blog/power-pilates-music) | 100-115 (power) | 85-105 classical reformer; 110-125 athletic | 60-85 |
| [MTrax Deep Rhythm Pilates 6](https://www.mtraxmusic.com/music/deep-rhythm-pilates-6/) | 120-122 throughout | 120-122 | 120-122 |

All vendor or blog sources [S]. The spread (60 to 125) shows there is no standard.

Some teachers prefer no music ([IDEA](https://www.ideafit.com/music-or-no-music), [Pilates Exchange](https://player.fm/1BdFfCk)) [S]. **Silence must be a valid choice for any block.**

### Is BPM the right feature?
**No, not as the lead feature. Use energy first, vocals second, tempo as a loose filter.** [I, supported by the above]

Suggested order when choosing a track:
1. Hard rules: clean version, block length, instructor's blocked artists.
2. Energy match to the block.
3. Vocal level: low for complex or new choreography, free for simple repeated work.
4. Instructor's taste and familiarity. One or two well-known songs at a simple, high-energy moment.
5. Smooth step from the previous track; no drop in the middle of a hold.
6. Tempo band, with half/double time accepted. Strict only if the instructor chooses "move to the beat".

Starting defaults to test, not facts: arrival energy 1-2; warm-up 2; main 3; peak 4; stretch 1-2. Let style (classical, contemporary, athletic) shift them.

Timing: align songs to **block boundaries within a tolerance**, and pad the end. Exact song-to-movement sync is fragile when a class runs late and raises extra rights questions.

## 6. Architecture comparison

Ratings are judgement [I] from the evidence above.

| | A. Export to user's account | B. List and search links | C. Reorder own playlist | D. Licensed in-app catalogue |
|---|---|---|---|---|
| **Our legal exposure** | Spotify: high. Apple: medium, pending review | Low | Low by paste; high through Spotify API (III.13) | Lowest if contract names in-person classes |
| **Instructor's position in class** | Not solved: personal-use terms and venue licences remain | Not solved | Not solved | Can be solved |
| **Running cost** | Low | Lowest | Low, per-track lookups | From $6.99/location (Melodial) to $1,000/mo (Feed API); others by quote |
| **Music quality** | High, known songs | High, known songs | Highest personal fit; limited by what they have | Consistent, little familiarity |
| **Workflow** | Best: one tap | Weakest: manual build | Good if matching works | Best: plays in the app |
| **Build effort** | Medium; Spotify adds approval work | Small | Medium: parsing, matching, gaps | Large: player, offline, contracts, reporting |
| **Platform risk** | High: Spotify changed rules in 2024, 2025, Feb and Dec 2026 | Very low | Low by paste | Medium: one supplier |
| **Role** | Apple only, free, if cleared | **Foundation and fallback** | **Early add-on** | **Later studio add-on** |

- B needs no developer agreement if links are ordinary public search URLs [I]. It can be softened by text import: Soundiiz accepts one song per line and can create Spotify or Apple Music playlists ([help](https://support.soundiiz.com/hc/en-us/articles/37958924057234-How-to-Import-a-Playlist-from-a-URL-CSV-File-or-Plain-Text)) [S]. No partner API or price was confirmed.
- In A, B and C, say plainly: "This does not license music for your class. Check your streaming terms and your studio's licence." Avoid marketing such as "play your Spotify in class".
- Sell planning. Keep streaming export outside the paywall.

## 7. Next steps, in order

1. **Read in full:** Spotify Terms and Policy dated 7 Jan 2027, especially III.3, III.5, III.10, IV. Search extracts are not enough to sign off.
2. **Write to Spotify** with one specific question: may a paid lesson planner for independent Pilates instructors, with no playback, create a private playlist in the user's account at no extra charge?
3. **Email Feed Originals and Melodial:** in-person instructed classes, roaming instructors, PRO position, embedding or referral, tempo/energy metadata, price at 100 and 1,000 instructors.
4. **Data test:** 100 songs real instructors use. Compare ReccoBeats, SoundStat and Soundcharts on coverage, tempo (exact and half/double) and energy against three instructors' ratings. Suggested bar: 90% coverage, 90% tempo agreement after half/double correction.
5. **Value test before building export:** give 8-10 instructors a list for their own plan. Measure songs kept, songs swapped and time saved. If fewer than about 70% are kept, fix selection first. Thresholds are mine.

## 8. Gaps

- Full text of Spotify, TIDAL, Deezer, SoundStat, Soundcharts and Epidemic terms not read.
- No evidence on how ClassComposer, Inpulsd or FlowPlaylist get tempo data or whether Spotify approved them. Their existence does not show the route is allowed.
- No first-hand instructor data on tempo, lyrics or playlist time.
- Amazon Music and YouTube Music playlist APIs not assessed.
- AI-generated music: only Mubert surfaced, with conflicting prices and no class-use terms; not assessed further.
- Hosts needed to close these: developer.spotify.com, developers.deezer.com, developers.soundcharts.com, www.feed.fm, melodial.com.
