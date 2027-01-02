# How teachers write class plans: formats and a blind test set for the importer

2 January 2027. Tags: [P] page opened, [S] search extract only, [I] my inference.

## Verdict

**The test set has 181 lines from 38 publishers, but only 143 of them are usable as genuine wording. That is 7 short of the 150 asked for.** The other 38 were retyped from a description and are marked. Nothing was invented to fill the gap.

**Most of it was not seen at source.** Only 36 lines come from pages I opened. The other 107 genuine lines are quotes inside search extracts, which can lose line breaks, bullets and punctuation. Treat a pass or fail on spacing or punctuation alone as unproven.

**The main finding:** springs often sit on a different line from the exercise. Among the genuine lines, 22 exercise lines carry their own spring wording, while 28 are settings-only lines that mention springs. An importer that reads each line alone will lose many spring settings. No single notation dominates: plain spring counts, strength words and colours all appear often.

No importer, test or prototype code was opened while making this set.

## The file: `experiments/note_lines.json`

Each object has the requested `line`, `source` and `expect`, plus:

- `provenance`: `page_quote` (36), `search_extract` (107), `retyped_from_description` (38). Page quotes came through a page-reading tool, not a raw copy of the page.
- `kind`: `exercise` (114), `setting` (33), `heading` (18), `comment` (16).
- `source_certain: false` on 13 lines, where the extract did not make the exact page clear.
- `note`: the judgement call, or the spring reading for a setting line.

**How to score it**

- Report the 143 genuine lines separately from the 38 retyped ones.
- `setting` lines such as `Springs: 2 HR:Up FB:High Reps: 5` have `expect: null`, because they name no exercise. They are not comments. The right result is to attach them to the neighbouring exercise, not to create a move and not to drop them.
- **Colour parsing is thinly tested in `expect`.** Only 8 exercise lines expect colour letters, and only 3 of those are genuine. Most colour examples are setting lines, with the reading in `note`.
- `springs` is null for plain counts ("4 springs") and strength words ("medium"); the words are kept in `springs_text`.
- No line says "no springs", so the `""` case is untested.
- `minutes` is the length of the row. A clock range is end minus start. Time ranges on headings are not scored.
- `sides` is true only for each side, each leg or "ea" meaning each side. "Right" alone is false.

**Limits of the sample [I]**

- It leans towards published plans, course handouts and study flashcards. Private phone notes are probably shorter and messier.
- Reformer work dominates. Lagree-style and barre lines are fewer.
- No genuine forum post, photographed notebook or real spreadsheet export was found.
- It contains no arrows and no explicit supersets. Both were requested; neither turned up in quotable form.

## What the formats look like

| Format | Example from the set | Who uses it |
|---|---|---|
| Name, dash, number | `Lunge in/out - 10` [S] | Newsletter plans ([Fourth Pose](https://fourthpose.substack.com/p/strength-in-motion-beginner-intermediate)) |
| Name, springs, reps | `Pull Straps - 1 spring/ 3 reps` [S] | Classical teachers ([miki.kim](https://miki.kim/extras/2018/10/7/intermediate-exercise-order-in-classical-pilates)) |
| Labelled settings on their own line | `SPRINGS: RRB - RRR FOOTBAR: high or low HEADREST: as needed` [S] | Trainee flashcards ([Quizlet](https://quizlet.com/989527010/pilates-test-out-exam-reformer-exercises-flash-cards/)) |
| Table row with a block and several moves | `\| 5. Long box \| Pulling Straps, T \| Light \| ...` [P] | Course sites ([Go Pilates Academy](https://gopilatesacademy.com/30-minute-pilates-class-plan/)) |
| Clock range first | `\| 4:00–8:00 \| Arms \| Biceps curls, ...` [P] | Barre and sculpt ([Sculpt Cues](https://www.sculptcues.com/blog/how-to-teach-a-barre-class/)) |
| Spring count first | `4 Footwork -Toes` [S] | Classical order sheets ([Pilatesology](https://pilatesology.com/wp-content/uploads/2022/01/Classical-Reformer-Advanced-Order-Spring-Settings.pdf)) |
| Several moves on one line | `Plié, 8x; relevé, 8x; ...` [S] | Barre ([IDEA](https://www.ideafit.com/sample-class-barre-cardio-core/)) |
| Bare name | `Scooter` [S] | Everyone |

## Which conventions are most common

Counts are lines matched by a text search, out of 181, then out of the 143 genuine lines. A line can count more than once. The set was collected on purpose to cover spring notation, so these show variety, not how often teachers use each style overall.

| Convention | All 181 | Genuine 143 |
|---|---|---|
| Any time value (min, sec, clock) | 30 | 26 |
| "or" between alternatives | 22 | 15 |
| Colour words ("1 red") | 25 | 21 |
| Leading number | 22 | 22 |
| Table pipes | 23 | 20 |
| Footbar or headrest setting | 16 | 16 |
| Strength words (light, medium, heavy) | 21 | 12 |
| The word "reps" | 18 | 12 |
| "each", "per" or "ea" | 17 | 10 |
| Number plus "spring(s)" | 22 | 9 |
| `8x` style | 12 | 7 |
| Number at the end with no label | 8 | 6 |
| Spring numbers as words ("two red") | 4 | 4 |
| Letter stacks (RRB, RR, BW) | 4 | 4 |
| Number plus letter (2R, 1Y) | 6 | 3 |

Compact codes such as `2R` and `RRB` are real but uncommon here. I did not find a genuine line written `2R 1B`; the nearest is `1R + 1B or 2R springs, mid-footbar` [S].

## Ambiguous cases

| Text | Possible meanings | Recommended handling |
|---|---|---|
| `B` | Blue; "both"; part of `B.B.` (Balanced Body) | Blue only next to a number, another spring letter or the word "spring". `B.B. 1 Red, 1 Blue` is one red, one blue. "Both" is a known risk, but no example was found. |
| `R` | Red or right | Red after "springs" or beside another spring letter. Otherwise ask. |
| `g`, gray, green | Two different springs | Never turn gray into `g`. Solidcore decks use `Base 3 gray` [S], which the current letter codes cannot hold. |
| `4 Footwork` and `4. Coordination` | Springs in one, order in the other | A full stop suggests order. Without one, look at the whole list: 1, 2, 3 is order; 4, 4, 2, 1 is springs. |
| `Lunge in/out - 10` | Reps, minutes or springs | Reps, flagged as a guess. |
| `RRB - RRR`, `1 or 2` | A range or a choice | Keep the full text and use the first as the default. Never add them together. |
| `Springs-2 Yellow` | Label with a hyphen, or minus 2 | Treat the hyphen as a colon. |
| `1-4` | Reps, foot positions or machine lines | `Footwork 1-4` is a name; `hands on the 2-4 line` is a position. |
| `10 reps each` | Each side or each foot position | Mark sides only for side, leg, arm, or a unit the teacher confirms. |
| `Base 3 gray, Amp 1 black 1 gray` | Two levels | Main setting plus a harder option. |
| `Same as footwork` | Refers to an earlier row | Copy the earlier setting and show that it was copied. |
| `medium` | Spring strength or class level | Spring strength only in a springs column or beside "spring". |
| `Red = Heavy (approx. 30-40 lbs)` | Colour key | Offer it as machine setup; never import it as a move. |

Colour meaning also changes by brand. Balanced Body's red is medium, while red is heavy on Peak, according to [Pilatesology's guide](https://pilatesology.com/2025/04/what-reformer-springs-do-i-use/) [S]. Store what the teacher wrote and do not convert it silently.

## Recommended importer rules

1. **Keep the original line for every item.** It makes each error visible and fixable. High confidence.
2. **Read the whole note before single lines.** Find table headers, numbering and repeated labels first. High confidence.
3. **Use four line types: exercise, setting, heading, comment.** Attach a setting to the exercise above it, or the one below if the note starts with settings. High confidence on the need; medium on the direction, because extracts rarely show order.
4. **Store springs in three forms:** colours, plain count, and strength words. A colour-only field loses "4 springs" and "medium". High confidence.
5. **Accept these label styles:** `Springs:`, `SPRINGS:`, `Springs-`, `Spring Load:`, `FB:`, `HR:`, `Headpiece`. High confidence.
6. **Accept numbers as digits, words and fractions:** `2 Red`, `two red`, `1/2 or 1 spring`. Medium confidence; the fraction examples were retyped.
7. **Protect numbers that are not springs or reps:** footbar position, machine line, catalogue number, `90/90`, clock times and pounds. High confidence.
8. **Keep alternatives and progressions** as notes beside the default. High confidence.
9. **For a block row, offer to split the listed moves,** keeping the block's time as one total. Medium confidence.
10. **Ask about guesses in one short review list,** not line by line. Competitors also use a check step: Go Pilates Academy says "You check the list, fix anything that's off" ([page](https://gopilatesacademy.com/class-plan-builder-app/)) [P]. Medium confidence.

## What competitors say they import

These are vendor claims, not tested.

- **Go Pilates Academy:** pasted phone notes or WhatsApp text, matched "with reps, springs and sides" ([page](https://gopilatesacademy.com/class-plan-builder-app/)) [P].
- **Atelier:** "Paste your existing notes, however messy, and AI sorts them into your library" ([App Store](https://apps.apple.com/app/id6815504236)) [P].
- **StudioPilot:** pasted plan or photo, turned into blocks, moves and timing ([site](https://www.studiopilotapp.com/)) [P].

None of these pages lists the spring notation it understands.

## Open gaps

- **Seven more genuine lines** are needed to reach 150, and more with colour springs on the exercise line itself. The best fix is 5 to 10 real notes from teachers, with permission.
- **Source check.** Search-extract lines should be compared with the live pages before being used as proof of exact punctuation.
- **Blocked sites.** Most teacher sites are outside this session's network allowlist, including Quizlet, Brainscape, IDEA, Pilatesology and Pilates Anytime. I stopped trying after the first failures.
- **Blocked command.** A bulk download was refused by the permission system as unauthorised access. It included a Reddit mirror, a Google Docs export link and a browser-style user agent. I dropped those three and did not retry it. No Reddit or Google Docs lines are in the set.
- **Left out on purpose.** Forme's published plans appeared in search results, but its terms forbid data extraction, so none of its lines are used.
- **Not found:** arrows, supersets, "no springs", "B" for both, `2R 1B` and genuine `1.5` springs.

Searches: 81. Pages opened: 28. Page attempts that failed: 17.

## Importer results on these lines

Publishers were split in two. I fixed the importer while looking at one half only, then scored the other.

| | Genuine lines, seen half | Genuine lines, **unseen half, first look** |
|---|---|---|
| Exercise names right | 50 of 51 | **16 of 27** |
| Springs given a wrong colour | 0 | **0** |
| Times right | 51 of 51 | **22 of 27** |
| Settings lines joined to the move above | 26 of 26 | **3 of 5** |
| Headings and comments kept out of moves | 20 of 22 | **5 of 12** |

Before any fixing, no settings line was joined (0 of 31 genuine). After seeing why the unseen half failed I fixed the general faults, and it now scores 24 of 27 names. **That later figure is no longer an unseen result.** Seven of the unseen failures came from one barre timetable.

**What this means:** plain code never invented a colour, but it doesn't generalise well to new layouts. The check screen matters more than the reading. Most of these lines don't test colour reading, because few state colours beside an exercise. Real private notes are still needed.

`nothing_lost.js` checks that all 181 lines remain visible after import.
