import './style.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { ar, branches } from './i18n';
import egypt from './egypt.json';

gsap.registerPlugin(ScrollTrigger);

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector(s) as T;
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll(s)) as T[];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- i18n ---------- */
type Lang = 'en' | 'ar';
const en: Record<string, string> = {};
$$('[data-i18n]').forEach((el) => { const k = el.dataset.i18n!; if (!(k in en)) en[k] = el.textContent!.trim(); });
const enPh: Record<string, string> = {};
$$('[data-i18n-ph]').forEach((el) => { enPh[el.dataset.i18nPh!] = (el as HTMLInputElement).placeholder; });
Object.assign(en, { 'ct.cairo': 'Cairo', 'ct.alex': 'Alexandria', 'ct.assiut': 'Assiut', 'ct.mansoura': 'Mansoura', 'ct.hurghada': 'Hurghada', 'ct.luxor': 'Luxor', 'ct.aswan': 'Aswan' });
const dict = { en, ar };
let lang: Lang = 'en';
let selected: number | null = null; // index in flat branch list
try { const v = localStorage.getItem('nacita-branch'); if (v !== null && +v >= 0 && +v < 16) selected = +v; } catch { /* ignore */ }

function splitWords(el: HTMLElement) {
  const words = el.textContent!.trim().split(/\s+/);
  el.setAttribute('aria-label', words.join(' '));
  el.innerHTML = words.map((w) => `<span class="w" aria-hidden="true"><span class="wi">${w}</span></span>`).join(' ');
}

const flat = [
  ...branches.cairo.map(([e, a]) => ({ e, a, g: 1 })),
  ...branches.alex.map(([e, a]) => ({ e, a, g: 2 }))
];

function buildBranches() {
  ['#bc1', '#bc2'].forEach((sel, gi) => {
    const box = $(sel);
    box.innerHTML = '';
    flat.forEach((b, i) => {
      if (b.g !== gi + 1) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bc' + (selected === i ? ' on' : '');
      btn.textContent = lang === 'ar' ? b.a : b.e;
      btn.setAttribute('aria-pressed', String(selected === i));
      btn.addEventListener('click', () => { selected = i; try { localStorage.setItem('nacita-branch', String(i)); } catch { /* ignore */ } buildBranches(); renderPick(); });
      box.appendChild(btn);
    });
  });
}

function renderPick() {
  const t = $('#pickT'), b = $('#pickB');
  if (selected === null) return;
  const name = lang === 'ar' ? flat[selected].a : flat[selected].e;
  t.removeAttribute('data-i18n'); b.removeAttribute('data-i18n');
  t.textContent = lang === 'ar' ? `الفرع المختار: ${name}` : `Selected branch: ${name}`;
  b.textContent = lang === 'ar' ? `تسوّق من ${name}` : `Shop at ${name}`;
}

function applyLang(next: Lang, animate = true) {
  const run = () => {
    lang = next;
    const d = dict[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $$('[data-i18n]').forEach((el) => { const k = el.dataset.i18n!; const v = d[k] ?? en[k]; if (v != null) el.textContent = v; });
    $$<HTMLInputElement>('[data-i18n-ph]').forEach((el) => { const k = el.dataset.i18nPh!; el.placeholder = lang === 'ar' ? (ar[k] ?? enPh[k]) : enPh[k]; });
    document.title = lang === 'ar' ? 'مجموعة ناسيتا · المجموعة وراء سيارات مصر' : "NACITA Group · The group behind Egypt's cars";
    $$('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
    const h = $('#heroH'); splitWords(h);
    buildBranches(); renderPick();
    try { localStorage.setItem('nacita-lang', lang); } catch (e) { /* ignore */ }
    requestAnimationFrame(() => { setupTimeline(); ScrollTrigger.refresh(); document.body.classList.remove('swap'); });
  };
  if (!animate || reduce) { run(); return; }
  document.body.classList.add('swap');
  setTimeout(run, 230);
}

/* ---------- smooth scroll ---------- */
let lenis: Lenis | null = null;
if (!reduce) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis!.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollToTarget = (id: string) => {
  const el = $(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { duration: 1.4, easing: (t: number) => 1 - Math.pow(1 - t, 4) });
  else el.scrollIntoView({ behavior: 'auto' });
};
$$<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  const h = a.getAttribute('href')!;
  if (h.length < 2) { a.addEventListener('click', (e) => e.preventDefault()); return; }
  a.addEventListener('click', (e) => {
    e.preventDefault();
    closeSheet();
    scrollToTarget(h);
  });
});

/* ---------- header + menu ---------- */
const hdr = $('#hdr');
const onScroll = () => hdr.classList.toggle('solid', window.scrollY > 60);
window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), sheet = $('#sheet');
function closeSheet() {
  burger.setAttribute('aria-expanded', 'false'); sheet.classList.remove('open'); sheet.setAttribute('aria-hidden', 'true'); lenis?.start();
  hdr.style.color = ''; hdr.classList.remove('menu-open');
}
burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', String(open));
  sheet.classList.toggle('open', open); sheet.setAttribute('aria-hidden', String(!open));
  open ? lenis?.stop() : lenis?.start();
  hdr.style.color = open ? '#fff' : ''; hdr.classList.toggle('menu-open', open);
});
$$('.lang button').forEach((b) => b.addEventListener('click', () => { const l = b.dataset.lang as Lang; if (l !== lang) applyLang(l); }));

/* ---------- hero ---------- */
function intro() {
  if (reduce) return;
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.hero-bg img', { scale: 1.3, duration: 2.4 }, 0)
    .from('.hdr-in > *', { y: -24, opacity: 0, stagger: 0.08, duration: 1 }, 0.2)
    .from('#heroH .wi', { yPercent: 115, stagger: 0.07, duration: 1.2 }, 0.25)
    .from('.hero-row', { y: 36, opacity: 0, duration: 1.1 }, 0.8)
    ;
  gsap.to('.hero-bg', { yPercent: 5, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-in', { yPercent: -8, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: '55% top', end: 'bottom top', scrub: true } });
}

/* ---------- reveals, counters, parallax ---------- */
function scrollFx() {
  if (reduce) return;
  $$('.reveal').forEach((el) => {
    gsap.fromTo(el, { y: 48, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  gsap.from('.marq', { opacity: 0, duration: 1.2, scrollTrigger: { trigger: '.brands', start: 'top 85%', once: true } });
  gsap.fromTo('.brands-bg img', { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.brands', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.fromTo('.buy-bg img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.buy', start: 'top bottom', end: 'center center', scrub: true } });
}
function counters() {
  $$('[data-count]').forEach((el) => {
    const target = Number(el.dataset.count); const plain = !!el.dataset.plain;
    const dec = Number(el.dataset.dec || 0);
    const fmt = (v: number) => (dec ? v.toFixed(dec) : plain ? String(Math.round(v)) : Math.round(v).toLocaleString('en-US'));
    if (reduce) { el.textContent = fmt(target); return; }
    const o = { v: plain ? target * 0.96 : 0 };
    ScrollTrigger.create({
      trigger: el, start: 'top 88%', once: true,
      onEnter: () => gsap.to(o, { v: target, duration: 2.2, ease: 'power3.out', onUpdate: () => (el.textContent = fmt(o.v)) })
    });
  });
}

/* ---------- accordion ---------- */
function accordion() {
  const panels = $$('.panel');
  const activate = (p: HTMLElement) => { if (p.classList.contains('on')) return; panels.forEach((x) => x.classList.toggle('on', x === p)); };
  panels.forEach((p) => {
    p.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover) and (min-width:821px)').matches) activate(p); });
    p.addEventListener('focusin', () => activate(p));
    p.addEventListener('click', () => activate(p));
  });
}

/* ---------- pinned horizontal timeline ---------- */
let tlCtx: gsap.Context | null = null;
function setupTimeline() {
  tlCtx?.revert();
  const track = $('#tlTrack'), now = $('#tlNow'), fill = $('#tlFill'), pin = $('#tlPin');
  gsap.set(track, { clearProps: 'transform' });
  fill.style.transform = 'scaleX(0)'; now.textContent = '01';
  if (reduce) return;
  tlCtx = gsap.context(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 821px)', () => {
      const rtl = document.documentElement.dir === 'rtl';
      const view = track.parentElement as HTMLElement;
      const cards = $$('.ev', track);
      const total = cards.length;
      // clientWidth leaves out the scrollbar, so the last card ends exactly on the right margin
      const dist = () => Math.max(0, track.scrollWidth - view.clientWidth);
      const step = () => (cards.length > 1 ? Math.abs(cards[1].offsetLeft - cards[0].offsetLeft) : 1);
      // resting points: each card start on the left margin, and the end where the last card sits on the right margin
      const stops = () => {
        const d = dist();
        if (!d) return [0];
        const out: number[] = [];
        cards.forEach((c) => {
          const p = Math.min(1, Math.abs(c.offsetLeft - cards[0].offsetLeft) / d);
          if (!out.some((q) => Math.abs(q - p) < 0.02)) out.push(p);
        });
        return out.sort((a, b) => a - b);
      };
      gsap.to(track, {
        x: () => (rtl ? dist() : -dist()), ease: 'none',
        scrollTrigger: {
          trigger: pin, start: 'top top', end: () => '+=' + dist(), scrub: 0.6, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
          snap: {
            snapTo: (v: number) => stops().reduce((a, b) => (Math.abs(b - v) < Math.abs(a - v) ? b : a)),
            duration: { min: 0.25, max: 0.6 }, delay: 0.08, ease: 'power2.inOut', inertia: false
          },
          onUpdate: (self) => {
            fill.style.transform = `scaleX(${self.progress})`;
            const i = self.progress > 0.995 ? total : Math.min(total, Math.round((self.progress * dist()) / step()) + 1);
            now.textContent = String(i).padStart(2, '0');
          }
        }
      });
    });
  });
}

/* ---------- callback form ---------- */
function form() {
  const f = $<HTMLFormElement>('#cb'), done = $('#done');
  // each tab shows its own fields: Workshop and Merchant share the wholesale form, Fleet gets the fleet quote form
  const showSeg = (seg: string) => {
    $$<HTMLElement>('[data-for]', f).forEach((el) => {
      const on = el.dataset.for!.split(' ').includes(seg);
      el.hidden = !on;
      $$<HTMLInputElement | HTMLSelectElement>('input,select', el).forEach((c) => { c.disabled = !on; });
    });
  };
  $$('.seg button').forEach((b) => b.addEventListener('click', () => {
    $$('.seg button').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', String(x === b)); });
    showSeg(b.dataset.seg!);
  }));
  const phone = f.elements.namedItem('ph') as HTMLInputElement;
  const valid = (v: string) => /^(\+?20|0)?1[0125]\d{8}$/.test(v.replace(/[\s-]/g, ''));
  phone.addEventListener('input', () => phone.closest('.fld')!.classList.remove('bad'));
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!valid(phone.value)) { phone.closest('.fld')!.classList.add('bad'); phone.focus(); return; }
    f.hidden = true; done.hidden = false;
    if (!reduce) gsap.from('#done > *', { y: 24, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'expo.out' });
  });
  $('#again').addEventListener('click', () => { f.reset(); showSeg($('.seg button.on').dataset.seg!); done.hidden = true; f.hidden = false; });
}


/* ---------- distribution map ---------- */
const LON0 = 24.5, LAT0 = 31.85, KX = 80, KY = 90;
const proj = (lon: number, lat: number): [number, number] => [(lon - LON0) * KX, (LAT0 - lat) * KY];
const EGP: [number, number][][] = (egypt as number[][][]).map((poly) => poly.map(([lo, la]) => proj(lo, la) as [number, number]));
const inEG = (x: number, y: number) => {
  for (const ring of EGP) {
    let c = false;
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    if (c) return true;
  }
  return false;
};
type City = { k: string; lon: number; lat: number; hub?: number; side?: 'l' | 'b' };
// hub index: 0 Cairo, 1 Alexandria, 2 Assiut; each city is served by hub `h`
const HUBS: City[] = [
  { k: 'ct.cairo', lon: 31.24, lat: 30.04, hub: 0, side: 'b' },
  { k: 'ct.alex', lon: 29.92, lat: 31.2, hub: 1, side: 'l' },
  { k: 'ct.assiut', lon: 31.18, lat: 27.18, hub: 2, side: 'l' }
];
const CITIES: (City & { h: number })[] = [
  { k: 'ct.ismailia', lon: 32.27, lat: 30.6, h: 0 }, { k: 'ct.portsaid', lon: 32.3, lat: 31.26, h: 0 }, { k: 'ct.suez', lon: 32.55, lat: 29.97, h: 0 },
  { k: 'ct.fayoum', lon: 30.84, lat: 29.31, h: 0, side: 'l' }, { k: 'ct.hurghada', lon: 33.8, lat: 27.26, h: 0 }, { k: 'ct.sharm', lon: 34.3, lat: 27.9, h: 0, side: 'l' },
  { k: 'ct.tanta', lon: 31.0, lat: 30.79, h: 1, side: 'l' }, { k: 'ct.mansoura', lon: 31.38, lat: 31.04, h: 1 },
  { k: 'ct.minya', lon: 30.75, lat: 28.1, h: 2, side: 'l' }, { k: 'ct.sohag', lon: 31.7, lat: 26.56, h: 2 }, { k: 'ct.luxor', lon: 32.65, lat: 25.7, h: 2 }, { k: 'ct.aswan', lon: 32.9, lat: 24.09, h: 2 }
];
Object.assign(en, {
  'ct.ismailia': 'Ismailia', 'ct.portsaid': 'Port Said', 'ct.suez': 'Suez', 'ct.fayoum': 'Fayoum', 'ct.sharm': 'Sharm El Sheikh', 'ct.tanta': 'Tanta', 'ct.minya': 'Minya', 'ct.sohag': 'Sohag'
});
let setHub: (i: number, user?: boolean) => void = () => {};
function buildMap() {
  const box = $('#map'), cv = $<HTMLCanvasElement>('#mapCv'), routes = document.getElementById('routes')!, pins = $('#pins');
  if (!box) return;
  const NILE = [[32.9,24.09],[32.65,25.7],[32.4,26.2],[31.7,26.56],[31.18,27.18],[30.75,28.1],[31.1,29.1],[31.24,30.04],[31.2,30.3],[30.6,31.0],[30.4,31.45]].map(([a, b]) => proj(a, b));
  const NILE2 = [[31.2,30.3],[31.6,30.9],[31.8,31.4]].map(([a, b]) => proj(a, b));
  const segD = (px: number, py: number, line: number[][]) => { let best = 1e9; for (let i = 0; i < line.length - 1; i++) { const [ax, ay] = line[i], [bx, by] = line[i + 1]; const dx = bx - ax, dy = by - ay; const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy))); best = Math.min(best, Math.hypot(px - ax - t * dx, py - ay - t * dy)); } return best; };
  const hubXY = HUBS.map((c) => proj(c.lon, c.lat));
  const cairo = hubXY[0];
  const dots: { x: number; y: number; d: number; n: boolean; h: number }[] = [];
  const step = 0.11;
  for (let lat = 21.95; lat <= 31.7; lat += step) for (let lon = 24.7; lon <= 36.9; lon += step) {
    const [x, y] = proj(lon, lat);
    if (!inEG(x, y)) continue;
    dots.push({ x, y, d: Math.hypot(x - cairo[0], y - cairo[1]), n: Math.min(segD(x, y, NILE), segD(x, y, NILE2)) < 9, h: [0, 1, 2].reduce((b, k) => (Math.hypot(x - hubXY[k][0], y - hubXY[k][1]) * (k === 1 ? 1.15 : 1) < Math.hypot(x - hubXY[b][0], y - hubXY[b][1]) * (b === 1 ? 1.15 : 1) ? k : b), 0) });
  }
  const maxD = Math.max(...dots.map((d) => d.d));
  const st = { p: reduce ? 1 : 0, gx: hubXY[0][0], gy: hubXY[0][1], ga: reduce ? 1 : 0, cur: 0, prev: 0, t: 1 };
  const mouse = { x: -999, y: -999, on: false };
  const ctx = cv.getContext('2d')!;
  let raf = 0;
  const draw = () => {
    raf = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = box.clientWidth, h = box.clientHeight;
    if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
    ctx.setTransform(cv.width / 1000, 0, 0, cv.height / 900, 0, 0);
    ctx.clearRect(0, 0, 1000, 900);
    const front = st.p * (maxD + 90);
    const R = 330;
    const path = new Path2D();
    for (const poly of EGP) { poly.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y))); path.closePath(); }
    // land fill + coverage glow, clipped to the country shape
    ctx.save(); ctx.clip(path);
    const lf = ctx.createLinearGradient(0, 0, 0, 900); lf.addColorStop(0, 'rgba(255,255,255,0.07)'); lf.addColorStop(1, 'rgba(255,255,255,0.02)');
    ctx.fillStyle = lf; ctx.fillRect(0, 0, 1000, 900);
    if (st.ga > 0) {
      const g = ctx.createRadialGradient(st.gx, st.gy, 0, st.gx, st.gy, R);
      g.addColorStop(0, `rgba(0,190,90,${0.5 * st.ga})`); g.addColorStop(0.5, `rgba(24,174,80,${0.16 * st.ga})`); g.addColorStop(1, 'rgba(24,174,80,0)');
      ctx.fillStyle = g; ctx.fillRect(0, 0, 1000, 900);
    }
    ctx.restore();
    // outline
    ctx.save(); ctx.globalAlpha = Math.min(1, st.p * 2);
    ctx.shadowColor = 'rgba(0,200,100,.55)'; ctx.shadowBlur = 14; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.4; ctx.lineJoin = 'round'; ctx.stroke(path);
    ctx.restore();
    // coverage ring
    if (st.ga > 0) {
      ctx.save(); ctx.clip(path); ctx.strokeStyle = `rgba(255,255,255,${0.28 * st.ga})`; ctx.lineWidth = 1.2; ctx.setLineDash([2, 8]);
      ctx.beginPath(); ctx.arc(st.gx, st.gy, R * 0.62, 0, 6.283); ctx.stroke(); ctx.restore();
    }
    for (const d of dots) {
      if (d.d > front) continue;
      const near = Math.max(0, 1 - Math.abs(d.d - front) / 70);
      const k = Math.max(0, 1 - Math.hypot(d.x - st.gx, d.y - st.gy) / R), a1 = k * k * (3 - 2 * k);
      let r = 1.05 + a1 * 0.8, col = `rgba(255,255,255,${0.07 + a1 * 0.5 + (d.n ? 0.18 : 0)})`;
      if (near > 0.05 && st.p < 1) { r += near * 1.6; col = `rgba(0,220,105,${0.4 + near * 0.6})`; }
      if (mouse.on) {
        const md = Math.hypot(d.x - mouse.x, d.y - mouse.y);
        if (md < 60) { const kk = 1 - md / 60; r += kk * 2; col = `rgba(255,255,255,${0.35 + kk * 0.6})`; }
      }
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(d.x, d.y, r, 0, 6.283); ctx.fill();
    }
  };
  const req = () => { if (!raf) raf = requestAnimationFrame(draw); };
  draw();
  new ResizeObserver(req).observe(box);
  box.addEventListener('pointermove', (e) => {
    const r = box.getBoundingClientRect();
    mouse.x = ((e.clientX - r.left) / r.width) * 1000; mouse.y = ((e.clientY - r.top) / r.height) * 900; mouse.on = true; req();
  });
  box.addEventListener('pointerleave', () => { mouse.on = false; req(); });

  // pins + routes
  const ns = 'http://www.w3.org/2000/svg';
  const pinEls: HTMLElement[] = [];
  const mkPin = (c: City, hubIdx: number | null, cls: string) => {
    const [x, y] = proj(c.lon, c.lat);
    const pin = document.createElement('div');
    pin.className = 'pin ' + cls + (c.side === 'l' ? ' l' : '') + (c.side === 'b' ? ' b' : '');
    pin.style.left = (x / 10) + '%'; pin.style.top = (y / 9) + '%';
    pin.innerHTML = `<i></i><em data-i18n="${c.k}">${en[c.k]}</em>`;
    pins.appendChild(pin); pinEls.push(pin);
    return pin;
  };
  const curve = (a: number[], b: number[], bend: number) => {
    const mx = (a[0] + b[0]) / 2 + (b[1] - a[1]) * bend, my = (a[1] + b[1]) / 2 - (b[0] - a[0]) * bend;
    return `M${a[0]},${a[1]} Q${mx},${my} ${b[0]},${b[1]}`;
  };
  const hubPins = HUBS.map((c, i) => mkPin(c, i, 'hp'));
  const cityPins = CITIES.map((c) => mkPin(c, null, ''));
  // hub panel city chips
  $$('.hub-c').forEach((box2) => {
    const h = Number(box2.dataset.c);
    box2.innerHTML = CITIES.filter((c) => c.h === h).map((c) => `<span data-i18n="${c.k}">${en[c.k]}</span>`).join('');
  });
  const hubBtns = $$('.hub');
  let cur = -1, timer = 0;
  setHub = (i: number, user = false) => {
    if (user) { clearInterval(timer); timer = 0; }
    if (i === cur) return; cur = i;
    hubBtns.forEach((b, k) => b.classList.toggle('on', k === i));
    hubPins.forEach((p, k) => p.classList.toggle('hot', k === i));
    cityPins.forEach((p, k) => p.classList.toggle('hot', CITIES[k].h === i));
    st.prev = st.cur; st.cur = i; st.t = 0;
    if (reduce) { st.gx = hubXY[i][0]; st.gy = hubXY[i][1]; req(); } else gsap.to(st, { gx: hubXY[i][0], gy: hubXY[i][1], duration: 1.1, ease: 'power3.inOut', onUpdate: req });
  };
  hubBtns.forEach((b, i) => { b.addEventListener('click', () => setHub(i, true)); b.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) setHub(i, true); }); });
  hubPins.forEach((p, i) => p.addEventListener('click', () => setHub(i, true)));
  setHub(0);
  const cycle = () => { timer = window.setInterval(() => setHub((cur + 1) % 3), 5200); };
  if (reduce) return;
  // reveal
  gsap.set(pinEls, { opacity: 0, scale: 0 });
  const tl = gsap.timeline({ paused: true, onComplete: cycle });
  tl.to(st, { p: 1, ga: 1, duration: 3.4, ease: 'power2.inOut', onUpdate: req }, 0)
    .to(hubPins, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(2)', stagger: 0.18 }, 0.3)
    .to(cityPins, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', stagger: 0.07 }, 1.1)
    ;
  ScrollTrigger.create({ trigger: box, start: 'top 70%', once: true, onEnter: () => tl.play() });
}

/* ---------- intent: image stage ---------- */
function intent() {
  const rows = $$('.int'), imgs = $$('.int-stage img'), now = $('#intNow');
  const on = (i: number) => {
    rows.forEach((r, k) => r.classList.toggle('on', k === i));
    imgs.forEach((im, k) => im.classList.toggle('on', k === i));
    now.textContent = String(i + 1).padStart(2, '0');
  };
  rows.forEach((r, i) => {
    r.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) on(i); });
    r.addEventListener('focus', () => on(i));
    r.addEventListener('click', (e) => { if (matchMedia('(max-width:820px)').matches && !r.classList.contains('on')) { e.preventDefault(); e.stopPropagation(); on(i); } });
  });
}

/* ---------- owned brands spotlight + next panels ---------- */
function extras() {
  $$('.oc').forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', ((e.clientX - r.left) / r.width) * 100 + '%'); c.style.setProperty('--my', ((e.clientY - r.top) / r.height) * 100 + '%');
  }));
  const ps = $$('.nxp');
  const act = (p: HTMLElement) => ps.forEach((x) => x.classList.toggle('on', x === p));
  ps.forEach((p) => { p.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover) and (min-width:821px)').matches) act(p); }); p.addEventListener('click', () => act(p)); });
  if (!reduce) {
    $$('.sc2-img img, .pt-r img').forEach((im) => gsap.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: im.parentElement!, start: 'top bottom', end: 'bottom top', scrub: true } }));
  }
}

/* ---------- reviews slider ---------- */
function reviews() {
  const items = $$('.rvs'), navs = $$('.rvn'), fill = $('#rvFill');
  let cur = 0, tw: gsap.core.Tween | null = null;
  const go = (i: number) => {
    cur = (i + items.length) % items.length;
    items.forEach((x, k) => x.classList.toggle('on', k === cur));
    navs.forEach((x, k) => x.classList.toggle('on', k === cur));
    tw?.kill(); fill.style.transform = 'scaleX(0)';
    if (!reduce) tw = gsap.to(fill, { scaleX: 1, duration: 7, ease: 'none', onComplete: () => go(cur + 1) });
  };
  navs.forEach((n, i) => n.addEventListener('click', () => go(i)));
  $('#rvPrev').addEventListener('click', () => go(cur - 1));
  $('#rvNext').addEventListener('click', () => go(cur + 1));
  const stage = $('#reviews');
  const bars = $('.bars');
  ScrollTrigger.create({ trigger: bars, start: 'top 90%', once: true, onEnter: () => bars.classList.add('in') });
  if (reduce) bars.classList.add('in');
  // rotate on their own while the section is on screen; pause only when it is off screen or the tab is hidden
  let inView = false;
  const sync = () => { if (reduce) return; if (inView && !document.hidden) tw?.resume(); else tw?.pause(); };
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: 0.25 }).observe(stage);
  document.addEventListener('visibilitychange', sync);
  go(0); tw?.pause();
}

function chrome() {
  const prog = $('#prog');
  const upd = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    prog.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener('scroll', upd, { passive: true }); upd();
}
function preloader(done: () => void) {
  const pre = $('#pre'), fill = $('#preFill');
  if (reduce) { pre.remove(); done(); return; }
  lenis?.stop();
  const tl = gsap.timeline({ onComplete: () => { pre.remove(); lenis?.start(); } });
  tl.to(fill, { scaleX: 1, duration: 1.1, ease: 'power2.inOut' })
    .to('.pre img', { opacity: 0, y: -12, duration: 0.4, ease: 'power2.in' }, '+=0.1')
    .to(pre, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '<0.1')
    .add(done, '<0.35');
}

/* ---------- boot ---------- */
let saved: string | null = null;
try { saved = localStorage.getItem('nacita-lang'); } catch (e) { /* ignore */ }
buildMap();
buildBranches(); renderPick();
splitWords($('#heroH'));
if (saved === 'ar') applyLang('ar', false);
accordion(); form(); intent(); extras(); reviews(); chrome(); counters(); scrollFx(); setupTimeline();
preloader(intro);
window.addEventListener('load', () => ScrollTrigger.refresh());
