import { TileType } from '../types';

/**
 * Grid Parser
 *
 * Converts character-based map grids to TileType arrays.
 * Add new grid codes as you add tile types to your game.
 */

/**
 * Global validation errors collected during map registration
 */
export interface MapValidationError {
  mapId: string;
  errors: string[];
  warnings: string[];
}

let validationErrors: MapValidationError[] = [];

export function getValidationErrors(): MapValidationError[] {
  return validationErrors;
}

export function clearValidationErrors(): void {
  validationErrors = [];
}

export function hasValidationErrors(): boolean {
  return validationErrors.some((v) => v.errors.length > 0);
}

/**
 * Character code to TileType mapping
 *
 * Add new codes here as you add tile types.
 */
export const GRID_CODES: Record<string, TileType> = {
  // Basic terrain
  G: TileType.GRASS,
  R: TileType.ROCK,
  W: TileType.WATER,
  P: TileType.PATH,

  // Indoor tiles
  F: TileType.FLOOR,
  '#': TileType.WALL,

  // Transitions
  D: TileType.DOOR,
};

/**
 * Converts a multi-line string grid into a 2D TileType array
 *
 * Example:
 * ```
 * ####
 * #FFD
 * ####
 * ```
 */
export function parseGrid(gridString: string): TileType[][] {
  const lines = gridString
    .trim()
    .split('\n')
    .map((line) => line.trim());
  const grid: TileType[][] = [];

  for (const line of lines) {
    const row: TileType[] = [];
    for (const char of line) {
      const tileType = GRID_CODES[char];
      if (tileType !== undefined) {
        row.push(tileType);
      } else {
        console.warn(`Unknown grid code: '${char}', defaulting to GRASS`);
        row.push(TileType.GRASS);
      }
    }
    if (row.length > 0) {
      grid.push(row);
    }
  }

  return grid;
}

/**
 * Converts a 2D TileType array back to a grid string (for debugging)
 */
export function gridToString(grid: TileType[][]): string {
  const reverseMap: Record<number, string> = {};
  for (const [char, tileType] of Object.entries(GRID_CODES)) {
    reverseMap[tileType] = char;
  }

  return grid.map((row) => row.map((tile) => reverseMap[tile] || '?').join('')).join('\n');
}

/**
 * Validates a map definition and logs any errors
 */
export function validateMapDefinition(map: {
  id: string;
  width: number;
  height: number;
  grid: TileType[][];
  spawnPoint?: { x: number; y: number };
  transitions?: Array<{ fromPosition: { x: number; y: number } }>;
}): boolean {
  const errors: string[] = [];
  const warnings: string[] = [];

  const actualHeight = map.grid.length;
  const actualWidth = map.grid[0]?.length ?? 0;

  if (actualHeight !== map.height) {
    errors.push(`Grid height mismatch: declared ${map.height}, actual ${actualHeight} rows`);
  }

  if (actualWidth !== map.width) {
    errors.push(`Grid width mismatch: declared ${map.width}, actual ${actualWidth} columns`);
  }

  for (let y = 0; y < map.grid.length; y++) {
    if (map.grid[y].length !== actualWidth) {
      errors.push(`Row ${y} has ${map.grid[y].length} columns, expected ${actualWidth}`);
    }
  }

  if (map.spawnPoint) {
    const { x, y } = map.spawnPoint;
    if (x < 0 || x >= map.width || y < 0 || y >= map.height) {
      errors.push(
        `Spawn point (${x}, ${y}) is out of bounds (0-${map.width - 1}, 0-${map.height - 1})`
      );
    }
  }

  if (map.transitions) {
    for (const t of map.transitions) {
      const { x, y } = t.fromPosition;
      if (x < 0 || x >= map.width || y < 0 || y >= map.height) {
        errors.push(`Transition at (${x}, ${y}) is out of bounds`);
      }
    }
  }

  if (errors.length > 0 || warnings.length > 0) {
    validationErrors.push({
      mapId: map.id,
      errors,
      warnings,
    });

    console.group(`Map Validation: ${map.id}`);
    console.log(
      `Declared: ${map.width}x${map.height}, Actual grid: ${actualWidth}x${actualHeight}`
    );

    if (errors.length > 0) {
      console.error('ERRORS:');
      errors.forEach((e) => console.error(`  - ${e}`));
    }

    if (warnings.length > 0) {
      console.warn('WARNINGS:');
      warnings.forEach((w) => console.warn(`  - ${w}`));
    }

    console.groupEnd();
  }

  return errors.length === 0;
}
