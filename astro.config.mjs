// @ts-check
import { defineConfig } from 'astro/config';
import preact from '@astrojs/preact';

import tailwindcss from '@tailwindcss/vite';

// Islands Architecture is enabled by adding the Preact integration.
// Astro ships ZERO JavaScript by default — every .astro page renders to
// static HTML. JavaScript is only sent to the browser for the specific
// Preact components we mark with a `client:*` directive (the "islands").
export default defineConfig({
  integrations: [preact()],

  vite: {
    plugins: [tailwindcss()],
  },
});