import './plp.css';
import { $, $$, boot, reg, tr, isAr, esc, cardHTML, reveal, gsap, mycar, onLang, setTitle, money, plainMoney, openCar, countTo, makeName, modelName, applyI18n } from './shell';
import { products, sale, isNewProd, NEW_MONTHS, type Cat, type Product } from './catalog';
import { findModel, carName, fitSizes } from './cars';
import { reduce, lockScroll } from './motion';

reg({
  'pl.home': 'الرئيسية', 'pl.shop': 'المتجر', 'pl.tires': 'الإطارات', 'pl.bat': 'البطاريات', 'pl.oil': 'الزيوت والسوائل', 'pl.care': 'العناية بالعربية', 'pl.acc': 'الإكسسوارات', 'pl.all': 'كل المنتجات', 'pl.search': 'نتائج البحث',
  'pl.sub.tires': 'اشتري أونلاين وركّبها في الفرع أو في البيت.', 'pl.sub.bat': 'بطاريات أصلية بضمان، وبنركّبها لك ونفحص الشحن.', 'pl.sub.oil': 'زيوت كاسترول الأصلية، شريكنا الرسمي.', 'pl.sub.care': 'حاجات بسيطة تخلّي عربيتك دايمًا نضيفة.', 'pl.sub.acc': 'دواسات، حوامل موبايل، منفاخ كاوتش وشنطة طوارئ.', 'pl.sub.q': 'اللي لقيناه لبحثك',
  'pl.items': 'منتج', 'pl.item1': 'منتج', 'pl.sort': 'الترتيب', 's.feat': 'الأنسب', 's.pa': 'السعر: من الأقل', 's.pd': 'السعر: من الأعلى', 's.disc': 'أعلى خصم', 's.rate': 'الأعلى تقييمًا',
  'pl.filters': 'فلترة', 'pl.clear': 'مسح الكل', 'pl.show': 'اعرض', 'pl.results': 'نتيجة', 'pl.close': 'إغلاق',
  'fl.fit': 'يناسب سيارتي', 'fl.deal': 'عليه خصم', 'fl.stock': 'متاح فقط', 'fl.brand': 'الماركة', 'fl.type': 'النوع', 'fl.size': 'المقاس', 'fl.season': 'الموسم', 'fl.cap': 'السعة (Ah)', 'fl.grade': 'اللزوجة', 'fl.price': 'السعر', 'fl.upto': 'حتى',
  'ty.passenger': 'ملاكي', 'ty.suv': 'SUV و4×4', 'se.all': 'كل المواسم', 'se.summer': 'صيفي',
  'car.show': 'بنعرض ما يناسب', 'car.none': 'قولنا سيارتك ونعرض لك المناسب بس', 'car.add': 'أضف سيارتي', 'car.change': 'غيّر', 'car.all': 'اعرض الكل', 'car.size': 'المقاس', 'car.clr': 'شيل المقاس',
  'em.t': 'مفيش نتائج بالمواصفات دي', 'em.p': 'جرّب تشيل بعض الفلاتر، أو كلّمنا ونساعدك نختار.', 'em.clear': 'امسح الفلاتر', 'em.call': 'اتصل 19725',
  'hp.t': 'مش متأكد إيه المناسب لعربيتك؟', 'hp.p': 'فريقنا بيساعدك تختار المقاس الصح في دقيقة، من غير أي التزام.', 'hp.call': 'اتصل 19725', 'hp.size': 'إزاي أقرأ مقاس الإطار؟',
  'fit.note': 'لو العربية مش مضافة، المنتجات كلها بتظهر.', 'ins.t': 'قسّط مع',
  'fl.prem': 'بريميوم', 'fl.best': 'الأكثر مبيعًا', 'fl.country': 'بلد الصنع', 'fl.prod': 'الإنتاج', 'fl.pnew': 'جديد', 'fl.pold': 'قديم', 'fl.pnote': 'جديد يعني اتصنع في آخر 12 شهر', 'fl.vol': 'الحجم', 'fl.capsz': 'المقاس / السعة', 'fl.prodc': 'إنتاج',
  's.warr': 'أطول ضمان', 's.pnew': 'الإنتاج: الأحدث', 's.pold': 'الإنتاج: الأقدم',
  'or.china': 'الصين', 'or.egypt': 'مصر', 'or.turkey': 'تركيا', 'or.italy': 'إيطاليا', 'or.france': 'فرنسا', 'or.japan': 'اليابان', 'or.germany': 'ألمانيا', 'or.korea': 'كوريا', 'or.uk': 'بريطانيا', 'or.taiwan': 'تايوان',
});

const catList: Cat[] = ['tires', 'bat', 'oil', 'care', 'acc'];
const catEn: Record<Cat, string> = { tires: 'Tires', bat: 'Batteries', oil: 'Oil & fluids', care: 'Car care', acc: 'Accessories' };
const catIcon: Record<Cat, string> = { tires: 'i-tire', bat: 'i-bat', oil: 'i-drop', care: 'i-car', acc: 'i-bag' };
const subEn: Record<Cat, string> = { tires: 'Buy online and get them fitted at a branch or at home.', bat: 'Genuine batteries with warranty. We fit them and test the charging.', oil: 'Genuine Castrol oils, our official partner.', care: 'Small things that keep your car looking right.', acc: 'Mats, phone holders, inflators and emergency kits.' };
const sortEn: [string, string][] = [['feat', 'Best match'], ['pa', 'Price: low to high'], ['pd', 'Price: high to low'], ['disc', 'Biggest discount']];
const sortFit: [string, string][] = [['warr', 'Highest warranty'], ['pnew', 'Production: newest'], ['pold', 'Production: oldest']];
const sortKey: Record<string, string> = { feat: 's.feat', pa: 's.pa', pd: 's.pd', disc: 's.disc', rate: 's.rate', warr: 's.warr', pnew: 's.pnew', pold: 's.pold' };
/** Warranty and production sorts only make sense where products carry them (tires and batteries). */
const sortList = (): [string, string][] => (st.c === 'tires' || st.c === 'bat' ? [...sortEn, ...sortFit] : sortEn);
const orgEn = (o: string) => (o === 'uk' ? 'UK' : o[0].toUpperCase() + o.slice(1));
const orgName = (o: string) => tr('or.' + o, orgEn(o));

type S = { c: Cat | 'all'; q: string; brands: Set<string>; types: Set<string>; sizes: Set<string>; seasons: Set<string>; caps: Set<string>; grades: Set<string>; orgs: Set<string>; prods: Set<string>; vols: Set<string>; max: number | null; fit: boolean; deal: boolean; stock: boolean; prem: boolean; best: boolean; sort: string; size: string };
const url = new URLSearchParams(location.search);
const csv = (k: string) => new Set((url.get(k) ?? '').split(',').filter(Boolean));
const rawSize = url.get('size');
const normSize = (s: string) => { const m = s.replace(/\s/g, '').match(/^(\d{3})\/(\d{2})R?(\d{2})$/i); return m ? `${m[1]}/${m[2]} R${m[3]}` : ''; };
if (url.get('make') && url.get('model')) mycar.set({ make: url.get('make')!, model: url.get('model')!, year: url.get('year') ?? '2020' });
const st: S = {
  c: (catList.includes(url.get('c') as Cat) ? url.get('c') : url.get('deal') || url.get('q') ? 'all' : 'tires') as Cat | 'all', q: url.get('q') ?? '',
  brands: csv('brand'), types: csv('type'), sizes: csv('sz'), seasons: csv('season'), caps: csv('cap'), grades: csv('grade'), orgs: csv('org'), prods: csv('prod'), vols: csv('vol'), prem: url.get('prem') === '1', best: url.get('best') === '1',
  max: url.get('max') ? +url.get('max')! : null, fit: url.get('fit') === '1' || (!!url.get('make') && !!url.get('model')), deal: url.get('deal') === '1', stock: url.get('stock') === '1', sort: url.get('sort') ?? 'feat', size: rawSize ? normSize(rawSize) : '',
};

function sync() {
  const q = new URLSearchParams();
  if (st.c !== 'all') q.set('c', st.c);
  if (st.q) q.set('q', st.q);
  if (st.brands.size) q.set('brand', [...st.brands].join(',')); if (st.types.size) q.set('type', [...st.types].join(','));
  if (st.sizes.size) q.set('sz', [...st.sizes].join(',')); if (st.seasons.size) q.set('season', [...st.seasons].join(','));
  if (st.caps.size) q.set('cap', [...st.caps].join(',')); if (st.grades.size) q.set('grade', [...st.grades].join(','));
  if (st.orgs.size) q.set('org', [...st.orgs].join(',')); if (st.prods.size) q.set('prod', [...st.prods].join(',')); if (st.vols.size) q.set('vol', [...st.vols].join(','));
  if (st.prem) q.set('prem', '1'); if (st.best) q.set('best', '1');
  if (st.max) q.set('max', String(st.max)); if (st.fit) q.set('fit', '1'); if (st.deal) q.set('deal', '1'); if (st.stock) q.set('stock', '1');
  if (st.sort !== 'feat') q.set('sort', st.sort); if (st.size) q.set('size', st.size.replace(/\s/g, ''));
  history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
}

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9؀-ۿ/]+/g, '');
function matchQ(p: Product, q: string) {
  if (!q) return true;
  const digits = q.match(/(\d{3})\D*(\d{2})\D*r?(\d{2})/i);
  if (digits && p.size) return p.size === `${digits[1]}/${digits[2]} R${digits[3]}`;
  return q.toLowerCase().split(/\s+/).every((t) => norm(p.brand + p.name + p.spec + (p.size ?? '') + (p.code ?? '') + catEn[p.cat]).includes(norm(t)));
}
function base(skip?: string) {
  const m = findModel(mycar.get());
  return products.filter((p) => {
    if (st.c !== 'all' && p.cat !== st.c) return false;
    if (!matchQ(p, st.q)) return false;
    if (st.deal && !p.deal) return false;
    if (st.stock && p.stock !== 'in') return false;
    if (st.prem && p.tag !== 'prem') return false;
    if (st.best && p.tag !== 'best') return false;
    if (st.max && sale(p) > st.max) return false;
    if (st.size && p.size !== st.size) return false;
    if (skip !== 'brand' && st.brands.size && !st.brands.has(p.brand)) return false;
    if (skip !== 'type' && st.types.size && !(p.type && st.types.has(p.type))) return false;
    if (skip !== 'sz' && st.sizes.size && !(p.size && st.sizes.has(p.size))) return false;
    if (skip !== 'season' && st.seasons.size && !(p.season && st.seasons.has(p.season))) return false;
    if (skip !== 'cap' && st.caps.size && !(p.ah && st.caps.has(String(p.ah)))) return false;
    if (skip !== 'grade' && st.grades.size && !(p.grade && st.grades.has(p.grade))) return false;
    if (skip !== 'org' && st.orgs.size && !st.orgs.has(p.origin)) return false;
    if (skip !== 'prod' && st.prods.size && !(p.made !== undefined && st.prods.has(isNewProd(p) ? 'new' : 'old'))) return false;
    if (skip !== 'vol' && st.vols.size && !(p.vol && st.vols.has(p.vol))) return false;
    if (st.fit && m && (p.cat === 'tires' || p.cat === 'bat')) { if (p.cat === 'tires' ? !fitSizes(mycar.get()).includes(p.size!) : !m.bat.includes(p.id)) return false; }
    return true;
  });
}
const sorters: Record<string, (a: Product, b: Product) => number> = {
  feat: (a, b) => (b.tag === 'best' ? 1 : 0) - (a.tag === 'best' ? 1 : 0) || b.reviews - a.reviews,
  pa: (a, b) => sale(a) - sale(b), pd: (a, b) => sale(b) - sale(a),
  disc: (a, b) => (b.deal ? b.list - sale(b) : 0) - (a.deal ? a.list - sale(a) : 0), rate: (a, b) => b.rating - a.rating,
  warr: (a, b) => b.warranty - a.warranty || sorters.feat(a, b),
  pnew: (a, b) => (a.made ?? 1e3) - (b.made ?? 1e3), pold: (a, b) => (b.made ?? -1) - (a.made ?? -1),
};

/* ---------- header ---------- */
const catLabel = (c: Cat | 'all') => (c === 'all' ? tr('pl.all', 'All products') : tr('pl.' + c, catEn[c]));
function renderTop() {
  const L = catLabel(st.c);
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('pl.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><a href="/shop/products/?c=tires">${tr('pl.shop', 'Shop')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${st.q ? tr('pl.search', 'Search results') : L}</span>`;
  const n = base().length;
  const car = mycar.get(); const canFit = st.c === 'tires' || st.c === 'bat';
  let banner = '';
  if (st.size && st.c === 'tires') banner = `<div class="carbar"><svg class="ic"><use href="#i-tire"></use></svg><span>${tr('car.size', 'Size')} <b class="ltr">${esc(st.size)}</b></span><button type="button" data-act="nosize">${tr('car.clr', 'Clear size')}</button></div>`;
  else if (canFit && car) banner = `<div class="carbar on"><svg class="ic"><use href="#i-car"></use></svg><span>${st.fit ? tr('car.show', 'Showing what fits') : ''} <b>${esc(carName(car, isAr()))}</b></span><button type="button" data-act="chcar">${tr('car.change', 'Change')}</button>${st.fit ? `<button type="button" data-act="nofit">${tr('car.all', 'Show all')}</button>` : `<button type="button" data-act="fit">${tr('fl.fit', 'Fits my car')}</button>`}</div>`;
  else if (canFit) banner = `<div class="carbar"><svg class="ic"><use href="#i-car"></use></svg><span>${tr('car.none', 'Tell us your car and we show only what fits')}</span><button class="go" type="button" data-act="chcar">${tr('car.add', 'Add my car')}</button></div>`;
  const sub = st.q ? `${tr('pl.sub.q', 'What we found for')} “${esc(st.q)}”` : st.c === 'all' ? '' : tr('pl.sub.' + st.c, subEn[st.c as Cat]);
  $('#plpH')!.innerHTML = `<div><h1 class="h2">${st.q ? tr('pl.search', 'Search results') : L}</h1><p class="sub">${sub}</p></div>${banner}`;
  const row = $('#catRow')!;
  row.innerHTML = catList.map((c) => `<button class="ptab${st.c === c ? ' on' : ''}" role="tab" aria-selected="${st.c === c}" data-cat="${c}" type="button"><svg class="ic"><use href="#${catIcon[c]}"></use></svg>${tr('pl.' + c, catEn[c])}<small>${products.filter((p) => p.cat === c && matchQ(p, st.q)).length}</small></button>`).join('');
  setTitle(`${L} — NACITA AutoCare Shop`, `${L} — متجر ناسيتا أوتو كير`);
}

/* ---------- filters ---------- */
const cb = (key: string, val: string, label: string, n: number, on: boolean, cls = '') => `<label class="cb"><input type="checkbox" data-f="${key}" value="${esc(val)}"${on ? ' checked' : ''}/><i><svg class="ic"><use href="#i-check"></use></svg></i><span class="${cls}">${label}</span><small>${n}</small></label>`;
const group = (title: string, inner: string, open = true) => `<details class="fg"${open ? ' open' : ''}><summary>${title}<svg class="ic"><use href="#i-chev"></use></svg></summary><div class="fgb">${inner}</div></details>`;
const facet = (skip: string, get: (p: Product) => string | undefined) => { const m = new Map<string, number>(); base(skip).forEach((p) => { const v = get(p); if (v) m.set(v, (m.get(v) ?? 0) + 1); }); return m; };
function renderAside(count: number) {
  const car = mycar.get(); const canFit = (st.c === 'tires' || st.c === 'bat') && !!car;
  const sw = (id: string, label: string, on: boolean) => `<label class="sw"><span>${label}</span><input type="checkbox" data-t="${id}"${on ? ' checked' : ''}/><i></i></label>`;
  let h = `<div class="as-h"><b>${tr('pl.filters', 'Filters')}</b><button type="button" class="clr" data-act="clear">${tr('pl.clear', 'Clear all')}</button><button type="button" class="x" data-act="close" aria-label="${tr('pl.close', 'Close')}"><svg class="ic"><use href="#i-x"></use></svg></button></div><div class="as-b">`;
  const inCat = products.filter((p) => (st.c === 'all' || p.cat === st.c) && matchQ(p, st.q));
  const hasTag = (t: string) => inCat.some((p) => p.tag === t);
  h += `<div class="sws">${canFit ? sw('fit', tr('fl.fit', 'Fits my car'), st.fit) : ''}${sw('deal', tr('fl.deal', 'On offer'), st.deal)}${sw('stock', tr('fl.stock', 'In stock only'), st.stock)}${hasTag('prem') || st.prem ? sw('prem', tr('fl.prem', 'Premium'), st.prem) : ''}${hasTag('best') || st.best ? sw('best', tr('fl.best', 'Best selling'), st.best) : ''}</div>`;
  const brands = facet('brand', (p) => p.brand);
  if (brands.size > 1 || (st.c === 'oil' && brands.size)) h += group(tr('fl.brand', 'Brand'), [...brands].sort().map(([b, n]) => cb('brand', b, esc(b), n, st.brands.has(b))).join(''));
  if (st.c !== 'oil') { const og = facet('org', (p) => p.origin); if (og.size > 1) h += group(tr('fl.country', 'Country'), [...og].sort((a, b) => orgName(a[0]).localeCompare(orgName(b[0]))).map(([o, n]) => cb('org', o, orgName(o), n, st.orgs.has(o))).join('')); }
  if (st.c === 'tires' || st.c === 'bat') { const pr = facet('prod', (p) => (p.made === undefined ? undefined : isNewProd(p) ? 'new' : 'old')); if (pr.size) h += group(tr('fl.prod', 'Production'), (['new', 'old'] as const).filter((k) => pr.has(k)).map((k) => cb('prod', k, k === 'new' ? tr('fl.pnew', 'New') : tr('fl.pold', 'Old'), pr.get(k)!, st.prods.has(k))).join('') + `<p class="fnote">${isAr() ? tr('fl.pnote', '') : `New means made in the last ${NEW_MONTHS} months`}</p>`); }
  if (st.c === 'tires') {
    const tp = facet('type', (p) => p.type); if (tp.size > 1) h += group(tr('fl.type', 'Type'), [...tp].map(([t, n]) => cb('type', t, tr('ty.' + t, t === 'suv' ? 'SUV & 4x4' : 'Passenger'), n, st.types.has(t))).join(''));
    const sz = facet('sz', (p) => p.size); h += group(tr('fl.size', 'Size'), `<div class="szg">${[...sz].sort().map(([s, n]) => `<label class="pill"><input type="checkbox" data-f="sz" value="${s}"${st.sizes.has(s) ? ' checked' : ''}/><span class="ltr">${s}<small>${n}</small></span></label>`).join('')}</div>`);
    const se = facet('season', (p) => p.season); if (se.size > 1) h += group(tr('fl.season', 'Season'), [...se].map(([s, n]) => cb('season', s, tr('se.' + s, s === 'all' ? 'All-season' : 'Summer'), n, st.seasons.has(s))).join(''), false);
  }
  if (st.c === 'bat') { const cp = facet('cap', (p) => (p.ah ? String(p.ah) : undefined)); h += group(tr('fl.capsz', 'Size / Capacity'), [...cp].sort((a, b) => +a[0] - +b[0]).map(([c, n]) => cb('cap', c, `<span class="ltr">${c} Ah</span>`, n, st.caps.has(c))).join('')); }
  if (st.c === 'oil') { const vl = facet('vol', (p) => p.vol); h += group(tr('fl.vol', 'Size'), [...vl].sort((a, b) => parseFloat(a[0]) - parseFloat(b[0])).map(([v, n]) => cb('vol', v, `<span class="ltr">${v}</span>`, n, st.vols.has(v))).join('')); }
  if (st.c === 'oil') { const g = facet('grade', (p) => p.grade); h += group(tr('fl.grade', 'Viscosity'), [...g].map(([c, n]) => cb('grade', c, `<span class="ltr">${c}</span>`, n, st.grades.has(c))).join('')); }
  const all = base('price' as string); const prices = all.map(sale); const hi = Math.ceil((Math.max(...(prices.length ? prices : [1000]), 1000)) / 100) * 100, lo = 0;
  h += group(tr('fl.price', 'Price'), `<div class="rng"><input type="range" id="max" min="${lo}" max="${hi}" step="50" value="${st.max ?? hi}" aria-label="${tr('fl.price', 'Price')}"/><div class="rv2"><span>${tr('fl.upto', 'Up to')}</span><b id="maxv">${money(st.max ?? hi)}</b></div></div>`);
  h += `</div><div class="as-f"><button class="btn btn-brand" type="button" data-act="close"><span id="asN">${tr('pl.show', 'Show')} ${count}</span></button></div>`;
  const a = $('#aside')!; const open = a.classList.contains('open'); const sc = $('.as-b', a)?.scrollTop ?? 0;
  const op = $$('details', a).map((d) => (d as HTMLDetailsElement).open);
  a.innerHTML = h; if (open) a.classList.add('open');
  if (op.length === $$('details', a).length) $$('details', a).forEach((d, i) => ((d as HTMLDetailsElement).open = op[i]));
  const b = $('.as-b', a); if (b) b.scrollTop = sc;
}

/* ---------- results ---------- */
let first = true, lastKey = '';
function render(animate = true) {
  if (!sortList().some(([k]) => k === st.sort)) st.sort = 'feat';
  const list = base().sort(sorters[st.sort]);
  renderTop();
  renderAside(list.length);
  const bar = $('#bar')!;
  bar.innerHTML = `<button class="btn btn-out sm fbtn" type="button" data-act="open"><svg class="ic"><use href="#i-filter"></use></svg>${tr('pl.filters', 'Filters')}${activeCount() ? `<span class="n">${activeCount()}</span>` : ''}</button><span class="cnt"><b id="cntN">${list.length}</b> ${tr('pl.items', 'products')}</span><span class="sp"></span><label class="srt"><span>${tr('pl.sort', 'Sort')}</span><select id="sort">${sortList().map(([k, e]) => `<option value="${k}"${st.sort === k ? ' selected' : ''}>${tr(sortKey[k], e)}</option>`).join('')}</select><svg class="ic"><use href="#i-chev"></use></svg></label>`;
  // active chips
  const chips: string[] = [];
  const add = (k: string, v: string, label: string) => chips.push(`<button class="ac" type="button" data-rm="${k}|${esc(v)}">${label}<svg class="ic"><use href="#i-x"></use></svg></button>`);
  st.brands.forEach((v) => add('brand', v, esc(v))); st.types.forEach((v) => add('type', v, tr('ty.' + v, v))); st.sizes.forEach((v) => add('sz', v, `<span class="ltr">${v}</span>`)); st.seasons.forEach((v) => add('season', v, tr('se.' + v, v))); st.caps.forEach((v) => add('cap', v, `<span class="ltr">${v} Ah</span>`)); st.grades.forEach((v) => add('grade', v, `<span class="ltr">${v}</span>`));
  st.orgs.forEach((v) => add('org', v, orgName(v))); st.prods.forEach((v) => add('prod', v, `${tr('fl.prodc', 'Production')} ${v === 'new' ? tr('fl.pnew', 'New') : tr('fl.pold', 'Old')}`)); st.vols.forEach((v) => add('vol', v, `<span class="ltr">${v}</span>`));
  if (st.max) add('max', '', `${tr('fl.upto', 'Up to')} ${money(st.max)}`); if (st.deal) add('deal', '', tr('fl.deal', 'On offer')); if (st.stock) add('stock', '', tr('fl.stock', 'In stock only')); if (st.prem) add('prem', '', tr('fl.prem', 'Premium')); if (st.best) add('best', '', tr('fl.best', 'Best selling'));
  $('#active')!.innerHTML = chips.length ? chips.join('') + `<button class="clr" type="button" data-act="clear">${tr('pl.clear', 'Clear all')}</button>` : '';
  const grid = $('#grid')!, empty = $('#empty')!;
  grid.innerHTML = list.map((p) => cardHTML(p)).join('');
  empty.hidden = list.length > 0; grid.hidden = list.length === 0;
  if (!list.length) empty.innerHTML = `<svg class="ic"><use href="#i-search"></use></svg><h3>${tr('em.t', 'Nothing matches those filters')}</h3><p>${tr('em.p', 'Try removing a filter, or call us and we will help you choose.')}</p><div><button class="btn btn-brand" type="button" data-act="clear">${tr('em.clear', 'Clear filters')}</button><a class="btn btn-out" href="tel:19725">${tr('em.call', 'Call 19725')}</a></div>`;
  const key = JSON.stringify([st.c, st.q, [...st.brands], [...st.types], [...st.sizes], [...st.orgs], [...st.prods], [...st.vols], [...st.caps], [...st.grades], [...st.seasons], st.sort, st.fit, st.deal, st.stock, st.prem, st.best, st.max]);
  const changed = key !== lastKey; lastKey = key;
  $$('.rv', grid).forEach((e) => e.classList.add('in'));
  if (!reduce && animate && changed && !first) gsap.fromTo($$('.pc', grid), { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'expo.out', stagger: 0.04, clearProps: 'transform,opacity' });
  else if (first) { $$('.pc', grid).forEach((e) => e.classList.remove('in')); reveal('.pc', grid); }
  first = false;
  renderHelp(); applyI18n($('#plpHelp')!); sync();
}
function activeCount() { return st.brands.size + st.types.size + st.sizes.size + st.seasons.size + st.caps.size + st.grades.size + st.orgs.size + st.prods.size + st.vols.size + (st.max ? 1 : 0) + (st.deal ? 1 : 0) + (st.stock ? 1 : 0) + (st.prem ? 1 : 0) + (st.best ? 1 : 0) + (st.fit ? 1 : 0); }
function renderHelp() {
  $('#plpHelp')!.innerHTML = `<div class="hp"><div><h3>${tr('hp.t', 'Not sure what fits your car?')}</h3><p>${tr('hp.p', 'Our team helps you pick the right size in a minute. No pressure.')}</p></div><div class="hpa"><a class="btn btn-dark" href="tel:19725"><svg class="ic"><use href="#i-phone"></use></svg>${tr('hp.call', 'Call 19725')}</a><a class="tlink" href="/shop/help/#size"><span>${tr('hp.size', 'How do I read a tire size?')}</span><svg class="ic flip"><use href="#i-chevr"></use></svg></a></div></div>`;
}

/* ---------- events ---------- */
const setOf = (k: string) => ({ brand: st.brands, type: st.types, sz: st.sizes, season: st.seasons, cap: st.caps, grade: st.grades, org: st.orgs, prod: st.prods, vol: st.vols } as Record<string, Set<string>>)[k];
function clearAll() { st.brands.clear(); st.types.clear(); st.sizes.clear(); st.seasons.clear(); st.caps.clear(); st.grades.clear(); st.orgs.clear(); st.prods.clear(); st.vols.clear(); st.max = null; st.deal = false; st.stock = false; st.prem = false; st.best = false; st.fit = false; st.size = ''; st.q = ''; }
document.addEventListener('change', (e) => {
  const t = e.target as HTMLInputElement;
  if (t.dataset.f) { const s = setOf(t.dataset.f); t.checked ? s.add(t.value) : s.delete(t.value); render(); }
  else if (t.dataset.t) { (st as unknown as Record<string, boolean>)[t.dataset.t] = t.checked; render(); }
  else if (t.id === 'sort') { st.sort = t.value; render(); }
});
document.addEventListener('input', (e) => {
  const t = e.target as HTMLInputElement; if (t.id !== 'max') return;
  const hi = +t.max; st.max = +t.value >= hi ? null : +t.value; $('#maxv')!.innerHTML = money(+t.value);
  const pct = (+t.value / hi) * 100; t.style.setProperty('--p', pct + '%');
  clearTimeout(rngT); rngT = window.setTimeout(() => { const keep = t.value; render(); const n = $<HTMLInputElement>('#max'); if (n) { n.value = keep; n.focus(); n.style.setProperty('--p', pct + '%'); } }, 160);
});
let rngT: number | undefined;
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const c = t.closest<HTMLElement>('[data-cat]'); if (c) { st.c = c.dataset.cat as Cat; st.brands.clear(); st.types.clear(); st.sizes.clear(); st.seasons.clear(); st.caps.clear(); st.grades.clear(); st.orgs.clear(); st.prods.clear(); st.vols.clear(); st.prem = false; st.best = false; st.size = ''; st.fit = false; render(); return; }
  const rm = t.closest<HTMLElement>('[data-rm]'); if (rm) { const [k, v] = rm.dataset.rm!.split('|'); if (k === 'max') st.max = null; else if (k === 'deal') st.deal = false; else if (k === 'stock') st.stock = false; else if (k === 'prem') st.prem = false; else if (k === 'best') st.best = false; else setOf(k).delete(v); render(); return; }
  const a = t.closest<HTMLElement>('[data-act]'); if (!a) return;
  const act = a.dataset.act;
  if (act === 'clear') { clearAll(); render(); }
  else if (act === 'open') { $('#aside')!.classList.add('open'); lockScroll(true); }
  else if (act === 'close') { if ($('#aside')!.classList.contains('open')) { $('#aside')!.classList.remove('open'); lockScroll(false); } }
  else if (act === 'chcar') openCar();
  else if (act === 'fit') { st.fit = true; render(); } else if (act === 'nofit') { st.fit = false; render(); }
  else if (act === 'nosize') { st.size = ''; render(); }
});
addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#aside')!.classList.contains('open')) { $('#aside')!.classList.remove('open'); lockScroll(false); } });
addEventListener('carchange', () => { const c = mycar.get(); if (!c) st.fit = false; render(false); });
onLang(() => render(false));
void makeName; void modelName; void plainMoney; void countTo;

boot();
render();
