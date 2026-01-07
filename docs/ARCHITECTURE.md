# Engine Architecture

This document explains how the Twilight Engine works at a high level.

## How the Game Works

The engine follows a simple loop:

```
┌─────────────────────────────────────────┐
│  1. HANDLE INPUT                        │
│     Keyboard, touch, mouse              │
└──────────────────┬──────────────────────┘
                   ↓
┌──────────────────┴──────────────────────┐
│  2. UPDATE STATE                        │
│     Move player, check collisions       │
└──────────────────┬──────────────────────┘
                   ↓
┌──────────────────┴──────────────────────┐
│  3. RENDER                              │
│     Draw tiles, sprites, player         │
└──────────────────┬──────────────────────┘
                   ↓
             (repeat 60x/sec)
```

## Core Systems

### 1. Map System

**Files:** `maps/MapManager.ts`, `maps/gridParser.ts`

The map system is the foundation:

- **MapManager** - Loads and tracks the current map
- **gridParser** - Converts text grids to tile data
- **Map definitions** - Individual map files in `maps/definitions/`

Maps are defined using simple character codes:
```
RRRRRR
RGGGGR    R = Rock (solid)
RGGGGR    G = Grass (walkable)
RRRRRR
```

### 2. Input System

**Files:** `hooks/useKeyboardControls.ts`, `hooks/useTouchControls.ts`

Input is handled via React hooks:

- **Keyboard controls** - WASD/arrows for movement
- **Touch controls** - Virtual buttons for mobile
- **Mouse controls** - Click interactions

All input hooks convert user actions into game commands.

### 3. Collision System

**Files:** `hooks/useCollisionDetection.ts`

Collision detection prevents the player from walking through solid objects:

```typescript
// Simplified collision logic
function checkCollision(x, y) {
  const tile = mapManager.getTile(x, y);
  return tile.isSolid; // true = blocked
}
```

The system checks movement separately on X and Y axes, allowing "sliding" along walls.

### 4. Movement System

**Files:** `hooks/usePlayerMovement.ts`

Movement is frame-rate independent using delta time:

```typescript
// Speed is constant regardless of frame rate
const distance = PLAYER_SPEED * (deltaTime / 1000);
```

The movement hook:
1. Reads input state
2. Calculates desired movement
3. Checks collision
4. Updates position

### 5. Rendering System

**Files:** `utils/pixi/*.ts`

Rendering uses PixiJS for GPU acceleration:

```
┌─────────────────────────────────────┐
│  PixiJS Stage                       │
├─────────────────────────────────────┤
│  ├─ TileLayer (background)          │
│  ├─ SpriteLayer (background items)  │
│  ├─ PlayerSprite                    │
│  └─ SpriteLayer (foreground items)  │
└─────────────────────────────────────┘
```

Each layer handles a specific rendering concern:
- **TileLayer** - Draws tile backgrounds
- **SpriteLayer** - Draws multi-tile sprites
- **PlayerSprite** - Draws the player character

### 6. Camera System

**Files:** `hooks/useCamera.ts`

The camera keeps the player centered:

```typescript
// Camera follows player
const cameraX = playerPos.x * TILE_SIZE - viewportWidth / 2;
const cameraY = playerPos.y * TILE_SIZE - viewportHeight / 2;

// Clamp to map bounds
cameraX = Math.max(0, Math.min(cameraX, maxX));
```

The camera also handles viewport culling (not rendering off-screen tiles).

## File Organisation

### Root Files

| File | Purpose |
|------|---------|
| `App.tsx` | Main game component, orchestrates everything |
| `constants.ts` | Game settings (tile size, speeds, etc.) |
| `GameState.ts` | Persistent state (save/load) |
| `types.ts` | TypeScript type definitions |
| `assets.ts` | Asset URL registry |

### Hooks (`hooks/`)

React hooks for game systems. Hooks encapsulate stateful logic:

| Hook | Purpose |
|------|---------|
| `useKeyboardControls` | Keyboard input handling |
| `useTouchControls` | Touch input handling |
| `useCollisionDetection` | Collision checking |
| `usePlayerMovement` | Player position + animation |
| `useCamera` | Camera position + culling |

### Utils (`utils/`)

Pure functions and game utilities:

| File | Purpose |
|------|---------|
| `mapUtils.ts` | Tile coordinate helpers |
| `TextureManager.ts` | PixiJS texture caching |
| `ColorResolver.ts` | Color scheme resolution |

### Utils/Pixi (`utils/pixi/`)

PixiJS rendering layers:

| File | Purpose |
|------|---------|
| `TileLayer.ts` | Renders tile backgrounds |
| `SpriteLayer.ts` | Renders multi-tile sprites |
| `PlayerSprite.ts` | Renders player character |

### Maps (`maps/`)

Map system files:

| File | Purpose |
|------|---------|
| `MapManager.ts` | Map loading/transitions |
| `gridParser.ts` | Convert grid strings to tiles |
| `colorSchemes.ts` | Map colour themes |
| `definitions/` | Individual map files |

### Data (`data/`)

Game data definitions:

| File | Purpose |
|------|---------|
| `tiles.ts` | Tile type definitions |
| `spriteMetadata.ts` | Multi-tile sprite definitions |

## Key Concepts

### Single Source of Truth

Each piece of data has ONE authoritative source:

- Map data → `MapManager`
- Player state → `GameState`
- Tile definitions → `TILE_LEGEND`

Never duplicate data. Always query the source.

### DRY (Don't Repeat Yourself)

Common values go in `constants.ts`:

```typescript
// Good - use constants
const size = TILE_SIZE;

// Bad - magic numbers
const size = 64;
```

### TypeScript Strict Mode

The project uses strict TypeScript:

- All variables must be typed
- No implicit `any`
- Null checks enforced

This catches bugs before they happen.

## Data Flow

### Player Movement

```
Keyboard Input
    ↓
useKeyboardControls (detect key)
    ↓
usePlayerMovement (calculate movement)
    ↓
useCollisionDetection (check if valid)
    ↓
setPlayerPos (update state)
    ↓
PixiJS re-renders
```

### Map Transition

```
Player reaches door tile
    ↓
Check transition definition
    ↓
mapManager.loadMap(newMapId)
    ↓
setCurrentMapId + setPlayerPos
    ↓
Layers clear and reload
    ↓
Player appears in new map
```

## Adding New Features

### Adding a New Tile Type

1. Add to `TileType` enum in `types/core.ts`
2. Add to `TILE_LEGEND` in `data/tiles.ts`
3. Add grid code in `maps/gridParser.ts`
4. (Optional) Add image in `public/assets/tiles/`

### Adding a New Map

1. Create file in `maps/definitions/`
2. Register in `maps/index.ts`
3. Add transitions from other maps

### Adding a New Hook

1. Create file in `hooks/`
2. Follow existing hook patterns
3. Call from `App.tsx`

## Performance Considerations

- **Viewport culling** - Don't render off-screen tiles
- **Texture caching** - Load textures once, reuse
- **Sprite pooling** - Reuse sprite objects instead of creating/destroying
- **Memoisation** - Cache expensive calculations

The PixiJS renderer provides 10-100x better performance than DOM rendering.
