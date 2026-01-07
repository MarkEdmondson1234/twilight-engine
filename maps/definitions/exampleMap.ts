/**
 * Example Map
 *
 * A simple 10x10 map demonstrating the grid system.
 * Use this as a template for creating your own maps.
 *
 * Grid Legend:
 * G = Grass (walkable)
 * R = Rock (solid)
 * W = Water (solid)
 * P = Path (walkable)
 * F = Floor (walkable, indoor)
 * # = Wall (solid)
 * D = Door (transition)
 */

import { TileType, MapDefinition, Position } from '../../types';
import { parseGrid } from '../gridParser';

const grid = `
RRRRRRRRRR
RGGGGGGGGR
RGGGGGGGGR
RGGGGGGGGR
RGGGGGGGGR
RGGGGGGGGR
RGGGGGGGGR
RGGGGGGGGR
RGGGGGGGGR
RRRRRRRRRR
`;

export const exampleMap: MapDefinition = {
  id: 'example',
  name: 'Example Map',
  width: 10,
  height: 10,
  grid: parseGrid(grid),
  colorScheme: 'outdoor',
  isRandom: false,
  spawnPoint: { x: 5, y: 5 },
  transitions: [],
  hasClouds: false,
};
