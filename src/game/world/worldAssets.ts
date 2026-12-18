import type { SpriteFrameMeta } from '../types';

const W = '/assets/aistudio/world';

/** Metadados exatos da casa de Marcos (fumaça estática já removida da chaminé) */
export const HOUSE_MARCOS_META = {
  src: `${W}/house_marcos.png`,
  width: 1081,
  height: 684,
  /** Escala 1:1 nativa em pixel art (casa bem proporcional ao tamanho de Marcos e Clara) */
  scale: 1.0,
  /** Posição centralizada no mundo (0 = centro horizontal) */
  worldX: 0,
  /** Base visual da casa logo acima da estrada principal leste-oeste */
  worldBaseY: 95,
  /** Boca exata da chaminé em pixels do PNG recortado */
  chimneyOffsetX: 401.5,
  chimneyOffsetY: 27,
  /** Linha Y da base da porta/parede frontal (em px do PNG original) para Y-sort realista */
  sortOffsetY: 505,
  /** Linha Y no mundo onde o personagem passa atrás do telhado/paredes */
  sortY: 95 - (684 - 505) * 1.0,
} as const;

export const WORLD_TILE_COUNT = {
  grass: 10,
  path: 12,
  soil: 12,
  lake: 12,
  sand: 12,
  shore: 12,
  ocean: 12,
  seaWave: 6,
  shoreWave: 6,
  shimmer: 6,
  crabWalk: 8,
  crabIdle: 8,
} as const;

export const PROP_SRCS = {
  steppingStones: `${W}/grass_10.png`,
  pierLeft: `${W}/pier_left.png`,
  pierRight: `${W}/pier_right.png`,
  tallGrassL: `${W}/tall_grass_l.png`,
  tallGrassR: `${W}/tall_grass_r.png`,
  fern1: `${W}/fern_1.png`,
  dandelion1: `${W}/dandelion_1.png`,
  clover1: `${W}/clover_1.png`,
  mushrooms: `${W}/mushrooms.png`,
  mushroomSm: `${W}/mushroom_sm.png`,
  stump: `${W}/stump.png`,
  rockForest: `${W}/rock_forest.png`,
  fenceH: `${W}/fence_h.png`,
  boulderBig: `${W}/boulder_big.png`,
  boulderMoss: `${W}/boulder_moss.png`,
  boulderSmall: `${W}/boulder_small.png`,
  boulderPool: `${W}/boulder_pool.png`,
  driftwood: `${W}/driftwood.png`,
  branch: `${W}/branch.png`,
  shells: `${W}/shells.png`,
  starfish: `${W}/starfish.png`,
  seaGrass1: `${W}/sea_grass_1.png`,
  seaBush1: `${W}/sea_bush_1.png`,
  coralGroup: `${W}/coral_group.png`,
  palmBush: `${W}/palm_bush.png`,
} as const;

const VEG = `${W}/veg`;

/** 34 novos sprites de vegetação, flores, cogumelos, pedras e toco extraídos da folha do usuário */
export const VEG_SRCS = {
  tallGrassA: `${VEG}/tall_grass_a.png`,
  tallGrassB: `${VEG}/tall_grass_b.png`,
  grassTuftTall: `${VEG}/grass_tuft_tall.png`,
  weedWhiteTop: `${VEG}/weed_white_top.png`,
  grassTuftM1: `${VEG}/grass_tuft_m1.png`,
  grassTuftM2: `${VEG}/grass_tuft_m2.png`,
  grassTuftS1: `${VEG}/grass_tuft_s1.png`,
  grassTuftB1: `${VEG}/grass_tuft_b1.png`,
  grassTuftB2: `${VEG}/grass_tuft_b2.png`,
  grassTuftS2: `${VEG}/grass_tuft_s2.png`,
  fern: `${VEG}/fern.png`,
  broadleaf: `${VEG}/broadleaf.png`,
  yellowBud: `${VEG}/yellow_bud.png`,
  clover: `${VEG}/clover.png`,
  blueberryBush: `${VEG}/blueberry_bush.png`,
  bushTuft: `${VEG}/bush_tuft.png`,
  dandelionPair: `${VEG}/dandelion_pair.png`,
  daisyPair: `${VEG}/daisy_pair.png`,
  whiteGrassFlowers: `${VEG}/white_grass_flowers.png`,
  buttercup: `${VEG}/buttercup.png`,
  yellowMeadow: `${VEG}/yellow_meadow.png`,
  whiteDaisyBush: `${VEG}/white_daisy_bush.png`,
  mushRedPair: `${VEG}/mush_red_pair.png`,
  mushBrownOne: `${VEG}/mush_brown_one.png`,
  mushTanPair: `${VEG}/mush_tan_pair.png`,
  mushCluster: `${VEG}/mush_cluster.png`,
  mushGreyPair: `${VEG}/mush_grey_pair.png`,
  mushWhitePair: `${VEG}/mush_white_pair.png`,
  stonesTri: `${VEG}/stones_tri.png`,
  stonesMossTri: `${VEG}/stones_moss_tri.png`,
  rockMoss: `${VEG}/rock_moss.png`,
  boulderCracked: `${VEG}/boulder_cracked.png`,
  stumpBig: `${VEG}/stump_big.png`,
  twigs: `${VEG}/twigs.png`,
} as const;

export const SEAMLESS_TILE_SRCS = {
  grass: `${W}/grass_0_seamless.png`,
  grassToSand: `${W}/grass_sand_edge.png`,
  sandWavy: `${W}/sand_wavy_seamless.png`,
  shoreEdge: `${W}/shore_edge_seamless.png`,
  ocean: `${W}/ocean_seamless.png`,
} as const;

export function tileSrc(prefix: string, index: number): string {
  return `${W}/${prefix}_${index}.png`;
}

/** Lista completa de todas as imagens do cenário para pré-carregamento único */
export function getAllWorldSpriteFrames(): SpriteFrameMeta[] {
  const frames: SpriteFrameMeta[] = [];
  const push = (id: string, src: string, width: number, height: number) => {
    frames.push({ id, src, width, height });
  };

  push('house_marcos', HOUSE_MARCOS_META.src, HOUSE_MARCOS_META.width, HOUSE_MARCOS_META.height);

  for (const [key, src] of Object.entries(SEAMLESS_TILE_SRCS)) {
    push(`seamless_${key}`, src, 80, 80);
  }

  for (let i = 0; i < WORLD_TILE_COUNT.grass; i += 1) push(`grass_${i}`, tileSrc('grass', i), 80, 80);
  for (let i = 0; i < WORLD_TILE_COUNT.path; i += 1) push(`path_${i}`, tileSrc('path', i), 80, 80);
  for (let i = 0; i < WORLD_TILE_COUNT.soil; i += 1) push(`soil_${i}`, tileSrc('soil', i), 80, 80);
  for (let i = 0; i < WORLD_TILE_COUNT.lake; i += 1) push(`lake_${i}`, tileSrc('lake', i), 80, 80);
  for (let i = 0; i < WORLD_TILE_COUNT.sand; i += 1) push(`sand_${i}`, tileSrc('sand', i), 80, 80);
  for (let i = 0; i < WORLD_TILE_COUNT.shore; i += 1) push(`shore_${i}`, tileSrc('shore', i), 80, 80);
  for (let i = 0; i < WORLD_TILE_COUNT.ocean; i += 1) push(`ocean_${i}`, tileSrc('ocean', i), 80, 80);

  for (let i = 0; i < WORLD_TILE_COUNT.seaWave; i += 1) {
    push(`sea_wave_${i}`, tileSrc('sea_wave', i), 160, 80);
  }
  for (let i = 0; i < WORLD_TILE_COUNT.shoreWave; i += 1) {
    push(`shore_wave_${i}`, tileSrc('shore_wave', i), 160, 80);
  }
  for (let i = 0; i < WORLD_TILE_COUNT.shimmer; i += 1) {
    push(`shimmer_${i}`, tileSrc('shimmer', i), 160, 80);
  }

  for (let i = 0; i < WORLD_TILE_COUNT.crabWalk; i += 1) {
    push(`crab_walk_${i}`, tileSrc('crab_walk', i), 64, 52);
  }
  for (let i = 0; i < WORLD_TILE_COUNT.crabIdle; i += 1) {
    push(`crab_idle_${i}`, tileSrc('crab_idle', i), 64, 52);
  }

  for (const [key, src] of Object.entries(PROP_SRCS)) {
    push(`prop_${key}`, src, 80, 80);
  }

  for (const [key, src] of Object.entries(VEG_SRCS)) {
    push(`veg_${key}`, src, 120, 120);
  }

  return frames;
}
