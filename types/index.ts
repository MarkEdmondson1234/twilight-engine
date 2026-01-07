/**
 * Types Index
 *
 * Re-exports all types from individual files.
 * Import from 'types' or 'types/index' to get all types.
 * Import from specific files (e.g., 'types/core') for more focused imports.
 */

// Core types (base types used everywhere)
// Enums are values, so use regular export
export { TileType, Direction } from './core';
// Interfaces are types, so use export type
export type { Position, PlacedItem } from './core';

// Tile and sprite types
export type {
  SeasonalImageSet,
  TileTransformSettings,
  TileData,
  SpriteMetadata,
  ColorScheme,
} from './tiles';

// Map types
export type {
  Transition,
  MapRenderMode,
  ImageRoomLayer,
  RoomLayer,
  WindowView,
  MapDefinition,
  GridString,
} from './maps';
