/**
 * Tile Definitions
 *
 * This file defines all tile types in your game.
 * Each tile has:
 * - type: The TileType enum value
 * - name: Human-readable name
 * - color: Fallback colour when no image
 * - isSolid: Whether the tile blocks movement
 * - image: Optional array of image URLs for visual variation
 *
 * Add new tile types by:
 * 1. Adding the type to TileType enum in types/core.ts
 * 2. Adding an entry to TILE_LEGEND below
 */

import { TileType, TileData } from '../types';

export const TILE_LEGEND: Record<TileType, TileData> = {
  // Basic terrain tiles
  [TileType.GRASS]: {
    type: TileType.GRASS,
    name: 'Grass',
    color: '#22c55e', // Green
    isSolid: false,
    // image: ['/assets/tiles/grass_0.png'], // Uncomment when you add assets
  },
  [TileType.ROCK]: {
    type: TileType.ROCK,
    name: 'Rock',
    color: '#6b7280', // Grey
    isSolid: true,
    // image: ['/assets/tiles/rock_0.png'],
  },
  [TileType.WATER]: {
    type: TileType.WATER,
    name: 'Water',
    color: '#3b82f6', // Blue
    isSolid: true,
    // image: ['/assets/tiles/water_0.png'],
  },
  [TileType.PATH]: {
    type: TileType.PATH,
    name: 'Path',
    color: '#d4a574', // Sandy brown
    isSolid: false,
    // image: ['/assets/tiles/path_0.png'],
  },

  // Indoor tiles
  [TileType.FLOOR]: {
    type: TileType.FLOOR,
    name: 'Floor',
    color: '#a3845c', // Wooden brown
    isSolid: false,
  },
  [TileType.WALL]: {
    type: TileType.WALL,
    name: 'Wall',
    color: '#4b5563', // Dark grey
    isSolid: true,
  },

  // Transition tiles
  [TileType.DOOR]: {
    type: TileType.DOOR,
    name: 'Door',
    color: '#92400e', // Door brown
    isSolid: false,
  },
};
