// Shared motion layer: same feel as the Group page (Lenis + GSAP, expo-out reveals, parallax).
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export let lenis: Lenis | null = null;

let locks = 0;
export function lockScroll(on: boolean) {
  locks = Math.max(0, locks + (on ? 1 : -1));
  document.body.style.overflow = locks ? 'hidden' : '';
  if (lenis) (locks ? lenis.stop() : lenis.start());
}

export function scrollToEl(el: Element | string | number, offset = -140) {
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset, duration: 1.2 });
  else if (typeof el === 'number') scrollTo({ top: el, behavior: 'smooth' });
  else (typeof el === 'string' ? document.querySelector(el) : el)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const seen = new WeakSet<Element>();
/** Fade/slide elements in as they enter the viewport (Group-page easing). Safe to call again after rendering new nodes. */
export function reveal(sel: string | Element[] = '.rv', root: ParentNode = document) {
  const els = (typeof sel === 'string' ? Array.from(root.querySelectorAll(sel)) : sel).filter((e) => !seen.has(e));
  els.forEach((e) => seen.add(e));
  if (!els.length) return;
  if (reduce) { els.forEach((e) => e.classList.add('in')); return; }
  ScrollTrigger.batch(els, {
    start: 'top 94%', once: true,
    onEnter: (b) => gsap.fromTo(b, { y: 40, opacity: 0 }, {
      y: 0, opacity: 1, duration: 1.05, ease: 'expo.out', stagger: 0.07, overwrite: true,
      onComplete: () => b.forEach((e) => { e.classList.add('in'); gsap.set(e, { clearProps: 'transform,opacity' }); }),
    }),
  });
}

/** Tween a number and write it into an element. */
export function countTo(el: HTMLElement, to: number, fmt: (n: number) => string, from?: number) {
  const prev = from ?? Number(el.dataset.v ?? to);
  el.dataset.v = String(to);
  if (reduce || prev === to) { el.innerHTML = fmt(to); return; }
  const o = { v: prev };
  gsap.to(o, { v: to, duration: 0.7, ease: 'power3.out', onUpdate: () => (el.innerHTML = fmt(o.v)), onComplete: () => (el.innerHTML = fmt(to)) });
}

/** Clone an image and fly it to the cart button. */
export function fly(from: Element | null, to: Element | null) {
  if (!from || !to || reduce) return;
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const g = document.createElement('div');
  g.className = 'fly';
  const im = from instanceof HTMLImageElement ? from : from.querySelector('img');
  if (im) g.style.backgroundImage = `url("${im.currentSrc || im.src}")`;
  g.style.cssText += `;left:${a.left + a.width / 2 - 36}px;top:${a.top + a.height / 2 - 36}px`;
  document.body.appendChild(g);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  gsap.timeline({ onComplete: () => g.remove() })
    .fromTo(g, { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.18, ease: 'power2.out' })
    .to(g, { x: dx, duration: 0.7, ease: 'power2.inOut' }, 0.1)
    .to(g, { y: dy, duration: 0.7, ease: 'back.in(1.1)' }, 0.1)
    .to(g, { scale: 0.18, opacity: 0.2, duration: 0.7, ease: 'power2.in' }, 0.1);
  gsap.fromTo(to, { scale: 1 }, { scale: 1.18, duration: 0.18, yoyo: true, repeat: 1, delay: 0.75, ease: 'power2.out' });
}

function magnetic() {
  if (reduce || !matchMedia('(hover:hover)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-mag]').forEach((el) => {
    const mx = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' }), my = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
    el.addEventListener('mousemove', (e) => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.22); my((e.clientY - r.top - r.height / 2) * 0.3); });
    el.addEventListener('mouseleave', () => { mx(0); my(0); });
  });
}

function headerBehaviour() {
  const hd = document.getElementById('hd'); if (!hd) return;
  const root = document.documentElement;
  let last = scrollY, hidden = false;
  const set = () => { root.style.setProperty('--stick', hidden ? '16px' : `${hd.offsetHeight + 16}px`); root.style.setProperty('--stick0', hidden ? '0px' : `${hd.offsetHeight - 1}px`); };
  /* bottom dock: tab bar + sticky buy bar + compare tray, measured so nothing floats with a gap */
  const vis = (e: Element | null) => (e && getComputedStyle(e).display !== 'none' && !(e as HTMLElement).hidden ? (e as HTMLElement).offsetHeight : 0);
  const dock = () => {
    const tb = vis(document.querySelector('.tabbar')), sb = vis(document.getElementById('sbuy')), tr = vis(document.getElementById('tray'));
    root.style.setProperty('--tbh', `${tb}px`); root.style.setProperty('--sbh', `${sb}px`);
    root.style.setProperty('--dock', `${tb + sb}px`); root.style.setProperty('--dockt', `${tb + sb + (tr ? tr + 10 : 0)}px`);
  };
  let dq = 0; const qd = () => { cancelAnimationFrame(dq); dq = requestAnimationFrame(dock); };
  new MutationObserver(qd).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  addEventListener('resize', qd); addEventListener('load', qd); qd();
  const tick = () => {
    const y = scrollY, dy = y - last;
    const busy = hd.querySelector('.nav > li.open') || document.getElementById('drawer')?.classList.contains('open') || hd.contains(document.activeElement) && document.activeElement instanceof HTMLInputElement;
    if (!busy && Math.abs(dy) > 6) {
      const hide = dy > 0 && y > 220;
      if (hide !== hidden) { hidden = hide; hd.classList.toggle('hide', hide); set(); }
      last = y;
    } else if (y < 80 && hidden) { hidden = false; hd.classList.remove('hide'); set(); }
    if (Math.abs(dy) > 6) last = y;
  };
  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', set); set();
}

export function initMotion() {
  if (!reduce) {
    lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis!.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  // in-page anchors glide (Lenis disables native smooth scroll)
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="#"]'); if (!a) return;
    const u = new URL(a.href, location.href);
    if (u.pathname !== location.pathname || !u.hash || u.hash === '#') return;
    const t = document.querySelector(u.hash); if (!t) return;
    e.preventDefault(); history.replaceState(null, '', u.hash); scrollToEl(t);
  });
  headerBehaviour();
  magnetic();
  if (location.hash) setTimeout(() => { const t = document.querySelector(location.hash); if (t) scrollToEl(t); }, 350);
}
