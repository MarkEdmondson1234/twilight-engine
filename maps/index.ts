/**
 * Map Registry
 *
 * Register all maps here to make them available in the game.
 * Import the mapManager to access current map state.
 *
 * Usage:
 *   import { mapManager } from './maps';
 *   mapManager.loadMap('example');
 */

import { mapManager } from './MapManager';
import { exampleMap } from './definitions/exampleMap';

// Register all maps
function initializeMaps(): void {
  // Register designed maps
  mapManager.registerMap(exampleMap);

  // Load the starting map
  mapManager.loadMap('example');

  console.log('[Maps] Initialized with maps:', mapManager.getMapIds());
}

// Export the map manager for use throughout the app
export { mapManager };

// Export initialization function
export { initializeMaps };
