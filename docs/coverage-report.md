<!-- Written automatically by tests/coverage.js (Claude, AI, for Leon). Re-run: node tests/coverage.js -->
# Coverage report

Run on 2026-11-29 with 40 irons (data/irons.json) and scoring.js. Took 123 s.

Level-fit weight: 3 (level fit ratings: first type 5, second type 3, other 1).

## Leon's targets (29 Nov, round 2)
| Target | Result | Met? |
|---|---|---|
| Every active iron appears in at least one top 3 | 17 never appear (see below) | ❌ **no** |
| No iron is Best match in more than 25% of combinations | highest: Takomo 101 MKII 34.3% | ❌ **no** |
| 0% of cards with fewer than 2 reasons | 0.4% (66,245 cards) | ❌ **no** |
| 0% of cards with no limitation | 0.0% (0 cards) | ✅ yes |
| "No match" happens for profile 5 | yes: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 219.90 over your budget, and a good used set could bring the price down." | ✅ yes |

## Totals
- Answer combinations tested: **6,104,160** (2 hands × 6 budgets × 3 used × 6 levels × 3 how often × 5 misses × 4 flights × 157 question 8 answers × 3 goals; question 10 skipped)
- Cards checked: 18,312,480
- Problems: Card with fewer than 2 reasons 66,245

| Check | Result |
|---|---|
| Every combination gives 3 irons | yes |
| Never the wrong hand | yes |
| No NaN, no errors, no unfilled [x] | yes |
| Every card has 2+ reasons | **no**: 66,245 of 18,312,480 cards (0.4%) |
| Every card has 1 trade-off | yes |
| Every card has 1 limitation | yes |

Other numbers:
- Reasons per card: 0 = 1,428, 1 = 64,817, 2 = 843,944, 3 = 17,402,291
- "No match" results: 1,017,360 (16.7%)
- Cards over budget ("CHF [x] over your budget."): 3,381,653
- Best value card had no "Good match" iron with a known price, so the cheapest known-price iron was used: 9,788 (0.2%)
- Best value iron costs more than the Best match iron: 2,092,744 (34.3%)
- Cards with an "Also worth a look" line: 12,630,885 (69.0%)
- Cards for left-handed golfers with "Check it comes left-handed before you buy." (iron's left-handed availability unknown): 0, shown on every one of them

Iron type verdicts: game improvement 65.9%, players' cavity 16.2%, players' distance 14.4%, blade 3.6%

## Problem examples (first 3 of each)
### Card with fewer than 2 reasons (66,245)
- hand right, budget under-500, used new-only, level beginner, play regularly, miss not-sure, flight normal, priority ["not-sure"], goal score-now  →  Best value: Decathlon Inesis 500 (1)
- hand right, budget under-500, used new-only, level beginner, play regularly, miss not-sure, flight normal, priority ["not-sure"], goal score-now  →  Also great: Decathlon Inesis 900 Combo (1)
- hand right, budget under-500, used new-only, level beginner, play regularly, miss not-sure, flight normal, priority ["not-sure"], goal not-sure  →  Best value: Decathlon Inesis 500 (1)

Cards with fewer than 2 reasons, by card: Best match 5,786, Best value 25,608, Also great 34,851. By iron (top 10): Decathlon Inesis 500 26,604, Decathlon Inesis 900 Combo 26,496, Callaway Quantum Max OS 7,089, Srixon ZXiR 1,944, Takomo 101 MKII 1,440, Titleist T150 1,106, Srixon ZXi7 558, Titleist T250 256, PING i240 156, Callaway Apex MB 128



## How often each iron appears in a top 3
Share of all 6,104,160 results.

"Named in Also worth a look" = share of results where the iron is named in that line on one of the 3 cards (not a top 3 place).

| Iron | Type | Any card | Best match | Best value | Also great | Named in Also worth a look |
|---|---|---|---|---|---|---|
| Takomo 101 MKII | game improvement | 98.3% | 34.3% | 64.1% | 0.0% | 0.0% |
| Decathlon Inesis 500 | game improvement | 57.2% | 8.1% | 34.3% | 14.8% | 41.1% |
| Decathlon Inesis 900 Combo | game improvement | 27.1% | 0.0% | 0.0% | 27.1% | 101.4% |
| Callaway Quantum Max OS | game improvement | 24.6% | 11.0% | 0.0% | 13.5% | 7.1% |
| Srixon ZXiR | game improvement | 15.0% | 4.3% | 0.0% | 10.8% | 16.7% |
| Wilson DYNAPWR Forged 2026 | players' distance | 13.6% | 7.9% | 0.0% | 5.6% | 0.3% |
| Srixon ZXi7 | players' cavity | 13.4% | 5.6% | 0.0% | 7.8% | 5.3% |
| Titleist T350 | game improvement | 7.6% | 6.8% | 0.0% | 0.8% | 1.7% |
| Titleist T150 | players' cavity | 6.9% | 5.2% | 0.0% | 1.7% | 6.2% |
| Wilson Staff Model XB | players' cavity | 6.3% | 3.3% | 0.9% | 2.1% | 0.0% |
| PING i240 | players' cavity | 5.9% | 2.1% | 0.0% | 3.8% | 14.0% |
| Srixon ZXi5 | players' distance | 5.4% | 2.0% | 0.0% | 3.4% | 12.9% |
| Mizuno Pro M-15 | players' distance | 4.8% | 2.8% | 0.0% | 2.0% | 0.0% |
| Callaway Apex MB | blade | 3.8% | 3.0% | 0.0% | 0.8% | 0.0% |
| Callaway TI Fusion 250 | game improvement | 2.2% | 1.4% | 0.0% | 0.8% | 2.7% |
| PING Blueprint T | blade | 2.0% | 0.0% | 0.0% | 2.0% | 1.8% |
| Titleist T250 | players' distance | 1.5% | 1.2% | 0.0% | 0.4% | 6.3% |
| Mizuno JPX925 Hot Metal Pro | players' distance | 1.4% | 0.0% | 0.7% | 0.8% | 12.9% |
| TaylorMade P7MB | blade | 1.2% | 0.5% | 0.0% | 0.7% | 0.0% |
| PING i540 | players' distance | 0.8% | 0.3% | 0.0% | 0.5% | 7.6% |
| Callaway Apex Ai200 | players' distance | 0.5% | 0.1% | 0.0% | 0.4% | 5.2% |
| TaylorMade P7CB (2024) | players' cavity | 0.4% | 0.0% | 0.1% | 0.3% | 22.3% |
| Takomo 201 MKII | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Callaway Quantum Max | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| TaylorMade Qi Max | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 34.4% |
| Ping G440 | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Cobra King / 3DP X | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| TaylorMade P790 (2025) | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Mizuno JPX925 Forged | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Mizuno Pro M-13 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 0.3% |
| Titleist T100 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 0.8% |
| Mizuno Pro 245 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| PING G740 | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 7.6% |
| Cobra KING MAX | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Mizuno JPX925 Hot Metal | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 11.9% |
| Srixon ZXi4 | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| TaylorMade P770 | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 3.8% |
| Callaway Apex Ai150 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 0.7% |
| Mizuno JPX925 Hot Metal HL | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Srixon ZXiR HL | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 9.1% |

**Never in any top 3:** Callaway Quantum Max, TaylorMade Qi Max, Ping G440, Cobra King / 3DP X, TaylorMade P790 (2025), Mizuno JPX925 Forged, Mizuno Pro M-13, Titleist T100, Mizuno Pro 245, PING G740, Cobra KING MAX, Mizuno JPX925 Hot Metal, Srixon ZXi4, TaylorMade P770, Callaway Apex Ai150, Mizuno JPX925 Hot Metal HL, Srixon ZXiR HL

### Why these never appear
Ratings shown as forgiveness / distance / accuracy / launch / feel.

| Iron | Type | Price | Ratings | Why |
|---|---|---|---|---|
| Callaway Quantum Max | game improvement | CHF 1,116 | 4.1 / 5 / 1.5 / 5 / 2 | Always beaten by Srixon ZXiR, TaylorMade Qi Max, Decathlon Inesis 900 Combo: as good or better on every rating, same price or cheaper. |
| TaylorMade Qi Max | game improvement | CHF 1,020 | 4.9 / 5 / 1.7 / 5 / 2 | Always beaten by Decathlon Inesis 900 Combo, Decathlon Inesis 500: as good or better on every rating, same price or cheaper. |
| Ping G440 | game improvement | CHF 1,170 | 4.5 / 4.4 / 1.7 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, TaylorMade Qi Max: as good or better on every rating, same price or cheaper. |
| Cobra King / 3DP X | game improvement | Price to check | 5 / 4.8 / 1.5 / 5 / 2 | Always beaten by Srixon ZXiR, Titleist T350, Decathlon Inesis 900 Combo: as good or better on every rating, same price or cheaper. |
| TaylorMade P790 (2025) | players' distance | CHF 1,290 | 3.3 / 3.8 / 2.4 / 4 / 3 | Always beaten by Wilson DYNAPWR Forged 2026, Mizuno JPX925 Hot Metal Pro: as good or better on every rating, same price or cheaper. |
| Mizuno JPX925 Forged | players' distance | Price to check | 3.5 / 4.4 / 2 / 4 / 3 | Always beaten by Mizuno Pro M-15, Titleist T250: as good or better on every rating, same price or cheaper. |
| Mizuno Pro M-13 | players' cavity | CHF 1,710 | 3.9 / 1 / 3.1 / 3 / 4 | No single iron beats it everywhere, but it is never top: another iron always scores higher for the same answers. |
| Titleist T100 | players' cavity | CHF 1,560 | 3 / 2 / 4 / 3 / 4 | Always beaten by TaylorMade P7CB (2024), Srixon ZXi7: as good or better on every rating, same price or cheaper. |
| Mizuno Pro 245 | players' cavity | CHF 1,770 | 3 / 2 / 4 / 3 / 4 | Always beaten by Titleist T100, TaylorMade P7CB (2024), Srixon ZXi7: as good or better on every rating, same price or cheaper. |
| PING G740 | game improvement | CHF 1,260 | 4.3 / 5 / 1 / 5 / 2 | Always beaten by Srixon ZXiR, TaylorMade Qi Max, Decathlon Inesis 900 Combo: as good or better on every rating, same price or cheaper. |
| Cobra KING MAX | game improvement | Price to check | 5 / 4.4 / 1.1 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, Titleist T350: as good or better on every rating, same price or cheaper. |
| Mizuno JPX925 Hot Metal | game improvement | CHF 1,134 | 4.9 / 5 / 1.7 / 5 / 2 | Always beaten by Srixon ZXiR, TaylorMade Qi Max, Decathlon Inesis 900 Combo: as good or better on every rating, same price or cheaper. |
| Srixon ZXi4 | game improvement | CHF 1,200 | 4.7 / 4 / 2.1 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, Callaway Quantum Max OS: as good or better on every rating, same price or cheaper. |
| TaylorMade P770 | players' distance | CHF 1,290 | 4.7 / 3 / 2 / 4 / 3 | Always beaten by Wilson DYNAPWR Forged 2026: as good or better on every rating, same price or cheaper. |
| Callaway Apex Ai150 | players' cavity | approx. CHF 1,386 | 2 / 3 / 3.1 / 3 / 4 | No single iron beats it everywhere, but it is never top: another iron always scores higher for the same answers. |
| Mizuno JPX925 Hot Metal HL | game improvement | CHF 1,134 | 4.9 / 4 / 1.7 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, TaylorMade Qi Max: as good or better on every rating, same price or cheaper. |
| Srixon ZXiR HL | game improvement | CHF 1,050 | 5 / 4 / 1.9 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, Decathlon Inesis 900 Combo: as good or better on every rating, same price or cheaper. |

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
- Result: **game improvement**. No match message: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 219.90 over your budget, and a good used set could bring the price down."

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Takomo 101 MKII | game improvement | approx. CHF 486 | Great match (4.66) | 3 | It was sold out when we checked (29 Nov 2026), so check it's back in stock. |
| Best value | Decathlon Inesis 500 | game improvement | CHF 560 (CHF 60 over your budget.) | Great match (4.44) | 2 | No independent test score for this one yet. |
| Also great | Decathlon Inesis 900 Combo | game improvement | CHF 719.90 (CHF 219.90 over your budget.) | Great match (4.44) | 2 | No independent test score for this one yet. |

Reasons shown:
- Takomo 101 MKII: "Golf Monthly suggests this type of iron for golfers at your level." / "You're early in your golf journey, so forgiveness and an easy launch will help you most." / "You told us value matters, and this is one of the best-value irons on our list."
- Decathlon Inesis 500: "You're early in your golf journey, so forgiveness and an easy launch will help you most." / "You told us value matters, and this is one of the best-value irons on our list."
- Decathlon Inesis 900 Combo: "You're early in your golf journey, so forgiveness and an easy launch will help you most." / "You told us value matters, and this is one of the best-value irons on our list."

Also worth a look: Takomo 101 MKII: –; Decathlon Inesis 500: –; Decathlon Inesis 900 Combo: –

Tips: "A good set that's 2–4 years old loses extremely little, and …", "You weren't sure about used irons, so it didn't change your …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about what matters most, so it didn't chang…", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

### 2. 15–24, CHF 1,000–1,400, wants distance
- Answers used: level 15–24, budget CHF 1,000–1,400, priority 1 Distance. Everything else: neutral answers (see below).
- Expected (product-plan section 7): Players' distance (P790, ZXi5, JPX925, Wilson DYNAPWR)
- Result: **players' distance**. No "no match" message.

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Wilson DYNAPWR Forged 2026 | players' distance | approx. CHF 1,176 | Great match (4.29) | 3 | This price is approx. (converted from US$), so check the Swiss price before you buy. |
| Best value | Takomo 101 MKII | game improvement | approx. CHF 486 | Great match (4.07) | 2 | It was sold out when we checked (29 Nov 2026), so check it's back in stock. |
| Also great | Callaway Apex Ai200 | players' distance | CHF 1,368 | Great match (4.24) | 2 | Prices change; we checked this one on 29 Nov 2026. |

Reasons shown:
- Wilson DYNAPWR Forged 2026: "Golf Monthly suggests this type of iron for golfers at your level." / "You picked distance, and this iron scored 8.8/10 for distance in MyGolfSpy's 2026 test." / "At your level, lots of golfers move to a more compact iron that's still forgiving."
- Takomo 101 MKII: "You picked distance, and this iron scored 8.6/10 for distance in MyGolfSpy's 2026 test." / "You put distance first, so it counted most in your result."
- Callaway Apex Ai200: "You picked distance, and this iron scored 9.5/10 for distance in MyGolfSpy's 2025 test." / "You put distance first, so it counted most in your result."

Also worth a look: Wilson DYNAPWR Forged 2026: "Also worth a look: PING i540 and Srixon ZXi5 (same type, similar price)."; Takomo 101 MKII: "Also worth a look: Decathlon Inesis 500 and Decathlon Inesis 900 Combo (same type, similar price)."; Callaway Apex Ai200: "Also worth a look: PING i540 and Srixon ZXi5 (same type, similar price)."

Tips: "You weren't sure about used irons, so it didn't change your …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

### 3. 6–14, no limit, wants control
- Answers used: level 6–14, budget No limit, priority 1 Control and accuracy. Everything else: neutral answers (see below).
- Expected (product-plan section 7): Players' cavity (T100, P7CB, Mizuno Pro M-13)
- Result: **players' cavity**. No "no match" message.

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Srixon ZXi7 | players' cavity | CHF 1,302 | Great match (3.95) | 3 | Prices change; we checked this one on 29 Nov 2026. |
| Best value | Takomo 101 MKII | game improvement | approx. CHF 486 | Good match (3.16) | 2 | It was sold out when we checked (29 Nov 2026), so check it's back in stock. |
| Also great | Titleist T150 | players' cavity | CHF 1,560 | Great match (3.85) | 2 | Prices change; we checked this one on 29 Nov 2026. |

Reasons shown:
- Srixon ZXi7: "Golf Monthly suggests this type of iron for golfers at your level." / "You picked accuracy, and this iron scored 8.9/10 for accuracy in MyGolfSpy's 2026 test." / "You strike it consistently, so a more compact iron can give you extra control."
- Takomo 101 MKII: "You picked accuracy, and this iron scored 9.5/10 for accuracy in MyGolfSpy's 2026 test." / "You put control and accuracy first, so it counted most in your result."
- Titleist T150: "You picked accuracy, and this iron scored 8.6/10 for accuracy in MyGolfSpy's 2026 test." / "You put control and accuracy first, so it counted most in your result."

Also worth a look: Srixon ZXi7: "Also worth a look: PING i240 and TaylorMade P7CB (2024) (same type, similar price)."; Takomo 101 MKII: "Also worth a look: Decathlon Inesis 500 and Decathlon Inesis 900 Combo (same type, similar price)."; Titleist T150: "Also worth a look: PING i240 and TaylorMade P7CB (2024) (same type, similar price)."

Tips: "You weren't sure about used irons, so it didn't change your …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

### 4. Left-handed, under CHF 500
- Answers used: hand Left, budget Under CHF 500, level Not sure. Everything else: neutral answers (see below).
- Expected (product-plan section 7): Few options; used GI or relaxed budget, clearly explained
- Result: **game improvement**. No match message: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 219.90 over your budget, and a good used set could bring the price down."

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Takomo 101 MKII | game improvement | approx. CHF 486 | Great match (3.92) | 1 | It was sold out when we checked (29 Nov 2026), so check it's back in stock. |
| Best value | Decathlon Inesis 500 | game improvement | CHF 560 (CHF 60 over your budget.) | Great match (3.80) | 0 | No independent test score for this one yet. |
| Also great | Decathlon Inesis 900 Combo | game improvement | CHF 719.90 (CHF 219.90 over your budget.) | Great match (3.80) | 0 | No independent test score for this one yet. |

Reasons shown:
- Takomo 101 MKII: "It comes in your hand and fits your budget."
- Decathlon Inesis 500: **none**
- Decathlon Inesis 900 Combo: **none**

Also worth a look: Takomo 101 MKII: –; Decathlon Inesis 500: –; Decathlon Inesis 900 Combo: –

Tips: "A good set that's 2–4 years old loses extremely little, and …", "You weren't sure about used irons, so it didn't change your …", "You weren't sure about your level, so it didn't change your …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about what matters most, so it didn't chang…", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

### 5. Left-handed, under CHF 500, new only, 0–5, blades
- Answers used: hand Left, budget Under CHF 500, used New only, level 0–5, priority 1 Feel, 2 Control and accuracy (Claude's stand-in for "wants blades"). Everything else: neutral answers (see below).
- Expected (product-plan section 7): Honest "no match" that says what was relaxed
- Result: **game improvement**. No match message: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 219.90 over your budget, and a good used set could bring the price down."

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Takomo 101 MKII | game improvement | approx. CHF 486 | Great match (2.62) | 2 | It was sold out when we checked (29 Nov 2026), so check it's back in stock. |
| Best value | Decathlon Inesis 500 | game improvement | CHF 560 (CHF 60 over your budget.) | Good match (2.35) | 1 | No independent test score for this one yet. |
| Also great | Decathlon Inesis 900 Combo | game improvement | CHF 719.90 (CHF 219.90 over your budget.) | Good match (2.35) | 1 | No independent test score for this one yet. |

Reasons shown:
- Takomo 101 MKII: "You picked accuracy, and this iron scored 9.5/10 for accuracy in MyGolfSpy's 2026 test." / "You put feel first, so it counted most in your result."
- Decathlon Inesis 500: "You put feel first, so it counted most in your result."
- Decathlon Inesis 900 Combo: "You put feel first, so it counted most in your result."

Also worth a look: Takomo 101 MKII: –; Decathlon Inesis 500: –; Decathlon Inesis 900 Combo: –

Tips: "A good set that's 2–4 years old loses extremely little, and …", "You weren't sure about your usual miss, so it didn't change …", "You weren't sure about your goal, so it didn't change your r…", "There are more options in the US, for example, Haywood.…"

