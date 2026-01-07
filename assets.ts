/**
 * Asset Registry
 *
 * Register all game assets here. Import this file to access asset URLs.
 *
 * Usage:
 *   import { tileAssets } from './assets';
 *   const grassImage = tileAssets.grass;
 *
 * Add new assets by:
 * 1. Place the image file in public/assets/
 * 2. Add an entry to the appropriate asset object below
 */

// Tile assets - register your tile images here
export const tileAssets: Record<string, string> = {
  // Example:
  // grass: '/assets/tiles/grass_0.png',
  // rock: '/assets/tiles/rock_0.png',
};

// Character assets - register player character images
export const characterAssets: Record<string, string> = {
  // Example:
  // idle_down: '/assets/character/idle_down.png',
};

// Animation assets - register animated GIFs/sprites
export const animationAssets: Record<string, string> = {
  // Example:
  // rain: '/assets/animations/rain.gif',
};
