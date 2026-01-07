import { TileType, Direction } from './types';

// =============================================================================
// CORE CONSTANTS - Modify these to customise your game
// =============================================================================

export const TILE_SIZE = 64;
export const MAP_WIDTH = 20; // Default map width in tiles
export const MAP_HEIGHT = 15; // Default map height in tiles
export const PLAYER_SIZE = 0.8; // Player size as fraction of a tile

// =============================================================================
// FEATURE FLAGS
// =============================================================================

// PixiJS Feature Flag - Set to true to use WebGL rendering (10-100x faster)
// Set to false to use DOM rendering (fallback for compatibility)
export const USE_PIXI_RENDERER = true;

// Sprite Shadows Feature Flag - Dynamic shadows for sprites
export const USE_SPRITE_SHADOWS = true;

// =============================================================================
// DEBUG FLAGS (automatically disabled in production)
// =============================================================================

export const DEBUG = {
  MAP: import.meta.env.DEV && false, // Map transitions and loading
  COLLISION: import.meta.env.DEV && false, // Collision detection
} as const;

// =============================================================================
// TIMING CONSTANTS (in milliseconds)
// =============================================================================

export const TIMING = {
  // Player animation
  PLAYER_FRAME_MS: 150, // Player walk cycle frame duration
  PLAYER_SPEED: 5.0, // Player movement speed (tiles per second)

  // UI and interactions
  TOAST_DURATION_MS: 3000, // How long toast messages display
  MODAL_TRANSITION_MS: 200, // Modal open/close animation

  // Game systems
  MAP_TRANSITION_MS: 1000, // Map transition fade duration

  // Tile animations
  DEFAULT_TILE_ANIMATION_MS: 150, // Default animated tile frame rate
} as const;

// =============================================================================
// PLAYER SPAWN
// =============================================================================

export const PLAYER_SPAWN_X = 5;
export const PLAYER_SPAWN_Y = 5;

// =============================================================================
// PLAYER SPRITES (placeholder URLs - replace with your assets)
// =============================================================================

export const PLAYER_SPRITES: Record<Direction, string[]> = {
  [Direction.Down]: [
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%93',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%931',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%93',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%932',
  ],
  [Direction.Up]: [
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%91',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%911',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%91',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%912',
  ],
  [Direction.Left]: [
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%90',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%901',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%90',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%902',
  ],
  [Direction.Right]: [
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%92',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%921',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%92',
    'https://placehold.co/64x64/22c55e/ffffff?text=%E2%86%922',
  ],
};

// =============================================================================
// TILE DATA - Re-export from data/tiles.ts
// =============================================================================

export { TILE_LEGEND } from './data/tiles';

// =============================================================================
// SPRITE METADATA - Re-export from data/spriteMetadata.ts
// =============================================================================

export { SPRITE_METADATA } from './data/spriteMetadata';

// =============================================================================
// DEFAULT MAP DATA (procedurally generated - used as fallback)
// =============================================================================

const map: TileType[][] = Array.from({ length: MAP_HEIGHT }, () =>
  Array(MAP_WIDTH).fill(TileType.GRASS)
);

// Set borders to ROCK
for (let y = 0; y < MAP_HEIGHT; y++) {
  for (let x = 0; x < MAP_WIDTH; x++) {
    if (x === 0 || x === MAP_WIDTH - 1 || y === 0 || y === MAP_HEIGHT - 1) {
      map[y][x] = TileType.ROCK;
    }
  }
}

// Ensure player spawn area is clear
for (let y = PLAYER_SPAWN_Y - 1; y <= PLAYER_SPAWN_Y + 1; y++) {
  for (let x = PLAYER_SPAWN_X - 1; x <= PLAYER_SPAWN_X + 1; x++) {
    if (y >= 0 && y < MAP_HEIGHT && x >= 0 && x < MAP_WIDTH) {
      map[y][x] = TileType.GRASS;
    }
  }
}

export const MAP_DATA: TileType[][] = map;

// =============================================================================
// ANIMATIONS (empty by default - add your game's animations)
// =============================================================================

export const TILE_ANIMATIONS: never[] = [];
export const WEATHER_ANIMATIONS: never[] = [];
