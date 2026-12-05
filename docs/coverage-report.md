<!-- Written automatically by tests/coverage.js (Claude, AI, for Leon). Re-run: node tests/coverage.js -->
# Coverage report

Run on 2026-12-05 with 40 irons (data/irons.json) and scoring.js. Took 220 s.

Level-fit weight: 3 (level fit ratings: first type 5, second type 3, other 1).

## Leon's targets (30 Nov)
| Target | Result | Met? |
|---|---|---|
| Every active iron appears in a top 3 OR in an "Also worth a look" line | 4 never appear (see below) | ❌ **no** |
| No iron is Best match in more than 25% of combinations ("Under CHF 500" results left out) | highest: Callaway Quantum Max OS 13.8% of 5,934,600 | ✅ yes |
| Sold-out irons are never on a card | never | ✅ yes |
| Best value is the verdict type or the second type from level fit | always | ✅ yes |
| Best value is at least CHF 100 cheaper than the Best match | always | ✅ yes |
| 0% of cards with fewer than 2 reasons | 0.0% (1,796 cards) | ❌ **no** |
| 0% of cards with no limitation | 0.0% (0 cards) | ✅ yes |
| Every result has 2–3 next steps, none twice (5 Dec) | always (2 steps: 1,922,681, 3 steps: 5,198,839) | ✅ yes |
| Plus (+) handicap gives exactly the same result as 0–5 (5 Dec) | same in all 1,017,360 | ✅ yes |
| A "No match" or short-list message for profile 5 | noMatch: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 802 over your budget, and a good used set could bring the price down." | ✅ yes |

"Under CHF 500" results, reported separately (1,186,920 combinations): Best match Takomo 201 MKII 62.4%, Decathlon Inesis 500 37.6%.
Highest Best match share over ALL results (for comparison): Takomo 201 MKII 21.2%.


## Totals
- Answer combinations tested: **7,121,520** (2 hands × 6 budgets × 3 used × 7 levels × 3 how often × 5 misses × 4 flights × 157 question 8 answers × 3 goals; question 10 skipped)
- Cards checked: 21,364,560
- Problems: Card with fewer than 2 reasons 1,796

| Check | Result |
|---|---|
| Every combination gives 3 irons | yes |
| Never the wrong hand | yes |
| No NaN, no errors, no unfilled [x] | yes |
| Every card has 2+ reasons | **no**: 1,796 of 21,364,560 cards (0.0%) |
| Every card has 1 trade-off | yes |
| Every card has 1 limitation | yes |

Other numbers:
- Reasons per card: 0 = 0, 1 = 1,796, 2 = 1,299,238, 3 = 20,063,526
- "Nothing matched…" results (0 irons fit): 1,186,920 (16.7%)
- "Only [n] new set(s) fit your budget…" results: 0 (0.0%)
- Cards over budget ("CHF [x] over your budget."): 5,100,035
- Card 2 is a "Close second" (no suitable Good match at least CHF 100 cheaper than the Best match): 2,400,644 (33.7%); of those, not a suitable type: 840,063 (11.8% of all results)
- A "Best value" iron costs more than the Best match iron: 0 (0.0%)
- Cards with an "Also worth a look" line: 15,860,020 (74.2%)
- Cards for left-handed golfers with "Check it comes left-handed before you buy." (iron's left-handed availability unknown): 0, shown on every one of them

Your next steps, how often each step shows (5 Dec): tryBoth 66.3%, fitting 40.6%, usedSet 37.3%, beginnerFit 28.6%, notSure 23.0%, onlineOnly 21.2%, sliceHook 20.0%, hitNext 17.0%, noMatch 16.7%, lieCheck 2.3%. (lieCheck = the SUGGESTION step, only added when no other step applies.) Lie check with the fitting step: never. A "Good to know" tip repeating a step: never.
Slice/hook (round 3): 4,272,912 cards checked in results with the slice/hook step; the sentence also shown as a card reason: never; kept as a reason only because the card would otherwise drop below 2 reasons: 668 cards; cards that had 2+ reasons and now have fewer: none.

Iron type verdicts: game improvement 37.9%, players' distance 29.2%, players' cavity 27.9%, blade 5.0%

## Problem examples (first 3 of each)
### Card with fewer than 2 reasons (1,796)
- hand right, budget not-sure, used new-only, level 6-14, play few-times, miss fat, flight normal, priority ["not-sure"], goal score-now  →  Also great: Srixon ZXi7 (1)
- hand right, budget not-sure, used new-only, level 6-14, play few-times, miss fat, flight normal, priority ["not-sure"], goal not-sure  →  Also great: Srixon ZXi7 (1)
- hand right, budget not-sure, used new-only, level 6-14, play few-times, miss fat, flight not-sure, priority ["not-sure"], goal score-now  →  Also great: Srixon ZXi7 (1)

Cards with fewer than 2 reasons, by card: Best match 72, Best value 360, Close second 76, Also great 1,288. By iron (top 10): PING i240 656, Srixon ZXi7 356, Wilson Staff Model XB 240, Takomo 201 MKII 128, TaylorMade P7MB 72, Decathlon Inesis 500 72, Decathlon Inesis 900 Combo 72, Titleist T150 72, Titleist T250 64, Cobra King / 3DP X 36



## How often each iron appears in a top 3
Share of all 7,121,520 results.

"Named in Also worth a look" = share of results where the iron is named in that line on one of the 3 cards (not a top 3 place).

| Iron | Type | Any card | Best match | Best value | Close second | Also great | Named in Also worth a look |
|---|---|---|---|---|---|---|---|
| Takomo 201 MKII | players' distance | 57.1% | 21.2% | 27.1% | 0.2% | 8.6% | 0.0% |
| Decathlon Inesis 500 | game improvement | 51.8% | 10.9% | 27.6% | 9.7% | 3.5% | 0.0% |
| Decathlon Inesis 900 Combo | game improvement | 27.6% | 0.0% | 0.0% | 10.9% | 16.7% | 28.9% |
| Callaway Quantum Max OS | game improvement | 27.5% | 11.5% | 0.0% | 4.5% | 11.5% | 10.5% |
| Srixon ZXi7 | players' cavity | 21.0% | 9.4% | 0.0% | 0.3% | 11.3% | 7.6% |
| Srixon ZXiR | game improvement | 19.7% | 4.8% | 0.0% | 0.3% | 14.6% | 18.9% |
| Wilson Staff Model XB | players' cavity | 14.2% | 4.3% | 7.0% | 1.0% | 1.8% | 0.0% |
| Wilson DYNAPWR Forged 2026 | players' distance | 13.9% | 7.7% | 0.1% | 1.5% | 4.5% | 0.3% |
| PING i240 | players' cavity | 11.5% | 4.0% | 0.0% | 0.4% | 7.1% | 21.1% |
| Cobra King / 3DP X | game improvement | 8.5% | 3.8% | 0.0% | 0.5% | 4.1% | 13.4% |
| Titleist T150 | players' cavity | 8.1% | 6.0% | 0.0% | 0.0% | 2.0% | 12.9% |
| Titleist T350 | game improvement | 6.8% | 5.9% | 0.0% | 0.0% | 1.0% | 0.8% |
| Srixon ZXi5 | players' distance | 6.6% | 1.2% | 0.0% | 2.9% | 2.6% | 11.6% |
| Callaway Apex MB | blade | 4.1% | 2.6% | 0.0% | 0.2% | 1.3% | 2.0% |
| TaylorMade P7CB (2024) | players' cavity | 4.1% | 0.0% | 3.4% | 0.0% | 0.6% | 28.9% |
| TaylorMade P7MB | blade | 3.7% | 1.4% | 0.9% | 0.0% | 1.3% | 0.0% |
| Mizuno Pro M-15 | players' distance | 3.4% | 2.2% | 0.0% | 0.0% | 1.2% | 0.0% |
| Cobra KING MAX | game improvement | 3.1% | 0.5% | 0.0% | 0.0% | 2.6% | 26.1% |
| Mizuno JPX925 Hot Metal Pro | players' distance | 2.0% | 0.0% | 0.0% | 0.8% | 1.2% | 13.5% |
| PING Blueprint T | blade | 1.5% | 0.0% | 0.0% | 0.4% | 1.1% | 5.9% |
| Callaway TI Fusion 250 | game improvement | 1.3% | 1.1% | 0.0% | 0.0% | 0.2% | 2.3% |
| Titleist T250 | players' distance | 1.1% | 0.9% | 0.0% | 0.0% | 0.2% | 5.2% |
| PING i540 | players' distance | 1.0% | 0.3% | 0.0% | 0.1% | 0.6% | 8.1% |
| Callaway Apex Ai200 | players' distance | 0.5% | 0.2% | 0.0% | 0.0% | 0.4% | 5.5% |
| TaylorMade Qi Max | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 30.7% |
| Callaway Apex Ai150 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 3.0% |
| Takomo 101 MKII | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 79.4% |
| Callaway Quantum Max | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.1% |
| Ping G440 | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| TaylorMade P790 (2025) | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Mizuno JPX925 Forged | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.1% |
| Mizuno Pro M-13 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 3.1% |
| Titleist T100 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 5.8% |
| Mizuno Pro 245 | players' cavity | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| PING G740 | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 6.8% |
| Mizuno JPX925 Hot Metal | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 14.9% |
| Srixon ZXi4 | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| TaylorMade P770 | players' distance | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 3.8% |
| Mizuno JPX925 Hot Metal HL | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% |
| Srixon ZXiR HL | game improvement | 0.0% | 0.0% | 0.0% | 0.0% | 0.0% | 9.0% |

**Never in a top 3 and never in an "Also worth a look" line:** Ping G440, TaylorMade P790 (2025), Mizuno Pro 245, Mizuno JPX925 Hot Metal HL

### Why these never appear
Ratings shown as forgiveness / distance / accuracy / launch / feel.

| Iron | Type | Price | Ratings | Why |
|---|---|---|---|---|
| Ping G440 | game improvement | CHF 1,170 | 4.5 / 4.4 / 1.7 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, TaylorMade Qi Max: as good or better on every rating, same price or cheaper. |
| TaylorMade P790 (2025) | players' distance | CHF 1,290 | 3.3 / 3.8 / 2.4 / 4 / 3 | Always beaten by Wilson DYNAPWR Forged 2026, Mizuno JPX925 Hot Metal Pro: as good or better on every rating, same price or cheaper. |
| Mizuno Pro 245 | players' cavity | CHF 1,770 | 3.1 / 1.8 / 4 / 3 / 4 | Always beaten by TaylorMade P7CB (2024), Titleist T150: as good or better on every rating, same price or cheaper. |
| Mizuno JPX925 Hot Metal HL | game improvement | CHF 1,134 | 4.9 / 4 / 1.7 / 5 / 2 | Always beaten by Takomo 101 MKII, Srixon ZXiR, TaylorMade Qi Max: as good or better on every rating, same price or cheaper. |

**In an "Also worth a look" line but never in a top 3:** Takomo 101 MKII, Callaway Quantum Max, Mizuno JPX925 Forged, Mizuno Pro M-13, Titleist T100, PING G740, Mizuno JPX925 Hot Metal, Srixon ZXi4, TaylorMade P770, Srixon ZXiR HL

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
- Result: **game improvement**. "No match" message: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 219.90 over your budget, and a good used set could bring the price down."

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Closest match | Decathlon Inesis 500 | game improvement | CHF 560 (CHF 60 over your budget.) | Great match (4.37) | 3 | No MyGolfSpy test score for this one yet. |
| Also close | Decathlon Inesis 900 Combo | game improvement | CHF 719.90 (CHF 219.90 over your budget.) | Great match (4.37) | 2 | No MyGolfSpy test score for this one yet. |
| Also close | Takomo 201 MKII | players' distance | approx. CHF 545 (CHF 45 over your budget.) | Good match (3.42) | 2 | You can't try this one in a shop, so we recommend checking your lie and length somewhere first. |

Reasons shown:
- Decathlon Inesis 500: "Golf Monthly suggests this type of iron for golfers at your level." / "You're early in your golf journey, so forgiveness and an easy launch will help you most." / "You told us value matters, and this is one of the best-value irons on our list."
- Decathlon Inesis 900 Combo: "You're early in your golf journey, so forgiveness and an easy launch will help you most." / "You told us value matters, and this is one of the best-value irons on our list."
- Takomo 201 MKII: "You're early in your golf journey, so forgiveness and an easy launch will help you most." / "You told us value matters, and this is one of the best-value irons on our list."

Also worth a look: Decathlon Inesis 500: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; Decathlon Inesis 900 Combo: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; Takomo 201 MKII: –

Tips: "A good set that's 2–4 years old loses extremely little, and …", "There are more options in the US, for example, Haywood.…"

### 2. 15–24, CHF 1,000–1,400, wants distance
- Answers used: level 15–24, budget CHF 1,000–1,400, priority 1 Distance. Everything else: neutral answers (see below).
- Expected (product-plan section 7): Players' distance (P790, ZXi5, JPX925, Wilson DYNAPWR)
- Result: **players' distance**. No "no match" or short-list message.

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Best match | Wilson DYNAPWR Forged 2026 | players' distance | approx. CHF 1,176 | Great match (4.29) | 3 | This price is approx. (converted from US$), so check the Swiss price before you buy. |
| Best value | Takomo 201 MKII | players' distance | approx. CHF 545 | Great match (3.86) | 3 | You can't try this one in a shop, so we recommend checking your lie and length somewhere first. |
| Also great | Callaway Apex Ai200 | players' distance | CHF 1,368 | Great match (4.24) | 2 | Prices change; we checked this one on 29 Nov 2026. |

Reasons shown:
- Wilson DYNAPWR Forged 2026: "Golf Monthly suggests this type of iron for golfers at your level." / "You picked distance, and this iron scored 8.8/10 for distance in MyGolfSpy's 2026 players' distance test." / "At your level, lots of golfers move to a more compact iron that's still forgiving."
- Takomo 201 MKII: "You picked distance, and this iron scored 8.0/10 for distance in MyGolfSpy's 2026 players' distance test." / "At your level, lots of golfers move to a more compact iron that's still forgiving." / "You put distance first, so it counted most in your result."
- Callaway Apex Ai200: "You picked distance, and this iron scored 9.5/10 for distance in MyGolfSpy's 2025 players' distance test." / "You put distance first, so it counted most in your result."

Also worth a look: Wilson DYNAPWR Forged 2026: "Also worth a look: PING i540 and Srixon ZXi5 (same type, similar price)."; Takomo 201 MKII: –; Callaway Apex Ai200: "Also worth a look: PING i540 and Srixon ZXi5 (same type, similar price)."

Tips: "There are more options in the US, for example, Haywood.…"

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
- Srixon ZXi7: "Golf Monthly suggests this type of iron for golfers at your level." / "You picked accuracy, and this iron scored 8.9/10 for accuracy in MyGolfSpy's 2026 players' iron test." / "You strike it consistently, so a more compact iron can give you extra control."
- Wilson Staff Model XB: "You picked accuracy, and this iron scored 9.5/10 for accuracy in MyGolfSpy's 2026 players' iron test." / "You strike it consistently, so a more compact iron can give you extra control." / "You put control and accuracy first, so it counted most in your result."
- Titleist T150: "You picked accuracy, and this iron scored 8.6/10 for accuracy in MyGolfSpy's 2026 players' iron test." / "You strike it consistently, so a more compact iron can give you extra control." / "You put control and accuracy first, so it counted most in your result."

Also worth a look: Srixon ZXi7: "Also worth a look: PING i240 and TaylorMade P7CB (2024) (same type, similar price)."; Wilson Staff Model XB: –; Titleist T150: "Also worth a look: PING i240 and TaylorMade P7CB (2024) (same type, similar price)."

Tips: "There are more options in the US, for example, Haywood.…"

### 4. Left-handed, under CHF 500
- Answers used: hand Left, budget Under CHF 500, level Not sure. Everything else: neutral answers (see below).
- Expected (product-plan section 7): Few options; used GI or relaxed budget, clearly explained
- Result: **game improvement**. "No match" message: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 219.90 over your budget, and a good used set could bring the price down."

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Closest match | Decathlon Inesis 500 | game improvement | CHF 560 (CHF 60 over your budget.) | Great match (3.70) | 2 | No MyGolfSpy test score for this one yet. |
| Also close | Decathlon Inesis 900 Combo | game improvement | CHF 719.90 (CHF 219.90 over your budget.) | Great match (3.70) | 2 | No MyGolfSpy test score for this one yet. |
| Also close | Takomo 201 MKII | players' distance | approx. CHF 545 (CHF 45 over your budget.) | Good match (3.54) | 2 | You can't try this one in a shop, so we recommend checking your lie and length somewhere first. |

Reasons shown:
- Decathlon Inesis 500: "It comes in your hand and is one of the closest options to your budget." / "It comes in your hand and is one of the most forgiving on our list."
- Decathlon Inesis 900 Combo: "It comes in your hand and is one of the closest options to your budget." / "It comes in your hand and is one of the most forgiving on our list."
- Takomo 201 MKII: "It comes in your hand and is one of the closest options to your budget." / "It comes in your hand and is one of the most forgiving on our list."

Also worth a look: Decathlon Inesis 500: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; Decathlon Inesis 900 Combo: "Also worth a look: Takomo 101 MKII (sold out when we checked) (same type, similar price)."; Takomo 201 MKII: –

Tips: "A good set that's 2–4 years old loses extremely little, and …", "There are more options in the US, for example, Haywood.…"

### 5. Left-handed, under CHF 500, new only, 0–5, blades
- Answers used: hand Left, budget Under CHF 500, used New only, level 0–5, priority 1 Feel, 2 Control and accuracy (Claude's stand-in for "wants blades"). Everything else: neutral answers (see below).
- Expected (product-plan section 7): Honest "no match" that says what was relaxed
- Result: **blade**. "No match" message: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF 802 over your budget, and a good used set could bring the price down."

| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |
|---|---|---|---|---|---|---|
| Closest match | Takomo 201 MKII | players' distance | approx. CHF 545 (CHF 45 over your budget.) | Worth a look (3.16) | 2 | You can't try this one in a shop, so we recommend checking your lie and length somewhere first. |
| Also close | Srixon ZXi5 | players' distance | CHF 1,302 (CHF 802 over your budget.) | Worth a look (3.19) | 2 | Prices change; we checked this one on 29 Nov 2026. |
| Also close | Srixon ZXi7 | players' cavity | CHF 1,302 (CHF 802 over your budget.) | Great match (4.17) | 3 | Prices change; we checked this one on 29 Nov 2026. |

Reasons shown:
- Takomo 201 MKII: "You picked accuracy, and this iron scored 8.8/10 for accuracy in MyGolfSpy's 2026 players' distance test." / "You put feel first, so it counted most in your result."
- Srixon ZXi5: "You picked accuracy, and this iron scored 8.8/10 for accuracy in MyGolfSpy's 2025 players' distance test." / "You put feel first, so it counted most in your result."
- Srixon ZXi7: "You picked feel, and many golfers prefer the solid feel of compact, forged-style heads like this one." / "You strike it consistently, so a more compact iron can give you extra control." / "You picked accuracy, and this iron scored 8.9/10 for accuracy in MyGolfSpy's 2026 players' iron test."

Also worth a look: Takomo 201 MKII: –; Srixon ZXi5: "Also worth a look: Mizuno JPX925 Hot Metal Pro (same type, similar price)."; Srixon ZXi7: "Also worth a look: PING i240 and TaylorMade P7CB (2024) (same type, similar price)."

Tips: "A good set that's 2–4 years old loses extremely little, and …", "You weren't sure about your usual miss and your goal, so the…", "There are more options in the US, for example, Haywood.…"

