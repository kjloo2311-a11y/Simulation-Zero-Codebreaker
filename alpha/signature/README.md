# Simulation Zero V4.0 Alpha · Signature Restoration Edition

Open Simulation-Zero-V4.0-Alpha-Signature.html in a browser. The game needs no server, downloads or account. Choose AI Lab → Dual AI and open a new round. Existing sessions retain their original cast. Random AI is the default. Adaptive starts with one speaker and may add the second as play progresses. Use the interaction selector for Silent or On Demand. The four original tabs remain.

## Reproduce

Run these commands from this directory. The build uses Python 3. Tests use Node 24, Python Playwright, Chromium and Pillow. Set CHROME to the browser executable if needed. No test packages are needed to play.

```sh
python3 build.py
node tests/features.js
node tests/guards.js
node tests/matrix.js
python3 tests/browser.py
python3 tests/interactions.py
python3 tests/compare.py
```

The build regenerates tests/engine.js from the same inline module included in the HTML. The matrix checks that equality before starting. Compare screenshots using evidence/screens. The review branch includes the comparison sheet, two examples and machine-readable summaries. The delivery ZIP includes every PNG and batch record. To repeat the input inventory supply a directory of the original inputs to tests/audit.py.

See MIGRATION-GUIDE.md before importing. This is a review build. Production and the novel are outside its scope.
