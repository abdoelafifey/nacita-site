import './cart.css';
import './compare.css';
import { $, $$, boot, reg, tr, isAr, esc, gsap, onLang, setTitle, money, compare, cart, originTxt, addToCart } from './shell';
import { byId, sale, type Cat, type Product } from './catalog';
import { reduce } from './motion';

reg({
  'cp.home': 'الرئيسية', 'cp.crumb': 'المقارنة', 'cp.h': 'قارن بين المنتجات', 'cp.p': 'اختار لحد 4 منتجات وشوف الفروق جنب بعض.',
  'cp.diff': 'اظهر الفروق بس', 'cp.clear': 'مسح الكل', 'cp.rm': 'شيل', 'cp.empty': 'مفيش حاجة للمقارنة لسه', 'cp.emptyp': 'علّم على «قارن» في أي منتج ويظهر هنا.', 'cp.shop': 'تسوّق الإطارات',
  'cp.tires': 'الإطارات', 'cp.bat': 'البطاريات', 'cp.price': 'السعر', 'cp.rating': 'التقييم', 'cp.stock': 'التوفر', 'cp.in': 'متاح', 'cp.low': 'كمية محدودة', 'cp.add': 'أضف للسلة', 'cp.view': 'التفاصيل', 'cp.best': 'الأقل سعرًا',
  'sp.size': 'المقاس', 'sp.load': 'مؤشر الحمولة', 'sp.speed': 'رمز السرعة', 'sp.type': 'النوع', 'sp.season': 'الموسم', 'sp.brand': 'الماركة', 'sp.origin': 'بلد الصنع', 'sp.warranty': 'الضمان', 'sp.ah': 'السعة', 'sp.cca': 'تيار البدء البارد', 'sp.code': 'الكود', 'sp.m': 'شهر',
  'or.china': 'الصين', 'or.egypt': 'مصر', 'or.turkey': 'تركيا', 'or.italy': 'إيطاليا', 'or.france': 'فرنسا', 'or.japan': 'اليابان', 'or.germany': 'ألمانيا', 'or.korea': 'كوريا', 'or.uk': 'بريطانيا', 'or.taiwan': 'تايوان',
  'sp.passenger': 'ملاكي', 'sp.suv': 'SUV و4×4', 'sp.all': 'كل المواسم', 'sp.summer': 'صيفي',
});
let diff = false, cat: Cat = 'tires';
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const SEASON: Record<string, string> = { all: 'All season', summer: 'Summer', winter: 'Winter' };
const TYPE: Record<string, string> = { passenger: 'Passenger', suv: 'SUV & 4×4' };
const org = (p: Product) => tr('or.' + p.origin, cap(p.origin));
function rows(c: Cat, ps: Product[]): [string, string[], boolean][] {
  const r: [string, (p: Product) => string][] = [[tr('cp.price', 'Price'), (p) => money(sale(p))], [tr('sp.brand', 'Brand'), (p) => esc(p.brand)], [tr('sp.origin', 'Made in'), org]];
  if (c === 'tires') r.push([tr('sp.size', 'Size'), (p) => `<span class="ltr">${p.size}</span>`], [tr('sp.load', 'Load index'), (p) => `<span class="ltr">${p.load}</span>`], [tr('sp.speed', 'Speed rating'), (p) => `<span class="ltr">${p.speed}</span>`], [tr('sp.type', 'Type'), (p) => tr('sp.' + p.type, TYPE[p.type!] ?? cap(p.type!))], [tr('sp.season', 'Season'), (p) => tr('sp.' + p.season, SEASON[p.season!] ?? cap(p.season!))]);
  if (c === 'bat') r.push([tr('sp.ah', 'Capacity'), (p) => `<span class="ltr">${p.ah} Ah</span>`], [tr('sp.cca', 'Cold cranking'), (p) => `<span class="ltr">${p.cca} A</span>`], [tr('sp.code', 'Code'), (p) => `<span class="ltr">${esc(p.code ?? '')}</span>`]);
  r.push([tr('sp.warranty', 'Warranty'), (p) => (p.warranty ? `${p.warranty} ${tr('sp.m', 'months')}` : '—')], [tr('cp.stock', 'Availability'), (p) => (p.stock === 'low' ? tr('cp.low', 'Limited stock') : tr('cp.in', 'In stock'))]);
  return r.map(([l, g]) => { const v = ps.map(g); return [l, v, new Set(v).size > 1]; });
}
function render() {
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('cp.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('cp.crumb', 'Compare')}</span>`;
  setTitle('Compare — NACITA AutoCare', 'المقارنة — ناسيتا أوتو كير');
  const all = compare.get().map((i) => byId(i)!);
  const cats = (['tires', 'bat'] as Cat[]).filter((c) => all.some((p) => p.cat === c));
  if (!cats.includes(cat) && cats.length) cat = cats[0];
  const root = $('#cm')!;
  if (!all.length) { root.innerHTML = `<div class="empty"><svg class="ic"><use href="#i-grid"></use></svg><h1>${tr('cp.empty', 'Nothing to compare yet')}</h1><p>${tr('cp.emptyp', 'Tick Compare on any product and it shows up here.')}</p><div><a class="btn btn-brand" href="/shop/products/?c=tires">${tr('cp.shop', 'Shop tires')}</a></div></div>`; return; }
  const ps = all.filter((p) => p.cat === cat); const cheapest = Math.min(...ps.map(sale));
  const rs = rows(cat, ps).filter((r) => !diff || r[2]);
  root.innerHTML = `<div class="cm-h"><h1 class="h2">${tr('cp.h', 'Compare products')}</h1><p>${tr('cp.p', 'Pick up to 4 and see the differences side by side.')}</p></div><div class="cm-bar">${cats.length > 1 ? `<div class="ptabs">${cats.map((c) => `<button class="ptab${cat === c ? ' on' : ''}" type="button" data-cat="${c}">${tr('cp.' + c, c === 'tires' ? 'Tires' : 'Batteries')}</button>`).join('')}</div>` : ''}<label class="sw"><span>${tr('cp.diff', 'Show differences only')}</span><input type="checkbox" id="diff"${diff ? ' checked' : ''}/><i></i></label><button class="clr" type="button" data-clear>${tr('cp.clear', 'Clear all')}</button></div>
<div class="tbl" style="--n:${ps.length}"><div class="cols"><div class="lbl"></div>${ps.map((p) => `<div class="col"><button class="rm" type="button" data-rm="${p.id}" aria-label="${tr('cp.rm', 'Remove')}"><svg class="ic"><use href="#i-x"></use></svg></button><a class="im" href="/shop/product/?id=${p.id}"><img alt="" src="${p.img}"/></a><span class="lab">${esc(p.brand.toUpperCase())} ${originTxt(p.origin)}</span><a class="nm ltr" href="/shop/product/?id=${p.id}">${esc(p.name)}</a><span class="sp ltr">${esc(p.spec)}</span>${ps.length > 1 && sale(p) === cheapest ? `<span class="bdg">${tr('cp.best', 'Lowest price')}</span>` : ''}<button class="btn btn-brand sm" type="button" data-add="${p.id}"><svg class="ic"><use href="#i-cart"></use></svg>${tr('cp.add', 'Add to cart')}</button></div>`).join('')}</div>
${rs.map(([l, v, d]) => `<div class="row${d ? ' d' : ''}"><div class="lbl">${l}</div>${v.map((x) => `<div class="cv">${x}</div>`).join('')}</div>`).join('')}</div>`;
  if (!reduce) gsap.from('.col, .row', { y: 18, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: 0.03, clearProps: 'all' });
}
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const c = t.closest<HTMLElement>('[data-cat]'); if (c) { cat = c.dataset.cat as Cat; render(); return; }
  const r = t.closest<HTMLElement>('[data-rm]'); if (r) { compare.toggle(r.dataset.rm!); return; }
  if (t.closest('[data-clear]')) compare.clear();
});
document.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.id === 'diff') { diff = i.checked; render(); } });
addEventListener('comparechange', render); onLang(render);
void cart; void addToCart; void isAr; void $$;
boot(); document.body.classList.add('is-compare');
render();
