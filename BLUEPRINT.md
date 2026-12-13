# Build flow

The trial and eight examples feed the rollout baseline. src/Rollout/publish.cjs combines the baseline, source notes and local overlays into a self-contained HTML file. The print workflow combines one print per lesson into a bookmarked PDF. scripts/build.cjs runs the HTML assembler, then stages the two release artifacts in dist. The Wolfram reference is independently checked by Node and Python.
