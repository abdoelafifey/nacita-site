// Shared building blocks for the info pages (services, branches, blog…) in the NACITA group style.
import './cart.css';
import './pdp.css';
import './xpage.css';
import { $, $$, tr, esc, reg, countTo, reveal, gsap, onLang, boot } from './shell';
import { reduce } from './motion';
import { ScrollTrigger } from './motion';

export { $, $$, tr, esc, reg, onLang, boot, gsap };
export const ic = (n: string, cls = '') => `<svg class="ic${cls ? ' ' + cls : ''}"><use href="#i-${n}"></use></svg>`;

export const crumb = (items: [string, string?][]) =>
  `<nav class="crumb" aria-label="Breadcrumb">${items
    .map(([t, h], i) => (i === items.length - 1 ? `<span aria-current="page">${t}</span>` : `<a href="${h}">${t}</a>${ic('chevr', 'flip')}`))
    .join('')}</nav>`;

type HeroOpts = { img?: string; pos?: string; crumbs: [string, string?][]; title: string; lead: string; ctas?: string; stats?: [number, string, string?][]; v?: 'full' | 'split' | 'ink' | 'light'; aside?: string; below?: string };
export function hero(o: HeroOpts) {
  const stats = o.stats?.length
    ? `<div class="xh-stat">${o.stats.map(([n, l, sfx]) => `<div><b data-count="${n}" data-sfx="${sfx ?? ''}">${n}${sfx ?? ''}</b><span>${l}</span></div>`).join('')}</div>`
    : '';
  const v = o.v ?? 'full';
  if (v !== 'full')
    return `<header class="xh xh--${v}"><div class="xh-top wrap">${crumb(o.crumbs)}</div>
<div class="xh-grid wrap"><div class="xh-l rv"><h1 class="xh-h">${o.title}</h1><p class="xh-p">${o.lead}</p>${o.ctas ? `<div class="xh-cta">${o.ctas}</div>` : ''}${stats}</div>${o.aside ? `<div class="xh-r rv">${o.aside}</div>` : ''}</div>${o.below ?? ''}</header>`;
  return `<header class="xh"><div class="xh-bg"><img src="${o.img}" alt="" style="object-position:${o.pos ?? '50% 50%'}" fetchpriority="high"/></div>
<div class="xh-top wrap">${crumb(o.crumbs)}</div>
<div class="xh-in wrap"><h1 class="xh-h">${o.title}</h1><div class="xh-row"><p class="xh-p">${o.lead}</p>${stats}${o.ctas ? `<div class="xh-cta">${o.ctas}</div>` : ''}</div>${o.aside ?? ''}</div></header>`;
}

export function ctaBand(o: { img: string; pos?: string; title: string; lead: string; ctas: string }) {
  return `<section class="xcta"><div class="wrap"><div class="xcta-c rv"><img src="${o.img}" alt="" loading="lazy" style="object-position:${o.pos ?? '50% 50%'}"/><div class="xcta-in"><h2>${o.title}</h2><p>${o.lead}</p><div class="xh-cta">${o.ctas}</div></div></div></div></section>`;
}

export function faq(title: string, lead: string, items: [string, string][]) {
  return `<section class="xs"><div class="wrap xfq"><div class="rv"><h2 class="h3">${title}</h2><p>${lead}</p></div><div class="rv">${items
    .map(([q, a], i) => `<details class="acc"${i === 0 ? ' open' : ''}><summary>${q}${ic('chev')}</summary><div class="accb">${a}</div></details>`)
    .join('')}</div></div></section>`;
}

export const sectionHead = (t: string, p = '', extra = '') => `<div class="xs-h rv"><h2>${t}</h2>${p ? `<p>${p}</p>` : ''}${extra}</div>`;

export const waLink = '#';
export const hotline = `<a class="btn btn-out" href="tel:19725">${ic('phone')}<span>${tr('x.call', 'Call 19725')}</span></a>`;

/** Parallax, counters, reveals. Call after every render. */
let triggers: ScrollTrigger[] = [];
export function motion(root: ParentNode = document) {
  triggers.forEach((t) => t.kill()); triggers = [];
  reveal('.rv', root);
  $$('[data-count]', root as HTMLElement).forEach((el) => {
    const to = Number(el.dataset.count), sfx = el.dataset.sfx ?? '';
    if (reduce) { el.textContent = to.toLocaleString('en-US') + sfx; return; }
    el.textContent = '0' + sfx;
    triggers.push(ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => countTo(el, to, (n) => Math.round(n).toLocaleString('en-US') + sfx) }));
  });
  if (reduce) return;
  $$('.xh-bg', root as HTMLElement).forEach((b) => {
    const t = gsap.fromTo(b, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: b.closest('.xh'), start: 'top top', end: 'bottom top', scrub: true } });
    if (t.scrollTrigger) triggers.push(t.scrollTrigger);
  });
  $$('[data-par]', root as HTMLElement).forEach((el) => {
    const k = Number(el.dataset.par);
    const t = gsap.fromTo(el, { y: -k }, { y: k, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    if (t.scrollTrigger) triggers.push(t.scrollTrigger);
  });
  $$('.xsp-m img', root as HTMLElement).forEach((im) => {
    const t = gsap.fromTo(im, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    if (t.scrollTrigger) triggers.push(t.scrollTrigger);
  });
}

/** Standard page lifecycle: render now and on every language change. */
export function page(render: () => string, after?: () => void) {
  const mount = $('#xp')!;
  const paint = () => { mount.innerHTML = render(); after?.(); motion(mount); };
  boot();
  onLang(paint);
  paint();
  ScrollTrigger.refresh();
}
