# Pilates domain model and rule-engine research (1 January 2027)

## 0. How to read this

**Access limits.** Direct page fetches failed for every site tried (Merrithew, Balanced Body, Pilatesology, PubMed Central, StudioGrowth, wger.de, NPCP). I stopped trying. Everything from the web is a **search-result extract**, not a full page read. GitHub was reachable, so the dataset findings in section 5 come from **direct inspection of the files**.

| Tag | Meaning |
|---|---|
| [D] | Direct: I opened the file and counted or read it |
| [S] | Search extract of the linked page; not read in full |
| [S2] | Search extract of a secondary or commercial source (blog, retailer, flashcards) |
| [I] | My inference or arithmetic |
| [R] | General domain knowledge, no source retrieved; needs a certified teacher's review before use |

No training manual (BASI, Merrithew, Balanced Body, Polestar, Peak) was read. They are paid documents. School-specific rows need a teacher certified in that school to confirm them.

**Five findings that should shape the design**

1. A spring colour means nothing without the machine. Even "light / medium / heavy" does not carry across brands. Store springs per machine and never auto-convert silently.
2. Fewer springs is not always easier. Lower resistance raised trunk muscle activity in controlled studies. Difficulty cannot be computed from spring load.
3. Sequencing rules are teaching convention, not science. No trial evidence for an optimal Pilates class order was found. Present them as adjustable preferences.
4. Only a few precaution flags have good backing, and most are consensus. The tool can surface "consider" notes; it cannot clear a person for exercise.
5. No open dataset gives a usable Pilates library. The largest free hit was 9 mat exercises. A starter library must be written and filmed originally.

---

## 1. Exercise taxonomy

### 1.1 What the sources support

- Apparatus families: reformer, Cadillac, Wunda chair, ladder barrel, spine corrector, plus mat. Cadillac work spans supine, prone, seated, kneeling and standing, plus hanging and inversion. [S] [PMA equipment guide](https://www.pilatesmethodalliance.org/pma-blog/beginners-guide-to-pilates-equipment-from-reformer-to-cadillac-and-beyond-ptk3h-wefkb-4zr2w-df5ff-789hg)
- NPCP's exam outline names the programme-design variables: **sequencing, load, tempo and spatial orientation**. That is a vendor-neutral basis for the fields. Outline domains: Critical Observation 20%, Teaching 30%, Technical Expertise 30%, Professionalism 20%. [S, copy on a training site] [outline](https://lp.constantcontactpages.com/cu/ICV4WW4), [handbook, Jan 2023](https://proctor2.psionline.com/media/programs/NPCP-Handbook-English%20Jan%202023.pdf)
- BASI describes its Block System as a "filing" system for hundreds of exercises, meant to cover all planes and multiple muscle groups. This is the closest thing found to a published functional taxonomy. [S] [BASI](https://www.basipilates.com/innovation/basi-block-system/)

### 1.2 How the schools differ

| School | Organising idea | Order | Confidence |
|---|---|---|---|
| Classical | Original repertoire, set order, original-spec apparatus ([Power Pilates](https://powerpilates.com/learn/what-is-the-difference-between-classical-and-contemporary-pilates/)) | Mat: 34 exercises, Hundred to Push-Up, from *Return to Life* (1945) ([list](https://onlinepilatesclasses.com/blog/the-original-34-classical-pilates-mat-exercises/)). Reformer: Footwork, Hundred, Overhead, Coordination, Rowing, then long box, long stretch series, stomach massage, short box and so on, ending near splits ([reformer order PDF](https://pilatesbridge.com/wp-content/uploads/AM-reformer-order.pdf)) | [S]/[S2]. Lists disagree on some positions and names |
| BASI | Functional blocks | Full system: warm-up, footwork, abdominal, hip, spinal articulation, stretches, full body integration I, arms, full body integration II, legs, lateral flexion/rotation, back extension. Mat: foundation, abdominal, spinal articulation, bridging, lateral flexion/rotation, back extension | Order is from student flashcards only [S2]: [deck 1](https://quizlet.com/87715460/basi-block-system-flash-cards/), [deck 2](https://quizlet.com/241027325/basi-pilates-flash-cards/). Isacowitz's own [filmed class](https://www.pilatesanytime.com/class-view/1896/video/Pilates-BASI-Pilates-Block-System-by-Rael-Isacowitz) runs in a different order |
| STOTT / Merrithew | Five principles: breathing, pelvic placement, rib cage placement, scapular movement and stabilisation, head and neck placement ([Merrithew](https://www.merrithew.com/stott-pilates/warmup/en/principles/five-basic-principles)) | Repertoire split into Essential, Intermediate and Advanced volumes ([Intermediate](https://www.merrithew.com/shop/ProductDetail/DS30201_Stott-Pilates-Intermediate-Reformer-Repertoire-3rd-Ed)) | Principles and levels [S]; class order not found |
| Balanced Body | "Movement Principles" plus its own Programming System for class design ([2019 catalogue](https://s3.amazonaws.com/s3.pilates.com/resources/education/edu_catalog_2019.pdf)) | Template not public | [S] |
| Polestar | Principles: breath, axial elongation and core control, spine articulation, organisation of head/neck/shoulders, movement integration; assessment-led ([Polestar](https://polestarpilates.com/polestar-principles-of-movement/)) | No fixed order found | [S] |
| Peak | Classified as classical by one source and contemporary by another | Not found | Low |

### 1.3 Names are unstable

- Reformer "Overhead" is sometimes called "Jack Knife on the Reformer"; "Single Leg Circles" is also "One Leg Circle" or "Leg Circles"; "Single Leg Stretch" is also "One Leg Stretch". [S2] [pilatesverdict](https://pilatesverdict.com/classical-pilates-mat-exercises/), [reformer list](https://onlinepilatesclasses.com/blog/full-pilates-reformer-order-and-tutorial/)
- **The same name can mean two exercises in one school.** In Merrithew's lists "Second Position" appears under Front Rowing Preps and also as footwork. [S] [Essential](https://www.merrithew.com/shop/ProductDetail/DS30200_Stott-Pilates-Essential-Reformer-Repertoire-4th-Ed), [Intermediate](https://www.merrithew.com/shop/ProductDetail/DS30201_Stott-Pilates-Intermediate-Reformer-Repertoire-3rd-Ed)
- No source gave a full cross-school name map. This gap is both work to do and a possible asset.
- Caution for AI matching: one search summary equated "Hug a Tree" with "Tree". These are different exercises (seated arm work versus short-box leg/back work) [R]. Fuzzy name matching needs human confirmation.

**Design consequence:** one canonical movement, many names, each name tagged with a school and a context. Level and default order belong to the school mapping, not to the movement.

### 1.4 Proposed controlled vocabularies [I, R]

| Facet | Values |
|---|---|
| Apparatus | mat, reformer, tower/wall unit, Cadillac, chair, ladder barrel, spine corrector/arc, Megaformer-type, standing/no equipment |
| Prop | ring, small ball, large ball, band, hand weights, roller, short box, long box, jumpboard, platform extender, loops/handles, pole |
| Body position | supine, prone, side-lying, seated, kneeling, quadruped, plank, standing, inverted, hanging |
| Facing / orientation | head end, foot end, side left, side right |
| Spinal movement (multi, each with role) | flexion, extension, lateral flexion, rotation, neutral/anti-movement, articulation. Role: loaded, unloaded, end-range |
| Plane | sagittal, frontal, transverse, multi |
| Laterality | bilateral, unilateral (needs both sides), alternating, asymmetric hold |
| Focus | small plain-language list (core front, core side, back, glutes, hamstrings, quads, inner thigh, calves/feet, chest/arms, upper back, full body, mobility) mapped to muscles behind the scenes |
| Impact / balance | impact yes/no; fall exposure low/medium/high; carriage-moving while standing yes/no |
| Load on | wrists, shoulders, knees (deep flexion or kneeling), neck |
| Head vs heart | above, level, below |
| Level | beginner, improver, intermediate, advanced; always with its source |

---

## 2. Sequencing principles

### 2.1 What is taught, and how well it is supported

| Principle | Support |
|---|---|
| Warm-up, main work, cool-down | Near-universal in the templates found [S2]. No Pilates-specific trial found |
| Cover flexion, extension, side bend and rotation | BASI purpose statement [S]; repeated in [general guides](https://xaakstudios.com/2026/04/19/mat-pilates-guide/) [S2] |
| Move from familiar supported positions to side-lying/quadruped, then standing; do not change several hard variables at once | [EFWA planning guide](https://efwa.co.uk/how-to-plan-mat-pilates-class/) [S2]. **It also says direct research on best mat class sequencing, cue density and progression is limited** |
| Treat spring changes and prop pick-ups as transitions | [Pilates Teachers' Manual podcast](https://www.buzzsprout.com/795520/episodes/15204224-intuitive-transitions) [S2] |
| Keep changes on the same side and in the same place | [Saul Choza class](https://www.pilatesanytime.com/class-view/5668/video/Pilates-Transition-Reformer-by-Saul-Choza) [S2] |
| Group by spring setting and footbar | Vendor and training blogs (see instructor_needs.md) [S2] |
| Transitions carry risk | A clinic says most equipment injuries happen getting on/off, changing springs or moving between exercises; no data given [S2]. Reports of falls and two fractures in Australia: [ABC News 2023](https://www.abc.net.au/news/2023-05-26/calls-for-regulation-amid-reports-of-rise-in-pilates-injuries/102360776) [S] |
| Order by training priority, not a fixed muscle order | Resistance-training review (Simão 2012) [S], [link](https://link.springer.com/article/10.2165%2F11597240-000000000-00000). Not Pilates-specific |

Minimising changes and keeping variety pull against each other. The tool should show the count of changes and let the teacher decide. [I]

### 2.2 Timing

Published templates conflict. Minutes:

| Source | Class | Arrive | Warm-up | Main | Cool-down |
|---|---|---|---|---|---|
| [Pilates Plans template](https://www.pilatesplans.com/en/reformer-class-plan-template) | 50 | 3 | 9 | 34 | 4 |
| [Pilates Plans length guide](https://www.pilatesplans.com/en/blog/pilates-class-plan-length-timing) | 50 | n/a | 10-12 | 28-30 | 8-10 |
| same | 45 | n/a | 8-10 | 25-28 | 7-10 |
| [Megacore](https://megacorepilates.com/modify-or-sequence-pilates-reformer-exercises/) | 50 | 5 | footwork 10 | 30 | 5 |
| [Xaak, mat](https://xaakstudios.com/2026/04/19/mat-pilates-guide/) | 45 | n/a | 8 | 20 + 10 standing | 7 |

All [S2], commercial. No 55-minute template was found. Suggested defaults [I]: 45 = 8/30/7, 50 = 9/33/8, 55 = 10/37/8, all editable, with arrival time and a transition allowance taken out of main. Learn each instructor's real timings from logged classes rather than relying on these.

### 2.3 Reps and tempo

- Sources range from 3-6, to 5-10, to "ten to work towards": [Galveston](https://www.galvestonpilates.com/faq), [Christy](https://www.christypilates.ca/post/why-the-number-of-repetitions-is-low-in-pilates), [Caroline Close](https://www.carolineclosepilates.com.au/post/keeping-count-in-pilates-how-many-repetitions-should-i-do). [S2]
- The Hundred is counted in breaths: 10 sets of 5 in, 5 out. [S2] [Power Pilates](https://powerpilates.com/learn/how-to-do-the-hundred-in-pilates/)
- **Design consequence:** dose needs four modes: reps, breaths, seconds, and counts per phase. Time estimate = (reps x seconds per rep x sides) + setup + transition. [I]

---

## 3. Spring systems

### 3.1 Brand table

"Load" appears only where a source stated it. Blank cells stay blank on purpose.

| Brand / model | Springs supplied | Colour = brand's label | Load figures found | Sources |
|---|---|---|---|---|
| **Balanced Body** Allegro 2 | 5: 3 red, 1 blue, 1 yellow | yellow very light, blue light, red medium, green heavy | **No official lb or kg found.** Third party: red about 8 lb at rest plus about 1 lb per inch | [pilates.com springs](https://www.pilates.com/products/pilates-reformer-signature-springs/) [S]; [EU springs page](https://balancedbody.eu/reformer-signature-springs/) [S]; [Pilates Physics](https://pilatesphysics.com/blog/how-much-does-a-red-spring-weigh) [S2] |
| Balanced Body Studio, Rialto | 5: 3 red, 1 blue, 1 green | as above | as above | [BB Poland](https://balanced-body.pl/en/springs-for-pilates-machines-technical-differences-social-media-myths-and-professional-maintenance-guidelines/) [S]; retailer [S2] |
| Balanced Body Clinical | 6: 3 red, 1 yellow, 1 blue, 1 green | as above | none | [assembly PDF](https://balancedbody.eu/wp-content/uploads/2022/01/Clinical-Reformer-Unpacking-and-assembly.pdf) [S] |
| Balanced Body Contrology | 4 identical | not found | none | BB Poland page above [S] |
| **Merrithew / STOTT** V2 Max Plus | 5: 3 x 100%, 1 x 50%, 1 x 25% (other packages exist, such as 4 x 100% + 1 x 50%) | white 25%, blue 50%, red 100%, black 125% | **Manufacturer spec, rate +/-5%:** white 2.25-3.25 lb initial, 0.311 lb/in; blue 3.0-4.0, 0.625; red 6.0-7.5, 1.25; black 7.0-11.0, 1.56 | [V2 Max Plus](https://www.merrithew.com/shop/ProductDetail/ST01067_V2-Max-Plus-Reformer), [Power-Up package](https://www.merrithew.com/shop/ProductDetail/ST05098_Spring-Package--Reformer--Powerup), [traditional package](https://www.merrithew.com/shop/ProductDetail/ST05132_Max-Plus-Reformer-Spring-Package--Traditional), [resistance chart](https://www.merrithew.com/docs/default-source/distributors---customer-service/spring-resistance-chart) [S] |
| **Gratz** | 4 identical, no colour coding, gear bar | n/a | Gratz blog: about 20 lb per spring at 12 in; about 80 lb for four | [Gratz](https://www.gratzpilates.com/blogs/pilates-resources/understanding-gratz-springs-resistance-support) [S]; gear bar [S2] |
| **Peak** (wood and metal lines) | 5: 1 red, 2 yellow, 2 blue | green extra light, blue light, yellow standard/medium, red heavy | Third party: red about 17 lb at rest | [Peak wood line](https://www.peakpilates.com/products/studio-reformer-spring), [metal line](https://www.peakpilates.com/products/metal-line-reformer-spring) [S]; Pilates Physics [S2] |
| **BASI Systems** | 5: 3 red, 1 yellow, 1 blue | Retailers only: red heavy, blue medium, yellow light | none per spring. Gear bar has 3 levels, each adding about 3-4% | [BASI Systems](https://basisystems.com/products/reformer) [S]; labels [Pilates Matters](https://pilatesmatters.com/products/basi-systems-pilates-reformer) [S2] |
| **Align-Pilates** (C8, M8, A8 Pro) | 5: 1 green, 2 red, 2 blue per one page; check the model | yellow extra light, blue light, red medium, green strong | Over 5-90 cm stretch: yellow 1-7 kg, blue 3-15, red 4-20, green 5-30. Green confirmed on maker's page; others from retailers quoting its chart | [green spring](https://align-pilates.com/products/pilates-accessories/pilates-reformer-accessories/strong-spring-47cm/), [spring info](https://align-pilates.com/resources/spring-information/) [S]; [retailer](https://athletix.ae/products/align-pilates-springs) [S2] |
| **Lagree** M3S / EVO 2 / Mini / Micro | 8 / 7 / 5 / 4 | Conflicting between studios | **No reliable figure.** Studio and review sources conflict widely, and Lagree's own post gives red two different weights | [EVO 2](https://www.lagreeshop.com/product/evo-2-megaformer-new), [Micro brochure](https://www.lagreefitness.com/brochures/micro-brochure.pdf) [S]; M3S and Mini from retailers [S2]; [Lagree post](https://thelagreemethod.com/blog/thebasics) [S] |
| Others (Elina, Fold, Stamina, Your Reformer, etc.) | not compiled | n/a | Elina says it tests at 30 cm stretch; a second-hand comment on Stamina used other stretch points | Shows makers do not share a test standard |

### 3.2 Why settings do not translate 1:1

1. **A spring is a starting pull plus a rate, not a weight.** Force rises with carriage travel, and travel depends on the client's height and the machine. [S2] Pilates Physics
2. **Colours clash.** Yellow is the lightest Balanced Body spring and the medium Peak spring. Blue is "light" at Balanced Body and the 50% spring at Merrithew.
3. **Words clash too.** Rough comparison of one red spring, calculated from the figures above [I]:

   | Red spring | Brand's word | At 12 in | At 18 in |
   |---|---|---|---|
   | Merrithew | 100% / heavy | 21-22.5 lb | 28.5-30 lb |
   | Balanced Body (third-party values) | medium | about 20 lb | about 26 lb |
   | Align (straight-line between end points) | medium | about 19 lb | about 26 lb |
   | Gratz, one spring | uncoloured | about 20 lb | not stated |

   So "medium" on one machine and "heavy" on another can be close in force. Ignores the +/-5% tolerance, gear position, friction, wear and anchor differences. Never show these numbers to users as specifications.
4. **Experts disagree on equivalents.** Pilates Anytime says a Gratz spring compares to a Balanced Body *heavy* spring ([support page](https://support.pilatesanytime.com/hc/en-us/articles/16005159457947-What-Pilates-Reformer-Springs-Should-I-Use)); Pilates Physics, using measurements, says it is close to a *red* (medium). The arithmetic above leans toward the second. Unresolved.
5. **Same brand, different stock.** Models ship with different sets, owners swap packages, and springs weaken. Balanced Body says replace at least every two years ([safety guide](https://s3.amazonaws.com/s3.pilates.com/resources/instructions/215-000_BalancedBody_SafetyGuide.pdf)), or after about 3,000 hours for Signature springs ([Allegro 2 guide](https://thecore.pilates.com/allegro-2-reformer-maintenance-guide/)). [S]

### 3.3 Fewer springs can be harder

- 18 healthy women, hip roll, knee-off and elephant: low resistance raised activity in several trunk muscles compared with moderate resistance and a fixed platform. [S] [Healthcare 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11641042/)
- 18 experienced and 18 novice women: effects depended on exercise, muscle and experience. [S] [2026 study](https://pmc.ncbi.nlm.nih.gov/articles/PMC13912720)
- Small, healthy, female samples; surface muscle signals; actual spring force was not measured. Good enough to reject "lighter = easier", not to set loads.

**Design consequence:** store a per-exercise **spring role**: resists, assists, or stability challenge. Word an easier option as "more support" or "less load", never just "lighter". When a plan moves to another brand, show the source setting and the target machine's springs, offer a suggestion marked "check by feel", and require a tap to accept.

---

## 4. Precautions

### 4.1 Evidence by condition

| Condition | What sources say | Strength | What a planner may show |
|---|---|---|---|
| **Osteoporosis** | UK consensus: avoid postures with high spinal flexion; people with vertebral fracture or osteoporosis should avoid rapid, repetitive, weighted, end-range flexion or rotation. Also: strength and balance work is recommended, exercise is not linked to significant harm, and the advice is consensus because evidence is limited. [S] [BJSM 2022](https://research-information.bris.ac.uk/files/335035687/bjsports_2021_104634.full.pdf). ROS says roll-ups and similar need adapting [S] [fact sheet](https://www.tims.nhs.uk/wp-content/uploads/2019/10/ros-pilates-exercises-modifications-with-osteoporosis-sheet-9.pdf), [ROS page](https://theros.org.uk/information-and-support/exercise/pilates-and-osteoporosis/) | Expert consensus, endorsed by a patient body. Often-quoted trial (Sinaki 1984) had only 59 women | Flag loaded or end-range flexion, and flexion + rotation. "Consider adapting." Do not discourage exercise |
| **Pregnancy** | ACOG 804: most can exercise; holding supine after 20 weeks may reduce blood return and cause low blood pressure; stop signs include bleeding, chest pain, dizziness, calf swelling. [S] [ACOG](https://www.acog.org/en/Clinical/Clinical%20Guidance/Committee%20Opinion/Articles/2020/04/Physical%20Activity%20and%20Exercise%20During%20Pregnancy%20and%20the%20Postpartum%20Period). Canada 2019: if unwell lying flat, change position (weak recommendation). [S] [summary](https://www.physiospot.com/research/exercise-in-pregnancy-2019-canadian-guideline/) | Professional-body guidance. The two bodies differ: ACOG names 20 weeks, Canada goes by symptoms | Total supine minutes and longest supine run; flag fall exposure. Medical contraindications are for a clinician |
| **Postpartum / diastasis** | Pelvic floor training recommended (weak). No guideline text on ab exercise found; a 2025 Canadian postpartum guideline exists but was not retrieved | Gap | No rule yet. Free-text note only |
| **Disc problems** | NASS: insufficient evidence for or against stand-alone exercise [S] [guideline](https://www.spine.org/documents/researchclinicalcare/guidelines/lumbardischerniation.pdf). Reviews: exercise helps, no agreed best type [S] [review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10824856/) | No support for a blanket "no flexion" rule | Let the instructor filter by spinal movement. **Do not auto-ban** |
| **Chronic low back pain** | 30 Australian physios, Delphi: over 80% agreed contraindications include acute pain, severe night pain, possible fracture, tumour or infection, abdominal hernia. Agreement on only 56% of contraindication items and 50% of risks. [S] [abstract](https://research.bond.edu.au/en/publications/indications-benefits-and-risks-of-pilates-exercise-for-people-wit/), [secondary summary](https://www.raynersmale.com/blog/2014/6/3/clinical-pilates-exercises-for-lower-back-pain) | Expert opinion; even experts split | Red-flag reminder: refer on. No diagnosis |
| **Hip replacement** | Classic limits: no flexion past 90 degrees, adduction past midline, or marked rotation. But a review of 7 studies and 6,900 patients found no effect on dislocation from such limits after the posterior approach. Protocols still vary. [S] [review](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8023879/), [2025 scoping review](https://journals.sagepub.com/doi/10.1177/22104917251336772) | Good evidence that the old rule is not universal | Ask for the surgeon's limits; store and filter by what the instructor enters. No built-in timeline |
| **Other surgery** | Not researched in depth | Gap | As above |
| **High blood pressure** | Avoid breath-holding and heavy isometric effort. [S2] only; ACSM text not reached | Plausible, weakly sourced here | Cue reminder "keep breathing"; flag long holds. Nothing about readings |
| **Glaucoma** | Head-down poses raised eye pressure within about a minute in 10 patients and 10 controls; it returned to baseline about two minutes after sitting. [S] [PLoS ONE 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4689525). Glaucoma.org suggests avoiding head-down positions as a precaution [S] [page](https://glaucoma.org/?p=6037) | Small lab study plus charity advice; long-term harm unknown | Flag head-below-heart exercises |
| **Wrist, knee, neck, shoulder discomfort** | Clinic blogs only [S2] | Convention | Comfort filter by body area loaded |

**Overall harm data.** Reviews usually report few or no adverse events, but monitoring is poor. A 2025 knee-osteoarthritis meta-analysis (8 trials, 322 people) concluded safety remains unclear. [S] [PMC12337744](https://pmc.ncbi.nlm.nih.gov/articles/PMC12337744/). No injury-rate survey for reformer classes was found. The product cannot claim to reduce injuries.

### 4.2 Scope of practice

- NPCP's 2023 code: stay within scope, refer to other health professionals as appropriate, stop if a client shows signs of a life-threatening event. [S] [code](https://nationalpilatescertificationprogram.org/common/Uploaded%20files/NPCP/About/Code%20of%20Ethics%204-4-2023.pdf)
- NPCP's [policy manual](https://nationalpilatescertificationprogram.org/common/Uploaded%20files/NPCP/About/NPCP%20Policies%20and%20Procedures%206.2.2025.pdf) has a list of what is beyond scope; the list itself was cut off. Secondary sources say: no diagnosing, prescribing exercise as treatment, or healing claims. [S2] [Pilates Bridge](https://pilatesbridge.com/pilates-scope-of-practice/)

| The planner may | The planner must not |
|---|---|
| State a fact about the plan ("14 minutes supine") | Say a class or exercise is "safe for" a condition |
| Show "commonly adapted for X" with a source and date | Tell a client to do or avoid anything |
| Offer alternatives the instructor chooses from | Clear someone, or set return dates after surgery or birth |
| Record limits given by a client's clinician | Infer a condition from notes or attendance |
| Say when it has no information | Show a green tick or a safety score. No flag is not an all-clear |

Prefer planning by **class type and movement limits** ("no kneeling, no end-range flexion") over storing named conditions. It does the same job and holds less health data. [I] The legal track covers privacy and device law.

**Screening form:** PAR-Q+ carries a copyright notice and must be used whole with no changes; no app permission was found. [S] Ask the PAR-Q+ Collaboration first, or link out. [example form](https://vancouver.ca/files/cov/parq-plus.pdf)

---

## 5. Datasets and a legal starter library

### 5.1 What exists [D, except where noted; repositories inspected 1 January 2027]

| Dataset | Size | Pilates coverage | Licence | Verdict |
|---|---|---|---|---|
| [free-exercise-db](https://github.com/yuhonas/free-exercise-db) | 897 | **0** records mention Pilates or reformer. A few shared moves (Dead Bug, Plank, Side Bridge, Cat Stretch) | Data: Unlicense. **Images: README warns not to assume public domain** | Useful for schema ideas; do not use the images |
| [wger](https://github.com/wger-project/wger) bundled data | 872 exercises | **0** mention Pilates. Some generic moves (Clamshell, Bird Dog, Glute Bridge) | Per entry: 719 CC-BY-SA 4.0, 133 CC-BY-SA 3.0, 20 CC0. Code AGPL-3.0 | Share-alike and per-entry credit make it awkward for a paid library. Live site may hold more than the bundled file |
| [MoveKit](https://github.com/movekit-dev/exercise-database) | 850 | **2**: Mermaid, Teaser | Metadata CC BY 4.0. Videos sold separately, previews not for production | Usable with credit; negligible coverage |
| [RepDB](https://github.com/RepDB/exercise-dataset) free tier | 708 | **9**, all mat: kneeling side kick, leg pull back, leg pull front, roll down, roll over, saw, side bend, spine stretch forward, spine twist | In-app use with visible credit; no redistribution as dataset or API; no AI restyling of images | Best free hit, still tiny, and would limit letting users export a library |
| [Vital Animations](https://github.com/exercisedb-pro/exercisedb-dataset) | 1,500+ [S] | "Pilates" category in a tier reported at $149 [S]; not verifiable in the repo | Commercial, one-time | Ask for the Pilates list before spending anything |
| [MuscleWiki API](https://api.musclewiki.com/) | 1,900+ [S] | Not confirmed | Paid; no redistribution [S] | Low priority |

None has springs, carriage, footbar, transitions, school names or regressions. **No reformer dataset was found.**

### 5.2 Building a library legally

What sources support (not legal advice; have counsel confirm per country):

- "Pilates" is generic in the US for the exercise method: *Pilates, Inc. v. Current Concepts*, 120 F. Supp. 2d 286 (S.D.N.Y. 2000). [S] [case](https://www.leagle.com/decision/2000406120fsupp2d2861381). Other countries not checked.
- Exercise movements and sequences as such are not protected by US copyright: Copyright Office policy 2012 and *Bikram v. Evolation* (9th Cir. 2015). [S] [National Law Review](https://natlawreview.com/article/hold-pose-can-bikram-yoga-sequence-be-protected-copyright-law), [JD Supra](https://www.jdsupra.com/legalnews/stretching-copyright-law-too-far-a-75855)
- **Still protected:** the wording of manuals and cues, photos, drawings, videos. Brand names such as STOTT PILATES, BASI Block System and Megaformer are marked or claimed as trademarks. [I, R]
- *Return to Life* (1945): copyright status not checked. Do not assume public domain.

Steps [I]:
1. Write a list of about 120-150 movements from general teaching knowledge: mat and reformer first, chair and tower later. Count variations separately.
2. Have two or more certified teachers from different schools write original descriptions, cues, levels and options. Get written assignment of rights. Keep a provenance record per field.
3. Film original video with signed releases. Start with still pairs or short loops to control cost.
4. Use school names only as plain cross-references ("taught as X in some STOTT-based programmes"), with a non-affiliation note. Never copy a school's sequence document or manual text.
5. Do not scrape other apps or sites, and do not feed manuals or RepDB images to an AI to rewrite.
6. Let instructors add private moves and media. Ask for a rights confirmation on upload, and keep them private by default.
7. AI may draft tags. A named teacher approves each before release.

---

## 6. Proposed entities and fields

`*` = needed for a first version.

**Movement*** (canonical concept): id, neutral name, short original description, apparatus, family, plane(s), body position, laterality, focus tags, spinal movements with role, head-vs-heart, loaded areas, fall exposure, standing on moving carriage, impact, spring role, provenance (author, licence, reviewer, date, version), owner (library / instructor / studio), visibility.

**MovementName*:** movement id, text, school (or "common"), language, context (e.g. "footwork"), is preferred for this user. Many names to one movement, and one name may point to several.

**SchoolMapping:** movement id, school, level in that school, block/family, position in default order, source, confidence.

**MovementVariation*:** parent movement, what changes (lever, range, support, spring, prop, tempo), direction (easier / harder / different), reason tag (e.g. wrist comfort), notes.

**MovementRelation:** from, to, type (prerequisite, progression, regression, substitute, pairs well after), source, strength.

**Setup*:** movement id, machine profile or "any", spring setting, footbar, headrest, gear/stopper, strap length, box, props, start facing, entry and exit position, setup seconds.

**Cue:** movement id, type (setup, movement, breath, correction, safety), text, language, author. Instructor's own wording overrides the library's.

**MachineProfile*** (owned by instructor or studio): brand, model, year, gear positions, footbar positions, notes, last checked. One per room; an instructor teaching at three studios has three.

**SpringSlot*:** machine id, colour shown, brand's label, user label, quantity, initial force, rate, unit, test range, figure source (manufacturer / measured / third party / **unknown**), installed date, replace-by date.

**SpringSetting*:** list of (spring slot, quantity), plus free text ("1 red 1 blue"), feel tag (light / medium / heavy **for this exercise**), alternates per client. The original text is always kept.

**SettingTranslation:** source setting, target machine, suggested setting, method, confidence, accepted by, accepted date. Accepted ones become the instructor's own personal table, which over time is better than any generic chart.

**ClassPlan*:** title, date, format, apparatus, machine id, length, level range, theme, status, version, parent plan, class-type limits, notes, share setting.

**PlanBlock*:** plan id, order, name, type (warm-up, footwork, core...; editable), target minutes, intended energy 1-5, music hint.

**PlanItem*:** block id, order, movement/variation id or free text, name shown, dose mode (reps / breaths / seconds / counts), dose value, tempo (counts per phase), sides (both / left / right / alternating), spring setting, footbar, props, options for easier and harder, cue picks, estimated seconds, user override seconds, locked.

**Transition** (derived between items): spring changes, footbar change, prop change, position change, facing change, straps change, dismount needed, estimated seconds, user override.

**ClassDelivery:** plan id and version, date, studio, actual timings, skipped or swapped items, quick rating, note. This is the source of learned timings and "what did I teach this group last week".

**GroupOrClient:** name or initials, goals in their words, **movement limits** (no kneeling, limit supine time), limit source (client / clinician / instructor), review date, consent. Avoid a diagnosis field in the first version.

**RuleDefinition:** id, version, plain message, evidence grade, source links, date reviewed, reviewer, default on/off, threshold, applies to school/format, type (fact / preference / precaution).

**RuleResult:** plan version, rule id, items involved, value found, user action (fixed / kept / hidden / turned off), time. Use the "kept" rate to retire noisy rules.

**School profile:** sets default names, blocks, order, levels and active rules. A classical teacher should not be told off for following classical order.

**Import:** original text or photo kept, parsed line, match, confidence, confirmed by user. Unmatched lines stay as free text and never block saving.

---

## 7. Candidate automatic checks

**Evidence grade:** A = guideline or several studies; B = small study or expert consensus; C = taught convention or maker guidance; D = arithmetic or data completeness (no outside evidence needed). No check reached A on direct Pilates evidence.

| # | Check | Type | Grade | Default | Notes |
|---|---|---|---|---|---|
| 1 | Plan runs over or under class length, including transitions | fact | D | on | Likely the most useful single check [I] |
| 2 | One-sided exercise has no second side | fact | D | on | Let user mark as deliberate |
| 3 | Spring setting uses springs this machine does not have | fact | D | on | Needs a machine profile |
| 4 | Plan moved to a different machine; settings not yet confirmed | fact | C | on | Maker data proves mismatch; conversion stays a suggestion |
| 5 | Exercise needs apparatus or props not in this room | fact | D | on | |
| 6 | Item has no spring setting, dose or side | fact | D | on, quiet | |
| 7 | Count of spring, footbar, prop and position changes, with a reorder suggestion | preference | C | count on, suggestion on request | Never auto-reorder |
| 8 | Spring setting changes and then changes straight back | preference | C | on | Cheap, clear win |
| 9 | Warm-up or cool-down missing or short | preference | C | on | Threshold from school profile |
| 10 | Spinal movement mix: none of extension, rotation or side bend | preference | C | on | Show a bar, not a score; off for themed classes |
| 11 | Long run of loaded flexion, wrist load or kneeling | preference | C | on | Minutes threshold is an invention; tune with teachers |
| 12 | Same focus area for many items in a row | preference | C | off | Often deliberate |
| 13 | Item above the class's stated level, with no easier option attached | preference | C | on | Level depends on school |
| 14 | Prerequisite not taught earlier to this group | preference | C | off | Needs delivery history |
| 15 | Too similar to the last classes for this group | fact | D | off | Repetition can be good teaching |
| 16 | Standing on a moving carriage or jumpboard in a beginner class | precaution | C | on | Case reports of falls only |
| 17 | Light springs on a move where light means less stable | precaution | B | on | Two small EMG studies; only the exercises tagged |
| 18 | Class type "bone health": loaded or end-range flexion, or flexion + rotation | precaution | B | on for that class type | UK consensus. Message: "often adapted" |
| 19 | Class type "prenatal": total and longest supine time | precaution | B | on for that class type | ACOG and Canada differ; show minutes, do not block |
| 20 | Head-below-heart items where the instructor set that limit | precaution | B | on when set | Small study plus charity advice |
| 21 | Long holds where "avoid breath-holding" limit is set | precaution | C | on when set | Needs a better source |
| 22 | Item conflicts with an instructor-entered movement limit | fact | D | on | Safest way to handle disc, post-surgery and joint issues |
| 23 | Springs past the maker's replacement interval | fact | C | on | Balanced Body: two years or about 3,000 h for Signature; other makers' intervals need checking |
| 24 | Dismount or equipment change directly after an inverted or hard item | precaution | C | off | Inference; test with teachers |

**Rejected:** overall safety score; "safe for pregnancy/osteoporosis" badge; automatic ban on flexion for disc problems; return-to-exercise dates; calorie burn; difficulty computed from springs; silent cross-brand conversion; "optimal order" score.

**Behaviour rules [I]**
- Facts may be shown live. Preferences appear only when the user opens the check panel. Precautions show once per plan and never block.
- Every message names the item, says why, gives a one-tap fix and a "keep it" button that is remembered.
- Each precaution shows its source and review date.
- Rules run in ordinary code. AI may word a suggestion but may not invent a rule, spring value or medical claim.

**First release:** checks 1-8 and 22. They need no contested evidence and no health data, and cover the time and equipment problems. Add 9-11 and 13 after teacher testing, and 18-19 only after a physiotherapist signs off the wording.

---

## 8. Open questions

1. Test with teachers: would they fill in a machine profile? If not, springs fall back to text and checks 3-4 vanish.
2. Get manuals or certified reviewers for BASI, Merrithew, Balanced Body, Polestar and Peak. School order and level data are weak here.
3. Ask Balanced Body, Peak, BASI, Gratz and Lagree for spring force data and permission to publish it. Contact Pilates Physics about its data.
4. Read in full: BJSM 2022, ACOG 804, the ROS fact sheet, the 2025 Canadian postpartum guideline, NPCP scope list.
5. Check *Return to Life* copyright, and the Pilates name outside the US.
6. Thresholds in checks 7-11 have no evidence. Set them from real class logs.
