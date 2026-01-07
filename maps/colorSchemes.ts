import { ColorScheme } from '../types';

/**
 * Color Schemes
 *
 * Define colour schemes for different map themes.
 * Each map references a color scheme by name.
 *
 * Add new schemes by creating an entry in COLOR_SCHEMES below.
 */

export const COLOR_SCHEMES: Record<string, ColorScheme> = {
  // Default outdoor scheme
  outdoor: {
    name: 'outdoor',
    colors: {
      grass: '#22c55e', // Green
      rock: '#6b7280', // Grey
      water: '#3b82f6', // Blue
      path: '#d4a574', // Sandy brown
      floor: '#a3845c', // Wooden brown
      wall: '#4b5563', // Dark grey
      carpet: '#be185d', // Burgundy
      door: '#92400e', // Door brown
      special: '#f59e0b', // Amber
      furniture: '#a16207', // Furniture brown
      mushroom: '#a3e635', // Lime
      background: '#1f2937', // Dark background
    },
  },

  // Indoor scheme
  indoor: {
    name: 'indoor',
    colors: {
      grass: '#d4a574', // Tan (used for floor patterns)
      rock: '#6b7280', // Grey
      water: '#38bdf8', // Sky blue
      path: '#f5deb3', // Beige
      floor: '#d4a574', // Tan
      wall: '#78350f', // Brown
      carpet: '#831843', // Burgundy
      door: '#451a03', // Chocolate
      special: '#ea580c', // Rust
      furniture: '#a16207', // Khaki
      mushroom: '#d4a574', // Tan
      background: '#374151', // Charcoal
    },
  },
};
