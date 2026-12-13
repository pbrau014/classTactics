# classTactics

An offline, interactive three-class playbook for World of Warships. The 70 lessons include 46 animated maps and 24 reference or decision figures.

## Open the playbook

Download [Three-Class-Playbook.html](dist/Three-Class-Playbook.html) using GitHub’s download button and open it locally in Chrome or Edge. Choose **Full screen** to fit the lesson to the display. Press **Esc** to leave full screen. During playback, move the pointer onto a map to pause and point at a marker for its explanation.

[Printable edition](dist/Three-Class-Print.pdf) · [Complete offline package](src/Rollout/Three-Class-Package.zip) · [Change log](docs/Three-Class%20Tactical%20Playbook%20-%20Change%20Log.docx)

## Reproduce the edition

Use Node.js 22 or newer. From the repository root, run `npm run build` and `npm test`. No server is required. The build runs the edition assembler in src/Rollout and copies both deliverables to dist. The print PDF is a verified build input. To regenerate it after a lesson change, run `node paper.cjs` and then `python join.py` from src/Rollout using Playwright with Chrome and a project virtual environment with pypdf. Rebuild dist afterward.

For Python checks create a local .venv, activate it, install requirements.txt and run `python -m pytest -q`. The Wolfram notebook and trajectories are under src/Rollout/Model. See RULEBOOK.md for the exported reference and tolerance.

## Project files

- original contains the preserved input HTML. docs contains the original change log.
- src/Slide-06 and src/Eight-Samples retain the trial and approved sample baseline.
- src/Rollout contains editable lesson scripts, templates, GIFs, model, assembly scripts, browser tests, review records and release archive. Open Release-review.html locally beside its companion files.
- dist contains only the standalone HTML and printable PDF.

The diagrams use illustrative timing. Historical tests and intermediate outputs are retained for comparison. Local paths were removed from four archived negative-test logs.
