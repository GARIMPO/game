import type { DirectionalFrames, MarcosAnimState, SpriteFrameMeta } from '../types';

const BASE = '/assets/aistudio/clara';

const IDLE_DOWN: SpriteFrameMeta = {
  id: 'clara_idle_down',
  src: `${BASE}/idle_down.png`,
  width: 86,
  height: 165,
};

const IDLE_UP: SpriteFrameMeta = {
  id: 'clara_idle_up',
  src: `${BASE}/idle_up.png`,
  width: 85,
  height: 166,
};

const IDLE_LEFT: SpriteFrameMeta = {
  id: 'clara_idle_left',
  src: `${BASE}/idle_left.png`,
  width: 78,
  height: 162,
  nativeFacing: 'left',
};

const IDLE_RIGHT: SpriteFrameMeta = {
  id: 'clara_idle_right',
  src: `${BASE}/idle_right.png`,
  width: 76,
  height: 162,
  nativeFacing: 'right',
};

const WALK_DOWN: SpriteFrameMeta[] = [
  { id: 'clara_walk_down_01', src: `${BASE}/walk_down_01.png`, width: 86, height: 165 },
  { id: 'clara_walk_down_02', src: `${BASE}/walk_down_02.png`, width: 81, height: 167 },
  { id: 'clara_walk_down_03', src: `${BASE}/walk_down_03.png`, width: 86, height: 166 },
  { id: 'clara_walk_down_04', src: `${BASE}/walk_down_04.png`, width: 82, height: 168 },
];

const WALK_UP: SpriteFrameMeta[] = [
  { id: 'clara_walk_up_01', src: `${BASE}/walk_up_01.png`, width: 86, height: 168 },
  { id: 'clara_walk_up_02', src: `${BASE}/walk_up_02.png`, width: 82, height: 169 },
  { id: 'clara_walk_up_03', src: `${BASE}/walk_up_03.png`, width: 86, height: 167 },
  { id: 'clara_walk_up_04', src: `${BASE}/walk_up_04.png`, width: 81, height: 167 },
];

const WALK_RIGHT: SpriteFrameMeta[] = [
  { id: 'clara_walk_right_01', src: `${BASE}/walk_right_01.png`, width: 86, height: 162, nativeFacing: 'right' },
  { id: 'clara_walk_right_02', src: `${BASE}/walk_right_02.png`, width: 85, height: 163, nativeFacing: 'right' },
  { id: 'clara_walk_right_03', src: `${BASE}/walk_right_03.png`, width: 87, height: 162, nativeFacing: 'right' },
  { id: 'clara_walk_right_04', src: `${BASE}/walk_right_04.png`, width: 86, height: 162, nativeFacing: 'right' },
];

const WALK_LEFT: SpriteFrameMeta[] = [
  { id: 'clara_walk_left_01', src: `${BASE}/walk_left_01.png`, width: 87, height: 162, nativeFacing: 'left' },
  { id: 'clara_walk_left_02', src: `${BASE}/walk_left_02.png`, width: 86, height: 162, nativeFacing: 'left' },
  { id: 'clara_walk_left_03', src: `${BASE}/walk_left_03.png`, width: 86, height: 162, nativeFacing: 'left' },
];

const RUN_DOWN: SpriteFrameMeta[] = [
  { id: 'clara_run_down_01', src: `${BASE}/run_down_01.png`, width: 92, height: 157 },
  { id: 'clara_run_down_02', src: `${BASE}/run_down_02.png`, width: 89, height: 157 },
];

const RUN_RIGHT: SpriteFrameMeta[] = [
  { id: 'clara_run_right_01', src: `${BASE}/run_right_01.png`, width: 104, height: 149, nativeFacing: 'right' },
  { id: 'clara_run_right_02', src: `${BASE}/run_right_02.png`, width: 89, height: 155, nativeFacing: 'right' },
  { id: 'clara_run_right_03', src: `${BASE}/run_right_03.png`, width: 101, height: 159, nativeFacing: 'right' },
  { id: 'clara_run_right_04', src: `${BASE}/run_right_04.png`, width: 107, height: 150, nativeFacing: 'right' },
];

const SQUAT_DOWN: SpriteFrameMeta = {
  id: 'clara_squat_down',
  src: `${BASE}/squat_down.png`,
  width: 80,
  height: 135,
};

const SQUAT_RIGHT: SpriteFrameMeta = {
  id: 'clara_squat_right',
  src: `${BASE}/squat_right.png`,
  width: 78,
  height: 133,
  nativeFacing: 'right',
};

const DIAG = '/assets/aistudio/clara_diag';

// --- Novos sprites diagonais nativos da Clara (tamanho idêntico ao idle_down) ---

const DIAG_DOWN_RIGHT: SpriteFrameMeta[] = [
  { id: 'c_diag_dr_01', src: `${DIAG}/down_right_01.png`, width: 85, height: 165 },
  { id: 'c_diag_dr_02', src: `${DIAG}/down_right_02.png`, width: 84, height: 162 },
  { id: 'c_diag_dr_03', src: `${DIAG}/down_right_03.png`, width: 84, height: 162 },
  { id: 'c_diag_dr_04', src: `${DIAG}/down_right_04.png`, width: 87, height: 162 },
];

const DIAG_DOWN_LEFT: SpriteFrameMeta[] = [
  { id: 'c_diag_dl_01', src: `${DIAG}/down_left_01.png`, width: 78, height: 165 },
  { id: 'c_diag_dl_02', src: `${DIAG}/down_left_02.png`, width: 83, height: 162 },
  { id: 'c_diag_dl_03', src: `${DIAG}/down_left_03.png`, width: 85, height: 162 },
  { id: 'c_diag_dl_04', src: `${DIAG}/down_left_04.png`, width: 87, height: 162 },
];

// Diagonais de costas apenas com quadros sem rosto (removidos 03 e 04 onde o rosto aparecia)
const DIAG_UP_RIGHT_IDLE: SpriteFrameMeta = {
  id: 'c_diag_ur_01',
  src: `${DIAG}/up_right_01.png`,
  width: 85,
  height: 165,
};
const DIAG_UP_RIGHT_STEP: SpriteFrameMeta = {
  id: 'c_diag_ur_02',
  src: `${DIAG}/up_right_02.png`,
  width: 74,
  height: 162,
};
const DIAG_UP_RIGHT: SpriteFrameMeta[] = [
  WALK_UP[1],
  DIAG_UP_RIGHT_STEP,
  WALK_UP[3],
  DIAG_UP_RIGHT_STEP,
];

const DIAG_UP_LEFT_IDLE: SpriteFrameMeta = {
  id: 'c_diag_ul_01',
  src: `${DIAG}/up_left_01.png`,
  width: 85,
  height: 165,
};
const DIAG_UP_LEFT_STEP: SpriteFrameMeta = {
  id: 'c_diag_ul_02',
  src: `${DIAG}/up_left_02.png`,
  width: 74,
  height: 161,
};
const DIAG_UP_LEFT: SpriteFrameMeta[] = [
  WALK_UP[1],
  DIAG_UP_LEFT_STEP,
  WALK_UP[3],
  DIAG_UP_LEFT_STEP,
];

/**
 * Manifesto de movimentação 8 direções da Clara (visão superior estilo Harvest Moon / Zelda).
 * Os quadros nativos da esquerda são combinados com os direitos espelhados;
 * as 4 diagonais usam os 16 novos sprites nativos em escala 1:1.
 */
export const CLARA_TOPDOWN_FRAMES: Record<MarcosAnimState, DirectionalFrames> = {
  idle: {
    down: [IDLE_DOWN],
    up: [IDLE_UP],
    left: [IDLE_LEFT],
    right: [IDLE_RIGHT],
    down_right: [DIAG_DOWN_RIGHT[0]],
    down_left: [DIAG_DOWN_LEFT[0]],
    up_right: [DIAG_UP_RIGHT_IDLE],
    up_left: [DIAG_UP_LEFT_IDLE],
  },
  walk: {
    down: WALK_DOWN,
    up: WALK_UP,
    right: WALK_RIGHT,
    left: [WALK_LEFT[0], WALK_LEFT[1], WALK_LEFT[2], WALK_RIGHT[1]],
    down_right: DIAG_DOWN_RIGHT,
    down_left: DIAG_DOWN_LEFT,
    up_right: DIAG_UP_RIGHT,
    up_left: DIAG_UP_LEFT,
  },
  run: {
    down: RUN_DOWN,
    up: WALK_UP,
    right: RUN_RIGHT,
    left: RUN_RIGHT,
    down_right: DIAG_DOWN_RIGHT,
    down_left: DIAG_DOWN_LEFT,
    up_right: DIAG_UP_RIGHT,
    up_left: DIAG_UP_LEFT,
  },
  jump: {
    down: [RUN_DOWN[0]],
    up: [WALK_UP[1]],
    right: [RUN_RIGHT[0]],
    left: [RUN_RIGHT[0]],
    down_right: [DIAG_DOWN_RIGHT[3]],
    down_left: [DIAG_DOWN_LEFT[3]],
    up_right: [DIAG_UP_RIGHT_STEP],
    up_left: [DIAG_UP_LEFT_STEP],
  },
  land: {
    down: [SQUAT_DOWN],
    up: [IDLE_UP],
    right: [SQUAT_RIGHT],
    left: [SQUAT_RIGHT],
    down_right: [SQUAT_RIGHT],
    down_left: [SQUAT_RIGHT],
    up_right: [DIAG_UP_RIGHT_IDLE],
    up_left: [DIAG_UP_LEFT_IDLE],
  },
};

/** Catálogo completo de todos os demais sprites recortados da Clara em /public/assets/aistudio/clara */
export const CLARA_FUTURE_SPRITE_SETS = {
  cheer: [
    `${BASE}/cheer_01.png`,
    `${BASE}/cheer_02.png`,
    `${BASE}/cheer_03.png`,
  ],
  restSleeping: [
    `${BASE}/rest_sleeping_01.png`,
    `${BASE}/rest_sleeping_02.png`,
    `${BASE}/rest_sleeping_03.png`,
    `${BASE}/rest_sleeping_04.png`,
  ],
  wakingUp: [
    `${BASE}/waking_up_01.png`,
    `${BASE}/waking_up_02.png`,
    `${BASE}/waking_up_03.png`,
    `${BASE}/waking_up_04.png`,
  ],
  changingClothes: [
    `${BASE}/changing_clothes_01.png`,
    `${BASE}/changing_clothes_02.png`,
    `${BASE}/changing_clothes_03.png`,
    `${BASE}/changing_clothes_04.png`,
  ],
  eating: [
    `${BASE}/eating_01.png`,
    `${BASE}/eating_02.png`,
    `${BASE}/eating_03.png`,
    `${BASE}/eating_04.png`,
  ],
  fainting: [
    `${BASE}/fainting_01.png`,
    `${BASE}/fainting_02.png`,
    `${BASE}/fainting_03.png`,
    `${BASE}/fainting_04.png`,
  ],
  fishing: [
    `${BASE}/fishing_01.png`,
    `${BASE}/fishing_02.png`,
    `${BASE}/fishing_03.png`,
    `${BASE}/fishing_04.png`,
    `${BASE}/fishing_05.png`,
  ],
  swimming: [
    `${BASE}/swimming_01.png`,
    `${BASE}/swimming_02.png`,
    `${BASE}/swimming_03.png`,
    `${BASE}/swimming_04.png`,
  ],
  giftGiving: [
    `${BASE}/gift_giving_01.png`,
    `${BASE}/gift_giving_02.png`,
    `${BASE}/gift_giving_03.png`,
  ],
  carrying: [
    `${BASE}/carrying_01.png`,
    `${BASE}/carrying_02.png`,
    `${BASE}/carrying_03.png`,
    `${BASE}/carrying_04.png`,
  ],
  knockingOnDoor: [
    `${BASE}/knocking_on_door_01.png`,
    `${BASE}/knocking_on_door_02.png`,
    `${BASE}/knocking_on_door_03.png`,
  ],
} as const;
