import { defineConfig } from 'vite';
import { resolve } from 'path';
import { readFileSync } from 'fs';

// Shared partials (footer) are inlined at build time so both pages ship identical markup.
const partials = () => ({
  name: 'nacita-partials',
  transformIndexHtml: (html: string) => html.replace('<!--@footer-->', readFileSync(resolve(__dirname, 'src/partials/footer.html'), 'utf8')),
});

export default defineConfig({
  base: './',
  plugins: [partials()],
  build: {
    target: 'es2020',
    rollupOptions: { input: { main: resolve(__dirname, 'index.html'), shop: resolve(__dirname, 'shop/index.html') } },
  },
});
