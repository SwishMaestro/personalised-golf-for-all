/*
  scoring.js  (written by Claude, AI, 29 Nov 2026, for Leon's PP website)

  Turns the golfer's answers into the results: the iron type, 3 irons, and for each iron
  its reasons, trade-off and limitation, plus the tips that apply.
  The same file runs in the browser (window.Scoring) and in Node (require("./scoring.js")),
  so tests/coverage.js can check every possible combination of answers.

  The algorithm (CLAUDE.md section 6):
    1. FILTER: remove irons that can never fit (wrong hand, too far over budget).
    2. SCORE:  every answer adds weight to a feature; each iron's score is the weighted
               average of its 1–5 ratings (data/irons.json, made by tools/build_irons.js).
    3. RANK AND EXPLAIN: best match, best value, and an alternative from a different brand.
               Reasons come only from the sentences below, never invented.

  Sources for the rules: docs/product-plan.md section 4 (weights) and docs/results-wording.md
  (all wording and the 29 Nov rules). If Leon changes the wording doc, change WORDING below too.
*/
(function (root) {
  "use strict";

  /* =========================================================
     1. WORDING: copied EXACTLY from docs/results-wording.md (29 Nov 2026)
     ========================================================= */
  const WORDING = {
    verdict: {
      "game improvement": {
        text: "Your best fit: game-improvement irons. Their bigger heads, wider soles, and low centre of gravity help your mishits go further and get the ball up easily, which is something you might struggle with, and they carried the furthest on average in Today's Golfer's 81-iron test.",
        sources: "Covey 2025; Today's Golfer 2026; Weston 2025" },
      "players' distance": {
        text: "Your best fit: players' distance irons. You get lots of distance and some forgiveness in a sleeker head that looks phenomenal, and in Today's Golfer's test, they were more consistent than game-improvement irons.",
        sources: "Covey 2025; Weston 2025; Today's Golfer 2026" },
      "players' cavity": {
        text: "Your best fit: players' cavity-back irons. You strike it well enough to swap a bit of distance and forgiveness for more control, more feel, and tighter shots.",
        sources: "Weston 2025; Today's Golfer 2026" },
      "blade": {
        text: "Your best fit: blades. They were the most accurate and consistent irons in Today's Golfer's test, with the most feel, but also the shortest and least forgiving, so they only make sense if you strike it very consistently.",
        sources: "Today's Golfer 2026; MyGolfSpy Labs" }
    },
    reason: {
      beginner:   { text: "You're early in your golf journey, so forgiveness and an easy launch will help you most.", sources: "Weston 2025; Covey 2025" },
      mid:        { text: "At your level, lots of golfers move to a more compact iron that's still forgiving.", sources: "Covey 2025; Weston 2025" },
      good:       { text: "You strike it consistently, so a more compact iron can give you extra control.", sources: "Weston 2025; Today's Golfer 2026" },
      fat:        { text: "You said you often hit it fat, so a wider sole will help the club glide through the turf.", sources: "Summitt 2026" },
      offCentre:  { text: "You said you often miss the centre, so a high-MOI head will keep those shots straighter.", sources: "Summitt 2026; Johnson 2026" },
      tooLow:     { text: "You said your shots stay low, so a low centre of gravity will help you launch it higher.", sources: "Covey 2025; Summitt 2026" },
      tooHigh:    { text: "You said your shots fly too high, so a more compact head should bring the flight down.", sources: "Covey 2025" },
      mgsScore:   { text: "You picked [x], and this iron scored [score]/10 for [x] in MyGolfSpy's [year] [test] test.", sources: "Bishop, MyGolfSpy 2026" },   // [test] added 30 Nov
      feel:       { text: "You picked feel, and many golfers prefer the solid feel of compact, forged-style heads like this one.", sources: "Leon's view, from my research" },   // round 4: how "my interpretation" shows on the site
      looks:      { text: "You picked looks, and this iron has a sleek, players-style look.", sources: "Covey 2025" },
      value:      { text: "You told us value matters, and this is one of the best-value irons on our list.", sources: "coach; Ferguson 2026" },
      ranking:    { text: "You put [x] first, so it counted most in your result.", sources: "my design, based on the ASQ decision matrix" },
      longTerm:   { text: "Forgiving irons still help good players, so we only nudged your result a little towards control.", sources: "MyGolfSpy Labs; Saternus" },
      sliceHook:  { text: "A slice or hook usually comes from the swing, so a lesson or fitting will help more than a new iron.", sources: "Leon's view, from my research; coach" },
      // Added 29 Nov, round 2
      levelFit:   { text: "Golf Monthly suggests this type of iron for golfers at your level.", sources: "Weston 2025; Covey 2025" },
      fallbackBudget:    { text: "It comes in your hand and fits your budget.", sources: "our iron list, prices checked Nov 2026" },   // source added 10 Dec (Leon)
      fallbackForgiving: { text: "It comes in your hand and is one of the most forgiving on our list.", sources: "MyGolfSpy Labs" },
      // Added 29 Nov, round 3
      fallbackClosest:   { text: "It comes in your hand and is one of the closest options to your budget.", sources: "our iron list, prices checked Nov 2026" },   // source added 10 Dec (Leon)
      levelFitTop:       { text: "At your level, compact players' irons or blades can give you the most control.", sources: "Today's Golfer 2026" },
      // Added 10 Dec (Leon): last backups, ONLY on a card that would otherwise have 1 reason, and only when true (see recommend)
      topThree:          { text: "It scored in the top 3 of the irons that fit your answers.", sources: "Leon's scoring, from MyGolfSpy ratings and my research notes" },
      valueRule:         { text: "It's a suitable type for your game and at least CHF 100 cheaper than your Best match.", sources: "Leon's Best value rule" }
    },
    tradeOff: {
      "game improvement":  { text: "The catch: less control and feel, and the widest shots left to right in Today's Golfer's test.", sources: "Today's Golfer 2026" },
      "players' distance": { text: "The catch: a little less forgiving than game-improvement irons, and often pricier.", sources: "Covey 2025" },
      "players' cavity":   { text: "The catch: shorter and less forgiving than distance irons.", sources: "Today's Golfer 2026" },
      "blade":             { text: "The catch: the least forgiving and shortest; even good players hit more good shots with forgiving irons.", sources: "MyGolfSpy Labs" }
    },
    limitation: {
      always:      { text: "This is importantly a starting point, not a fitting. Try it before you buy, at a shop or a demo day.", sources: "Johnson 2026" },
      onlineOnly:  { text: "You can't try this one in a shop, so we recommend checking your lie and length somewhere first.", sources: "Ferguson 2026" },
      noTestScore: { text: "No MyGolfSpy test score for this one yet.", sources: "" },   // Leon, 30 Nov
      leftHanded:  { text: "Check it comes left-handed before you buy.", sources: "" },
      price:       { text: "Prices change; we checked this one on [date].", sources: "" },
      // Added 29 Nov, round 2
      approxPrice:  { text: "This price is approx. (converted from [currency]), so check the Swiss price before you buy.", sources: "" },   // [currency] = US$, € or £ (30 Nov)
      unknownPrice: { text: "We couldn't find a Swiss price for this one yet, so check it in a shop.", sources: "" },
      soldOut:      { text: "It was sold out when we checked (29 Nov 2026), so check it's back in stock.", sources: "" }
    },
    tip: {
      usedLessons: { text: "A good set that's 2–4 years old loses extremely little, and the money you save could go on a few lessons which go a very long way, especially when starting out.", sources: "Johnson & Stachura 2019; coach" },
      flex:        { text: "Your speed suggests a [flex] shaft as a starting point. The chart is for drivers and brands differ, so confirm it at a fitting. Flex changes launch and direction, not your speed.", sources: "MyGolfSpy; GOLF.com 2020; MacKenzie & Sprigings 2009" },
      lie:         { text: "Ask the shop for a lie check: in one test, the right lie puts shots about 5 yards closer together.", sources: "PING; Saternus" },
      notSure:     { text: "You weren't sure about [x], so it didn't change your results. A lesson or fitting can tell you.", sources: "" },
      // Leon, 30 Nov: all "Not sure" answers in ONE sentence when there are 2 or more
      notSureMany: { text: "You weren't sure about [x], so they didn't change your results. A lesson or fitting can tell you.", sources: "" },
      outsideEurope: { text: "There are more options in the US, for example, Haywood.", sources: "" }
    },
    alsoLook: "Also worth a look: [model] and [model] (same type, similar price).",
    alsoLookOne: "Also worth a look: [model] (same type, similar price).",   // when only 1 similar iron exists (Leon, 29 Nov)
    overBudget: "CHF [x] over your budget.",
    noMatch: "Nothing matched every answer, so here are the 3 closest irons. They're up to CHF [x] over your budget, and a good used set could bring the price down.",
    // Round 3: when only 1 or 2 new sets fit the budget. "(s)" is filled in to match the number.
    shortList: { text: "Only [n] new [sets] [fit] your budget, so we've added the closest [ones] above it. A good used set could also bring the price down.",
                 sources: "Johnson & Stachura 2019; coach" },
    matchWords: { great: "Great match", good: "Good match", worth: "Worth a look" },
    cardLabels: { bestMatch: "Best match", bestValue: "Best value", closeSecond: "Close second", alsoGreat: "Also great" },
    noMatchLabels: { bestMatch: "Closest match", bestValue: "Closest value", closeSecond: "Also close", alsoGreat: "Also close" },   // round 4; Close second 30 Nov
    // What the 3 labels mean, shown with the cards (not in a "Nothing matched" result). Leon, 30 Nov.
    labelLine: "Best match: the best fit for your answers. Best value: the cheapest iron that still suits you. Also great: a strong option from another brand.",
    // When card 2 is "Close second" (DRAFT by Claude, 30 Nov: Leon to edit)
    labelLineClose: "Best match: the best fit for your answers, and already the best value. Close second: your next-best fit. Also great: a strong option from another brand.",
    // "Not sure" names (results-wording.md, Added 29 Nov), by question id
    notSureNames: { budget: "your budget", used: "used irons", level: "your level", miss: "your usual miss",
                    flight: "your ball flight", priority: "what matters most", goal: "your goal" },
    // "Your next steps" box (DRAFT by Leon, 5 Dec, from tester feedback; Leon will edit).
    // [best] = the Best match, [other] = the Also great iron, [type] = the verdict type (see TYPE_NAMES).
    nextStep: {
      tryBoth:      { text: "Try the [best] and the [other] side by side at a shop or demo day before you buy.", sources: "Johnson 2026" },
      // [second] = the iron on card 2 (Leon, 5 Dec, round 2)
      hitNext:      { text: "Hit the [best] next to the [second] before deciding.", sources: "Johnson 2026" },
      noMatch:      { text: "Look at a used set of [type], or a slightly bigger budget.", sources: "Johnson & Stachura 2019" },
      // Round 2 (Leon, 5 Dec, after the source check): fitting, beginner, slice/hook and not-sure lines replaced
      fitting:      { text: "Book a fitting and ask for a lie check: in one test, the right lie put shots about 5 yards closer together.", sources: "PING; Saternus" },
      beginnerFit:  { text: "A fitting is an option, not a must: a demo day where you can hit a few irons is a good first step.", sources: "Johnson 2026" },   // round 3 (Leon, 5 Dec)
      usedSet:      { text: "Look for a 2–4 year old used [best] or similar, and spend the savings on lessons.", sources: "Johnson & Stachura 2019; coach" },
      onlineOnly:   { text: "Check your lie and length in a shop before ordering online.", sources: "Ferguson 2026" },
      // sliceHook: the approved reason, exactly (set just below this list, so the two can never differ)
      notSure:      { text: "You weren't sure about [x]: a lesson or fitting can tell you, then redo this quiz.", sources: "" },   // [x] = the same names as the "Not sure" tip
      // SUGGESTION (Claude, 5 Dec, Leon to approve): only when no other step applies, so every result has
      // at least 2 steps. The wording is Leon's existing lie tip (tip.lie above).
      lieCheck:     { text: "Ask the shop for a lie check: in one test, the right lie puts shots about 5 yards closer together.", sources: "PING; Saternus" }
    },
    // The small line under the "Your next steps" box (Leon, 5 Dec)
    startingPoint: { text: "This is a starting point, not a fitting.", sources: "Johnson 2026" }
  };
  // The slice/hook step uses the approved slice/hook reason exactly (Leon, 5 Dec, round 2)
  WORDING.nextStep.sliceHook = WORDING.reason.sliceHook;
  // The verdict type as written in "a used set of [type]" (Claude's wording, from the verdict sentences above)
  const TYPE_NAMES = { "game improvement": "game-improvement irons", "players' distance": "players' distance irons",
                       "players' cavity": "players' cavity-back irons", "blade": "blades" };

  /* =========================================================
     2. SETTINGS (Leon's decisions, product-plan section 4 and results-wording.md 29 Nov)
     ========================================================= */
  const FEATURES = ["forgiveness", "distance", "accuracy", "launch", "feel", "value"];
  const BUDGET_LIMITS = { "under-500": 500, "500-1000": 1000, "1000-1400": 1400 };   // others: no upper limit
  const BUDGET_ALLOWANCE = 150;        // up to CHF 150 over is allowed, and said on the card
  // Budget band for the Best match: lower edge up to upper edge + CHF 150 (Leon, 29 Nov, round 2)
  const BUDGET_BANDS = { "under-500": [0, 500], "500-1000": [500, 1000], "1000-1400": [1000, 1400], "over-1400": [1400, Infinity] };

  // LEVEL FIT (Leon, 29 Nov, round 2; research-notes.md: Weston 2025, Covey 2025).
  // An extra feature that only the level answer controls: the type research suggests first = 5,
  // the second choice = 3, any other type = 1 (the 5 / 3 / 1 steps are Claude's suggestion).
  const LEVEL_FIT = {
    "beginner": { "game improvement": 5 },
    "25-plus":  { "game improvement": 5 },
    "15-24":    { "players' distance": 5, "game improvement": 3 },
    "6-14":     { "players' cavity": 5, "players' distance": 3 },
    "0-5":      { "players' cavity": 5, "blade": 5, "players' distance": 3 }
  };
  // How strongly level fit counts (see the build log and coverage report for why this number)
  const SETTINGS = { levelFitWeight: 3 };
  const GREAT = 0.90, GOOD = 0.75;     // within 10% / 25% of the best score
  const SIMILAR_PRICE = 300;           // "Also worth a look": same type, within CHF 300
  const VALUE_SAVING = 100;            // "Best value" must be at least CHF 100 cheaper than the Best match (30 Nov)
  const RANK_POINTS = [3, 2, 1];       // question 8: 1st +3, 2nd +2, 3rd +1
  // Question 8 answers -> the feature they boost ("How it looks" boosts feel, "Price" boosts value)
  const PRIORITY_FEATURE = { distance: "distance", forgiveness: "forgiveness", accuracy: "accuracy",
                             feel: "feel", looks: "feel", price: "value" };
  // Question 8 answers as written in "You put [x] first" (the option labels, in lower case)
  const PRIORITY_WORDS = { distance: "distance", forgiveness: "forgiveness", accuracy: "control and accuracy",
                           feel: "feel", looks: "how it looks", price: "price" };

  /* =========================================================
     3. WEIGHTS: how much each feature matters to this golfer (product-plan section 4)
     ========================================================= */
  function weightsFor(a) {
    // All start at 1, except value: price only counts when the golfer says it matters (Leon, 29 Nov, round 2)
    const w = { forgiveness: 1, distance: 1, accuracy: 1, launch: 1, feel: 1, value: 0 };
    // Level
    if (a.level === "beginner" || a.level === "25-plus") { w.forgiveness += 3; w.launch += 2; }
    if (a.level === "15-24") { w.forgiveness += 2; w.distance += 1; }
    if (a.level === "6-14")  { w.accuracy += 1; w.distance += 1; w.forgiveness += 1; }
    if (a.level === "0-5")   { w.accuracy += 2; w.feel += 2; }
    // Usual miss: fat, thin or off-centre -> forgiveness
    if (a.miss === "fat" || a.miss === "thin" || a.miss === "toe-heel") w.forgiveness += 2;
    // Ball flight too low -> launch
    if (a.flight === "too-low") w.launch += 2;
    // What matters most (ranked): 1st +3, 2nd +2, 3rd +1. "Not sure" changes nothing.
    rankedChoices(a).forEach(function (choice, i) { w[PRIORITY_FEATURE[choice]] += RANK_POINTS[i]; });
    // Plays a few times a year -> value
    if (a.play === "few-times") w.value += 3;
    // Open to used irons -> value +1 (product-plan section 3, question 3)
    if (a.used === "open-to-used") w.value += 1;
    // Budget "Not sure yet" -> value +2 (Leon, 30 Nov)
    if (a.budget === "not-sure") w.value += 2;
    // Long-term goal -> accuracy
    if (a.goal === "long-term") w.accuracy += 1;
    // Level fit: only when the level is known
    w.levelFit = LEVEL_FIT[a.level] ? SETTINGS.levelFitWeight : 0;
    return w;
  }

  // Level fit rating for this iron's type: 5 (first choice), 3 (second choice) or 1 (other)
  function levelFitRating(iron, a) {
    const fit = LEVEL_FIT[a.level];
    return fit ? (fit[iron.type] || 1) : 1;
  }

  // Question 8 as a clean list of real choices (no "Not sure")
  function rankedChoices(a) {
    return Array.isArray(a.priority) ? a.priority.filter(function (p) { return p in PRIORITY_FEATURE; }) : [];
  }

  // Weighted average of the iron's 1–5 ratings (plus level fit): always between 1 and 5
  function scoreIron(iron, w, a) {
    let total = w.levelFit * levelFitRating(iron, a), weights = w.levelFit;
    FEATURES.forEach(function (f) { total += w[f] * iron.ratings[f]; weights += w[f]; });
    return total / weights;
  }

  /* =========================================================
     4. FILTER: hand and budget (Leon, 29 Nov, round 2)
     ========================================================= */
  // Never the wrong hand. Right-handed: every iron on the list is made right-handed.
  function handOk(iron, a) {
    return a.hand !== "left" || iron.leftHanded !== "no";
  }
  // Left-handed availability confirmed (right-handed golfers: always)
  function handConfirmed(iron, a) {
    return a.hand !== "left" || iron.leftHanded === "yes";
  }

  // Did the golfer give a budget with an upper limit? ("Over 1,400", "No limit", "Not sure yet" = no)
  function hasBudget(a) { return BUDGET_LIMITS[a.budget] !== undefined; }

  // How far over the golfer's budget this iron is (0 if within budget, no limit, or price unknown)
  function overBudget(iron, a) {
    if (!hasBudget(a) || iron.priceUnknown) return 0;
    return Math.max(0, iron.priceCHF - BUDGET_LIMITS[a.budget]);
  }

  // Budget filter: with a budget, irons with "Price to check" are left out, and the rest may be
  // up to `allowance` over. Without a budget, every iron passes.
  function budgetOk(c, a, allowance) {
    if (!hasBudget(a)) return true;
    return !c.iron.priceUnknown && c.over <= allowance;
  }

  // Inside the golfer's budget band (for the Best match): lower edge up to upper edge + CHF 150
  function inBand(c, a) {
    const band = BUDGET_BANDS[a.budget];
    if (!band) return true;                 // no band: "No limit" or "Not sure yet"
    return !c.iron.priceUnknown && c.iron.priceCHF >= band[0] && c.iron.priceCHF <= band[1] + BUDGET_ALLOWANCE;
  }

  /* =========================================================
     5. RECOMMEND: the whole result for one set of answers
     ========================================================= */
  // "Plus (+) handicap" (Leon, 5 Dec) uses exactly the same rules as 0–5: level fit, weights and reasons
  // (research-notes.md, "golfers under 5"). So the scoring sees "0-5"; the scorecard still shows "Plus (+) handicap".
  function sameRules(answers) {
    return answers.level === "plus" ? Object.assign({}, answers, { level: "0-5" }) : answers;
  }

  function recommend(answers, irons) {
    const a = sameRules(answers);
    const w = weightsFor(a);

    // Score every iron in the golfer's hand. Sold-out irons never go on a card (round 4);
    // they can only be named in "Also worth a look" (see lookPool below).
    const scoredAll = irons.filter(function (iron) { return handOk(iron, a); })
      .map(function (iron) { return { iron: iron, score: scoreIron(iron, w, a), over: overBudget(iron, a) }; });
    const scored = scoredAll.filter(function (c) { return !c.iron.soldOut; });
    const confirmed = scored.filter(function (c) { return handConfirmed(c.iron, a); });
    const within = function (list, allowance) { return list.filter(function (c) { return budgetOk(c, a, allowance); }); };

    // 1. Confirmed hand, within budget (+ CHF 150)
    let pool = within(confirmed, BUDGET_ALLOWANCE);
    // 2. Left-handers: irons with unknown left-handed availability only fill in when fewer than 3 confirmed pass
    if (pool.length < 3) pool = within(scored, BUDGET_ALLOWANCE);
    // 3. Still fewer than 3: "No match". Relax the budget (never the hand) just enough for 3 irons,
    //    confirmed left-handed irons first (results-wording.md, No match rules).
    //    How many new sets really fit (at or under the budget itself) decides the message (round 3):
    //    0 = "Nothing matched…", 1 or 2 = "Only [n] new set(s) fit your budget…".
    let shortOfIrons = false, fitCount = 0, allowanceUsed = BUDGET_ALLOWANCE;
    if (pool.length < 3) {
      shortOfIrons = true;
      const knownPrice = function (list) { return list.filter(function (c) { return !c.iron.priceUnknown; }); };
      let base = knownPrice(confirmed);
      if (base.length < 3) base = knownPrice(scored);
      fitCount = base.filter(function (c) { return c.over === 0; }).length;
      // Round 4 (b): when 0 sets fit, relax the budget until 3 irons that are at least a Good match fit
      // (compared with the best iron on the list in the golfer's hand). With 1 or 2 fitting: the 3 closest by price.
      const top = Math.max.apply(null, scored.map(function (c) { return c.score; }));
      const goodOnes = base.filter(function (c) { return c.score / top >= GOOD; });
      const relaxList = (fitCount === 0 && goodOnes.length >= 3) ? goodOnes : base;
      const overs = relaxList.map(function (c) { return c.over; }).sort(function (x, y) { return x - y; });
      allowanceUsed = overs[Math.min(2, overs.length - 1)];
      pool = base.filter(function (c) { return c.over <= allowanceUsed; });
    }

    // Rank: highest score first. Ties: cheaper first (unknown price last), then A–Z, so results never depend on list order.
    const byScore = function (x, y) {
      return (y.score - x.score) || (priceForSort(x.iron) - priceForSort(y.iron)) || x.iron.name.localeCompare(y.iron.name);
    };
    pool.sort(byScore);
    // "Also worth a look" may also name sold-out irons that pass the same budget check (round 4)
    const lookPool = pool.concat(scoredAll.filter(function (c) { return c.iron.soldOut && budgetOk(c, a, allowanceUsed); })).sort(byScore);

    // Best match: the best-scoring iron inside the golfer's budget band; only if none, a cheaper one
    const best = pool.find(function (c) { return inBand(c, a); }) || pool[0];

    // Match words compare with the best match. In a "No match" or short-list result they compare with
    // the best iron on the whole list in the golfer's hand instead, so a poor fit is never "Great" (round 3).
    const reference = shortOfIrons ? Math.max.apply(null, scored.map(function (c) { return c.score; })) : best.score;
    const matchLevel = function (c) {
      const ratio = c.score / reference;
      return ratio >= GREAT ? "great" : ratio >= GOOD ? "good" : "worth";
    };

    // Best value (Leon, 30 Nov): the cheapest iron of a suitable type (the verdict type first, then the
    // second type from level fit) that is at least a Good match AND at least CHF 100 cheaper than the
    // Best match. If there is none, card 2 is the "Close second": the next-best score, suitable type first.
    const secondTypes = Object.keys(LEVEL_FIT[a.level] || {}).filter(function (t) { return LEVEL_FIT[a.level][t] === 3; });
    const suitableTypes = [best.iron.type].concat(secondTypes);
    const rest = pool.filter(function (c) { return c !== best; });
    const isSuitable = function (c) { return suitableTypes.indexOf(c.iron.type) !== -1; };
    const byPrice = function (x, y) { return (x.iron.priceCHF - y.iron.priceCHF) || (y.score - x.score); };
    const good = function (c) { return matchLevel(c) !== "worth"; };
    const cheaperEnough = function (c) {
      return !c.iron.priceUnknown && !best.iron.priceUnknown && c.iron.priceCHF <= best.iron.priceCHF - VALUE_SAVING;
    };
    const ofType = function (types) {
      return rest.filter(function (c) { return types.indexOf(c.iron.type) !== -1 && good(c) && cheaperEnough(c); }).sort(byPrice);
    };
    let value = ofType([best.iron.type])[0] || ofType(secondTypes)[0];
    let secondSlot = "bestValue";
    if (!value) {
      secondSlot = "closeSecond";
      value = rest.find(isSuitable) || rest[0];   // rest is sorted best score first
    }

    // Also great: the best-scoring iron left from a different brand than the best match
    const left = pool.filter(function (c) { return c !== best && c !== value; });
    const other = left.find(function (c) { return c.iron.brand !== best.iron.brand; }) || left[0];

    const picks = [
      { slot: "bestMatch", c: best },
      { slot: secondSlot, c: value },
      { slot: "alsoGreat", c: other }
    ].filter(function (p) { return p.c; });
    const chosenIds = picks.map(function (p) { return p.c.iron.id; });

    const cards = picks.map(function (p) {
      const iron = p.c.iron;
      const similar = alsoLookFor(iron, lookPool, chosenIds);
      return {
        slot: p.slot,
        label: (shortOfIrons && fitCount === 0 ? WORDING.noMatchLabels : WORDING.cardLabels)[p.slot],
        iron: iron,
        score: p.c.score,
        match: { level: matchLevel(p.c), words: WORDING.matchWords[matchLevel(p.c)] },
        overBudget: p.c.over > 0 ? fill(WORDING.overBudget, { x: formatChf(p.c.over) }) : null,
        reasons: reasonsFor(iron, a, p.slot, []),
        tradeOff: WORDING.tradeOff[iron.type],
        limitation: limitationFor(iron),
        // Always shown to left-handed golfers when it isn't confirmed (Leon, 29 Nov, round 2)
        leftHandedCheck: (a.hand === "left" && iron.leftHanded === "unknown") ? WORDING.limitation.leftHanded : null,
        alsoLookIrons: similar,
        alsoLook: alsoLookText(similar)
      };
    });

    const maxOver = Math.max.apply(null, cards.map(function (c) { return overBudget(c.iron, a); }));
    // The iron type shown: the type of the Best match. In a "Nothing matched" result: the type of the
    // best iron on the whole list in the golfer's hand, because the cards are only the closest by budget (30 Nov).
    const nothingMatched = shortOfIrons && fitCount === 0;
    const topOverall = scored.slice().sort(byScore)[0];
    const verdictType = nothingMatched ? topOverall.iron.type : best.iron.type;
    const nextSteps = nextStepsFor(a, cards, nothingMatched, secondSlot === "closeSecond", verdictType);
    // When the slice/hook step shows, the same sentence is not repeated as a reason on the cards (Leon, 5 Dec, round 3).
    // Exception (Claude, Leon to check): a card keeps it if leaving it out would drop the card below 2 reasons.
    if (nextSteps.some(function (s) { return s.key === "sliceHook"; })) {
      cards.forEach(function (card) {
        const without = reasonsFor(card.iron, a, card.slot, ["sliceHook"]);
        if (without.length >= Math.min(2, card.reasons.length)) card.reasons = without;
      });
    }
    // LAST BACKUP REASON (Leon, 10 Dec): only on a card that still has 1 reason, and only when the sentence is true.
    //  - Best value card: "suitable type … at least CHF 100 cheaper than your Best match" is always true by the
    //    Best value rule; left out in a "Nothing matched" result, where card 1 is called "Closest match", not "Best match".
    //  - Any other card: "top 3 of the irons that fit your answers" only if it really is in the top 3 of the
    //    pool (the irons left after the filter, sorted best score first); left out in a "Nothing matched" or
    //    short-list result, because there the pool also holds irons over the budget.
    cards.forEach(function (card) {
      if (card.reasons.length !== 1) return;
      const R = WORDING.reason;
      if (card.slot === "bestValue") {
        if (!nothingMatched) card.reasons.push({ text: R.valueRule.text, sources: R.valueRule.sources });
      } else if (!shortOfIrons) {
        const rank = pool.findIndex(function (c) { return c.iron.id === card.iron.id; }) + 1;
        if (rank >= 1 && rank <= 3) card.reasons.push({ text: R.topThree.text, sources: R.topThree.sources });
      }
    });
    return {
      verdict: Object.assign({ type: verdictType }, WORDING.verdict[verdictType]),
      labelLine: nothingMatched ? null : (secondSlot === "closeSecond" ? WORDING.labelLineClose : WORDING.labelLine),   // what the 3 labels mean
      nextSteps: nextSteps,
      startingPoint: WORDING.startingPoint,                     // one small line under "Your next steps"
      noMatch: !shortOfIrons ? null : fitCount === 0 ?
        { kind: "noMatch", text: fill(WORDING.noMatch, { x: formatChf(maxOver) }), sources: "" } :
        { kind: "shortList", sources: WORDING.shortList.sources,
          text: fill(WORDING.shortList.text, { n: fitCount, sets: fitCount === 1 ? "set" : "sets", fit: fitCount === 1 ? "fits" : "fit",
                                               ones: 3 - fitCount === 1 ? "one" : "ones" }) },
      cards: cards,
      // "Good to know" leaves out a tip when a next step already says it (used set, not sure: Leon, 5 Dec)
      tips: tipsFor(a).filter(function (tip) {
        return !tip.key || !nextSteps.some(function (s) { return s.key === tip.key; });
      }).map(function (tip) { return { text: tip.text, sources: tip.sources }; }),
      closeSecond: secondSlot === "closeSecond",                // for the coverage report only
      suitableTypes: suitableTypes,                             // for the coverage report only
      poolIds: pool.map(function (c) { return c.iron.id; }),    // for the coverage report only (checks the "top 3" backup reason)
      weights: w                                                // for the coverage report only
    };
  }

  function priceForSort(iron) { return iron.priceUnknown ? Infinity : iron.priceCHF; }

  /* =========================================================
     6. REASONS: only from the wording, only when they are true for THIS iron
     Rule (Leon, 29 Nov): reasons that describe the iron only show when that iron's rating for
     the feature is 4 or more; "sleek look" only on players' distance, players' cavity and blades;
     "best value" only on the Best value card or irons with value 4+.
     Order: level fit (Best match only), what the golfer ranked first, then level, miss, flight,
     other ranked choices, the rest. At most 3; if fewer than 2, the fallback reason (round 2).
     ========================================================= */
  // skip: reason keys to leave out (e.g. ["sliceHook"] when the same sentence is already a next step)
  function reasonsFor(iron, a, slot, skip) {
    const out = reasonList(iron, a, slot, skip || []).slice(0, 3);
    // Fewer than 2 reasons: add fallback sentences that are true, up to 2 reasons in total (round 4)
    fallbackReasons(iron, a).forEach(function (f) { if (out.length < 2) out.push(f); });
    return out;
  }

  // Fallback reasons (results-wording.md, rounds 2–3): each only when every part of it is true
  function fallbackReasons(iron, a) {
    if (!handConfirmed(iron, a)) return [];                         // "comes in your hand": confirmed only
    const list = [];
    if (a.budget !== "not-sure") {
      if (hasBudget(a) && !iron.priceUnknown && overBudget(iron, a) > 0) list.push(WORDING.reason.fallbackClosest);
      else if (!hasBudget(a) || (!iron.priceUnknown && overBudget(iron, a) === 0)) list.push(WORDING.reason.fallbackBudget);
    }
    if (iron.ratings.forgiveness >= 4) list.push(WORDING.reason.fallbackForgiving);
    return list;
  }

  function reasonList(iron, a, slot, skip) {
    const r = iron.ratings;
    const out = [];
    const add = function (item, values) {
      if (skip.indexOf(item.key) !== -1) return;                           // already said as a next step
      if (out.some(function (o) { return o.key === item.key; })) return;   // never the same sentence twice
      out.push({ key: item.key, text: fill(item.text, values || {}), sources: item.sources });
    };
    const reason = function (key) { return Object.assign({ key: key }, WORDING.reason[key]); };
    const valueTrue = slot === "bestValue" || r.value >= 4;
    const compact = iron.type !== "game improvement";

    // One reason for a question 8 choice, if it is true for this iron
    function priorityReason(choice) {
      if (choice === "distance" || choice === "forgiveness" || choice === "accuracy") {
        if (iron.mgs && iron.mgsTest) add(Object.assign(reason("mgsScore"), { key: "mgs-" + choice }),
          { x: choice, score: formatScore(iron.mgs[choice]), year: iron.mgs.year, test: iron.mgsTest });
      }
      if (choice === "feel" && r.feel >= 4) add(reason("feel"));
      if (choice === "looks" && compact) add(reason("looks"));
      if (choice === "price" && valueTrue) add(reason("value"));
    }

    // Level fit: on the Best match, when its type is the one research suggests FIRST for this level.
    // 0–5 golfers get their own line (round 3): Weston (Golf Monthly) only covers 10, 20 and 30 handicaps.
    const fit = LEVEL_FIT[a.level];
    if (slot === "bestMatch" && fit && fit[iron.type] === 5) add(reason(a.level === "0-5" ? "levelFitTop" : "levelFit"));

    const choices = rankedChoices(a);
    if (choices[0]) priorityReason(choices[0]);

    if ((a.level === "beginner" || a.level === "25-plus") && r.forgiveness >= 4) add(reason("beginner"));
    if (a.level === "15-24" && compact && r.forgiveness >= 4) add(reason("mid"));
    if ((a.level === "6-14" || a.level === "0-5") && r.accuracy >= 4) add(reason("good"));

    if (a.miss === "fat" && r.forgiveness >= 4) add(reason("fat"));
    if ((a.miss === "thin" || a.miss === "toe-heel") && r.forgiveness >= 4) add(reason("offCentre"));
    if (a.flight === "too-low" && r.launch >= 4) add(reason("tooLow"));
    if (a.flight === "too-high" && compact) add(reason("tooHigh"));

    choices.slice(1).forEach(priorityReason);
    if (a.play === "few-times" && valueTrue) add(reason("value"));
    if (choices[0]) add(reason("ranking"), { x: PRIORITY_WORDS[choices[0]] });
    if (a.goal === "long-term") add(reason("longTerm"));
    if (a.miss === "slice-hook") add(reason("sliceHook"));

    return out.map(function (o) { return { text: o.text, sources: o.sources }; });
  }

  /* =========================================================
     7. ONE LIMITATION PER CARD, the most specific first:
        sold out, online only, no test score (Leon's order: online, then no test score),
        then unknown price, approx. price, and finally the price-date line.
        Sold out first and the place of the two price lines: Claude's suggestion (29 Nov, round 2).
        The left-handed check is separate: always shown to left-handed golfers (see recommend).
     ========================================================= */
  function limitationFor(iron) {
    const L = WORDING.limitation;
    if (iron.soldOut) return L.soldOut;
    if (iron.onlineOnly) return L.onlineOnly;
    if (iron.noTestScore) return L.noTestScore;
    if (iron.priceUnknown) return L.unknownPrice;
    if (iron.priceApprox) return { text: fill(L.approxPrice.text, { currency: iron.priceCurrency || "US$" }), sources: L.approxPrice.sources };
    if (iron.priceChecked && /^\d{1,2} \w+ \d{4}$/.test(iron.priceChecked)) {
      return { text: fill(L.price.text, { date: iron.priceChecked }), sources: L.price.sources };
    }
    return null;   // reported by tests/coverage.js
  }

  /* "Also worth a look": 1 or 2 more irons of the same type within CHF 300, not already shown.
     Returns the irons (for the coverage report); the card shows alsoLookText() of them. */
  function alsoLookFor(iron, pool, chosenIds) {
    if (iron.priceUnknown) return [];
    return pool.filter(function (c) {
      return c.iron.type === iron.type && !c.iron.priceUnknown && chosenIds.indexOf(c.iron.id) === -1 &&
             Math.abs(c.iron.priceCHF - iron.priceCHF) <= SIMILAR_PRICE;
    }).slice(0, 2).map(function (c) { return c.iron; });   // pool is already sorted best score first
  }
  function alsoLookText(similar) {
    // Sold-out irons are named with "(sold out when we checked)" (round 4)
    const name = function (i) { return i.name + (i.soldOut ? " (sold out when we checked)" : ""); };
    if (similar.length === 0) return null;
    if (similar.length === 1) return WORDING.alsoLookOne.replace("[model]", name(similar[0]));
    return WORDING.alsoLook.replace("[model]", name(similar[0])).replace("[model]", name(similar[1]));
  }

  /* =========================================================
     8. TIPS: only the ones that apply (results-wording.md, Tips)
     ========================================================= */
  function tipsFor(a) {
    const T = WORDING.tip;
    const tips = [];
    if (a.budget === "under-500" || a.play === "few-times" || a.used === "open-to-used") tips.push(Object.assign({ key: "usedSet" }, T.usedLessons));
    const m = (a.measurements && a.measurements !== "skipped") ? a.measurements : {};
    if (m.driverSpeedMph) tips.push({ text: fill(T.flex.text, { flex: flexFor(m.driverSpeedMph) }), sources: T.flex.sources });
    if (m.heightCm || m.wristToFloorCm) tips.push(T.lie);
    // "Not sure" answers: one sentence for all of them, e.g. "used irons, your usual miss and your goal"
    const unsure = unsureNames(a);
    if (unsure.length === 1) tips.push({ key: "notSure", text: fill(T.notSure.text, { x: unsure[0] }), sources: T.notSure.sources });
    if (unsure.length > 1) tips.push({ key: "notSure", text: fill(T.notSureMany.text, { x: listText(unsure) }), sources: T.notSureMany.sources });
    tips.push(T.outsideEurope);
    return tips;
  }

  /* =========================================================
     8b. YOUR NEXT STEPS (Leon, 5 Dec, from tester feedback; round 2 after the source check): 2–3 numbered steps.
     Step 1 is always about the match:
       Nothing matched -> noMatch; Best match not a Great match, or card 2 is a Close second -> hitNext
       (the Best match next to the card 2 iron); otherwise -> tryBoth (the Best match and the Also great).
     Then, in this order (most specific first: the order is Claude's suggestion, Leon to check), max 3 in total:
       online only (Best match) -> onlineOnly; slice or hook -> sliceHook; 0–5, Plus or "Seriously trying
       to improve" -> fitting; Beginner or 25+ -> beginnerFit; under CHF 500, open to used or a few times
       a year -> usedSet; 2+ "Not sure" answers -> notSure.
     No duplicates (Claude's rules, Leon to check):
       - only ONE "lesson or fitting" step (sliceHook or notSure: both end in "a lesson or fitting");
       - only ONE "get fitted" step: Beginner or 25+ get beginnerFit, never fitting as well
         (a beginner who is "Seriously trying to improve" would otherwise be told twice);
       - after noMatch ("a used set of…"), usedSet is not added.
     If only 1 step applies, lieCheck is added (SUGGESTION, see WORDING.nextStep). It can never show with
     fitting (Leon, round 2): fitting already says "ask for a lie check", and it is checked again below.
     ========================================================= */
  function nextStepsFor(a, cards, nothingMatched, closeSecond, verdictType) {
    const S = WORDING.nextStep;
    const best = cards[0], second = cards[1] || cards[0], other = cards[cards.length - 1];
    const step = function (key, values) { return { key: key, text: fill(S[key].text, values || {}), sources: S[key].sources }; };
    const steps = [];
    const has = function (key) { return steps.some(function (s) { return s.key === key; }); };

    // Step 1: by match
    if (nothingMatched) steps.push(step("noMatch", { type: TYPE_NAMES[verdictType] }));
    else if (best.match.level !== "great" || closeSecond) steps.push(step("hitNext", { best: best.iron.name, second: second.iron.name }));
    else steps.push(step("tryBoth", { best: best.iron.name, other: other.iron.name }));

    // The other steps, most specific first
    const beginner = a.level === "beginner" || a.level === "25-plus";
    const unsure = unsureNames(a);
    const candidates = [
      best.iron.onlineOnly && "onlineOnly",
      a.miss === "slice-hook" && "sliceHook",
      !beginner && (a.level === "0-5" || a.play === "improving") && "fitting",
      beginner && "beginnerFit",
      !nothingMatched && (a.budget === "under-500" || a.used === "open-to-used" || a.play === "few-times") && "usedSet",
      unsure.length >= 2 && "notSure"
    ].filter(Boolean);
    candidates.forEach(function (key) {
      if (steps.length >= 3) return;
      if (key === "notSure" && has("sliceHook")) return;   // one "lesson or fitting" step only
      steps.push(step(key, { best: best.iron.name, x: listText(unsure) }));
    });
    if (steps.length < 2 && !has("fitting")) steps.push(step("lieCheck"));
    return steps.map(function (s) { return { key: s.key, text: s.text, sources: s.sources }; });
  }

  // The "Not sure" answers, as names: e.g. ["your budget", "your goal"] (used by the tip and the next step)
  function unsureNames(a) {
    return Object.keys(WORDING.notSureNames).filter(function (id) {
      const v = a[id];
      return id === "priority" ? (Array.isArray(v) && v[0] === "not-sure") : v === "not-sure";
    }).map(function (id) { return WORDING.notSureNames[id]; });
  }
  // ["a", "b", "c"] -> "a, b and c"
  function listText(names) {
    return names.length < 2 ? (names[0] || "") : names.slice(0, -1).join(", ") + " and " + names[names.length - 1];
  }

  // Flex chart (results-wording.md): Ladies under 72 mph, Senior 72–83, Regular 84–96, Stiff 97–104, X-Stiff 105+
  function flexFor(mph) {
    if (mph < 72) return "Ladies";
    if (mph < 84) return "Senior";
    if (mph < 97) return "Regular";
    if (mph < 105) return "Stiff";
    return "X-Stiff";
  }

  /* =========================================================
     9. SMALL HELPERS
     ========================================================= */
  // Replaces [x], [score], [date] ... in a sentence ("[x]" can appear twice)
  function fill(text, values) {
    return text.replace(/\[(\w+)\]/g, function (all, key) { return key in values ? String(values[key]) : all; });
  }
  // 1050 -> "1,050"; 719.9 -> "719.90"
  function formatChf(n) {
    const fixed = Number.isInteger(n) ? String(n) : n.toFixed(2);
    return fixed.replace(/\B(?=(\d{3})+(?!\d))/, ",");
  }
  // 9 -> "9.0", 10 -> "10", 8.65 -> "8.65"
  function formatScore(n) { return n === 10 ? "10" : Number.isInteger(n) ? n.toFixed(1) : String(n); }

  // SETTINGS is shared so tests/coverage.js can try other level-fit weights
  // reasonsFor is shared so tests/coverage.js can compare the cards with and without the slice/hook reason
  const Scoring = { recommend: recommend, weightsFor: weightsFor, scoreIron: scoreIron, formatChf: formatChf, reasonsFor: reasonsFor,
                    WORDING: WORDING, SETTINGS: SETTINGS, LEVEL_FIT: LEVEL_FIT };
  if (typeof module !== "undefined" && module.exports) module.exports = Scoring;   // Node
  else root.Scoring = Scoring;                                                       // browser
})(this);
