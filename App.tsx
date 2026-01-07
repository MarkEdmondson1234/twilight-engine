import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TILE_SIZE, PLAYER_SIZE, TIMING, PLAYER_SPRITES } from './constants';
import { Position, Direction, TileType } from './types';
import { TILE_LEGEND } from './data/tiles';
import { mapManager, initializeMaps } from './maps';
import { gameState } from './GameState';
import { COLOR_SCHEMES } from './maps/colorSchemes';

/**
 * Minimal App Component
 *
 * This is a simplified game loop demonstrating:
 * - Player movement with WASD/arrow keys
 * - Tile-based collision detection
 * - Basic rendering with DOM elements
 *
 * For production, consider using the PixiJS rendering system
 * in utils/pixi/ for better performance.
 */
const App: React.FC = () => {
  // Load player location from saved state
  const savedLocation = gameState.getPlayerLocation();
  const [currentMapId, setCurrentMapId] = useState<string>(savedLocation.mapId);
  const [playerPos, setPlayerPos] = useState<Position>(savedLocation.position);
  const [direction, setDirection] = useState<Direction>(savedLocation.direction);
  const [animationFrame, setAnimationFrame] = useState(0);
  const [isInitialized, setIsInitialized] = useState(false);

  // Track key states
  const keysPressed = useRef<Record<string, boolean>>({});
  const lastFrameTime = useRef<number>(Date.now());
  const animationFrameId = useRef<number | null>(null);

  // Initialize maps on mount
  useEffect(() => {
    initializeMaps();
    setIsInitialized(true);
    console.log('[App] Game initialized');
  }, []);

  // Get current map data
  const mapData = mapManager.getCurrentMap();
  const colorScheme = mapData
    ? COLOR_SCHEMES[mapData.colorScheme] || COLOR_SCHEMES.outdoor
    : COLOR_SCHEMES.outdoor;

  // Collision detection
  const checkCollision = useCallback(
    (x: number, y: number): boolean => {
      if (!mapData) return true;

      const tileX = Math.floor(x);
      const tileY = Math.floor(y);

      // Check bounds
      if (tileX < 0 || tileX >= mapData.width || tileY < 0 || tileY >= mapData.height) {
        return true;
      }

      // Check tile solidity
      const tileType = mapData.grid[tileY]?.[tileX];
      if (tileType === undefined) return true;

      const tileData = TILE_LEGEND[tileType];
      return tileData?.isSolid ?? true;
    },
    [mapData]
  );

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Game loop
  useEffect(() => {
    if (!isInitialized || !mapData) return;

    const gameLoop = () => {
      const now = Date.now();
      const deltaTime = now - lastFrameTime.current;
      lastFrameTime.current = now;

      // Calculate movement
      const speed = TIMING.PLAYER_SPEED * (deltaTime / 1000);
      let dx = 0;
      let dy = 0;
      let newDirection = direction;

      if (keysPressed.current['w'] || keysPressed.current['arrowup']) {
        dy = -speed;
        newDirection = Direction.Up;
      }
      if (keysPressed.current['s'] || keysPressed.current['arrowdown']) {
        dy = speed;
        newDirection = Direction.Down;
      }
      if (keysPressed.current['a'] || keysPressed.current['arrowleft']) {
        dx = -speed;
        newDirection = Direction.Left;
      }
      if (keysPressed.current['d'] || keysPressed.current['arrowright']) {
        dx = speed;
        newDirection = Direction.Right;
      }

      // Apply movement with collision
      if (dx !== 0 || dy !== 0) {
        setPlayerPos((prev) => {
          let newX = prev.x;
          let newY = prev.y;

          // Check X movement
          const testX = prev.x + dx;
          const playerHalfSize = PLAYER_SIZE / 2;
          if (
            !checkCollision(testX - playerHalfSize, prev.y - playerHalfSize) &&
            !checkCollision(testX + playerHalfSize, prev.y - playerHalfSize) &&
            !checkCollision(testX - playerHalfSize, prev.y + playerHalfSize) &&
            !checkCollision(testX + playerHalfSize, prev.y + playerHalfSize)
          ) {
            newX = testX;
          }

          // Check Y movement
          const testY = prev.y + dy;
          if (
            !checkCollision(newX - playerHalfSize, testY - playerHalfSize) &&
            !checkCollision(newX + playerHalfSize, testY - playerHalfSize) &&
            !checkCollision(newX - playerHalfSize, testY + playerHalfSize) &&
            !checkCollision(newX + playerHalfSize, testY + playerHalfSize)
          ) {
            newY = testY;
          }

          // Clamp to map bounds
          newX = Math.max(playerHalfSize, Math.min(newX, mapData.width - playerHalfSize));
          newY = Math.max(playerHalfSize, Math.min(newY, mapData.height - playerHalfSize));

          return { x: newX, y: newY };
        });

        setDirection(newDirection);

        // Animate walk cycle
        setAnimationFrame((prev) => {
          const frameTime = TIMING.PLAYER_FRAME_MS;
          return Math.floor(now / frameTime) % 4;
        });
      } else {
        // Idle frame
        setAnimationFrame(0);
      }

      animationFrameId.current = requestAnimationFrame(gameLoop);
    };

    animationFrameId.current = requestAnimationFrame(gameLoop);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [isInitialized, mapData, direction, checkCollision]);

  // Save position periodically
  useEffect(() => {
    const saveInterval = setInterval(() => {
      gameState.setPlayerLocation(currentMapId, playerPos, direction);
    }, 5000);

    return () => clearInterval(saveInterval);
  }, [currentMapId, playerPos, direction]);

  // Calculate camera position (center on player)
  const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 800;
  const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 600;

  const cameraX = Math.max(
    0,
    Math.min(
      playerPos.x * TILE_SIZE - viewportWidth / 2,
      (mapData?.width ?? 10) * TILE_SIZE - viewportWidth
    )
  );
  const cameraY = Math.max(
    0,
    Math.min(
      playerPos.y * TILE_SIZE - viewportHeight / 2,
      (mapData?.height ?? 10) * TILE_SIZE - viewportHeight
    )
  );

  // Loading state
  if (!isInitialized || !mapData) {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          height: '100vh',
          backgroundColor: '#1a1a2e',
          color: 'white',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        Loading...
      </div>
    );
  }

  // Get tile colour
  const getTileColor = (tileType: TileType): string => {
    const tileData = TILE_LEGEND[tileType];
    return tileData?.color ?? '#333';
  };

  // Render
  return (
    <div
      style={{
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        backgroundColor: colorScheme.colors.background,
        position: 'relative',
      }}
    >
      {/* Game world */}
      <div
        style={{
          position: 'absolute',
          transform: `translate(${-cameraX}px, ${-cameraY}px)`,
        }}
      >
        {/* Tiles */}
        {mapData.grid.map((row, y) =>
          row.map((tileType, x) => (
            <div
              key={`${x}-${y}`}
              style={{
                position: 'absolute',
                left: x * TILE_SIZE,
                top: y * TILE_SIZE,
                width: TILE_SIZE,
                height: TILE_SIZE,
                backgroundColor: getTileColor(tileType),
                boxSizing: 'border-box',
              }}
            />
          ))
        )}

        {/* Player */}
        <div
          style={{
            position: 'absolute',
            left: (playerPos.x - PLAYER_SIZE / 2) * TILE_SIZE,
            top: (playerPos.y - PLAYER_SIZE / 2) * TILE_SIZE,
            width: PLAYER_SIZE * TILE_SIZE,
            height: PLAYER_SIZE * TILE_SIZE,
            backgroundColor: '#22c55e',
            borderRadius: '50%',
            border: '3px solid #15803d',
            zIndex: 100,
          }}
        />
      </div>

      {/* HUD */}
      <div
        style={{
          position: 'fixed',
          top: 16,
          left: 16,
          color: 'white',
          fontFamily: 'system-ui, sans-serif',
          fontSize: 14,
          backgroundColor: 'rgba(0,0,0,0.5)',
          padding: '8px 12px',
          borderRadius: 4,
        }}
      >
        <div>
          <strong>{mapData.name}</strong>
        </div>
        <div>
          Position: ({playerPos.x.toFixed(1)}, {playerPos.y.toFixed(1)})
        </div>
        <div style={{ marginTop: 8, fontSize: 12, opacity: 0.7 }}>
          Use WASD or arrow keys to move
        </div>
      </div>
    </div>
  );
};

export default App;
