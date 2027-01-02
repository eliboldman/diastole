# Shared research brief (2 January 2027)

**Product idea:** an app where a Pilates instructor keeps, finds, adapts and reuses every class they teach, with music that fits the plan, a calm teaching view, and easy handover to a sub. Likely web first, then iPhone and Watch. First users: teachers in training or their first two years, at independent studios, mostly US, then UK, Canada, Australia.

**What the user wants to know:** what the app should look like for the best aesthetics, retention and usability; every music option for playlist creation and streaming; what other features to offer.

**Already known, don't redo:** read the relevant files in `../Pilates platform strategy/` and `../../reports/Pilates platform strategy.md` first. Extend, verify or overturn them.

## Rules
- Load WebSearch via ToolSearch ("select:WebSearch") if needed. Use WebFetch or `curl -sL --compressed -m 40` to open pages. HTML-to-text helper: `python3 -I /tmp/claude-0/s/032820189374/scratchpad/txt.py <maxchars> files...`.
- Newly reachable official sites: developer.tidal.com, developers.deezer.com, developers.soundcloud.com, developers.google.com, developer.amazon.com, developer.spotify.com, developer.apple.com, www.feed.fm, www.melodial.com, www.soundtrack.io, rockbot.com, www.epidemicsound.com, artlist.io, www.clicknclear.com, www.powermusic.com, www.yesfitnessmusic.com, mubert.com, elevenlabs.io, stability.ai, suno.com, lickd.co, soundiiz.com, getsongbpm.com, musicbrainz.org, www.ascap.com, www.bmi.com, www.sesac.com, globalmusicrights.com, www.prsformusic.com, pplprs.co.uk, www.onemusic.com.au, www.classvaultapp.com, www.planoura.com, reformerflow.app, www.remopilates.com, flowplaylist.com, www.sculptcues.com, www.studiopilotapp.com, classcomposer.app, gopilatesacademy.com, theclassplan.com, www.formepilates.app, www.nngroup.com, www.w3.org, m3.material.io, www.revenuecat.com, developer.android.com, apps.apple.com, play.google.com.
- If a site is blocked or refuses, don't work around it; use a search extract and tag it. Respect site terms: read what you need, no bulk copying. Forme's terms forbid data extraction, so read at most its public landing page.
- Never put anything about the user or this project in a search or request. No sign-ups, no purchases, no contacting anyone. Don't use any connected account (Spotify, Gmail, ElevenLabs and so on).
- Tag each claim: [P] page opened, [S] search extract only, [I] inference. Link it. Give dates. Separate what people do from what vendors claim. Say what you looked for and didn't find.
- Write only your own notes file in this folder. Don't edit other files or commit. Start the file with the verdict, end with open gaps and the count of searches and pages opened.
- Plain English. Concrete recommendations the product could act on, each with its evidence and confidence.
- Stop when the questions are answered or clearly unanswerable; no padding. Return under 350 words: verdict, the surprises, the decisions you recommend.
