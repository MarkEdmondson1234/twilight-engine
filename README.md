# Twilight Engine

A 2D top-down tile-based game engine built with React, PixiJS, TypeScript, and Vite.

Create peaceful exploration games, farming sims, or RPGs with hand-drawn artwork.

## Quick Start (5 minutes)

### Prerequisites

You need three things installed on your computer:

1. **Node.js 18+** - The JavaScript runtime
   - Download from [nodejs.org](https://nodejs.org/)
   - Choose the "LTS" (Long Term Support) version
   - Run the installer and accept all defaults

2. **Git** - Version control
   - Download from [git-scm.com](https://git-scm.com/)
   - Run the installer and accept all defaults

3. **A Code Editor** - We recommend VS Code
   - Download from [code.visualstudio.com](https://code.visualstudio.com/)

### Step 1: Get the Code

Open a terminal (or "Command Prompt" on Windows):

**Option A: Use this template (Recommended)**

Click the green "Use this template" button on GitHub, then clone YOUR new repository:

```bash
git clone https://github.com/YOUR-USERNAME/YOUR-GAME-NAME.git
cd YOUR-GAME-NAME
```

**Option B: Clone directly**

```bash
git clone https://github.com/YOUR-ORG/twilight-engine.git my-game
cd my-game
```

### Step 2: Install Dependencies

Run this command in your terminal:

```bash
npm install
```

**What this does:** Downloads all the libraries the engine needs (React, PixiJS, etc.).
This may take 1-2 minutes. You'll see a progress bar.

### Step 3: Start the Development Server

```bash
npm run dev
```

**What this does:** Starts a local web server that runs your game. It will:
- Compile your code
- Open a browser automatically (or show you a URL)
- Watch for changes and refresh automatically

### Step 4: Open in Browser

Open your browser and go to:

```
http://localhost:4000
```

You should see a simple grass map with a player you can move using **WASD** or **arrow keys**.

## What Just Happened?

Here's what each step did:

| Step | What It Did |
|------|-------------|
| `git clone` | Downloaded all the code to your computer |
| `npm install` | Downloaded ~100 libraries the engine needs |
| `npm run dev` | Started a local server that runs your game |
| `localhost:4000` | Your browser connected to that server |

## Project Structure

```
twilight-engine/
├── README.md          # This file
├── CLAUDE.md          # Instructions for AI assistance
├── package.json       # Project dependencies
├── index.html         # Entry HTML file
│
├── App.tsx            # Main game component
├── constants.ts       # Game settings (tile size, speeds, etc.)
├── GameState.ts       # Save/load game state
├── types.ts           # TypeScript types
├── assets.ts          # Asset registry
│
├── hooks/             # React hooks (input, collision, movement)
├── utils/             # Utility functions and PixiJS layers
├── maps/              # Map definitions and management
├── components/        # UI components
├── data/              # Game data (tiles, sprites)
│
├── docs/              # Documentation
├── scripts/           # Build scripts
└── public/assets/     # Images and assets
```

## Next Steps

1. **Read the docs** - Check the `docs/` folder for detailed guides
2. **Create a map** - See `docs/MAP_GUIDE.md`
3. **Add assets** - See `docs/ASSETS.md`
4. **Customise** - See `docs/CUSTOMISATION.md`

## Common Commands

| Command | What It Does |
|---------|--------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run typecheck` | Check for TypeScript errors |
| `npm run optimize-assets` | Optimise images |

## Troubleshooting

### "npm: command not found"

Node.js isn't installed or not in your PATH.
- Windows: Restart your terminal after installing Node.js
- Mac: Run `source ~/.zshrc` or restart terminal

### "Port 4000 is already in use"

Another server is running on that port. Either:
- Stop the other server
- Or run: `npm run dev -- --port 3000`

### Browser shows blank page

1. Check the terminal for errors
2. Open browser DevTools (F12) and check the Console tab
3. Make sure you're visiting `http://localhost:4000`

### Changes not appearing

Vite should auto-refresh, but if it doesn't:
1. Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
2. If still stuck, stop the server (`Ctrl+C`) and run `npm run dev` again

## Getting Help

- Check the `docs/` folder for detailed guides
- Open an issue on GitHub if you find a bug
- Use Claude Code with the CLAUDE.md file for AI assistance

## License

MIT License - Feel free to use this for any project.
