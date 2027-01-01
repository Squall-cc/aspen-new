// vite.config.js
import { defineConfig } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import solid from '@solidjs/vite-plugin';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { dynamoAssets } from './vite/dynamoAssets.ts';
import { ViteMinifyPlugin } from 'vite-plugin-minify'

export default defineConfig({
  plugins: [
    svelte(),
    solid({
      include: ['src/solid/**/*'],
    }),
    dynamoAssets(),
    viteSingleFile(),
    ViteMinifyPlugin({}),
  ],
});
