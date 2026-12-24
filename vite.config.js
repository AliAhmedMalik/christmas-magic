import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative asset URLs, so it works at any GitHub Pages address.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 900 }, // three.js, loaded on its own
});
