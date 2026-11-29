<!-- Written automatically by tests/coverage.js (Claude, AI, for Leon). Re-run: node tests/coverage.js -->
# Coverage report

Run on 2026-11-29 with 40 irons (data/irons.json) and scoring.js. Took 98 s.

Level-fit weight: 3 (level fit ratings: first type 5, second type 3, other 1).

## Leon's targets (29 Nov, round 4)
| Target | Result | Met? |
|---|---|---|
| Every active iron appears in a top 3 OR in an "Also worth a look" line | 8 never appear (see below) | ❌ **no** |
| No iron is Best match in more than 25% of combinations ("Under CHF 500" results left out) | highest: Callaway Quantum Max OS 21.9% of 5,086,800 | ✅ yes |
| Sold-out irons are never on a card | never | ✅ yes |
| Best value is the verdict type or the second type from level fit | not in 145,244 results | ❌ **no** |
| 0% of cards with fewer than 2 reasons | 0.0% (2,494 cards) | ❌ **no** |
| 0% of cards with no limitation | 0.0% (0 cards) | ✅ yes |
| A "No match" or short-list message for profile 5 | noMatch: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 520 over your budget, and a good used set could bring the price down." | ✅ yes |

"Under CHF 500" results, reported separately (1,017,360 combinations): Best match Decathlon Inesis 500 100.0%.
Highest Best match share over ALL results (for comparison): Decathlon Inesis 500 26.7%.


## Totals
- Answer combinations tested: **6,104,160** (2 hands × 6 budgets × 3 used × 6 levels × 3 how often × 5 misses × 4 flights × 157 question 8 answers × 3 goals; question 10 skipped)
- Cards checked: 18,312,480
- Problems: Card with fewer than 2 reasons 2,494; Best value not a suitable type 145,244

| Check | Result |
|---|---|
| Every combination gives 3 irons | yes |
| Never the wrong hand | yes |
| No NaN, no errors, no unfilled [x] | yes |
| Every card has 2+ reasons | **no**: 2,494 of 18,312,480 cards (0.0%) |
| Every card has 1 trade-off | yes |
| Every card has 1 limitation | yes |

Other numbers:
- Reasons per card: 0 = 72, 1 = 2,422, 2 = 1,092,409, 3 = 17,217,577
- "Nothing matched…" results (0 irons fit): 1,017,360 (16.7%)
- "Only [n] new set(s) fit your budget…" results: 0 (0.0%)
- Cards over budget ("CHF [x] over your budget."): 4,644,253
- Best value fallbacks (no suitable-type "Good match" with a known price): suitable type, below Good match 91,468 (1.5%), other type 124,142 (2.0%), other type, below Good match 21,102 (0.3%)
- Best value iron costs more than the Best match iron: 2,400,591 (39.3%)
- Cards with an "Also worth a look" line: 15,822,341 (86.4%)
- Cards for left-handed golfers with "Check it comes left-handed before you buy." (iron's left-handed availability unknown): 0, shown on every one of them

Iron type verdicts: game improvement 61.0%, players' cavity 19.6%, players' distance 16.7%, blade 2.7%

## Problem examples (first 3 of each)
### Card with fewer than 2 reasons (2,494)
- hand right, budget under-500, used new-only, level beginner, play regularly, miss fat, flight too-low, priority ["not-sure"], goal score-now  →  Also great: Wilson Staff Model XB (1)
- hand right, budget under-500, used new-only, level beginner, play regularly, miss fat, flight too-low, priority ["not-sure"], goal not-sure  →  Also great: Wilson Staff Model XB (1)
- hand right, budget under-500, used new-only, level beginner, play regularly, miss fat, flight normal, priority ["not-sure"], goal score-now  →  Also great: Wilson Staff Model XB (1)

### Best value not a suitable type (145,244)
- hand right, budget 500-1000, used new-only, level 6-14, play few-times, miss fat, flight too-low, priority ["accuracy"], goal score-now  →  Decathlon Inesis 500 (game improvement)
- hand right, budget 500-1000, used new-only, level 6-14, play few-times, miss fat, flight too-low, priority ["accuracy"], goal long-term  →  Decathlon Inesis 500 (game improvement)
- hand right, budget 500-1000, used new-only, level 6-14, play few-times, miss fat, flight too-low, priority ["accuracy"], goal not-sure  →  Decathlon Inesis 500 (game improvement)

Cards with fewer than 2 reasons, by card: Best match 72, Best value 540, Also great 1,882. By iron (top 10): Wilson Staff Model XB 720, Titleist T250 368, Srixon ZXi7 354, TaylorMade P7CB (2024) 284, PING i240 232, Titleist T150 124, PING i540 96, Callaway Quantum Max OS 84, Decathlon Inesis 500 72, PING Blueprint T 32



## How often each iron appears in a top 3
Share of all 6,104,160 results.

"Named in Also worth a look" = share of results where the iron is named in that line on one of the 3 cards (not a top 3 place).

| Iron | Type | Any card | Best match | Best value | Also great | Named in Also worth a look |
|---|---|---|---|---|---|---|
| Decathlon Inesis 500 | game improvement | 65.9% | 26.7% | 36.4% | 2.7% | 0.0% |
| Callaway Quantum Max OS | game improvement | 35.4% | 18.3% | 0.1% | 17.1% | 9.4% |
| Decathlon Inesis 900 Combo | game improvement | 35.0% | 0.0% | 26.7% | 8.3% | 30.9% |
| Srixon ZXiR | game improvement | 28.1% | 7.2% | 0.1% | 20.7% | 16.8% |
| Wilson Staff Model XB | players' cavity | 18.0% | 3.2% | 5.9% | 8.9% | 0.0% |
| Srixon ZXi7 | players' cavity | 17.9% | 8.2% | 0.0% | 9.7% | 6.7% |
| Wilson DYNAPWR Forged 2026 | players' distance | 14.7% | 9.3% | 2.8% | 2.5% | 0.1% |
| Mizuno JPX925 Hot Metal Pro | players' distance | 13.9% | 0.0% | 13.9% | 0.1% | 5.1% |
| TaylorMade P7CB (2024) | players' cavity | 11.4% | 0.0% | 11.4% | 0.0% | 9.9% |
| Titleist T350 | game improvement | 8.9% | 6.9% | 0.0% | 2.0% | 1.5% |
| PING i240 | players' cavity | 8.5% | 2.6% | 0.0% | 5.9% | 23.6% |
| TaylorMade Qi Max | game improvement | 8.3% | 0.0% | 0.0% | 8.3% | 58.5% |
| Titleist T150 | players' cavity | 8.0% | 5.6% | 0.0% | 2.4% | 14.3% |
| Srixon ZXi5 | players' distance | 7.6% | 3.0% | 0.0% | 4.5% | 20.2% |
| Mizuno Pro M-15 | players' distance | 4.6% | 2.7% | 0.0% | 2.0% | 0.0% |
| Callaway Apex MB | blade | 3.3% | 2.3% | 0.4% | 0.7% | 0.0% |
| Callaway TI Fusion 250 | game improvement | 2.4% | 1.9% | 0.0% | 0.5% | 2.8% |
| PING Blueprint T | blade | 2.4% | 0.0% | 2.3% | 0.1% | 0.9% |
| Titleist T250 | players' distance | 1.8% | 1.1% | 0.0% | 0.7% | 7.8% |
| PING i540 | players' distance | 1.6% | 0.4% | 0.0% | 1.2% | 13.1% |
| TaylorMade P7MB | blade | 1.3% | 0.4% | 0.0% | 0.9% | 0.0% |
| Callaway Apex Ai200 | players' distance | 0.8% | 0.2% | 0.0% | 0.7% | 16.2% |
| Takomo 201 MKII | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Callaway Apex Ai150 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 2.9% |
| Takomo 101 MKII | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 101.0% |
| Callaway Quantum Max | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Ping G440 | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Cobra King / 3DP X | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| TaylorMade P790 (2025) | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Mizuno JPX925 Forged | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Mizuno Pro M-13 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 4.4% |
| Titleist T100 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 16.5% |
| Mizuno Pro 245 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| PING G740 | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 8.9% |
| Cobra KING MAX | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Mizuno JPX925 Hot Metal | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 27.7% |
| Srixon ZXi4 | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.1% |
| TaylorMade P770 | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 12.0% |
| Mizuno JPX925 Hot Metal HL | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Srixon ZXiR HL | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 14.6% |

**Never in a top 3 and never in an "Also worth a look" line:** Callaway Quantum Max, Ping G440, Cobra King / 3DP X, TaylorMade P790 (2025), Mizuno JPX925 Forged, Mizuno Pro 245, Cobra KING MAX, Mizuno JPX925 Hot Metal HL

### Why these never appear
Ratings shown as forgiveness / distance / accuracy / launch / feel.

| Iron | Type | Price | Ratings | Why |
|---|---|---|---|---|
| Callaway Quantum Max | game improvement | CHF 1,116 | 4.1 / 5 / 1.5 / 5 / 2 | Always beaten by Srixon ZXiR, TaylorMade Qi Max, Callaway Quantum Max OS: as good or better on every rating, same price or cheaper. |
| Ping G440 | game improvement | CHF 1,170 | 4.5 / 4.4 / 1.7 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, TaylorMade Qi Max: as good or better on every rating, same price or cheaper. |
| Cobra King / 3DP X | game improvement | Price to check | 5 / 4.8 / 1.5 / 5 / 2 | Always beaten by Srixon ZXiR, Titleist T350: as good or better on every rating, same price or cheaper. |
| TaylorMade P790 (2025) | players' distance | CHF 1,290 | 3.3 / 3.8 / 2.4 / 4 / 3 | Always beaten by Wilson DYNAPWR Forged 2026, Mizuno JPX925 Hot Metal Pro: as good or better on every rating, same price or cheaper. |
| Mizuno JPX925 Forged | players' distance | Price to check | 3.5 / 4.4 / 2 / 4 / 3 | Always beaten by Mizuno Pro M-15, Titleist T250: as good or better on every rating, same price or cheaper. |
| Mizuno Pro 245 | players' cavity | CHF 1,770 | 3.1 / 1.8 / 4 / 3 / 4 | Always beaten by TaylorMade P7CB (2024), Titleist T150: as good or better on every rating, same price or cheaper. |
| Cobra KING MAX | game improvement | Price to check | 5 / 4.4 / 1.1 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, Titleist T350: as good or better on every rating, same price or cheaper. |
| Mizuno JPX925 Hot Metal HL | game improvement | CHF 1,134 | 4.9 / 4 / 1.7 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, TaylorMade Qi Max: as good or better on every rating, same price or cheaper. |

**In an "Also worth a look" line but never in a top 3:** Takomo 101 MKII, Mizuno Pro M-13, Titleist T100, PING G740, Mizuno JPX925 Hot Metal, Srixon ZXi4, TaylorMade P770, Srixon ZXiR HL

## Question 10 tips (base answers: right, no limit, 15–24, fat, distance)
| Measurements | Flex tip | Lie check tip |
|---|---|---|
| skipped | – | – |
| height 178 cm | – | yes |
| wrist-to-floor 86 cm | – | yes |
| 65 mph | Ladies | – |
| 72 mph | Senior | – |
| 83 mph | Senior | – |
| 84 mph | Regular | – |
| 96 mph | Regular | – |
| 97 mph | Stiff | – |
| 104 mph | Stiff | – |
| 105 mph | X-Stiff | – |
| 118 mph | X-Stiff | – |

## Leon's 5 test profiles (product-plan section 7)
Neutral answers used where the profile says nothing (chosen by Claude): right-handed, used irons Not sure, plays Regularly, miss Not sure, flight Normal, question 8 Not sure, goal Not sure, question 10 skipped.

### 1. Beginner on a budget
- Answers used: level Beginner, budget Under CHF 500, plays a few times a year. Everything else: neutral answers (see below).
- Expected (product-plan section 7): Budget GI (Takomo 101, Cobra Air-X) or used GI + coaching tip
- Result: **game improvement**. "No match" message: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 416 over your budget, and a good used set could bring the price down."

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Decathlon Inesis 500 | game improvement | CHF 560 (CHF 60 over your budget.) | Great match (4.37) | 3 | No independent test score for this one yet. |
| Best value | Decathlon Inesis 900 Combo | game improvement | CHF 719.90 (CHF 219.90 over your budget.) | Great match (4.37) | 2 | No independent test score for this one yet. |
| Also great | Wilson Staff Model XB | players' cavity | CHF 916 (CHF 416 over your budget.) | Worth a look (2.67) | 2 | Prices change; we checked this one on 29 Nov 2026. |

Reasons shown:
- Decathlon Inesis 500: "Golf Monthly suggests this type of iron for golfers at your level." / "You're early in your golf journey, so forgiveness and an easy launch will help you most." / "You told us value matters, and this is one of the best-value irons on our list."
- Decathlon Inesis 900 Combo: "You're early in your golf journey, so forgiveness and an easy launch will help you most." / "You told us value matters, and this is one of the best-value irons on our list."
- Wilson Staff Model XB: "You told us value matters, and this is one of the best-value irons on our list." / "It comes in your hand and is one of the closest options to your budget."

Also worth a look: Decathlon Inesis 500: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; Decathlon Inesis 900 Combo: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; Wilson Staff Model XB: –

Tips: "A good set that's 2–4 years old loses extremely little, and …", "You weren't sure about used irons, so it didn't change your …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about what matters most, so it didn't chang…", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

### 2. 15–24, CHF 1,000–1,400, wants distance
- Answers used: level 15–24, budget CHF 1,000–1,400, priority 1 Distance. Everything else: neutral answers (see below).
- Expected (product-plan section 7): Players' distance (P790, ZXi5, JPX925, Wilson DYNAPWR)
- Result: **players' distance**. No "no match" or short-list message.

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Wilson DYNAPWR Forged 2026 | players' distance | approx. CHF 1,176 | Great match (4.29) | 3 | This price is approx. (converted from US$), so check the Swiss price before you buy. |
| Best value | Mizuno JPX925 Hot Metal Pro | players' distance | CHF 1,254 | Great match (4.10) | 2 | No independent test score for this one yet. |
| Also great | Callaway Apex Ai200 | players' distance | CHF 1,368 | Great match (4.24) | 2 | Prices change; we checked this one on 29 Nov 2026. |

Reasons shown:
- Wilson DYNAPWR Forged 2026: "Golf Monthly suggests this type of iron for golfers at your level." / "You picked distance, and this iron scored 8.8/10 for distance in MyGolfSpy's 2026 test." / "At your level, lots of golfers move to a more compact iron that's still forgiving."
- Mizuno JPX925 Hot Metal Pro: "At your level, lots of golfers move to a more compact iron that's still forgiving." / "You put distance first, so it counted most in your result."
- Callaway Apex Ai200: "You picked distance, and this iron scored 9.5/10 for distance in MyGolfSpy's 2025 test." / "You put distance first, so it counted most in your result."

Also worth a look: Wilson DYNAPWR Forged 2026: "Also worth a look: PING i540 and Srixon ZXi5 (same type, similar price)."; Mizuno JPX925 Hot Metal Pro: "Also worth a look: PING i540 and Srixon ZXi5 (same type, similar price)."; Callaway Apex Ai200: "Also worth a look: PING i540 and Srixon ZXi5 (same type, similar price)."

Tips: "You weren't sure about used irons, so it didn't change your …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

### 3. 6–14, no limit, wants control
- Answers used: level 6–14, budget No limit, priority 1 Control and accuracy. Everything else: neutral answers (see below).
- Expected (product-plan section 7): Players' cavity (T100, P7CB, Mizuno Pro M-13)
- Result: **players' cavity**. No "no match" or short-list message.

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Srixon ZXi7 | players' cavity | CHF 1,302 | Great match (4.06) | 3 | Prices change; we checked this one on 29 Nov 2026. |
| Best value | Wilson Staff Model XB | players' cavity | CHF 916 | Great match (3.81) | 3 | Prices change; we checked this one on 29 Nov 2026. |
| Also great | Titleist T150 | players' cavity | CHF 1,560 | Great match (3.94) | 3 | Prices change; we checked this one on 29 Nov 2026. |

Reasons shown:
- Srixon ZXi7: "Golf Monthly suggests this type of iron for golfers at your level." / "You picked accuracy, and this iron scored 8.9/10 for accuracy in MyGolfSpy's 2026 test." / "You strike it consistently, so a more compact iron can give you extra control."
- Wilson Staff Model XB: "You picked accuracy, and this iron scored 9.5/10 for accuracy in MyGolfSpy's 2026 test." / "You strike it consistently, so a more compact iron can give you extra control." / "You put control and accuracy first, so it counted most in your result."
- Titleist T150: "You picked accuracy, and this iron scored 8.6/10 for accuracy in MyGolfSpy's 2026 test." / "You strike it consistently, so a more compact iron can give you extra control." / "You put control and accuracy first, so it counted most in your result."

Also worth a look: Srixon ZXi7: "Also worth a look: PING i240 and TaylorMade P7CB (2024) (same type, similar price)."; Wilson Staff Model XB: –; Titleist T150: "Also worth a look: PING i240 and TaylorMade P7CB (2024) (same type, similar price)."

Tips: "You weren't sure about used irons, so it didn't change your …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

### 4. Left-handed, under CHF 500
- Answers used: hand Left, budget Under CHF 500, level Not sure. Everything else: neutral answers (see below).
- Expected (product-plan section 7): Few options; used GI or relaxed budget, clearly explained
- Result: **game improvement**. "No match" message: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 520 over your budget, and a good used set could bring the price down."

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Decathlon Inesis 500 | game improvement | CHF 560 (CHF 60 over your budget.) | Great match (3.70) | 2 | No independent test score for this one yet. |
| Best value | Decathlon Inesis 900 Combo | game improvement | CHF 719.90 (CHF 219.90 over your budget.) | Great match (3.70) | 2 | No independent test score for this one yet. |
| Also great | TaylorMade Qi Max | game improvement | CHF 1,020 (CHF 520 over your budget.) | Great match (3.72) | 2 | Prices change; we checked this one on 29 Nov 2026. |

Reasons shown:
- Decathlon Inesis 500: "It comes in your hand and is one of the closest options to your budget." / "It comes in your hand and is one of the most forgiving on our list."
- Decathlon Inesis 900 Combo: "It comes in your hand and is one of the closest options to your budget." / "It comes in your hand and is one of the most forgiving on our list."
- TaylorMade Qi Max: "It comes in your hand and is one of the closest options to your budget." / "It comes in your hand and is one of the most forgiving on our list."

Also worth a look: Decathlon Inesis 500: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; Decathlon Inesis 900 Combo: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; TaylorMade Qi Max: –

Tips: "A good set that's 2–4 years old loses extremely little, and …", "You weren't sure about used irons, so it didn't change your …", "You weren't sure about your level, so it didn't change your …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about what matters most, so it didn't chang…", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

### 5. Left-handed, under CHF 500, new only, 0–5, blades
- Answers used: hand Left, budget Under CHF 500, used New only, level 0–5, priority 1 Feel, 2 Control and accuracy (Claude's stand-in for "wants blades"). Everything else: neutral answers (see below).
- Expected (product-plan section 7): Honest "no match" that says what was relaxed
- Result: **game improvement**. "No match" message: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 520 over your budget, and a good used set could bring the price down."

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Decathlon Inesis 500 | game improvement | CHF 560 (CHF 60 over your budget.) | Worth a look (2.32) | 2 | No independent test score for this one yet. |
| Best value | Decathlon Inesis 900 Combo | game improvement | CHF 719.90 (CHF 219.90 over your budget.) | Worth a look (2.32) | 2 | No independent test score for this one yet. |
| Also great | TaylorMade Qi Max | game improvement | CHF 1,020 (CHF 520 over your budget.) | Worth a look (2.26) | 2 | Prices change; we checked this one on 29 Nov 2026. |

Reasons shown:
- Decathlon Inesis 500: "You put feel first, so it counted most in your result." / "It comes in your hand and is one of the closest options to your budget."
- Decathlon Inesis 900 Combo: "You put feel first, so it counted most in your result." / "It comes in your hand and is one of the closest options to your budget."
- TaylorMade Qi Max: "You picked accuracy, and this iron scored 8.6/10 for accuracy in MyGolfSpy's 2026 test." / "You put feel first, so it counted most in your result."

Also worth a look: Decathlon Inesis 500: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; Decathlon Inesis 900 Combo: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; TaylorMade Qi Max: –

Tips: "A good set that's 2–4 years old loses extremely little, and …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

