// vite.config.js
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import solid from '@solidjs/vite-plugin';

export default defineConfig({
  plugins: [
    svelte(),
    solid({
      // Optional: restrict Solid to a specific folder to keep compilation fast
      include: ['src/solid/**/*'],
    }),
  ],
});
