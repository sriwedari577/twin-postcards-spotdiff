// scenes.js — the ten Twin Postcards places, easiest first, hardest last.
// Every scene hides exactly 10 changes; later places give you less time.
import { harbour } from './scene-harbour.js';
import { market } from './scene-market.js';
import { bakery } from './scene-bakery.js';
import { garden } from './scene-garden.js';
import { farm } from './scene-farm.js';
import { train } from './scene-train.js';
import { aquarium } from './scene-aquarium.js';
import { nightfair } from './scene-nightfair.js';
import { library } from './scene-library.js';
import { cabin } from './scene-cabin.js';

export const SCENES = [harbour, market, bakery, garden, farm, train, aquarium, nightfair, library, cabin];
export const DIFFS_PER_SCENE = 10;
export const TOTAL_DIFFS = SCENES.length * DIFFS_PER_SCENE;
