/**
 * Sprite Metadata
 *
 * This file defines multi-tile sprites (furniture, trees, buildings, etc.)
 * that span multiple tiles in your game.
 *
 * Each sprite has:
 * - tileType: The TileType that triggers this sprite
 * - spriteWidth/Height: Size in tiles
 * - offsetX/Y: Position offset from anchor tile
 * - image: Path to sprite image
 * - collisionWidth/Height: Optional collision bounds
 *
 * Add new sprites by:
 * 1. Adding the tile type to TileType enum if needed
 * 2. Adding an entry to SPRITE_METADATA below
 */

import { SpriteMetadata } from '../types';

export const SPRITE_METADATA: SpriteMetadata[] = [
  // Add your multi-tile sprites here
  // Example:
  // {
  //   tileType: TileType.TREE,
  //   spriteWidth: 2,
  //   spriteHeight: 3,
  //   offsetX: -0.5,
  //   offsetY: -2,
  //   image: '/assets/tiles/tree.png',
  //   collisionWidth: 1,
  //   collisionHeight: 1,
  // },
];
