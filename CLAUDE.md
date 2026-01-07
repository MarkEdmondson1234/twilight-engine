# CLAUDE.md

This file provides guidance to Claude Code when working with this game engine.

## Project Overview

A 2D top-down tile-based game engine built with React, Vite, and TypeScript. Features:
- Tile-based movement and collision detection
- PixiJS GPU-accelerated rendering
- Map system with transitions
- Character animation

## Development Commands

**Makefile Commands** (recommended):
- `make` or `make help` - Show available commands
- `make install` - Install dependencies
- `make dev` - Start development server (port 4000)
- `make build` - Build for production
- `make typecheck` - Check TypeScript errors

**NPM Commands**:
- `npm install` - Install dependencies
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run typecheck` - Check TypeScript errors
- `npm run optimize-assets` - Optimise images

## Core Architecture Principles

### Single Source of Truth (SSoT)

Each data type has ONE authoritative location:
- **Map Data**: `maps/MapManager.ts`
- **Tile Definitions**: `data/tiles.ts`
- **Game State**: `GameState.ts`

Never duplicate data - always query the source.

### DRY Principle

Constants go in `constants.ts`:
```typescript
// Good
const size = TILE_SIZE;

// Bad - magic numbers
const size = 64;
```

## Code Organisation

### Root Files
- `App.tsx` - Main game component
- `constants.ts` - Game constants
- `GameState.ts` - Persistent state
- `types.ts` - TypeScript types
- `assets.ts` - Asset registry

### Hooks (`hooks/`)
- `useKeyboardControls.ts` - Keyboard input
- `useTouchControls.ts` - Touch input
- `useCollisionDetection.ts` - Collision checking
- `usePlayerMovement.ts` - Movement logic
- `useCamera.ts` - Camera following

### Utils (`utils/`)
- `mapUtils.ts` - Tile coordinate helpers
- `TextureManager.ts` - Texture caching
- `ColorResolver.ts` - Colour resolution

### Utils/Pixi (`utils/pixi/`)
- `TileLayer.ts` - Tile background rendering
- `SpriteLayer.ts` - Multi-tile sprites
- `PlayerSprite.ts` - Player rendering

### Maps (`maps/`)
- `MapManager.ts` - Map loading/state
- `gridParser.ts` - Grid string parser
- `colorSchemes.ts` - Colour themes
- `definitions/` - Map files

### Data (`data/`)
- `tiles.ts` - Tile definitions
- `spriteMetadata.ts` - Sprite definitions

## Adding New Features

### Adding a Tile Type

1. Add to `TileType` enum in `types/core.ts`
2. Add to `TILE_LEGEND` in `data/tiles.ts`
3. Add grid code in `maps/gridParser.ts`

### Adding a Map

1. Create file in `maps/definitions/`
2. Register in `maps/index.ts`

### Adding a Hook

1. Create file in `hooks/`
2. Follow existing patterns
3. Call from `App.tsx`

## Development Guidelines

1. **Validate changes**: Run `npx tsc --noEmit` after changes
2. **Use constants**: Never hardcode values
3. **Follow patterns**: Match existing code style
4. **Keep files small**: Refactor files over 500 lines
5. **Test in browser**: Check console for errors

## Documentation

See the `docs/` folder:
- `docs/ARCHITECTURE.md` - Engine architecture
- `docs/CUSTOMISATION.md` - How to customise
- `docs/GIT_WORKFLOW.md` - Git for beginners

## Technical Notes

- React 19 with functional components and hooks
- TypeScript strict mode
- Vite dev server with HMR
- PixiJS v8 for rendering
- Position coordinates are in tile units (not pixels)
