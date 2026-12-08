import './pdp.css';
import { $, $$, boot, reg, tr, isAr, esc, cardHTML, reveal, gsap, mycar, onLang, setTitle, money, openCar, addToCart, cart, fitting, branchName, stars, originTxt, fits, countTo, say } from './shell';
import { byId, products, sale } from './catalog';
import { carName } from './cars';
import { reduce } from './motion';

reg({
  'pd.home': 'الرئيسية', 'pd.shop': 'المتجر', 'pd.tires': 'الإطارات', 'pd.bat': 'البطاريات', 'pd.oil': 'الزيوت والسوائل', 'pd.care': 'العناية بالعربية',
  'pd.reviews': 'تقييم', 'pd.save': 'وفّر', 'pd.inc': 'شامل الضريبة', 'pd.inst': 'قسّط من', 'pd.mo': 'جنيه / الشهر', 'pd.instn': 'الخطة النهائية بتختلف حسب شركة التقسيط.',
  'pd.fit.yes': 'مناسب لـ', 'pd.fit.no': 'المقاس ده مش مناسب لـ', 'pd.fit.seeok': 'شوف المناسب', 'pd.fit.add': 'تأكد إنه يناسب عربيتك', 'pd.fit.addp': 'أضف سيارتك ونتأكد لك في ثانية.', 'pd.fit.btn': 'أضف سيارتي',
  'pd.fitq': 'فين هتركّبه؟', 'pd.f.branch': 'في أحد فروعنا', 'pd.f.branchp': 'فحص مجاني مع التركيب', 'pd.f.home': 'في بيتك', 'pd.f.homep': 'الورشة المتنقلة بتوصلك', 'pd.f.none': 'توصيل بس', 'pd.f.nonep': 'من غير تركيب', 'pd.pick': 'اختر الفرع', 'pd.chg': 'غيّر الفرع',
  'pd.qty': 'الكمية', 'pd.total': 'الإجمالي', 'pd.pertire': 'للإطار الواحد', 'pd.add': 'أضف للسلة', 'pd.buy': 'اشترِ الآن', 'pd.free3': 'ضيف إطار كمان والرابع مجانًا', 'pd.free4': 'الإطار الرابع مجانًا', 'pd.stock.low': 'كمية محدودة', 'pd.stock.in': 'متاح الآن',
  'pd.t1': 'ضمان', 'pd.t2': 'فحص مجاني للسيارة', 'pd.t3': 'دفع آمن', 'pd.t4': 'تقسيط متاح',
  'pd.specs': 'المواصفات', 'pd.ship': 'التوصيل والتركيب', 'pd.ret': 'الاسترجاع والضمان', 'pd.rev': 'التقييمات', 'pd.rel': 'ممكن يعجبك كمان', 'pd.relfit': 'مناسب لسيارتك',
  'pd.ship.p': 'بنوصّل لعنوانك أو بنجهّز طلبك في الفرع اللي تختاره. التركيب بتحجزه وأنت بتدفع، ورسوم التوصيل والتركيب بتظهر لك قبل ما تكمّل.', 'pd.ret.p': 'الضمان بيغطي عيوب التصنيع حسب المدة المكتوبة على المنتج. الاسترجاع قبل التركيب بشروط السياسة المنشورة في صفحة الشحن والاسترجاع.',
  'pd.rev.p': 'التقييمات بتتجمّع من عملائنا بعد التركيب.', 'pd.out': 'من 5',
  'sp.size': 'المقاس', 'sp.width': 'العرض', 'sp.ratio': 'النسبة', 'sp.rim': 'القطر', 'sp.load': 'مؤشر الحمولة', 'sp.speed': 'رمز السرعة', 'sp.type': 'النوع', 'sp.season': 'الموسم', 'sp.brand': 'الماركة', 'sp.origin': 'بلد الصنع', 'sp.warranty': 'الضمان', 'sp.ah': 'السعة', 'sp.cca': 'تيار البدء البارد (CCA)', 'sp.code': 'الكود', 'sp.volt': 'الجهد', 'sp.grade': 'اللزوجة', 'sp.vol': 'العبوة',
  'sp.passenger': 'ملاكي', 'sp.suv': 'SUV و4×4', 'sp.all': 'كل المواسم', 'sp.summer': 'صيفي', 'sp.m': 'شهر',
  'or.china': 'الصين', 'or.egypt': 'مصر', 'or.turkey': 'تركيا', 'or.italy': 'إيطاليا', 'or.france': 'فرنسا', 'or.japan': 'اليابان', 'or.germany': 'ألمانيا', 'or.korea': 'كوريا', 'or.uk': 'بريطانيا', 'or.taiwan': 'تايوان',
});

const id = new URLSearchParams(location.search).get('id') ?? '';
const p = byId(id);
if (!p) { location.replace('/shop/products/'); throw new Error('no product'); }
const P = p;
const catEn = { tires: 'Tires', bat: 'Batteries', oil: 'Oil & fluids', care: 'Car care' } as const;
let qty = 1, img = 0;
let fit = fitting.get().mode;
if (P.cat === 'oil' || P.cat === 'care') fit = 'none';
const now = sale(P), hasFit = P.cat === 'tires' || P.cat === 'bat';

function specRows(): [string, string][] {
  const r: [string, string][] = [];
  const org = tr('or.' + P.origin, P.origin[0].toUpperCase() + P.origin.slice(1));
  const wr = P.warranty ? `${P.warranty} ${tr('sp.m', 'months')}` : '—';
  if (P.cat === 'tires') r.push([tr('sp.size', 'Size'), `<span class="ltr">${P.size}</span>`], [tr('sp.width', 'Width'), `<span class="ltr">${P.w} mm</span>`], [tr('sp.ratio', 'Aspect ratio'), `<span class="ltr">${P.r}</span>`], [tr('sp.rim', 'Rim'), `<span class="ltr">${P.rim}</span>`], [tr('sp.load', 'Load index'), `<span class="ltr">${P.load}</span>`], [tr('sp.speed', 'Speed rating'), `<span class="ltr">${P.speed}</span>`], [tr('sp.type', 'Type'), tr('sp.' + P.type, P.type === 'suv' ? 'SUV & 4x4' : 'Passenger')], [tr('sp.season', 'Season'), tr('sp.' + P.season, P.season === 'all' ? 'All-season' : 'Summer')]);
  if (P.cat === 'bat') r.push([tr('sp.ah', 'Capacity'), `<span class="ltr">${P.ah} Ah</span>`], [tr('sp.cca', 'Cold cranking (CCA)'), `<span class="ltr">${P.cca} A</span>`], [tr('sp.volt', 'Voltage'), '<span class="ltr">12 V</span>'], [tr('sp.code', 'Code'), `<span class="ltr">${esc(P.code ?? '')}</span>`]);
  if (P.cat === 'oil') r.push([tr('sp.grade', 'Viscosity'), `<span class="ltr">${P.grade}</span>`], [tr('sp.vol', 'Pack'), `<span class="ltr">${P.vol}</span>`]);
  r.push([tr('sp.brand', 'Brand'), esc(P.brand)], [tr('sp.origin', 'Made in'), org], [tr('sp.warranty', 'Warranty'), wr]);
  return r;
}
function fitBox() {
  if (!hasFit) return '';
  const c = mycar.get(); const f = fits(P);
  if (c && f) return `<div class="fitbox ok"><svg class="ic"><use href="#i-check"></use></svg><div><b>${tr('pd.fit.yes', 'Fits your')} ${esc(carName(c, isAr()))}</b></div><button type="button" data-act="chcar">${tr('car.change', 'Change')}</button></div>`;
  if (c) return `<div class="fitbox no"><svg class="ic"><use href="#i-info"></use></svg><div><b>${tr('pd.fit.no', 'This does not match your')} ${esc(carName(c, isAr()))}</b></div><a href="/shop/products/?c=${P.cat}&fit=1">${tr('pd.fit.seeok', 'See what fits')}</a></div>`;
  return `<div class="fitbox ask"><svg class="ic"><use href="#i-car"></use></svg><div><b>${tr('pd.fit.add', 'Check it fits your car')}</b><span>${tr('pd.fit.addp', 'Add your car and we confirm in a second.')}</span></div><button class="go" type="button" data-act="chcar">${tr('pd.fit.btn', 'Add my car')}</button></div>`;
}
function fitOpts() {
  if (!hasFit) return '';
  const br = branchName();
  const o = (k: string, ic: string, t: string, s: string, extra = '') => `<label class="fo${fit === k ? ' on' : ''}"><input type="radio" name="fit" value="${k}"${fit === k ? ' checked' : ''}/><span class="fi"><svg class="ic"><use href="#${ic}"></use></svg></span><span class="ft"><b>${t}</b><small>${s}</small>${extra}</span><i></i></label>`;
  return `<div class="fopts"><h4>${tr('pd.fitq', 'Where do you want it fitted?')}</h4>${o('branch', 'i-pin', tr('pd.f.branch', 'At a NACITA branch'), tr('pd.f.branchp', 'Free inspection with fitting'), `<button type="button" class="pick" data-pick-branch>${br ? esc(br) + ' · ' + tr('pd.chg', 'Change') : tr('pd.pick', 'Choose branch')}</button>`)}${o('home', 'i-van', tr('pd.f.home', 'At home'), tr('pd.f.homep', 'The Mobile Workshop comes to you'))}${o('none', 'i-truck', tr('pd.f.none', 'Delivery only'), tr('pd.f.nonep', 'No fitting'))}</div>`;
}
const freeNote = () => (P.cat !== 'tires' ? '' : qty % 4 === 3 ? `<span class="nudge"><svg class="ic"><use href="#i-tag"></use></svg>${tr('pd.free3', 'Add one more tire and the 4th is free')}</span>` : qty >= 4 ? `<span class="nudge ok"><svg class="ic"><use href="#i-check"></use></svg>${Math.floor(qty / 4)} × ${tr('pd.free4', 'tire free')}</span>` : '');
const total = () => now * (qty - (P.cat === 'tires' ? Math.floor(qty / 4) : 0));
const galleryViews = ['', 'zoom1', 'zoom2'];

function render() {
  const catL = tr('pd.' + P.cat, catEn[P.cat]);
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('pd.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><a href="/shop/products/?c=${P.cat}">${catL}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page" class="ltr">${esc(P.brand + ' ' + P.name)}</span>`;
  const tagEn = { best: 'BEST SELLER', rec: 'RECOMMENDED', prem: 'PREMIUM', new: 'NEW' } as const;
  const tag = P.tag ? `<span class="bdg ${P.tag === 'prem' ? 'prem' : P.tag === 'best' ? '' : 'out'}">${tr('tg.' + P.tag, tagEn[P.tag])}</span>` : '';
  const gal = `<div class="gal"><div class="gmain" id="gmain"><div class="bd">${tag}${P.deal ? '<span class="bdg deal ltr">-25%</span>' : ''}</div>${galleryViews.map((v, i) => `<img class="gi ${v}${i === img ? ' on' : ''}" alt="${esc(P.brand + ' ' + P.name)}" src="${P.img}"/>`).join('')}</div><div class="gth">${galleryViews.map((v, i) => `<button type="button" data-img="${i}" class="${i === img ? 'on' : ''}" aria-label="${i + 1}"><img class="${v}" alt="" src="${P.img}"/></button>`).join('')}</div></div>`;
  const perMonth = Math.ceil(total() / 12 / 10) * 10;
  const info = `<div class="info"><span class="lab">${esc(P.brand.toUpperCase())} <span>${originTxt(P.origin)}</span></span><h1 class="ltr">${esc(P.name)}</h1><span class="spec ltr">${esc(P.spec)}</span>
<div class="rate">${stars(P.rating)}<b>${P.rating}</b><span>${P.reviews} ${tr('pd.reviews', 'reviews')}</span></div>
<div class="price"><b>${money(now)}</b>${P.deal ? `<s>${money(P.list).replace(/<[^>]+>/g, '')}</s><span class="sv">${tr('pd.save', 'Save')} ${money(P.list - now)}</span>` : ''}<small>${tr('pd.inc', 'inc. VAT')}${P.cat === 'tires' ? ' · ' + tr('pd.pertire', 'per tire') : ''}</small></div>
<div class="tot" id="tot"${qty > 1 ? '' : ' hidden'}><span>${tr('pd.total', 'Total')} · ${qty}</span><b id="totN">${money(total())}</b></div>
<div class="inst2"><svg class="ic"><use href="#i-card"></use></svg><span>${tr('pd.inst', 'Installments from')} <b>${money(perMonth)}</b> / ${isAr() ? 'الشهر' : 'month'}</span><span class="lg"><img alt="valU" src="/logos/pay-valu.png"/><img alt="Forsa" src="/logos/pay-forsa.png"/><img alt="Contact" src="/logos/pay-contact.png"/><img alt="Souhoola" src="/logos/pay-souhoola.png"/></span></div>
<p class="note2">${tr('pd.instn', 'The final plan depends on the installment provider.')}</p>
${fitBox()}${fitOpts()}
<div class="buyrow"><div class="qty"><button type="button" data-q="-1" aria-label="−"><svg class="ic"><use href="#i-minus"></use></svg></button><b id="qn">${qty}</b><button type="button" data-q="1" aria-label="+"><svg class="ic"><use href="#i-plus"></use></svg></button></div><button class="btn btn-brand add" type="button" id="addBtn" data-mag><svg class="ic"><use href="#i-cart"></use></svg><span>${tr('pd.add', 'Add to cart')}</span></button><button class="btn btn-dark" type="button" id="buyBtn">${tr('pd.buy', 'Buy now')}</button></div>
<div class="fnote">${freeNote()}<span class="stk${P.stock === 'low' ? ' low' : ''}">${P.stock === 'low' ? tr('pd.stock.low', 'Limited stock') : tr('pd.stock.in', 'In stock')}</span></div>
<ul class="trust2"><li><svg class="ic"><use href="#i-shield"></use></svg>${P.warranty ? P.warranty + ' ' + tr('sp.m', 'months') + ' ' + tr('pd.t1', 'warranty') : tr('pd.t3', 'Secure payment')}</li><li><svg class="ic"><use href="#i-check"></use></svg>${tr('pd.t2', 'Free vehicle inspection')}</li><li><svg class="ic"><use href="#i-lock"></use></svg>${tr('pd.t3', 'Secure payment')}</li><li><svg class="ic"><use href="#i-card"></use></svg>${tr('pd.t4', 'Installments available')}</li></ul></div>`;
  const acc = (t: string, b: string, open = false) => `<details class="acc"${open ? ' open' : ''}><summary>${t}<svg class="ic"><use href="#i-chev"></use></svg></summary><div class="accb">${b}</div></details>`;
  const bars = [5, 4, 3, 2, 1].map((s, i) => `<div class="bar"><span>${s}</span><i><u style="width:${[Math.round(P.rating * 16), 100 - Math.round(P.rating * 16) - 4, 3, 1, 0][i] || 1}%"></u></i></div>`).join('');
  const details = `<div class="details">${acc(tr('pd.specs', 'Specifications'), `<table class="spec-t">${specRows().map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table>`, true)}${acc(tr('pd.ship', 'Delivery & fitting'), `<p>${tr('pd.ship.p', 'We deliver to your address or prepare your order at the branch you choose.')}</p>`)}${acc(tr('pd.ret', 'Returns & warranty'), `<p>${tr('pd.ret.p', 'Warranty covers manufacturing defects for the period shown.')}</p>`)}${acc(tr('pd.rev', 'Reviews'), `<div class="revs"><div class="big">${P.rating}<small>${tr('pd.out', 'out of 5')}</small>${stars(P.rating)}</div><div class="bars">${bars}</div></div><p class="note2">${tr('pd.rev.p', 'Ratings are collected from our customers after fitting.')}</p>`)}</div>`;
  const root = $('#pdp')!;
  const scroll = scrollY;
  root.innerHTML = `<div class="pd-grid">${gal}${info}</div>${details}`;
  scrollTo(0, scroll);
  const f = fits(P);
  const others = products.filter((x) => x.cat === P.cat && x.id !== P.id).sort((a, b) => Number(fits(b) === true) - Number(fits(a) === true) || b.reviews - a.reviews).slice(0, 4);
  $('#rel')!.innerHTML = `<div class="rel-h"><h2 class="h3">${f === null ? tr('pd.rel', 'You might also like') : tr('pd.rel', 'You might also like')}</h2><a class="tlink" href="/shop/products/?c=${P.cat}"><span>${tr('mc.shop', 'Shop all')}</span><svg class="ic flip"><use href="#i-arr"></use></svg></a></div><div class="rel-g">${others.map((x) => cardHTML(x)).join('')}</div>`;
  $$('#rel .rv').forEach((e) => e.classList.add('in'));
  $('#sbuy')!.innerHTML = `<div><b>${money(total())}</b><small class="ltr">${esc(P.name)}${qty > 1 ? ' × ' + qty : ''}</small></div><button class="btn btn-brand" type="button" data-sadd>${tr('pd.add', 'Add to cart')}</button>`;
  setTitle(`${P.brand} ${P.name} — NACITA AutoCare Shop`, `${P.brand} ${P.name} — متجر ناسيتا أوتو كير`);
}

/* gallery hover zoom */
document.addEventListener('mousemove', (e) => {
  const g = (e.target as Element).closest<HTMLElement>('#gmain'); if (!g || !matchMedia('(hover:hover)').matches) return;
  const im = $('.gi.on', g) as HTMLElement | null; if (!im) return; const r = g.getBoundingClientRect();
  im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; g.classList.add('zoom');
});
document.addEventListener('mouseout', (e) => { const g = (e.target as Element).closest('#gmain'); if (g && !(e.relatedTarget as Element | null)?.closest?.('#gmain')) g.classList.remove('zoom'); });
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const th = t.closest<HTMLElement>('[data-img]'); if (th) { img = +th.dataset.img!; $$('.gi').forEach((x, i) => x.classList.toggle('on', i === img)); $$('.gth button').forEach((x, i) => x.classList.toggle('on', i === img)); return; }
  const q = t.closest<HTMLElement>('[data-q]'); if (q) { qty = Math.max(1, Math.min(12, qty + +q.dataset.q!)); softUpdate(); return; }
  if (t.closest('[data-act=chcar]')) openCar();
  if (t.closest('#addBtn') || t.closest('[data-sadd]')) { const src = $('.gi.on'); cart.add(P.id, qty); cartAdded(src); }
  if (t.closest('#buyBtn')) { cart.add(P.id, qty); location.href = '/shop/cart/'; }
});
function cartAdded(src: Element | null) { import('./motion').then(({ fly }) => fly(src, $('#cart'))); const c = $('#cart')!; c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 320); say(tr('added', 'Added to cart'), { href: '/shop/cart/', label: tr('view', 'View cart') }); }
document.addEventListener('change', (e) => { const r = e.target as HTMLInputElement; if (r.name === 'fit') { fit = r.value as typeof fit; fitting.set({ mode: fit }); $$('.fo').forEach((x) => x.classList.toggle('on', x.contains(r))); } });
/** quantity change: update numbers without rebuilding the gallery (keeps zoom/scroll steady) */
function softUpdate() {
  $('#qn')!.textContent = String(qty);
  const tot = $('#tot') as HTMLElement; tot.hidden = qty < 2; tot.firstElementChild!.textContent = `${tr('pd.total', 'Total')} · ${qty}`;
  countTo($('#totN')!, total(), (v) => money(v));
  const perMonth = Math.ceil(total() / 12 / 10) * 10; const ib = $('.inst2 b'); if (ib) ib.innerHTML = money(perMonth);
  const fn = $('.fnote')!; fn.querySelector('.nudge')?.remove(); const n = freeNote(); if (n) fn.insertAdjacentHTML('afterbegin', n);
  $('#sbuy')!.innerHTML = `<div><b>${money(total())}</b><small class="ltr">${esc(P.name)}${qty > 1 ? ' × ' + qty : ''}</small></div><button class="btn btn-brand" type="button" data-sadd>${tr('pd.add', 'Add to cart')}</button>`;
}
addEventListener('carchange', render); addEventListener('branchchange', render); onLang(render);
void addToCart; void reduce; void gsap;
boot();
render();
reveal('.details,.rel-h');
