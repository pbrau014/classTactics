# Resume work on classTactics

Use [pbrau014/classTactics](https://github.com/pbrau014/classTactics) as the source of truth. The repository contains the working source, approved examples, build scripts, tests and finished playbook. No prior chat or machine-specific files are needed.

## Start a new Codex session

Open the cloned **classTactics** folder as the workspace. Paste the following prompt and append the next task.

> Resume work from https://github.com/pbrau014/classTactics.git. Read `hand off/HANDOFF.md` and the repository instructions. Confirm the remote, branch, current commit and local changes. Preserve the original playbook, change log and approved examples. Use the latest repository state and my new request to determine the scope. Work in the editable source, rebuild affected outputs and report actual checks and outstanding issues. If I have not provided a new task, give me a short status summary and wait.

## Get the project

For a fresh checkout, run these commands from the parent directory.

```sh
git clone https://github.com/pbrau014/classTactics.git
cd classTactics
```

For a fresh or existing checkout, confirm where you are before editing.

```sh
git remote get-url origin
git status --short --branch
git rev-parse HEAD
git fetch origin
git log -1 --oneline origin/main
```

The remote should identify `pbrau014/classTactics`. Preserve local work. On a clean main branch, use `git pull --ff-only origin main`. If the checkout has changes or diverging commits, inspect them before integrating. For a new task, start a descriptive branch from the updated main branch, for example `git switch -c codex/map-labels`.

Read [AGENTS.md](../AGENTS.md), [RULEBOOK.md](../RULEBOOK.md), [BASE_LOCKED.md](../BASE_LOCKED.md), [BLUEPRINT.md](../BLUEPRINT.md), [TRACKER.md](../TRACKER.md), [PLANS.md](../PLANS.md) and [TASKS.md](../TASKS.md). The [rollout tracker](../src/Rollout/TRACKER.md) records the detailed lesson decisions. Check the latest commits for changes since this handoff.

## Where work stands

The fullscreen edition contains 70 lessons covering 78 source addresses. Eight merged addresses redirect to their host lessons. The presentation uses 46 animated maps and 24 other figures. The print edition has 70 bookmarks. The initial import checks are complete. No further editorial change is queued at handoff.

| Purpose | Location |
| --- | --- |
| Open the offline presentation in Chrome or Edge | [dist/Three-Class-Playbook.html](../dist/Three-Class-Playbook.html) |
| Read or print the complete playbook | [dist/Three-Class-Print.pdf](../dist/Three-Class-Print.pdf) |
| Look up the 122 change entries | [Change log](../docs/Three-Class%20Tactical%20Playbook%20-%20Change%20Log.docx) and [local release review](../src/Rollout/Release-review.html) |
| Map a source number to its current lesson | [coverage.json](../src/Rollout/coverage.json) |
| Edit the presentation | [src/Rollout](../src/Rollout/) and its [assembler](../src/Rollout/publish.cjs) |
| Inspect numerical inputs and outputs | [Model](../src/Rollout/Model/) and [reference export](../data/exports/baseline.json) |
| Recover the accepted edition | [Offline package](../src/Rollout/Three-Class-Package.zip) |

Open HTML files locally after cloning. The presentation runs without a web server. Check a source directly by appending a fragment such as `#slide-30` to the local HTML address.

## Make a change

1. Locate the source number in `coverage.json` and check whether it shares a lesson with another source. Read the corresponding change entries before altering the example.
2. Inspect `src/Rollout/publish.cjs` to identify the active inputs. It starts with `Playbook.html` and applies lesson and interface changes. Examples include `lessons.js`, `cues.js`, `directions.js`, `contexts.js`, `links.js`, `printing.js`, `fullscreen.js`, `edition.css` and `screen.css`. Editing only a generated HTML file loses the change on rebuild.
3. Preserve the [original](../original/), the change log, the Slide 6 trial and the approved eight-sample baseline. Keep the two reader-facing files in `dist/`. Keep credentials, virtual environments and local paths out of this public repository.
4. Preserve one visual per lesson. Match the visible cue to the instruction and the individual ship’s role. Entering the map pauses playback. A specific object supplies its tip in the text area. Keep alternatives local to the relevant cue.
5. Rebuild and check the affected lessons. Record decisions and any unfinished work in the project trackers before handing off.

## Build and verify

Use Node.js 22 or newer and Python 3.12 or newer. The standard HTML build and Node tests use built-in modules. From the repository root, create a local Python environment once.

```sh
python -m venv .venv
```

On Windows PowerShell, run the following commands. On macOS or Linux use `.venv/bin/python` in place of `.venv\Scripts\python.exe`.

```powershell
.\.venv\Scripts\python.exe -m pip install pytest
npm run build
npm test
.\.venv\Scripts\python.exe -m pytest -q tests --tb=short
git diff --stat
git status --short
```

On an unchanged checkout, `git diff --exit-code -- dist` should succeed. Both test suites check [checksums.json](../checksums.json). If a planned edit changes a release hash, review the actual output and obtain approval for the new baseline before changing that hash. Preserve the protected source hashes.

**Print changes.** The standard build copies an existing PDF. When lesson content or print layout changes, build the HTML first. Install `requirements.txt` in the local environment and make Playwright and Chrome available. From `src/Rollout`, run `node paper.cjs` and then `python join.py` with the environment activated. Return to the repository root and run `npm run build` again. Inspect the PDF and verify its bookmarks. The recovery ZIP is a separate snapshot and is not refreshed by the standard build.

**Browser checks.** With Playwright, Chrome and Edge available, run `node screen-test.cjs` and `node focus-test.cjs` from `src/Rollout` for fullscreen changes. Check 1080p and 4K, Escape inside the embedded Slide 6 player, navigation, individual tips, seeking and retry as applicable. Simulated viewports do not establish physical display performance.

**Model changes.** Ordinary presentation edits need no Wolfram installation. Follow the repository guest instructions for symbolic regeneration. Use `scripts/wolfram/model.wl` and verify the reference with both test suites. Lesson time is illustrative. Reader feedback was waived and memory thresholds are advisory. Keep further reviews to one focused pass for major issues unless the owner asks for more.

## Finish the session

Review the diff, commit only the requested changes and push the authorized branch. Check [GitHub Actions](https://github.com/pbrau014/classTactics/actions) on Windows and Ubuntu. Report the commit, changed files, tests, protected-file integrity and any remaining decisions. Leave a concrete next step in the tracker when work remains.
