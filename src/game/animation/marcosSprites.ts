import type { FacingDirection, MarcosAnimState, SpriteFrameMeta } from '../types';

const BASE = '/assets/aistudio';
const SHEET = `${BASE}/marcos_sheet`;

type DirectionalFrames = Record<FacingDirection, SpriteFrameMeta[]>;

// --- Sprites originais (/public/assets/aistudio) ---

const IDLE_DOWN: SpriteFrameMeta = {
  id: 'idle_down',
  src: `${BASE}/idle_poses_01_04f2f7eb.png`,
  width: 86,
  height: 174,
};

const IDLE_UP: SpriteFrameMeta = {
  id: 'idle_up',
  src: `${BASE}/idle_poses_02_f9cc8971.png`,
  width: 84,
  height: 174,
};

const IDLE_RIGHT: SpriteFrameMeta = {
  id: 'idle_right',
  src: `${BASE}/idle_poses_04_5cfdbe7c.png`,
  width: 71,
  height: 173,
  nativeFacing: 'right',
};

const WALK_DOWN: SpriteFrameMeta[] = [
  { id: 'walk_down_01', src: `${BASE}/walk_down_01_18b60da8.png`, width: 86, height: 175 },
  { id: 'walk_down_02', src: `${BASE}/walk_down_02_4776fe4e.png`, width: 80, height: 175 },
  { id: 'walk_down_03', src: `${BASE}/walk_down_03_7a578744.png`, width: 86, height: 175 },
  { id: 'walk_down_04', src: `${BASE}/walk_down_04_67505eae.png`, width: 80, height: 175 },
];

const WALK_UP: SpriteFrameMeta[] = [
  { id: 'walk_up_01', src: `${BASE}/walk_up_01_451c29a6.png`, width: 86, height: 175 },
  { id: 'walk_up_02', src: `${BASE}/walk_up_02_3a5df6f3.png`, width: 80, height: 175 },
  { id: 'walk_up_03', src: `${BASE}/walk_up_03_85cd4cf8.png`, width: 86, height: 175 },
  { id: 'walk_up_04', src: `${BASE}/walk_up_04_ea04ed13.png`, width: 80, height: 175 },
];

const WALK_SIDE_RIGHT: SpriteFrameMeta[] = [
  { id: 'walk_side_01', src: `${BASE}/walk_side_01_d9aba8f0.png`, width: 78, height: 170, nativeFacing: 'right' },
  { id: 'walk_side_02', src: `${BASE}/walk_side_02_cfaf48e5.png`, width: 78, height: 170, nativeFacing: 'right' },
  { id: 'walk_side_03', src: `${BASE}/walk_side_03_f34e3ffd.png`, width: 76, height: 170, nativeFacing: 'right' },
  { id: 'walk_side_04', src: `${BASE}/walk_side_04_9cfd54a6.png`, width: 77, height: 170, nativeFacing: 'right' },
];

const RUN_DOWN: SpriteFrameMeta[] = [
  { id: 'run_01', src: `${BASE}/run_01_9d8ad6f3.png`, width: 88, height: 168 },
  { id: 'run_02', src: `${BASE}/run_02_54de6b06.png`, width: 85, height: 168 },
];

const RUN_SIDE_RIGHT: SpriteFrameMeta[] = [
  { id: 'run_03', src: `${BASE}/run_03_55b65485.png`, width: 103, height: 160, nativeFacing: 'right' },
  { id: 'run_04', src: `${BASE}/run_04_156bd27f.png`, width: 88, height: 166, nativeFacing: 'right' },
  { id: 'run_05', src: `${BASE}/run_05_334ac6fc.png`, width: 96, height: 168, nativeFacing: 'right' },
  { id: 'run_06', src: `${BASE}/run_06_5b7817aa.png`, width: 106, height: 162, nativeFacing: 'right' },
];

const SQUAT_FRONT: SpriteFrameMeta = {
  id: 'squat_front',
  src: `${BASE}/squat_01_3fa32887.png`,
  width: 80,
  height: 145,
};

const SQUAT_RIGHT: SpriteFrameMeta = {
  id: 'squat_right',
  src: `${BASE}/squat_02_fd9b0043.png`,
  width: 75,
  height: 144,
  nativeFacing: 'right',
};

// --- Novos sprites separados da sprite sheet (/public/assets/aistudio/marcos_sheet) ---

const SHEET_WALK_DOWN: SpriteFrameMeta[] = [
  { id: 'sheet_down_walk_01', src: `${SHEET}/down_walk_01.png`, width: 76, height: 172 },
  { id: 'sheet_down_walk_02', src: `${SHEET}/down_walk_02.png`, width: 74, height: 175 },
  { id: 'sheet_down_walk_03', src: `${SHEET}/down_walk_03.png`, width: 74, height: 175 },
  { id: 'sheet_down_walk_04', src: `${SHEET}/down_walk_04.png`, width: 75, height: 172 },
  { id: 'sheet_down_walk_05', src: `${SHEET}/down_walk_05.png`, width: 74, height: 174 },
  { id: 'sheet_down_walk_06', src: `${SHEET}/down_walk_06.png`, width: 73, height: 174 },
];

const SHEET_WALK_LEFT: SpriteFrameMeta[] = [
  { id: 'sheet_left_walk_01', src: `${SHEET}/left_walk_01.png`, width: 79, height: 168, nativeFacing: 'left' },
  { id: 'sheet_left_walk_02', src: `${SHEET}/left_walk_02.png`, width: 78, height: 169, nativeFacing: 'left' },
  { id: 'sheet_left_walk_03', src: `${SHEET}/left_walk_03.png`, width: 80, height: 170, nativeFacing: 'left' },
];

const SHEET_WALK_RIGHT: SpriteFrameMeta[] = [
  { id: 'sheet_right_walk_01', src: `${SHEET}/right_walk_01.png`, width: 79, height: 168, nativeFacing: 'right' },
  { id: 'sheet_right_walk_02', src: `${SHEET}/right_walk_02.png`, width: 78, height: 168, nativeFacing: 'right' },
  { id: 'sheet_right_walk_03', src: `${SHEET}/right_walk_03.png`, width: 80, height: 170, nativeFacing: 'right' },
];

const SHEET_RUN_DOWN: SpriteFrameMeta[] = [
  { id: 'sheet_down_run_01', src: `${SHEET}/down_run_01.png`, width: 90, height: 164 },
  { id: 'sheet_down_run_02', src: `${SHEET}/down_run_02.png`, width: 77, height: 164 },
  { id: 'sheet_down_run_03', src: `${SHEET}/down_run_03.png`, width: 96, height: 162 },
  { id: 'sheet_down_run_04', src: `${SHEET}/down_run_04.png`, width: 96, height: 162 },
  { id: 'sheet_down_run_05', src: `${SHEET}/down_run_05.png`, width: 89, height: 165 },
];

const SHEET_RUN_UP: SpriteFrameMeta[] = [
  { id: 'sheet_up_run_01', src: `${SHEET}/up_run_01.png`, width: 79, height: 162 },
  { id: 'sheet_up_run_02', src: `${SHEET}/up_run_02.png`, width: 79, height: 161 },
];

const SHEET_RUN_LEFT: SpriteFrameMeta[] = [
  { id: 'sheet_left_run_01', src: `${SHEET}/left_run_01.png`, width: 105, height: 157, nativeFacing: 'left' },
  { id: 'sheet_left_run_02', src: `${SHEET}/left_run_02.png`, width: 95, height: 164, nativeFacing: 'left' },
];

const SHEET_RUN_RIGHT: SpriteFrameMeta[] = [
  { id: 'sheet_right_run_01', src: `${SHEET}/right_run_01.png`, width: 106, height: 157, nativeFacing: 'right' },
  { id: 'sheet_right_run_02', src: `${SHEET}/right_run_02.png`, width: 95, height: 166, nativeFacing: 'right' },
  { id: 'sheet_right_run_03', src: `${SHEET}/right_run_03.png`, width: 105, height: 157, nativeFacing: 'right' },
];

const DIAG = `${BASE}/marcos_diag`;

// --- Novos sprites diagonais de Marcos (normalizados para a altura original de 174 px) ---

const DIAG_DOWN_RIGHT: SpriteFrameMeta[] = [
  { id: 'm_diag_dr_01', src: `${DIAG}/down_right_01.png`, width: 97, height: 197, scale: 0.885 },
  { id: 'm_diag_dr_02', src: `${DIAG}/down_right_02.png`, width: 84, height: 196, scale: 0.89 },
  { id: 'm_diag_dr_03', src: `${DIAG}/down_right_03.png`, width: 91, height: 195, scale: 0.89 },
  { id: 'm_diag_dr_04', src: `${DIAG}/down_right_04.png`, width: 100, height: 196, scale: 0.89 },
];

const DIAG_DOWN_LEFT: SpriteFrameMeta[] = [
  { id: 'm_diag_dl_01', src: `${DIAG}/down_left_01.png`, width: 85, height: 196, scale: 0.89 },
  { id: 'm_diag_dl_02', src: `${DIAG}/down_left_02.png`, width: 85, height: 194, scale: 0.895 },
  { id: 'm_diag_dl_03', src: `${DIAG}/down_left_03.png`, width: 91, height: 194, scale: 0.895 },
  { id: 'm_diag_dl_04', src: `${DIAG}/down_left_04.png`, width: 99, height: 196, scale: 0.89 },
];

// Diagonais de costas apenas com quadros sem rosto (removidos os frames de perfil que mostram o rosto)
const DIAG_UP_RIGHT_IDLE: SpriteFrameMeta = {
  id: 'm_diag_ur_01',
  src: `${DIAG}/up_right_01.png`,
  width: 97,
  height: 196,
  scale: 0.89,
};
const DIAG_UP_RIGHT: SpriteFrameMeta[] = [
  { id: 'm_diag_ur_02', src: `${DIAG}/up_right_02.png`, width: 91, height: 188, scale: 0.915 },
  { id: 'm_diag_ur_04', src: `${DIAG}/up_right_04.png`, width: 100, height: 192, scale: 0.905 },
];

const DIAG_UP_LEFT_IDLE: SpriteFrameMeta = {
  id: 'm_diag_ul_01',
  src: `${DIAG}/up_left_01.png`,
  width: 97,
  height: 194,
  scale: 0.895,
};
const DIAG_UP_LEFT: SpriteFrameMeta[] = [
  { id: 'm_diag_ul_02', src: `${DIAG}/up_left_02.png`, width: 91, height: 188, scale: 0.915 },
  { id: 'm_diag_ul_04', src: `${DIAG}/up_left_04.png`, width: 101, height: 191, scale: 0.91 },
];

/**
 * Manifesto completo de 8 direções (visão de cima estilo Harvest Moon / Zelda).
 * Combina os sprites originais com os 28 sprites da folha e os 16 diagonais nativos:
 * - Caminhada e corrida em 4 cardeais + 4 diagonais (sem espelhar diagonais!)
 * - Normalização de escala para manter a mesma altura visual em todas as direções
 */
export const MARCOS_TOPDOWN_FRAMES: Record<MarcosAnimState, DirectionalFrames> = {
  idle: {
    down: [IDLE_DOWN],
    up: [IDLE_UP],
    right: [IDLE_RIGHT],
    left: [IDLE_RIGHT],
    down_right: [DIAG_DOWN_RIGHT[0]],
    down_left: [DIAG_DOWN_LEFT[0]],
    up_right: [DIAG_UP_RIGHT_IDLE],
    up_left: [DIAG_UP_LEFT_IDLE],
  },
  walk: {
    down: [
      WALK_DOWN[0],
      SHEET_WALK_DOWN[0],
      SHEET_WALK_DOWN[1],
      SHEET_WALK_DOWN[2],
      WALK_DOWN[2],
      SHEET_WALK_DOWN[3],
      SHEET_WALK_DOWN[4],
      SHEET_WALK_DOWN[5],
    ],
    up: WALK_UP,
    right: [
      WALK_SIDE_RIGHT[0],
      SHEET_WALK_RIGHT[0],
      WALK_SIDE_RIGHT[1],
      SHEET_WALK_RIGHT[1],
      WALK_SIDE_RIGHT[2],
      SHEET_WALK_RIGHT[2],
      WALK_SIDE_RIGHT[3],
    ],
    left: [
      SHEET_WALK_LEFT[0],
      WALK_SIDE_RIGHT[0],
      SHEET_WALK_LEFT[1],
      WALK_SIDE_RIGHT[2],
      SHEET_WALK_LEFT[2],
      WALK_SIDE_RIGHT[3],
    ],
    down_right: DIAG_DOWN_RIGHT,
    down_left: DIAG_DOWN_LEFT,
    up_right: DIAG_UP_RIGHT,
    up_left: DIAG_UP_LEFT,
  },
  run: {
    // Alternância estrita esquerda/direita: L (down_run_01) -> R (down_run_05) -> L (run_02) -> R (run_01)
    down: [
      SHEET_RUN_DOWN[0],
      SHEET_RUN_DOWN[4],
      RUN_DOWN[1],
      RUN_DOWN[0],
    ],
    // Novos sprites dedicados de corrida de costas (esquerdo e direito alternados)
    up: SHEET_RUN_UP,
    right: [
      RUN_SIDE_RIGHT[0],
      SHEET_RUN_RIGHT[1],
      RUN_SIDE_RIGHT[2],
      SHEET_RUN_RIGHT[0],
      RUN_SIDE_RIGHT[3],
      RUN_SIDE_RIGHT[1],
    ],
    // Frames nativos de corrida para a esquerda combinados com os direitos espelhados
    left: [
      SHEET_RUN_LEFT[0],
      RUN_SIDE_RIGHT[1],
      SHEET_RUN_LEFT[1],
      RUN_SIDE_RIGHT[3],
      RUN_SIDE_RIGHT[0],
      RUN_SIDE_RIGHT[2],
    ],
    down_right: DIAG_DOWN_RIGHT,
    down_left: DIAG_DOWN_LEFT,
    up_right: DIAG_UP_RIGHT,
    up_left: DIAG_UP_LEFT,
  },
  jump: {
    down: [SHEET_RUN_DOWN[4]],
    up: [SHEET_RUN_UP[0]],
    right: [SHEET_RUN_RIGHT[0]],
    left: [SHEET_RUN_LEFT[0]],
    down_right: [DIAG_DOWN_RIGHT[3]],
    down_left: [DIAG_DOWN_LEFT[3]],
    up_right: [DIAG_UP_RIGHT[1]],
    up_left: [DIAG_UP_LEFT[1]],
  },
  land: {
    down: [SQUAT_FRONT],
    up: [IDLE_UP],
    right: [SQUAT_RIGHT],
    left: [SQUAT_RIGHT],
    down_right: [SQUAT_RIGHT],
    down_left: [SQUAT_RIGHT],
    up_right: [DIAG_UP_RIGHT_IDLE],
    up_left: [DIAG_UP_LEFT_IDLE],
  },
};

/** Catálogo das ações futuras e poses extras de Marcos salvas em /public/assets/aistudio */
export const MARCOS_FUTURE_SPRITE_SETS = {
  idleLeft: `${BASE}/idle_poses_03_1a16a687.png`,
  sheetExtras: {
    downIdleA: `${SHEET}/down_idle_a.png`,
    downIdleB: `${SHEET}/down_idle_b.png`,
    upIdleAlt: `${SHEET}/up_idle_alt.png`,
    diagUpLeft: `${SHEET}/diag_up_left.png`,
    downRunAlts: [
      `${SHEET}/down_run_02.png`,
      `${SHEET}/down_run_03.png`,
      `${SHEET}/down_run_04.png`,
    ],
    rightRunAlt: `${SHEET}/right_run_03.png`,
  },
  cheer: [
    `${BASE}/cheer_01_a6ffd972.png`,
    `${BASE}/cheer_02_3a157627.png`,
    `${BASE}/cheer_03_c81d0a7d.png`,
  ],
  fishing: [
    `${BASE}/fishing_01_fa4684e6.png`,
    `${BASE}/fishing_02_60ce81a1.png`,
    `${BASE}/fishing_03_f249089f.png`,
    `${BASE}/fishing_04_f9be6c7c.png`,
    `${BASE}/fishing_05_9d346bc9.png`,
  ],
  swimming: [
    `${BASE}/swimming_01_da585ddc.png`,
    `${BASE}/swimming_02_dbb65970.png`,
    `${BASE}/swimming_03_2cb11aa2.png`,
    `${BASE}/swimming_04_f76b8bb0.png`,
  ],
  carrying: [
    `${BASE}/carrying_01_94d47387.png`,
    `${BASE}/carrying_02_78c23eba.png`,
    `${BASE}/carrying_03_43a45a4f.png`,
    `${BASE}/carrying_04_effb682a.png`,
  ],
  giftGiving: [
    `${BASE}/gift_giving_01_eeabc21a.png`,
    `${BASE}/gift_giving_02_d6d7503a.png`,
    `${BASE}/gift_giving_03_8e00fc01.png`,
  ],
  eating: [
    `${BASE}/eating_recovering_stamina_01_afec4418.png`,
    `${BASE}/eating_recovering_stamina_02_d109d1b3.png`,
    `${BASE}/eating_recovering_stamina_03_9bc934c8.png`,
    `${BASE}/eating_recovering_stamina_04_93547031.png`,
  ],
} as const;

export function getAllMovementSpriteFrames(): SpriteFrameMeta[] {
  const unique = new Map<string, SpriteFrameMeta>();
  for (const dirMap of Object.values(MARCOS_TOPDOWN_FRAMES)) {
    for (const list of Object.values(dirMap)) {
      for (const frame of list) {
        if (!unique.has(frame.src)) {
          unique.set(frame.src, frame);
        }
      }
    }
  }
  return Array.from(unique.values());
}
