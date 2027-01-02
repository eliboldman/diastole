# Streaming services as playlist destinations (2 January 2027)

Extends `../Pilates platform strategy/music_spotify_primary.md`, `apple_music_primary.md` and `music_architecture.md`. Tags: **[P]** page opened, **[S]** search extract only, **[I]** my inference. Not legal advice. No account was used, no import was created and no flow was tested on a phone. **Every tap count is an estimate [I].**

## Verdict

1. **Build one exporter: "Send to my music app" through a transfer service, starting with Soundiiz.** Its [Public Playlist Import API](https://soundiiz.com/api/doc/public_import.md) needs no key, subscription or approval. We post 1–200 songs (title, artist, album, ISRC) and get back a link valid for 24 hours. The teacher opens it, checks the songs and sends them to their own service. [P] It lists playlist writing to **all ten** services we looked at ([capabilities](https://soundiiz.com/capabilities.md), 1 Jan 2027). [P]
2. **Always offer "Copy list" beside it.** It works everywhere, needs no partner and is the fallback.
3. **Add direct Apple Music export next, free of charge, once Apple confirms the use.** Its rules expressly let an app create playlists, we found no business-venue ban in its developer guidelines, and it has no small daily quota like YouTube's that we found.
4. **Build no direct integration with any other service for now.** Spotify and TIDAL ban products for businesses. Deezer and TIDAL require non-commercial use. Amazon's beta is closed. YouTube's default quota supports about five to nine playlists a day across all our users.
5. **None of this licenses music for a class.** Consumer subscriptions are for personal use. Say so at export.

This changes the earlier plan (copy list and search links at launch, then Apple). A near-complete export to every service can ship without waiting for any streaming company.

## Decision table

| Service | Third party can create playlists? | Embed or control playback? | Who gets access | Tempo, key, energy from API | Decision |
|---|---|---|---|---|---|
| **Apple Music** | Yes | Yes, user must start it | Apple developer account; user must subscribe and consent | No | **Integrate later with permission** |
| **Spotify** | Technically yes | Yes, Premium for full streaming | 5 users, or verified business plus review | Plan as unavailable to new apps | **Link only** (API: avoid) |
| **YouTube / YouTube Music** | Yes, as YouTube playlists; no separate YouTube Music API found | Visible YouTube player only | Open, small quota; audit for more | None seen | **Link only** |
| **Amazon Music** | Yes in docs | Yes in docs | Closed beta, approved developers | None seen on track object | **Link only** |
| **TIDAL** | Write access not checked; terms decide it | Official player or embed | Source-code review for production | BPM and key reported earlier [S] | **Link only** (API: avoid) |
| **Deezer** | Yes, if approved | Widget only | Hand-picked, non-commercial | BPM field reported earlier [S] | **Link only** (API: avoid) |
| **SoundCloud** | Yes | Widget or stream | Paid Artist Pro account | BPM search filter | **Link only** |
| **Pandora** | No create call found | Partner playback | Invited partners only [S] | Not found | **Link only** |
| **Qobuz** | Reported, unverified [S] | Unverified | Ask by email, reported [S] | Not found | **Link only** |
| **Beatport** | Not confirmed | DJ software partners | Approved partners, reported [S] | Likely in catalogue, not confirmed | **Link only**, low priority |
| **Beatsource** | n/a | n/a | Merging into Beatport in 2026 [S] | n/a | **Avoid** |
| **Soundiiz** | **Yes, to all ten above** | No, moves lists only | Open, no key | No | **Integrate now** |
| **TuneMyMusic** | Share link reported [S] | No | API key with Premium [S] | No | **Integrate later**, as backup |
| **SongShift** | In its own app | No | No public API found | No | **Link only** |
| **MusicAPI** | Yes, 12 services, reported [S] | No | Paid, from €0.60 per 1,000 requests [S] | Not checked | **Avoid for now** |

"Link only" means we never call that service's API. The teacher reaches it through Soundiiz, a copied list or a plain link.

## Each service

### Apple Music: integrate later with permission
- Apps may, with permission, "create playlists, add songs to their library". They "may not require payment or indirectly monetize access to the Apple Music service". Playing "a specific song at a particular moment" needs rights-holders' permission. [Guideline 4.5.2](https://developer.apple.com/app-store/review/guidelines/) [P]
- [Create playlist](https://developer.apple.com/documentation/applemusicapi/create-a-new-library-playlist) takes a name and songs in one call. There may be a delay before it appears. [P]
- [ISRC lookup](https://developer.apple.com/documentation/applemusicapi/get-multiple-catalog-songs-by-isrc) handles 25 codes a call, per country. One ISRC can return several songs. [P]
- **Best clean-version support found.** Apple's [alternate versions](https://developer.apple.com/documentation/applemusicapi/managing-content-ratings-alternate-versions-and-equivalencies) tools find the local equivalent in another country and swap explicit songs for clean ones. If no clean version exists, **the explicit one stays**, so we must check again. [P]
- Consumer terms limit use to "personal, noncommercial purposes". [Terms](https://www.apple.com/legal/internet-services/itunes/us/terms.html) [S]
- **Question for Apple:** may a paid class planner include free playlist export, given "indirectly monetize"?

### Spotify: link only, no API
Policy effective 7 January 2027 ([read in full](https://developer.spotify.com/policy)) [P]:
- No products "targeted for use by businesses"; it can't be played publicly from "dance studios".
- No AI agent or assistant; no analysis "for any purpose"; no putting Spotify content into an AI model; no combining with another service's content.
- Non-streaming apps can be sold, but not where Spotify is "a material component".
- Business access is open to any registered business that passes verification and review ([8 Dec post](https://developer.spotify.com/blog/2026-12-08-updates-to-spotify-for-developers)). That removes the size barrier, not the business-use ban. [P]
- **Embeds are not a loophole.** They fall under Spotify's [developer](https://developer.spotify.com/documentation/embeds) and [widget](https://developer.spotify.com/documentation/embeds/terms) terms, and the widget terms say the Play Button "may not be used for commercial purposes". Show a plain link, not a player. [P]
- Spotify's policy does allow moving "the metadata of the user's own playlists to another service". That supports teachers using transfer tools; it does not give us access. [P]

### YouTube and YouTube Music: link only
- Selling an app that uses the API is allowed. Selling access to YouTube itself is not. Audio can't be separated from video or played from a hidden player. No new metrics may be derived from its data. [Policies](https://developers.google.com/youtube/terms/developer-policies) [P]
- **Quota is the blocker.** Default: 100 searches and 10,000 units a day for the whole app; adding one song costs 50 units. [Quota](https://developers.google.com/youtube/v3/determine_quota_cost) [P] A 20-song playlist costs 1,050 units, so about **nine a day in total**, or **five** if each song must be searched. More needs a [compliance audit](https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits). [P; arithmetic mine]
- A visible [embed](https://developers.google.com/youtube/player_parameters) can play a list of video IDs without the Data API. [P] It suits previewing, not teaching: ads, video and no background play. [I]
- Regional versions of the terms bar using it to "publicly screen videos or stream music". [Terms](https://www.youtube.com/static?gl=NZ&template=terms) [S]

### Amazon Music: link only
- The API can create and extend playlists ([docs](https://developer.amazon.com/docs/music/API_web_playlist.html)), and tracks carry ISRC and an explicit flag. But it is in "closed Beta", "limited to already approved developers". [Overview](https://developer.amazon.com/docs/music/API_web_overview.html) [P]
- Products need certification, can't charge for access and can't combine Amazon Music with another music service. [Requirements](https://developer.amazon.com/docs/music/requ_AM-Program-Requirements.html), dated October 2024 [P]
- No exact consumer clause on classes was retrieved.

### TIDAL: link only, no API
- [Developer terms](https://developer.tidal.com/documentation/guidelines/guidelines-developer-terms) (version 3.0, May 2024, the newest found) allow only "non-commercial" apps. They ban AI use, analysis, transfer to another service, and products "targeted for use by businesses", adding that commercial or public use "is not permitted". Production approval can include source-code review. [P; text read from the site's page file]
- This upgrades the earlier search-only finding to first-hand.

### Deezer: link only, no API
- [Terms](https://developers.deezer.com/termsofuse), updated 27 October 2026: developers are "expressly selected and approved"; no revenue of any kind without a separate agreement; no AI input; no local copies; recordings only through its widget. [P]

### SoundCloud: link only
- Technically friendly: [playlist creation and a BPM filter](https://developers.soundcloud.com/docs/api/guide). [Registration](https://developers.soundcloud.com/docs/api/register-app) needs a paid Artist Pro subscription. [P]
- [Terms](https://developers.soundcloud.com/docs/api/terms-of-use) list "only" a few acceptable commercial uses, all about creators promoting their own uploads. Ours would need case-by-case approval. No AI input; no mixing with other services' streams. [P]
- The song may be a user upload or remix, so matching is riskier. [I]

### Pandora: link only
- API access is limited to [partners](https://developer.pandora.com/docs/overview/partner-access), by invitation. [S]
- Consumer terms cover "personal, non-commercial use"; a Pandora manager says business use must go through Mood Media. [Subscription terms](https://www.pandora.com/legal/subscription), [thread](https://community.pandora.com/t5/Account/Playing-Pandora-at-work/m-p/74840) [S]

### Qobuz: link only
- Only third-party profiles were found. They say access means [contacting Qobuz](https://apis.io/providers/qobuz/). [S] Official terms were not reachable. Few new teachers are likely to use it [I].

### Beatport and Beatsource
- Beatsource is being folded into Beatport; moves began in March 2026 and [Engine DJ](https://support.enginedj.com/en/support/solutions/articles/69000878066-engine-dj-beatsource-has-transferred-to-beatport) dropped it on 2 June. **Remove Beatsource from any product list.** [S]
- A reviewer says Beatport streaming excludes [public performance](https://www.digitaldjtips.com/reviews/beatport-link/). Undated; original terms not read. [S] So a DJ service is not automatically the answer for classes.

## Transfer services

| | Free limit | Developer route | Notes |
|---|---|---|---|
| **Soundiiz** | 200 songs per playlist, unlimited playlists, one at a time; Premium $5/mo or $39/yr [[P](https://soundiiz.com/pricing)] | Free import link. No key. 10 requests a minute per IP [P] | Shows success rate and a ["Fix" button](https://soundiiz.com/blog/why-are-songs-missing-after-a-playlist-transfer-how-to-fix-them/) for missing songs [P] |
| **TuneMyMusic** | 500 songs in total [[S](https://www.tunemymusic.com/help)] | [API](https://www.tunemymusic.com/developers/api): post songs with ISRC, get a share link. Key needs Premium [S] | Site not reachable; commercial terms and limits unknown |
| **SongShift** | Free transfers; .txt/.json import is [Pro](https://songshift.com/blog/songshift-5-2-songshare-speedshift) from $6.99/mo [S] | None found | iPhone and iPad; user confirms matches ([listing](https://apps.apple.com/us/app/songshift/id1097974566)) [P] |
| **MusicAPI** | Trial [S] | [Paid](https://toolradar.com/tools/musicapi.md) [S] | We would be the connected app, so the services' bans would likely reach us [I] |

**Why Soundiiz differs from integrating directly [I]:** we send our own song list. The teacher connects their own account to Soundiiz. We never receive a token or any Spotify, TIDAL or Deezer data. That should keep us outside those developer terms, but it does not make class use allowed.

**Soundiiz risks:**
- Its example is a "wedding playlist builder", so outside apps are clearly intended. Its [terms](https://soundiiz.com/terms) did not state commercial permission, uptime or notice before changes. [P] **Ask in writing before launch.**
- The 10-a-minute limit is per IP. If our server makes the calls, all users share it. Queue requests and create links only on tap.
- It may be a second account for the teacher. Whether sign-in comes before the preview is unknown.
- The same import page is used for every service, so an outage affects all of them. Keep "Copy list" visible.
- Send only the song list and a neutral playlist title. Never send class notes, studio or client names.

## Best path into each service, without that service's API

### Path A: Soundiiz link (recommended)
1. Tap **Send to my music app**.
2. Choose the service. We remember it.
3. Soundiiz opens with the songs loaded.
4. First time only: sign in if asked, connect the music account and approve.
5. Review the matches and confirm.
6. Check the result. Tap **Fix** on anything missing.
7. Open the music app, check the order, turn off shuffle and download.

**Estimate: 9–13 taps the first time, 4–6 after that**, plus 2–3 per missing song. [I]

Soundiiz skips its service picker if we [set the destination](https://support.soundiiz.com/hc/en-us/articles/36613501259922--API-Let-your-users-import-any-tracklist-to-Soundiiz). [S] Codes given in the [API docs](https://soundiiz.com/openapi/import-playlist.json): `spotify`, `applemusicapp`, `ytmusic`. [P] Get the others from Soundiiz, because its public names differ.

| Service | Best path | Repeat taps [I] | Watch for |
|---|---|---|---|
| Apple Music | A now; direct export later (about 2–3 taps) | 4–6 | Active subscription needed |
| Spotify | A | 4–6 | On the free plan, order, skips and ads may make it unusable in class; check |
| YouTube Music | A, sent to YouTube Music rather than YouTube | 4–6 | Video, live or lyric versions |
| Amazon Music | A | 4–6 | On-demand play and order depend on plan; check |
| TIDAL, Deezer, Qobuz | A | 4–6 | Smaller or different regional catalogues |
| SoundCloud | A | 4–6 | Uploads and remixes mistaken for originals |
| Pandora | A | 4–6 | US-focused; on-demand plan likely needed |
| Beatport | A | 4–6 | Dance catalogue; many songs will be missing |

### Path B: copied list
Copy list (1) → open [Soundiiz](https://soundiiz.com/api.md) or another tool (1–2) → choose plain text and paste (2–3) → choose service and confirm (2–3). **About 7–10 taps** once connected. One `Artist - Title` per line. [Format](https://soundiiz.com/llms.txt) [P]

### Path C: one search link per song
Open link → song menu → add to playlist → choose playlist → return: about **5 taps a song, 90 for 18 songs**. Use it only to replace one song. No official documentation was found for search links into Apple Music, Spotify or YouTube Music, so test each on iPhone, Android and web. Exact song links are safer where we hold them.

### Path D: the teacher's own AI assistant
ChatGPT has an [Apple Music app](https://www.macrumors.com/2025/12/17/chatgpt-apple-music-integration/) and a [Spotify app](https://techcrunch.com/2025/10/10/you-can-now-connect-your-spotify-account-to-chatgpt-heres-how-to-do-it/) that can build playlists. [S] A "Copy as prompt" button costs us little, but the assistant may change songs or order. Offer it as an extra at most. Apple's own [Playlist Playground](https://www.macrumors.com/2026/02/16/apple-music-playlist-playground-ios-26-4/) generates about 25 songs from a description; no evidence it reproduces an exact list. [S]

### Not reliable enough
- **Pasting song links into Spotify desktop:** [user reports conflict](https://community.spotify.com/t5/Desktop-Windows/Copy-Pasting-multiple-song-URLs-into-Playlist-not-working/td-p/5139531). [S]
- **YouTube's `watch_videos` link:** undocumented; no confirmation it still works.
- **An Apple Shortcut that builds the list:** a user reports [songs not being added](https://discussions-jp-prz.apple.com/thread/256079058). [S]

### What a pasted playlist link can do
- **As a saved link:** store it with the class and open it in the music app. One tap, no API, works for every service. **Ship this.**
- **To read its songs:** not from the link alone. Ask the teacher to paste the song list as text. Don't scrape the page or call the service to fill in names.
- Soundiiz can turn a [public playlist link](https://soundiiz.com/api.md) into an import for another service, but not Spotify-made playlists. [P] It hands the list to the user, not to us.
- Private playlists won't open for a sub. Prompt the teacher to make it shareable, and include the written list in every handover. [I]

## Where it fails

| Failure | What happens | What the app should do |
|---|---|---|
| **Not available in the country** | Song is missing and the class runs short | Store availability for US, UK, Canada and Australia where we can. Give each song one backup. Put two calm spares at the end |
| **Clean and explicit mixed up** | A swear word in class | Clean and explicit edits normally have different ISRCs, but lookups [don't always show which](https://community.metabrainz.org/t/isrc-duplicates/580705/39) [S]. Prefer songs with no explicit version. Store the clean ISRC, add "(Clean)" only when that is the official title, and ask the teacher to check for an "E" |
| **ISRC points to several releases** | Right song, different album, or no match | Send ISRC **and** title, artist and album. Soundiiz calls ISRC its [most reliable match](https://support.soundiiz.com/hc/en-us/articles/36613501259922--API-Let-your-users-import-any-tracklist-to-Soundiiz) and says to leave it blank if unknown [S]. Never let AI invent one |
| **Wrong version** | Live, remix, sped-up or extended track; timing drifts | Show expected length beside each song. Flag a difference over 10 seconds when a service gives us the length; otherwise ask for a quick check |
| **Order or playback changes** | Shuffle, crossfade, autoplay or ads | One pre-class card: shuffle off, crossfade off, autoplay off, downloaded, Do Not Disturb on |
| **We can't see the result** | Our plan says 18 songs; the playlist has 16 | After export ask **"Did every song arrive?"** with Yes / Some missing. Never show "Playlist created" ourselves |
| **Edits afterwards** | Plan and playlist no longer match | Label exports as copies with a date. Offer "Send again" as a new playlist |
| **Link expired** | 24-hour link is dead | Create it on tap. Never save it in a class or send it to a sub |

No independent match-rate figures were found. Soundiiz's "close to 100%" is its own claim.

## What to build

1. **Now:** saved playlist link, Copy list, Soundiiz export, arrival check, pre-class card. *Confidence: high on feasibility, medium on how smooth it feels.*
2. **Before launch:** email Soundiiz about commercial use, limits and notice of changes. Email Apple about free export in a paid planner.
3. **Test this week:** send the same 20 songs to Apple Music, Spotify, YouTube Music and Amazon Music from US and UK accounts. Include five with clean versions and three remixes. Record taps, missing songs, wrong versions, order and total length. **Ship if at least 18 of 20 are right and a repeat export takes under a minute.**
4. **Keep the song library independent.** Never fill tempo, energy or AI prompts from a streaming service's API.
5. **Keep export free** on every plan. This lowers Apple risk and avoids selling access to someone else's service.
6. **Suggested wording at export:** "This copies your song list to your own account. Personal music subscriptions don't usually cover playing music in a class. Check what your studio has in place."

## Open gaps
- Soundiiz import page not tested: sign-in point, phone layout, match review and real taps.
- Soundiiz commercial permission not found in its terms.
- Not reachable: TuneMyMusic, SongShift, Pandora, Qobuz, Beatport and TIDAL consumer sites; Soundiiz help centre. Those claims rest on search extracts.
- No wording retrieved for Amazon, Qobuz or SoundCloud consumer rules on classes. TIDAL's [consumer terms](https://tidal.com/terms) say "personal, non-commercial use only" [S].
- No service was found that expressly permits a personal account in a fitness class. Absence of a finding, not proof.
- Plan limits on free Spotify, Amazon and Pandora accounts were not checked.
- Which services new Pilates teachers actually use was not researched. Ask the first ten before polishing any one path.

**Count:** 29 searches; about 43 pages or official document files opened.
