# Slide 6 retest
Tested offline in Windows Chrome and Edge. Source HTML preserved. This report supersedes the six findings in verification/Results.md for this working copy only.

## 1. Memory reuse
The bounded decoder stores each patch once as pixel data, immediately closes temporary bitmaps and retires the scratch canvas after decoding. A hard 128 MiB limit applies to patch data. Estimated active surfaces include the background and display. The browser process has other allocations.

| Browser | Warm private MiB | After 10 cycles and 30 s idle | Change | Active surfaces MiB |
|---|---:|---:|---:|---:|
| chrome | 556 | 424 | -132 | 137 |
| msedge | 571 | 532 | -39 | 137 |

Each cycle seeks 24 times on each route. Garbage collection was requested before settled samples. This is a single-lesson test. The full sequence across slides 6, 78 and 32 requires later builds.

## 2. Small displays
The 390 px viewport now stacks the panel below the map, with 17 px body text and 44 px answer buttons. Enlarge map provides a scrollable detail view with 18.6 px map labels. The fitted overview still has small labels. There is also an object selector. Tests included touch emulation, pin and unpin, keyboard steps and retry, scaled 4K and a 960 px layout proxy for zoom.

## 3. Print
Cold and mid-route landscape PDFs contain one page with the same opening, choices, local alternative and separated explanation. The two Chrome print rasters matched exactly. Live targets and clock are suppressed. See chrome-warm.pdf and msedge-cold.pdf.

## 4. Seeking
Both browsers returned identical frame hashes at all 12 sampled reverse seeks after matching the background to the GIF palette. All 429 GIF timestamps and centers passed. At both resolutions the largest observed target alignment error was under 0.50 CSS px.

## 5. Recovery and keyboard focus
Forced bitmap decode failure disabled playback, kept the starting map and offered Retry. Accessible map buttons expose pressed state. Retry returns focus to the prediction heading. Both browsers passed the inspected keyboard, pin, reveal, hidden-state simulation and tap checks. See suite.log, stress.log, panel.log and extra.log.

## 6. Smoothness and response
All 16 route, rate and viewport runs observed every frame. The largest absolute difference between the measured run and scheduled duration was 10 ms. Frame index sampling does not measure physical panel refresh. Three additional Edge runs of route A at 1080p and 1× showed no skipped indices.

| Browser | CSS width and pixel ratio | Cold p95 ms | Seek p95 ms | Tip p95 ms | Slowest tip ms |
|---|---|---:|---:|---:|---:|
| chrome | 1920 @ 1× | 285.4 | 22.4 | 20.0 | 117.4 |
| chrome | 3840 @ 1× | 408.7 | 28.0 | 14.9 | 17.9 |
| chrome | 1920 @ 2× | 275.8 | 20.9 | 19.6 | 19.9 |
| msedge | 1920 @ 1× | 269.7 | 21.1 | 14.5 | 20.2 |
| msedge | 3840 @ 1× | 287.3 | 25.0 | 14.4 | 16.0 |
| msedge | 1920 @ 2× | 242.8 | 21.3 | 18.4 | 20.0 |

20 fresh offline contexts per setting in a reused browser. Tip measurements use a synthetic pointer event and two paint callbacks. The limits apply to the 95th percentile. Review individual slow samples in the raw data. Some tests ran concurrently. Wolfram 15.0.1 reproduced both earlier JSON files twice. Python and Node accepted the fixture and rejected the intentionally wrong arrival.

## Outstanding
A reader and a pair of readers should try the decision independently. Physical 4K, physical touch, actual assistive speech and printer checks remain open. Firefox and the Ubuntu guest were unavailable. Other lessons, whole-deck navigation, cross-lesson memory, and publication require separate approval.

Working HTML SHA-256  bc4ca694bee44d57b29553b46e2b7456655fe8ce5e810d931c15c870d5b4763e
