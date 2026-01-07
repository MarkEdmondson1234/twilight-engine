import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/', // Change to your repo name if deploying to GitHub Pages
  server: {
    port: 4000,
    host: '0.0.0.0',
    hmr: {
      clientPort: 4000,
      protocol: 'ws',
      host: 'localhost',
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
