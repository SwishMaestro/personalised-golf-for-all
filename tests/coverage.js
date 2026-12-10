/*
  coverage.js  (written by Claude, AI, 29 Nov 2026, for Leon's PP website)

  Runs EVERY combination of answers through scoring.js and checks the results:
    - every combination gives 3 different irons
    - never the wrong hand
    - no NaN, no errors, no unfilled [x] in any sentence
    - every card has 2+ reasons, 1 trade-off and 1 limitation
  Question 10 (measurements) is skipped for all combinations; a few extra runs check the tips.
  Then it writes docs/coverage-report.md: totals, how often each iron appears in a top 3,
  and Leon's 5 test profiles (docs/product-plan.md section 7).

  Run from the website folder:   node tests/coverage.js
*/
const fs = require("fs");
const path = require("path");
const Scoring = require("../scoring.js");
const irons = require("../data/irons.json");

const OPTIONS = {
  hand: ["right", "left"],
  budget: ["under-500", "500-1000", "1000-1400", "over-1400", "no-limit", "not-sure"],
  used: ["new-only", "open-to-used", "not-sure"],
  level: ["beginner", "25-plus", "15-24", "6-14", "0-5", "plus", "not-sure"],   // "plus" added 5 Dec
  play: ["few-times", "regularly", "improving"],
  miss: ["fat", "thin", "toe-heel", "slice-hook", "not-sure"],
  flight: ["too-low", "normal", "too-high", "not-sure"],
  goal: ["score-now", "long-term", "not-sure"]
};
// Question 8: "Not sure", or 1 to 3 different features in order (6 + 30 + 120 = 156 lists, + "Not sure" = 157)
const FEATURES = ["distance", "forgiveness", "accuracy", "feel", "looks", "price"];
const PRIORITIES = [["not-sure"]];
FEATURES.forEach(function (a) {
  PRIORITIES.push([a]);
  FEATURES.forEach(function (b) {
    if (b === a) return;
    PRIORITIES.push([a, b]);
    FEATURES.forEach(function (c) { if (c !== a && c !== b) PRIORITIES.push([a, b, c]); });
  });
});

// ---------- counters ----------
const stats = {
  total: 0, closeSecond: 0, valueOffType: 0, noMatch: 0, shortList: 0, totalNoU500: 0, bestNoU500: {}, bestU500: {}, valueFallback: 0, valuePricier: 0, overBudgetCards: 0, cards: 0,
  verdict: {}, appear: {}, slot: { bestMatch: {}, bestValue: {}, closeSecond: {}, alsoGreat: {} },
  reasonCount: { 0: 0, 1: 0, 2: 0, 3: 0 }, alsoLook: 0, mentioned: {}, noLimitationByIron: {}, leftChecks: 0,
  fewReasonsByIron: {}, fewReasonsBySlot: { bestMatch: 0, bestValue: 0, closeSecond: 0, alsoGreat: 0 },
  stepCount: { 2: 0, 3: 0 }, stepUse: {}, plusChecked: 0   // "Your next steps" (5 Dec)
};
const problems = {};   // problem name -> { count, examples[] }
function problem(name, answers, detail) {
  const p = problems[name] || (problems[name] = { count: 0, examples: [] });
  p.count++;
  if (p.examples.length < 3) p.examples.push(describe(answers) + (detail ? "  →  " + detail : ""));
}
function describe(a) {
  return ["hand " + a.hand, "budget " + a.budget, "used " + a.used, "level " + a.level, "play " + a.play,
          "miss " + a.miss, "flight " + a.flight, "priority " + JSON.stringify(a.priority), "goal " + a.goal].join(", ");
}
irons.forEach(function (i) { stats.appear[i.name] = 0; ["bestMatch", "bestValue", "closeSecond", "alsoGreat"].forEach(function (s) { stats.slot[s][i.name] = 0; }); });

// ---------- check one result ----------
function check(a, result) {
  stats.total++;
  if (result.noMatch && result.noMatch.kind === "noMatch") stats.noMatch++;
  if (result.noMatch && result.noMatch.kind === "shortList") stats.shortList++;
  if (result.noMatch && /\[\w+\]|NaN|undefined/.test(result.noMatch.text)) problem("Unfilled [x], NaN or undefined in a sentence", a, result.noMatch.text);
  // Best match shares, with "Under CHF 500" results counted separately (Leon, round 3)
  const bestName = result.cards[0].iron.name;
  if (a.budget === "under-500") stats.bestU500[bestName] = (stats.bestU500[bestName] || 0) + 1;
  else { stats.totalNoU500++; stats.bestNoU500[bestName] = (stats.bestNoU500[bestName] || 0) + 1; }
  result.cards.forEach(function (c) { if (c.iron.soldOut) problem("Sold-out iron on a card", a, c.label + ": " + c.iron.name); });
  // Card 2 (30 Nov): a Best value must be a suitable type AND at least CHF 100 cheaper than the Best match;
  // otherwise card 2 is a "Close second" (counted). A Close second should be a suitable type when one is left.
  const c2 = result.cards[1], c1 = result.cards[0];
  if (result.closeSecond) {
    stats.closeSecond++;
    if (c2 && result.suitableTypes.indexOf(c2.iron.type) === -1) stats.valueOffType++;
  } else if (c2) {
    if (result.suitableTypes.indexOf(c2.iron.type) === -1) problem("Best value not a suitable type", a, c2.iron.name + " (" + c2.iron.type + ")");
    if (c2.iron.priceUnknown || c1.iron.priceUnknown || c2.iron.priceCHF > c1.iron.priceCHF - 100) problem("Best value not CHF 100 cheaper than the Best match", a, c2.iron.name + " vs " + c1.iron.name);
  }
  stats.verdict[result.verdict.type] = (stats.verdict[result.verdict.type] || 0) + 1;

  // Your next steps (Leon, 5 Dec): every result has 2–3 steps, no step twice, no unfilled [x]
  const steps = result.nextSteps || [];
  if (steps.length < 2 || steps.length > 3) problem("Not 2–3 next steps", a, steps.length + " steps");
  else stats.stepCount[steps.length]++;
  const stepKeys = steps.map(function (s) { return s.key; });
  // Slice/hook (Leon, 5 Dec, round 3): when the step shows, its sentence is not a reason on any card,
  // and no card drops below 2 reasons because of it (compared with the same card WITH the slice/hook reason)
  if (stepKeys.indexOf("sliceHook") !== -1) {
    const same = a.level === "plus" ? Object.assign({}, a, { level: "0-5" }) : a;
    result.cards.forEach(function (card) {
      const before = Scoring.reasonsFor(card.iron, same, card.slot, []).length;
      const without = Scoring.reasonsFor(card.iron, same, card.slot, ["sliceHook"]).length;
      if (card.reasons.some(function (r) { return r.text === Scoring.WORDING.reason.sliceHook.text; })) {
        if (without >= Math.min(2, before)) problem("Slice/hook said as a step AND a reason", a, card.iron.name);
        else stats.sliceKept = (stats.sliceKept || 0) + 1;   // kept so the card still has 2 reasons
      }
      if (before >= 2 && card.reasons.length < 2) problem("Card lost its 2nd reason (slice/hook)", a, card.iron.name);
      stats.sliceCards = (stats.sliceCards || 0) + 1;
    });
  }
  // Last backup reasons (Leon, 10 Dec): each must be TRUE on every card where it shows
  const R = Scoring.WORDING.reason;
  result.cards.forEach(function (card) {
    const texts = card.reasons.map(function (x) { return x.text; });
    if (texts.indexOf(R.topThree.text) !== -1) {
      stats.topThree = (stats.topThree || 0) + 1;
      const rank = result.poolIds.indexOf(card.iron.id) + 1;
      if (rank < 1 || rank > 3 || result.noMatch || card.slot === "bestValue") problem("Top 3 backup reason not true", a, card.iron.name + " rank " + rank);
    }
    if (texts.indexOf(R.valueRule.text) !== -1) {
      stats.valueRule = (stats.valueRule || 0) + 1;
      const best = result.cards[0];
      if (card.slot !== "bestValue" || result.suitableTypes.indexOf(card.iron.type) === -1 || card.iron.priceUnknown || card.iron.priceCHF > best.iron.priceCHF - 100 || (result.noMatch && result.noMatch.kind === "noMatch"))
        problem("Best value backup reason not true", a, card.iron.name + " vs " + best.iron.name);
    }
  });
  // The lie-check filler never shows with the fitting step (Leon, 5 Dec, round 2)
  if (stepKeys.indexOf("lieCheck") !== -1 && stepKeys.indexOf("fitting") !== -1) problem("Lie check together with the fitting step", a);
  // "Good to know" never repeats a step: the used-set tip with the used-set step, the not-sure tip with the not-sure step
  const W = Scoring.WORDING, tipTexts = result.tips.map(function (t) { return t.text; });
  if (stepKeys.indexOf("usedSet") !== -1 && tipTexts.indexOf(W.tip.usedLessons.text) !== -1) problem("Tip repeats a next step", a, "used set");
  if (stepKeys.indexOf("notSure") !== -1 && tipTexts.some(function (t) { return t.indexOf("You weren't sure about") === 0; })) problem("Tip repeats a next step", a, "not sure");
  if (new Set(stepKeys).size !== stepKeys.length) problem("Same next step twice", a, stepKeys.join(", "));
  steps.forEach(function (s) {
    stats.stepUse[s.key] = (stats.stepUse[s.key] || 0) + 1;
    if (/\[\w+\]|NaN|undefined/.test(s.text)) problem("Unfilled [x], NaN or undefined in a sentence", a, s.text);
  });

  if (result.cards.length !== 3) problem("Fewer than 3 irons", a, result.cards.length + " irons");
  const ids = new Set(result.cards.map(function (c) { return c.iron.id; }));
  if (ids.size !== result.cards.length) problem("Same iron twice", a);

  const bm = result.cards[0], bv = result.cards[1];
  if (bm && bv && bv.slot === "bestValue" && !bm.iron.priceUnknown && bv.iron.priceCHF > bm.iron.priceCHF) stats.valuePricier++;

  result.cards.forEach(function (card) {
    stats.cards++;
    const iron = card.iron;
    stats.appear[iron.name]++;
    stats.slot[card.slot][iron.name]++;
    if (a.hand === "left" && iron.leftHanded === "no") problem("Wrong hand", a, iron.name);
    if (!Number.isFinite(card.score)) problem("Score is not a number (NaN)", a, iron.name);
    if (card.overBudget) stats.overBudgetCards++;

    const n = card.reasons.length;
    stats.reasonCount[n]++;
    if (n < 2) {
      problem("Card with fewer than 2 reasons", a, card.label + ": " + iron.name + " (" + n + ")");
      stats.fewReasonsByIron[iron.name] = (stats.fewReasonsByIron[iron.name] || 0) + 1;
      stats.fewReasonsBySlot[card.slot]++;
    }
    if (!card.tradeOff) problem("Card without a trade-off", a, iron.name);
    if (!card.limitation) {
      problem("Card without a limitation", a, iron.name);
      stats.noLimitationByIron[iron.name] = (stats.noLimitationByIron[iron.name] || 0) + 1;
    }
    // Left-handed golfers must always see the left-handed check when it isn't confirmed (Leon, 29 Nov, round 2)
    if (a.hand === "left" && iron.leftHanded === "unknown" && !card.leftHandedCheck) problem("Left-handed check missing", a, iron.name);
    if (a.hand === "left" && iron.leftHanded === "unknown") stats.leftChecks++;
    if (card.alsoLook) stats.alsoLook++;
    card.alsoLookIrons.forEach(function (i) { stats.mentioned[i.name] = (stats.mentioned[i.name] || 0) + 1; });

    const texts = [card.tradeOff && card.tradeOff.text, card.limitation && card.limitation.text, card.alsoLook, card.overBudget]
      .concat(card.reasons.map(function (r) { return r.text; }));
    texts.forEach(function (t) {
      if (t && /\[\w+\]|NaN|undefined/.test(t)) problem("Unfilled [x], NaN or undefined in a sentence", a, t);
    });
  });
}

// ---------- run every combination ----------
const started = Date.now();
OPTIONS.hand.forEach(function (hand) {
  OPTIONS.budget.forEach(function (budget) {
    OPTIONS.used.forEach(function (used) {
      OPTIONS.level.forEach(function (level) {
        OPTIONS.play.forEach(function (play) {
          OPTIONS.miss.forEach(function (miss) {
            OPTIONS.flight.forEach(function (flight) {
              PRIORITIES.forEach(function (priority) {
                OPTIONS.goal.forEach(function (goal) {
                  const a = { hand: hand, budget: budget, used: used, level: level, play: play, miss: miss,
                              flight: flight, priority: priority, goal: goal, measurements: "skipped" };
                  let result;
                  try { result = Scoring.recommend(a, irons); }
                  catch (e) { problem("Error (crash)", a, e.message); return; }
                  check(a, result);
                  // Plus (+) handicap must give exactly the same result as 0–5 (Leon, 5 Dec)
                  if (level === "plus") {
                    const same = Scoring.recommend(Object.assign({}, a, { level: "0-5" }), irons);
                    if (JSON.stringify(same) !== JSON.stringify(result)) problem("Plus result differs from 0–5", a);
                    stats.plusChecked++;
                  }
                });
              });
            });
          });
        });
      });
    });
  });
});
const seconds = ((Date.now() - started) / 1000).toFixed(0);

// ---------- question 10: a few values for the tips ----------
const base = { hand: "right", budget: "no-limit", used: "new-only", level: "15-24", play: "regularly", miss: "fat",
               flight: "normal", priority: ["distance"], goal: "score-now" };
const q10 = [
  ["skipped", "skipped"],
  ["height 178 cm", { heightCm: 178, wristToFloorCm: null, driverSpeedMph: null }],
  ["wrist-to-floor 86 cm", { heightCm: null, wristToFloorCm: 86, driverSpeedMph: null }]
].concat([65, 72, 83, 84, 96, 97, 104, 105, 118].map(function (s) {
  return [s + " mph", { heightCm: null, wristToFloorCm: null, driverSpeedMph: s }];
}));
const q10Rows = q10.map(function (q) {
  const tips = Scoring.recommend(Object.assign({}, base, { measurements: q[1] }), irons).tips.map(function (t) { return t.text; });
  const flex = tips.find(function (t) { return t.indexOf("shaft") !== -1; });
  const lie = tips.some(function (t) { return t.indexOf("lie check") !== -1; });
  return "| " + q[0] + " | " + (flex ? flex.match(/suggests an? (.+?) shaft/)[1] : "–") + " | " + (lie ? "yes" : "–") + " |";
});

// ---------- Leon's 5 test profiles (docs/product-plan.md section 7) ----------
// Answers the profile doesn't mention are set to neutral answers, chosen by Claude (listed in the report).
const neutral = { hand: "right", used: "not-sure", play: "regularly", miss: "not-sure", flight: "normal", priority: ["not-sure"], goal: "not-sure", measurements: "skipped" };
const profiles = [
  { name: "1. Beginner on a budget", expect: "Budget GI (Takomo 101, Cobra Air-X) or used GI + coaching tip",
    a: Object.assign({}, neutral, { level: "beginner", budget: "under-500", play: "few-times" }),
    set: "level Beginner, budget Under CHF 500, plays a few times a year" },
  { name: "2. 15–24, CHF 1,000–1,400, wants distance", expect: "Players' distance (P790, ZXi5, JPX925, Wilson DYNAPWR)",
    a: Object.assign({}, neutral, { level: "15-24", budget: "1000-1400", priority: ["distance"] }),
    set: "level 15–24, budget CHF 1,000–1,400, priority 1 Distance" },
  { name: "3. 6–14, no limit, wants control", expect: "Players' cavity (T100, P7CB, Mizuno Pro M-13)",
    a: Object.assign({}, neutral, { level: "6-14", budget: "no-limit", priority: ["accuracy"] }),
    set: "level 6–14, budget No limit, priority 1 Control and accuracy" },
  { name: "4. Left-handed, under CHF 500", expect: "Few options; used GI or relaxed budget, clearly explained",
    a: Object.assign({}, neutral, { hand: "left", budget: "under-500", level: "not-sure" }),
    set: "hand Left, budget Under CHF 500, level Not sure" },
  { name: "5. Left-handed, under CHF 500, new only, 0–5, blades", expect: "Honest \"no match\" that says what was relaxed",
    a: Object.assign({}, neutral, { hand: "left", budget: "under-500", used: "new-only", level: "0-5", priority: ["feel", "accuracy"] }),
    set: "hand Left, budget Under CHF 500, used New only, level 0–5, priority 1 Feel, 2 Control and accuracy (Claude's stand-in for \"wants blades\")" }
];
function priceText(iron) {
  if (iron.priceUnknown) return "Price to check";
  return (iron.priceApprox ? "approx. " : "") + "CHF " + Scoring.formatChf(iron.priceCHF);
}
const profileResults = profiles.map(function (p) { return Scoring.recommend(p.a, irons); });
const profileSections = profiles.map(function (p, k) {
  const r = profileResults[k];
  const rows = r.cards.map(function (c) {
    return "| " + c.label + " | " + c.iron.name + " | " + c.iron.type + " | " + priceText(c.iron) + (c.overBudget ? " (" + c.overBudget + ")" : "") +
      " | " + c.match.words + " (" + c.score.toFixed(2) + ") | " + c.reasons.length + " | " + (c.limitation ? c.limitation.text : "**none**") +
      (c.leftHandedCheck ? " + \"" + c.leftHandedCheck.text + "\"" : "") + " |";
  });
  return "### " + p.name + "\n" +
    "- Answers used: " + p.set + ". Everything else: neutral answers (see below).\n" +
    "- Expected (product-plan section 7): " + p.expect + "\n" +
    "- Result: **" + r.verdict.type + "**" + (r.noMatch ? ". " + (r.noMatch.kind === "noMatch" ? "\"No match\"" : "Short-list") + " message: \"" + r.noMatch.text + "\"" : ". No \"no match\" or short-list message.") + "\n\n" +
    "| Card | Iron | Type | Price | Match (score) | Reasons | Limitation |\n|---|---|---|---|---|---|---|\n" + rows.join("\n") + "\n\n" +
    "Reasons shown:\n" + r.cards.map(function (c) {
      return "- " + c.iron.name + ": " + (c.reasons.map(function (x) { return "\"" + x.text + "\""; }).join(" / ") || "**none**");
    }).join("\n") + "\n\n" +
    "Also worth a look: " + r.cards.map(function (c) { return c.iron.name + ": " + (c.alsoLook ? "\"" + c.alsoLook + "\"" : "–"); }).join("; ") + "\n\n" +
    "Tips: " + r.tips.map(function (t) { return "\"" + t.text.slice(0, 60) + "…\""; }).join(", ") + "\n";
});

// ---------- why an iron never appears ----------
// Looks for another iron of the same type that is at least as good on every rating and costs the same or less.
const PERFORMANCE = ["forgiveness", "distance", "accuracy", "launch", "feel"];
function whyNever(name) {
  const x = irons.find(function (i) { return i.name === name; });
  const beaters = irons.filter(function (y) {
    return y !== x && y.type === x.type &&
      PERFORMANCE.every(function (f) { return y.ratings[f] >= x.ratings[f]; }) &&
      (x.priceUnknown || (!y.priceUnknown && y.priceCHF <= x.priceCHF)) &&
      (y.leftHanded === "yes" || x.leftHanded !== "yes");
  }).map(function (y) { return y.name; });
  const r = x.ratings;
  return "| " + name + " | " + x.type + " | " + priceText(x) + " | " +
    PERFORMANCE.map(function (f) { return r[f]; }).join(" / ") + " | " +
    (beaters.length ? "Always beaten by " + beaters.slice(0, 3).join(", ") + ": as good or better on every rating, same price or cheaper." :
      "No single iron beats it everywhere, but it is never top: another iron always scores higher for the same answers.") + " |";
}

// ---------- write the report ----------
function pct(n, of) { return (100 * n / of).toFixed(1) + "%"; }
function num(n) { return n.toLocaleString("en-US"); }
const problemNames = Object.keys(problems);
const sortedIrons = irons.map(function (i) { return i.name; }).sort(function (x, y) { return stats.appear[y] - stats.appear[x]; });
const never = sortedIrons.filter(function (n) { return stats.appear[n] === 0 && !stats.mentioned[n]; });   // round 3: top 3 OR Also worth a look
const neverTop3 = sortedIrons.filter(function (n) { return stats.appear[n] === 0; });
function topOf(counts) { return Object.keys(counts).sort(function (x, y) { return counts[y] - counts[x]; })[0]; }
const topNoU500 = topOf(stats.bestNoU500), topNoU500Share = stats.bestNoU500[topNoU500] / stats.totalNoU500;
const totalU500 = stats.total - stats.totalNoU500;
const topBest = Object.keys(stats.slot.bestMatch).sort(function (x, y) { return stats.slot.bestMatch[y] - stats.slot.bestMatch[x]; })[0];
const topBestShare = stats.slot.bestMatch[topBest] / stats.total;
const fewReasons = problems["Card with fewer than 2 reasons"] ? problems["Card with fewer than 2 reasons"].count : 0;
const noLimitation = problems["Card without a limitation"] ? problems["Card without a limitation"].count : 0;
const yesNo = function (ok) { return ok ? "✅ yes" : "❌ **no**"; };

const report = [
  "<!-- Written automatically by tests/coverage.js (Claude, AI, for Leon). Re-run: node tests/coverage.js -->",
  "# Coverage report",
  "",
  "Run on " + new Date().toISOString().slice(0, 10) + " with " + irons.length + " irons (data/irons.json) and scoring.js. Took " + seconds + " s.",
  "",
  "Level-fit weight: " + Scoring.SETTINGS.levelFitWeight + " (level fit ratings: first type 5, second type 3, other 1).",
  "",
  "## Leon's targets (30 Nov)",
  "| Target | Result | Met? |",
  "|---|---|---|",
  "| Every active iron appears in a top 3 OR in an \"Also worth a look\" line | " + (never.length ? never.length + " never appear (see below)" : "all " + irons.length + " appear (" + neverTop3.length + " of them only in \"Also worth a look\")") + " | " + yesNo(!never.length) + " |",
  "| No iron is Best match in more than 25% of combinations (\"Under CHF 500\" results left out) | highest: " + topNoU500 + " " + pct(stats.bestNoU500[topNoU500], stats.totalNoU500) + " of " + num(stats.totalNoU500) + " | " + yesNo(topNoU500Share <= 0.25) + " |",
  "| Sold-out irons are never on a card | " + (problems["Sold-out iron on a card"] ? num(problems["Sold-out iron on a card"].count) + " times" : "never") + " | " + yesNo(!problems["Sold-out iron on a card"]) + " |",
  "| Best value is the verdict type or the second type from level fit | " + (problems["Best value not a suitable type"] ? "not in " + num(problems["Best value not a suitable type"].count) + " results" : "always") + " | " + yesNo(!problems["Best value not a suitable type"]) + " |",
  "| Best value is at least CHF 100 cheaper than the Best match | " + (problems["Best value not CHF 100 cheaper than the Best match"] ? "not in " + num(problems["Best value not CHF 100 cheaper than the Best match"].count) + " results" : "always") + " | " + yesNo(!problems["Best value not CHF 100 cheaper than the Best match"]) + " |",
  "| 0% of cards with fewer than 2 reasons | " + pct(fewReasons, stats.cards) + " (" + num(fewReasons) + " cards) | " + yesNo(fewReasons === 0) + " |",
  "| 0% of cards with no limitation | " + pct(noLimitation, stats.cards) + " (" + num(noLimitation) + " cards) | " + yesNo(noLimitation === 0) + " |",
  "| Every result has 2–3 next steps, none twice (5 Dec) | " + (problems["Not 2–3 next steps"] ? "not in " + num(problems["Not 2–3 next steps"].count) + " results" : "always (2 steps: " + num(stats.stepCount[2]) + ", 3 steps: " + num(stats.stepCount[3]) + ")") + " | " + yesNo(!problems["Not 2–3 next steps"] && !problems["Same next step twice"]) + " |",
  "| Plus (+) handicap gives exactly the same result as 0–5 (5 Dec) | " + (problems["Plus result differs from 0–5"] ? "differs in " + num(problems["Plus result differs from 0–5"].count) + " results" : "same in all " + num(stats.plusChecked)) + " | " + yesNo(!problems["Plus result differs from 0–5"]) + " |",
  "| A \"No match\" or short-list message for profile 5 | " + (profileResults[4].noMatch ? profileResults[4].noMatch.kind + ": \"" + profileResults[4].noMatch.text + "\"" : "no") + " | " + yesNo(Boolean(profileResults[4].noMatch)) + " |",
  "",
  "\"Under CHF 500\" results, reported separately (" + num(totalU500) + " combinations): Best match " + Object.keys(stats.bestU500).sort(function (x, y) { return stats.bestU500[y] - stats.bestU500[x]; }).map(function (n) { return n + " " + pct(stats.bestU500[n], totalU500); }).join(", ") + ".",
  "Highest Best match share over ALL results (for comparison): " + topBest + " " + pct(stats.slot.bestMatch[topBest], stats.total) + ".",
  "",
  "",
  "## Totals",
  "- Answer combinations tested: **" + num(stats.total) + "** (2 hands × 6 budgets × 3 used × 7 levels × 3 how often × 5 misses × 4 flights × 157 question 8 answers × 3 goals; question 10 skipped)",
  "- Cards checked: " + num(stats.cards),
  "- Problems: " + (problemNames.length ? problemNames.map(function (n) { return n + " " + num(problems[n].count); }).join("; ") : "**none**"),
  "",
  "| Check | Result |",
  "|---|---|",
  "| Every combination gives 3 irons | " + (problems["Fewer than 3 irons"] ? "**no**, " + num(problems["Fewer than 3 irons"].count) : "yes") + " |",
  "| Never the wrong hand | " + (problems["Wrong hand"] ? "**no**" : "yes") + " |",
  "| No NaN, no errors, no unfilled [x] | " + (["Score is not a number (NaN)", "Error (crash)", "Unfilled [x], NaN or undefined in a sentence"].some(function (n) { return problems[n]; }) ? "**no**" : "yes") + " |",
  "| Every card has 2+ reasons | " + (problems["Card with fewer than 2 reasons"] ? "**no**: " + num(problems["Card with fewer than 2 reasons"].count) + " of " + num(stats.cards) + " cards (" + pct(problems["Card with fewer than 2 reasons"].count, stats.cards) + ")" : "yes") + " |",
  "| Every card has 1 trade-off | " + (problems["Card without a trade-off"] ? "**no**" : "yes") + " |",
  "| Every card has 1 limitation | " + (problems["Card without a limitation"] ? "**no**: " + num(problems["Card without a limitation"].count) + " cards (" + pct(problems["Card without a limitation"].count, stats.cards) + ")" : "yes") + " |",
  "",
  "Other numbers:",
  "- Reasons per card: 0 = " + num(stats.reasonCount[0]) + ", 1 = " + num(stats.reasonCount[1]) + ", 2 = " + num(stats.reasonCount[2]) + ", 3 = " + num(stats.reasonCount[3]),
  "- \"Nothing matched…\" results (0 irons fit): " + num(stats.noMatch) + " (" + pct(stats.noMatch, stats.total) + ")",
  "- \"Only [n] new set(s) fit your budget…\" results: " + num(stats.shortList) + " (" + pct(stats.shortList, stats.total) + ")",
  "- Cards over budget (\"CHF [x] over your budget.\"): " + num(stats.overBudgetCards),
  "- Card 2 is a \"Close second\" (no suitable Good match at least CHF 100 cheaper than the Best match): " + num(stats.closeSecond) + " (" + pct(stats.closeSecond, stats.total) + "); of those, not a suitable type: " + num(stats.valueOffType) + " (" + pct(stats.valueOffType, stats.total) + " of all results)",
  "- A \"Best value\" iron costs more than the Best match iron: " + num(stats.valuePricier) + " (" + pct(stats.valuePricier, stats.total) + ")",
  "- Cards with an \"Also worth a look\" line: " + num(stats.alsoLook) + " (" + pct(stats.alsoLook, stats.cards) + ")",
  "- Cards for left-handed golfers with \"Check it comes left-handed before you buy.\" (iron's left-handed availability unknown): " + num(stats.leftChecks) + (problems["Left-handed check missing"] ? " (**missing on " + num(problems["Left-handed check missing"].count) + "**)" : ", shown on every one of them"),
  "",
  "Your next steps, how often each step shows (5 Dec): " + Object.keys(stats.stepUse).sort(function (x, y) { return stats.stepUse[y] - stats.stepUse[x]; })
    .map(function (k) { return k + " " + pct(stats.stepUse[k], stats.total); }).join(", ") +
    ". (lieCheck = the SUGGESTION step, only added when no other step applies.) Lie check with the fitting step: " +
    (problems["Lie check together with the fitting step"] ? "**" + num(problems["Lie check together with the fitting step"].count) + " times**" : "never") +
    ". A \"Good to know\" tip repeating a step: " + (problems["Tip repeats a next step"] ? "**" + num(problems["Tip repeats a next step"].count) + " times**" : "never") + ".",
  "Backup reasons (10 Dec): \"top 3\" on " + num(stats.topThree || 0) + " cards, not true on " + (problems["Top 3 backup reason not true"] ? "**" + num(problems["Top 3 backup reason not true"].count) + "**" : "none") +
    "; \"suitable type and CHF 100 cheaper\" on " + num(stats.valueRule || 0) + " cards, not true on " + (problems["Best value backup reason not true"] ? "**" + num(problems["Best value backup reason not true"].count) + "**" : "none") + ".",
  "Slice/hook (round 3): " + num(stats.sliceCards || 0) + " cards checked in results with the slice/hook step; the sentence also shown as a card reason: " +
    (problems["Slice/hook said as a step AND a reason"] ? "**" + num(problems["Slice/hook said as a step AND a reason"].count) + " times**" : "never") +
    "; kept as a reason only because the card would otherwise drop below 2 reasons: " + num(stats.sliceKept || 0) + " cards; cards that had 2+ reasons and now have fewer: " + (problems["Card lost its 2nd reason (slice/hook)"] ? "**" + num(problems["Card lost its 2nd reason (slice/hook)"].count) + "**" : "none") + ".",
  "",
  "Iron type verdicts: " + Object.keys(stats.verdict).map(function (t) { return t + " " + pct(stats.verdict[t], stats.total); }).join(", "),
  "",
  "## Problem examples (first 3 of each)",
  problemNames.length ? problemNames.map(function (n) {
    return "### " + n + " (" + num(problems[n].count) + ")\n" + problems[n].examples.map(function (e) { return "- " + e; }).join("\n");
  }).join("\n\n") : "None.",
  "",
  Object.keys(stats.fewReasonsByIron).length ? "Cards with fewer than 2 reasons, by card: Best match " + num(stats.fewReasonsBySlot.bestMatch) + ", Best value " + num(stats.fewReasonsBySlot.bestValue) + ", Close second " + num(stats.fewReasonsBySlot.closeSecond) + ", Also great " + num(stats.fewReasonsBySlot.alsoGreat) + ". By iron (top 10): " +
    Object.keys(stats.fewReasonsByIron).sort(function (x, y) { return stats.fewReasonsByIron[y] - stats.fewReasonsByIron[x]; }).slice(0, 10).map(function (n) { return n + " " + num(stats.fewReasonsByIron[n]); }).join(", ") : "",
  "",
  Object.keys(stats.noLimitationByIron).length ? "Cards without a limitation, by iron: " + Object.keys(stats.noLimitationByIron).map(function (n) { return n + " " + num(stats.noLimitationByIron[n]); }).join(", ") : "",
  "",
  "## How often each iron appears in a top 3",
  "Share of all " + num(stats.total) + " results.",
  "",
  "\"Named in Also worth a look\" = share of results where the iron is named in that line on one of the 3 cards (not a top 3 place).",
  "",
  "| Iron | Type | Any card | Best match | Best value | Close second | Also great | Named in Also worth a look |",
  "|---|---|---|---|---|---|---|---|",
  sortedIrons.map(function (n) {
    const iron = irons.find(function (i) { return i.name === n; });
    return "| " + n + " | " + iron.type + " | " + pct(stats.appear[n], stats.total) + " | " + pct(stats.slot.bestMatch[n], stats.total) + " | " + pct(stats.slot.bestValue[n], stats.total) + " | " + pct(stats.slot.closeSecond[n], stats.total) + " | " + pct(stats.slot.alsoGreat[n], stats.total) + " | " + pct(stats.mentioned[n] || 0, stats.total) + " |";
  }).join("\n"),
  "",
  "**Never in a top 3 and never in an \"Also worth a look\" line:** " + (never.length ? never.join(", ") : "none."),
  never.length ? "\n### Why these never appear\nRatings shown as forgiveness / distance / accuracy / launch / feel.\n\n| Iron | Type | Price | Ratings | Why |\n|---|---|---|---|---|\n" + never.map(whyNever).join("\n") : "",
  "",
  "**In an \"Also worth a look\" line but never in a top 3:** " + (neverTop3.filter(function (n) { return never.indexOf(n) === -1; }).join(", ") || "none."),
  "",
  "## Question 10 tips (base answers: right, no limit, 15–24, fat, distance)",
  "| Measurements | Flex tip | Lie check tip |",
  "|---|---|---|",
  q10Rows.join("\n"),
  "",
  "## Leon's 5 test profiles (product-plan section 7)",
  "Neutral answers used where the profile says nothing (chosen by Claude): right-handed, used irons Not sure, plays Regularly, miss Not sure, flight Normal, question 8 Not sure, goal Not sure, question 10 skipped.",
  "",
  profileSections.join("\n")
].join("\n");

fs.writeFileSync(path.join(__dirname, "..", "docs", "coverage-report.md"), report + "\n");
console.log("Tested " + num(stats.total) + " combinations in " + seconds + " s. Problems: " +
  (problemNames.length ? problemNames.map(function (n) { return n + " " + num(problems[n].count); }).join("; ") : "none"));
console.log("Report written to docs/coverage-report.md");
