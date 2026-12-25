[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/bently20191014-collab/guangshan-tea-lanterns/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/bently20191014-collab/guangshan-tea-lanterns/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

# GUANGSHAN: Tea & Lanterns 光山·茶与灯

A bright, warm open-world walk through **Guangshan, Henan** — the hometown
behind the game. You are a young person who has come home for the New Year:
pick spring tea on the Dasu Mountain terraces, carry it into the county town,
help the Huagu opera troupe recover its lost props, and light eight fortune
lanterns as night falls.

**Play it:** open `game/index.html` in a desktop browser. That is the whole
install — one self-contained file, fully offline, zero network requests, no
assets, no CDN. (Canvas 2.5D oblique projection, hand-drawn vector art.)

## The world

One traversable map (3600 × 2600 world units) with a road network connecting
six landmarks, each with a codex entry unlocked by walking near it:

| Landmark | What you will see |
|---|---|
| 大苏山茶园 Dasu Tea Terraces | Six contour terraces, tea-bush rows, mist, summit flag |
| 泼陂湖 Pobei Lake | Blue lake, fishing boat, reeds, sparkle |
| 净居寺 Jingju Temple | Golden double-eave hall, 5-storey pagoda, the famous 同根三异树 (three trees, one root) |
| 司马光祠 Sima Guang Memorial | Memorial hall, the famous vat （缸） and stone, 警枕 stele |
| 花鼓戏台 Huagu Opera Stage | Red curtain, performers, drums, bunting |
| 光山县城 Guangshan Town | Tea shop, inn, bookshop, lantern shop, paifang gate |

Plus rice paddies, blossom trees, pines, seven named NPCs, drifting clouds
and cloud shadows, falling petals, and a day–night cycle (press **N**).

## How to play

- **Move:** WASD / arrow keys, or click (and hold) to walk there. **Shift** to run.
- **N** toggles day/night, **C** opens the landmark codex, **H** reopens the title.
- The gold star on the minimap and the bouncing **!** marker (with distance)
  always point at the current objective.

### Quest chain (4 chapters, then free roam)

1. **采春茶 Pick spring tea** — collect 5 glowing tea baskets on the Dasu terraces.
2. **送茶进城 Deliver the tea** — carry it to the tea shop in Guangshan town.
3. **找回行头 Recover the props** — the opera troupe lost its drumsticks
   (Pobei Lake), fan (Sima Guang Memorial) and headdress (Jingju Temple);
   bring all three back to the Huagu stage.
4. **点亮福灯 Light the fortune lanterns** — night falls; walk to each of the
   8 lanterns in town and by the stage to light it. Ending screen, then free
   exploration and codex completion (6/6).

Progress (stage + codex) is kept in `localStorage`.

## Screenshots

`screenshots/` holds four real headless-Chromium renders of the game at
1280×720 (JPEG, each ≤ 256 KiB), staged deterministically through the game's
own URL parameters — `game/index.html?scene=town|tea|lake|night` places the
player, camera, quest stage and time of day in the real game; nothing is
composited or edited:

1. `01-town-mountain.jpg` — county town, paifang gate, Dasu ranges on the
   horizon, minimap + quest marker (cover).
2. `02-tea-terraces.jpg` — tea terraces, collectible spring tea, tea picker.
3. `03-lake-temple.jpg` — Jingju Temple + pagoda beside Pobei Lake, prop marker.
4. `04-night-lanterns.jpg` — night town, lit fortune lanterns, next-lantern marker.

## Source structure — please read honestly

- `game/index.html` (~47 KB) is the **complete playable runtime**, inlined in
  one file so it runs offline with no build step and no requests.
- `src/` contains 22 small single-responsibility TypeScript modules
  (`world/`, `player/`, `quests/`, `ui/`, `systems/`, `render/`, `audio/`,
  `input/`) that mirror the runtime's systems one-to-one: same landmark
  coordinates, road polylines, quest data, movement/camera math and palettes,
  each with a one-line header stating its responsibility. They are the
  readable modular outline of the game. **They are not bundled or executed**
  — there is no build pipeline; the shipped game is the inlined runtime.
  Rendering routines that are long canvas drawing code are represented in
  `src/` by their data, palettes and layout constants with a pointer to the
  runtime implementation.

## Verified (headless Chromium, 1280×720)

- Loads with **zero console errors** and **zero network requests**
  (only the local `file://` document itself).
- Keyboard movement moves the player; the full quest chain was driven
  end-to-end (5 tea → tea shop → 3 props → stage → 8 lanterns → win state,
  codex 6/6) through the game's proximity logic.
- `game/index.html` is well under the 1 MiB limit; all four screenshots are
  1280×720 and under 256 KiB.

## Still needed for an actual make.fun submission

This folder is a playable fallback package only. **Nothing has been
submitted.** To enter the bounty, the following still have to happen, by the
account owner:

1. Create a **public GitHub repository after the contest start** (or prepare
   a source bundle), with this `LICENSE` at the root.
2. Add the contest kit: root **`main.ts`** (Node 22 standard library only)
   plus **`vendor/makefun-game.ts` copied unmodified** from the official
   kit, generating `dossier.json` and copying `game/` + `screenshots/` to
   `/output`, byte-identical across two sandbox runs. (The kit file was not
   available when this fallback was built, so it is deliberately not faked.)
3. Attach the **AI-agent session transcripts** used to build the game
   (sessions started after the contest opened, ≤ 200 MB).
4. **Sign the entry message with the owner's Solana wallet** (prize USDC is
   paid to that wallet) and submit on make.fun before the deadline
   (Beijing 2026-12-27 08:00), respecting the daily/total submission limits.
