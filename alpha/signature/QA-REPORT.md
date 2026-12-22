# Signature Alpha QA · 2026-12-22

Review status is partial. No historic PASS records count toward these results.

| Check | Observed result |
|---|---|
| UI01 | Uploaded V3 copy, workspace V3 and Alpha ZIP baseline match byte for byte. Uploaded Alpha matches its ZIP copy. Originals backed up in scratch. See evidence/input.json. |
| UI02 | Original shell and features retained. 56 adapted V3 feature checks passed. |
| UI03 | Integrated public-feedback adapter, shared policy, adaptive replay, actors, dialogue memory and Number encounters. Cipher analysis and disclosure coverage remain partial. |
| UI04 | Existing assistant area shows speaker identity. Diamond animation and reduced-motion state verified in Chromium. |
| UI05 | 30 batches of 490 passed. 162 browser screenshots and additional live interaction checks. Device and wider browser acceptance open. |
| UI06 | Standalone offline HTML and evidence bundle prepared for review. |

## Test scope

The AC06 loop order is ECHO × VERITAS × configuration × difficulty × protocol × interaction mode. Each of 14,700 configurations plays the two-turn winning fixture and an exhaustion fixture against the compiled coordinator. 129,850 submissions, 3,528 adaptive joins and 50,078 automatic lines, zero failed configurations. Tests check terminal rejection, speaker membership, bilingual fields, the recent-five window, quiet modes and shared ledger counters. Cached evidence depends only on public rows and actor. See tests/matrix.js and evidence/results.json.

The separate guards exercise RE01 through RE05 on Number evidence with a forced low random draw, 20 denied authorization cases, four invalid guesses, denied unverified consensus and delayed arrival on turn three across 12 protocol and level pairs. The matrix itself did not trigger RE01. Guard results are separate. The 56 VM tests exercise both games, localization, daily state, all transmission unlocks, achievements, sound guards, sharing, storage failure and import validation. They use the original V3 harness adapted for changed behavior.

Chromium 158.0.8127.0 opened local files offline. Browser input covered startup, difficulty choice, keypad, winning and exhausting a Number game, invalid Cipher input, Cipher success and exhaustion, language switching, save, reload, V3 migration, adaptive entry and each configuration paired with one mode. No page errors. The legacy test injects a real V3 save before startup and checks its original string afterward. See evidence/browser.json and evidence/interactions.json.

Standalone SHA-256 is e3bfcee11b2a983d626f214d2278ed3069e54b68bf86573c77f08fa661711dd4. See KNOWN-LIMITATIONS.md for open acceptance items.
