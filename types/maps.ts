/**
 * Map Types
 *
 * Types related to map definitions and transitions:
 * - Transition (map exit/entrance definitions)
 * - MapRenderMode ('tiled' or 'background-image')
 * - RoomLayer (unified layer system for background-image rooms)
 * - MapDefinition (complete map definition)
 * - GridString (character-based grid for map editing)
 */

import { TileType, Position } from './core';

// Map transition/exit definition
export interface Transition {
  fromPosition: Position;
  tileType: TileType;
  toMapId: string; // Target map ID, or "RANDOM_FOREST", "RANDOM_CAVE", etc.
  toPosition: Position;
  label?: string; // Optional description like "To Village"
}

/**
 * Render mode for maps
 * - 'tiled': Traditional tile-based rendering (default)
 * - 'background-image': Large background image with walkmesh collision grid
 */
export type MapRenderMode = 'tiled' | 'background-image';

/**
 * Base properties shared by all room layer types
 */
interface BaseRoomLayer {
  zIndex: number; // Layer order - see zIndex.ts for constants
  parallaxFactor?: number; // Camera scroll multiplier (default: 1.0)
  opacity?: number; // 0.0 - 1.0 (default: 1.0)
}

/**
 * Image layer - renders a background/foreground image
 */
export interface ImageRoomLayer extends BaseRoomLayer {
  type: 'image';
  image: string; // Path to image
  offsetX?: number; // Position offset in pixels
  offsetY?: number;
  scale?: number; // Scale multiplier
  useNativeSize?: boolean; // Use image's natural dimensions
  width?: number; // Override width in pixels
  height?: number; // Override height in pixels
  centered?: boolean; // Center image in viewport
}

/**
 * Room layer for rendering in background-image mode
 */
export type RoomLayer = ImageRoomLayer;

/**
 * Window view showing outside scenes through interior windows
 */
export interface WindowView {
  x: number; // Window position in tiles
  y: number;
  width: number; // Window size in tiles
  height: number;
  outsideImage?: string; // Static image to show through window
  outsideMapId?: string; // Alternative: reference another map (future)
  parallaxFactor?: number; // How slowly the outside moves (default: 0.3 = far away)
  tint?: number; // Colour tint as hex (e.g., 0xAADDFF for blue sky)
  blur?: number; // Gaussian blur amount (0-10)
}

// Map definition
export interface MapDefinition {
  id: string;
  name: string;
  width: number;
  height: number;
  grid: TileType[][]; // 2D array of tiles (collision in background-image mode)
  colorScheme: string; // References a ColorScheme by name
  isRandom: boolean; // True if procedurally generated
  spawnPoint: Position; // Default spawn position
  transitions: Transition[]; // Exit/entrance definitions
  hasClouds?: boolean; // Show cloud shadows (default: false, set true for outdoor areas)

  // Background interior system (optional)
  renderMode?: MapRenderMode; // Default: 'tiled'
  layers?: RoomLayer[]; // All layers in z-order
  windowViews?: WindowView[]; // Windows showing outside scenes
  sourceMapId?: string; // For window views: which map player came from
  characterScale?: number; // Scale multiplier for player (default: 1.0)
  gridOffset?: Position; // Offset for grid/player rendering (pixels)
  gridTileSize?: number; // Override TILE_SIZE for this map (pixels)

  // Viewport-relative scaling (for background-image rooms)
  referenceViewport?: {
    width: number; // Viewport width the room was designed for
    height: number; // Viewport height the room was designed for
  };
}

// Simple character-based grid for child-friendly map editing
export type GridString = string; // Multi-line string with character codes
