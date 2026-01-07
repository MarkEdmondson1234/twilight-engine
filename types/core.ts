/**
 * Core Types
 *
 * Base types used throughout the game engine:
 * - TileType enum (all tile types)
 * - Position (x, y coordinates)
 * - Direction (movement directions)
 * - PlacedItem (items placed on the map)
 *
 * Add your game's tile types to the TileType enum as needed.
 */

export enum TileType {
  // Basic terrain tiles - expand as needed for your game
  GRASS,
  ROCK,
  WATER,
  PATH,

  // Indoor tiles
  FLOOR,
  WALL,

  // Transition tiles
  DOOR,
}

export interface Position {
  x: number;
  y: number;
}

export enum Direction {
  Up,
  Down,
  Left,
  Right,
}

// Placed item (food, decoration, etc.) that appears on the map
export interface PlacedItem {
  id: string; // Unique ID for this placed item
  itemId: string; // Item type (e.g., 'food_tea')
  position: Position; // Grid position
  mapId: string; // Which map it's on
  image: string; // Image URL
  timestamp: number; // When it was placed
}
