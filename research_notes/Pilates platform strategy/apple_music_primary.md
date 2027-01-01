# Apple Music: what Apple's own documents say

Read directly from developer.apple.com on 2027-01-01 (pages opened, not search extracts).

| Question | Finding | Source |
|---|---|---|
| Can an app create playlists for a user? | Yes. Guideline 4.5.2(i): with permission "your app can create playlists, add songs to their library". A REST endpoint accepts name and tracks and needs a music user token. | [Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), [endpoint](https://developer.apple.com/documentation/applemusicapi/create-a-new-library-playlist) |
| Does it work from the web? | Yes. MusicKit for web handles the user token. Android needs manual handling. | [User authentication](https://developer.apple.com/documentation/applemusicapi/user-authentication-for-musickit) |
| Does a song carry tempo or energy? | No. `Songs.Attributes` has duration, ISRC, genres, content rating (explicit flag) and lyrics flag, but no tempo or energy field. | [Songs.Attributes](https://developer.apple.com/documentation/applemusicapi/songs/attributes-data.dictionary) |
| Can songs be matched to outside data? | Yes, lookup by ISRC is supported. One ISRC can return several songs. | [By ISRC](https://developer.apple.com/documentation/applemusicapi/get-multiple-catalog-songs-by-isrc) |
| Can the app start song X at exercise Y? | Not under the standard licence. 4.5.2(ii) says that to have "your app to play a specific song at a particular moment" you need to contact rights-holders. The licence agreement adds that MusicKit Content "cannot be synchronized with any other content" unless the Documentation permits it, and that users must initiate playback. | [Review Guidelines](https://developer.apple.com/app-store/review/guidelines/), [Program License Agreement 3.3.6 D](https://developer.apple.com/support/terms/apple-developer-program-license-agreement/) |
| Can we charge? | Not for Apple Music access, directly or indirectly (4.5.2(i), 4.10, 3.3.6 D). | same |

## Meaning (inference)
- Exporting an ordered playlist is the permitted pattern. Automatic per-exercise cueing of Apple Music tracks is not.
- Keep playlist export on the free tier. Charging only for planning is safer, but a paid planner whose headline is playlists could still look like "indirect" monetising. Ask Apple.
- Cadence and similar apps that start and stop Apple Music from a class timer may sit close to this line. Not checked.
