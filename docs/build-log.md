# Build log

Newest entries at the top. Format and rules: see CLAUDE.md, section 3.

## 2026-12-10 — Fixes from the pre-exhibition quality check
- What changed:
  - style.css: on phones and iPad, the source line under a "How it works" step (e.g. "Felfernig et al., 2015 · ASQ") now sits under the step text instead of being squeezed into the 48px number column.
  - style.css: 44px tap areas for the header links (site name, How it works, the laptop section links), the footer links and the numbered markers on the hole. The look is the same, except that on phones the two rows of footer links sit 16px further apart so the tap areas don't overlap. The markers keep their 22px pin with an invisible 44px tap area around it.
  - scoring.js: the backup reasons "It comes in your hand and fits your budget." and "…one of the closest options to your budget." now show the source "our iron list, prices checked Nov 2026".
  - scoring.js: two new last backup reasons (Leon's wording), only on a card that would otherwise have 1 reason, and only where they are true. Best value card: "It's a suitable type for your game and at least CHF 100 cheaper than your Best match." (Leon's Best value rule; not in a "Nothing matched" result, where card 1 is "Closest match"). Other cards: "It scored in the top 3 of the irons that fit your answers." (Leon's scoring, from MyGolfSpy ratings and my research notes), only when the iron really is top 3 after the filter. Leon's first version ("…top 3 of the 40 irons…") was false on 328 cards, so he split it into these two.
  - tests/coverage.js: checks both new sentences are true on every card where they show. docs/coverage-report.md regenerated.
- Results (7,121,520 combinations): "top 3" sentence on 1,380 cards, "suitable type and CHF 100 cheaper" on 360 cards, both true on every one. Cards with fewer than 2 reasons: 56 (was 1,796); 48 of them are the Titleist T250 as Also great for left-handed golfers with no budget limit, where it ranks below 3rd, so the sentence would be false. Every result still has 2–3 next steps; Plus = 0–5.
- Why: Leon to add
- Decided by: Leon (the 4 fixes and both sentences); the "only where true" checks and the footer spacing by Claude
- Source: quality check, 10 Dec (Playwright, 9 screen sizes); Leon's scoring and Best value rule
- Criterion: R1, R3, U3, design

## 2026-12-05 — Next steps round 3: beginner line, slice/hook said once
- What changed:
  - scoring.js: the Beginner/25+ step is now "A fitting is an option, not a must: a demo day where you can hit a few irons is a good first step." (Johnson 2026). Beginner/25+ still never get the 0–5 fitting line.
  - scoring.js: when the slice/hook step shows, the slice/hook sentence is taken off the cards' reasons (reasonsFor() got a "skip" list). Claude's exception, Leon to check: a card keeps it if it would otherwise drop below 2 reasons.
  - tests/coverage.js: checks the sentence is never both a step and a reason (except that exception) and that no card loses its 2nd reason. docs/coverage-report.md regenerated.
  - docs/results-wording.md ("Added 5 Dec, round 3", DRAFT) and docs/product-plan.md updated.
- Results (7,121,520 combinations): 4,272,912 cards in results with the slice/hook step; the sentence also as a reason: never, except 668 cards that keep it to stay at 2 reasons (without the exception they would drop to 1: all had budget "Not sure yet" and an iron with forgiveness under 4, so no fallback reason fits). Cards that had 2+ reasons and now have fewer: none. Cards with fewer than 2 reasons: 1,796 (unchanged). Every result still has 2–3 steps, none twice; Plus = 0–5. Tested at 375 px and 1440 px, 0 console errors.
- Why: same change as the Plus / next steps entry below: testers found it "tough to get an accurate kinda next steps" and wanted them "more specific to their answers" (Leon, 5 Dec). Both checks found by Claude Code and agreed by Leon: the beginner line has to match what Johnson 2026 really says (R1), and the slice/hook advice should be read once, as a step (R3).
- Decided by: Leon (wording, slice/hook only as a step, keeping the beginner rule); the 2-reason exception by Claude
- Source: Johnson 2026; coach interview
- Criterion: R1, R3

## 2026-12-05 — Next steps round 2: sourced wording, no repeated tips
- What changed:
  - scoring.js, WORDING.nextStep: Leon replaced 4 step sentences after Claude found they weren't backed by his research notes. Beginner/25+: "A fitting or demo day is worth it even now…" (Johnson 2026). 0–5, Plus or improving: "Book a fitting and ask for a lie check…" (PING; Saternus). Slice or hook: the approved slice/hook reason, linked in the code so the two can never differ. Not sure: "You weren't sure about [x]: a lesson or fitting can tell you, then redo this quiz." with the same names as the tip.
  - scoring.js: the "Hit the…" step now names the card 2 iron ("Hit the [Best match] next to the [card 2] before deciding."), so the old fallback is gone. The lie-check filler can never show with the fitting step. "Good to know" leaves out the used-set tip and the "Not sure" tip when the same step is shown. The not-sure names are now made by one shared function for the tip and the step.
  - tests/coverage.js: new checks (lie check never with fitting; no tip repeats a step); the old fallback count removed. docs/coverage-report.md regenerated.
  - docs/results-wording.md ("Added 5 Dec, round 2", all DRAFT) and docs/product-plan.md updated.
- Results (7,121,520 combinations): every result has 2–3 steps (2 steps: 1,922,681; 3 steps: 5,198,839), none twice; lie check with fitting: never; tip repeating a step: never; Plus = 0–5 in all 1,017,360. Step shares: tryBoth 66.3%, fitting 40.6%, usedSet 37.3%, beginnerFit 28.6%, notSure 23.0%, onlineOnly 21.2%, sliceHook 20.0%, hitNext 17.0%, noMatch 16.7%, lieCheck 2.3%. Tested at 375 px and 1440 px, 0 console errors.
- Why: same change as the entry below: testers found it "tough to get an accurate kinda next steps" and wanted them "more specific to their answers" (Leon, 5 Dec). Claude Code found 4 step sentences that research-notes.md didn't back up, so Leon swapped them for sourced or already-approved wording before testers 3-5 (R1).
- Decided by: Leon (new wording, Hit the… with card 2, removing repeated tips); suggested by Claude
- Source: Johnson 2026; PING; Saternus; coach interview; Johnson & Stachura 2019
- Criterion: R1, R3, U2

## 2026-12-05 — Plus (+) handicap option; "Your next steps" box
- What changed:
  - script.js: question 4 has a new option "Plus (+) handicap" after 0–5. scoring.js: a small function (sameRules) treats it exactly like 0–5, so level fit, weights and reasons are the same. No scoring weights were changed.
  - scoring.js: new nextStepsFor() picks 2–3 numbered steps from the answers (Leon's DRAFT wording, in WORDING.nextStep). Step 1 depends on the match (Great / Good or Close second / Nothing matched), then the most specific of: online only, slice or hook, fitting (0–5, Plus or "Seriously trying to improve"), lessons first (Beginner, 25+), used set (under CHF 500, open to used, a few times a year), 2+ "Not sure" answers. Claude added rules so nothing is said twice or contradicts itself (one lesson step only; Beginner/25+ never get "Book a full fitting"; no used-set step after "Nothing matched"), a fallback for step 1 when there is no "Also worth a look" line, and a SUGGESTION lie-check step (Leon's existing tip) for the 2.3% of results where only 1 step applied.
  - index.html + style.css: a deep green "Your next steps" box under the detail panel (steps one under the other on phones, side by side on laptops), with the small line "This is a starting point, not a fitting." under it. The old line at the bottom of the results page was removed.
  - tests/coverage.js: "plus" added to the levels (now 7,121,520 combinations); checks every result has 2–3 next steps with none twice, and that every Plus result is identical to 0–5; counts how often each step shows. docs/coverage-report.md regenerated.
  - docs/results-wording.md ("Added 5 Dec", all DRAFT) and docs/product-plan.md (question 4, scoring rules) updated.
- Results: every result has 2–3 steps (2 steps: 2,527,673; 3 steps: 4,593,847); Plus = 0–5 in all 1,017,360 Plus results. Cards with fewer than 2 reasons: 1,796 (was 1,208; the extra 588 are the Plus copies of 0–5 results). Tested at 375 px and 1440 px: no clipped text, no sideways scroll, 0 console errors.
- Why: tester feedback, 1 and 4 Dec (Tester 1: next step clarity 3/5, "clearer next steps and + handicap")
- Decided by: Leon (option, steps and wording); order of steps, no-duplicate rules and the lie-check fallback suggested by Claude, Leon to check
- Source: research-notes.md ("golfers under 5"); Johnson 2026; Johnson & Stachura 2019; PING; Ferguson 2026; coach interview
- Criterion: R2, R3, U2

## 2026-12-01 — Source line under the note about the 4 irons
- What changed: index.html: a grey source line under the trust note, "Our own test of all 6.1 million answer combinations, 2026" (Leon changed it from the first wording, which had brackets and the file name tests/coverage.js, to match the other trust boxes), marked DRAFT in a comment. style.css: one rule (.trust-note-source) puts it on its own line, 10 px below; font and colour are the same as the other trust-box sources.
- Why: Leon to add
- Decided by: suggested by Claude, chosen by Leon (wording by Leon)
- Source: tests/coverage.js and docs/coverage-report.md
- Criterion: R1

## 2026-12-01 — Cobra KING MAX price link; note about the 4 irons that never appear
- What changed:
  - Leon clicked the 8 brand links that blocked automatic checks: all 40 brand links work.
  - data/irons-sheet.csv: Cobra KING MAX "Brand / product page" is now the golfshop.de page its price came from, so its "Price from golfshop.de" link shows (checked at 375 px). data/irons.json rebuilt: 27 irons with a price link.
  - index.html + style.css: under the 4 "Why you can trust it" boxes on the home page, a small DRAFT line (Leon's text, Leon will edit) naming the 4 irons that never make a top 3 and why. It sits there because the How it works page isn't built yet; move it to "The limits" later.
  - Coverage test re-run: no change (Close second 34.7%, 1,208 cards with fewer than 2 reasons, the same 4 irons never appear).
- Why: Leon to add
- Decided by: Leon (line placed under "Why you can trust it", chosen by Leon from Claude's options)
- Source: golfshop.de (price, 30 Nov 2026); docs/coverage-report.md (the 4 irons)
- Criterion: R1, R2

## 2026-12-01 — Brand page links, Best value rule, Close second
- What changed:
  - data/irons-sheet.csv: Leon's 5 new prices and 2 new columns ("Official brand page", "MyGolfSpy test"). Claude checked every brand link with curl (browser user agent, following redirects, checking the page title names the model) and changed 21 links, mostly to the brand's European/UK English page (list in Claude's report, so the Google Sheet can be updated). Mizuno Pro 245: no official page found (its old address goes to the Pro M-15), so its link is empty.
  - tools/build_irons.js: reads the new columns into brandUrl and mgsTest, and the price currency (US$, € or £) of approx. prices into priceCurrency. "Brand / product page" becomes priceSourceUrl, but only when it is a real link AND its website is named in "Price found" (Claude's addition for R1: 4 links pointed to a different shop than the one the price came from, so they are hidden). data/irons.json rebuilt: 39 irons with a brand link, 26 with a price link.
  - script.js + style.css: the detail panel's shop button is now "[Brand] page ↗" (official page; screen readers hear "Official [Brand] page for [model], opens in a new tab"), with a small "Price from [shop]" link under it when there is one. 44 px tall, visible focus.
  - scoring.js: (a) Best value = the cheapest iron of a suitable type (verdict type, then the second type from level fit) that is at least a Good match and at least CHF 100 cheaper than the Best match; if there is none, card 2 is the next-best fit, labelled "Close second" ("Also close" when nothing matched), with a new DRAFT label line. The other-type fallbacks were removed. (b) Budget "Not sure yet" adds +2 to the value weight. (c) The MyGolfSpy reason names the test ("in MyGolfSpy's [year] [test] test"). (d) The approx. price limitation says what it was converted from.
  - tests/coverage.js: checks Best value is a suitable type and at least CHF 100 cheaper; counts Close second results. docs/coverage-report.md regenerated.
  - docs/results-wording.md (new lines marked DRAFT) and docs/product-plan.md (scoring rules list, links) updated.
- Results (6,104,160 answer combinations): Best value pricier than Best match 0%; Best value off-type 0%; Close second 34.7% of results (10.3% of all results have a Close second of another type); cards with fewer than 2 reasons 1,208 (was 1,946); never shown: Ping G440, TaylorMade P790 (2025), Mizuno Pro 245, Mizuno JPX925 Hot Metal HL. Tested at 375 px and 1440 px, keyboard focus visible, 0 console errors.
- Why: Leon to add
- Decided by: Leon (approved the scoring changes a–d and the link layout); link fixes and the price-link check by Claude
- Source: brand websites (links checked 30 Nov–1 Dec); MyGolfSpy tests as named in the sheet
- Criterion: R1, R2, R3

## 2026-11-30 — Correction: the new Takomo and TI Fusion photos are now really used
- What was wrong: in the previous entry, the Takomo 101 MKII, Takomo 201 MKII and Callaway TI Fusion 250 photos were OLD cached files. download() in tools/prepare_photos.py trusted a file that was already there when it had no remembered URL, so the new links in the sheet were never fetched. So the "black APEX" TI Fusion photo and the upside-down Takomos (which were turned 180°) were the old photos.
- What changed:
  - tools/prepare_photos.py: download() now downloads again unless the file was downloaded from exactly the sheet's URL. The ROTATE setting was removed (the new Takomo photos are the right way up). New per-photo setting GRADIENT_TOL: the Takomo 201 uses 12 instead of 16, because at 16 part of its bright top line turned white and at 9 or lower grey streaks of background stayed. The Mizuno JPX925 Forged SCALE fix stays.
  - The 3 old originals were moved to images/irons/originals/_old/ (not committed) and downloaded again; photos and data/irons.json rebuilt: 40 photos, 0 drawings.
- Result (contact sheet checked): TI Fusion 250 is a chrome iron with "Ti FUSION" on the toe; both Takomos are straight back views with pure white backgrounds and readable text. Head widths: Takomo 101 MKII 562 px, Takomo 201 MKII 579 px, Callaway TI Fusion 250 553 px (other photos 538–559 px, game-improvement heads up to about 650 px).
- Why: Leon to add (correction found by Claude in another session)
- Decided by: Leon (new photo links); download fix and tol choice by Claude
- Source: brand and shop photos as credited in data/irons-sheet.csv
- Criterion: design, R1

## 2026-11-30 — All 40 irons have a photo; drawings are only a fallback
- What changed:
  - Photos: numpy installed; tools/prepare_photos.py (updated earlier on 30 Nov with whiten_gradient() and re-download on URL change) made 40 photos, 0 drawings, from Leon's new links for Takomo 101 MKII, Takomo 201 MKII, Mizuno JPX925 Forged and Callaway TI Fusion 250. Checked on the contact sheet: pure white backgrounds, white corners, no grey halo. Two fixes added to the script as per-photo settings: ROTATE turns both Takomo photos 180° (they were the other way up, with upside-down engravings), SCALE makes the Mizuno JPX925 Forged 85% so its head matches the others (its shaft is cropped shorter). numpy's "divide by zero / overflow" warnings were checked: the fitted background is all real numbers (a known false alarm on Mac).
  - data/irons.json rebuilt: all 40 irons point to their photo. Credits checked in the results detail panel: Takomo 201 MKII "Image: Takomo", Callaway TI Fusion 250 "Image: Callaway (via golfonline.co.uk)". Takomo 101 MKII (sold out) and Mizuno JPX925 Forged (never in a top 3) don't appear on result cards.
  - script.js + index.html: Leon's drawings are now only a fallback: if a photo fails to load, the card (and the home page example card) switches to the drawing of its type and the credit changes to "Drawing: a typical … iron" (tested by making photos fail on purpose); SHOW_PHOTOS = false still shows drawings for all.
  - CLAUDE.md section 5: photo rule updated (every iron has a photo; drawings only as a fallback). .gitignore: Python cache folders.
- Checks: coverage test unchanged; normal use 0 console errors.
- To check: the new TI Fusion 250 photo shows a black iron engraved "APEX" and "TI FUSION" (golfonline.co.uk file "apex-ti-fusion-250"); on 30 Nov the earlier photo was rejected as the "Apex Ti Fusion", a different iron. Leon to confirm it is the same model.
- Why: Leon to add
- Decided by: Leon (photo links, drawings as fallback); rotate/scale fixes by Claude after checking the contact sheet
- Source: brand and shop photos as credited in data/irons-sheet.csv
- Criterion: design, R1

## 2026-11-30 — Sources group renamed
- What changed: index.html, footer sources: the group "Prices and other" is now "Interview, prices and other" (same 5 entries: Decathlon, Galaxus, golfimport.ch, Leon's golf coach, PGA Tour / AP).
- Why: Leon to add
- Decided by: Leon
- Source: none, wording
- Criterion: R1

## 2026-11-30 — Sources dropdown, "All sources" link, keeping your place
- What changed:
  - index.html + style.css + script.js, footer: the sources are a native dropdown (details/summary), closed at first. The summary reads "Sources (30)" (the number is counted from the list) with a chevron that turns when open, and the line "Magazine tests, studies, my coach and Swiss shop prices." Inside, the entries are grouped under small headings: Iron tests and reviews (11), Studies and how irons work (5), Fitting, lie and shaft (7), How the tool works (method) (2), Prices and other (5); wording unchanged, MLA hanging indent, alphabetical inside each group (the grouping of each entry was Claude's, for Leon to check). Opening and closing have a quick height + fade animation (none with reduced motion); Enter/Space and screen readers work ("expanded"/"collapsed"). Every link to #sources opens it and scrolls to it (the header has no Sources link; the footer and results links do).
  - The photo line moved from How it works to the footer fine print, under the sources; it stays at the bottom of the results page, now with an "All sources" link (44 px tap area) that goes to the home page footer and opens the dropdown.
  - Keeping your place: leaving the questions (header link, site name, or Back on question 1) used to lose the answers (Start wiped them; the site name reloaded the page). Now the site name no longer reloads, and the home page shows "Continue where you left off" + "Start over" + "You're on question X of 10"; the header and footer Start buttons say "Continue" and continue. Leaving the results (e.g. via "All sources") shows "Back to your results". Chosen instead of a "Leave the questions?" warning because it never interrupts and nothing can be lost by a wrong click.
- Tested at 375 × 740 and 1440 × 900: dropdown by mouse, Enter, Space and screen reader state; footer and "All sources" links; leaving and continuing (answers, ball, trail and markers kept); Start over; Back to your results; reduced motion; no sideways scrolling; 0 console errors; 8 answer sets; coverage test unchanged.
- Why: Leon to add
- Decided by: Leon, the sources list was too long (keeping your place: Leon asked Claude to choose, Claude chose "Continue where you left off")
- Source: none, design and usability
- Criterion: R1, U1, U3, design

## 2026-11-30 — Fixes before going live: shop links, complete sources, question heading
- What changed:
  - data/irons.json rebuilt from Leon's updated sheet: Mizuno JPX925 Forged and TaylorMade P7MB have no shop link any more (their golfimport.ch pages are gone); 30 irons have one. Cards without a link show no "Shop page" button (checked with the P7MB).
  - index.html, Sources: the incomplete entries were replaced with Leon's full ones (Olizarowicz, MyGolfSpy flex chart; Melton, GOLF.com, 12 June 2020; MyGolfSpy "Best Super Game Improvement Irons of 2026" and "Best Players Irons of 2026"), and two were added: MyGolfSpy "If You Miss The Center, Start Here: Most Forgiving Irons of 2026" and Today's Golfer "We Tested Them All – and These Are the Most Consistent Golf Irons of 2026" (the consistency test), separate from the iron categories article. 30 entries, MLA, alphabetical; each web address shown once, as the link.
  - script.js: the question is now the h1 of the question screens (same look; no change to the flow).
- Consistency test: no sentence on the site relies on it at the moment. The site's Today's Golfer citations are all about iron types (category averages and spread), which Leon's research notes credit to the iron categories test, so they stay with that entry. The per-iron carry SD numbers were only in the sheet's notes column, which is never shown.
- Checks: coverage test unchanged; 8 answer sets at 375, 768 and 1440 px with 0 console errors.
- Why: Leon to add
- Decided by: Leon
- Source: Leon's source details (research notes and Claude's research, 29 Nov 2026); data/irons-sheet.csv
- Criterion: R1, U3

## 2026-11-30 — Final polish before testing
- What changed:
  - script.js: the 9 Caddie's notes are Leon's final notes from docs/caddie-notes-final.md, word for word (checked automatically), all approved (no "Draft" tag).
  - index.html + style.css: About section with Leon's own text (two paragraphs, no placeholder); the hero image has no "Placeholder" label and a real description ("Illustration of a golf course in the Alps …"); the "What you get" card is a real example result: Titleist T150, Best match for a right-handed golfer, 6–14 handicap, budget over CHF 1,400, "Control and accuracy" first (the T150 is the Best match in 344,170 of the 6.1 million answer combinations), with its photo and credit, price line, match, 2 real reasons, trade-off and the "starting point" line, exactly as the results page shows them. Unused placeholder styles removed.
  - index.html: the Sources list now has all 28 sources cited anywhere on the site, MLA style, alphabetical, with links from Leon's docs. Details missing in the docs were left out (MyGolfSpy 2026 super game-improvement and players' iron guides: no title or link; the two flex charts: no title or link; Today's Golfer: no date; coach: no name).
  - README.md: what the site is, how to run it, rebuild the data, run the test, photo credit note.
- Checks: coverage test unchanged. 8 answer sets at 375, 768 and 1440 px: no sideways scrolling, 0 console errors. Every image loads and has alt text or is decorative; no duplicate ids; headings in order; keyboard-only works from the home page through all 10 questions to the results. No "Placeholder", "Draft", "SUGGESTION", "Example Iron", "TODO" or "Leon will write" on screen. Links: 2 shop pages are gone (404: Mizuno JPX925 Forged, TaylorMade P7MB), 3 EBSCO links need a school login, several sites refuse automated checks (403/429) but are expected to open in a browser. Page size: about 0.55 MB on first load (294 KB site files + about 258 KB fonts), about 0.63 MB with the results.
- Why: Leon to add
- Decided by: Leon (all texts, choices and checks); edits and checks by Claude
- Source: docs/caddie-notes-final.md; Leon's About text; docs/research-notes.md, docs/results-wording.md, docs/mygolfspy-scores-2026.md (sources)
- Criterion: R1, R3, U3, design

## 2026-11-30 — The real results screen rebuilt in style C
- What changed:
  - index.html: the results screen now has the style C structure: centred verdict with a gold line and "The catch…", a podium of 3 irons (a tab list), the detail panel for the selected iron, "Compare your 3", "Good to know", "Your answers" (closed at first), "Prices change…", "starting point, not a fitting", the photo line and Start again. design/results-a, -b and -c.html are unchanged (evidence of the choice).
  - script.js: builds the page from scoring.js for every answer combination. New for the real screen (Leon, 30 Nov): a hint under each card's match bar ("See why it suits you →", or "Showing details ↓" on the selected card); on narrow screens (under 900 px), choosing an iron other than the Best match scrolls the detail panel into view (instant with reduced motion) and moves focus to its heading; "Also worth a look" sits in the left column under the reasons; the panel shows the full price line (price + set size, "on offer from CHF …", "CHF … over your budget.", "approx." / "Price to check"). The cards are an accessible tab list (arrow keys in the order you see them, Enter/Space choose); table column headings also choose an iron. The reveal plays after the hole-out (also after a skipped hole-out), never with reduced motion. Removed two helpers only the old results code used.
  - style.css (section 8, rewritten, classes start with "r-"): hover with a mouse (only with hover: hover): card lifts 4 px, stronger shadow, green border, photo 1.03, the hint's arrow slides 4 px, about 200 ms ease-out, pointer cursor; keyboard focus looks the same plus the focus ring; tapping gives a quick press (scale 0.98); with reduced motion only the colours change. Old layout-A styles removed.
- Tested: Leon's 3 answer combinations and profiles 1–5 at 375 × 740, 768 × 1024 and 1440 × 900: no sideways scrolling, every button and link at least 44 px, all photos and drawings load. Keyboard-only use, mouse hover, tap press, narrow-screen scroll + focus, reduced motion (no movement, 0 animations), a full round through the hole with the reveal, Start again: all work, 0 console errors. Coverage test: unchanged.
- Why: Leon to add
- Decided by: Leon, chose C after comparing A, B and C; asked for the hover and the 'See why' hint so people know the other irons are clickable
- Source: all wording from scoring.js / docs/results-wording.md
- Criterion: design, U1, U2, U3

## 2026-11-30 — Results test page C ("Mix"), Leon's drawings, two wording changes
- What changed:
  - design/results-c.html (new, listed in design/index.html): A's look + B's clarity, with the real results for test profile 2 and profile 1 ("Nothing matched"), switchable in the test bar. Centred verdict with a thin gold line and "The catch…" under it; a podium of 3 cards (Best match in the middle and about 15% bigger on laptop; on phone first at full width, then two side by side) showing only label, photo, brand, model, price + set size and the match; the cards are an accessible tab list (arrow keys follow what you see, Enter/Space select, focus ring); a detail panel for the selected iron (reasons with sources, "Before you buy", "Also worth a look", Shop page button, photo credit), cross-fading on change; "Compare your 3" with the selected column highlighted and column headings that also select (sticky first column and model names only on phones); "Good to know"; "Your answers" closed by default; bottom notes; Start again. Reveal about 1.4 s (verdict, gold line, photos rise with the Best match last, bars fill, panel fades in); nothing moves with reduced motion.
  - Leon's drawings (images/irons/drawings/*.svg) are now used everywhere a drawing appears: the real results screen and test pages A and B. Claude's old inline drawings were deleted from index.html and style.css.
  - scoring.js + docs/results-wording.md: all "You weren't sure about…" lines are one sentence ("…used irons, your usual miss and your goal, so they didn't change your results. …"; one answer keeps the old sentence). "No independent test score for this one yet." is now "No MyGolfSpy test score for this one yet."
  - git: images/irons/originals/ removed from tracking (git rm --cached; the files stay on Leon's Mac).
- Tested C at 375 × 740, 768 × 1024 and 1440 × 900 for both profiles: no sideways scrolling, table fits without scrolling, all buttons and links at least 44 px, keyboard-only use (podium arrows, Enter/Space, table headings, Your answers), reduced motion, 0 console errors. Real results screen and pages A/B re-checked; coverage test unchanged.
- Why: "I like A's look and B's clarity" (Leon). Other changes: Leon to add.
- Decided by: Leon (layout, interaction, reveal, wording); build by Claude
- Source: all wording from scoring.js / docs/results-wording.md; drawings by Leon
- Criterion: design, U2, U3

## 2026-11-30 — Photos (Stop 3) and two results redesign test pages
- What changed:
  - Photos: Pillow installed (with Leon's OK); tools/prepare_photos.py made 36 photos (images/irons/*.webp, credits.json, contact-sheet.html). The script now skips rows marked "remove". Takomo 101 MKII, Takomo 201 MKII, Mizuno JPX925 Forged and Callaway TI Fusion 250 use the drawing (Leon's sheet); the 6 unused .webp files were deleted with Leon's OK. tools/build_irons.js sets a photo only when the sheet has a link AND the file exists, and leaves notes like "(crop out …)" out of the credit.
  - script.js: SHOW_PHOTOS setting (true) turns all photos off in one place. index.html: "Photos belong to their brands and are used with credit for a non-commercial school project." at the bottom of the results page and under How it works on the home page (moves to the How it works page when it exists).
  - CLAUDE.md section 5: photo rule replaced with Leon's wording. New .gitignore: images/irons/originals/.
  - design/results-a.html ("Podium") and design/results-b.html ("Editorial"), listed in design/index.html: the real profile 2 result (scoring.js + irons.json), photos on cream tiles (white blended away), verdict with "The catch" under it, the 3 irons at a glance (label, brand, model, price + set size, match words + bar, only iron-specific limitations), one "Compare your 3" table (5 ratings in half dots + price), "Why it suits you" buttons (open on the Best match; aria-expanded), "Prices change…", "starting point" and the photo line once at the bottom, calm reveal (about 1.1 s; nothing moves with reduced motion), and new backup drawings in the hole's colours and line weight. The real results screen is unchanged.
- Tested at 375 × 740 and 1440 × 900: no sideways scrolling, the compare table fits on phones, keyboard and Enter open/close the reasons, reduced motion shows everything at once, 0 console errors.
- Why: brand photos with a credit and a shop link: Leon's decision from 24 Nov. Redesign: the page "feels like 3 long spec sheets" (Leon). Other changes: Leon to add.
- Decided by: Leon (photo rule, which photos, page requirements, the two directions); designs and drawings by Claude, for Leon to choose
- Source: brand and shop photos as credited in data/irons-sheet.csv; all wording from scoring.js / docs/results-wording.md
- Criterion: design, R1, U2, U3

## 2026-11-30 — Results page: four small fixes
- What changed:
  - scoring.js: in a "Nothing matched" result the verdict shows the type of the best iron on the whole list in the golfer's hand (profile 5 now: blades); the cards stay the closest by budget. New label line (Leon's wording): "Best match: the best fit for your answers. Best value: the cheapest iron that still suits you. Also great: a strong option from another brand." Shown under the cards, not in a "Nothing matched" result.
  - tools/build_irons.js + script.js: the set size shows next to the price, e.g. "CHF 1,560 · 6 irons", only when the sheet says "for N irons" (31 irons). Not shown for Takomo 101 MKII, Callaway TI Fusion 250, Wilson DYNAPWR Forged 2026, Callaway Apex Ai150 (US$ prices), Decathlon Inesis 900 Combo, Srixon ZXi4 (no set size in the sheet) and Decathlon Inesis 500 ("set make-up to check").
  - script.js: ratings note now reads "Rating out of 5, based on the iron type and MyGolfSpy test scores (Leon's view, from my research)".
- Tested at 375 × 740 and 1440 × 900: no sideways scrolling, 0 console errors; coverage test unchanged.
- Why: Leon to add
- Decided by: Leon
- Source: data/irons-sheet.csv (set sizes)
- Criterion: R1, R2, U2

## 2026-11-30 — Results Stop 2: the real results page ("D, refined")
- What changed:
  - scoring.js (round 4 decisions): in a "Nothing matched" result the budget is relaxed until 3 irons that are at least a Good match fit; the cards are then labelled "Closest match", "Closest value", "Also close"; sources marked "my interpretation" show as "Leon's view, from my research".
  - index.html: new results screen: the iron-type verdict (first sentence as the heading, the rest with its sources), the "Nothing matched" / short-list message when it applies, "starting point, not a fitting" once, 3 cards, "Good to know" (tips that apply), the scorecard of answers and "Start again". Loads scoring.js. Four line drawings of iron heads (game improvement → blade) for cards without a photo. Empty tab icon so the browser doesn't ask for a missing favicon.
  - script.js: loads data/irons.json once; builds each card: photo tile or drawing (+ credit), brand and model, iron type, normal price / "on offer from" / checked date or "approx." / "Price to check", "CHF [x] over your budget.", match words + 3-step bar, 5 ratings as dots (half dots), 2–3 reasons, trade-off, one limitation (+ left-handed check), sources next to each sentence, "Also worth a look", shop link (new tab). Screen readers hear a one-line summary (aria-live); focus moves to the verdict. A clear message if the iron list can't load.
  - style.css (sections 8–10): card styles reused from the home page example card; laptop layout A (Best match wide, the other two side by side); cards appear one after another; nothing moves with reduced motion.
  - tools/build_irons.js: a photo path is only set when the photo file exists (no missing-image errors before Stop 3).
- Tested at 375 × 740 and 1440 × 900 with 3 answer sets and a full round through the hole: no sideways scrolling or clipped text, keyboard reaches every link and button with a visible focus ring, reduced motion shows everything at once, "Start again" works, 0 console errors.
- Why: Leon to add
- Decided by: Leon (order, card contents, layout A, half dots, labels and source wording); design and the drawings by Claude. Page labels written by Claude for Leon to check: "Good to know", "Your scorecard", "Why it suits you", "Trade-off", "Before you buy", "Shop page", "Drawing: a typical … iron (no photo yet)", the ratings note and the loading error message.
- Source: docs/results-wording.md (all golf wording); data/irons-sheet.csv
- Criterion: R1, R2, R3, U2, U3, design

## 2026-11-29 — Results Stop 1, round 4: Best value suits the golfer, no sold-out irons on cards
- What changed:
  - scoring.js: Best value is the cheapest "Good match" of the verdict type; only if there is none, of the second type from level fit (Claude read Leon's rule this way so profile 2 doesn't get a budget game-improvement set). Sold-out irons are never on a card; they can be named in "Also worth a look" with "(sold out when we checked)". Up to 2 fallback reasons when both are true.
  - tests/coverage.js: checks that no sold-out iron is on a card and that Best value is a suitable type.
  - docs/product-plan.md section 4: short factual list of the current scoring rules ("Added by Claude Code, 29 Nov").
- Result: profiles 2 and 3 now get a players' distance / players' cavity Best value (Mizuno JPX925 Hot Metal Pro, Wilson Staff Model XB). With Takomo 101 off the cards, only one new set (Decathlon Inesis 500, CHF 560) is under CHF 650, so every "Under CHF 500" result is "Nothing matched…" and profile 1's third card is a players' cavity iron (Wilson Staff Model XB, "Worth a look"). Best value falls back to another type in 2.4% of results (budget-limited pools). 2,494 cards have 1 reason (accepted by Leon). 8 irons never appear (accepted; "always beaten by" table in the report).
- Why: "it must be the same iron type as the verdict … so it 'still suits them'"; Best value for profiles 2 and 3 "doesn't make sense" (Leon). Sold-out irons and fallback reasons: Leon to add.
- Decided by: Leon
- Source: docs/results-wording.md; Leon's 25 Nov top-3 rule
- Criterion: R2, R3

## 2026-11-29 — Results Stop 1, round 3: sold out, short list, fairer ratings for untested irons
- What changed:
  - data/irons.json rebuilt (Titleist T100 now has its MyGolfSpy 2026 scores). tools/build_irons.js: irons without a MyGolfSpy score get the average rating of the tested irons of their type (blades: none tested, so they keep the type table).
  - scoring.js: sold-out irons can't be the Best match (still Best value / Also great, with the sold-out line). When only 1 or 2 new sets fit the budget: "Only [n] new set(s) fit your budget…" (singular/plural filled in; "fit" = at or under the budget itself); "Nothing matched…" only when 0 fit. In those results the match words compare with the best iron on the whole list. New fallback reason for over-budget cards. 0–5 golfers get the new level line instead of the Golf Monthly line.
  - tests/coverage.js: targets updated (top 3 OR "Also worth a look"; 25% target without "Under CHF 500", which is reported separately; sold-out never Best match; short-list or no-match message for profile 5).
- Result: Best match share max 21.9% (Callaway Quantum Max OS, "Under CHF 500" left out); sold-out never Best match; 0 cards without a limitation; profile 5 gets the short-list message with every iron marked "Worth a look"; profiles 2 and 3 as expected. Not met: 9 irons never appear (each beaten on every rating by a same-type iron at the same price or less; listed in docs/coverage-report.md); 4,402 cards (0.02%) have only 1 reason. All "Under CHF 500" results show the short-list message with Decathlon Inesis 500 as Best match.
- Why: untested irons get the type average because "it's fairer (R1)" (Leon). Other changes: Leon to add.
- Decided by: Leon
- Source: docs/results-wording.md (round 3 lines); MyGolfSpy 2026 (T100 scores, Leon's sheet)
- Criterion: R1, R2, R3

## 2026-11-29 — Results Stop 1, round 2: Leon's scoring decisions A–D and new rules
- What changed:
  - tools/build_irons.js: MyGolfSpy adjustment is now continuous: (sub-score − average of that sub-score among irons of the same type) ÷ 0.5, kept within −1..+1, rounded to 0.1 (B). Reads "sold out" from the sheet.
  - scoring.js: value only counts when price is in the question 8 top 3, the golfer plays a few times a year, or is open to used (A). Best match comes from irons inside the golfer's budget band (lower edge to upper edge + CHF 150), cheaper ones only if none fit (C). New "level fit" feature controlled by the level answer: first type 5, second type 3, other 1 (D; the 5/3/1 steps are Claude's suggestion), weight 3. With a budget, "Price to check" irons are left out; for left-handers, irons with unknown left-handed availability only fill in when fewer than 3 confirmed irons pass. New lines from results-wording.md round 2: level fit reason (Best match only, not for 0–5 because Weston doesn't cover it), fallback reasons, approx. / unknown price / sold out limitations. The left-handed check is always shown to left-handed golfers. "Also worth a look" shows with 1 or 2 irons.
  - tests/coverage.js: Leon's targets table, why irons never appear, how often each iron is named in "Also worth a look".
- Level-fit weight 3: the smallest weight that gives test profiles 2 and 3 the expected type; higher weights make the other answers matter less (6–14 golfers: other answers change the type in 67% of combinations at weight 3, 17% at weight 8).
- Result: no card without a limitation, "No match" for profile 5, profiles 2 and 3 correct, left-handed check never missing. Not met yet: 17 irons never appear (each is equal or worse on every rating than a same-type iron that costs the same or less), Takomo 101 MKII is Best match in 34.3% (target 25%), 0.4% of cards have fewer than 2 reasons. Every "Under CHF 500" result is now a "No match" (only 2 irons cost CHF 650 or less). Waiting for Leon.
- Why: Leon to add
- Decided by: Leon (A–D, filter and limitation rules, wording); weight 3 and the 5/3/1 steps suggested by Claude, for Leon to approve
- Source: docs/research-notes.md (Weston 2025; Covey 2025) for level fit; docs/results-wording.md; docs/product-plan.md section 4
- Criterion: R1, R2, R3

## 2026-11-29 — Results Stop 1: iron database, scoring and coverage test (no design yet)
- What changed:
  - tools/build_irons.js (new): turns data/irons-sheet.csv into data/irons.json (40 irons; the 4 rows marked "remove" are skipped). Reads type and subtype, normal and "on offer" price, "approx." and "Price to check", the price-checked text, left-handed (yes / unknown), online only, MyGolfSpy scores and the year of the test, product page, photo path and credit. Ratings 1–5: type table, then +1 / −1 from MyGolfSpy (9.0+ / 8.3 or lower); value from the price bands (unknown price = 3). The "Claude note" column is never used. Re-run with: node tools/build_irons.js
  - scoring.js (new): works in the browser and in Node. Filter (never the wrong hand; budget + CHF 150 using the normal price; unknown prices never filtered), weights from product-plan section 4 (question 8: 1st +3, 2nd +2, 3rd +1), top 3 (Best match, Best value = cheapest "Good match", Also great = different brand), reasons / trade-off / one limitation / "Also worth a look" / tips, all with the exact wording from docs/results-wording.md.
  - tests/coverage.js (new): runs all 6,104,160 answer combinations (question 10 skipped, plus a few question 10 values for the tips) and writes docs/coverage-report.md.
- Result: 3 irons every time, never the wrong hand, no errors or NaN. Not yet met: 0.8% of cards have fewer than 2 reasons, 6.4% have no limitation. Main finding: the same irons win almost every result (Takomo 101 MKII is Best match in 85%, Decathlon Inesis 500 Best value in 85%) and 24 of the 40 irons never appear; profiles 2, 3 and 5 don't give the expected result. Waiting for Leon's decisions before Stop 2.
- Why: Leon to add
- Decided by: Leon (rules, weights, wording, data); code by Claude
- Source: docs/product-plan.md section 4; docs/results-wording.md; data/irons-sheet.csv (Leon's sources per iron)
- Criterion: R1, R2, R3

## 2026-11-25 — Phone Next bar, soft scroll fades, tighter spacing on short laptops
- What changed:
  - style.css (section 7): on screens under 1024px, Back (Skip) and Next sit in a slim bar that sticks to the bottom of the question area, so they are always visible; a soft fade above the bar shows when more of the question is underneath. When you scroll to the end, the bar settles back as the card's footer. Next is a little slimmer there (48px high, still easy to tap).
  - style.css (section 4) + script.js: the question column fades softly at its top and bottom edges, but only on an edge where there is more to scroll (script.js marks this with data-more-above / data-more-below). Keyboard focus always stops clear of the fades and the bar.
  - style.css (section 9): on laptop screens 820px high or less, slightly tighter spacing inside the question card (card padding, gaps between options, space around the help text and caddie's note). Fonts, colours and sizes unchanged.
- Tested at 375 × 667, 1024 × 768 and 1440 × 900 (also with reduced motion): on phone, Back and Next are on screen on all 10 questions without scrolling; Tab reaches every option on question 8 (note open) and none ends up under the bar; at 1024 × 768 question 8 with the note open needs 231px of scrolling instead of 358px, question 10 16px instead of 89px; page never scrolls; no console errors.
- Why: "I didn't like how the question screen scrolled under the whole page, testers shouldn't have to hunt for the Next button on a phone." (Leon)
- Decided by: suggested by Claude, chosen by Leon (spacing: "only small spacing changes, don't change the look")
- Source: none, design choice
- Criterion: U1, U3, design

## 2026-11-25 — Bug fix: question screens fit the window like an app
- What changed:
  - style.css (section 4): on question screens the page itself no longer scrolls and has no "rubber band" bounce (overscroll-behavior: none). The screen is exactly the window height; only the question column scrolls, inside its own area, with a small gap under Next and no empty space below. Section 9 (laptop): the hole panel fills the left side at full height (no longer "sticky" inside a scrolling page); the question card is vertically centred in the right column.
  - script.js: <html> gets the class "is-app-screen" on question screens only, so the home page and results keep normal scrolling. Each new question scrolls its column back to the top (smoothly; instantly with reduced motion). Removed the old "scroll the page up on phones before a shot" code, which is no longer needed because the hole is always in view.
- Tested at 1440 × 900, 1024 × 768 and 375 × 667 (also with reduced motion), including question 8 with the caddie's note open and mouse-wheel scrolling over the hole and the question: the page never scrolls, the hole never moves, Next is always reachable, no sideways scrolling, no console errors. Home page still scrolls normally.
- Why: "I can scroll the whole page down past the question into a big empty area, and the hole panel scrolls away with it, so it looks broken." (Leon)
- Decided by: Leon
- Source: none, bug fix
- Criterion: U3, design

## 2026-11-25 — Success criteria renamed R1, R2, R3
- What changed: CLAUDE.md (success criteria list, suggestion rule and build-log template) and this build log now say R1, R2, R3 instead of R-i, R-ii, R-iii. U1–U3 unchanged.
- Why: to match the final success criteria in Leon's report (Leon)
- Decided by: Leon
- Source: none, naming
- Criterion: setup

## 2026-11-25 — "Not sure" on its own row on question 6; testing checklist started
- What changed:
  - script.js: on phones, "Not sure" gets its own full-width row whenever it would otherwise sit alone in the last row (an odd number of options). Today that is question 6 (and question 8, which already had it). Questions 2 and 4 have an even number of options, so they don't change.
  - style.css: the full-width rule now uses one shared class ("own-row") for questions 6 and 8.
  - docs/product-plan.md: new section 9, a usability testing checklist: U1–U3 as written in the success criteria, plus "Did testers pick more than one on Q8 without being told?"
- Tested at 375 × 740 and 1440 × 900: no sideways scrolling, no console errors; laptop layout unchanged (one option per row).
- Why: Leon to add
- Decided by: suggested by Claude, chosen by Leon
- Source: none, design choice
- Criterion: U1, U3, design

## 2026-11-25 — Question 8: "Up to 3" label, squarer boxes, "Not sure" on its own row
- What changed:
  - index.html + script.js: a small "Up to 3" label next to "Question 8 of 10" (only on question 8).
  - style.css: the pick boxes on question 8 have slightly squarer corners than the round "pick one" circles; on phones under 420px, "Not sure" fills its own full-width row.
  - docs/product-plan.md: section 4 now records Leon's scoring decisions for question 8 ("How it looks" boosts feel, both add up if Feel is also ranked; "Price" boosts value; +3/+2/+1 source). Section 5 notes for the algorithm phase: use the ranking in the reasons, e.g. "You put forgiveness first, so it counted most."
- Why: Leon to add
- Decided by: suggested by Claude, chosen by Leon
- Source: none, design choice. Scoring notes: Leon's design choice, based on ASQ decision matrix; Covey 2025 (players distance irons look like players irons)
- Criterion: U1, U3, design

## 2026-11-25 — Question 8 is now a ranked choice (pick up to 3, in order)
- What changed:
  - script.js: question 8 ("What matters most to you?") uses checkboxes instead of radio buttons. Each tap adds the option with its rank (1, 2, 3); tapping it again removes it and the others move up; "Not sure" clears the others (and picking a feature clears "Not sure"). A 4th pick is refused with the message "You've already picked 3. Remove one first." A line under the options shows how many are picked. Next works once at least one is picked. The answer is stored as an ordered list, e.g. ["forgiveness","accuracy"], and kept after Back. New help text: "Pick up to 3, most important first. Every iron is a trade-off." The answer marker and the scorecard show the ranked choices ("1 Forgiveness, 2 Control and accuracy, 3 Feel").
  - style.css: the circle fills green and shows the rank number; unpicked options look unavailable (dashed border, muted text) when 3 are picked; numbered list in the scorecard.
  - docs/product-plan.md: question 8 row (help text, ranked choice, stored format, effect) and the scoring line in section 4: 1st choice +3, 2nd +2, 3rd +1.
- Accessibility (U3): real checkboxes inside labels, Space to pick, Enter for Next. Screen readers hear e.g. "Forgiveness, choice 1 of 3, checkbox, checked", and every change is announced (e.g. "Forgiveness removed. Feel is now choice 1."). Tested at 375 × 740 and 1440 × 900 incl. reduced motion and real key presses: no sideways scrolling, no console errors.
- Why: "Golfers often want more than one thing, like forgiveness and control, but my research shows these are trade-offs (Today's Golfer 2026), so ranking the top 3 lets the tool weigh what matters most to each golfer and explain the compromise in the results (R2, R3)." (Leon)
- Decided by: Leon (ranked choice, up to 3, "Not sure" exclusive, help text, stored list, +3/+2/+1); status line and refusal message suggested by Claude
- Source: question sources unchanged (Today's Golfer 2026; Saternus 2019; coach interview); +3/+2/+1 weights: Leon's design choice, based on ASQ decision matrix (updated 25 Nov)
- Criterion: R2, U3

## 2026-11-24 — Home page: option 1 "D, refined" is now the real home page (experiments branch)
- What changed:
  - index.html: the temporary home screen is replaced by option 1 from design/home-1.html: sticky navigation bar (section links on laptop, Start button), photo hero with Leon's headline and line, How it works in 3 steps, the example result card ("Example Iron A", marked as a placeholder), Why you can trust it (sources next to every fact; "Free · No sign-up · No ads"), About this project and a footer with all sources. The About main text is a clearly marked placeholder for Leon to write. The hole drawing's patterns moved into a small shared hidden SVG and its course layers are grouped as "hole-art", so the About section shows the same drawing without a second copy.
  - style.css: home page styles (section 6), navigation bar, light and small button versions.
  - script.js: all Start buttons (navigation bar, hero, footer) start the questionnaire; header links go back to the home page section from the question screens; home sections fade in on scroll (not with reduced motion).
- Tested at 375 × 740 and 1440 × 900, with reduced motion: no sideways scrolling, no console errors, every Start button works, Back on question 1 returns home, the full round still reaches the scorecard.
- Why: Leon chose option 1 (reason: Leon to add)
- Decided by: Leon
- Source: home page facts as listed in the footer (docs/research-notes.md)
- Criterion: design, R1, U3
- Still open: caddie's notes stay "Draft" until Leon sends his wording; About text by Leon.

## 2026-11-24 — Questionnaire upgrades: one connected experience (Part 4, experiments branch)
- What changed:
  - script.js: ball physics (each full shot lands, takes 1–2 small bounces and rolls out; tiny turf puff on fairway landings, sand puff in bunkers; every shot still ≤1.5 s). Numbered answer markers stay where each shot came to rest; hover, keyboard focus or tap shows e.g. "2 · Budget: CHF 500–1,000". The question card eases towards the hole when Next is pressed and the next card arrives from the other side; the card header shows "Shot X · …" with a line icon of the club (driver, wood, iron, wedge, putter). Caddie's note ("why we ask", closed by default) on questions 2–10 with the source from product-plan.md section 3; all 10 wordings are SUGGESTIONS drafted by Claude from Leon's research notes and show a "Draft" tag until Leon approves them. After the tap-in the flag sways, the camera dives into the cup and the results placeholder rises up as a scorecard; skippable with a click or Enter.
  - index.html: question card wrapper and header, cloud-shadow layer, marker layer, scorecard table on the results placeholder; the shot label moved off the hole into the card.
  - style.css: card and its motion, club icon, caddie's note, flag wave and drifting cloud shadows (both very faint), markers and labels, scorecard; reduced motion turns all movement off.
- Accessibility (U3): markers are real buttons with their text as the name; focus stays on Next during a shot and then moves to the new question; Escape closes marker labels. Tested at 375 × 667 and 1440 × 900 incl. reduced motion and real Tab key presses: no sideways scrolling, no console errors.
- Why: make the hole and the questions feel like one experience, more connected and entertaining but never overpowering; the questions and information come first (Leon). No "no tracking" claim because the site loads Google Fonts (Leon).
- Decided by: Leon (all six upgrades, iron icon, label in the card only, marker names, no caddie's note on Q1); details suggested by Claude, approved by Leon. Caddie's note wording: Leon to approve.
- Source: caddie's notes from docs/research-notes.md, sources as in product-plan.md section 3
- Criterion: U1, U2, U3, R1, design

## 2026-11-24 — Three home page options (Part 2, experiments branch)
- What changed: added design/home-1.html ("D, refined": design D taken further, editorial numbered sections), design/home-2.html ("Product story": huge type, one idea per screen, scroll reveals, sources as footnotes; inspired by product pages like Apple's) and design/home-3.html ("Modern product": dark hero with a preview of the questionnaire, crisp cards with pointer highlights; inspired by sites like Linear and Stripe), and listed them in design/index.html. Each has a nav, hero with Leon's headline and line, Start, How it works in 3 steps, a result card preview ("Example Iron A", marked as a placeholder), Why you can trust it (every fact sourced; "Free, no sign-up, no ads"), About this project (draft text, Åberg/Crans-sur-Sierre teaser with the hole drawing) and a footer with sources. index.html not changed.
- Why: the home page should look like a real, professional website, not be built around the hole (Leon)
- Decided by: Leon (sections, three directions, wording changes); designs by Claude, for Leon to choose
- Source: facts from docs/research-notes.md (Covey 2025, Summitt 2026, Today's Golfer 2026, Stachura 2026, Wunder 2026, Saternus 2018, Ferguson 2026, ASQ, Felfernig et al. 2015, PGA Tour 2023, Leon's Swiss price check)
- Criterion: design, R1

## 2026-11-24 — Questionnaire works: playing the hole shot by shot (Part 1)
- What changed:
  - script.js (rewritten): the 10 questions with Leon's exact wording, help text and options (product-plan.md section 3); all answers saved in one `answers` object (no scoring yet); Next (disabled until an answer is chosen), Back (ball returns to its previous spot without replaying the shot), Skip on question 10. Each Next plays one shot (all under 1.5 s): 1 drive with a brass tracer, 2 fairway wood that rolls into a fairway bunker, 3 bunker escape with a little sand spray, 4 layup, 5 approach into a greenside bunker, 6 splash shot with a bigger spray onto the fringe, 7 chip, 8 curving long putt, 9 lip-out round the rim, 10 tap-in, then the flag sways and the results placeholder appears. A shot can be skipped by clicking/tapping the hole or pressing Enter/Space. Camera: on phones it follows the ball (closer on the green); on laptops it shows the whole hole and eases in to the green from shot 6. Label "Shot X · ..." on the hole; no score anywhere.
  - index.html: the hole now only appears on question screens; temporary simple home page (until Leon chooses a home design); question screen, results placeholder (lists the saved answers for testing). Drawing: soft rounded trees, green about 20% bigger, new layers for the tracer and sand spray.
  - style.css: question screen (options, 2 compact columns for 5+ options on phones under 420px, number fields), shot label, results placeholder, reduced motion.
- Accessibility (U3): "Question X of 10" always shown as text; real radio buttons and labels; focus moves to each new question; aria-live announces "Question X of 10"; the drawing is hidden from screen readers; with reduced motion the ball simply appears at its new spot. Tested at 375 × 667 and 1440 × 900: no sideways scrolling, no console errors.
- Why: "The site doesn't feel like a real website yet, and there are no questions." The hole should be only for the questionnaire and feel like playing it shot by shot (Leon). Skip a shot: Leon to add.
- Decided by: Leon (shot list, labels incl. "Lip-out", skipping, hole only on question screens); animation details suggested by Claude, approved by Leon
- Source: questions from docs/product-plan.md section 3 (Leon's sources listed there); hole inspired by the 15th at Crans-sur-Sierre (PGA Tour/AP, 3 Sept 2023)
- Criterion: U1, U3, design

## 2026-11-24 — Questionnaire step 1: hole illustration, layout and home screen
- What changed: index.html (replaced skeleton: header, original SVG drawing of a par-5 hole inspired by the 15th at Crans-sur-Sierre, home screen with Leon's headline and line, inspiration credit linked to PGA Tour), style.css (design D colours and fonts as variables; phone and laptop layout). Shapes drawn with a helper script kept outside the project.
- Why: a Swiss course near where Leon lives, a Swedish player like his family's roots, and a par 5 gives enough "shots" for 10 questions (Leon, product-plan.md section 2)
- Decided by: Leon (hole idea, caption, headline); drawing and layout suggested by Claude, approved by Leon
- Source: PGA Tour/AP, 3 Sept 2023 (Åberg's shot); PGA.com (Alps view); no distances stated
- Criterion: design, U3

## 2026-11-11 — Design direction chosen: C (Morning Round), mixed with parts of A and B
- What changed: Leon chose Direction C as the base for the look. Added design/d-chosen.html, a test page of the mix (home, one question screen, one result card), and added it to design/index.html. index.html not changed yet.
  - Kept from C: full-width photo opening, light serif (Cormorant Garamond), stone/sage colours, gentle fades.
  - From A: small numbers and labels (No. 01, 01 Answer / 02 Compare / 03 Try), thin ruled lines, result card layout ("You answered" tags, numbered reasons, trade-off, dark "Before you buy" box, small sources).
  - From B: 3-card fan-out for the shortlist (calmer), segmented progress bar, result parts appearing in order, small brass accent, round arrow button.
- Why: "It's the most pleasing to look at — it feels calm, premium, trustworthy and like being out on a golf course." (Leon)
- Decided by: Leon (choice of C and of the parts to borrow); mix built by Claude
- Source: none, design choice. Reference sites: tengilemalamala.com (C), brandonyasin.com (A), moto-card.com (B)
- Criterion: design

## 2026-11-10 — Three design directions made as test pages
- What changed: added a design/ folder with three test pages, each showing the home page, one question screen and one result card with placeholder content: a-yardage-book.html (A, editorial, from brandonyasin.com), b-members-card.html (B, bold and premium, from moto-card.com), c-morning-round.html (C, calm and photo-led, from tengilemalamala.com), plus design/index.html linking them. Placeholder golf facts are taken from Johnson (Golf Digest, 2026) and Covey (MyGolfSpy, 2025) with sources shown. index.html not changed.
- Why: Leon to add (Phase 1 step in docs/roadmap.md: compare 3 directions before choosing)
- Decided by: suggested by Claude, approved by Leon
- Source: none, design choice
- Criterion: design

## 2026-11-08 — Roadmap and research notes added
- What changed: added docs/roadmap.md (5 build phases with dates and what Leon decides in each), docs/research-notes.md (copy of Leon's Google Doc research notes so Claude Code can cite sources), and pointed CLAUDE.md to both.
- Why: Leon to add
- Decided by: suggested by Claude, approved by Leon
- Source: none, planning
- Criterion: setup

## 2026-11-08 — Empty website skeleton and project brief
- What changed: created index.html (4 empty pages), style.css (starting colours as variables), script.js (Start button only, notes on the 3 algorithm stages), data/irons.json (empty), CLAUDE.md (brief for Claude Code), this build log.
- Why: Leon to add
- Decided by: suggested by Claude, approved by Leon
- Source: none, setup
- Criterion: setup

## 2026-11-08 — Tools set up
- What changed: GitHub repository created and published (public, for GitHub Pages). VS Code installed with the Claude Code extension (Opus, High effort, Manual mode) and Live Server. Claude Code was set to a local qwen2.5-coder model and was switched to Opus.
- Why: Leon to add
- Decided by: Leon, after comparing options with Claude (website builders, AI site builders, coding with Claude + GitHub Pages)
- Source: none, setup
- Criterion: setup
