# Customising Your Game

This guide shows you how to make the engine your own.

## Quick Changes

### Game Title

Edit `index.html`:
```html
<title>My Awesome Game</title>
```

### Tile Size

Edit `constants.ts`:
```typescript
export const TILE_SIZE = 64; // Change to 32 for smaller tiles
```

### Player Speed

Edit `constants.ts`:
```typescript
export const TIMING = {
  PLAYER_SPEED: 5.0, // Tiles per second. Try 3.0 for slower, 8.0 for faster
};
```

### Starting Position

Edit `GameState.ts`:
```typescript
playerLocation: {
  mapId: 'example',  // Change to your starting map
  position: { x: 5, y: 5 },  // Change starting coordinates
  direction: Direction.Down,
},
```

## Adding Tile Types

### 1. Add to TileType Enum

Edit `types/core.ts`:
```typescript
export enum TileType {
  GRASS,
  ROCK,
  WATER,
  PATH,
  FLOOR,
  WALL,
  DOOR,
  // Add your new tiles here
  SAND,
  SNOW,
  LAVA,
}
```

### 2. Define Tile Properties

Edit `data/tiles.ts`:
```typescript
export const TILE_LEGEND: Record<TileType, TileData> = {
  // ... existing tiles ...

  [TileType.SAND]: {
    type: TileType.SAND,
    name: 'Sand',
    color: '#f4d03f',  // Yellow
    isSolid: false,    // Can walk on it
    // image: ['/assets/tiles/sand_0.png'],  // Optional image
  },

  [TileType.LAVA]: {
    type: TileType.LAVA,
    name: 'Lava',
    color: '#e74c3c',  // Red
    isSolid: true,     // Blocks movement
  },
};
```

### 3. Add Grid Code

Edit `maps/gridParser.ts`:
```typescript
export const GRID_CODES: Record<string, TileType> = {
  // ... existing codes ...
  'S': TileType.SAND,  // S = Sand
  'L': TileType.LAVA,  // L = Lava
};
```

### 4. Use in Maps

Now you can use your new tiles:
```typescript
const grid = `
RRRRRR
RSSSDR
RLLLLR
RRRRRR
`;
```

## Adding Tile Images

### 1. Add Image File

Place your image in `public/assets/tiles/`:
- Format: PNG with transparency
- Size: 64x64 pixels (or your TILE_SIZE)
- Name: `tilename_0.png` (for variations: `tilename_1.png`, etc.)

### 2. Register in Tile Definition

Edit `data/tiles.ts`:
```typescript
[TileType.SAND]: {
  type: TileType.SAND,
  name: 'Sand',
  color: '#f4d03f',  // Fallback colour
  isSolid: false,
  image: [
    '/assets/tiles/sand_0.png',
    '/assets/tiles/sand_1.png',  // Multiple images = random variation
  ],
},
```

### 3. Optimise Assets

Run the optimiser:
```bash
npm run optimize-assets
```

## Creating Maps

### Basic Map Structure

Create a file in `maps/definitions/`:

```typescript
// maps/definitions/myMap.ts
import { TileType, MapDefinition } from '../../types';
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

export const myMap: MapDefinition = {
  id: 'my_map',           // Unique ID
  name: 'My Map',         // Display name
  width: 10,              // Must match grid width
  height: 10,             // Must match grid height
  grid: parseGrid(grid),
  colorScheme: 'outdoor', // 'outdoor' or 'indoor'
  isRandom: false,
  spawnPoint: { x: 5, y: 5 },
  transitions: [],
};
```

### Register the Map

Edit `maps/index.ts`:

```typescript
import { myMap } from './definitions/myMap';

function initializeMaps(): void {
  mapManager.registerMap(exampleMap);
  mapManager.registerMap(myMap);  // Add this line

  mapManager.loadMap('example');
}
```

### Adding Transitions (Doors)

Connect maps with transitions:

```typescript
export const myMap: MapDefinition = {
  // ... other properties ...
  transitions: [
    {
      fromPosition: { x: 9, y: 5 },  // Door position in this map
      tileType: TileType.DOOR,
      toMapId: 'other_map',          // Target map
      toPosition: { x: 1, y: 5 },    // Where player appears
    },
  ],
};
```

## Changing Colours

### Colour Schemes

Edit `maps/colorSchemes.ts`:

```typescript
export const COLOR_SCHEMES: Record<string, ColorScheme> = {
  outdoor: {
    name: 'outdoor',
    colors: {
      grass: '#22c55e',   // Change these hex colours
      rock: '#6b7280',
      water: '#3b82f6',
      // ... etc
    },
  },

  // Add a new scheme
  desert: {
    name: 'desert',
    colors: {
      grass: '#f4d03f',   // Sandy yellow
      rock: '#b8860b',    // Dark gold
      water: '#3b82f6',   // Oasis blue
      // ... etc
    },
  },
};
```

### Use Custom Scheme

In your map definition:
```typescript
export const desertMap: MapDefinition = {
  // ... other properties ...
  colorScheme: 'desert',  // Use your new scheme
};
```

## Adding Player Sprites

### 1. Create Sprite Images

You need 4 frames for each direction (Down, Up, Left, Right):
- Frame 0: Idle
- Frame 1: Walk step 1
- Frame 2: Idle (or same as 0)
- Frame 3: Walk step 2

### 2. Register in Constants

Edit `constants.ts`:

```typescript
export const PLAYER_SPRITES: Record<Direction, string[]> = {
  [Direction.Down]: [
    '/assets/character/down_0.png',
    '/assets/character/down_1.png',
    '/assets/character/down_0.png',
    '/assets/character/down_2.png',
  ],
  [Direction.Up]: [
    '/assets/character/up_0.png',
    // ... etc
  ],
  // ... Left and Right
};
```

## Adding Multi-Tile Sprites

For objects larger than one tile (trees, buildings):

### 1. Add Image

Place in `public/assets/tiles/` (e.g., `tree.png`)

### 2. Define Metadata

Edit `data/spriteMetadata.ts`:

```typescript
export const SPRITE_METADATA: SpriteMetadata[] = [
  {
    tileType: TileType.TREE,
    spriteWidth: 2,      // 2 tiles wide
    spriteHeight: 3,     // 3 tiles tall
    offsetX: -0.5,       // Center horizontally
    offsetY: -2,         // Extend upward from anchor
    image: '/assets/tiles/tree.png',
    collisionWidth: 1,   // Only trunk blocks movement
    collisionHeight: 1,
  },
];
```

### 3. Add Tile Type and Grid Code

Follow the "Adding Tile Types" section above.

## Adding Game Systems

The template is minimal. Here's how to add common systems:

### Inventory System

1. Create `utils/InventoryManager.ts`
2. Add inventory state to `GameState.ts`
3. Create UI component `components/Inventory.tsx`
4. Add keyboard shortcut in `useKeyboardControls.ts`

### NPC System

1. Create `types/npc.ts` for NPC types
2. Create `NPCManager.ts` for NPC state
3. Create `utils/pixi/NPCLayer.ts` for rendering
4. Add collision checking with NPCs

### Dialogue System

1. Create `data/dialogue.ts` for dialogue trees
2. Create `components/DialogueBox.tsx` for UI
3. Add NPC interaction in `useKeyboardControls.ts`

### Save System

The template includes basic save/load in `GameState.ts`. Extend it:

```typescript
interface SavedState {
  version: number;
  playerLocation: {...};
  character: {...};
  // Add your game data
  inventory: Item[];
  currency: number;
  questProgress: Record<string, boolean>;
}
```

## Removing Unused Features

The template includes some features you may not need:

### Disable PixiJS (Use DOM Rendering)

In `constants.ts`:
```typescript
export const USE_PIXI_RENDERER = false;
```

### Remove Debug Features

- Remove `DebugOverlay` from `App.tsx`
- Remove debug keyboard shortcuts

### Simplify Types

If you don't need seasonal images or animations, simplify `TileData`:
```typescript
export interface TileData {
  type: TileType;
  name: string;
  color: string;
  isSolid: boolean;
  image?: string[];
}
```

## Tips

1. **Start simple** - Get basic movement working before adding features
2. **Use TypeScript** - Let the compiler catch mistakes
3. **Test often** - Run `npm run typecheck` frequently
4. **Commit often** - Save your progress with Git
5. **Read the source** - The best documentation is the code itself
