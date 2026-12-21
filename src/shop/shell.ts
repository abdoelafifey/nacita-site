import './shop.css';
import './shell.css';
import { branches } from '../branches';
import { areas, areaGeo, branchInfo, branchGeo, branchOpen } from './areas';
import { footerAr } from '../footer-ar';
import { makes, years, widths, ratios, rims, findModel, carName, tireOf, fitSizes, modelSizes, type Car } from './cars';
import { byId, sale, products, tradeOff, withOld, type Product } from './catalog';
import { initMotion, lockScroll, reveal, fly, countTo, gsap } from './motion';

export { reveal, countTo, gsap, lockScroll };
export type Lang = 'en' | 'ar';
export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
export const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

/* ---------------- i18n ---------------- */
export const ar: Record<string, string> = {
  'n.acct': 'حسابي', 'pb.tag': 'عرض', 'pb.1': 'اشترِ 3 إطارات وخد الرابع مجانًا', 'pb.1l': 'تسوّق الإطارات', 'pb.2': 'خصم 25% على كل الإطارات، يتطبّق تلقائيًا في السلة', 'pb.2l': 'شاهد الإطارات', 'u.biz': 'للشركات', 'u.track': 'تتبّع طلبك',
  's.ph': 'ابحث بمقاس الإطار أو العربية أو المنتج', 't.mycar': 'سيارتي', 't.mycarv': 'أضف سيارتك',
  'n.grp': 'مجموعة ناسيتا', 'sw.group': 'مجموعة ناسيتا', 'n.shop': 'المتجر', 'n.tires': 'الإطارات', 'n.svc': 'الخدمات', 'n.mw': 'الورشة المتنقلة', 'n.br': 'الفروع', 'n.off': 'العروض', 'n.book': 'احجز خدمة',
  'm.promo': 'عروض الإطارات', 'm.promop': 'خصم 25% على كل الإطارات، يتطبّق تلقائيًا عند الدفع.', 'm.seeoffers': 'شاهد العروض', 'm.brand': 'حسب الماركة', 'm.type': 'حسب النوع',
  'm.t1': 'ملاكي', 'm.t3': 'نقل خفيف', 'm.t6': 'نقل ثقيل (TBR)', 'm.all': 'كل الإطارات', 'm.bycar': 'ابحث بالسيارة', 'm.bysize': 'ابحث بالمقاس', 'm.showfit': 'اعرض المناسب', 'm.showtires': 'اعرض الإطارات', 'm.howsize': 'كيف أقرأ المقاس؟', 'ms.tires': 'الإطارات', 'ms.bat': 'البطاريات', 'ms.oil': 'الزيوت والسوائل', 'ms.care': 'العناية بالعربية', 'ms.acc': 'الإكسسوارات', 'ms.cap': 'حسب السعة', 'ms.grade': 'حسب اللزوجة', 'ms.allbat': 'كل البطاريات', 'ms.alloil': 'كل الزيوت والسوائل', 'ms.allcare': 'كل منتجات العناية', 'ms.allacc': 'كل الإكسسوارات', 'mf.tires': 'دوّر على إطاراتك', 'mf.bat': 'دوّر على بطاريتك', 'mf.carp': 'الماركة والموديل والسنة', 'mf.sizep': 'العرض والنسبة والقطر', 'mf.batp': 'فحص وتركيب، في الفرع أو عندك', 'mf.allbrands': 'كل الماركات', 'sp.mycar': 'إطارات لعربيتك', 'sp.bycar': 'إطارات حسب العربية', 'sp.bysize': 'إطارات حسب المقاس', 'sp.batcar': 'بطارية حسب العربية', 'sp.fit': 'لاقي المناسب لعربيتك', 'sp.recent': 'آخر بحث', 'sp.clear': 'امسح', 'sp.sizes': 'مقاسات إطارات مطلوبة', 'sp.pop': 'الأكثر بحثًا', 'sp.insize': 'إطارات مقاس', 'sp.prods': 'منتج', 'sp.prodh': 'منتجات', 'sp.none': 'مالقيناش منتجات لـ', 'sp.tryhint': 'جرّب مقاس إطار زي 205/55 R16، أو اسم ماركة، أو دوّر على المناسب لعربيتك.', 'sp.all': 'اعرض كل النتائج لـ', 'sp.cancel': 'إلغاء', 'ms.all': 'كل المنتجات', 'ms.pop': 'الأكثر طلبًا', 'ms.p1': 'شامبو عربيات', 'ms.p2': 'طقم فوط مايكروفايبر', 'ms.p3': 'ملمّع كاوتش', 'ms.a1': 'دواسات أرضية', 'ms.a2': 'منفاخ كاوتش', 'ms.a3': 'حامل موبايل', 'ms.a4': 'شنطة طوارئ',
  'm.promo3': 'تركيب بإتقان', 'm.promop3': 'تركيب وترصيص وضبط زوايا وأكتر، في فروعنا أو عند بابك.', 'm.book': 'احجز خدمة', 'm.stires': 'خدمات الإطارات', 'm.scar': 'صيانة العربية', 'm.more': 'المزيد',
  's1': 'تركيب إطارات', 's2': 'ترصيص الكفرات', 's3': 'ضبط الزوايا', 's4': 'إصلاح الإطارات', 's5': 'نفخ بالنيتروجين', 's6': 'خدمة البطاريات', 's10': 'فحص السيارة',
  'ty2': 'SUV و4×4', 'ty4': 'رن فلات', 'ty5': 'سيمي سليك',
  'f.make': 'الماركة', 'f.model': 'الموديل', 'f.year': 'السنة', 'f.width': 'العرض', 'f.ratio': 'النسبة', 'f.rim': 'القطر', 'f.fitat': 'مكان التركيب', 'f.branch': 'اختر الفرع', 'f.home': 'في المنزل',
  'bn.cg': 'القاهرة والجيزة', 'bn.alx': 'الإسكندرية', 'bn.eye': 'اختر فرعك', 'bn.t': 'اختار فرعك',
  'ar.eye': 'الورشة المتنقلة', 'ar.t': 'نجيلك فين؟', 'ar.note': 'منطقتك مش موجودة؟ كلّمنا على 19725.', 'ar.fee': 'رسوم الزيارة', 'ar.area': 'المنطقة', 'ar.pick': 'اختار منطقتك', 'bn.p': 'التركيب والمخزون بيختلفوا من فرع لفرع',
  'tr.tires': 'قارن الإطارات', 'tr.bat': 'قارن البطاريات', 'tr.prod': 'قارن المنتجات', 'tr.clearall': 'مسح الكل', 'tr.go': 'قارن', 'tb.home': 'الرئيسية', 'tb.book': 'احجز', 'tb.cart': 'السلة',
  'mc.t': 'سلتك', 'mc.note': 'مكان التركيب وميعاده بتختارهم في السلة. رسوم التوصيل بتظهر قبل ما تدفع.', 'mc.go': 'اذهب للسلة', 'ct.sub': 'الإجمالي الفرعي',
  'mycar.eye': 'سيارتي', 'mycar.t': 'ضيف سيارتك', 'mycar.p': 'هنعرض لك الإطارات والبطاريات والزيت المناسبة لسيارتك بس. وبتتحفظ على جهازك.', 'mycar.save': 'احفظ السيارة',
  // product cards (shared)
  'tg.best': 'الأكثر مبيعًا', 'tg.rec': 'موصى به', 'tg.prem': 'بريميوم', 'tg.new': 'جديد', 'p.cmp': 'قارن', 'p.save': 'وفّر', 'p.vat': 'شامل الضريبة', 'p.old': 'مع بطاريتك القديمة', 'p.noold': 'من غير تسليم القديمة', 'mc.old': 'تسليم البطارية القديمة', 'p.in': 'متاح', 'p.low': 'كمية محدودة', 'p.buy': 'اشترِ الآن', 'p.add': 'أضف', 'p.fits': 'مناسب لـ',
  'o.china': '· الصين', 'o.egypt': '· مصر', 'o.turkey': '· تركيا', 'o.italy': '· إيطاليا', 'o.france': '· فرنسا', 'o.japan': '· اليابان', 'o.germany': '· ألمانيا', 'o.korea': '· كوريا', 'o.uk': '· بريطانيا', 'o.taiwan': '· تايوان',
  'w.3y': 'ضمان 3 سنين', 'w.2y': 'ضمان سنتين', 'w.1y': 'ضمان سنة', 'w.18m': 'ضمان 18 شهر', 'p.prod': 'الإنتاج:', 'p.sku': 'كود المنتج',
};
Object.assign(ar, footerAr);
export const reg = (d: Record<string, string>) => Object.assign(ar, d);

const en = new Map<Element, string>();
const enPh = new Map<Element, string>();
let titles = { en: document.title, ar: document.querySelector<HTMLMetaElement>('meta[name="title-ar"]')?.content ?? document.title };
export let lang: Lang = 'en';
export const isAr = () => lang === 'ar';
/** Translate a dynamic string: pass the English text and the dictionary key. */
export const tr = (k: string, e: string) => (lang === 'ar' && ar[k] ? ar[k] : e);
export function indexI18n(root: ParentNode = document) {
  $$('[data-i18n]', root).forEach((e) => { if (!en.has(e)) en.set(e, e.innerHTML); });
  $$('[data-i18n-ph]', root).forEach((e) => { if (!enPh.has(e)) enPh.set(e, (e as HTMLInputElement).placeholder); });
}
/** Re-run translation for freshly rendered static-i18n nodes. */
export function applyI18n(root: ParentNode = document) {
  indexI18n(root);
  $$('[data-i18n]', root).forEach((e) => { const k = e.getAttribute('data-i18n')!; e.innerHTML = lang === 'ar' && ar[k] ? ar[k] : en.get(e)!; });
  $$('[data-i18n-ph]', root).forEach((e) => { const k = e.getAttribute('data-i18n-ph')!; (e as HTMLInputElement).placeholder = lang === 'ar' && ar[k] ? ar[k] : enPh.get(e)!; });
  paintEgp(root);
}
/** Static price placeholders: <span data-egp="250"></span> */
export function paintEgp(root: ParentNode = document) { root.querySelectorAll<HTMLElement>('[data-egp]').forEach((e) => { e.innerHTML = money(Number(e.dataset.egp)); }); }
export function setTitle(e: string, a: string) { titles = { en: e, ar: a }; document.title = titles[lang]; }
export function setLang(next: Lang) {
  lang = next;
  document.documentElement.lang = next; document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  document.title = titles[next];
  applyI18n();
  $$('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === next));
  try { localStorage.setItem('nacita-lang', next); } catch { /* ignore */ }
  paintCarChip(); paintBranchUI(); paintTray(); paintCartUI(); paintWish();
  dispatchEvent(new Event('langchange'));
}
export const onLang = (cb: () => void) => addEventListener('langchange', cb);

/* ---------------- money ---------------- */
export function money(n: number) {
  const s = n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });
  if (!isAr()) return `<span class="ltr">EGP ${s}</span>`;
  const d = '٠١٢٣٤٥٦٧٨٩';
  const a = s.replace(/\d/g, (c) => d[Number(c)]);
  return `<span class="egp-ar" dir="rtl">${a} جنيه</span>`;
}
export const plainMoney = (n: number) => `EGP ${n.toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;

/* ---------------- stores ---------------- */
const read = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* ignore */ } };

export type Line = { id: string; qty: number; old?: boolean };
/** Client comment 13: one old battery goes with one new battery, so each battery keeps its own choice. Default: yes.
 *  The cart line of that battery follows the same choice. */
const oldMap = () => read<Record<string, boolean>>('nacita-oldbat-each', {});
export const oldBat = {
  get: (id: string) => oldMap()[id] ?? read<Line[]>('nacita-cart', []).find((l) => l.id === id)?.old ?? true,
  set(id: string, v: boolean) {
    write('nacita-oldbat-each', { ...oldMap(), [id]: v });
    const l = cart.get(); if (l.some((i) => i.id === id && i.old !== v)) cart.set(l.map((i) => (i.id === id ? { ...i, old: v } : i)));
    dispatchEvent(new CustomEvent('oldbatchange', { detail: id }));
  },
};
/** Price as the shopper sees it: a battery follows its own old-battery choice. */
export const shownPrice = (p: Product) => (oldBat.get(p.id) ? withOld(p) : sale(p));
const lineOld = (p: Product, l: Line) => tradeOff(p) > 0 && (l.old ?? true);
export const cart = {
  get: (): Line[] => read<Line[]>('nacita-cart', []).filter((l) => byId(l.id)),
  set(l: Line[]) { write('nacita-cart', l); dispatchEvent(new Event('cartchange')); },
  /** `old`: battery trade-in choice. Left out, a battery takes the shopper's last choice. */
  add(id: string, qty = 1, old?: boolean) {
    const p = byId(id); const can = !!p && tradeOff(p) > 0; const o = old ?? oldBat.get(id);
    const l = cart.get(); const x = l.find((i) => i.id === id);
    if (x) { x.qty = Math.min(12, x.qty + qty); if (can) x.old = o; } else l.push(can ? { id, qty, old: o } : { id, qty });
    cart.set(l);
  },
  setQty(id: string, qty: number) { cart.set(cart.get().map((i) => (i.id === id ? { ...i, qty: Math.max(1, Math.min(12, qty)) } : i))); },
  setOld(id: string, old: boolean) { oldBat.set(id, old); },
  remove(id: string) { cart.set(cart.get().filter((i) => i.id !== id)); },
  clear() { cart.set([]); },
  count: () => cart.get().reduce((a, b) => a + b.qty, 0),
  totals() {
    const lines = cart.get().map((l) => {
      const p = byId(l.id)!; const old = lineOld(p, l); const off = old ? tradeOff(p) : 0;
      const unit = sale(p) - off; const freeUnits = p.cat === 'tires' ? Math.floor(l.qty / 4) : 0;
      return { p, qty: l.qty, unit, list: p.list, freeUnits, line: unit * (l.qty - freeUnits), was: p.list * l.qty, old, off, trade: off * l.qty };
    });
    const was = lines.reduce((a, b) => a + b.was, 0), total = lines.reduce((a, b) => a + b.line, 0), trade = lines.reduce((a, b) => a + b.trade, 0);
    return { lines, was, total, trade, saved: was - total - trade };
  },
};
export const wish = {
  get: (): string[] => read<string[]>('nacita-wish', []).filter((i) => byId(i)),
  has: (id: string) => wish.get().includes(id),
  toggle(id: string) { const l = wish.get(); const i = l.indexOf(id); if (i >= 0) l.splice(i, 1); else l.push(id); write('nacita-wish', l); dispatchEvent(new Event('wishchange')); return i < 0; },
  clear() { write('nacita-wish', []); dispatchEvent(new Event('wishchange')); },
};
export const compare = {
  get: (): string[] => read<string[]>('nacita-compare', []).filter((i) => byId(i)),
  toggle(id: string) { const l = compare.get(); const i = l.indexOf(id); if (i >= 0) l.splice(i, 1); else if (l.length < 4) l.push(id); else return false; write('nacita-compare', l); dispatchEvent(new Event('comparechange')); return true; },
  clear() { write('nacita-compare', []); dispatchEvent(new Event('comparechange')); },
};
/** Garage: up to MAX_CARS saved cars, one active. `mycar` keeps the old single-car API pointing at the active one. */
export type Order = { no: string; at: string; mode: 'branch' | 'home' | 'none'; total: number; car?: Car | null; lines: { id: string; qty: number }[] };
/** Orders placed on this device. The live store reads these from the customer's account. */
export const orders = {
  get: () => read<Order[]>('nacita-orders', []),
  add(o: Order) { write('nacita-orders', [o, ...orders.get().filter((x) => x.no !== o.no)].slice(0, 20)); },
  set(l: Order[]) { write('nacita-orders', l); },
};
export const MAX_CARS = 5;
type Garage = { cars: Car[]; i: number };
const same = (a: Car, b: Car) => a.make === b.make && a.model === b.model && a.year === b.year;
const garageRead = (): Garage => {
  const g = read<Garage | null>('nacita-garage', null);
  if (g && Array.isArray(g.cars)) return { cars: g.cars.slice(0, MAX_CARS), i: Math.min(Math.max(g.i, 0), Math.max(g.cars.length - 1, 0)) };
  const old = read<Car | null>('nacita-car', null);
  return { cars: old ? [old] : [], i: 0 };
};
const garageWrite = (g: Garage) => { write('nacita-garage', g); paintCarChip(); dispatchEvent(new Event('carchange')); };
export const garage = {
  list: () => garageRead().cars,
  index: () => garageRead().i,
  full: () => garageRead().cars.length >= MAX_CARS,
  /** Add a car and make it the active one. A car that is already saved just becomes active. Returns false when the garage is full. */
  add(c: Car) {
    const g = garageRead(); const k = g.cars.findIndex((x) => same(x, c));
    if (k >= 0) { g.cars[k] = { ...c, size: c.size ?? g.cars[k].size }; g.i = k; garageWrite(g); return true; }
    if (g.cars.length >= MAX_CARS) return false;
    g.cars.push(c); g.i = g.cars.length - 1; garageWrite(g); return true;
  },
  activate(k: number) { const g = garageRead(); if (g.cars[k]) { g.i = k; garageWrite(g); } },
  remove(k: number) {
    const g = garageRead(); if (!g.cars[k]) return;
    g.cars.splice(k, 1); g.i = k < g.i ? g.i - 1 : Math.min(g.i, Math.max(g.cars.length - 1, 0)); garageWrite(g);
  },
  clear() { garageWrite({ cars: [], i: 0 }); },
};
export const mycar = {
  get: (): Car | null => { const g = garageRead(); return g.cars[g.i] ?? null; },
  /** Make `c` the current car (adding it if needed). Null removes the current car. */
  set(c: Car | null) {
    if (!c) { garage.remove(garage.index()); return; }
    const g = garageRead(); const k = g.cars.findIndex((x) => same(x, c));
    if (k < 0 && g.cars.length >= MAX_CARS) g.cars[g.i] = c; else if (k < 0) { g.cars.push(c); g.i = g.cars.length - 1; } else g.i = k;
    garageWrite(g);
  },
};
export const fitting = {
  get: () => read<{ mode: 'branch' | 'home' | 'none' }>('nacita-fit', { mode: 'branch' }),
  set(v: { mode: 'branch' | 'home' | 'none' }) { write('nacita-fit', v); },
};

/** Signed-in customer (prototype: kept on this device; the live store uses Shopify customer accounts with the same email-code sign-in). */
export type User = { email: string; name: string; phone: string };
export const user = {
  get: () => read<User | null>('nacita-user', null),
  in: () => !!read<User | null>('nacita-user', null),
  set(u: User) { write('nacita-user', u); try { const s = JSON.parse(localStorage.getItem('nacita-checkout') ?? '{}'); localStorage.setItem('nacita-checkout', JSON.stringify({ ...s, name: u.name || s.name || '', phone: u.phone || s.phone || '' })); } catch { /* ignore */ } paintUser(); dispatchEvent(new Event('userchange')); },
  out() { try { localStorage.removeItem('nacita-user'); } catch { /* ignore */ } paintUser(); dispatchEvent(new Event('userchange')); },
};
/** Service bookings made on this device. The live store reads these from the customer's account. */
export type Booking = { ref: string; at: string; svc: string[]; where: 'branch' | 'home'; place: string; day: string; slot: string; total: number; car?: string; status: 'booked' | 'cancelled' };
export const bookings = {
  get: () => read<Booking[]>('nacita-bookings', []),
  add(b: Booking) { write('nacita-bookings', [b, ...bookings.get().filter((x) => x.ref !== b.ref)].slice(0, 30)); },
  cancel(ref: string) { write('nacita-bookings', bookings.get().map((b) => (b.ref === ref ? { ...b, status: 'cancelled' as const } : b))); },
  set(l: Booking[]) { write('nacita-bookings', l); },
};
/** Start time of a booking: slot is "09" or "0930" (hour or hour+minute). */
export const bookingStart = (b: Pick<Booking, 'day' | 'slot'>) => { const h = b.slot.length === 4 ? +b.slot.slice(0, 2) : +b.slot, m = b.slot.length === 4 ? +b.slot.slice(2) : 0; const d = new Date(b.day + 'T00:00'); d.setHours(h, m); return d; };
export function paintUser() {
  const a = document.querySelector<HTMLElement>('a.acct'); if (!a) return;
  const u = user.get(); a.classList.toggle('in', !!u);
  a.setAttribute('href', u ? '/shop/account/' : '/shop/signin/');
  a.setAttribute('aria-label', u ? (isAr() ? 'حسابي' : 'My account') : (isAr() ? 'تسجيل الدخول' : 'Sign in'));
}

/* ---------------- toast ---------------- */
let toastEl: HTMLElement, toastT: number | undefined;
export function say(msg: string, action?: { href: string; label: string }) {
  toastEl.innerHTML = `<span>${esc(msg)}</span>${action ? `<a href="${action.href}">${esc(action.label)}</a>` : ''}`;
  toastEl.classList.add('on'); clearTimeout(toastT); toastT = window.setTimeout(() => toastEl.classList.remove('on'), action ? 3200 : 1800);
}

/* ---------------- header / drawer / mega ---------------- */
function initHeader() {
  paintUser(); onLang(paintUser);
  const items = $$('#nav > li[data-mega]');
  let closeT: number | undefined;
  const closeAll = () => items.forEach((li) => { li.classList.remove('open'); li.querySelector('.nl')?.setAttribute('aria-expanded', 'false'); });
  const openMega = (li: HTMLElement) => { clearTimeout(closeT); closeAll(); li.classList.add('open'); li.querySelector('.nl')?.setAttribute('aria-expanded', 'true'); };
  items.forEach((li) => {
    li.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) openMega(li); });
    li.addEventListener('mouseleave', () => { closeT = window.setTimeout(closeAll, 120); });
    li.querySelector('.nl')!.addEventListener('click', (e) => { if (!matchMedia('(hover:hover)').matches) { e.preventDefault(); li.classList.contains('open') ? closeAll() : openMega(li); } });
  });
  document.addEventListener('click', (e) => { if (!(e.target as Element).closest('#nav')) closeAll(); });
  $$('.mega a, .mega button').forEach((a) => a.addEventListener('click', closeAll));
  document.addEventListener('click', (e) => { const a = (e.target as Element).closest('a[href="#"]'); if (a) e.preventDefault(); });

  const drawer = $('#drawer')!;
  const closeDrawer = () => { if (!drawer.classList.contains('open')) return; drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); lockScroll(false); };
  $('#burger')!.addEventListener('click', () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); lockScroll(true); });
  $('#dclose')!.addEventListener('click', closeDrawer); $('#dbd')!.addEventListener('click', closeDrawer);
  $$('#drawer a').forEach((a) => a.addEventListener('click', closeDrawer));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); closeDrawer(); } });
  $$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang as Lang)));

  initSearch(closeDrawer);
  document.addEventListener('nacita:navclose', () => { closeAll(); closeDrawer(); });

  // tab bar highlight
  const p = location.pathname;
  const key = p.startsWith('/shop/products') || p.startsWith('/shop/product') ? 'products' : p.startsWith('/shop/book') ? 'book' : p.startsWith('/shop/cart') ? 'cart' : p.startsWith('/shop/branches') ? 'branches' : p === '/shop/' || p === '/shop/index.html' ? 'home' : '';
  $$('.tabbar [data-tb]').forEach((a) => a.classList.toggle('on', a.dataset.tb === key));
}

/* ---------------- search: header bar + suggestions panel (comment 23) ---------------- */
const POP_SIZES = ['205/55 R16', '195/65 R15', '185/65 R15', '215/60 R16', '205/60 R16'];
const POP_Q: [string, string][] = [['Michelin', 'Michelin'], ['Castrol Magnatec', 'Castrol Magnatec'], ['Durana', 'Durana'], ['Tire inflator', 'منفاخ كاوتش']];
const sizeOf = (q: string) => { const m = q.match(/(\d{3})\D*(\d{2})\D*r?\s*(\d{2})/i); return m ? `${m[1]}/${m[2]} R${m[3]}` : ''; };
const sizeUrl = (sz: string) => `/shop/products/?c=tires&size=${sz.replace(/\s/g, '')}`;
const nProd = (n: number) => (isAr() ? `${n} ${n === 1 ? 'منتج' : n === 2 ? 'منتجين' : n <= 10 ? 'منتجات' : 'منتج'}` : `${n} product${n === 1 ? '' : 's'}`);
const qUrl = (q: string) => `/shop/products/?q=${encodeURIComponent(q)}`;
/** Normalised text a product is found by, in English and Arabic (Egyptian words included), shared by the search panel and the product list. */
export const nq = (s: string) => s.toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^a-z0-9؀-ۿ/]+/g, '');
const CAT_WORDS: Record<string, string> = { tires: 'tires tyres tire tyre كاوتش كفر كفرات اطار اطارات', bat: 'batteries battery بطاريه بطاريات', oil: 'oil oils fluids زيت زيوت', care: 'car care cleaning عنايه تنظيف', acc: 'accessories اكسسوارات' };
const BRAND_AR: Record<string, string> = { Michelin: 'ميشلان', Castrol: 'كاسترول', Bridgestone: 'بريدجستون', Continental: 'كونتيننتال', Hankook: 'هانكوك', Kumho: 'كومهو', Nexen: 'نكسن', Sailun: 'سايلون', Pirelli: 'بيريلي', Nankang: 'نانكانج', Durana: 'دورانا', Hugel: 'هوجل', NACITA: 'ناسيتا' };
const ITEM_AR: Record<string, string> = { 'care-shampoo': 'شامبو', 'care-microfiber': 'فوط مايكروفايبر', 'care-shine': 'ملمع', 'acc-mats': 'دواسات', 'acc-inflator': 'منفاخ', 'acc-phone': 'حامل موبايل', 'acc-kit': 'شنطه طوارئ' };
export const searchText = (p: Product) => nq(p.brand + p.name + p.spec + (p.size ?? '') + (p.code ?? '') + (CAT_WORDS[p.cat] ?? '') + (BRAND_AR[p.brand] ?? '') + (ITEM_AR[p.id] ?? ''));
export function matchSearch(p: Product, q: string) {
  if (!q) return true;
  const sz = sizeOf(q); if (sz) return p.size === sz;
  const h = searchText(p);
  return q.split(/\s+/).filter(Boolean).every((w) => h.includes(nq(w)));
}
const findProducts = (q: string) => products.filter((p) => matchSearch(p, q));
const recent = {
  get: (): string[] => { try { return JSON.parse(localStorage.getItem('nacita-recent') ?? '[]'); } catch { return []; } },
  add(q: string) { const l = [q, ...recent.get().filter((x) => x.toLowerCase() !== q.toLowerCase())].slice(0, 4); try { localStorage.setItem('nacita-recent', JSON.stringify(l)); } catch { /* ignore */ } },
  clear() { try { localStorage.removeItem('nacita-recent'); } catch { /* ignore */ } },
};

function initSearch(closeDrawer: () => void) {
  const box = $('#hsearch')!; const inp = $<HTMLInputElement>('input', box)!;
  const cancel = $('#scancel');
  const pan = document.createElement('div');
  pan.className = 'spanel'; pan.id = 'spanel'; pan.hidden = true; pan.setAttribute('role', 'region'); pan.setAttribute('aria-label', 'Search');
  document.body.appendChild(pan);
  inp.setAttribute('aria-controls', 'spanel'); inp.dir = 'auto'; inp.setAttribute('aria-expanded', 'false'); inp.setAttribute('autocomplete', 'off');
  const mob = () => matchMedia('(max-width:820px)').matches;

  const row = (href: string, ic: string, t: string, sub = '', cls = '') => `<a class="sp-r${cls}" href="${href}"><span class="sp-i"><svg class="ic"><use href="#${ic}"></use></svg></span><span class="sp-t"><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span><svg class="ic flip sp-a"><use href="#i-chevr"></use></svg></a>`;
  function paintIdle() {
    const c = mycar.get();
    const fit = (c ? row(carUrl(c), 'i-car', tr('sp.mycar', 'Tires for your car'), esc(carName(c, isAr()))) : row('/shop/?tab=tires&find=car#console', 'i-car', tr('sp.bycar', 'Tires by car'), tr('mf.carp', 'Make, model and year')))
      + row('/shop/?tab=tires&find=size#console', 'i-tire', tr('sp.bysize', 'Tires by size'), tr('mf.sizep', 'Width, ratio and rim'))
      + row('/shop/?tab=bat&find=car#console', 'i-bat', tr('sp.batcar', 'Battery by car'), tr('mf.batp', 'Fitting and check, at a branch or your place'));
    const rc = recent.get();
    pan.innerHTML = `<div class="sp-w">
<div class="sp-g"><p class="sp-h">${tr('sp.fit', 'Find what fits your car')}</p><div class="sp-l">${fit}</div></div>
${rc.length ? `<div class="sp-g"><p class="sp-h">${tr('sp.recent', 'Recent searches')}<button class="sp-x" type="button" data-clr>${tr('sp.clear', 'Clear')}</button></p><div class="sp-q">${rc.map((q) => `<a href="${sizeOf(q) ? sizeUrl(sizeOf(q)) : qUrl(q)}" data-q="${esc(q)}"><svg class="ic"><use href="#i-clock"></use></svg><span class="ltr">${esc(q)}</span></a>`).join('')}</div></div>` : ''}
<div class="sp-g"><p class="sp-h">${tr('sp.sizes', 'Popular tire sizes')}</p><div class="sp-c">${POP_SIZES.map((z) => `<a class="ltr" href="${sizeUrl(z)}" data-q="${z}">${z}</a>`).join('')}</div></div>
<div class="sp-g"><p class="sp-h">${tr('sp.pop', 'Popular searches')}</p><div class="sp-q">${POP_Q.map(([e, a]) => `<a href="${qUrl(e)}" data-q="${esc(e)}"><svg class="ic"><use href="#i-search"></use></svg><span>${isAr() ? a : e}</span></a>`).join('')}</div></div>
</div>`;
  }
  function paintTyped(q: string) {
    const sz = sizeOf(q); const list = findProducts(q); const shown = list.slice(0, 5);
    const head = sz ? row(sizeUrl(sz), 'i-tire', `${tr('sp.insize', 'Tires in size')} <span class="ltr">${sz}</span>`, nProd(list.length), ' sp-hit') : '';
    const items = shown.map((p) => `<a class="sp-p" href="/shop/product/?id=${p.id}"><img alt="" src="${p.img}"/><span class="sp-t"><small>${esc(p.brand.toUpperCase())}</small><b class="ltr">${esc(lineName(p))}</b><small class="${specDir(p)}">${esc(lineSpec(p))}</small></span><span class="sp-z">${money(shownPrice(p))}</span></a>`).join('');
    const none = !list.length ? `<div class="sp-none"><b>${tr('sp.none', 'No products match')} <span class="ltr">${esc(q)}</span></b><p>${tr('sp.tryhint', 'Try a tire size like 205/55 R16, a brand, or find what fits your car.')}</p><div class="sp-l">${row('/shop/?tab=tires&find=car#console', 'i-car', tr('sp.bycar', 'Tires by car'), tr('mf.carp', 'Make, model and year'))}</div></div>` : '';
    const all = list.length ? `<a class="sp-all" href="${sz ? sizeUrl(sz) : qUrl(q)}" data-q="${esc(q)}">${tr('sp.all', 'See all results for')} <span class="ltr">${esc(q)}</span><svg class="ic flip"><use href="#i-arr"></use></svg></a>` : '';
    pan.innerHTML = `<div class="sp-w">${head ? `<div class="sp-l">${head}</div>` : ''}${shown.length ? `<div class="sp-g"><p class="sp-h">${tr('sp.prodh', 'Products')}</p><div class="sp-ps">${items}</div></div>` : ''}${none}${all}</div>`;
    paintEgp(pan);
  }
  const paint = () => (inp.value.trim() ? paintTyped(inp.value.trim()) : paintIdle());
  function place() {
    if (mob()) { pan.style.top = $('#hd')!.getBoundingClientRect().bottom + 'px'; pan.style.left = pan.style.width = ''; return; }
    const r = box.getBoundingClientRect(); pan.style.top = r.bottom + 8 + 'px'; pan.style.left = r.left + 'px'; pan.style.width = r.width + 'px';
  }
  let open = false;
  function show() {
    if (open) { paint(); return; }
    open = true; paint(); pan.hidden = false; document.body.classList.add('sp-on'); inp.setAttribute('aria-expanded', 'true');
    place(); requestAnimationFrame(place); if (mob()) lockScroll(true);
  }
  function hide(blur = false) {
    if (!open) return; open = false; pan.hidden = true; document.body.classList.remove('sp-on'); inp.setAttribute('aria-expanded', 'false');
    if (mob()) lockScroll(false); if (blur) inp.blur();
  }
  const go = (q: string) => { q = q.trim(); if (!q) return; recent.add(q); const sz = sizeOf(q); location.href = sz ? sizeUrl(sz) : qUrl(q); };
  inp.addEventListener('focus', show);
  inp.addEventListener('input', () => { if (!open) show(); else paint(); });
  inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') go(inp.value); if (e.key === 'Escape') hide(true); });
  cancel?.addEventListener('click', () => { inp.value = ''; hide(true); });
  pan.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t.closest('[data-clr]')) { recent.clear(); paint(); inp.focus(); return; }
    const a = t.closest<HTMLElement>('a[data-q]'); if (a) recent.add(a.dataset.q!);
  });
  document.addEventListener('pointerdown', (e) => { if (open && !pan.contains(e.target as Node) && !box.contains(e.target as Node) && e.target !== cancel && !(e.target as Element).closest?.('#dsearch')) hide(); });
  addEventListener('resize', () => { if (open) place(); });
  addEventListener('scroll', () => { if (open && !mob()) hide(true); }, { passive: true });
  onLang(() => { if (open) paint(); });
  document.addEventListener('nacita:navclose', () => hide(true));

  // drawer search: hand over to the header bar so there is one search everywhere
  $$<HTMLInputElement>('#dsearch input').forEach((d) => {
    d.readOnly = true;
    const hand = (e: Event) => { e.preventDefault(); closeDrawer(); inp.focus(); };
    d.addEventListener('pointerdown', hand); d.addEventListener('focus', hand);
  });

  const q0 = new URLSearchParams(location.search).get('q');
  if (q0) $$<HTMLInputElement>('#hsearch input, #dsearch input').forEach((i) => (i.value = q0));
}

/* ---------------- car selects (mega, My Car dialog, home console) ---------------- */
const modelName = (id: string) => { for (const m of makes) { const x = m.models.find((y) => y.id === id); if (x) return isAr() ? x.ar : x.id; } return id; };
const makeName = (id: string) => { const m = makes.find((x) => x.id === id); return m ? (isAr() ? m.ar : m.id) : id; };
export { makeName, modelName };
const opt = (v: string, label: string, on: boolean) => `<option value="${esc(v)}"${on ? ' selected' : ''}>${esc(label)}</option>`;
/** Fill make/model/year selects inside `root`, keeping them in sync. */
export function bindCarSelects(root: ParentNode, initial: Car | null, onChange?: (c: Car) => void) {
  const mk = $<HTMLSelectElement>('[data-sel=make]', root)!, mo = $<HTMLSelectElement>('[data-sel=model]', root)!, yr = $<HTMLSelectElement>('[data-sel=year]', root)!;
  const state: Car = initial ?? { make: makes[0].id, model: makes[0].models[0].id, year: '2020' };
  const paint = () => {
    mk.innerHTML = makes.map((m) => opt(m.id, isAr() ? m.ar : m.id, m.id === state.make)).join('');
    const ms = makes.find((m) => m.id === state.make)!.models;
    if (!ms.some((m) => m.id === state.model)) state.model = ms[0].id;
    mo.innerHTML = ms.map((m) => opt(m.id, isAr() ? m.ar : m.id, m.id === state.model)).join('');
    yr.innerHTML = years.map((y) => opt(y, y, y === state.year)).join('');
    [mk, mo, yr].forEach((s) => { const v = s.closest('.cell')?.querySelector('.val'); if (v) v.textContent = s.selectedOptions[0]?.text ?? ''; });
  };
  [mk, mo, yr].forEach((s) => s.addEventListener('change', () => { state.make = mk.value; if (s === mk) state.model = ''; else state.model = mo.value; state.year = yr.value; paint(); onChange?.({ ...state }); }));
  paint(); onLang(paint);
  return { get: () => ({ ...state }), set(c: Car) { Object.assign(state, c); paint(); } };
}
export function bindSizeSelects(root: ParentNode, init?: { w: string; r: string; rim: string }) {
  const w = $<HTMLSelectElement>('[data-sel=w]', root)!, r = $<HTMLSelectElement>('[data-sel=r]', root)!, rim = $<HTMLSelectElement>('[data-sel=rim]', root)!;
  w.innerHTML = widths.map((x) => opt(x, x, x === (init?.w ?? '205'))).join(''); r.innerHTML = ratios.map((x) => opt(x, x, x === (init?.r ?? '55'))).join(''); rim.innerHTML = rims.map((x) => opt(x, x, x === (init?.rim ?? 'R16'))).join('');
  [w, r, rim].forEach((s) => s.addEventListener('change', () => { const v = s.closest('.cell')?.querySelector('.val'); if (v) v.textContent = s.value; }));
  return { get: () => ({ w: w.value, r: r.value, rim: rim.value }) };
}
export const carUrl = (c: Car, cat = 'tires') => `/shop/products/?c=${cat}&make=${encodeURIComponent(c.make)}&model=${encodeURIComponent(c.model)}&year=${c.year}`;

function initMegaForms() {
  $$('[data-carform]').forEach((cf) => {
    const cars = bindCarSelects(cf, mycar.get());
    $('[data-go=car]', cf)!.addEventListener('click', () => { const c = cars.get(); mycar.set(c); location.href = carUrl(c, cf.dataset.cat || 'tires'); });
  });
  $$('[data-sizeform]').forEach((sf) => {
    const sizes = bindSizeSelects(sf);
    $('[data-go=size]', sf)!.addEventListener('click', () => { const s = sizes.get(); location.href = `/shop/products/?c=tires&size=${s.w}/${s.r}${s.rim}`; });
  });
}

/* ---------------- My Car: chip menu (garage) + add dialog ---------------- */
let carDlg: HTMLElement, carForm: ReturnType<typeof bindCarSelects>, carOpener: Element | null = null, carMenu: HTMLElement;
function paintCarChip() {
  const chip = $('.chip-car small'); if (!chip) return;
  const c = mycar.get(); const n = garage.list().length;
  if (c) { chip.removeAttribute('data-i18n'); chip.textContent = carName(c, isAr()); } else { chip.setAttribute('data-i18n', 't.mycarv'); chip.textContent = isAr() ? ar['t.mycarv'] : 'Add your car'; }
  $('.chip-car')?.classList.toggle('has', n > 0);
  $$('[data-car-row]').forEach((r) => { const s = $('small', r); if (s) s.textContent = c ? carName(c, isAr()) : isAr() ? ar['t.mycarv'] : 'Add your car'; });
}
const ico = (id: string) => `<svg class="ic"><use href="#i-${id}"></use></svg>`;
function paintMenu() {
  const cars = garage.list(), cur = garage.index();
  const rows = cars.map((c, k) => `<div class="gm-r${k === cur ? ' on' : ''}"><button type="button" class="gm-pick" data-gm-pick="${k}" aria-current="${k === cur}">${ico('car')}<span class="gm-t"><b>${esc(carName(c, isAr()))}</b><small><bdi dir="ltr">${esc(tireOf(c))}</bdi></small></span>${k === cur ? ico('check') : ''}</button><button type="button" class="gm-x" data-gm-del="${k}" aria-label="${esc(tr('car.rm1', 'Remove this car'))}">${ico('x')}</button></div>`).join('');
  const full = garage.full();
  carMenu.innerHTML = `<div class="gm-h"><span>${esc(tr('car.mine', 'Your cars'))}</span><button type="button" class="gm-c" data-gm-close aria-label="Close">${ico('x')}</button></div>${rows}`
    + `<button type="button" class="gm-a" data-gm-add${full ? ' disabled' : ''}>${ico('plus')}<span>${esc(tr('car.add', 'Add another car'))}</span>${full ? `<small>${esc(tr('car.max', 'Up to 5 cars'))}</small>` : ''}</button>`
    + `<button type="button" class="gm-a gm-z" data-gm-clear>${ico('x')}<span>${esc(cars.length > 1 ? tr('car.rmall', 'Remove all cars · see everything') : tr('car.rm', 'Remove car · see everything'))}</span></button>`;
}
function openMenu() {
  paintMenu(); carMenu.hidden = false;
  const chip = $('.chip-car')!, sheet = matchMedia('(max-width:1100px)').matches;
  if (sheet) { carMenu.style.top = carMenu.style.left = ''; } else { const r = chip.getBoundingClientRect(); carMenu.style.top = r.bottom + 8 + 'px'; carMenu.style.left = Math.max(12, Math.min(r.right - 340, innerWidth - 352)) + 'px'; } $('.chip-car')?.setAttribute('aria-expanded', 'true'); if (matchMedia('(max-width:1100px)').matches) lockScroll(true); }
function closeMenu() { if (carMenu.hidden) return; carMenu.hidden = true; $('.chip-car')?.setAttribute('aria-expanded', 'false'); if (matchMedia('(max-width:1100px)').matches) lockScroll(false); }
/* Tire size in the add-car dialog: NACITA recommends the first size of the model, the driver can pick the other listed size or type in any size. */
let szSel = '', szW = '205', szR = '55', szRim = 'R16';
const splitSize = (v: string) => { const m = v.match(/^(\d{3})\/(\d{2}) (R\d{2})$/); if (m) { szW = m[1]; szR = m[2]; szRim = m[3]; } };
function resetSize() { const s = modelSizes(carForm.get()); szSel = s[0] ?? 'custom'; splitSize(s[0] ?? ''); }
const pickedSize = () => (szSel === 'custom' ? `${szW}/${szR} ${szRim}` : szSel);
function paintSize() {
  const el = $('#mycarSz'); if (!el) return;
  const sizes = modelSizes(carForm.get());
  const radio = (v: string, b: string, small: string, cls = '') => `<label class="szo${cls}"><input type="radio" name="mcsz" value="${esc(v)}"${szSel === v ? ' checked' : ''}/><b>${b}</b><small>${small}</small></label>`;
  const so = (list: string[], cur: string, label: string, k: string) => `<select class="sel ltr" data-sz="${k}" aria-label="${label}">${list.map((x) => `<option${x === cur ? ' selected' : ''}>${x}</option>`).join('')}</select>`;
  el.innerHTML = `<span class="szh" id="mcarSzT">${ico('tire')}${esc(tr('car.size', 'Your tire size'))}</span>`
    + `<div class="szg">${sizes.map((s, i) => radio(s, `<bdi dir="ltr">${esc(s)}</bdi>`, i === 0 ? `<em>${esc(tr('car.rec', 'Recommended'))}</em>` : esc(tr('car.also', 'Also fits')))).join('')}${radio('custom', esc(tr('car.other', 'Another size')), esc(tr('car.otherp', 'Pick it yourself')), ' oth')}</div>`
    + (szSel === 'custom' ? `<div class="szc">${so(widths, szW, 'Width', 'w')}${so(ratios, szR, 'Ratio', 'r')}${so(rims, szRim, 'Rim', 'rim')}</div>` : '')
    + `<p class="szn">${esc(tr('car.szn', 'The size is printed on the side of your tire.'))} <a href="/shop/help/#size">${esc(tr('m.howsize', 'How do I read the size?'))}</a></p>`;
}
/** Entry point for every "My car" button: no cars yet opens the add dialog, otherwise the garage menu. */
export function openCar() { if (garage.list().length) { if (carMenu.hidden) openMenu(); else closeMenu(); } else openAddCar(); }
export function openAddCar() {
  closeMenu(); carOpener = document.activeElement; const first = !garage.list().length;
  $('#mcarT')!.textContent = first ? tr('mycar.t', 'Add your car') : tr('car.add', 'Add another car');
  resetSize(); carDlg.hidden = false; lockScroll(true); paintSize(); $('select', carDlg)?.focus();
}
function closeCar() { if (carDlg.hidden) return; carDlg.hidden = true; lockScroll(false); (carOpener as HTMLElement | null)?.focus?.(); }
function initCar() {
  carDlg = $('#mycar')!; carMenu = $('#carMenu')!;
  carForm = bindCarSelects(carDlg, null, () => { resetSize(); paintSize(); });
  $('#mycarSz')!.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement | HTMLSelectElement;
    if (t.name === 'mcsz') { szSel = t.value; paintSize(); if (szSel === 'custom') $<HTMLSelectElement>('[data-sz=w]', carDlg)?.focus(); else $<HTMLInputElement>(`input[value="${szSel}"]`, carDlg)?.focus(); }
    else if (t.dataset.sz === 'w') szW = t.value; else if (t.dataset.sz === 'r') szR = t.value; else if (t.dataset.sz === 'rim') szRim = t.value;
  });
  $('.chip-car')!.addEventListener('click', (e) => { e.stopPropagation(); openCar(); });
  $$('[data-open-car]').forEach((b) => b.addEventListener('click', () => { $('#drawer')?.classList.remove('open'); openCar(); }));
  $$('[data-mycar-close]').forEach((b) => b.addEventListener('click', closeCar));
  $('#mycarSave')!.addEventListener('click', () => {
    const c: Car = { ...carForm.get(), size: pickedSize() }; const had = garage.list().length; const dup = garage.list().some((x) => same(x, c));
    if (!garage.add(c)) { say(tr('car.maxmsg', 'Your garage is full. Remove a car to add another.')); return; }
    closeCar(); say(dup ? tr('car.now', 'Switched to') + ' ' + carName(c, isAr()) : had ? tr('car.added', 'Car added. Showing what fits it.') : tr('car.saved', 'Car saved. We will show what fits.'));
  });
  carMenu.addEventListener('click', (e) => {
    const t = e.target as HTMLElement;
    const pick = t.closest<HTMLElement>('[data-gm-pick]'), del = t.closest<HTMLElement>('[data-gm-del]');
    if (t.closest('[data-gm-close]')) closeMenu();
    else if (pick) { const k = +pick.dataset.gmPick!; if (k !== garage.index()) { garage.activate(k); say(tr('car.now', 'Switched to') + ' ' + carName(garage.list()[k], isAr())); } closeMenu(); }
    else if (del) { const k = +del.dataset.gmDel!; const last = garage.list().length === 1; garage.remove(k); if (last) { closeMenu(); say(tr('car.gone', 'Car removed. Showing everything.')); } else { paintMenu(); say(tr('car.gone1', 'Car removed.')); } }
    else if (t.closest('[data-gm-add]')) { if (!garage.full()) openAddCar(); }
    else if (t.closest('[data-gm-clear]')) { garage.clear(); closeMenu(); say(tr('car.gone', 'Car removed. Showing everything.')); }
  });
  addEventListener('click', (e) => { if (carMenu.hidden) return; const path = e.composedPath() as HTMLElement[]; if (!path.some((n) => n === carMenu || n.matches?.('.chip-car, [data-open-car]'))) closeMenu(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCar(); closeMenu(); } });
  addEventListener('scroll', () => { if (!carMenu.hidden && !matchMedia('(max-width:1100px)').matches) closeMenu(); }, { passive: true });
  onLang(() => { paintCarChip(); paintSize(); if (!carMenu.hidden) paintMenu(); });
  paintCarChip();
}
reg({
  'car.saved': 'اتحفظت السيارة. هنعرض لك المناسب ليها.', 'car.added': 'اتضافت السيارة. هنعرض لك المناسب ليها.', 'car.now': 'اتبدّلت السيارة إلى', 'car.gone': 'اتشالت السيارة. بنعرض لك كل المنتجات.', 'car.gone1': 'اتشالت السيارة.',
  'car.mine': 'سياراتك', 'car.add': 'ضيف سيارة تانية', 'car.max': 'لحد 5 سيارات', 'car.maxmsg': 'وصلت للحد الأقصى. شيل سيارة علشان تضيف غيرها.', 'car.rm1': 'شيل السيارة دي', 'car.rm': 'شيل السيارة · شوف كل المنتجات', 'car.rmall': 'شيل كل السيارات · شوف كل المنتجات', 'car.size': 'مقاس إطاراتك', 'car.rec': 'اللي بننصح بيه', 'car.also': 'يركب برضه', 'car.other': 'مقاس تاني', 'car.otherp': 'اختاره بنفسك', 'car.szn': 'المقاس مكتوب على جنب الكاوتش.',
});

/* ---------------- branch dialog (shared with the Group page) ---------------- */
const flat = [...branches.cairo.map(([e, a]) => ({ e, a, g: 1 })), ...branches.alex.map(([e, a]) => ({ e, a, g: 2 }))];
let selB: number | null = null;
try { const v = localStorage.getItem('nacita-branch'); if (v !== null && flat[+v]) selB = +v; } catch { /* ignore */ }
export const branchName = () => (selB === null ? null : isAr() ? flat[selB].a : flat[selB].e);
const svcAr: Record<string, [string, string]> = { 'svc-alignment': ['ضبط زوايا العجل', 'للعربية · في الفرع'], 'svc-balancing': ['ترصيص العجل', 'للعربية · في الفرع'], 'svc-alignment-free': ['ضبط زوايا العجل (مجاني مع 4 إطارات)', 'مشمول في الباقة'] };
/** Product name/spec for cart lines: services carry Arabic copy, tires and batteries keep their international names. */
export const lineName = (p: Product) => (isAr() && svcAr[p.id] ? svcAr[p.id][0] : p.name);
/** Arabic for product specs. Tire sizes and battery codes stay as printed on the product. */
const specAr: Record<string, string> = {
  '1 L · Synthetic blend': '1 لتر · نصف صناعي', '4 L · Synthetic blend': '4 لتر · نصف صناعي', '4 L · Full synthetic': '4 لتر · صناعي بالكامل',
  '4 L · Mineral': '4 لتر · معدني', '5 L · Mineral': '5 لتر · معدني', '1 L · pH neutral': '1 لتر · لطيف على الدهان',
  '5 cloths': '5 فوط', '500 ml spray': '500 مل · بخّاخ', '12 V · digital gauge': '12 فولت · عدّاد ديجيتال',
  'Set of 4 · rubber': 'طقم 4 قطع · كاوتش', 'Triangle, cables, first aid': 'مثلث تحذير، كابلات وشنطة إسعافات', 'Vent mount': 'بيتركب على فتحة التكييف',
};
export const lineSpec = (p: Product) => (isAr() ? (svcAr[p.id]?.[1] ?? specAr[p.spec] ?? p.spec) : p.spec);
/** 'ltr' for specs shown as printed (sizes, codes), nothing when the spec is in Arabic. */
export const specDir = (p: Product) => (lineSpec(p) === p.spec ? 'ltr' : '');
export const priceOrFree = (n: number) => (n === 0 ? tr('free', 'Free') : money(n));
let selA: string | null = null;
try { const v = localStorage.getItem('nacita-area'); if (v && areas.some((a) => a.k === v)) selA = v; } catch { /* ignore */ }
/** The Mobile Workshop area the driver picked (demo list and fees until NACITA sends the real ones). */
export const areaOf = (k: string | null = selA) => areas.find((a) => a.k === k) ?? null;
export const areaName = () => { const a = areaOf(); return a ? (isAr() ? a.ar : a.en) : null; };
export function pickArea(k: string | null) { selA = k; try { if (k) localStorage.setItem('nacita-area', k); else localStorage.removeItem('nacita-area'); } catch { /* ignore */ } paintBranchUI(); dispatchEvent(new Event('areachange')); }
export const branchIdx = () => selB;
export const branchLabel = (i: number) => (isAr() ? flat[i].a : flat[i].e);
export function pickBranch(i: number) { selB = i; try { localStorage.setItem('nacita-branch', String(i)); } catch { /* ignore */ } paintBranchUI(); dispatchEvent(new Event('branchchange')); }
/** Demo stock per branch: about one branch in nine is out of a given product. The live store reads real stock. */
export function stockAt(p: Product, i: number): 'in' | 'low' | 'out' {
  const h = [...p.id].reduce((a, c) => a + c.charCodeAt(0), 0);
  return (h + i * 7) % 9 === 0 ? 'out' : p.stock === 'low' ? 'low' : 'in';
}
export function otherBranches(p: Product, i: number, n = 3): number[] {
  const ok = flat.map((b, k) => ({ k, g: b.g })).filter((b) => b.k !== i && stockAt(p, b.k) !== 'out');
  return [...ok.filter((b) => b.g === flat[i].g), ...ok.filter((b) => b.g !== flat[i].g)].slice(0, n).map((b) => b.k);
}
/** Earliest fitting slot, shown as "earliest today 4:30 PM", never as a promise of an exact time. */
export function earliest(): { day: 'today' | 'tomorrow'; time: string } {
  const d = new Date(); d.setMinutes(d.getMinutes() + 120); d.setMinutes(d.getMinutes() <= 30 ? 30 : 60, 0, 0);
  let day: 'today' | 'tomorrow' = 'today';
  if (d.getHours() >= 20) { day = 'tomorrow'; d.setHours(10, 0, 0, 0); } else if (d.getHours() < 9) d.setHours(10, 0, 0, 0);
  if (d.getDate() !== new Date().getDate()) day = 'tomorrow';
  return { day, time: d.toLocaleTimeString(isAr() ? 'ar-EG-u-nu-latn' : 'en-US', { hour: 'numeric', minute: '2-digit' }) };
}
reg({
  'bn.s': 'هنعرض لك المتاح والمواعيد حسب الفرع.', 'bn.q': 'ابحث باسم الفرع أو المنطقة', 'bn.near': 'أقرب فرع ليا', 'bn.near.on': 'قريب مني', 'bn.finding': 'بنحدد مكانك…', 'bn.fo': 'مفتوح الآن', 'bn.sk.in': 'متوفر النهارده', 'bn.sk.low': 'كمية محدودة', 'bn.sk.out': 'مش متوفر هنا', 'bn.list': 'قايمة', 'bn.map': 'خريطة', 'bn.openu': 'مفتوح لحد', 'bn.closed': 'مقفول', 'bn.opens': 'بيفتح', 'bn.tom': 'بكرة', 'bn.km': 'كم', 'bn.yours': 'فرعك', 'bn.nearest': 'الأقرب ليك', 'bn.none': 'مفيش فرع بالاسم ده. جرّب اسم تاني.', 'bn.clear': 'امسح البحث والفلاتر', 'bn.choose': 'اختار الفرع ده', 'bn.loc': 'مرتّبين حسب قربهم منك. المسافات تقريبية.', 'bn.bad': 'مقدرناش نحدد مكانك. ابحث باسم منطقتك.',
});
reg({ 'bn.near.me': 'استخدم موقعي', 'ar.bad': 'مقدرناش نحدد مكانك. ابحث باسم منطقتك.', 'ar.far': 'شكلك برّه المناطق اللي بنغطيها. اختار أقرب منطقة، أو كلمنا على 19725.', 'ar.s': 'رسوم الزيارة بتختلف حسب المنطقة.', 'ar.q': 'ابحث عن منطقتك', 'ar.yours': 'منطقتك', 'ar.none': 'مفيش منطقة بالاسم ده. جرّب اسم تاني.' });
let bdlg: HTMLElement, bOnPick: (() => void) | null = null, bMode: 'branch' | 'area' = 'branch';
const ck = '<i class="ck"><svg class="ic"><use href="#i-check"></use></svg></i>';
const grp = (g: 1 | 2) => `<span class="lab">${g === 1 ? tr('bn.cg', 'Cairo & Giza') : tr('bn.alx', 'Alexandria')}</span>`;

/* ---- branch picker: search, nearest, open now, stock, list + map ---- */
type LMap = import('leaflet').Map;
let bq = '', bFo = false, bFs = false, bView: 'list' | 'map' = 'list', bLoc: { lat: number; lng: number } | null = null, bGeo: '' | 'busy' | 'bad' = '', bProd: Product | null = null, bSel = -1, bBuilt = '';
let bMap: LMap | null = null, bLf: typeof import('leaflet') | null = null, bPins: import('leaflet').Marker[] = [], bUser: import('leaflet').CircleMarker | null = null;
const wideB = () => matchMedia('(min-width:900px)').matches;
const norm = (x: string) => x.toLowerCase().replace(/[ً-ٰٟ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').trim();
const infoOf = (i: number) => branchInfo[flat[i].e];
const hay = flat.map((b, i) => norm([b.e, b.a, infoOf(i)?.addr[0], infoOf(i)?.addr[1]].join(' ')));
const hr = (h: number) => `${h % 12 || 12} ${isAr() ? (h < 12 ? 'ص' : 'م') : (h < 12 ? 'AM' : 'PM')}`;
const distKm = (i: number) => {
  const [la, ln] = branchGeo[flat[i].e], r = Math.PI / 180, dLa = (la - bLoc!.lat) * r, dLn = (ln - bLoc!.lng) * r;
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(bLoc!.lat * r) * Math.cos(la * r) * Math.sin(dLn / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const fmtKm = (k: number) => `${k < 1 ? '< 1' : k < 10 ? k.toFixed(1) : Math.round(k)} ${tr('bn.km', 'km')}`;
function bStatus(en: string) {
  const o = branchOpen(en); if (!o) return '';
  if ('until' in o) return `<span class="st open"><i></i>${tr('bn.openu', 'Open until')} ${hr(o.until)}</span>`;
  const day = o.days === 0 ? '' : o.days === 1 ? tr('bn.tom', 'tomorrow') + ' ' : new Date(Date.now() + o.days * 864e5).toLocaleDateString(isAr() ? 'ar-EG' : 'en-US', { weekday: 'long', timeZone: 'Africa/Cairo' }) + ' ';
  return `<span class="st"><i></i>${tr('bn.closed', 'Closed')} · ${tr('bn.opens', 'opens')} ${day}${hr(o.at)}</span>`;
}
function bStockChip(i: number) {
  if (!bProd) return '';
  const k = stockAt(bProd, i);
  return `<span class="sk ${k}"><i></i>${k === 'in' ? tr('bn.sk.in', 'In stock today') : k === 'low' ? tr('bn.sk.low', 'Limited stock') : tr('bn.sk.out', 'Not in stock here')}</span>`;
}
function bVisible(): number[] {
  const q = norm(bq);
  let ids = flat.map((_, i) => i).filter((i) => !q || hay[i].includes(q));
  if (bFo) ids = ids.filter((i) => branchOpen(flat[i].e)?.open);
  if (bFs && bProd) ids = ids.filter((i) => stockAt(bProd!, i) !== 'out');
  if (bLoc) ids.sort((x, y) => distKm(x) - distKm(y));
  return ids;
}
function bRow(i: number, flag = '') {
  const b = flat[i], inf = infoOf(i), on = selB === i;
  return `<button type="button" class="bro${on ? ' on' : ''}${bSel === i ? ' pv' : ''}" aria-pressed="${on}" data-bi="${i}"><span class="bt"><span class="l1"><b>${isAr() ? b.a : b.e}</b>${flag}${bLoc ? `<em class="km">${distKm(i) < 1 ? '' : '~'}${fmtKm(distKm(i))}</em>` : ''}</span>${inf ? `<small class="ad">${isAr() ? inf.addr[1] : inf.addr[0]}</small>` : ''}<span class="l3">${bStatus(b.e)}${bStockChip(i)}</span></span>${ck}</button>`;
}
function bListHTML() {
  const ids = bVisible();
  if (!ids.length) return `<div class="bnone"><p>${tr('bn.none', 'No branch matches that.')}</p><button type="button" class="blk" data-bclear>${tr('bn.clear', 'Clear search and filters')}</button></div>`;
  if (bLoc) return `<div class="bro-g">${ids.map((i, k) => bRow(i, k === 0 ? `<span class="nb">${tr('bn.nearest', 'Nearest to you')}</span>` : '')).join('')}</div>`;
  let h = '';
  if (selB !== null && ids.includes(selB)) h += `<span class="lab">${tr('bn.yours', 'Your branch')}</span><div class="bro-g">${bRow(selB)}</div>`;
  for (const g of [1, 2] as const) { const r = ids.filter((i) => i !== selB && flat[i].g === g); if (r.length) h += grp(g) + `<div class="bro-g">${r.map((i) => bRow(i)).join('')}</div>`; }
  return h;
}
function bBuild() {
  bDestroyMap();
  bBuilt = isAr() ? 'ar' : 'en';
  $('#bdL', bdlg)!.innerHTML = `<div class="bpk" data-view="${bView}"><div class="bt1"><label class="psr"><svg class="ic"><use href="#i-search"></use></svg><input id="bsq" type="search" value="${esc(bq)}" placeholder="${tr('bn.q', 'Search by branch or area')}" autocomplete="off" enterkeyhint="search"/></label><button type="button" class="bnear" id="bnear" data-bnear aria-label="${tr('bn.near', 'Nearest to me')}"><svg class="ic"><use href="#i-locate"></use></svg><span></span></button></div>
<div class="bt2"><div class="pfs"><button type="button" class="pfl" data-f="open"><span>${tr('bn.fo', 'Open now')}</span></button>${bProd ? `<button type="button" class="pfl" data-f="stock"><span>${tr('bn.sk.in', 'In stock today')}</span></button>` : ''}</div><div class="bvw" role="group"><button type="button" data-v="list"><svg class="ic"><use href="#i-list"></use></svg>${tr('bn.list', 'List')}</button><button type="button" data-v="map"><svg class="ic"><use href="#i-map"></use></svg>${tr('bn.map', 'Map')}</button></div></div>
<p class="bmsg" id="bmsg" hidden></p><div class="bbody"><div class="bsl" id="bsL"></div><div class="bmp"><div id="bmapd"></div><div class="bcard" id="bcard" hidden></div></div></div></div>`;
  bRefresh();
  if (wideB() || bView === 'map') bMapInit();
}
function bRefresh() {
  const L = $('#bsL', bdlg); if (!L) return;
  L.innerHTML = bListHTML();
  $$('.pfl', bdlg).forEach((f) => { const on = f.dataset.f === 'open' ? bFo : bFs; f.classList.toggle('on', on); f.setAttribute('aria-pressed', String(on)); });
  $$('.bvw button', bdlg).forEach((v) => { const on = v.dataset.v === bView; v.classList.toggle('on', on); v.setAttribute('aria-pressed', String(on)); });
  $('.bpk', bdlg)!.dataset.view = bView;
  const nb = $('#bnear', bdlg)!; nb.classList.toggle('on', !!bLoc); nb.setAttribute('aria-pressed', String(!!bLoc));
  $('span', nb)!.textContent = bGeo === 'busy' ? tr('bn.finding', 'Finding you…') : bLoc ? tr('bn.near.on', 'Near me') : tr('bn.near', 'Nearest to me');
  const m = $('#bmsg', bdlg)!, t = bGeo === 'bad' ? tr('bn.bad', 'We could not find your location. Try searching for your area.') : bLoc ? tr('bn.loc', 'Sorted by distance from you. Distances are approximate.') : '';
  m.hidden = !t; m.textContent = t; m.classList.toggle('bad', bGeo === 'bad');
  bMapSync();
}
function bLocate() {
  if (bLoc) { bLoc = null; bGeo = ''; bRefresh(); return; }
  if (!navigator.geolocation) { bGeo = 'bad'; bRefresh(); return; }
  bGeo = 'busy'; bRefresh();
  navigator.geolocation.getCurrentPosition(
    (p) => { bLoc = { lat: p.coords.latitude, lng: p.coords.longitude }; bGeo = ''; bSel = -1; bRefresh(); $('#bsL', bdlg)?.scrollTo(0, 0); },
    () => { bGeo = 'bad'; bRefresh(); },
    { timeout: 8000, maximumAge: 300000 },
  );
}
const bPin = (i: number) => bLf!.divIcon({ className: '', iconSize: [26, 26], iconAnchor: [13, 13], html: `<div class="bpin${selB === i ? ' mine' : ''}${bSel === i ? ' on' : ''}"></div>` });
async function bMapInit() {
  if (bMap) { bMap.invalidateSize(); bMapSync(); return; }
  if (!$('#bmapd', bdlg)) return;
  if (!bLf) { const [m] = await Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')]); bLf = ((m as unknown as { default?: typeof import('leaflet') }).default ?? m) as typeof import('leaflet'); }
  const el = $('#bmapd', bdlg); if (bMap || !el || bdlg.hidden) return;
  const L = bLf;
  bMap = L.map(el, { zoomControl: false, attributionControl: false, scrollWheelZoom: true }).setView([30.05, 31.3], 10);
  L.control.zoom({ position: 'topright' }).addTo(bMap);
  L.control.attribution({ position: 'bottomleft', prefix: false }).addAttribution('© OpenStreetMap contributors').addTo(bMap);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18 }).addTo(bMap);
  bPins = flat.map((b, i) => L.marker(branchGeo[b.e], { icon: bPin(i), keyboard: false }).on('click', () => bPreview(i)));
  bMapSync(true);
}
function bMapSync(fit = true) {
  if (!bMap || !bLf) return;
  const L = bLf, ids = bVisible(), vis = new Set(ids);
  bPins.forEach((m, i) => { m.setIcon(bPin(i)); if (vis.has(i)) { if (!bMap!.hasLayer(m)) m.addTo(bMap!); } else m.remove(); });
  if (bUser) { bUser.remove(); bUser = null; }
  if (bLoc) bUser = L.circleMarker([bLoc.lat, bLoc.lng], { radius: 8, color: '#fff', weight: 3, fillColor: '#133829', fillOpacity: 1 }).addTo(bMap);
  if (bSel >= 0 && !vis.has(bSel)) { bSel = -1; const c = $('#bcard', bdlg); if (c) c.hidden = true; }
  if (!fit) return;
  let pts = ids.map((i) => branchGeo[flat[i].e]);
  if (bLoc) pts = [[bLoc.lat, bLoc.lng], ...ids.slice(0, 3).map((i) => branchGeo[flat[i].e] as [number, number])];
  else if (!norm(bq) && !bFo && !bFs) pts = ids.filter((i) => flat[i].g === 1).map((i) => branchGeo[flat[i].e]);
  if (pts.length) { bMap.invalidateSize(); bMap.fitBounds(L.latLngBounds(pts as [number, number][]).pad(0.2), { maxZoom: 13, animate: false }); }
}
function bPreview(i: number) {
  bSel = i; bMapSync(false);
  $$('.bro', bdlg).forEach((r) => r.classList.toggle('pv', r.dataset.bi === String(i)));
  const c = $('#bcard', bdlg)!, inf = infoOf(i);
  c.innerHTML = `<div class="bct"><b>${isAr() ? flat[i].a : flat[i].e}</b>${inf ? `<small>${isAr() ? inf.addr[1] : inf.addr[0]}</small>` : ''}<span class="l3">${bStatus(flat[i].e)}${bStockChip(i)}</span></div><button type="button" class="btn btn-brand sm" data-bpick="${i}">${tr('bn.choose', 'Choose this branch')}</button>`;
  c.hidden = false;
  if (wideB()) $(`.bro[data-bi="${i}"]`, bdlg)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}
function bDestroyMap() { if (bMap) { bMap.remove(); bMap = null; } bPins = []; bUser = null; }

/* ---- area picker (Mobile Workshop): same sheet as the branch picker, with the visit fee on every row ---- */
let aq = '';
const aName = (a: { en: string; ar: string }) => (isAr() ? a.ar : a.en);
function aRow(a: (typeof areas)[number]) {
  return `<button type="button" class="bro${selA === a.k ? ' on' : ''}" aria-pressed="${selA === a.k}" data-ak="${a.k}"><span class="bt"><span class="l1"><b>${aName(a)}</b></span></span><em class="pf">${money(a.fee)}</em>${ck}</button>`;
}
function aListHTML() {
  const q = norm(aq), vis = areas.filter((a) => !q || norm(a.en + ' ' + a.ar).includes(q));
  if (!vis.length) return `<div class="bnone"><p>${tr('ar.none', 'No area matches that.')}</p><button type="button" class="blk" data-aclear>${tr('bn.clear', 'Clear search and filters')}</button></div>`;
  let h = '';
  const mine = vis.find((a) => a.k === selA);
  if (mine) h += `<span class="lab">${tr('ar.yours', 'Your area')}</span><div class="bro-g">${aRow(mine)}</div>`;
  for (const g of [1, 2] as const) { const r = vis.filter((a) => a.g === g && a.k !== selA); if (r.length) h += grp(g) + `<div class="bro-g">${r.map(aRow).join('')}</div>`; }
  return h + `<p class="anote">${tr('ar.note', 'Your area is not listed? Call 19725.')}</p>`;
}
function aBuild() {
  bDestroyMap(); bBuilt = 'a-' + (isAr() ? 'ar' : 'en');
  $('#bdL', bdlg)!.innerHTML = `<div class="bpk apk"><div class="bt1"><label class="psr"><svg class="ic"><use href="#i-search"></use></svg><input id="asq" type="search" value="${esc(aq)}" placeholder="${tr('ar.q', 'Search for your area')}" autocomplete="off" enterkeyhint="search"/></label><button type="button" class="bnear" id="anear" data-anear aria-label="${tr('bn.near.me', 'Use my location')}"><svg class="ic"><use href="#i-locate"></use></svg><span>${tr('bn.near.me', 'Use my location')}</span></button></div><p class="bmsg" id="amsg" hidden></p><div class="bbody"><div class="bsl" id="asL"></div></div></div>`;
  aRefresh();
}
function aLocate() {
  const m = $('#amsg', bdlg)!, btn = $('#anear span', bdlg)!, show = (t: string) => { m.hidden = !t; m.textContent = t; m.classList.add('bad'); };
  if (!navigator.geolocation) { show(tr('ar.bad', 'We could not find your location. Search for your area instead.')); return; }
  btn.textContent = tr('bn.finding', 'Finding you…'); show('');
  navigator.geolocation.getCurrentPosition((p) => {
    const r = Math.PI / 180; let best = '', bd = 1e9;
    for (const a of areas) { const [la, ln] = areaGeo[a.k]; const h = Math.sin(((la - p.coords.latitude) * r) / 2) ** 2 + Math.cos(p.coords.latitude * r) * Math.cos(la * r) * Math.sin(((ln - p.coords.longitude) * r) / 2) ** 2; const d = 12742 * Math.asin(Math.sqrt(h)); if (d < bd) { bd = d; best = a.k; } }
    if (bd > 35) { btn.textContent = tr('bn.near.me', 'Use my location'); show(tr('ar.far', 'It looks like you are outside our areas. Pick the closest one, or call 19725.')); return; }
    closeB(); pickArea(best); bOnPick?.();
  }, () => { btn.textContent = tr('bn.near.me', 'Use my location'); show(tr('ar.bad', 'We could not find your location. Search for your area instead.')); }, { timeout: 8000, maximumAge: 300000 });
}
function aRefresh() { const L = $('#asL', bdlg); if (L) L.innerHTML = aListHTML(); }
function paintDialog() {
  if (!bdlg || bdlg.hidden) return;
  const list = $('#bdL', bdlg)!;
  bdlg.dataset.mode = bMode; bdlg.dataset.pk = '1';
  const eye = $('#bdE', bdlg)!, note = $('#bdN', bdlg)!, sub = $('#bdS', bdlg)!;
  if (bMode === 'branch') {
    eye.hidden = true; note.hidden = true; sub.hidden = false;
    $('#bdT', bdlg)!.textContent = tr('bn.t', 'Choose your branch'); sub.textContent = tr('bn.s', 'Stock and appointment times depend on the branch.');
    if (!$('.bpk', bdlg) || bBuilt !== (isAr() ? 'ar' : 'en')) bBuild(); else bRefresh();
    return;
  }
  eye.hidden = true; note.hidden = true; sub.hidden = false;
  $('#bdT', bdlg)!.textContent = tr('ar.t', 'Where should we come to you?'); sub.textContent = tr('ar.s', 'The visit fee depends on your area.');
  if (!$('.apk', bdlg) || bBuilt !== 'a-' + (isAr() ? 'ar' : 'en')) aBuild(); else aRefresh();
}
export function paintBranchUI() {
  paintDialog();
  $$('[data-branch-label]').forEach((f) => { const n = branchName(); if (n === null) { f.setAttribute('data-i18n', 'f.branch'); f.innerHTML = isAr() ? ar['f.branch'] : 'Choose branch'; } else { f.removeAttribute('data-i18n'); f.textContent = n; } });
  $$('[data-area-label]').forEach((f) => { const a = areaOf(); f.textContent = a ? (isAr() ? a.ar : a.en) : tr(f.dataset.areaLabel!, f.dataset.areaEn ?? 'At home'); });
}
function openDlg(m: 'branch' | 'area', cb?: () => void, prod?: Product | null) {
  bMode = m; bOnPick = cb ?? null; bdlg.hidden = false; lockScroll(true);
  bBuilt = ''; aq = '';
  if (m === 'branch') { bq = ''; bFo = false; bFs = false; bView = 'list'; bLoc = null; bGeo = ''; bSel = -1; bProd = prod ?? null; bBuilt = ''; }
  paintDialog();
  if (matchMedia('(hover:hover) and (min-width:900px)').matches) $<HTMLInputElement>(m === 'branch' ? '#bsq' : '#asq', bdlg)?.focus();
}
export function openBranch(cb?: () => void, prod?: Product | null) { openDlg('branch', cb, prod); }
export function openArea(cb?: () => void) { openDlg('area', cb); }
function closeB() { if (bdlg.hidden) return; bdlg.hidden = true; lockScroll(false); bDestroyMap(); }
function choose(i: number) { closeB(); pickBranch(i); bOnPick?.(); }
function initBranch() {
  bdlg = $('#bdlg')!;
  $$('[data-close]', bdlg).forEach((b) => b.addEventListener('click', closeB));
  bdlg.addEventListener('input', (e) => { const t = e.target as HTMLInputElement; if (t.id === 'asq') { aq = t.value; aRefresh(); } else if (t.id === 'bsq') { bq = t.value; bSel = -1; const c = $('#bcard', bdlg); if (c) c.hidden = true; bRefresh(); } });
  bdlg.addEventListener('click', (e) => {
    const t = e.target as Element;
    const r = t.closest<HTMLElement>('.bro, .brow');
    if (r) { if (r.dataset.bi) choose(+r.dataset.bi); else if (r.dataset.ak) { closeB(); pickArea(r.dataset.ak); bOnPick?.(); } return; }
    const f = t.closest<HTMLElement>('[data-f]'), v = t.closest<HTMLElement>('[data-v]'), pk = t.closest<HTMLElement>('[data-bpick]');
    if (pk) choose(+pk.dataset.bpick!);
    else if (f) { if (f.dataset.f === 'open') bFo = !bFo; else bFs = !bFs; bRefresh(); }
    else if (v) { bView = v.dataset.v as 'list' | 'map'; bRefresh(); if (bView === 'map') { bMapInit(); setTimeout(() => bMap?.invalidateSize(), 60); } }
    else if (t.closest('[data-bnear]')) bLocate();
    else if (t.closest('[data-anear]')) aLocate();
    else if (t.closest('[data-aclear]')) { aq = ''; const i = $<HTMLInputElement>('#asq', bdlg); if (i) i.value = ''; aRefresh(); }
    else if (t.closest('[data-bclear]')) { bq = ''; bFo = false; bFs = false; const i = $<HTMLInputElement>('#bsq', bdlg); if (i) i.value = ''; bRefresh(); }
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeB(); });
  matchMedia('(min-width:900px)').addEventListener('change', () => { if (!bdlg.hidden && bMode === 'branch') { bRefresh(); bMapInit(); } });
  paintBranchUI();
}
/** Delegated: data-pick-branch opens the branch list, data-pick-area the Mobile Workshop areas. */
document.addEventListener('click', (e) => { const t = e.target as Element; const pb = t.closest<HTMLElement>('[data-pick-branch]'); if (pb) openBranch(undefined, pb.dataset.stockFor ? byId(pb.dataset.stockFor) ?? null : null); else if (t.closest('[data-pick-area]')) openArea(); });
/** Area dropdown for forms; the visit fee shows under it once an area is picked. */
export function areaBtnHTML() {
  const a = areaOf();
  return `<svg class="ic"><use href="#i-pin"></use></svg><span class="an">${a ? aName(a) : tr('ar.pick', 'Choose your area')}</span>${a ? `<i class="fee">${money(a.fee)}</i>` : ''}<svg class="ic chv"><use href="#i-chev"></use></svg>`;
}
export function areaSelect(err?: string) {
  return `<div class="fd${err ? ' bad' : ''}"><span>${tr('ar.area', 'Area')}</span><button type="button" class="asel${areaOf() ? '' : ' ph'}" data-pick-area>${areaBtnHTML()}</button>${err ? `<em>${err}</em>` : ''}</div>`;
}
document.addEventListener('change', (e) => { const s = e.target as HTMLSelectElement; if (s.matches('[data-areasel]')) pickArea(s.value || null); });

/* ---------------- product card (shared by home, list, detail) ---------------- */
const tagKey: Record<string, [string, string]> = { best: ['tg.best', 'BEST SELLER'], rec: ['tg.rec', 'RECOMMENDED'], prem: ['tg.prem', 'PREMIUM'], new: ['tg.new', 'NEW'] };
const tagCls: Record<string, string> = { best: '', rec: 'out', prem: 'prem', new: 'out' };
const warrTxt = (m: number) => (m === 36 ? tr('w.3y', '3-year warranty') : m === 24 ? tr('w.2y', '2-year warranty') : m === 18 ? tr('w.18m', '18-month warranty') : tr('w.1y', '1-year warranty'));
/** Production month, e.g. "Oct 2026". Demo: counted back from today using `made`. */
export function prodTxt(p: Product) { const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - (p.made ?? 0)); return d.toLocaleDateString(isAr() ? 'ar-EG-u-nu-latn' : 'en-US', { month: 'short', year: 'numeric' }); }
export const originTxt = (o: string) => tr('o.' + o, '· ' + o.toUpperCase());
const carModelOf = () => findModel(mycar.get());
export function fits(p: Product): boolean | null {
  const m = carModelOf(); if (!m) return null;
  if (p.cat === 'tires') return fitSizes(mycar.get()).includes(p.size!);
  if (p.cat === 'bat') return m.bat.includes(p.id);
  return null;
}
export const stars = (n: number) => `<span class="stars" aria-label="${n} / 5">${Array.from({ length: 5 }, (_, i) => `<svg class="ic${i + 1 <= Math.round(n) ? ' on' : ''}"><use href="#i-star"></use></svg>`).join('')}</span>`;
/** Client comment 13 (as on Nahla's reference, Battireo): one switch on the card, "With your old battery", and one price that follows it. */
const tradePrice = (p: Product) => `<b>${money(shownPrice(p))}</b>${p.deal ? `<s>${money(p.list).replace(/<[^>]+>/g, '')}</s>` : ''}`;
function tradePrices(p: Product) {
  const on = oldBat.get(p.id);
  return `<label class="trs"><input type="checkbox" data-oldbat="${p.id}"${on ? ' checked' : ''}/><i></i><span>${tr('p.old', 'With your old battery')} <b>−${money(tradeOff(p))}</b></span></label><div class="pr" data-trp="${p.id}">${tradePrice(p)}</div><span class="sv">${tr('p.vat', 'inc. VAT')}</span>`;
}
/** Flip the old-battery choice of one battery: only that battery's switches and prices follow. */
document.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.matches?.('[data-oldbat]') && i.dataset.oldbat) oldBat.set(i.dataset.oldbat, i.checked); });
addEventListener('oldbatchange', (e) => {
  const id = (e as CustomEvent<string>).detail; const p = byId(id); if (!p) return; const on = oldBat.get(id);
  document.querySelectorAll<HTMLInputElement>(`[data-oldbat="${id}"]`).forEach((i) => { i.checked = on; });
  document.querySelectorAll<HTMLElement>(`[data-trp="${id}"]`).forEach((d) => { d.innerHTML = tradePrice(p); });
});
export function cardHTML(p: Product) {
  const tag = p.tag ? `<span class="bdg ${tagCls[p.tag]}">${tr(tagKey[p.tag][0], tagKey[p.tag][1])}</span>` : '';
  const off = p.deal ? `<span class="bdg deal ltr">-25%</span>` : "";
  const f = fits(p);
  const fit = f === true ? `<span class="fitchip"><svg class="ic"><use href="#i-check"></use></svg>${tr('p.fits', 'Fits')} ${esc(carName(mycar.get()!, isAr()))}</span>` : '';
  const cmp = p.cat === 'tires' || p.cat === 'bat' ? `<label class="cmp"><input type="checkbox" data-cmp="${p.id}"${compare.get().includes(p.id) ? ' checked' : ''}/><i><svg class="ic"><use href="#i-check"></use></svg></i><span>${tr('p.cmp', 'Compare')}</span></label>` : '';
  const now = sale(p);
  const facts = (p.warranty ? `<span class="fact"><svg class="ic"><use href="#i-shield"></use></svg><span>${warrTxt(p.warranty)}</span></span>` : '') + (p.made !== undefined ? `<span class="fact prd"><svg class="ic"><use href="#i-cal"></use></svg><span>${tr('p.prod', 'Production:')} ${prodTxt(p)}</span></span>` : '');
  return `<article class="pc rv" data-id="${p.id}" data-k="${p.cat}"><div class="pm"><img alt="${esc(p.brand + ' ' + p.name)}" loading="lazy" src="${p.img}"/><div class="bd">${tag}${off}</div><button class="wsh${wish.has(p.id) ? ' on' : ''}" type="button" data-wishid="${p.id}" aria-pressed="${wish.has(p.id)}" aria-label="${tr('wish', 'Save to wishlist')}"><svg class="ic"><use href="#i-heart"></use></svg></button>${cmp}</div>
<div class="pi"><span class="lab">${esc(p.brand.toUpperCase())}${p.cat === 'oil' ? '' : ` <span>${originTxt(p.origin)}</span>`}</span><h3 class="ltr"><a href="/shop/product/?id=${p.id}">${esc(p.name)}</a></h3><span class="sp ${specDir(p)}">${esc(lineSpec(p))}</span>${p.sku ? `<span class="sku">${tr('p.sku', 'SKU')} <span class="ltr">${p.sku}</span></span>` : ''}${fit}${facts ? `<span class="pfx">${facts}</span>` : ''}
${tradeOff(p) ? tradePrices(p) : `<div class="pr"><b>${money(now)}</b>${p.deal ? `<s>${money(p.list).replace(/<[^>]+>/g, '')}</s>` : ''}</div>${p.deal ? `<span class="sv">${tr('p.save', 'Save')} ${money(p.list - now)} · ${tr('p.vat', 'inc. VAT')}</span>` : `<span class="sv">${tr('p.vat', 'inc. VAT')}</span>`}`}<span class="stk${p.stock === 'low' ? ' low' : ''}">${p.stock === 'low' ? tr('p.low', 'Limited stock') : tr('p.in', 'In stock')}</span></div>
<div class="pa"><button class="btn btn-out buy" data-buy="${p.id}" type="button">${tr('p.buy', 'Buy now')}</button><button class="btn btn-out add" data-add="${p.id}" type="button"><svg class="ic"><use href="#i-cart"></use></svg><span>${tr('p.add', 'Add')}</span></button></div></article>`;
}

/* ---------------- cart UI: badge, mini cart, add/buy/compare delegation ---------------- */
let mcd: HTMLElement;
export const openMini = () => { mcd.classList.add('open'); mcd.setAttribute('aria-hidden', 'false'); lockScroll(true); };
export const closeMini = () => { if (!mcd.classList.contains('open')) return; mcd.classList.remove('open'); mcd.setAttribute('aria-hidden', 'true'); lockScroll(false); };
reg({
  'mc.empty': 'سلتك فاضية لسه', 'mc.emptyp': 'اختار إطارات أو بطارية وهنركّبها لك.', 'mc.shop': 'تسوّق الإطارات', 'mc.free1': 'ضيف إطار كمان والرابع مجانًا', 'mc.free2': 'الإطار الرابع مجانًا ✓', 'mc.rm': 'إزالة', 'added': 'اتضاف للسلة', 'view': 'شوف السلة', 'p.free': 'إطار مجاني',
  'cmp.max': 'تقدر تقارن 4 منتجات بس', 'free': 'مجانًا', 'wish.view': 'شوف المفضلة', 'wh.day': 'اليوم', 'wh.time': 'الميعاد', 'wh.pick': 'اختار', 'wh.today': 'النهارده', 'wh.tom': 'بكرة', 'n.wish': 'المفضلة',
});
export const isoDay = (d: Date) => { const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return z.toISOString().slice(0, 10); };
/** Day + time as two side-by-side selects. ds: days offered; sl: [key, startHour, EN label, AR label]. */
export function whenFields(date: string, slot: string, errSlot: string | undefined, ds: Date[], sl: [string, number, string, string][], open = '', cal = '', avail?: (day: string, k: string, h: number) => boolean, dayFull?: (day: string) => boolean) {
  const iso = isoDay, loc = isAr() ? 'ar-EG-u-nu-latn' : 'en-GB';
  const today = iso(new Date()), tom = iso(new Date(Date.now() + 864e5)), ok = new Set(ds.map(iso));
  const dlabel = (k: string) => { const d = new Date(k + 'T12:00'); const dm = d.toLocaleDateString(loc, { day: 'numeric', month: 'short' }); return k === today ? `${tr('wh.today', 'Today')} · ${dm}` : k === tom ? `${tr('wh.tom', 'Tomorrow')} · ${dm}` : `${d.toLocaleDateString(loc, { weekday: 'short' })} · ${dm}`; };
  const late = (h: number) => date === today && h <= new Date().getHours() + new Date().getMinutes() / 60 + 1;
  const cur = sl.find(([k]) => k === slot);
  const ym = cal || date.slice(0, 7), first = new Date(ym + '-01T12:00'), lastKey = iso(ds[ds.length - 1]);
  const prev = ym > ds[0].getFullYear() + '-' + String(ds[0].getMonth() + 1).padStart(2, '0'), next = ym < lastKey.slice(0, 7);
  const lead = (first.getDay() + 1) % 7, dim = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const wk = Array.from({ length: 7 }, (_, i) => new Date(2024, 0, 6 + i).toLocaleDateString(loc, { weekday: 'narrow' }));
  const cells = Array.from({ length: lead }, () => '<i></i>').join('') + Array.from({ length: dim }, (_, i) => { const k = `${ym}-${String(i + 1).padStart(2, '0')}`; return `<button type="button" class="cd${k === date ? ' on' : ''}${k === today ? ' td' : ''}" data-wday="${k}"${ok.has(k) && !(dayFull && dayFull(k)) ? '' : ' disabled'}>${i + 1}</button>`; }).join('');
  const calendar = open === 'day' ? `<div class="ddp cal" role="dialog"><div class="ch"><button type="button" class="cn" data-wcal="${prev ? 'prev' : ''}"${prev ? '' : ' disabled'} aria-label="${tr('wh.prev', 'Previous month')}"><svg class="ic flip"><use href="#i-chevl"></use></svg></button><b>${first.toLocaleDateString(loc, { month: 'long', year: 'numeric' })}</b><button type="button" class="cn" data-wcal="${next ? 'next' : ''}"${next ? '' : ' disabled'} aria-label="${tr('wh.next', 'Next month')}"><svg class="ic flip"><use href="#i-chevr"></use></svg></button></div><div class="cg cw">${wk.map((w) => `<span>${w}</span>`).join('')}</div><div class="cg">${cells}</div></div>` : '';
  const times = open === 'time' ? `<div class="ddp tl" role="listbox">${sl.map(([k, h, e, r]) => `<button type="button" role="option" class="to${slot === k ? ' on' : ''}" data-wslot="${k}"${late(h) || (avail && !avail(date, k, h)) ? ' disabled' : ''} aria-selected="${slot === k}">${isAr() ? r : e}</button>`).join('')}</div>` : '';
  const chev = '<svg class="ic chv"><use href="#i-chev"></use></svg>';
  return `<div class="two when2"><div class="fd dd${open === 'day' ? ' open' : ''}"><span>${tr('wh.day', 'Day')}</span><button type="button" class="asel" data-wdd="day" aria-expanded="${open === 'day'}"><svg class="ic"><use href="#i-cal"></use></svg><span class="an">${dlabel(date)}</span>${chev}</button>${calendar}</div>
<div class="fd dd${errSlot ? ' bad' : ''}${open === 'time' ? ' open' : ''}"><span>${tr('wh.time', 'Time')}</span><button type="button" class="asel${cur ? '' : ' ph'}" data-wdd="time" aria-expanded="${open === 'time'}"><svg class="ic"><use href="#i-clock"></use></svg><span class="an">${cur ? (isAr() ? cur[3] : cur[2]) : tr('wh.pick', 'Select')}</span>${chev}</button>${times}${errSlot ? `<em>${errSlot}</em>` : ''}</div></div>`;
}
export function paintWish() {
  const n = wish.get().length; const b = $('#wishN');
  if (b) { b.textContent = String(n); b.hidden = n === 0; }
  $$('[data-wishid]').forEach((h) => { const on = wish.has((h as HTMLElement).dataset.wishid!); h.classList.toggle('on', on); h.setAttribute('aria-pressed', String(on)); });
}
document.addEventListener('click', (e) => {
  const h = (e.target as Element).closest<HTMLElement>('[data-wishid]'); if (!h) return;
  e.preventDefault(); const on = wish.toggle(h.dataset.wishid!);
  say(on ? tr('wish.on', 'Saved to your wishlist') : tr('wish.off', 'Removed from your wishlist'), on ? { href: '/shop/wishlist/', label: tr('wish.view', 'View') } : undefined);
});
addEventListener('wishchange', paintWish);
export function paintCartUI() {
  const n = cart.count(); const b = $('#cartN');
  if (b) { b.textContent = String(n); b.hidden = n === 0; }
  if (!mcd) return;
  const t = cart.totals(); const list = $('#mcList')!;
  if (!t.lines.length) {
    list.innerHTML = `<div class="mc-empty"><svg class="ic"><use href="#i-cart"></use></svg><b>${tr('mc.empty', 'Your cart is empty')}</b><span>${tr('mc.emptyp', 'Pick tires or a battery and we will fit them for you.')}</span><a class="btn btn-brand" href="/shop/products/?c=tires">${tr('mc.shop', 'Shop tires')}</a></div>`;
    $('.mc-f', mcd)!.hidden = true; $('#mcShip')!.innerHTML = ''; return;
  }
  $('.mc-f', mcd)!.hidden = false;
  list.innerHTML = t.lines.map((l) => `<div class="mc-i" data-id="${l.p.id}"><a class="im" href="/shop/product/?id=${l.p.id}"><img alt="" src="${l.p.img}"/></a><div class="in"><span class="lab">${esc(l.p.brand.toUpperCase())}</span><a class="nm ltr" href="/shop/product/?id=${l.p.id}">${esc(lineName(l.p))}</a><span class="sp ${specDir(l.p)}">${esc(lineSpec(l.p))}</span>${l.old ? `<span class="oldt"><svg class="ic"><use href="#i-swap"></use></svg>${tr('mc.old', 'Old battery hand-in')} <b>−${money(l.trade)}</b></span>` : ''}<div class="q"><button type="button" data-q="-1" aria-label="−"><svg class="ic"><use href="#i-minus"></use></svg></button><b>${l.qty}</b><button type="button" data-q="1" aria-label="+"><svg class="ic"><use href="#i-plus"></use></svg></button><button class="rm" type="button" data-rm>${tr('mc.rm', 'Remove')}</button></div></div><div class="pz"><b>${priceOrFree(l.line)}</b>${l.freeUnits ? `<span class="fr">${l.freeUnits} × ${tr('p.free', 'free tire')}</span>` : ''}</div></div>`).join('');
  const sub = $('#mcSub')!; countTo(sub, t.total, (v) => money(v));
  // 4th tire free nudge
  const tires = t.lines.find((l) => l.p.cat === 'tires' && l.qty % 4 === 3);
  const done = t.lines.find((l) => l.freeUnits > 0);
  $('#mcShip')!.innerHTML = tires ? `<span class="nudge"><svg class="ic"><use href="#i-tag"></use></svg>${tr('mc.free1', 'Add one more tire and the 4th is free')}</span>` : done ? `<span class="nudge ok"><svg class="ic"><use href="#i-check"></use></svg>${tr('mc.free2', 'Your 4th tire is free')}</span>` : '';
}
export function addToCart(id: string, from?: Element | null, open = false) {
  cart.add(id, 1);
  fly(from ?? null, $('#cart'));
  const c = $('#cart')!; c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 320);
  if (open) openMini(); else say(tr('added', 'Added to cart'), { href: '/shop/cart/', label: tr('view', 'View cart') });
}
function initCartUI() {
  mcd = $('#mcd')!;
  $('#cart')!.addEventListener('click', () => openMini());
  $$('[data-mc-close]', mcd).forEach((b) => b.addEventListener('click', closeMini));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMini(); });
  $('#mcList')!.addEventListener('click', (e) => {
    const row = (e.target as Element).closest<HTMLElement>('.mc-i'); if (!row) return; const id = row.dataset.id!;
    const q = (e.target as Element).closest<HTMLElement>('[data-q]'); if (q) { const cur = cart.get().find((i) => i.id === id)!; cart.setQty(id, cur.qty + +q.dataset.q!); }
    if ((e.target as Element).closest('[data-rm]')) cart.remove(id);
  });
  addEventListener('cartchange', paintCartUI);
  document.addEventListener('click', (e) => {
    const t = e.target as Element;
    const add = t.closest<HTMLElement>('[data-add]'); if (add) { const card = add.closest('.pc'); addToCart(add.dataset.add!, card?.querySelector('.pm img') ?? null); card?.classList.add('added'); setTimeout(() => card?.classList.remove('added'), 1200); return; }
    const buy = t.closest<HTMLElement>('[data-buy]'); if (buy) { cart.add(buy.dataset.buy!, 1); location.href = '/shop/cart/'; }
  });
  document.addEventListener('change', (e) => {
    const i = e.target as HTMLInputElement; if (!i.dataset?.cmp) return;
    if (!compare.toggle(i.dataset.cmp)) { i.checked = false; say(tr('cmp.max', 'You can compare up to 4 products')); }
  });
  paintCartUI();
}

/* ---------------- compare tray ---------------- */
export function paintTray() {
  const tray = $('#tray') as HTMLElement | null; if (!tray) return;
  const ids = compare.get(); const n = ids.length;
  const ps = ids.map((i) => byId(i)!);
  const kind = ps.every((x) => x.cat === 'tires') ? tr('tr.tires', 'Compare tires') : ps.every((x) => x.cat === 'bat') ? tr('tr.bat', 'Compare batteries') : tr('tr.prod', 'Compare products');
  $('#trayT')!.textContent = kind;
  $('#trayS')!.textContent = isAr() ? `${n} من 4 محدد` : `${n} of 4 selected`;
  $('#traySlots')!.innerHTML = ps.map((x) => `<span class="ts"><img alt="" src="${x.img}"/><button type="button" data-rmcmp="${x.id}" aria-label="${esc(x.name)}"><svg class="ic"><use href="#i-x"></use></svg></button></span>`).join('') + (n < 4 ? '<span class="ts add" aria-hidden="true"><svg class="ic"><use href="#i-plus"></use></svg></span>' : '');
  $('#trayClear')!.textContent = tr('tr.clearall', 'Clear all');
  const go = $('#trayGo') as HTMLAnchorElement; go.textContent = `${tr('tr.go', 'Compare')} (${n})`;
  const ok = n >= 2; go.classList.toggle('dis', !ok); go.setAttribute('aria-disabled', String(!ok)); if (ok) go.href = '/shop/compare/'; else go.removeAttribute('href');
  tray.hidden = n === 0 || location.pathname.startsWith('/shop/compare');
  $$<HTMLInputElement>('[data-cmp]').forEach((i) => (i.checked = compare.get().includes(i.dataset.cmp!)));
}
function initTray() {
  $('#trayClear')!.addEventListener('click', () => compare.clear());
  $('#traySlots')!.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-rmcmp]'); if (b) compare.toggle(b.dataset.rmcmp!); });
  $('#trayGo')!.addEventListener('click', (e) => { if ((e.currentTarget as HTMLElement).classList.contains('dis')) e.preventDefault(); });
  onLang(paintTray);
  addEventListener('comparechange', paintTray);
}

/* ---------------- boot ---------------- */
export function boot() {
  toastEl = $('#toast')!;
  indexI18n();
  initHeader(); initMegaForms(); initCar(); initBranch(); initCartUI(); initTray();
  initMotion();
  let saved: string | null = null;
  try { saved = localStorage.getItem('nacita-lang'); } catch { /* ignore */ }
  if (saved === 'ar' || new URLSearchParams(location.search).get('lang') === 'ar') setLang('ar'); else { paintBranchUI(); paintTray(); paintCartUI(); paintWish(); }
  paintCarChip(); paintEgp();
  reveal();
  try { if (localStorage.getItem('nacita-flash') === 'out') { localStorage.removeItem('nacita-flash'); say(isAr() ? 'خرجت من حسابك' : 'You are signed out'); } } catch { /* ignore */ }
}
