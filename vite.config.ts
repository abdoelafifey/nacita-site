import { defineConfig } from 'vite';
import { resolve } from 'path';
import { readFileSync } from 'fs';

// Shared partials (footer) are inlined at build time so both pages ship identical markup.
const partials = () => ({
  name: 'nacita-partials',
  transformIndexHtml: (html: string) => {
    const part = (n: string) => readFileSync(resolve(__dirname, `src/partials/${n}.html`), 'utf8');
    return html.replace('<!--@footer-->', part('footer')).replace('<!--@groupfooter-->', part('footer-group')).replace('<!--@shophead-->', part('shop-head')).replace('<!--@shoptail-->', part('shop-tail'));
  },
});

// SEO: one place for per-page title/description and the shared favicon, social and canonical tags.
// Set SITE_URL at build time when the real domain is known; everything absolute follows it.
const SITE = (process.env.SITE_URL || 'https://nacita-site.vercel.app').replace(/\/$/, '');
const BRAND = 'NACITA AutoCare';
const pages: Record<string, [string, string]> = {
  '/': ["NACITA Group · The group behind Egypt's cars", 'Tires, batteries and oil from branches across Cairo, Giza and Alexandria, and a mobile workshop that comes to you.'],
  '/shop/': [`${BRAND} Shop · Tires, batteries, oil and service`, 'Buy tires, batteries and oil online, then get them fitted at a NACITA AutoCare branch or wherever you are.'],
  '/shop/products/': [`Shop tires, batteries and oil · ${BRAND}`, 'Find the tires, batteries and oil that fit your car. Search by car or by size, compare, and book fitting.'],
  '/shop/product/': [`Product · ${BRAND}`, 'Product details, fitment for your car, and free fitting at any NACITA AutoCare branch.'],
  '/shop/cart/': [`Cart · ${BRAND}`, 'Review your order, choose where to get it fitted and pick a time.'],
  '/shop/book/': [`Book a service · ${BRAND}`, 'Book tire fitting, balancing, alignment and more at a NACITA AutoCare branch or with the Mobile Workshop.'],
  '/shop/account/': [`My account · ${BRAND}`, 'Your cars, orders and reminders for warranty, oil changes and battery check-ups.'],
  '/shop/signin/': [`Sign in · ${BRAND}`, 'Sign in or create your NACITA account with a code sent to your email. No password.'],
  '/shop/wishlist/': [`Wishlist · ${BRAND}`, 'The tires, batteries and oil you saved, all in one place.'],
  '/shop/compare/': [`Compare products · ${BRAND}`, 'Compare tires or batteries side by side: size, brand, warranty and price.'],
  '/shop/help/': [`Help and order tracking · ${BRAND}`, 'Answers about orders, fitting, returns and payments, and a way to track your order.'],
  '/shop/branches/': [`Branches in Cairo, Giza and Alexandria · ${BRAND}`, 'Find your nearest NACITA AutoCare branch, see it on the map and book a visit.'],
  '/shop/services/': [`Services · ${BRAND}`, 'Tire fitting, balancing, alignment, nitrogen inflation, batteries and more, at a branch or at home.'],
  '/shop/service/': [`Service · ${BRAND}`, 'What the service includes, when you need it, how it works, and how to book.'],
  '/shop/inspection/': [`Free vehicle inspection · ${BRAND}`, 'A free inspection with every service: tires, brakes, battery, fluids, suspension and lights, with a clear report.'],
  '/shop/mobile-workshop/': [`Mobile Workshop · ${BRAND}`, 'Tire fitting, battery and oil changes at your home or office, without losing your day.'],
  '/shop/brands/': [`Tire brands · ${BRAND}`, 'Tires from the biggest global brands, with Sailun exclusive to NACITA in Egypt.'],
  '/shop/contact/': [`Contact us · ${BRAND}`, 'Call 19725, message us on WhatsApp or send a note. We reply as soon as we can.'],
  '/shop/blog/': [`Journal: tips and news · ${BRAND}`, 'Car care tips, Sailun news and updates from NACITA AutoCare.'],
  '/shop/news/': [`Sailun news · ${BRAND}`, 'The latest news about Sailun tires in Egypt.'],
  '/shop/post/': [`Article · ${BRAND}`, 'Car care tips and news from NACITA AutoCare.'],
};
const seo = () => ({
  name: 'nacita-seo',
  transformIndexHtml: (html: string, ctx: { path?: string }) => {
    const path = (ctx.path || '/').replace(/index\.html$/, '');
    const m = pages[path]; if (!m) return html;
    const [title, desc] = m; const url = SITE + path; const img = SITE + '/og.jpg'; const e = (x: string) => x.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
    const tags = [
      `<link rel="canonical" href="${url}">`,
      `<link rel="icon" type="image/svg+xml" href="/logos/emblem.svg">`, `<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">`, `<link rel="shortcut icon" href="/favicon.ico">`,
      `<link rel="apple-touch-icon" href="/apple-touch-icon.png">`, `<link rel="manifest" href="/manifest.webmanifest">`, `<meta name="theme-color" content="#133829">`,
      `<meta property="og:type" content="website">`, `<meta property="og:site_name" content="${BRAND}">`, `<meta property="og:title" content="${e(title)}">`, `<meta property="og:description" content="${e(desc)}">`,
      `<meta property="og:url" content="${url}">`, `<meta property="og:image" content="${img}">`, `<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`,
      `<meta property="og:locale" content="en_US">`, `<meta property="og:locale:alternate" content="ar_EG">`,
      `<meta name="twitter:card" content="summary_large_image">`, `<meta name="twitter:title" content="${e(title)}">`, `<meta name="twitter:description" content="${e(desc)}">`, `<meta name="twitter:image" content="${img}">`,
    ];
    if (path === '/') tags.push(`<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [{ '@type': 'Organization', name: 'NACITA', url: SITE + '/', logo: SITE + '/apple-touch-icon.png', telephone: '19725' }, { '@type': 'WebSite', name: BRAND, url: SITE + '/' }] })}</script>`);
    let out = html.replace(/<title>[^<]*<\/title>/, `<title>${e(title)}</title>`).replace(/<link[^>]*rel="icon"[^>]*>\s*/g, '');
    out = /<meta[^>]*name="description"/.test(out) ? out.replace(/<meta[^>]*name="description"[^>]*>|<meta[^>]*content="[^"]*"[^>]*name="description"[^>]*>/, `<meta name="description" content="${e(desc)}">`) : out.replace('</head>', `<meta name="description" content="${e(desc)}"></head>`);
    return out.replace('</head>', tags.join('\n') + '\n</head>');
  },
});

export default defineConfig({
  base: './',
  plugins: [partials(), seo()],
  build: {
    target: 'es2020',
    rollupOptions: { input: Object.fromEntries([['main', 'index.html'], ...['', 'products', 'product', 'cart', 'book', 'compare', 'wishlist', 'account', 'signin', 'help', 'branches', 'services', 'service', 'inspection', 'mobile-workshop', 'contact', 'blog', 'news', 'post', 'brands'].map((d) => [d || 'shop', `shop/${d ? d + '/' : ''}index.html`])].map(([k, v]) => [k, resolve(__dirname, v)])) },
  },
});
