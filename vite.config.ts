import { defineConfig } from 'vite';
import { resolve } from 'path';
import { readFileSync } from 'fs';

// Shared partials (footer) are inlined at build time so both pages ship identical markup.
const partials = () => ({
  name: 'nacita-partials',
  transformIndexHtml: (html: string) => {
    const part = (n: string) => readFileSync(resolve(__dirname, `src/partials/${n}.html`), 'utf8');
    return html.replace('<!--@footer-->', part('footer')).replace('<!--@shophead-->', part('shop-head')).replace('<!--@shoptail-->', part('shop-tail'));
  },
});

export default defineConfig({
  base: './',
  plugins: [partials()],
  build: {
    target: 'es2020',
    rollupOptions: { input: Object.fromEntries([['main', 'index.html'], ...['', 'products', 'product', 'cart', 'book', 'compare', 'help', 'branches', 'services', 'service', 'inspection', 'mobile-workshop', 'contact', 'blog', 'news', 'post', 'brands'].map((d) => [d || 'shop', `shop/${d ? d + '/' : ''}index.html`])].map(([k, v]) => [k, resolve(__dirname, v)])) },
  },
});
