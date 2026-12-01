/*
  build_irons.js  (written by Claude, AI, 29 Nov 2026, for Leon's PP website)

  What it does:
    Turns data/irons-sheet.csv (exported from Leon's "Iron data" Google Sheet)
    into data/irons.json, the iron database the website reads.

  Run it from the website folder every time the sheet changes:
    node tools/build_irons.js

  Rules (Leon, 29 Nov 2026; see docs/results-wording.md "Data rules" and docs/product-plan.md section 4):
    - Rows whose "Leon check" starts with "remove" are skipped.
    - Column "Claude note" is never used: it is notes for Leon only.
    - Ratings 1–5 start from the type table in product-plan section 4. Then each MyGolfSpy sub-score
      (accuracy, distance, forgiveness) adjusts its rating by
        (sub-score − average of that sub-score among irons of the SAME type on the list) ÷ 0.5,
      kept between −1 and +1 and rounded to 0.1 (Leon, 29 Nov, round 2). Comparing within one type
      respects that MyGolfSpy scores are relative within each test. Ratings stay within 1–5.
      Irons without a score get the average of the tested irons of their type (round 3).
      (Blades: none on the list has a score, so they keep the type table.)
    - Value 1–5 comes from the price bands in product-plan section 4; an unknown price gets 3.
*/
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const CSV_FILE = path.join(ROOT, "data", "irons-sheet.csv");
const JSON_FILE = path.join(ROOT, "data", "irons.json");

// Type table (docs/product-plan.md section 4): forgiveness, distance, accuracy, launch, feel
const TYPE_RATINGS = {
  "game improvement":  { forgiveness: 5, distance: 5, accuracy: 2, launch: 5, feel: 2 },
  "players' distance": { forgiveness: 4, distance: 4, accuracy: 3, launch: 4, feel: 3 },
  "players' cavity":   { forgiveness: 3, distance: 2, accuracy: 4, launch: 3, feel: 4 },
  "blade":             { forgiveness: 1, distance: 2, accuracy: 5, launch: 2, feel: 5 }
};

// Value bands (product-plan section 4): 5 = under CHF 500, 4 = 500–1,000, 3 = 1,000–1,400, 2 = 1,400–1,800, 1 = above
function valueRating(price) {
  if (price === null) return 3;   // unknown price (Leon, 29 Nov)
  if (price < 500) return 5;
  if (price < 1000) return 4;
  if (price < 1400) return 3;
  if (price < 1800) return 2;
  return 1;
}

// Same as slug() in tools/prepare_photos.py: lowercase, every run of other characters becomes "-"
function slug(name) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

// A small CSV reader (handles "quoted, text" and "" inside quotes)
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some(function (f) { return f.trim() !== ""; })) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some(function (f) { return f.trim() !== ""; })) rows.push(row);
  const header = rows.shift().map(function (h) { return h.trim(); });
  return rows.map(function (r) {
    const obj = {};
    header.forEach(function (h, i) { obj[h] = (r[i] || "").trim(); });
    return obj;
  });
}

// Finds a column by the start of its name, so small header changes in the sheet don't break the script
function column(row, start) {
  const key = Object.keys(row).find(function (k) { return k.toLowerCase().startsWith(start.toLowerCase()); });
  if (key === undefined) throw new Error('Column starting with "' + start + '" not found in the sheet');
  return row[key];
}

function chf(text) { return Number(text.replace(/[,'\s]/g, "")); }

// "Game improvement (super game improvement)" -> type "game improvement", subtype "super game improvement"
function readType(text) {
  const lower = text.toLowerCase();
  const inBrackets = (lower.match(/\(([^)]*)\)/) || [])[1] || null;
  const afterSlash = lower.includes("/") ? lower.split("/")[1].replace(/\(.*\)/, "").trim() : null;
  let type, subtype = inBrackets;
  if (lower.startsWith("game improvement")) {
    type = "game improvement";
    if (afterSlash) subtype = afterSlash + (inBrackets ? ", " + inBrackets : "");
  } else if (lower.startsWith("combo")) {
    type = "game improvement";                                  // combo counts as game improvement (Leon)
    subtype = "combo" + (inBrackets ? ", " + inBrackets : "");
  } else if (lower.startsWith("players' distance")) type = "players' distance";
  else if (lower.startsWith("players' cavity")) {
    type = "players' cavity";
    if (afterSlash) subtype = afterSlash;                       // "Players' cavity / compact"
  } else if (lower.startsWith("blade")) type = "blade";
  else throw new Error("Unknown type: " + text);
  return { type: type, subtype: subtype };
}

// "CHF 1,116 for 6 irons (on offer from CHF 893)" / "approx. CHF 486 (US$ × 0.84)" / "Price to check"
function readPrice(text) {
  if (/^price to check/i.test(text)) return { priceCHF: null, setSize: null, offerFromCHF: null, priceApprox: false, priceUnknown: true, priceCurrency: null };
  const normal = text.match(/CHF\s*([\d,']+(?:\.\d+)?)/);
  if (!normal) throw new Error("Can't read price: " + text);
  if (/CHF\s*[\d,']+(?:\.\d+)?\s*[–-]\s*\d/.test(text)) throw new Error("Price is a range (needs one number): " + text);
  const offer = text.match(/on offer from CHF\s*([\d,']+(?:\.\d+)?)/i);
  // Set size, e.g. "for 6 irons": only when the sheet says it, never when it says "set make-up to check" (Leon, 30 Nov)
  const set = text.match(/for (\d+) irons/i);
  return {
    priceCHF: chf(normal[1]),
    setSize: (set && !/set make-up to check/i.test(text)) ? Number(set[1]) : null,
    offerFromCHF: offer ? chf(offer[1]) : null,
    priceApprox: /^approx/i.test(text),
    priceUnknown: false,
    // "approx." prices say which currency they were converted from, e.g. "(US$ × 0.84)" or "(€ × 0.93)"
    priceCurrency: /^approx/i.test(text) ? ((text.match(/\((US\$|€|£)\s*×/) || [])[1] || null) : null
  };
}

// "9.5 / 8.6 / 9.1 (2025 test)" -> { accuracy, distance, forgiveness, year }. "no score" -> null
function readMgs(text) {
  const m = text.match(/(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)/);
  if (!m) return null;
  return {
    accuracy: Number(m[1]), distance: Number(m[2]), forgiveness: Number(m[3]),
    year: /2025 test/.test(text) ? 2025 : 2026,                 // some scores in the 2026 guides come from 2025 tests
    uncertain: /\?/.test(text.slice(0, m.index + m[0].length + 1))   // e.g. "9.0?" in the sheet
  };
}

function readLeftHanded(text) {
  if (/^yes/i.test(text)) return "yes";
  if (/^no\b/i.test(text)) return "no";
  return "unknown";                                            // "Unknown: check", "Unclear: check"
}

// Brand = first word of the model name; PING is written in capitals everywhere on the site
function readBrand(name) {
  const first = name.split(" ")[0];
  return first.toLowerCase() === "ping" ? "PING" : first;
}

// "Price from [shop]" link (30 Nov): only a real web link, and only when that website is the one named in
// the "Price found" column, so the link never claims a price came from somewhere it didn't (R1)
function priceSourceFor(url, priceFound) {
  if (!/^https?:\/\//.test(url)) return null;
  const site = new URL(url).hostname.replace(/^www\./, "").split(".").slice(-2)[0];   // e.g. "golfimport"
  return priceFound.toLowerCase().includes(site.toLowerCase()) ? url : null;
}

function hasPhoto(photoUrl, id) {
  return /^https?:\/\//.test(photoUrl) && fs.existsSync(path.join(ROOT, "images", "irons", id + ".webp"));
}

function main() {
  const rows = parseCsv(fs.readFileSync(CSV_FILE, "utf8"));
  const irons = [], skipped = [];

  rows.forEach(function (r) {
    const name = column(r, "Model");
    if (/^remove/i.test(column(r, "Leon check"))) { skipped.push(name); return; }

    const t = readType(column(r, "Type"));
    const price = readPrice(column(r, "Price on site"));
    const mgs = readMgs(column(r, "MyGolfSpy"));
    const id = slug(name);
    const photoUrl = column(r, "Photo URL");
    const priceSource = column(r, "Brand / product page");        // the shop page the price comes from
    const brandPage = column(r, "Official brand page");           // the brand's own page for this iron (30 Nov)
    const mgsTest = column(r, "MyGolfSpy test").trim();           // e.g. "players' distance" (30 Nov)
    const brand = readBrand(name);

    // Ratings: the type table for now; the MyGolfSpy adjustment is added below, once every iron is read
    const ratings = Object.assign({}, TYPE_RATINGS[t.type]);
    ratings.value = valueRating(price.priceCHF);

    const checked = column(r, "Price checked");
    irons.push({
      id: id,
      name: name,
      brand: brand,
      model: name.slice(name.split(" ")[0].length).trim(),
      type: t.type,
      subtype: t.subtype,
      priceCHF: price.priceCHF,
      setSize: price.setSize,
      offerFromCHF: price.offerFromCHF,
      priceApprox: price.priceApprox,
      priceCurrency: price.priceCurrency,
      priceChecked: price.priceUnknown ? null : checked,         // the date or "approx." text to show next to the price
      priceUnknown: price.priceUnknown,
      leftHanded: readLeftHanded(column(r, "Left-handed")),
      onlineOnly: /online only/i.test(column(r, "Price found")),
      soldOut: /sold out/i.test(column(r, "Left-handed") + " " + column(r, "Price found")),   // e.g. "Yes, but sold out right now"
      mgs: mgs,
      mgsTest: mgs && mgsTest ? mgsTest : null,
      noTestScore: mgs === null,
      ratings: ratings,
      brandUrl: /^https?:\/\//.test(brandPage) ? brandPage : null,          // "[Brand] page" button
      priceSourceUrl: priceSourceFor(priceSource, column(r, "Price found")),   // "Price from [shop]" link
      // Photo: only when tools/prepare_photos.py has made the file, so the site never asks for a
      // missing image (re-run this script after the photos are ready). Otherwise: the type drawing.
      photo: hasPhoto(photoUrl, id) ? "images/irons/" + id + ".webp" : null,
      // Brackets that are notes for Leon ("(crop out …)", "(check …)") are left out of the credit
      photoCredit: hasPhoto(photoUrl, id) ? column(r, "Photo credit to show").replace(/\s*\((crop|check)[^)]*\)/gi, "").trim() : null
    });
  });

  // MyGolfSpy adjustment (Leon, 29 Nov, round 2): compare each sub-score with the average of the
  // irons of the same type that have a score, then (difference ÷ 0.5), kept within −1..+1, rounded to 0.1
  const round1 = function (n) { return Math.round(n * 10) / 10; };
  ["forgiveness", "distance", "accuracy"].forEach(function (f) {
    Object.keys(TYPE_RATINGS).forEach(function (type) {
      const scored = irons.filter(function (i) { return i.type === type && i.mgs; });
      if (!scored.length) return;
      const average = scored.reduce(function (sum, i) { return sum + i.mgs[f]; }, 0) / scored.length;
      scored.forEach(function (i) {
        const adjust = round1(Math.min(1, Math.max(-1, (i.mgs[f] - average) / 0.5)));
        i.ratings[f] = round1(Math.min(5, Math.max(1, i.ratings[f] + adjust)));
      });
      // Irons WITHOUT a MyGolfSpy score get the average rating of the tested irons of their type,
      // so missing data never beats real test data (Leon, 29 Nov, round 3; R1)
      const averageRating = round1(scored.reduce(function (sum, i) { return sum + i.ratings[f]; }, 0) / scored.length);
      irons.filter(function (i) { return i.type === type && !i.mgs; }).forEach(function (i) { i.ratings[f] = averageRating; });
    });
  });

  fs.writeFileSync(JSON_FILE, JSON.stringify(irons, null, 2) + "\n");
  console.log(irons.length + " irons written to data/irons.json");
  console.log("Skipped (Leon check = remove): " + (skipped.join(", ") || "none"));
}

main();
