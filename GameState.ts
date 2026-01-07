/**
 * Game State
 *
 * Central state management for your game. Handles persistence via localStorage.
 *
 * Add your game-specific state (inventory, currency, progress, etc.) here.
 *
 * Usage:
 *   import { gameState } from './GameState';
 *   const location = gameState.getPlayerLocation();
 *   gameState.setPlayerLocation('village', { x: 5, y: 5 });
 */

import { Position, Direction } from './types';
import { PLAYER_SPAWN_X, PLAYER_SPAWN_Y } from './constants';

const STORAGE_KEY = 'twilight-engine-save';
const SAVE_VERSION = 1;

// Character customisation interface (expand for your game)
export interface CharacterCustomization {
  name: string;
  // Add more customisation options as needed
}

interface SavedState {
  version: number;
  playerLocation: {
    mapId: string;
    position: Position;
    direction: Direction;
  };
  character: CharacterCustomization | null;
}

const DEFAULT_CHARACTER: CharacterCustomization = {
  name: 'Player',
};

class GameState {
  private state: SavedState;

  constructor() {
    this.state = this.loadOrCreate();
  }

  private loadOrCreate(): SavedState {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.version === SAVE_VERSION) {
          return parsed;
        }
      }
    } catch (error) {
      console.warn('[GameState] Failed to load saved state:', error);
    }

    return this.createNew();
  }

  private createNew(): SavedState {
    return {
      version: SAVE_VERSION,
      playerLocation: {
        mapId: 'example',
        position: { x: PLAYER_SPAWN_X, y: PLAYER_SPAWN_Y },
        direction: Direction.Down,
      },
      character: DEFAULT_CHARACTER,
    };
  }

  private save(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (error) {
      console.warn('[GameState] Failed to save state:', error);
    }
  }

  // Player location methods
  getPlayerLocation(): { mapId: string; position: Position; direction: Direction } {
    return this.state.playerLocation;
  }

  setPlayerLocation(mapId: string, position: Position, direction?: Direction): void {
    this.state.playerLocation = {
      mapId,
      position,
      direction: direction ?? this.state.playerLocation.direction,
    };
    this.save();
  }

  // Character methods
  getSelectedCharacter(): CharacterCustomization {
    return this.state.character ?? DEFAULT_CHARACTER;
  }

  selectCharacter(character: CharacterCustomization): void {
    this.state.character = character;
    this.save();
  }

  // Reset game
  resetGame(): void {
    this.state = this.createNew();
    this.save();
  }
}

// Export singleton instance
export const gameState = new GameState();
export { DEFAULT_CHARACTER };
