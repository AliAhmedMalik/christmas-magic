import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/** Ask for the 3D engine and title font right away, not after the first script runs. */
const preload = {
  name: 'preload-essentials',
  transformIndexHtml: {
    order: 'post',
    handler(_, { bundle }) {
      const find = (test) => Object.keys(bundle || {}).find((f) => test.test(f));
      const engine = find(/world-.*\.js$/);
      const font = find(/almendra-latin-700.*\.woff2$/);
      return [
        engine && { tag: 'link', attrs: { rel: 'modulepreload', crossorigin: true, href: `./${engine}` }, injectTo: 'head' },
        font && { tag: 'link', attrs: { rel: 'preload', as: 'font', type: 'font/woff2', crossorigin: true, href: `./${font}` }, injectTo: 'head' },
      ].filter(Boolean);
    },
  },
};

// Relative asset URLs, so it works at any GitHub Pages address.
export default defineConfig({
  base: './',
  plugins: [react(), preload],
  build: { chunkSizeWarningLimit: 900 }, // three.js, loaded on its own
});
