# Personalised Golf for All

A free, honest starting point before you buy irons or book a fitting.

Recreational golfers answer 10 short questions, played as one golf hole shot by shot, and get a
personalised shortlist of 3 irons: a Best match, a Best value and an Also great from another brand.
Every recommendation shows reasons linked to the golfer's own answers, a trade-off and a next step,
with the source next to every fact. It is a starting point, not a replacement for a fitting.

Made by Leon for his MYP Personal Project (Ecolint Campus des Nations, 2026), with help from
Claude (AI) for the code. All decisions, wording and research are Leon's; see `docs/build-log.md`.

## Run it

The site is plain HTML, CSS and JavaScript: no build step, no backend, no accounts, no tracking.

1. Open the folder in VS Code.
2. Right-click `index.html` and choose **Open with Live Server**.

It must run through a web server (Live Server or GitHub Pages), because the results page loads
`data/irons.json`. Opening `index.html` by double-clicking shows a message instead of results.

## Rebuild the iron data

The iron list comes from Leon's "Iron data" Google Sheet, exported as `data/irons-sheet.csv`.
After changing the sheet, export it again as CSV into `data/`, then run:

```
node tools/build_irons.js
```

This writes `data/irons.json` (ratings, prices, photos and credits for every active iron).

To refresh the photos (needs Python 3 with Pillow: `python3 -m pip install Pillow`):

```
python3 tools/prepare_photos.py
node tools/build_irons.js
```

The downloaded originals in `images/irons/originals/` are not committed (see `.gitignore`).

## Test it

```
node tests/coverage.js
```

Runs every possible combination of answers (about 6.1 million) through `scoring.js` and writes
`docs/coverage-report.md`: checks that every result has 3 irons, never the wrong hand, reasons,
a trade-off and a limitation, plus Leon's 5 test profiles.

## Files

- `index.html`, `style.css`, `script.js`: the website (home page, questionnaire, results)
- `scoring.js`: filter, score and rank the irons; all results wording (from `docs/results-wording.md`)
- `data/`: the iron sheet (CSV) and the iron list the site reads (JSON)
- `images/irons/`: iron photos and Leon's drawings (used when there is no photo)
- `tools/`: scripts that rebuild the data and the photos
- `tests/`: the coverage test
- `docs/`: build log, research notes, product plan, results wording, coverage report
- `design/`: the design test pages Leon compared before choosing

## Photos

Photos belong to their brands and are used with credit for a non-commercial school project.
Each photo shows its credit and links to a shop page. Setting `SHOW_PHOTOS = false` in `script.js`
turns all photos off; every iron then shows a drawing of its type instead.
