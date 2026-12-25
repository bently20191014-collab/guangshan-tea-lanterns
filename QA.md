# GUANGSHAN: Tea & Lanterns V2 - QA evidence

Date: 2026-12-25 (China). Independently rebuilt from V1; Devin V2 remained suspended and unexported.

## Final pass
- Node: 11/11 tests pass (including precise six Chinese landmark labels and hidden-light collection/persistence).
- Chrome via Playwright, real physical NVIDIA GTX 1080 Direct3D11 renderer. Actual 1920x1080 viewport; internal AUTO scale changes, HIGH uses 1.0.
- Entire main path through actual browser controls: 16 interactions (3 tea pickups, tea delivery, 3 prop pickups, troupe return, 8 lanterns). All 6 landmarks discovered. Finale, continue exploring, persisted reload and reset all passed.
- 0 JavaScript exceptions; 0 HTTP(S) requests. No synthetic state jumps in the main-playthrough test.
- Hidden golden lantern reward verified in unit test, not an additional complete real-browser route.

## Frame timing (sampled 1.5s windows, not a guarantee of every frame)
- GPU: ANGLE (NVIDIA, NVIDIA GeForce GTX 1080 (0x00001B80) Direct3D11 vs_5_0 ps_5_0, D3D11)
- 21 windows: mean FPS of each window ranges 60.00-60.01; median 60.00; worst sampled p95 frame time 16.8 ms.
- Low preset and high preset tested at opening; later AUTO scale reached full native resolution. Snapshot metrics are reproducible via tests/browser_hardware_qa.py. Hardware varies.

| checkpoint | FPS | p95 ms | scale | calls | triangles |
|---|---:|---:|---:|---:|---:|
| low-preset-opening | 60.01 | 16.8 | 0.58 | 190 | 207104 |
| 01-town.jpg | 60.01 | 16.8 | 1.00 | 190 | 207104 |
| arrive-0 | 60.00 | 16.7 | 0.95 | 105 | 152964 |
| 02-terraces.jpg | 60.00 | 16.8 | 1.00 | 124 | 158718 |
| arrive-1 | 60.00 | 16.8 | 1.00 | 96 | 152400 |
| arrive-2 | 60.01 | 16.8 | 1.00 | 84 | 130000 |
| arrive-3 | 60.01 | 16.7 | 1.00 | 110 | 72108 |
| arrive-4 | 60.00 | 16.8 | 1.00 | 97 | 109202 |
| arrive-5 | 60.00 | 16.7 | 1.00 | 95 | 60008 |
| 03-lake-temple.jpg | 60.00 | 16.7 | 1.00 | 84 | 48532 |
| arrive-6 | 60.01 | 16.7 | 1.00 | 90 | 43622 |
| arrive-7 | 60.01 | 16.7 | 1.00 | 107 | 131064 |
| arrive-8 | 60.00 | 16.7 | 1.00 | 154 | 93534 |
| arrive-9 | 60.01 | 16.8 | 1.00 | 197 | 100346 |
| arrive-10 | 60.00 | 16.8 | 1.00 | 183 | 84678 |
| arrive-11 | 60.00 | 16.7 | 1.00 | 174 | 90210 |
| arrive-12 | 60.00 | 16.7 | 1.00 | 153 | 79444 |
| 04-night-market.jpg | 60.01 | 16.7 | 1.00 | 180 | 186848 |
| arrive-13 | 60.00 | 16.7 | 1.00 | 178 | 186586 |
| arrive-14 | 60.00 | 16.7 | 1.00 | 135 | 78136 |
| arrive-15 | 60.01 | 16.8 | 1.00 | 119 | 68360 |

## Genuine captures
Each was captured from live Chrome at a distinct quest stage, no compositing or editing.
- 01-town.jpg: 1200x720, 173261 bytes, chapter 1.
- 02-terraces.jpg: 1200x720, 127845 bytes, chapter 1.
- 03-lake-temple.jpg: 1200x720, 114375 bytes, chapter 3.
- 04-night-market.jpg: 1200x720, 160890 bytes, chapter 4.

## Competition kit and packaging
- Two builds: all output path hashes identical (42 files).
- dossier.json SHA-256: ceba4d108bde6c4c8e0bab28e02689f2f569ce22806b163d65858de2217e3e57
- dossier.json size: 829961 bytes.
- Vendor kit SHA-256 unchanged. Node 24 on Windows; official Node 22 evaluator not run here.
- Private source and playable ZIP only. Authentic transcript eligibility is still unresolved; no contest submission. Sound generation unavailable; game is silent.
