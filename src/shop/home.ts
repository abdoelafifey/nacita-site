import { $, $$, boot, reg, isAr, say, cardHTML, reveal, gsap, mycar, bindCarSelects, bindSizeSelects, carUrl, setTitle, onLang, fitting, countTo, areaOf, money, tr } from './shell';
import { homeIds, byId } from './catalog';
import { reduce, ScrollTrigger, scrollToEl } from './motion';
import './sos';

reg({
  'sos.bar': 'عربيتك واقفة؟', 'sos.barp': 'إطار مثقوب أو بطارية فاضية. الورشة المتنقلة بتجيلك.', 'sos.go': 'اطلب مساعدة دلوقتي',
  // promo + header
  'pb.tag': 'عرض', 'pb.1': 'اشترِ 3 إطارات وخد الرابع مجانًا', 'pb.1l': 'تسوّق الإطارات', 'pb.2': 'خصم 25% على كل الإطارات، يتطبّق تلقائيًا في السلة', 'pb.2l': 'شاهد الإطارات', 'u.biz': 'للشركات', 'u.track': 'تتبّع طلبك',
  's.ph': 'ابحث بمقاس الإطار أو العربية أو المنتج', 't.mycar': 'سيارتي', 't.mycarv': 'أضف سيارتك',
  'n.grp': 'مجموعة ناسيتا', 'sw.group': 'مجموعة ناسيتا', 'n.shop': 'المتجر', 'n.tires': 'الإطارات', 'n.svc': 'الخدمات', 'n.svc2': 'الخدمات', 'n.mw': 'الورشة المتنقلة', 'n.mw2': 'الورشة المتنقلة', 'n.br': 'الفروع', 'n.off': 'العروض', 'n.book': 'احجز خدمة',
  'm.promo': 'عروض الإطارات', 'm.promop': 'خصم 25% على كل الإطارات، يتطبّق تلقائيًا عند الدفع.', 'm.seeoffers': 'شاهد العروض', 'm.brand': 'حسب الماركة', 'm.type': 'حسب النوع',
  'm.t1': 'ملاكي', 'm.t3': 'نقل خفيف', 'm.t6': 'نقل ثقيل (TBR)', 'm.all': 'كل الإطارات', 'm.bycar': 'ابحث بالسيارة', 'm.bysize': 'ابحث بالمقاس', 'm.showfit': 'اعرض المناسب', 'm.showtires': 'اعرض الإطارات', 'm.howsize': 'كيف أقرأ المقاس؟',
  'm.promo3': 'تركيب بإتقان', 'm.promop3': 'تركيب وترصيص وضبط زوايا وأكتر، في فروعنا أو عند بابك.', 'm.book': 'احجز خدمة', 'm.stires': 'خدمات الإطارات', 'm.scar': 'صيانة العربية', 'm.more': 'المزيد',
  's1': 'تركيب إطارات', 's2': 'ترصيص الكفرات', 's3': 'ضبط الزوايا', 's4': 'إصلاح الإطارات', 's5': 'نفخ بالنيتروجين', 's6': 'خدمة البطاريات', 's10': 'فحص السيارة',
  // hero
  'h.eye': 'إطارات · بطاريات · زيوت · خدمة', 'h.h1': 'إطارات جديدة،<br>نركّبها لك أينما كنت.', 'h.p': 'اشترِ أونلاين، ثم ركّبها في أي فرع من فروع ناسيتا أو في بيتك مع الورشة المتنقلة.',
  'c.tires': 'الإطارات', 'c.bat': 'البطاريات', 'c.oil': 'الزيوت', 'c.svc': 'الخدمات', 'c.bycar': 'بالعربية', 'c.bysize': 'بالمقاس',
  'f.make': 'الماركة', 'f.model': 'الموديل', 'f.year': 'السنة', 'f.width': 'العرض', 'f.ratio': 'النسبة', 'f.rim': 'القطر', 'f.fitat': 'مكان التركيب', 'f.branch': 'اختر الفرع', 'f.home': 'في المنزل',
  'c.find': 'ابحث عن إطارات', 'c.save': 'احفظ السيارة في «سيارتي»', 'c.savep': 'سنعرض لك الإطارات والبطاريات المناسبة لها فقط.', 'c.read': 'كيف أقرأ مقاس الإطار؟', 'c.pop': 'مقاسات شائعة:',
  // mobile workshop
  'mw.engine': 'المحرك', 'mw.oil': 'تغيير الزيت', 'mw.wash': 'غسيل العربية', 'mw.h': 'نحن <br>نأتيك.', 'mw.p': 'إطارات وبطاريات وزيوت وفحص للمحرك وغسيل، في منزلك أو مكتبك، دون زيارة أي فرع.',
  'mw.fee': 'اختار منطقتك وشوف رسوم الزيارة', 'mw.feein': 'رسوم الزيارة في', 'mw.chg': 'غيّر', 'mw.req': 'اطلب زيارة', 'mw.call': 'أو اتصل 19725', 'mw.live': 'مباشر · السيارات في الطريق الآن', 'mw.stuck': 'تعطّلت سيارتك؟ إطار مثقوب أو بطارية فارغة؟',
  'mw.eta': 'أقرب سيارة اليوم', 'mw.time': 'اليوم · 4:30 م', 'mw.book': 'احجز أونلاين', 'mw.wa': 'أرسل موقعك على واتساب', 'mw.c': 'اتصل 19725',
  'st1.t': 'اطلب زيارة', 'st1.p': 'أونلاين في دقيقة، أو عبر واتساب، أو اتصل 19725.', 'st2.t': 'التأكيد على طول', 'st2.p': 'الميعاد والمكان بيوصلوك برسالة وعلى واتساب.',
  'st3.t': 'نصل إليك', 'st3.p': 'يتم التركيب في منزلك أو مكتبك، دون زيارة أي فرع.', 'st4.t': 'تشتري إطارات أونلاين؟', 'st4.p': 'اختر «في المنزل» من البحث بالأعلى. نحضر لك الإطارات ونركّبها في مكانك.',
  // categories
  'cat.h': 'ماذا تحتاج<br>سيارتك؟', 'cat.p': 'كل ما تحتاجه للطريق، يُفحص ويُركَّب على أيدي فنيّينا.', 'cat.most': 'الأكثر شراءً', 'cat.pop': 'شائع',
  'ty1': 'ملاكي', 'ty2': 'SUV و4×4', 'ty3': 'نقل خفيف', 'ty4': 'رن فلات', 'ty5': 'سيمي سليك', 'ty6': 'نقل وأتوبيس', 'cat.shopall': 'تسوّق كل الإطارات',
  'cat.oil': 'الزيوت والسوائل', 'cat.care': 'العناية بالعربية', 'cat.carep': 'تنظيف · تلميع',
  // best sellers
  'bs.h': 'الأكثر مبيعًا', 'bs.all': 'الكل', 'tg.best': 'الأكثر مبيعًا', 'tg.rec': 'موصى به', 'tg.prem': 'بريميوم', 'p.cmp': 'قارن', 'o.china': '· الصين', 'o.egypt': '· مصر', 'o.turkey': '· تركيا',
  'w.2y': 'ضمان سنتين', 'w.1y': 'ضمان سنة', 'w.18m': 'ضمان 18 شهر', 'p.save': 'وفّر', 'p.vat': 'شامل الضريبة', 'p.in': 'متاح', 'p.low': 'كمية محدودة', 'p.buy': 'اشترِ الآن', 'p.add': 'أضف',
  'in.t': 'قسّط مع',
  // trust
  'rv.n': 'من أكتر من 3,000 تقييم على جوجل', 'rv.q': '«شكر خاص لمحمود الفني، الذي أنقذني من شراء سيارة بها عيوب كثيرة مخفية.»', 'rv.by': 'أدهم إبراهيم · تقييم على خرائط جوجل', 'rv.all': 'اقرأ كل التقييمات على جوجل',
  'wy.eye': 'ليه ناسيتا', 'wy.h': 'اشترِ أونلاين،<br>وركّب صح.', 'hw.eye': 'كيف يعمل',
  'hw1.t': 'اختر إطارك', 'hw1.p': 'ابحث بالمقاس أو بالسيارة. غير متأكد؟ اتصل 19725.', 'hw2.t': 'اطلب أونلاين', 'hw2.p': 'بالبطاقة أو بالتقسيط. ترى السعر كاملًا قبل أن تدفع.', 'hw3.t': 'ركّبه', 'hw3.p': 'في الفرع، أو في منزلك مع الورشة المتنقلة. الفحص مجاني.',
  // services
  'sv.h': 'خدمات بأسعار واضحة مسبقًا.', 'sv.all': 'كل الخدمات', 'sv.from': 'من', 'sv.book': 'احجز', 'sv.req': 'عند الطلب', 'pk1': 'فحص مجاني للسيارة مع كل خدمة', 'pk2': 'تعبئة فريون التكييف من <span data-egp="500"></span>',
  // branches
  'bn.h': '16 فرع في القاهرة والجيزة والإسكندرية.', 'bn.cg': 'القاهرة والجيزة', 'bn.alx': 'الإسكندرية', 'bn.eye': 'اختر فرعك', 'bn.t': 'اختار فرعك', 'bn.p': 'التركيب والمخزون بيختلفوا من فرع لفرع', 'bn.go': 'اختر الفرع',
  // business
  'bz.eye': 'للشركات', 'bz.h': 'لديك أسطول<br>أو ورشة؟', 'bz.p': 'أسعار للشركات وتوريد بالجملة، مباشرة من ناسيتا. اختر ما يناسبك.', 'bz.inc': 'يشمل',
  'bz.f.chip': 'للأساطيل', 'bz.f.h': 'للأساطيل', 'bz.f.p': 'عربيات شركات أو توصيل أو رايد هيلنج. عرض سعر واحد لكل عربياتك، والتركيب في المكان المناسب لك.', 'bz.f1': 'أسعار شركات على الإطارات والبطاريات والزيوت', 'bz.f2': 'تركيب في الفرع أو مع الورشة المتنقلة', 'bz.f3': 'فاتورة شهرية لشركتك', 'bz.f.cta': 'اطلب عرض سعر للأسطول', 'bz.f.or': 'أو اتصل 19725',
  'bz.w.chip': 'للورش', 'bz.w.h': 'للورش', 'bz.w.p': 'ورش ومراكز صيانة تحتاج زيوتًا وقطع غيار بالجملة بأسعار التجار.', 'bz.w1': 'زيوت كاسترول بأسعار الجملة', 'bz.w2': 'عبوات كبيرة: 4 لتر و5 لتر', 'bz.w3': 'توصيل إلى ورشتك', 'bz.w.cta': 'اطلب أسعار الجملة', 'bz.w.or': 'شاهد تشكيلة كاسترول',
  // brands
  'bd.h': 'الماركات التي نركّبها.', 'bd.cp': 'شريك كاسترول الرسمي',
  // footer
  'tr.go': 'قارن', 'tb.home': 'الرئيسية', 'tb.book': 'احجز', 'tb.cart': 'السلة',
});
setTitle('NACITA AutoCare Shop — tires, batteries, oil and service', 'متجر ناسيتا أوتو كير — إطارات وبطاريات وزيوت وصيانة');

// ---- hero search console ----
let tab: 'tires' | 'bat' | 'oil' | 'svc' = 'tires';
let mode: 'car' | 'size' = 'car';
const label = { tires: ['Find tires', 'ابحث عن إطارات'], bat: ['Find batteries', 'ابحث عن بطاريات'], oil: ['Find oil', 'ابحث عن زيت'], svc: ['Book a service', 'احجز خدمة'] } as const;
const fields = $('#fields')!;
const cars = bindCarSelects(fields, mycar.get());
const sizes = bindSizeSelects(fields);
addEventListener('carchange', () => { const c = mycar.get(); if (c) cars.set(c); });
function syncFind() {
  const lbl = $('#findLbl')!; lbl.removeAttribute('data-i18n'); lbl.textContent = label[tab][isAr() ? 1 : 0];
  const carFields = ['make', 'model', 'year']; const sizeFields = ['width', 'ratio', 'rim'];
  const showSize = tab === 'tires' && mode === 'size';
  $$('#fields .cell[data-f]').forEach((c) => {
    const f = c.dataset.f!;
    if (tab === 'oil') (c as HTMLElement).hidden = true;
    else if (tab === 'svc') (c as HTMLElement).hidden = !(f === 'make' || f === 'model');
    else (c as HTMLElement).hidden = showSize ? !sizeFields.includes(f) : !carFields.includes(f);
  });
  $('#modes')!.hidden = tab !== 'tires';
}
$$('.ctab').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab as typeof tab; $$('.ctab').forEach((x) => x.classList.toggle('on', x === b)); syncFind(); }));
$$('.mode').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode as typeof mode; $$('.mode').forEach((x) => x.classList.toggle('on', x === b)); syncFind(); }));
$$('#fitt button').forEach((b) => b.addEventListener('click', () => { $$('#fitt button').forEach((x) => x.classList.toggle('on', x === b)); fitting.set({ mode: b.dataset.fit as 'branch' | 'home' }); }));
$$('#fitt button').forEach((x) => x.classList.toggle('on', x.dataset.fit === fitting.get().mode));
$('#findBtn')!.addEventListener('click', (e) => {
  e.preventDefault();
  const car = cars.get(); const keep = $<HTMLInputElement>('.chk input')?.checked;
  if ((tab === 'tires' && mode === 'car') || tab === 'bat') { if (keep) mycar.set(car); }
  if (tab === 'tires' && mode === 'size') { const s = sizes.get(); location.href = `/shop/products/?c=tires&size=${s.w}/${s.r}${s.rim}`; }
  else if (tab === 'tires') location.href = carUrl(car, 'tires');
  else if (tab === 'bat') location.href = carUrl(car, 'bat');
  else if (tab === 'oil') location.href = '/shop/products/?c=oil';
  else location.href = '/shop/book/';
});
syncFind(); onLang(syncFind);
// Mobile Workshop: the visit fee shows as soon as the driver picks an area (demo fees until NACITA sends the real ones)
const paintFee = () => { const a = areaOf(), el = $('#mwFee'); if (!el) return; el.innerHTML = a ? `${tr('mw.feein', 'Visit fee in')} ${isAr() ? a.ar : a.en}: <b>${money(a.fee)}</b> <u>${tr('mw.chg', 'Change')}</u>` : tr('mw.fee', 'Pick your area to see the visit fee'); };
paintFee(); onLang(paintFee); addEventListener('areachange', paintFee);
// The shop menu links here with a tab and a mode, e.g. /shop/?tab=bat&find=car#console
{
  const u = new URLSearchParams(location.search), t = u.get('tab'), f = u.get('find');
  if (t && ['tires', 'bat', 'oil', 'svc'].includes(t)) $<HTMLElement>(`.ctab[data-tab="${t}"]`)?.click();
  if (f && ['car', 'size'].includes(f)) $<HTMLElement>(`.mode[data-mode="${f}"]`)?.click();
}
// Same links clicked while already on the home page (menu, search panel): set the finder here instead of reloading
document.addEventListener('click', (e) => {
  const a = (e.target as Element).closest<HTMLAnchorElement>('a[href*="find="]'); if (!a) return;
  const u = new URL(a.href, location.href); if (u.pathname !== location.pathname) return;
  e.preventDefault(); e.stopPropagation();
  const t = u.searchParams.get('tab'), f = u.searchParams.get('find');
  if (t && ['tires', 'bat', 'oil', 'svc'].includes(t)) $<HTMLElement>(`.ctab[data-tab="${t}"]`)?.click();
  if (f && ['car', 'size'].includes(f)) $<HTMLElement>(`.mode[data-mode="${f}"]`)?.click();
  document.dispatchEvent(new CustomEvent('nacita:navclose'));
  const c = $('#console'); if (c) scrollToEl(c);
}, true);

// ---- best sellers: render from the catalogue, filter, carousel ----
let filter = 'all';
const prods = $('#prods')!;
function render(instant = false) {
  prods.innerHTML = homeIds.map((id) => cardHTML(byId(id)!)).join('');
  applyFilter();
  if (instant) $$('.rv', prods).forEach((e) => e.classList.add('in')); else reveal('.pc', prods);
}
function applyFilter() {
  $$('#ptabs .ptab').forEach((x) => x.classList.toggle('on', x.dataset.f === filter));
  $$('.pc', prods).forEach((p) => ((p as HTMLElement).hidden = !(filter === 'all' || p.dataset.k === filter)));
}
function setFilter(f: string) { filter = f; applyFilter(); prods.scrollTo({ left: 0 }); navState(); }
$$('#ptabs .ptab').forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.f!)));
const prev = $('#pPrev') as HTMLButtonElement, next = $('#pNext') as HTMLButtonElement;
const step = () => (($('.pc:not([hidden])', prods) as HTMLElement | null)?.offsetWidth ?? 300) + 16;
const dirf = () => (document.dir === 'rtl' ? -1 : 1);
function navState() { const max = prods.scrollWidth - prods.clientWidth - 2; const x = Math.abs(prods.scrollLeft); prev.disabled = x <= 2; next.disabled = x >= max; }
prev.addEventListener('click', () => prods.scrollBy({ left: -step() * dirf(), behavior: 'smooth' }));
next.addEventListener('click', () => prods.scrollBy({ left: step() * dirf(), behavior: 'smooth' }));
prods.addEventListener('scroll', navState, { passive: true }); addEventListener('resize', navState);
render();
onLang(() => { render(true); navState(); }); addEventListener('carchange', () => { render(true); navState(); });
navState();

// ---- reveal + hero intro (same easing as the Group page) ----
$$('.sec-t,.bs-h,.step,.tile,.sc,.perk,.door,.how,.tph,.tcopy>div:first-child,.biz-h,.br-h,.mw-card,.inst').forEach((el) => el.classList.add('rv'));
reveal();
if (!reduce) {
  gsap.from('.hero-copy > *', { y: 46, opacity: 0, duration: 1.3, ease: 'expo.out', stagger: 0.12, delay: 0.1 });
  gsap.from('.console', { y: 70, opacity: 0, duration: 1.3, ease: 'expo.out', delay: 0.45 });
  gsap.to('.hero-copy', { yPercent: -14, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
  gsap.fromTo('.mw-card img, .tile img', { scale: 1.08 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.tiles, #cats', start: 'top bottom', end: 'center center', scrub: true } });
}
const big = $('.rev .big');
if (big) { const to = parseFloat(big.textContent || '4.1'); big.textContent = '0.0'; ScrollTrigger.create({ trigger: big, start: 'top 90%', once: true, onEnter: () => countTo(big, to, (n) => n.toFixed(1), 0) }); }

boot();
void say;
