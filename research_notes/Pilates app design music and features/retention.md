# Retention: what would keep instructors using and paying

Research date: 2 January 2027. Tags: [P] page opened, [S] search extract only, [I] inference, [J] my judgment.

## Verdict

**Instructors will stay if the app holds their teaching history and saves them work before the next real class. Nothing else found has comparable support.** Build around the weekly teaching cycle, not daily opens.

Five decisions follow:

1. **Measure classes taught, not app opens.** Activation is teaching two real classes from the app within 14 days, at least one from a saved class.
2. **Offer a 30-day trial with no card and no automatic charge.** Afterwards, saved classes stay readable and exportable.
3. **No streaks, points, badges or leaderboards.** Use plain facts from the teacher's own history instead.
4. **Send at most one useful prompt per teaching cycle,** tied to a class the teacher entered. Stop when they have no classes.
5. **Make leaving, pausing and returning easy.** This is now partly a legal duty: new UK consumer subscription rules started yesterday, 1 January 2027.

**Main weakness:** no retention data was found for any Pilates planner, or for Planbook, OnSong, BandHelper, Setlist Helper, Paprika, Seconds or TrainHeroic. The model below is a well-supported hypothesis, not a proven one.

## What changes from the earlier files

| Earlier position | Now |
|---|---|
| RevenueCat figures were second-hand | Main figures checked in the 2026 report itself [P] |
| The "86.4% yearly retention" figure was unexplained | It is an "active renewal rate". The report defines it as the share of renewals made by people seen in the app during the second half of the previous period. It is not retention, although the report's own commentary sometimes reads that way. Keep it out of the business model [P] |
| Base case of 6% monthly churn | That equals about 48% of customers left after a year. The median Business app renews 40% of annual plans and the top quartile starts at 53%. **So the base case already assumes better than the median Business app** [I, arithmetic] |
| $129 a year for teachers | Still worth testing, but comparable planners charge far less: [Planbook $20](https://apps.apple.com/us/app/id1502332358) [P], [Paprika $14.99](https://apps.apple.com/us/app/paprika-recipe-manager-3/id1303222868) (period not shown) [P], [OnSong $59.99](https://onsongapp.com/pricing) [S]. The price must rest on hours saved, not on storage |

## Benchmarks that matter

Unless noted, these come from [RevenueCat's State of Subscription Apps 2026](https://www.revenuecat.com/state-of-subscription-apps-2026/) [P]: 115,000+ apps, mainly 2025 data. They describe mostly consumer app-store sales, not niche web tools for professionals.

### Renewal by category

From RevenueCat's [renewal-rate tables](https://www.revenuecat.com/blog/growth/average-subscription-renewal-rates-by-app-category), updated April 2026 [P]. Each cell is lower quartile / **median** / upper quartile.

| Category | First annual renewal | First monthly renewal |
|---|---|---|
| Business | 21 / **40** / 53% | 49 / **61** / 74% |
| Health & Fitness | 16 / **25** / 37% | 46 / **57** / 68% |
| Productivity | 14 / **23** / 38% | 40 / **54** / 66% |
| Education | 17 / **24** / 32% | 48 / **56** / 66% |

RevenueCat's "Productivity" group also holds graphics, design and developer tools, so it is a loose match. [Adapty](https://adapty.io/blog/mobile-app-monetization-2026/) says Productivity retains *best* overall, at 14% after a year [S]. The two disagree, probably because categories and plan mixes differ [I].

**Meaning:** be a work tool. Business apps hold on to people better than fitness apps do.

### Trials

| Finding | Figure | Source |
|---|---|---|
| Trial to paid, by length | 25.5% (4 days or less), 37.4% (5-9), 42.5% (17-32) | 2026 report [P] |
| Annual plans: first renewal after trial of 4 days or less vs 17-32 days | 18.3% vs 47.5% | [RevenueCat, Sept 2026](https://www.revenuecat.com/blog/growth/free-trial-length) [P] |
| Monthly plans: first renewal, same comparison | 54.2% vs 77.5% | same [P] |
| Health & Fitness, monthly: conversion at 5-9 vs 10-16 days | 46.8% vs 40.4% | same [P] |
| Cancellations falling on day 0 | 55.4% of those in 3-day trials, 31.1% in 30-day trials | 2026 report [P] |
| No-card web trials | 8.9% to 18.2% convert, sources conflict | earlier `go_to_market.md` [S] |

**Caution:** the trial-length pattern is correlation. RevenueCat says so itself. Apps that choose long trials may differ, and people still present on day 25 are already keen.

**The best experiment found points the same way on automatic charging.** A [randomised test on over two million newspaper readers](https://www.chicagobooth.edu/review/why-locking-subscribers-bad-business) found that an auto-renewing promotional offer drew 24% fewer takers than one that ended by itself. It also left 9% fewer people becoming paying subscribers at any point over two years. Revenue was equal after one year [S]. Newspapers are not planners, but this is causal evidence.

### Plans, paywalls and web checkout

| Question | Evidence | Meaning |
|---|---|---|
| Annual or monthly? | Median 28% of annual and 8% of monthly subscriptions last a year [P]. Annual buyers are more committed to begin with | Offer both. Don't credit the annual plan itself with the whole gap |
| Who returns after cancelling? | 20% of monthly, 5% of annual within a year [P] | Monthly suits trainees and irregular teachers |
| When do annual subscribers turn off renewal? | 35% in month 1, 11% in month 12 [P] | The first month decides most of it |
| Does price matter? | First annual renewal: 37% for low-priced apps, 24% for high-priced [P] | A high price needs visible weekly value |
| Hard paywall or free tier? | After a year 27% vs 28% remain. Conversion is 10.7% vs 2.1% [P] | The paywall affects who buys, not who stays |
| Web or app checkout? | In [one app's test](https://www.revenuecat.com/blog/growth/iap-vs-web-purchases-conversion-test), sending iPhone users to the web cut paying users from 6.3% to 5.3%. With both options it was 5.9% [P] | Sell on the web to web users. Inside the iPhone app, lead with Apple's purchase |
| Do web buyers stay longer? | RevenueCat's test suggests fewer early cancellations. Adapty reports a web lead in month 1 that reverses by month 8 [S] | Unsettled. Don't plan on a web advantage |

### Why people leave

- **Google Play's exit survey, 2025 report:** not enough use 37%, cost 35%, found a better app 10%, technical problems 7% ([RevenueCat](https://www.revenuecat.com/blog/growth/subscription-app-churn-reasons-how-to-fix/)) [P]. In 2026 the ranges were 26-40% for low use and 25-45% for cost [P].
- **Failed payments** end 15.2% of App Store and 32.2% of Google Play subscriptions [P].
- **For instructor tools** the earlier review sample differs: all seven low ratings involved bugs, lost work or blocked sign-up. Small sample, but it makes reliability a retention feature.

### General usage benchmarks: use with care

- **Day 1/7/30.** Published productivity figures run from about 17-33% / 8-24% / 3-10%, and fitness from about 20-28% / 7-18% / 3-9%. They mix datasets and definitions ([UXCam](https://uxcam.com/blog/mobile-app-retention-benchmarks/), [Stream](https://getstream.io/blog/app-retention-guide), [Phiture](https://phiture.com/mobilegrowthstack/managing-retention-rate-benchmarks-and-expectations/)) [S]. Exact-day return is the wrong test for a tool used around a few weekly classes [I].
- **Mixpanel 2026:** North American B2B one-week retention is 5.0% and weekly retention 44.6% ([Mixpanel](https://mixpanel.com/blog/b2b-benchmarks-2026/)) [S]. Definitions not checked.
- **Amplitude:** 69% of products in the top group for week-one activation were also in the top group at three months. Its "7% on day 7 is top quartile" claim clashes with its own table, which shows 5.59% ([blog](https://amplitude.com/blog/7-percent-retention-rule), [table](https://amplitude.com/benchmarks)) [S].
- **Lenny's Newsletter:** six-month user retention of about 40% is good and 70% great for consumer SaaS; 60% and 80% for small-business SaaS ([article](https://www.lennysnewsletter.com/p/what-is-good-retention-issue-29)) [S]. These are practitioners' opinions.
- **ChartMogul win-backs:** of customers who return, 45% do so within 30 days and 66% within 90 ([report](https://chartmogul.com/reports/saas-winbacks-report/)) [S].

## What comparable tools show

| Tool | What was found | Lesson |
|---|---|---|
| **Planbook** | $20 a year, 7,700 US ratings, a 30-day trial mentioned in a review, and a complaint that copied lessons lose their class time on iPhone ([listing](https://apps.apple.com/us/app/id1502332358)) [P] | Closest match. "Copy to another day" must be flawless |
| **PlanbookEdu** | $30 a year, no automatic renewal, reminder email instead ([help](https://help.planbookedu.com/help/billing/renew-your-subscription/)) [S] | A planner can sell without auto-renewal. Results unknown |
| **BandHelper** | One user of about 10 years says it is hard to imagine working without it; he cites shared band use, subbing and fast support ([listing](https://apps.apple.com/us/app/bandhelper/id552012927)) [P] | Library, live use and sharing reinforce each other |
| **Paprika** | One reviewer since 2015 praises offline use; another has over 2,000 recipes. Version 4 caps free use at 50 recipes and adds a subscription, while existing owners keep what they had ([listing](https://apps.apple.com/us/app/paprika-recipe-manager-3/id1303222868)) [P] | A personal library lasts for years. Honour old deals |
| **Seconds** | $7.99 once. Reviewers praise it *because* it isn't a subscription. A watchOS change forced a rebuild ([listing](https://apps.apple.com/us/app/seconds-interval-timer/id475816966)) [P] | A timer alone won't support a subscription. Watch apps carry upkeep |
| **OnSong** | Earlier buyers keep their features; renewing subscribers kept their old rate until the next renewal ([pricing help](https://onsongapp.zendesk.com/hc/en-us/articles/360043713513-How-much-does-OnSong-cost)) [S] | Give notice of price rises |
| **Goodnotes** | Backlash when a one-time purchase became a subscription ([Malay Mail](https://www.malaymail.com/news/tech-gadgets/2023/08/24/is-it-all-good-with-the-updated-goodnotes-6/87000)) [S] | Never sell "lifetime" and then change it |
| **Notion** | Reported activation: two members each visiting twice in week one ([Decibel](https://decibel.vc/content/notions-foundations-of-product-led-growth-marketing)) [S] | Measure repeated real use, not sign-up |
| **Strava** | Putting the 2025 yearly recap behind its paywall drew complaints ([road.cc](https://road.cc/content/news/strava-year-sport-now-only-subscribers-317425)) [S] | Don't charge people to see their own year |
| **TrainHeroic, Setlist Helper, Strava for coaches** | Vendor claims only | No conclusion |

Written reviews come from people who chose to post, often the keenest. They suggest why people stay but can't show how many do.

## The retention model: the teaching loop

> **Plan from something you already have → teach it → note one thing → find it ready next time.**

Each turn adds a dated class, a note and a better starting point. That makes the next plan quicker.

| Driver | What it means here | Evidence |
|---|---|---|
| **1. Recurring need** | Classes return each week, so the app needs no invented reason to open | Strong logic. RevenueCat contributors say people return when the problem returns [P, opinion] |
| **2. Growing history** | Every class makes search, reuse and "what did I teach them last?" better | Moderate: long-term user reviews and the earlier 32-review sample |
| **3. Trust** | No lost work, works offline, full export | Moderate: worst instructor reviews. No study found linking export to retention |
| **4. Other people** | A sub card first, then a shared studio library | Weak: Notion and BandHelper suggest it; no clean data found |

**Hold people by usefulness, not captivity.** Research on ten subscription services found that cancellations jump when a card is replaced, a sign that many payers had stopped caring. Such inattention roughly doubled seller revenue on average ([American Economic Review, 2025](https://www.aeaweb.org/doi/10.1257/aer.20231612)) [S]. Income like that is fragile here: teachers know each other, and UK six-monthly reminders will now expose it [I].

## Activation event

**Definition:** within 14 days of sign-up, the teacher teaches **two classes on two different days** from the app, and **at least one began as a saved, imported or previously taught class**.

**How to count "taught":**
- The teacher opened the teaching view for at least 10 minutes, or opened or printed the class card, between two hours before and two hours after the scheduled start; **and**
- answered "Taught it" with one tap. No answer counts as "unconfirmed", reported separately.
- Offline use counts once it syncs. Previews, sample classes and repeated taps do not.
- For trainees, a practice class with a real person counts but is tagged "practice" and reported separately.

**Why two?** One class shows curiosity. A second, built from saved material, shows the loop. The number two and the 14 days are [J].

**How to prove or reject it:**
1. Follow at least 58 activated and 58 non-activated teachers to week 8. That is enough to detect 50% against 25% still teaching from the app, at the usual 80% power.
2. Compare teachers with similar weekly class counts. Busy teachers will both activate and stay, which could fool us.
3. Try rivals: one class taught, three classes imported, one note added. Keep whichever best predicts week 8.
4. Then test cause: randomly give half of new users help setting up their second class. If activation rises but week 8 doesn't, the event is only a marker.

With fewer than about 120 users, rely on interviews and watching people instead.

## First session, minute by minute

Goal: **leave with the next real class ready to teach.** A tutorial comes nowhere. In a 70-person test, people who read tutorials did no better (91% vs 94% success) and rated tasks harder ([NN/g, 2020](https://www.nngroup.com/articles/mobile-tutorials/)) [P].

| Minute | Screen and words | Rule |
|---|---|---|
| **0:00-0:30** | "What are you teaching next?" Day, time, mat or reformer, length. Skip allowed | No account, card or notification request yet |
| **0:30-1:00** | "Start with something you've taught." Paste notes, add a photo, or pick a starter class | Paste first. Trainees see "a class I'm practising" |
| **1:00-3:00** | The class appears beside the original text. Uncertain lines are marked "Check this" | Never silently drop or guess a line. Keep the original for good |
| **3:00-4:00** | Fix up to three uncertain lines. Leave the rest for later | Time to first value: a readable class by minute 4 |
| **4:00-5:00** | "Keep this class." Create an account by email link, Apple or Google | The draft survives closing the tab. Show "Saved" and "Export" |
| **5:00-7:00** | Change one thing for this group: length, a spring, a swap | One suggested edit, easily ignored |
| **7:00-8:00** | Teaching view preview. "Tap to move on." Try two moves | In context, not a tour |
| **8:00-9:00** | "Ready for Tuesday 6 pm." Buttons: add to calendar, print card, open on phone | The calendar file works without notification permission |
| **9:00-10:00** | "Want a reminder before this class? We'll send one, with the class attached." Choose time or "No thanks" | Ask only now. NN/g advises giving value first and saying what will be sent ([article](https://www.nngroup.com/articles/push-notification/)) [P] |
| **End** | "Free until 1 February. No card. Your classes stay yours." | State the date. No countdown |

**If import fails,** keep the pasted text as a teachable plain-text class. The session still succeeds.

Music comes after the class is ready, as an optional step. Demand for it remains unproven.

## Lifecycle plan

| When | Teacher's situation | What the app does | Healthy sign | If not |
|---|---|---|---|---|
| **Week 1** | First real class | Reminder at the chosen time. Afterwards, one question: "Keep anything for next time?" Then "Use again next week" | One class taught | One email offering to turn their notes into a class by hand |
| **Week 2** | Second cycle | "Last Tuesday's class is ready to adapt." Show the change, not a blank page | Activated | Ask why: no class, import trouble, paper is easier, something broke |
| **Week 4** | Trial ending | Email 7 days before and on the last day: classes kept, reused and taught. Offer monthly and annual. No automatic charge | 4+ classes taught; decides to pay | Move to the free plan: read, export, and teach three saved classes |
| **Week 12** | Habit or drift | "What you've taught": moves not used lately, classes worth repeating. Suggest a sub card if a class needs cover | Teaches from the app most working weeks | Offer pause, smaller plan or export, in that order of fit |
| **Month 12** | Renewal and reflection | Free recap: classes, hours, most reused class, new moves, a note from a year ago. Shareable only by choice. Renewal date and price stated separately | Renews after recent use | If unused for 60 days, say so and offer to stop renewal |

**Trial length is 30 days because** it covers about four weekly cycles [J], matches the longest and best-renewing group [P, correlation], and two planners have one: Planbook by a reviewer's account and StudioPilot by its own. Trainees may need longer: keep the earlier plan of free access until three months after they qualify.

### Breaks, pauses and returns

- **Seasonal dips are widely described:** summer, November and December ([Glofox](https://www.glofox.com/blog/the-myth-of-the-quiet-time-of-the-year/), [Mindbody](https://www.mindbodyonline.com/business/education/blog/holiday-fitness-studio-member-retention)) [S]. No monthly figures for Pilates teachers were found.
- **"I'm not teaching for a while"** stops prompts at once. Paid plans can pause for 1, 2 or 3 months, with reading and export still open.
- **Evidence for pausing is vendor-made.** [Recurly](https://docs.recurly.com/recurly-subscriptions/docs/navigate-retain-subscription-pause-why-it-matters) says nearly two-thirds of those who pause resume within 90 days [S]. No controlled test was found. Count paused people separately so churn isn't hidden.
- **Google Play** [supports pausing](https://developer.android.com/google/play/billing/lifecycle/subscriptions), but the user loses access to the paid subscription meanwhile [P]. Apple offers win-back offers and messages shown at cancellation ([Apple](https://developer.apple.com/app-store/subscriptions/)) [P]; no equivalent pause was seen on that page. The web plan is where pausing is easiest.
- **Returning teachers** see: "Welcome back. Your 46 classes are here. What's next?" No guilt, no list of missed weeks.
- **Win-back limit:** one message about 30 days after leaving and one before a date they chose or their usual return season. Then stop [J].

### Team and studio effects

Start with one link a sub can open without an account. Measure whether senders stay longer than similar non-senders. No trustworthy public figure was found for invited users staying longer: the popular Slack "2,000 messages, 93%" claim could not be traced to a primary source [S]. Never require invites to unlock features.

## Streaks, badges, points and push

**For:**
- Duolingo's 2020 test separating streaks from daily goals raised day-14 retention by 3.3% in relative terms ([Duolingo](https://blog.duolingo.com/improving-the-streak)) [S]. That tested making streaks *easier*, not streaks against none.
- Seven studies found that showing an intact streak increases the next action compared with showing a broken one ([Silverman & Barasch, 2023](https://www.colorado.edu/business/faculty-research/2023/04/19/or-track-how-broken-streaks-affect-consumer-decisions)) [S].

**Against:**
- The same research shows the cost when a streak breaks, and more so when people blame themselves. Teachers will break streaks for holidays, illness and schedule changes they don't control.
- When GitHub removed streak counters, long streaks were abandoned, which suggests the counter was steering when people worked ([Moldon et al., 2021](https://arxiv.org/abs/2006.02371)) [S].
- After IBM removed points from an internal network, contributions fell ([Thom et al., 2012](https://unpaywall.org/10.1145%2F2818048.2820061)) [S; the link is to a later related paper]. Points can prop up activity without deeper value [I].
- Reviews of workplace gamification are mixed, and no study of fitness instructors was found.

**Decision:** leave them out. Daily practice is Duolingo's product. Weekly teaching set by someone else's timetable is this one's. Confidence: medium-high for streaks, medium for badges.

**Acceptable alternatives:** "You've taught this class six times." "New to this group." "100 classes kept." Each is a fact, appears once, and can't be lost.

**Push has a small proven effect.** In a [randomised trial of 1,255 users](https://mhealth.jmir.org/2018/11/e10123) of a workplace wellbeing app, a message raised use over the next 24 hours by 3.9% in relative terms [S]. In a 2025 Reuters Institute survey, 43% of those not receiving news alerts had turned them off, citing too many or useless ones ([Press Gazette](https://pressgazette.co.uk/publishers/digital-journalism/mobile-news-alerts-push-notifications-digital-news-report-2025/)) [S].

**Push rules for this product [J]:**
- Only for a class the teacher entered, at a time they chose. Nothing during a class.
- Default: one reminder per teaching day, listing all that day's classes.
- Skip it if the class is already marked ready. Turn off after four ignored in a row, and say so.
- No marketing by push. Email and calendar must work just as well.

## Dark patterns to refuse, and the rules behind it

| Refuse | Do instead | Rule or reason |
|---|---|---|
| Trial that quietly turns into a charge | No card; the teacher chooses to buy | US law (ROSCA) requires clear terms, consent and simple cancellation (see `legal_safety.md`) |
| Cancelling by email, chat or a maze | Account → Cancel → Confirm, online; any offer sits beside "Cancel now" | UK: online sign-up means online cancellation, confirmed in writing within 24 hours [P] |
| Locking up or deleting classes | Read and export after cancelling | Trust; also avoids holding work hostage [J] |
| Rewards or access for daily check-ins, posting or uploading contacts | Paid features simply work | Apple 3.1.2(a) says subscribers should get what they paid for without such tasks ([guidelines](https://developer.apple.com/app-store/review/guidelines/)) [P] |
| Promotional push by default | Separate opt-in and in-app off switch | Apple 4.5.4 [P] |
| "Are you a happy teacher?" before asking for a rating | Apple's own rating prompt, after a smooth class | Apple 5.6.1 bars custom review prompts [P] |
| Hidden renewal price or hard-to-find trial terms | Price, date, renewal and how to cancel beside the button | Apple 3.1.2(c) [P]; [Google Play](https://support.google.com/googleplay/android-developer/answer/9900533) [S] |
| Fake countdowns, guilt copy, invented "teachers near you" | Plain dates and facts | Apple 5.6 bans manipulative practices [P] |
| Charging people who have stopped using it, in silence | Tell them after 60 days | The inattention evidence above; goodwill |

**Status by country:**
- **US:** the FTC's 2024 click-to-cancel rule was struck down in July 2025. The FTC restarted the process in March 2026; no final rule was found. Enforcement under ROSCA continues, with penalties up to $53,088 per violation ([Arnold & Porter](https://arnoldporter.com/en/perspectives/advisories/2026/02/ftc-and-state-ags-continue-to-scrutinize-subscription-practices), [Jones Day](https://www.jonesday.com/en/insights/2026/05/ftc-revives-clicktocancel-rule-new-risks-for-subscription-businesses)) [S]. State laws also apply.
- **UK, for consumer subscriptions starting from 1 January 2027** ([RevenueCat's summary, 28 Dec 2026](https://www.revenuecat.com/blog/growth/uk-subscription-rules-2027)) [P]:
  - Key facts visible before purchase, without tapping a link.
  - Reminders before a trial converts, about every six months on shorter plans, and twice before annual renewal. A push alone doesn't count.
  - A new 14-day withdrawal right when a trial converts or an annual plan renews, with a separate notice.
  - Fines up to £300,000 or 10% of global turnover.
  - `legal_safety.md` already advised launching in the US only. This detail strengthens that advice.
- **Australia:** subscription and unfair-practice rules start 1 July 2027 ([Norton Rose Fulbright](https://www.nortonrosefulbright.com/en-au/insights/publications/2026/07/fair-warning-new-unfair-trading-practices-laws-to-commence-1-july-2027)) [S].
- **Canada:** not researched.

Working teachers may count as businesses, which the UK rules exclude. Trainees and hobby users may not. **Build to the consumer standard for everyone.** A no-card trial followed by a fresh purchase also avoids the "trial converts" duties on the web [I; have a lawyer confirm].

## Metrics and targets

**North star: teachers who taught at least one real class from the app this week.** Show it two ways: out of all teachers, and out of those with a class scheduled. Publish both, so that "not teaching" can't hide churn.

| Metric | Floor | Target | Basis |
|---|---|---|---|
| First class ready in the first session | 50% | 70% | [J] |
| Time to a readable class | under 10 min | under 4 min | [J] |
| Import lines needing correction | under 20% | under 10% | [J] |
| Activated by day 14 | 25% | 40% | [J] |
| Activated teachers still teaching from it, week 4 | 50% | 65% | [J] |
| Same, week 12 | 40% | 55% | [J] |
| Payers using it weekly in week 8 | 40% | 55% | Floor from the earlier plan [J] |
| No-card trial to paid, everyone | 9% | 15-18% | Floor and top from the 8.9-18.2% range [S] |
| No-card trial to paid, activated only | 25% | 40% | [J] |
| First monthly renewal | 61% | 74% | Business median and upper quartile [P] |
| First annual renewal | 40% | 53% | Business median and upper quartile [P] |
| Monthly customer churn | 6% | under 4% | Floor: ChartMogul under-$25 figure, earlier file [S]; target [J] |
| Six-month user retention | 40% | 60% | Lenny's "good" bars for consumer and small-business SaaS [S, opinion] |
| Refunds | under 5% | under 3.4% | 3.4% is the North American median [P] |
| Renewals by people unused for 60+ days | under 25% | under 10% | Honesty check [J] |
| Teachers who turn off class reminders | under 25% | under 10% | [J] |
| Confirmed lost-work incidents | 0 | 0 | Earlier review evidence |

Treat the [J] figures as starting guesses. Replace them after the first 100 teachers.

## Top ten retention features, ranked

Ranked by strength of evidence first, then effort. Effort: S is days, M is weeks, L is months, for a small team [J].

| # | Feature | Evidence | Effort |
|---|---|---|---|
| 1 | **Never lose work:** autosave, version history, offline, export | Medium-high: all seven low instructor ratings involved bugs, lost work or sign-up | L |
| 2 | **Teach again and adapt:** copy a class to a new time or group, keeping its details | Medium-high: reviews of instructor tools; Planbook copy complaint | S-M |
| 3 | **Import that keeps the original** and marks doubts | Medium: removes the empty start; direct retention proof not found | L |
| 4 | **Search by move, group, studio, note and date** | Medium: 12 of 32 earlier reviews praised keeping and finding classes | M |
| 5 | **30-day no-card trial, free reading and export, honest renewal** | Medium: auto-renewal experiment; trial-length correlation | S |
| 6 | **Next-class home screen and one reminder tied to a real class** | Medium-low: small push effect; class-time version untested | S-M |
| 7 | **Ten-second after-class note,** shown when that class is next opened | Medium-low: fits the loop; no direct test found | S |
| 8 | **Pause and easy return** | Medium-low: vendor figures; 20% of monthly leavers return | S on web |
| 9 | **Sub card by link,** later a shared studio library | Low-medium: BandHelper and Notion suggest it | S, then L |
| 10 | **Free yearly recap and "not used lately" view** | Low: no retention test found, even for Spotify Wrapped | S-M |

**Build first:** 1, 2, 4, 5 and a plain version of 3. Add 6 and 7 once teachers are using it weekly. Hold 9 and 10 until the library is being reused.

**Cheap test before building:** the earlier plan has you turn notes into a library by hand for 10 teachers. Add one measure: how many teach a second class from that library within 14 days without being asked. Fewer than 4 of 10 would seriously weaken this model [J].

## Open gaps

- No churn or renewal data for any Pilates planner or any named planning tool. Ask founders or teachers directly.
- No count of how many classes a US Pilates teacher teaches weekly, or how many months they pause. Everything about rhythm needs interviews.
- No controlled evidence for import, export, recaps, pausing or sub sharing improving retention.
- RevenueCat's 330-page PDF has by-category trial, cancellation and refund detail. It needs an email sign-up, so it wasn't opened.
- Adapty, ChartMogul, Amplitude, Mixpanel, Lenny's, Duolingo, the academic papers, FTC and GOV.UK pages were not opened; those figures are search extracts.
- Canadian subscription law was not researched, and Google Play's UK process was unconfirmed in the source.
- Whether a working instructor is a "consumer" in each country needs a lawyer.

**Count:** 41 searches; 18 pages opened, several read only in the relevant parts.
