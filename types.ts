/**
 * Types
 *
 * Re-exports all types from the types/ directory for convenience.
 *
 * Types are organised into logical groups:
 * - types/core.ts - Base types (TileType, Position, Direction)
 * - types/tiles.ts - Tile and sprite types (TileData, SpriteMetadata, ColorScheme)
 * - types/maps.ts - Map types (MapDefinition, Transition)
 *
 * For new code, prefer importing from specific files:
 *   import { Position, Direction } from './types/core';
 *   import { MapDefinition } from './types/maps';
 */

export * from './types/index';
