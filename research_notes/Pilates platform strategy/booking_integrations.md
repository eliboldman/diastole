# Plugging a class-programming product into studio booking systems (as of 1 January 2027)

**Question:** can we know the schedule, teacher, sub changes and attendance without replacing the booking system?

**Answer:** Yes, in layers.
- **Schedule and "my classes"** are reachable for most platforms through calendar sync. Only some of it needs no studio action.
- **Explicit sub data** needs an API. Mindbody, bsport and WellnessLiving clearly expose it; Momence probably does; Arketa's Partner API reportedly does not.
- **Attendance** needs studio-authorised API access. It can be used without storing names.
- **Nothing here is needed for a useful first release.** The product owns the history that matters most: which plan was taught in which class slot.

## How to read the evidence

Vendor documentation and help sites are blocked in this environment. Three were tried through the fetch tool and five through a command-line check; no workaround was attempted. GitHub, npm and public package contents were readable.

| Tag | Meaning |
|---|---|
| **[R-official]** | Read directly: a vendor's own published code or specification on GitHub |
| **[R-third]** | Read directly: third-party code or docs on GitHub/npm. Good evidence of behaviour, not a vendor promise |
| **[X-vendor]** | Search extract of a vendor page. The page itself was not opened |
| **[X-other]** | Search extract of a non-vendor page (reviews, blogs, competitors). Lead only |
| **[I]** | My inference or recommendation |

About 67 searches were run. "Not found" means not found in them, not proof of absence. **No API was called and no feed was tested.** Re-read every term, price and limit on the live page before relying on it.

---

## 1. Platform comparison

### 1a. What each one exposes

| Platform | API / webhooks / Zapier | Schedule and teacher | Sub changes | Attendance / roster | Client notes |
|---|---|---|---|---|---|
| **Mindbody** | Public API v6 and webhooks [R-official]. Zapier connectors seen, native app not checked | Yes [R-official] | **Yes.** `Substitute` flag plus current staff on each class [R-official]; `class.updated` event carries `isStaffASubstitute`, `staffId` and no client fields [R-third] | Yes: class visits with client ID, signed-in, missed, late-cancel [R-official] | Yes: client notes and formula notes exist [R-official/R-third]. Do not request |
| **Momence** | Public API v2, OAuth [X-vendor]. Webhooks: sources conflict (experimental and support-enabled vs none) [X-other]. Zapier invite-only, 5 triggers [X-other] | Yes [R-third] | **Probable.** `teacher`, `originalTeacher`, `additionalTeachers` listed in the member-side session schema [X-vendor]; meaning and host-side presence unconfirmed | Yes: bookings with `checkedIn`, `cancelledAt` [R-third] | Not checked |
| **Arketa** | Partner API [X-vendor/R-third]. Webhooks: one review says none [X-other], but its Zapier "New Client" trigger is instant [X-vendor]. Zapier yes | Yes, `instructor_ids` on classes [R-third] | **No, reportedly.** Class keeps the scheduled instructor; sub requests are not in the API [R-third] | Yes: roster, status, check-in time [R-third] | Not found |
| **Walla** | Site advertises public API, webhooks and Zapier [X-vendor]. No reference docs found | Advertised, fields not found | Not found | Advertised ("member, class, booking") | Not found |
| **WellnessLiving** | Large OpenAPI spec and SDKs on GitHub [R-official]. Webhooks mentioned in terms [X-vendor], events not found. Zapier yes | Yes, including staff-app schedule [R-official] | **Yes.** `is_substitute`, `is_quick_substitute`; also a substitute endpoint [R-official] | Yes: attendance lists [R-official] | Yes, returned inside attendance data [R-official]. Needs active filtering |
| **Mariana Tek (Xplor)** | Customer, Studio, Admin APIs and webhooks [X-vendor]. Zapier not checked | Yes, `instructor_names` [R-third] | No sub flag seen in the one unofficial client read. Names can be compared over time [I]. NetGym writes approved subs back, so some path exists [X-vendor] | Yes: reservations with check-in date and status [R-third] | Not found |
| **bsport** | Public API V2 and V2 webhooks (28 events, 11 resources) [X-vendor]. Zapier app not found | Yes [R-third] | **Yes.** `teacher_id` is scheduled, `substitute_teacher_id` is the sub [R-third] | Booking events exist [X-vendor]; field detail not read | Not found |
| **Glofox (ABC)** | API by request; separate request for webhooks [X-vendor]. Zapier yes [X-vendor] | Classes/events yes; trainer field not confirmed | Not found | Attendance tracking described [R-third] | Not found |
| **TeamUp (goteamup.com)** | Business API [X-vendor]. Webhooks: developer docs describe them, a support page says unsupported [X-vendor, conflicting] | Yes; instructors also reachable through Make [X-other] | Not found | Attendances resource [X-other] | Not found |
| **OfferingTree** | No public API found. Zapier on Pro or higher [X-vendor] | Zapier covers registrations and purchases only | Not found | Registration trigger, not attendance | Not found |
| **Vagaro** | API and webhooks by request [X-vendor] | Appointments and employees. Classes doubtful: a January 2025 Vagaro comment says no API to create/update classes [X-vendor]; reading classes unconfirmed | Not found | Appointments only confirmed | Not checked |
| **Punchpass** | No public API or webhooks per one review [X-other]; no Zapier app found. CSV-type exports exist [X-vendor] | Through calendar feed | Only by inference from the feed | Manual export | Not found |
| **Acuity** | API, static and dynamic webhooks [X-vendor] | Yes, including classes [R-third] | No sub concept found | Per-person bookings; no per-class-occurrence ID [R-third] | Not checked |

> Do not confuse TeamUp (goteamup.com, class booking) with Teamup Calendar (teamup.com). Search results mix them.

### 1b. Cost, approval, limits and terms

| Platform | Access and cost | Limits | Terms that matter |
|---|---|---|---|
| **Mindbody** | Developer account approved for live use, then each studio owner activates. **$11 per integration per location**; billing period not shown in the extract, so confirm it is monthly [X-vendor]. Formal partner/marketplace fee: not found | 1,000 calls/day/location included; then about 1/3 cent per call per the docs, other sources say $0.002-0.003 [X-vendor/X-other]. 429s not charged | Revocable licence. Restrictions mention use "on behalf of any third party" [X-vendor]. **Caching beyond 48 hours may be restricted** [X-other, not seen in the agreement]. Non-compete clause: not found |
| **Momence** | Studio creates API client itself, no approval step [X-other]. Needs a **staff login**, and permissions follow that user [X-vendor/R-third]. Price not found | General limit not found. Reports: 100 runs and 1,000 reads/day [R-third]; report reads 1,000/day [X-vendor] | Not found |
| **Arketa** | Studio owner generates key; no extra fee or plan rule found [X-vendor/X-other] | 25 requests/second [X-vendor] | As-is, no API support, **no sandbox: calls hit live data** [X-vendor]. Separate API terms not found |
| **Walla** | Not found | Not found | Not found |
| **WellnessLiving** | Questionnaire, NDA, API agreement [X-other]; $19/month per business [X-vendor/X-other] | Not found | **Most restrictive found.** Access is for existing customers' own account; may not be used to compete or build a substantially similar service [X-vendor]. A third-party vendor needs its own written agreement [I] |
| **Mariana Tek** | Partner survey, signed developer terms, 1-3 week technical review, per-studio activation [X-other]; owner email approval for production webhooks [X-vendor]. Fee not found | No number published | Only approved endpoints may be used; no reselling or sublicensing of access or data [X-vendor] |
| **bsport** | Owner/Admin creates key on Build, Engage or Elevate; others ask [X-other] | Docs have a rate-limit page; numbers not read | Keys give **full admin access**, no sandbox documented [X-other]. **V1 ends 15 January 2027**: build on V2 only [R-third/X-other] |
| **Glofox** | Email request, credentials per branch [X-vendor]. Tier conflicts; one source says Enterprise only. Price not found | About 10/second live, 3/second sandbox [X-other] | Not found |
| **TeamUp** | Application created in the product [X-vendor]. Price not found | May limit, charge or terminate; no number [X-vendor] | Revocable licence; customer data confidential [X-vendor] |
| **Vagaro** | Form, up to 7 business days; must use Vagaro card processing; from $10/month [X-vendor] | $10 covers 5,000 calls; 10 webhooks per business [X-other] | Not found |
| **Acuity** | Top tier only per most guides; tier names and prices conflict [X-other] | 10 requests/second, 20 connections per IP; 25 webhooks per account [X-vendor] | Not found |
| **OfferingTree / Punchpass** | No API to license | n/a | Do not scrape or automate logins [I] |

---

## 2. Calendar feeds a teacher could use

The important distinction is **a feed link the teacher can paste** versus **a sync that pushes events into Google or a phone**. Only the first is a one-step import.

| Platform | What exists | Can the teacher do it alone? | Sub and history behaviour |
|---|---|---|---|
| **Punchpass** | ICS link of an instructor's own classes [X-vendor] | **Best documented.** Needs a user login; no separate studio approval was mentioned, but not confirmed | 1 month back, 3 months ahead. Also includes private sessions and booked appointments |
| **bsport** | Teacher View > Schedule > "Sync calendar"; Google, Apple, Outlook [X-vendor] | **Likely.** It is a subscription in the teacher's own view; a copyable URL is not confirmed | New and changed sessions update. **Past sessions vanish from the feed** |
| **Acuity** | One-way link that can be copied [X-vendor] | Likely only if the teacher has an Acuity user login | Covers **all** calendars in the account, not just this teacher. Breaks if that user changes password |
| **TeamUp** | iCal feed for all or individual instructors [X-vendor] | Unconfirmed; documented from the dashboard, so an admin may have to share it | Google refresh about daily |
| **Walla** | Staff profile sync to Google, Apple or Outlook [X-vendor] | Likely; raw feed URL not confirmed | Said to update in real time |
| **Arketa** | Instructor connects own Google Calendar; owner can "Sync all" [X-vendor] | Partly. Push to Google, not a feed | One-way. **Appointment titles include client names by default** |
| **Mindbody** | Business app syncs staff schedule to phone calendar; site-level Google sync [X-vendor] | Phone sync: likely. Not a feed | 30 days ahead. Owner-only logins cannot sync. Google about every 12 hours |
| **Momence** | One-way Google sync; teachers are invited as attendees [X-vendor] | **No.** Admin or operator sets it up | New assignments reach the teacher; removal behaviour not confirmed |
| **WellnessLiving** | Two-way staff Google sync (2022 notes) [X-vendor] | Likely; not a feed | Not confirmed |
| **Vagaro** | Two-way Google sync including classes [X-vendor] | Employee-level setup not confirmed | Not confirmed |
| **OfferingTree** | Two-way Google sync [X-vendor] | Account-level; individual studio teachers not confirmed | Not confirmed |
| **Mariana Tek, Glofox** | No native instructor feed found. Prospr (third party) offers personal-calendar sync from Mariana Tek [X-vendor] | No | n/a |

**Bridge for push-only systems [I]:** the teacher sends the booking sync to a dedicated Google calendar, then shares that calendar with us by its private iCal link or by Google sign-in. Reading calendar events is a Google "sensitive" scope that needs Google's app review [X-vendor]; a secondary source says no paid security assessment is needed [X-other]. A native phone app could instead read the phone calendar with permission, which would help with Mindbody.

**What a feed cannot do [I]**
- It cannot say who attended, or reliably distinguish "subbed out", "cancelled" and "moved". A missing event is a prompt to ask, never a fact to record.
- It is not real time if it passes through Google: sources put refresh anywhere from 12 to 24 hours. Last-minute subs will be missed. Our own fetch of a direct feed can be more frequent if the host permits.
- Written permission from the studio may still matter under the teacher's contract even when software allows the sync.

---

## 3. Who already integrates this way, and at what price

| Product | What it proves | Price evidence |
|---|---|---|
| **NetGym** (subs and staff operations) | The closest precedent. Lists Mindbody, Mariana Tek, ClubReady, ABC Fitness, Fisikal, Club Automation, Hapana, Exerp; staff and classes sync in, **approved subs are written back** [X-vendor] | $111 / $139 / $169 per location per month; 20% off annual. An older page showed $69 [X-vendor] |
| **Prospr** (staff scheduling) | Mariana Tek data mostly flows one way, with reassignments written back; personal calendar sync [X-vendor] | $3.50-4 per user/month, other listings differ [X-other] |
| **Gleantap** (retention/marketing) | Listed on Mindbody's integration site | $99 to 1,000 members, $199 next tier [X-vendor]; another listing says $199-499 [X-other] |
| **Perkville** (loyalty) | Same | $159 / $209 / $259 per location by member count [X-vendor] |
| **Referrizer** | Same | Free; $399; $997/month [X-vendor] |
| **Loyalsnap** | Mindbody overlay | About $229-369/month, one estimate [X-other] |
| **FitGrid** | Instructor and client engagement layered on Mindbody and Mariana Tek [X-other] | $149 start, but per year or month conflicts [X-other] |

**What this means [I]**
- Studios already pay roughly **$100-400 per location per month** for add-ons beside their booking system. They price **per location**, with the integration included.
- Put the calendar link in the teacher plan. Put API connection in the studio plan and absorb or itemise the vendor's pass-through fee.
- NetGym is a potential partner as well as a neighbour: it owns "who will cover?", while we own "what should the cover teach?"
- No Pilates class-planning product with a native Mindbody, Momence or Arketa integration was found. That is a possible gap, not proof of demand.

---

## 4. Privacy: answering "what has this group done recently?" with the least data

**Key point [I]: most of the question needs no client data.** "This group" is usually the class slot, such as Tuesday 9:30 Reformer. Our own record of plans taught in that slot answers it.

| Level | Question answered | Data kept | Client data? |
|---|---|---|---|
| **0. Slot history** (default) | "What did Tuesday 9:30 do in the last 4 weeks?" | Slot, date, teacher, plan taught, focus/apparatus tags, "taught as planned / changed" | None |
| **1. Headcount** | "How full was it?" | Booked and checked-in totals | None if only totals are kept |
| **2. Overlap** (opt-in, API) | "Most of today's group did footwork progression last Thursday" | The computed band only ("most", "some", "few") | Client IDs are processed briefly, then dropped |
| **3. Named regular** | "What has Sam done?" | Client identity and history | Yes. **Not in this phase** |

**Level 2 recipe [I]**
1. At planning time, fetch today's roster and the rosters of the last few relevant classes.
2. Keep only the opaque client ID and attended status in memory; discard all other fields immediately.
3. Count overlap, join to our plan history by class, show a band, then discard the IDs.
4. Suppress the result for very small groups (suggested floor: 5), where a band could reveal an individual. Privates are excluded.

This re-fetch approach also fits a 48-hour caching limit, if that limit is confirmed. Call use looks small: an assumed 8 classes a day, each checking today's roster and 8 past ones, is 72 calls, well below 1,000.

**Rules**
- **Hashing is not anonymising.** The FTC says hashed and other persistent identifiers can still identify people ([FTC, July 2024](https://ftc.gov/policy/advocacy-research/tech-at-ftc/2024/07/no-hashing-still-doesnt-make-your-data-anonymous), extract). If we ever store tokens, treat them as personal data, with studio-specific keys, short retention and deletion.
- **Never request or store:** names, email, phone, birthday, photo, purchases, client or formula notes, injury or pregnancy flags, intake forms.
- **Some payloads push extra data at us.** Mindbody's booking-event examples include name, email and phone [R-third]. Prefer `class.updated`, which does not. If booking events are ever used, strip fields before logs, queues or storage.
- **Calendar feeds can leak names too.** Keep only event ID, start, end, matched class type and location. Drop descriptions and attendees; replace anything that looks like an appointment with "Private session".
- **Treat feed links as passwords:** encrypt, never log, let users revoke. Fetch through a guarded service that blocks internal addresses and limits size and redirects.
- Do not accept free-text "client notes" in this flow. Group notes should be structured ("more standing work next time").
- Attendance with an injury or prenatal class type may itself suggest health information. Exclude such classes from Level 2. See `legal_safety.md`; counsel should confirm roles and contracts.

---

## 5. Recommended path

### Phase 0: no integration
**Scope: small to medium. Ship with the product.**
- Recurring weekly slots entered by hand or by pasted text/CSV.
- Each class links to a plan. After class, one tap: "taught as planned", "changed" or "someone else taught it".
- **Shareable sub brief:** a link to the plan, last classes' focus and springs/props, with no client details. This solves much of the sub problem without detecting subs.
- Build every schedule item with a source, outside ID and "last confirmed" time, so later connections do not require a redesign.

### Phase 1: calendar link, read-only
**Scope: medium.** Parts: feed reader with recurring-event and time-zone handling, matching screen, change detection, privacy filter, secure fetcher, per-platform help, test feeds.
- Start with Punchpass and bsport; then TeamUp, Walla and Acuity after hands-on tests.
- Add Google sign-in only if real users of Momence, Arketa or Mindbody cannot use a link. It adds consent, review and token upkeep.
- On change, ask: "Tuesday 9:30 is no longer on your calendar. Subbed, cancelled or moved?" Never delete history because an event disappeared.

**Gate to Phase 2:** teachers keep plans linked to slots, and several paying or committed studios name the same booking system. Choose by that count, not by API elegance.

### Phase 2: one API, read-only
**Scope: large.** Parts: studio consent and setup, credential vault, scheduled sync plus webhook intake, staff matching, reconciliation, disconnect and deletion, monitoring, support, vendor approval and contract.

| Candidate | For | Against |
|---|---|---|
| **Mindbody: default first choice** | Clearest sub signal, schedule event without client data, largest add-on ecosystem seen here, known metering | Approval, per-location cost, caching and third-party-use terms need written clarification |
| **Momence: fast pilot or second** | Studio can self-enable, no approval reported, sessions and check-ins readable | Staff login needed, webhook uncertainty, `originalTeacher` must be tested |

Scope to schedule, teacher, sub and headcount. Level 2 overlap is a later, separate opt-in. **No writing to the booking system.**

### Phase 3: second API, chosen by demand
**Scope: medium to large each.** Shared parts carry over, but approval, quirks and support do not.
- **bsport:** strong technical fit, especially for Europe; V2 only. Full-admin keys raise the security bar.
- **Arketa:** useful for schedule and attendance, but use calendar or "someone else taught it" for subs.
- **Mariana Tek:** pursue when a multi-location customer asks; it has a formal review.
- **WellnessLiving:** seek a signed agreement before any build.
- **Avoid building now:** Vagaro, Glofox, Walla (unknowns), OfferingTree and Punchpass (no API found), Acuity (weak class model).
- Consider a NetGym partnership before building any sub-finding feature.

### Main risks

| Risk | Response |
|---|---|
| A platform copies the feature or cuts access | Core value works at Phase 0; planning history stays ours and exportable; never depend on one vendor |
| Terms forbid third-party, similar or stored use | Written confirmation before coding. Describe the product accurately as class programming, not booking |
| Teacher connects without the studio's blessing | Calendar only, own classes only; clear notice; API always needs studio owner consent |
| Broad keys or staff logins | Dedicated least-privilege account where possible, encrypted vault, server-side only, fast revoke |
| Wrong teacher or plan after a late sub | Show source and freshness; ask for confirmation; never auto-send a plan on a feed change alone |
| Missed or duplicate events | Scheduled reconciliation; webhooks are hints, not the record |
| Support burden eats margin | One API until it is stable; per-location studio pricing |
| Attendance turns into health or client surveillance | Levels 0-1 by default; no names, notes, risk scores or per-client history |

### Check before building
1. Mindbody, in writing: may a class-planning vendor connect on a studio's behalf; exact storage limit; does it cover our own plan record linked to a class ID; is $11 monthly; webhook cost.
2. Momence: does `originalTeacher` change after a real sub; are webhooks available; can a read-only staff role work?
3. Collect real feed samples from consenting teachers on Punchpass, bsport, TeamUp, Walla and Acuity. Test a sub, a cancellation, a time move and a private session.
4. Ask each pilot: booking system, who can approve, last sub event, and whether they would share rosters at all.

---

## Sources

**Read directly**
- [Mindbody API SDKs](https://github.com/mindbody/Mindbody-API-SDKs), commit `e09ae64` (Dec 2025): Class, Visit and substitute models
- [WellnessLiving OpenAPI](https://github.com/wellnessliving/openapi), commit `d4c60d1` (31 Dec 2026)
- [Arketa community MCP server](https://github.com/withinfocus/arketa-mcp-server) and its npm package 1.0.1 (Dec 2026)
- [@corsair-dev/mindbody](https://www.npmjs.com/package/@corsair-dev/mindbody) 0.1.0: webhook examples
- [bsport V2 user code](https://github.com/YTTP-Your-Transformation-to-Power/yttp-studio-feedback): `supabase/functions/attribute-teacher/index.ts`
- [Momence community MCP server](https://github.com/mplanck-riskima/nms-momence-mcp): sessions, bookings, report limits
- [Unofficial Mariana Tek client](https://www.npmjs.com/package/@macknolandev/marianatek-node) (Feb 2025, may be stale)
- [unibooking](https://www.npmjs.com/package/unibooking): Acuity class limits
- API Evangelist profiles: [Momence](https://github.com/api-evangelist/momence), [Glofox](https://github.com/api-evangelist/glofox), [Vagaro](https://github.com/api-evangelist/vagaro)

**Search extracts: vendor pages**
- Mindbody: [API v6](https://developers.mindbodyonline.com/PublicDocumentation/V6), [developer agreement](https://developers.mindbodyonline.com/Resources/DeveloperAgreement), [webhooks](https://developers.mindbodyonline.com/WebhooksDocumentation), [staff calendar sync](https://support.mindbodyonline.com/s/article/How-to-sync-your-staff-schedule-with-your-calendar-Business-App?language=en_US), [staff handbook](https://support.mindbodyonline.com/s/article/207272238-Staff-Handbook-quick-reference-guide-for-staff-members?language=en_US)
- Momence: [authentication](https://api.docs.momence.com/docs/getting-started), [session schema](https://api.docs.momence.com/reference/apiv2memberhostsessionscontroller_list), [Google Calendar FAQ](https://help.momence.com/en/articles/12904416-google-calendar-gcal-faq), [Zapier FAQ](https://help.momence.com/en/articles/12935473-zapier-faqs)
- Arketa: [developers](https://www.arketa.com/developers), [API help](https://help.arketa.com/settings/integrations/api), [Google sync](https://help.arketa.com/settings/integrations/google-calendar), [Zapier](https://help.arketa.com/settings/integrations/zapier)
- Walla: [integrations](https://www.hellowalla.com/features/integrations), [calendar sync](https://support.hellowalla.com/en/articles/12772077-calendar-sync)
- WellnessLiving: [terms](https://www.wellnessliving.com/terms-of-use/), [pricing](https://www.wellnessliving.com/pricing/), [API start](https://help.wellnessliving.com/en/articles/10697645-getting-started-with-the-wellnessliving-api), [2022 calendar notes](https://www.wellnessliving.com/blog/release-notes-june-2022-version-22-53)
- Mariana Tek: [APIs](https://guides.marianatek.com/api-overview), [technical review](https://guides.marianatek.com/integration-review), [developer terms](https://www.marianatek.com/developer-terms-of-service/)
- bsport: [public API](https://pro.bsport.io/features/public-api), [webhooks](https://intercom.help/bsport-helpcenter/en/articles/18230612-manage-your-webhooks), [teacher calendar](https://intercom.help/bsport-helpcenter/en/articles/12944103-teacher-view-sync-your-bsport-schedule-to-your-personal-calendar)
- Glofox: [developer docs](https://gf-dev-docs.glofox.com/), [access request](https://gf-dev-docs.glofox.com/request-access/)
- TeamUp: [webhooks](https://docs.goteamup.com/guides/webhooks), [conflicting support page](https://support.goteamup.com/does-teamup-support-webhooks), [API terms](https://docs.goteamup.com/terms-of-service), [calendar sync](https://support.goteamup.com/en/articles/11386293-calendar-sync)
- OfferingTree: [Google sync](https://support.offeringtree.com/hc/en-us/articles/34516374246669-Synchronizing-your-OfferingTree-Schedule-with-Google-Calendar), [Zapier](https://support.offeringtree.com/hc/en-us/articles/13262714155277-Zapier-Integration)
- Vagaro: [webhook setup](https://support.vagaro.com/hc/en-us/articles/29521637950875-Set-Up-Webhooks-From-Vagaro), [pricing](https://support.vagaro.com/hc/en-us/articles/22781768988187-Vagaro-Plans-Pricing-and-Premium-Features), [Google sync](https://www.vagaro.com/pro/updates/google-sync)
- Punchpass: [calendar feeds](https://support.punchpass.com/en/articles/6505888-share-your-schedule-with-calendar-feeds), [connections and exports](https://support.punchpass.com/en/articles/5742108-how-to-connect-punchpass-to-other-apps-and-tools)
- Acuity: [API limits](https://developers.acuityscheduling.com/docs/api-errors), [webhooks](https://developers.acuityscheduling.com/page/webhooks-webhooks-webhooks), [calendar sync](https://help.acuityscheduling.com/hc/articles/16676868807181)
- Google: [sensitive scope review](https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification)
- Add-ons: [NetGym pricing](https://netgymapp.com/pricing/), [NetGym integrations](https://netgym.com/integrations/), [Prospr and Mariana Tek](https://help.prospr.work/en/articles/475-about-the-mariana-tek-integration), [Gleantap](https://integrations.mindbodyonline.com/partners/gleantap), [Perkville](https://integrations.mindbodyonline.com/partners/perkville), [Referrizer](https://integrations.mindbodyonline.com/partners/referrizer)

**Search extracts: secondary, leads only**
- Supergood API reviews: [Momence](https://supergood.ai/api-report-card/momence), [Arketa](https://supergood.ai/api-report-card/arketa), [bsport](https://supergood.ai/api-report-card/bsport), [Mariana Tek](https://supergood.ai/api-report-card/mariana-tek), [WellnessLiving](https://supergood.ai/api-report-card/wellnessliving), [Vagaro](https://supergood.ai/api-report-card/vagaro), [Punchpass](https://supergood.ai/api-report-card/punchpass), [Glofox](https://supergood.ai/api-report-card/glofox)
- Mindbody [48-hour cache and access summary](https://pandaflow.io/guides/mindbody-api-access) or a sibling guide in the same results ([studiosoftwareadvice](https://studiosoftwareadvice.com/mindbody-api-guide-what-developers-need-to-know-2026/)); the extract did not say which
- [Momence API caveats](https://www.usecarly.com/blog/momence-api/), [Acuity pricing](https://cal.com/blog/acuity-scheduling-pricing), [Google scope summary](https://developer.nylas.com/docs/provider-guides/google/google-verification-security-assessment-guide/), [Loyalsnap estimate](https://healthdesk.ai/best-fitness-studio-crm), [FitGrid listing](https://www.capterra.com/p/199233/FitGrid/), [Prospr listing](https://www.capterra.com/p/194102/Prospr-At-Work/)
