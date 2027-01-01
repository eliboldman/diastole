# Legal, safety and privacy constraints for a US-first Pilates instructor platform (as of 1 Jan 2027)

**Background research, not legal advice.**

**Evidence quality (read first).** Page fetching was blocked (copyright.gov and ftc.gov did not resolve; no further sites were tried). **Everything below is search-extract evidence: no source was read in full.** Tags:
- **[P]** = extract from a primary source (statute, court, agency, or the company whose own rule it is)
- **[S]** = law firm, trade press or other secondary source
- **[V]** = vendor or low-authority source; treat as a lead only
- **[I]** = inference made here, not a sourced statement

Re-read every [P] source before putting its wording in terms, notices or marketing.

## What this means for the product

| When | Item | Why | Section |
|---|---|---|---|
| **Before launch** | Use "Pilates" descriptively; clear the product's own name; do not use STOTT, BASI, Club Pilates, etc. as if affiliated | The word is generic in the US; other people's brands are not | 1 |
| **Before launch** | Terms: users keep their plans, grant a limited licence to host/process, and confirm they may upload imports. Imports private by default; no cross-user reuse | Manuals, photos and videos are protected even though the exercise order generally is not | 1 |
| **Before launch** (if any user uploads) | Register a DMCA agent, publish contact, adopt repeat-infringer policy | Conditions for the US hosting safe harbour | 1 |
| **Before launch** | Write or license our own exercise descriptions, drawings, video and cues | Cheapest way to avoid copying claims | 1 |
| **Before launch** | AI output is an editable draft; the instructor reviews it before it is used. No "safe for", "treats", "prevents" or "rehab" claims; no clinician persona | FDA intended use, FTC deception, CA AB 489, scope of practice | 3 |
| **Before launch** | Keep named-client health details out of AI prompts; list AI vendors; get permission before sending personal data to them | Apple 5.1.2(i), state health-data laws | 2, 5 |
| **Before launch** | Music: export a list only; no playback, mixing or hosting; do not say a playlist is "licensed for class" | PRO rights, streaming terms and recording rights are separate | 4 |
| **Before launch** | Insurance covering tech E&O, cyber and bodily injury **without** a generative-AI exclusion, confirmed in writing | AI exclusions are now common in general liability policies | 3 |
| **Before charging our own subscribers** | Terms beside the pay button, separate consent, stored proof, retainable receipt, one-path online cancel, renewal and price-change notices | ROSCA, CA, NY and NYC rules are live although the FTC rule is not | 5 |
| **Before charging our own subscribers** | Tax engine, nexus review; treat California as taxable from today | SB 122 effective 1 Jan 2027 | 5 |
| **Before client notes** | Ship structured "programming considerations", not diagnoses; health field off by default | Lowers exposure under every privacy law reviewed | 2 |
| **Before client notes** | Client consent flow; separate pregnancy/postpartum opt-in | WA, VA, CT, MD | 2 |
| **Before client notes** | Consumer Health Data Privacy Policy with its own homepage link; data processing terms; export and real deletion including backups; access logs; breach plan | WA statute/AG FAQ; FTC breach rule as conservative baseline | 2 |
| **Before client notes** | No ad or session-replay SDKs on any client screen; no sale; no model training on client data | The first WA suit was about SDKs | 2 |
| **Before payments** | Instructor is the merchant (connected account); decide who bears disputes and negative balances | Limits money handling and loss exposure | 5 |
| **Before payments** | In-person classes outside Apple in-app purchase; online group classes need separate analysis | Apple 3.1.3(d)/(e) | 5 |
| **Before payments** | Configurable contract, refund, expiry and cancellation rules by state; studio's clients get compliant auto-renewal too | Health-studio statutes and auto-renewal laws bind the studio, and our checkout implements them | 5 |
| **Before recordings/on-demand** | Block or strongly gate commercial music in uploaded class video; music-rights confirmation | A venue licence does not clear a recording | 4 |
| **Ask a lawyer** | (1) Our role under WA/CT/MD/VA: processor, controller or both. (2) Whether client notes make us a "personal health record" vendor. (3) California CMIA. (4) Terms, AI disclaimer and indemnity. (5) Trademark clearance. (6) Auto-renewal coverage of sole-trader subscribers. (7) Studio/instructor plan ownership terms. (8) Marketplace facilitator and health-studio status before bookings. (9) Spotify Business-tier terms in force 7 Jan 2027 | Genuinely unsettled or fact-specific | all |

**Overall sequencing [I]:** the class planner with no client identities is a low-regulation product. Client notes are the largest single jump in legal exposure, payments the second. Launch the planner first and do not let free-text boxes become client health records by accident.

---

## 1. Intellectual property

### "Pilates" is free to use as a word (US)
- *Pilates, Inc. v. Current Concepts* (S.D.N.Y., 19 Oct 2000): the court found the term generic for an exercise method and ordered cancellation of the marks. A motion to extend time to appeal was denied [S/party source: [Balanced Body, the prevailing defendant](https://www.pilates.com/the-pilates-lawsuit/); [Stites](https://www.stites.com/resources/trademarkology/pilates-a-deep-stretch-of-trademark-law/)]. The registration shows "Cancelled by Court Order (Section 37)", 3 Jan 2001 [S: [Justia trademark record](https://trademark.justia.com/743/76/pilates-74376640.html)].
- **Limits [I]:** this covers the word in the US, not composite brands or logos, and not other countries. Because "Pilates" is generic, a name such as "Pilates Planner" is likely weak as a trademark. Clear a distinctive name.

### Exercise sequences: generally not protectable
- *Bikram's Yoga College v. Evolation Yoga*, 803 F.3d 1032 (9th Cir., 8 Oct 2015): a sequence of 26 poses and two breathing exercises is an unprotectable idea/process under 17 U.S.C. 102(b), including when framed as a compilation. The **book** describing it remains protected [P: [opinion](https://cdn.ca9.uscourts.gov/datastore/opinions/2015/10/08/13-55763.pdf)].
- *Tracy Anderson Mind and Body v. Roup*, No. 24-6936 (9th Cir., 17 Feb 2026): summary judgment for the defendant affirmed; routines on DVDs treated as functional rather than expressive. **Unpublished and non-precedential**, but the closest modern fitness case [P: [memorandum](https://cdn.ca9.uscourts.gov/datastore/memoranda/2026/02/17/24-6936.pdf); S: [Mondaq](https://www.mondaq.com/unitedstates/copyright/1771662/three-point-shot-march-2026)]. The contract claim was **not** before the appeal court [S: [The Fashion Law](https://www.thefashionlaw.com/9th-circuit-says-no-copyright-in-tracy-anderson-megan-roup-workout-battle/)]. No later review found.
- Copyright Office: will refuse a claim in a compilation of exercises or the selection/arrangement of yoga poses; photos or drawings of exercises can be claimed, but not the exercises themselves [P: [77 Fed. Reg. 37605, 22 Jun 2012](https://www.govinfo.gov/content/pkg/FR-2012-06-22/html/2012-15235.htm)]. Exercise routines and yoga positions are listed as non-registrable physical activity [P: [Circular 52](https://www.copyright.gov/circs/circ52.pdf), [Compendium ch. 800](https://www.copyright.gov/comp3/chap800/ch800-performing-arts.pdf)].
- **Counter-current:** *Hanagami v. Epic Games*, 85 F.4th 931 (9th Cir. 2023) gave dance choreography meaningful protection through selection and arrangement [P: [opinion](https://www.govinfo.gov/content/pkg/USCOURTS-ca9-22-55890/pdf/USCOURTS-ca9-22-55890-0.pdf)]. A strongly artistic routine is therefore a greyer case than a Reformer class. Other circuits and foreign courts may differ.

### What is and is not protected

| Material | Likely position | Product rule |
|---|---|---|
| Exercise or move as such; order, reps, springs | Not protected (above) | Users may record and share sequences |
| Exercise names ("Hundred", "Short Spine") | Individual words and short phrases are not copyrightable [P: [Circular 33](https://www.copyright.gov/circs/circ33.pdf)]; a branded name may still be a trademark | Use traditional/common names; no branded programme names |
| Wording of descriptions, cues, manuals | Expression protected, underlying method not (Circular 33; *Bikram*) | Write our own; do not scrape or seed from school manuals |
| Photos, drawings, video | Protected as works | Commission with written assignment; no reuse without rights |
| Choice of structured facts (exercise, springs, duration) in our database | Facts/method weakly protected [I] | Do not rely on copyright as the moat |

### Imported plans
- **[I]** Three separate questions: copyright (the sequence is likely free, the document may not be), contract (training schools, franchises and studios may restrict copying or sharing by agreement even where copyright would not), and trade secret/confidentiality. A win on the first does not answer the other two.
- **Design [I]:** private personal import; extract the structured sequence (names, order, springs, timing); do not republish source prose or images; keep source and rights status on each plan; block public/marketplace sharing of imports until the user confirms rights; never use imports to seed a shared library or train a model.
- **Hosting safe harbour:** requires a designated agent registered with the Copyright Office and published on the site, plus a reasonably implemented repeat-infringer policy [P: [Section 512 resources](https://www.copyright.gov/512/), [17 U.S.C. 512](https://www.law.cornell.edu/uscode/text/17/512)]. Fee was listed as $6 and registration lapses after three years [P, older page: [FAQ](https://www.copyright.gov/rulemaking/onlinesp/NPR/faq.html); confirm the fee]. Safe harbour does not cover content we author or select [I].

### Who owns plans written for a studio?
- Employee, within regular duties: employer normally owns. Contractor: work for hire needs one of nine listed categories **and** an express written agreement signed by the parties; "instructional text" and "compilation" are on the list [P: [Circular 30](https://www.copyright.gov/circs/circ30.pdf)].
- **[I]** So a contractor usually keeps copyright in protectable plan wording unless there is a signed assignment or qualifying agreement; the studio may have an implied licence to use it. For the bare sequence there may be nothing to own, making the contract and app permissions the practical answer.
- **Design [I]:** personal workspace belongs to the instructor. A studio workspace must state ownership and exit rights before content is added. Never let a studio silently claim an instructor's personal library.

### AI drafts
- Copyright Office (Jan 2025): prompts alone do not make the user the author; human arrangement or modification can be protected case by case [P: [Part 2 report](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf)]. The Supreme Court declined *Thaler v. Perlmutter* on 2 Mar 2026, which is not a merits ruling [S: [Holland & Knight](https://www.hklaw.com/en/insights/publications/2026/03/the-final-word-supreme-court-refuses-to-hear-case-on-ai-authorship)].
- Do not promise "you own the copyright in everything the AI writes". Say we claim no ownership and the user may use the output.

---

## 2. Client health information

### HIPAA: usually does not apply to an ordinary instructor
- A provider is covered only if it transmits health information electronically in connection with **standard transactions** (claims, eligibility, referral authorisation, etc.); using email alone does not count [P: [HHS Privacy Rule summary](https://www.hhs.gov/hipaa/for-professionals/privacy/laws-regulations/index.html)]. HIPAA does not reach information held by someone who is neither a covered entity nor a business associate [P: [FTC Mobile Health App Tool](https://www.ftc.gov/business-guidance/resources/mobile-health-apps-interactive-tool)].
- No HHS page naming Pilates instructors or trainers was found; the application is **[I]**.
- **Exception to gate [I]:** physical therapy clinics or hospital programmes that bill insurance. Notes for them could make us a business associate. Exclude covered entities in the terms until we can sign a BAA.
- Do not advertise "HIPAA compliant" merely as reassurance; the FTC warns against false HIPAA claims [P: [HHS/FTC joint page](https://www.hhs.gov/hipaa/for-professionals/special-topics/hipaa-ftc-act/index.html) and FTC tool above].

### FTC Health Breach Notification Rule: uncertain, so plan for it
- A "personal health record" is an electronic record of identifiable health information that has the **technical capacity** to draw from multiple sources **and** is "managed, shared, and controlled by or primarily for the individual" [P: [16 CFR 318.2](https://www.law.cornell.edu/cfr/text/16/318.2); [2024 final rule, 89 Fed. Reg., 30 May 2024](https://www.federalregister.gov/documents/2024/05/30/2024-10855/health-breach-notification-rule)]. Capacity counts even if the user uses one source.
- **Unsettled [I]:** private instructor notes are arguably managed for the instructor, not the client, so may fall outside. A client login, wearable sync or client-controlled history makes coverage much more likely.
- **Posture:** run breach response as if covered. General knowledge, not verified in extracts: individual notice within 60 days, FTC notice, media notice at 500+ residents, and treatment of unauthorised *sharing* as a breach. State breach statutes also apply. The FTC Act's ban on unfair/deceptive practices applies regardless.

### State laws that matter most

| Law | Key point | Small-company escape? |
|---|---|---|
| **Washington My Health My Data Act**, RCW 19.373 | Data linkable to a consumer that identifies past, present or future physical or mental health; reaches businesses targeting WA consumers and out-of-state firms. A "small business" is a **defined, still-covered** category (e.g. under 100,000 consumers), not an exemption. Any violation is a per se Consumer Protection Act violation with **private suits** | **No** |
| **Virginia SB 754** (1 Jul 2025) | Consent before obtaining, disclosing or selling reproductive or sexual health information; no "needed for the service" exception reported; private claims reported at $500+ per violation | **No** |
| **Connecticut** (PA 25-113, 1 Jul 2026) | Volume threshold (now 35,000) no longer shields controllers of sensitive data | **Reported no** |
| **Maryland Online Data Privacy Act** | Sensitive data only where "strictly necessary" for a requested service; sale banned | Reported 35,000 general threshold; one source says some health-data limits reach any person. **Check** |
| **Nevada SB 370** (31 Mar 2024) | Consent and authorisation rules similar to WA; attorney general enforcement only | Not verified |
| **California CMIA**, Civ. Code 56.06(b) | Software designed to maintain medical information for an individual to manage, or for diagnosis/treatment, can be treated as a health-care provider | No size test seen; **application to trainer notes unsettled** |
| **New York Health Information Privacy Act** | **Vetoed 19 Dec 2026** (second year running). Not law; expect another attempt | n/a |

- Sources: WA [P: [RCW 19.373.010](https://lawfilesext.leg.wa.gov/Law/RCW/RCW%20%2019%20%20TITLE/RCW%20%2019%20.373%20%20CHAPTER/RCW%20%2019%20.373%20.010.htm), [AG page/FAQ](https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy), S: [Stoel Rives](https://www.stoel.com/insights/publications/faq-washington-states-my-health-my-data-act), [Cooley on FAQ update](https://cdp.cooley.com/washington-attorney-general-publishes-updated-faq-for-my-health-my-data-act/)]; VA [S: [Orrick](https://www.orrick.com/en/Insights/2025/05/Virginia-Enacts-Amendment-to-Protect-Reproductive-and-Sexual-Health-Privacy), [Wyrick](https://practicalprivacy.wyrick.com/blog/5-reasons-virginias-new-reproductive-and-sexual-health-privacy-law-is-a-bfd-for-business-spoiler-theres-a-private-right-of-action)]; CT [S: [WilmerHale](https://www.wilmerhale.com/en/insights/blogs/wilmerhale-privacy-and-cybersecurity-law/20260731-connecticut-amends-its-data-privacy-act-to-increase-data-protections), [Foley](https://www.foley.com/insights/publications/2026/07/connecticut-dramatically-expands-its-data-privacy-act-what-businesses-need-to-know-now/)]; MD [S: [Davis+Gilbert](https://www.dglaw.com/the-maryland-online-data-privacy-act-familiar-requirements-but-stricter-sensitive-data-mandates/), [playbook on thresholds, V](https://privacyplaybooks.com/playbooks/maryland-modpa-playbook)]; NV [S: [NatLawReview](https://natlawreview.com/article/connecticut-and-nevada-legislatures-pass-health-data-laws)]; CA [S/P: [statute, 2020 text](https://law.justia.com/codes/california/2020/code-civ/division-1/part-2-6/chapter-1/section-56-06/), [Nixon Peabody on the 2026 *J.M. v. Illuminate* ruling](https://www.nixonpeabody.com/insights/alerts/2026/05/15/cmia-data-breach-standard-clarified-by-california-supreme-court)]; NY [S: [NY Focus tracker](https://nysfocus.com/interactives/2026-veto-watch/bills/S9269/), [PPC Land](https://ppc.land/hochul-blocks-new-york-health-privacy-bill-again-after-155-groups-backed-it/)].
- WA specifics: separate, distinct homepage link to a Consumer Health Data Privacy Policy containing nothing extra; deletion must reach archives and backups (AG FAQ, above). Consent to collect is needed unless necessary for the requested service (general knowledge of RCW 19.373.030; exact text not retrieved).
- *Maxwell v. Amazon* (W.D. Wash., filed 10 Feb 2025), the first private WA suit, concerned advertising SDKs in third-party apps [S: [NatLawReview](https://natlawreview.com/article/first-class-action-filed-under-washingtons-my-health-my-data-act-draws-parallels)]. Its current status conflicted between sources.
- **Who is responsible [I]:** the instructor likely sets purposes for client notes, with us as processor; we become a controller/regulated entity for anything we do for ourselves (analytics, model improvement, marketing). The notes concern people who never signed up with us, so consent must reach the client, not just the instructor.

### UK/EU, if expanding
- Health data needs an Article 6 basis plus an Article 9 condition. The ICO's own example is a **pregnancy yoga class**: contract as the lawful basis, **explicit consent** as the health-data condition [P: [ICO, when is consent appropriate](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/consent/when-is-consent-appropriate/)]. Explicit consent must be a clear statement, specific and separate.
- Also needed [I, standard GDPR practice]: Article 28 processor contract, transfer mechanism, likely impact assessment, possible local representative.
- **UK consumer subscription rules start today, 1 Jan 2027**, for new contracts [S: [Lexology](https://www.lexology.com/library/detail.aspx?g=636bd072-f26e-402e-a289-5898937e6c6c)]. EU online withdrawal function applies from 19 Jun 2026 [S: [Greenberg Traurig](https://www.gtlaw.com/en/insights/2026/5/eu-consumer-law-new-withdrawal-button-requirements-for-online-contracts)]. Geo-limit to the US at launch rather than drift in.

### Data-minimised design (recommendation) [I]
1. **Plan-level, not person-level, by default.** "This class: avoid loaded flexion; no prone work; one wrist-friendly option." No names required.
2. If named clients are added, offer chips for **what to change** ("avoid kneeling", "limit overhead") rather than why. No diagnosis, medication, mental-health or insurance fields.
3. Pregnancy: even "trimester" is reproductive health data. Separate opt-in, client-confirmed, auto-expiring, with the alternative of neutral movement limits only. A chip can still reveal health by inference, so minimisation reduces but does not remove coverage.
4. Free text: inline warning, short limit, excluded from search/analytics/logs/AI; optional detection of health terms. No document uploads of medical records.
5. Client consent link/QR: what, why, who sees it, retention, withdraw. Record version and time.
6. Retention default (e.g. review after 12 months inactive), one-tap delete propagated to vendors, caches and backups; export.
7. Separate encrypted store, row-level access by instructor, audited staff access; studio access off unless the client and instructor agree.
8. AI receives de-identified constraints only ("no prone, wrist-friendly"). Vendor contract: no training, short retention.
9. No health details in push notifications, emails, calendar titles, shared plan links or class-screen mode.

---

## 3. AI advice, product liability, scope and insurance

### FDA: stay in general wellness
- Revised **General Wellness: Policy for Low Risk Devices**, final guidance, 6 Jan 2026: covers low-risk products for general wellness use [P: [FDA guidance](https://www.fda.gov/media/90652/download); S: [Covington](https://www.cov.com/en/news-and-insights/insights/2026/01/fda-issues-revised-guidance-on-general-wellness-products)]. Promoting activity as part of a healthy lifestyle is inside; reducing arthritis pain is given as outside.
- Software helping patients do **physical therapy exercises at home**, and motivational guidance for pregnant people, appear as examples where FDA uses *enforcement discretion*. That means it may be a device that FDA currently chooses not to police, which is a different status from "not a device" [P: [FDA examples](https://www.fda.gov/medical-devices/device-software-functions-including-mobile-medical-applications/examples-software-functions-which-fda-will-exercise-enforcement-discretion), [software functions policy](https://www.fda.gov/media/80958/download)].

| Say | Avoid |
|---|---|
| "Draft a 50-minute intermediate Reformer class" | "Generate a rehab programme for a herniated disc" |
| "Flags exercises you marked as unsuitable" | "Checks your class is safe for clients" |
| "Options that avoid kneeling" | "Safe for knee injury" |
| "Prenatal-trained teachers can filter their own library" | "AI prenatal programming, safe in every trimester" |

### Scope of practice
- NPCP Code of Ethics (2023): stay within the NPCP Scope of Practice; refer to healthcare professionals as appropriate; stop on signs of a life-threatening event [P: [code](https://nationalpilatescertificationprogram.org/common/Uploaded%20files/NPCP/About/Code%20of%20Ethics%204-4-2023.pdf); [scope page](https://nationalpilatescertificationprogram.org/NPCP/NPCP/About/Ethics_and_Scope_of_Practice.aspx)]. The scope document itself was not retrieved; it is a professional standard, not a statute. State physical-therapy practice acts set the legal line and vary.
- California **AB 489** (1 Jan 2026) bars AI products from using terms or functions implying a licensed health professional is giving the advice [P: [bill](https://calmatters.digitaldemocracy.org/bills/ca_202520260ab489)]. Avoid "AI physio", "clinical", white-coat imagery.
- Pregnancy example of needed content rules: ACOG Committee Opinion 804 says avoid long periods flat on the back and lists warning signs; its FAQ advises against hot Pilates [P: [ACOG opinion](https://www.acog.org/clinical/clinical-guidance/committee-opinion/articles/2020/04/physical-activity-and-exercise-during-pregnancy-and-the-postpartum-period), [FAQ](https://www.acog.org/womens-health/faqs/exercise-during-pregnancy)].

### Liability for AI output: unsettled
- *Garcia v. Character Technologies* (M.D. Fla., May 2025) let product-liability and negligence theories go past the pleadings; it settled and was dismissed, so there is no merits ruling or binding precedent [S: [UChicago Law Review](https://lawreview.uchicago.edu/online-archive/should-ai-tell-you-how-use-drugs-lessons-pharmacist-duty-and-harm-reduction), [tracker, V](https://www.recordinglaw.com/us-laws/mass-tort/ai-chatbot-lawsuit/)]. Those facts are far from class planning. Do not assume Section 230 covers text our own AI writes [I].
- Twelve states reportedly passed chatbot laws in 2026, mostly requiring AI disclosure [S: [Manatt](https://www.manatt.com/insights/newsletters/health-highlights/manatt-health-health-ai-policy-tracker)]. Label AI output clearly everywhere; structured drafts are lower risk than an open-ended chat.
- FTC enforcement against unsubstantiated AI claims continues, including B2B claims [S: [Holland & Knight](https://www.hklaw.com/en/insights/publications/2026/08/operation-ai-comply-2-years-later-continued-enforcement), [DLA Piper](https://www.dlapiper.com/en/insights/publications/2026/05/ftc-ai-washing-action-underscores-enforcement-in-business-to-business-context)]. "Saves 5 hours a week" and "expert-level" need evidence.

### Disclaimers help but do not do the work [I]
- Terms bind the instructor, not the injured client, who never agreed to them. Design controls matter more: curated exercise library rather than invented moves; rule checks for equipment, level and contraindication tags; visible spring/setup uncertainty (spring scales vary by machine brand); required review; version log of AI draft versus final; incident report and kill switch; qualified reviewer for content.
- Suggested in-product line: *"AI draft. Check every exercise, spring setting and modification against your training, your equipment and the people in the room. Not medical advice."*
- Do not present a blank warning list as clearance: say "no flags found in the notes supplied", never "no risks".

### Waivers and insurance
- Waiver enforceability is state-specific. New York GOL 5-326 voids negligence waivers by fee-charging gyms and recreation places; whether an instruction-only studio falls outside is contested [S: [Athletic Business](https://athleticbusiness.com/contract-law/recreational-facilities-purpose-can-undermine-the-validity-of-some-waivers.html), P: [*Guins v. Streb*](https://caselaw.findlaw.com/court/ny-supreme-court/2086124.html)]. **Do not ship a "works in all states" waiver template.**
- ISO generative-AI exclusions (CG 40 47 covers bodily injury) are optional forms now on thousands of US general liability policies; professional-lines exclusions also exist [S: [Insurance Business](https://www.insurancebusinessmag.com/us/news/professional-liability/isos-generative-ai-exclusion-is-already-on-thousands-of-cgl-policies-589971.aspx), [Insurance Journal, 7 Dec 2026](https://www.insurancejournal.com/magazines/mag-features/2026/12/07/894423.htm)]. Tech E&O often excludes bodily injury (general knowledge), so ask specifically about the gap: *client hurt following an AI-drafted plan*.
- Instructors may have the same exclusion on their own policy. Suggest they ask their insurer; do not tell them they are covered.

---

## 4. Music (extends `../Pilates instructor app landscape/music_and_playlists.md`)

### Who needs what (US)

| Use | Composition (PROs) | Recording | Practical owner |
|---|---|---|---|
| Live in-studio class | Public performance licence for each repertory used | No general US public performance right: 17 U.S.C. 114(a), 106(6) cover only digital audio transmission [P: [s.114](https://www.law.cornell.edu/uscode/text/17/114)] | Studio |
| Instructor renting space or teaching at pop-ups | Same; someone must hold it | Same | Settle in the rental agreement |
| Live-streamed class | Performance licence covering digital use | Digital/recording rights become relevant; **unsettled detail** | Whoever runs the stream |
| Recorded/on-demand | Performance **plus** synchronisation/reproduction | Master-use permission | Whoever produces/publishes |
| Any use through a consumer streaming account | Contract limits apply separately | Same | Account holder |

- **BMI is now confirmed from its own page:** the club is responsible and this "cannot be passed on to anyone else even if the instructors are hired as independent contractors". Independent instructors unaffiliated with a studio can be licensed for their own online classes, and BMI says its online fitness licence includes live streaming and on-demand [P: [BMI fitness](https://www.bmi.com/licensing/entry/fitness_clubs)]. This resolves the earlier note's uncertainty. Digital tiers from about $350 to $1,540 appeared in extracts without the tier rules; do not quote.
- **Caution:** BMI's licence covers BMI's *performance* right only. It does not clear sync or master rights in a recording. ASCAP similarly says its licence is public performance only and video may need more [P: [ASCAP FAQ PDF](https://enterprise.ascap.com/mylicense/100/ASCAP%20100Percent-FAQs.pdf)].
- **ASCAP:** fitness fee depends on factors including group class participants, square footage and virtual classes; background music services often do not cover group classes [P: [ASCAP fitness](https://www.ascap.com/music-users/types/fitness-landing-page), [YMCA page](https://www.ascap.com/music-users/types/yusa-landing-page)].
- **SESAC:** one vendor lists an "exercise, dance and yoga instructor" licence at $156/yr and a health-club rate of $434; not confirmed on sesac.com [V: [Melodial](https://melodial.com/en-us/music-license-cost/), [Melodiza](https://melodiza.com/en-us/sesac-license)]. Worth a direct call: it may be the one instructor-level in-person licence.
- **GMR:** no published fitness rate found; quotes each business [V, same vendors]. Treat four PROs as the baseline. A fifth body, AllTrack, is mentioned by vendors; relevance not established.
- **Regulatory watch:** the Copyright Office's Feb 2025 inquiry into PRO proliferation [P: [90 Fed. Reg. 9253](https://www.govinfo.gov/content/pkg/FR-2025-02-10/pdf/2025-02418.pdf)] is reported to have ended without action [S: [IPWatchdog, 24 Dec 2026](https://ipwatchdog.com/2026/12/24/what-the-copyright-offices-2026-agenda-means-for-rights-owners-in-the-new-year/)].
- **Small-venue exemption (17 U.S.C. 110(5)):** it concerns radio/TV-type transmissions, not an instructor's chosen playlist (general knowledge; not retrieved). Do not suggest it solves class use.
- **Enforcement is real for video:** publishers sued Peloton in 2019, later settled; Sony sued Gymshark in 2021 over 297 recordings in social videos, later dismissed [S: [CBS](https://www.cbsnews.com/news/peloton-lawsuit-fitness-company-sued-for-stealing-music/), [MBW](https://www.musicbusinessworldwide.com/sony-music-sues-1bn-valued-fitness-brand-gymshark-for-infringing-297-recordings-in-ads/)]. Reposting class clips with commercial music is the likeliest way a small instructor meets this risk [I].

### What the product can say

| Can say | Cannot say |
|---|---|
| "Song ideas matched to your class plan" | "Licensed for your classes" |
| "Ask your studio which of ASCAP, BMI, SESAC and GMR it holds" | "Your studio's licence covers Spotify" |
| "Spotify and Apple Music consumer plans are for personal, non-commercial use" | "OK because you pay for Premium" |
| "Recording or posting needs separate permission" | "Under 30 seconds is fine" / "royalty-free" without checking |

- Add an optional licence checklist per venue (who holds it, renewal date, class use covered, streaming covered). Record the user's answers; do not certify them.
- **Not inducement-proof [I]:** marketing that shows a consumer streaming account playing in a paid class undermines the notice. Keep screenshots and copy consistent.
- **Spotify:** updated developer terms bind existing developers from **7 Jan 2027** [P: [Spotify blog](https://developer.spotify.com/blog/2026-12-08-updates-to-spotify-for-developers)]. Full text still not readable; summaries mention AI restrictions. Read before building; the product must work with a plain-text song list.

---

## 5. Subscriptions, app stores, tax and payments

### Auto-renewal: the FTC rule is gone, the duties are not
- **Federal rule:** the 2024 "click-to-cancel" amendments were vacated by the Eighth Circuit on 8 Jul 2025. The FTC restored the older text and opened an advance notice on 13 Mar 2026 (91 Fed. Reg. 12318, as reported); comments closed 13 Apr. No proposed rule found as of Dec 2026 [S: [Crowell](https://www.crowell.com/en/insights/client-alerts/clicking-all-the-right-boxes-ftc-moves-to-revive-click-to-cancel-rule-following-eighth-circuit-vacatur), [status tracker, V](https://cancelsubscriptionsapp.com/guides/ftc-click-to-cancel-rule-status)].
- **ROSCA still applies:** disclose material terms before taking billing details, get express informed consent, provide simple cancellation. The FTC's Sept 2025 Amazon order ($1bn penalty, $1.5bn refunds as reported) shows the expectation: cancel through the same medium, not difficult or time-consuming [P: [order](https://www.ftc.gov/system/files/ftc_gov/pdf/Amazon-ROSCA-Order-Filed_0.pdf)].
- **California ARL (AB 2863; contracts from 1 Jul 2025):** express consent to renewal terms, proof kept 3 years or 1 year after termination (whichever is longer), online cancellation for online sign-up, save offers only alongside a direct cancel option, annual reminder, price-change notice reported as 7 to 30 days [S: [Cooley](https://www.cooley.com/news/insight/2025/2025-06-04-california-automatic-renewal-law-amendments-take-effect-on-july-1-2025), [Sheppard](https://www.sheppard.com/insights/blogs/californias-auto-renewal-law-takes-effect-on-july-1); P: [s.17602](https://law.justia.com/codes/california/code-bpc/division-7/part-3/chapter-1/article-9/section-17602/)].
- **New York State** amendments from 5 Nov 2025 [S: [Kelley Drye](https://www.kelleydrye.com/viewpoints/blogs/ad-law-access/ny-quietly-amends-automatic-renewal-law)]; **New York City** rule from 1 Oct 2026, same-method cancellation, penalties from $525 [P: [nyc.gov](https://www.nyc.gov/main/click-to-cancel), S: [Skadden](https://www.skadden.com/insights/publications/2026/09/new-york-citys-click-to-cancel-rule)]. Massachusetts from 2 Sep 2025 [S: [Inside Consumer Protection](https://www.insideconsumerprotection.com/2025/08/20/states-press-forward-with-automatic-renewal-laws-amidst-vacating-of-the-ftcs-negative-option-rule/)].
- **B2B question:** California's "consumer" means purchase for personal, family or household purposes [P: [s.17601](https://law.justia.com/codes/california/code-bpc/division-7/part-3/chapter-1/article-9/section-17601/)], so a working instructor's business subscription may be outside. Trainees and mixed use blur this, and other laws define it differently. **Build to consumer standard anyway [I].**

**One build that fits the strictest pattern [I]:** price, renewal date, frequency and cancel method next to the button; unticked separate consent; receipt by email; trial reminder before conversion; account > cancel in two steps with any offer on the same screen as "cancel now"; reminders before annual renewal (15 to 45 days) and at least yearly; price notice within 7 to 30 days; consent logs.

### App stores (moving fast)
- **Apple, US storefront:** buttons and external purchase links allowed without an entitlement [P: [guidelines](https://developer.apple.com/app-store/review/guidelines/)]. The Ninth Circuit (11 Dec 2025 as reported in Apple's filing) allowed *some* commission on link-outs, rate on remand [P: [Apple 10-Q](https://www.sec.gov/Archives/edgar/data/0000320193/000032019326000020/aapl-20260627.htm)]. The Supreme Court granted review on contempt on 30 Jun 2026; argument reported for **11 Jan 2027** [S: [Sigma Law](https://sigmalawgroup.com/blog/2026-09-15-apple-epic-supreme-court-contempt-brief/), [Indie Tooling, V](https://indietooling.com/posts/apple-link-out-supreme-court)]. Link-outs are reported fee-free for now; Apple reportedly proposed 5% to 15%. **Do not build pricing on 0% lasting.**
- **Apple by payment type:** software features used in-app: in-app purchase rules (3.1.1), with multiplatform access allowed if also offered in-app (3.1.3(b)). One-to-one live sessions, fitness training being a named example, may use other payment; **one-to-few and one-to-many live online classes must use in-app purchase** (3.1.3(d)). Services consumed outside the app, such as in-studio classes, must use other payment (3.1.3(e)) [P guidelines, partly via [Apple news](https://developer.apple.com/news/?id=xqk627qu) and [UK CMA appendix](https://assets.publishing.service.gov.uk/media/61b86a0ce90e070441bcf983/Appendix_H_-_In-app_purchase_rules_in_Apples_and_Googles_app_stores.pdf)]. How the US link exception interacts with (d) needs checking.
- **Apple on data:** clear disclosure and explicit permission before sharing personal data with **third-party AI** (5.1.2(i), Nov 2025) [P: [Apple news](https://developer.apple.com/news/?id=ey6d8onl)]; health/fitness data not for advertising (5.1.3); medical-type apps get extra scrutiny and should tell users to check with a doctor (1.4.1).
- **Google Play, US:** external links and alternative billing available through programmes. Current pages list 10% on the first $1M and a separate 5% only when Google's billing is used; fee reporting for external links begins **1 Feb 2027**; fee tables conflict between pages [P: [external links](https://support.google.com/googleplay/android-developer/answer/16470497?hl=en), [US policy update](https://support.google.com/googleplay/android-developer/answer/15582165?hl=en), [billing choice](https://support.google.com/googleplay/android-developer/answer/17161464)].
- **Implication [I]:** web-first billing with a companion app avoids most of this at launch.

### Sales tax on our subscription
- **California, from today (1 Jan 2027):** SB 122 taxes prewritten software delivered electronically or accessed remotely, including SaaS; periods before 2027 untaxed; sourced generally to the customer's known address [P: [CDTFA Dec 2026 bulletin](https://cdtfa.ca.gov/formspubs/dec26tib.pdf), [draft regulations](https://cdtfa.ca.gov/taxes-and-fees/DigitalProducts-Combined.pdf); S: [PwC](https://www.pwc.com/us/en/services/tax/library/california-imposes-sales-and-use-tax-on-digital-products-and-saas.html)]. Most older "California doesn't tax SaaS" guides are now wrong. Final regulations not confirmed.
- **Texas, from 11 Jan 2027:** adopted rule amendments say SaaS, cloud and AI platforms are not taxable data processing [P: [Comptroller, 23 Dec 2026](https://comptroller.texas.gov/about/media-center/news/20261223-comptroller-huffines-announces-adoption-of-tax-rule-amendments-clarifying-manufacturing-exemptions-technology-services-and-streaming-services-1797977542406)]. A lawsuit is reported by one source.
- New York, Pennsylvania and Washington reported as taxable. Remote-seller thresholds are often $100,000; CA, NY and TX $500,000 [S/V: [TaxCloud](https://taxcloud.com/blog/saas-sales-tax-by-state/), [Numeral](https://www.numeral.com/blog/sales-tax-on-saas)]. **Physical presence (home state, staff) creates a duty from the first sale [I, general rule].**
- Using a merchant-of-record reseller for our subscription can shift most of this; compare its fee.

### If bookings or client payments are added
- **Processor set-up:** under Stripe Connect *direct charges* the instructor's account takes refunds and disputes; under *destination charges* our platform balance does [P: [Stripe Connect disputes](https://docs.stripe.com/connect/disputes.md), [risk management](https://docs.stripe.com/connect/risk-management)]. Direct charges with Stripe carrying negative-balance liability look safest to start [I]. Never hold client funds ourselves: money-transmitter risk.
- **Tax on classes varies:** New York State exempts health-club dues but New York City taxes some facility charges, including Pilates classes at qualifying facilities, and not yoga [P: [NY bulletin](https://tax.ny.gov/pubs_and_bulls/tg_bulletins/st/health_and_fitness_clubs.htm)]. Whether we are a **marketplace facilitator** was not resolved; depends on state, taxable service and whether we list sellers and process payment. Calendar-and-invoice software for one studio's own clients is a weaker case than a discovery marketplace [I].
- **1099-K:** third-party settlement organisations report above $20,000 **and** 200 transactions; card transactions have no minimum; states may be lower [P: [IRS](https://www.irs.gov/businesses/understanding-your-form-1099-k)]. Confirm that the processor files.
- **Health-studio contract laws:** California Civ. Code 1812.80 and following regulates contract form, length, price and cancellation [P, old text: [Justia](https://law.justia.com/codes/california/2010/civ/1812.80-1812.98.html)]. New York GBL Art. 30 defines services to include instruction in physical exercise, with bond, contract and cancellation rules [P: [NY Senate s.621](https://www.nysenate.gov/legislation/laws/GBS/621)]. Coverage of small Pilates studios and exact exemptions **not confirmed**. These can hit memberships, prepaid packs and long terms, so templates must be state-aware.
- The studio's own memberships are true consumer subscriptions, so the auto-renewal laws above apply squarely there.
- Prepaid packs: expiry may raise gift-card/consumer issues (not researched). Independent-contractor classification arises if we add payroll or scheduling control (not researched).

---

## Unsettled or unresolved
1. Whether instructor-held notes are a "personal health record" under the FTC rule or trigger CMIA. No authority found on either.
2. Processor versus controller allocation under WA/CT/MD/VA; no court decision interpreting WA's key terms was found.
3. Liability for AI-generated exercise plans: no case found on point.
4. Protection of artistic movement sequences after *Hanagami* and *Anderson*.
5. Apple link-out commission (Supreme Court and remand pending); Google fee details.
6. California SB 122 final rules; bundled service/software treatment.
7. SESAC and GMR instructor pricing; BMI digital tier meaning; livestream recording rights.
8. Marketplace facilitator and health-studio coverage.
9. Not researched: accessibility (ADA), minors as clients, SMS/email marketing consent, biometric laws if adding camera form-checking (**a major extra risk; do not add casually**), employment classification, Canadian/Australian law.

## Dates to watch
- 1 Jan 2027: California SaaS tax; UK subscription regime
- 7 Jan 2027: Spotify developer terms
- 11 Jan 2027: Texas rule; reported Apple v. Epic argument
- 1 Feb 2027: Google external-link fee reporting
- 2027 sessions: New York health privacy bill; FTC negative-option rulemaking
