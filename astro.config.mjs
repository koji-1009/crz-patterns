import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import starbind from 'starbind';

export default defineConfig({
  output: 'static',
  site: 'https://koji-1009.github.io',
  base: '/crz-patterns/',
  // Every page is served in its "/" form, the form GitHub Pages redirects to (crz: Navigation)
  trailingSlash: 'always',
  server: { port: 4321 },
  integrations: [starbind()],
  vite: {
    plugins: [tailwindcss()],
  },
});
