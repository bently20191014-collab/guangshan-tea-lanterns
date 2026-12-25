// Entry point: wires world, player, quests, UI and systems into the game loop.
import { WORLD, LANDMARKS } from "./world/landmarks";
import { createPlayer, stepMovement } from "./player/movement";
import { Camera } from "./player/camera";
import { QuestChain } from "./quests/quest-chain";
import { DayNight } from "./systems/day-night";

export interface GameState {
  started: boolean; won: boolean; stage: number;
  discovered: Record<string, boolean>; t: number;
}

export function createGame() {
  const state: GameState = { started: false, won: false, stage: 0, discovered: {}, t: 0 };
  const player = createPlayer(1800, 2240);           // south gate of Guangshan town
  const camera = new Camera(player.x, player.y - 60);
  const quests = new QuestChain();
  const dayNight = new DayNight();
  return { state, player, camera, quests, dayNight, world: WORLD, landmarks: LANDMARKS,
           step: (dt: number, input: { mx: number; my: number; run: boolean }) => {
             stepMovement(player, input, dt);
             camera.follow(player, dt);
             quests.update(player, state);
             dayNight.update(dt, state.stage);
             state.t += dt;
           } };
}
