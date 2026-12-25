[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/bently20191014-collab/guangshan-tea-lanterns/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/bently20191014-collab/guangshan-tea-lanterns/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

# GUANGSHAN: Tea & Lanterns | V2 Dot handoff

This independently rebuilt version starts from the previously delivered V1 source, not the inaccessible suspended Devin V2 workspace. V1 is retained unchanged. Open **game/index.html** in Chrome or Edge; all assets are local. No server or installation is required.

## V2 additions

- Reworked terrain and distant ridges, tea rows, town storefronts, stone paving, water shader, sails, lakeshore vegetation, temple courtyards and day/night lighting.
- More compact bilingual task panel, six named travelogue stamps and a satisfying finale with continued exploration.
- Actual 1080p hardware-accelerated FPS verification on NVIDIA GeForce GTX 1080 (see QA.md). Press **Q** to cycle AUTO/HIGH/MEDIUM/LOW, or click the quality button. Press **F** or click FPS for actual frame timings, render resolution and draw count. Automatic render scaling changes internal resolution to preserve smoothness.
- Original four-chapter quest, optional guided cycling, three hidden lanterns, local save and zero external network requests are preserved.
- Browser regression procedure: run tests/browser_hardware_qa.py with Python Playwright installed and a hardware-accelerated Windows Chrome or Edge. The script runs the entire game using real controls, re-captures four screenshots, checks save/reload/reset and emits hardware-qa.json. It changes only its own fresh browser context and output files.
- Private delivery, no competition submission or wallet signing. The original transcript qualification issue remains; do not fabricate provenance. The title and county spelling are Guangshan / 光山.

# 光山 · 茶与灯 / GUANGSHAN: Tea & Lanterns

An original, silent, single-player, low-poly 3D open-world festival game. This is a **fictionalized** landscape inspired by Guangshan, China, not a reconstruction of real buildings or geography. Everything the browser loads is inside `game/`; no account, backend, network request, telemetry, music or audio assets.

## Play

Open `game/index.html` in desktop Chrome directly, including while offline. Start in the county town looking down its lantern avenue. The yellow floating diamond and red minimap route mark your current destination. Complete four chapters: gather three spring tea shoots in Dasushan; bring them to the tea shop in town; recover three flower-drum opera props near the shrine, lake and temple in any order and return them to Mei; then light eight numbered festival lanterns along the town avenue. Remain free to roam afterward. Six sites have collectible stamps; three secret golden lanterns grant a faster bicycle.

| Key | Action |
|---|---|
| W/A/S/D or arrow keys | Walk or steer |
| Mouse drag; wheel | Look around; zoom |
| E or Space | Interact when prompted |
| B | Get on/off bicycle |
| G | Follow/stop the plotted safe route; steering takes control |
| Z / X | Rotate camera |
| M | Travelogue and discoveries |
| N | Switch day/night after the opera begins |

Click a discovered place on the minimap to pin a side trip. Pedaling is faster on roads; completing the secret-light collection increases road speed. Follow-road is optional: any objective may be reached manually. Your progress and position are stored in this browser's localStorage. Travelogue > “Start a new festival” resets after confirmation. If storage is disabled, play continues for this visit.

## Build

Use Node.js 22.18 or later, standard library only:

```sh
node --test tests/game.test.mjs
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

The official, unmodified `vendor/makefun-game.ts` is SHA-256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`. The root entrypoint uses it to copy `game/` and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and write the official deterministic `dossier.json`. Verify equal output hashes by rebuilding into clean separate directories. Opening `game/index.html` does not require running the build.

## Originality and licenses

All level layout, procedural meshes, silhouettes, UI, prose and game logic were made for this project. Author-created code and art are MIT under `LICENSE`. The only third-party runtime is Three.js r159 (MIT, `game/THREE-LICENSE.txt`) vendored as `game/three.min.js`. The brush subset is Ma Shan Zheng from Google Fonts under SIL OFL 1.1 (`game/OFL.txt`). The separate official make.fun kit file is supplied byte-for-byte as required and has its own upstream terms. No commercial characters, assets, music or synthetic audio are used. Future audio can be added only as a separately opt-in feature; the delivered game is silent.

## Official rules and submission gate

The official [bounty brief](https://make.fun/bounty/best-open-world-game-20261224-0000), [requirements](https://make.fun/api/competitions/best-open-world-game-20261224-0000/requirements) and [agent guide](https://make.fun/skill.md) were checked on 2026-12-24. Official entries close **2026-12-27 00:00 UTC**; the project's internal candidate target is **2026-12-26 12:00 UTC**. The webpage's brief says “public GitHub repository (or a source bundle),” whereas the API lists `repo_url` and `commit_sha` for a public repository as *required* fields. This private/local handoff is not a submitted entry and is intentionally not eligible for entry as-is. No wallet signing, fees, uploads or publication were performed.

The official rules require authentic session transcripts, instruction files and a system prompt/run record. Before any submission, the owner must obtain the authentic full Devin session record and all associated child sessions from the platform, verify that the official kit `bundle` imports it, and use its `--redact` / `--redact-secret-file` facility to remove personal details and credentials before reviewing the bundle. Do **not** synthesize transcript text or invent token usage. The [guide](https://make.fun/skill.md) warns that `--devin-cloud` can fetch only chat, without tool calls, file edits or per-request usage; such an export may fail provenance gates. The published `handed_over_places: none` means a self-exported handover cannot claim a paid place. If an adequate native record cannot be exported, do not assert eligibility or submit. The screenshots are direct browser captures, not generated composites. All submission, repository-publication and external actions remain gated on explicit owner review.

See `QA.md` for measured checks and limitations.
