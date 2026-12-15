import './cart.css';
import './compare.css';
import { $, $$, boot, reg, tr, isAr, esc, gsap, onLang, setTitle, money, compare, cart, oldBat, originTxt, addToCart, mycar, openCar, fits, prodTxt, branchIdx, branchLabel, stockAt, lineSpec, specDir } from './shell';
import { byId, sale, withOld, tradeOff, SPEED_KMH, LOAD_KG, type Cat, type Product } from './catalog';
import { carName } from './cars';
import { reduce } from './motion';

reg({
  'cp.home': 'الرئيسية', 'cp.crumb': 'المقارنة', 'cp.h': 'قارن بين المنتجات', 'cp.p': 'اختار لحد 4 منتجات وشوف الفروق جنب بعض.',
  'cp.diff': 'اظهر الفروق بس', 'cp.clear': 'مسح الكل', 'cp.rm': 'شيل', 'cp.empty': 'مفيش حاجة للمقارنة لسه', 'cp.emptyp': 'علّم على «قارن» في أي منتج ويظهر هنا.', 'cp.shop': 'تسوّق الإطارات',
  'cp.tires': 'الإطارات', 'cp.bat': 'البطاريات', 'cp.price': 'السعر', 'cp.rating': 'التقييم', 'cp.stock': 'التوفر', 'cp.in': 'متاح', 'cp.low': 'كمية محدودة', 'cp.add': 'أضف للسلة', 'cp.view': 'التفاصيل', 'cp.best': 'الأقل سعرًا',
  'sp.size': 'المقاس', 'sp.load': 'مؤشر الحمولة', 'sp.speed': 'رمز السرعة', 'sp.type': 'النوع', 'sp.season': 'الموسم', 'sp.brand': 'الماركة', 'sp.origin': 'بلد الصنع', 'sp.warranty': 'الضمان', 'sp.ah': 'السعة', 'sp.cca': 'تيار البدء البارد', 'sp.code': 'الكود', 'sp.m': 'شهر',
  'or.china': 'الصين', 'or.egypt': 'مصر', 'or.turkey': 'تركيا', 'or.italy': 'إيطاليا', 'or.france': 'فرنسا', 'or.japan': 'اليابان', 'or.germany': 'ألمانيا', 'or.korea': 'كوريا', 'or.uk': 'بريطانيا', 'or.taiwan': 'تايوان',
  'sp.passenger': 'ملاكي', 'sp.suv': 'SUV و4×4', 'sp.all': 'كل المواسم', 'sp.summer': 'صيفي',
  'cp.carry': 'أقصى حمولة للإطار', 'cp.top': 'أقصى سرعة', 'cp.kg': 'كجم', 'cp.kmh': 'كم/س', 'cp.upto': 'لحد', 'cp.loadi': 'مؤشر الحمولة', 'cp.speedi': 'رمز السرعة',
  'cp.batsz': 'مقاس البطارية', 'cp.batszp': 'نفس الكود المكتوب على بطاريتك الحالية',
  'cp.prod': 'تاريخ الإنتاج', 'cp.mo': 'القسط الشهري', 'cp.from': 'من', 'cp.permo': '/ الشهر', 'cp.mop': 'على 12 شهر · تقدير قبل الرسوم',
  'cp.fit': 'مناسب لعربيتي', 'cp.fitask': 'أضف عربيتك ونقولك أنهي واحد مناسب لها.', 'cp.addcar': 'أضف سيارتي', 'cp.fityes': 'مناسب', 'cp.fitno': 'مش مناسب',
  'cp.old': 'مع بطاريتك القديمة', 'cp.oldp': 'تسليم البطارية القديمة', 'cp.noold': 'من غير تسليم القديمة', 'cp.oldin': 'متخصومة من السعر', 'cp.oldout': 'مقفولة',
  'cp.avail': 'التوفر', 'cp.at': 'متاح في', 'cp.pickb': 'اختار فرعك', 'cp.chg': 'غيّر الفرع', 'cp.out': 'خلص من الفرع ده',
});
let diff = false, cat: Cat = 'tires';
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);
const SEASON: Record<string, string> = { all: 'All season', summer: 'Summer', winter: 'Winter' };
const TYPE: Record<string, string> = { passenger: 'Passenger', suv: 'SUV & 4×4' };
const org = (p: Product) => tr('or.' + p.origin, cap(p.origin));
type Row = { l: string; v: string[]; d: boolean; span?: string; keep?: boolean };
const SEASON_AR = (p: Product) => tr('sp.' + p.season, SEASON[p.season!] ?? cap(p.season!));
/** Client comment 27: tire codes shown in plain words, the code stays small under the value (same as the product page). */
const kgTxt = (p: Product) => { const k = LOAD_KG[p.load!]; return `<span class="cvv"><b>${k ? (isAr() ? `${k} ${tr('cp.kg', 'kg')}` : `<span class="ltr">${k} kg</span>`) : '—'}</b><small>${tr('cp.loadi', 'Load index')} <span class="ltr">${p.load}</span></small></span>`; };
const kmhTxt = (p: Product) => { const k = SPEED_KMH[p.speed!]; return `<span class="cvv"><b>${k ? (isAr() ? `${tr('cp.upto', 'up to')} ${k} ${tr('cp.kmh', 'km/h')}` : `<span class="ltr">up to ${k} km/h</span>`) : '—'}</b><small>${tr('cp.speedi', 'Speed rating')} <span class="ltr">${p.speed}</span></small></span>`; };
const batSz = (p: Product) => `<span class="cvv"><b class="ltr">${esc(p.code ?? '')}</b><small>${tr('cp.batszp', 'Same code as on your current battery')}</small></span>`;
/** Client comment 28: monthly installment, same "from" figure as the product page (12 months). */
/** Client comment 13: a battery's price follows the old-battery switch. */
const priceOf = (p: Product) => (oldBat.get() ? withOld(p) : sale(p));
const moTxt = (p: Product) => `<span class="cvv"><b>${tr('cp.from', 'From')} ${money(Math.ceil(priceOf(p) / 12))} ${tr('cp.permo', '/ month')}</b><small>${tr('cp.mop', 'Over 12 months · estimate before fees')}</small></span>`;
const stockTxt = (s: 'in' | 'low' | 'out') => s === 'out' ? `<span class="cst out">${tr('cp.out', 'Out at this branch')}</span>` : `<span class="cst${s === 'low' ? ' low' : ''}">${s === 'low' ? tr('cp.low', 'Limited stock') : tr('cp.in', 'In stock')}</span>`;
function fitRow(ps: Product[]): Row {
  const c = mycar.get();
  if (!c) return { l: tr('cp.fit', 'Fits my car'), v: [], d: false, keep: true, span: `<div class="cv span" style="grid-column:span ${ps.length}"><svg class="ic"><use href="#i-car"></use></svg><span>${tr('cp.fitask', 'Add your car and we tell you which ones fit it.')}</span><button class="cm-go" type="button" data-act="car">${tr('cp.addcar', 'Add my car')}</button></div>` };
  const v = ps.map((p) => (fits(p) ? `<span class="cfit ok"><svg class="ic"><use href="#i-check"></use></svg>${tr('cp.fityes', 'Fits')}</span>` : `<span class="cfit no"><svg class="ic"><use href="#i-x"></use></svg>${tr('cp.fitno', 'Does not fit')}</span>`));
  return { l: `<span class="lb2">${tr('cp.fit', 'Fits my car')}<small>${esc(carName(c, isAr()))}</small></span>`, v, d: new Set(v).size > 1, keep: true };
}
function stockRow(ps: Product[]): Row {
  const b = branchIdx();
  if (b === null) return { l: `<span class="lb2">${tr('cp.avail', 'Availability')}<button class="lk" type="button" data-pick-branch>${tr('cp.pickb', 'Choose your branch')}</button></span>`, v: ps.map((p) => stockTxt(p.stock === 'low' ? 'low' : 'in')), d: new Set(ps.map((p) => p.stock)).size > 1, keep: true };
  const v = ps.map((p) => stockTxt(stockAt(p, b)));
  return { l: `<span class="lb2">${tr('cp.at', 'In stock at')} ${esc(branchLabel(b))}<button class="lk" type="button" data-pick-branch>${tr('cp.chg', 'Change branch')}</button></span>`, v, d: new Set(v).size > 1, keep: true };
}
function rows(c: Cat, ps: Product[]): Row[] {
  const r: [string, (p: Product) => string][] = [[tr('sp.brand', 'Brand'), (p) => esc(p.brand)], [tr('sp.origin', 'Made in'), org], [tr('cp.prod', 'Production date'), (p) => prodTxt(p)]];
  if (c === 'tires') r.push([tr('sp.size', 'Size'), (p) => `<span class="ltr">${p.size}</span>`], [tr('cp.carry', 'Max load per tire'), kgTxt], [tr('cp.top', 'Top speed'), kmhTxt], [tr('sp.type', 'Type'), (p) => tr('sp.' + p.type, TYPE[p.type!] ?? cap(p.type!))], [tr('sp.season', 'Season'), SEASON_AR]);
  if (c === 'bat') r.push([tr('sp.ah', 'Capacity'), (p) => `<span class="ltr">${p.ah} Ah</span>`], [tr('sp.cca', 'Cold cranking'), (p) => `<span class="ltr">${p.cca} A</span>`], [tr('cp.batsz', 'Battery size'), batSz]);
  r.push([tr('sp.warranty', 'Warranty'), (p) => (p.warranty ? `${p.warranty} ${tr('sp.m', 'months')}` : '—')]);
  const mk = ([l, g]: [string, (p: Product) => string]): Row => { const v = ps.map(g); return { l, v, d: new Set(v).size > 1 }; };
  /** Client comment 13: one price that follows the old-battery switch, and the amount each battery takes off. */
  const bat = c === 'bat' && ps.some((p) => tradeOff(p) > 0);
  const price = [mk([tr('cp.price', 'Price'), (p) => money(priceOf(p))])];
  if (bat) { price[0].l = `<span>${tr('cp.price', 'Price')}<small class="lsub">${oldBat.get() ? tr('cp.old', 'With your old battery') : tr('cp.noold', 'Without old battery')}</small></span>`; price.push(mk([tr('cp.oldp', 'Old battery hand-in'), (p) => (tradeOff(p) ? `<span class="cvv"><b class="ok">−${money(tradeOff(p))}</b><small>${oldBat.get() ? tr('cp.oldin', 'Taken off the price') : tr('cp.oldout', 'Switched off')}</small></span>` : '—')])); }
  return [...price, mk([tr('cp.mo', 'Monthly installment'), moTxt]), fitRow(ps), stockRow(ps), ...r.map(mk)];
}
function render() {
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('cp.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('cp.crumb', 'Compare')}</span>`;
  setTitle('Compare — NACITA AutoCare', 'المقارنة — ناسيتا أوتو كير');
  const all = compare.get().map((i) => byId(i)!);
  const cats = (['tires', 'bat'] as Cat[]).filter((c) => all.some((p) => p.cat === c));
  if (!cats.includes(cat) && cats.length) cat = cats[0];
  const root = $('#cm')!;
  if (!all.length) { root.innerHTML = `<div class="empty"><svg class="ic"><use href="#i-grid"></use></svg><h1>${tr('cp.empty', 'Nothing to compare yet')}</h1><p>${tr('cp.emptyp', 'Tick Compare on any product and it shows up here.')}</p><div><a class="btn btn-brand" href="/shop/products/?c=tires">${tr('cp.shop', 'Shop tires')}</a></div></div>`; return; }
  const ps = all.filter((p) => p.cat === cat); const cheapest = Math.min(...ps.map(priceOf));
  const rs = rows(cat, ps).filter((r) => !diff || r.d || r.keep);
  root.innerHTML = `<div class="cm-h"><h1 class="h2">${tr('cp.h', 'Compare products')}</h1><p>${tr('cp.p', 'Pick up to 4 and see the differences side by side.')}</p></div><div class="cm-bar">${cats.length > 1 ? `<div class="ptabs">${cats.map((c) => `<button class="ptab${cat === c ? ' on' : ''}" type="button" data-cat="${c}">${tr('cp.' + c, c === 'tires' ? 'Tires' : 'Batteries')}</button>`).join('')}</div>` : ''}${cat === 'bat' && ps.some((p) => tradeOff(p) > 0) ? `<label class="sw"><span>${tr('cp.old', 'With your old battery')}</span><input type="checkbox" data-oldbat${oldBat.get() ? ' checked' : ''}/><i></i></label>` : ''}<label class="sw"><span>${tr('cp.diff', 'Show differences only')}</span><input type="checkbox" id="diff"${diff ? ' checked' : ''}/><i></i></label><button class="clr" type="button" data-clear>${tr('cp.clear', 'Clear all')}</button></div>
<div class="tbl" style="--n:${ps.length}"><div class="cols"><div class="lbl"></div>${ps.map((p) => `<div class="col"><button class="rm" type="button" data-rm="${p.id}" aria-label="${tr('cp.rm', 'Remove')}"><svg class="ic"><use href="#i-x"></use></svg></button><a class="im" href="/shop/product/?id=${p.id}"><img alt="" src="${p.img}"/>${ps.length > 1 && priceOf(p) === cheapest ? `<span class="bdg">${tr('cp.best', 'Lowest price')}</span>` : ''}</a><span class="lab">${esc(p.brand.toUpperCase())} ${originTxt(p.origin)}</span><a class="nm ltr" href="/shop/product/?id=${p.id}">${esc(p.name)}</a><span class="sp ${specDir(p)}">${esc(lineSpec(p))}</span><button class="btn btn-brand sm" type="button" data-add="${p.id}"><svg class="ic"><use href="#i-cart"></use></svg>${tr('cp.add', 'Add to cart')}</button></div>`).join('')}</div>
${rs.map((r) => `<div class="row${r.d ? ' d' : ''}"><div class="lbl">${r.l}</div>${r.span ?? r.v.map((x) => `<div class="cv">${x}</div>`).join('')}</div>`).join('')}</div>`;
  if (!reduce) gsap.from('.col, .row', { y: 18, opacity: 0, duration: 0.7, ease: 'expo.out', stagger: 0.03, clearProps: 'all' });
}
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const c = t.closest<HTMLElement>('[data-cat]'); if (c) { cat = c.dataset.cat as Cat; render(); return; }
  const r = t.closest<HTMLElement>('[data-rm]'); if (r) { compare.toggle(r.dataset.rm!); return; }
  if (t.closest('[data-clear]')) compare.clear();
  if (t.closest('[data-act=car]')) openCar();
});
document.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.id === 'diff') { diff = i.checked; render(); } });
addEventListener('comparechange', render); addEventListener('oldbatchange', render); addEventListener('carchange', render); addEventListener('branchchange', render); onLang(render);
void cart; void addToCart; void isAr; void $$;
boot(); document.body.classList.add('is-compare');
render();
