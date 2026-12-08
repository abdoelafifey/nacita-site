const ar: Record<string, string> = {
  'u.track': 'تتبّع طلبك', 'u.biz': 'للشركات', 'u.deliv': 'خصم 25% على كل الإطارات، يتطبّق عند الدفع', 'u.wa': 'واتساب',
  's.ph': 'ابحث بمقاس الإطار أو اسم العربية أو المنتج', 's.phm': 'ابحث بالمقاس أو العربية',
  't.branch': 'الفرع', 't.branchv': 'المعادي', 't.mycar': 'عربيتي', 't.mycarv': 'أضف عربيتك',
  'n.tires': 'الإطارات', 'n.parts': 'البطاريات والزيوت', 'n.svc': 'الخدمات', 'n.mw': 'الورشة المتنقلة', 'n.br': 'الفروع', 'n.off': 'العروض',
  'n.grp': 'مجموعة ناسيتا', 'n.book': 'احجز خدمة',
  'm.promo': 'عروض الإطارات', 'm.promop': 'خصم 25% على كل الإطارات، يتطبّق تلقائيًا عند الدفع.', 'm.seeoffers': 'شوف العروض',
  'm.brand': 'حسب الماركة', 'm.type': 'حسب النوع', 'm.t1': 'ملاكي', 'm.t3': 'نقل خفيف', 'm.t6': 'نقل ثقيل (TBR)', 'm.all': 'كل الإطارات',
  'm.bycar': 'دوّر بالعربية', 'm.bysize': 'دوّر بالمقاس', 'm.showfit': 'اعرض المناسب', 'm.showtires': 'اعرض الإطارات', 'm.howsize': 'إزاي أقرا المقاس؟',
  'm.promo2': 'طاقة وحماية', 'm.promop2': 'بطاريات Hugel وDurana وYuasa، وزيوت Castrol وMobil.',
  'm.batt': 'البطاريات', 'm.oil': 'زيوت المحرك', 'm.care': 'سوائل أخرى', 'm.allb': 'كل البطاريات', 'm.allo': 'كل الزيوت', 'm.c4': 'سائل تبريد',
  'm.promo3': 'تركيب مظبوط', 'm.promop3': 'تركيب وترصيص وضبط زوايا وأكتر، في فروعنا أو عند بابك.', 'm.book': 'احجز خدمة',
  'm.stires': 'خدمات الإطارات', 'm.scar': 'صيانة العربية', 'm.more': 'المزيد',
  's1': 'تركيب إطارات', 's2': 'ترصيص الكفرات', 's3': 'ضبط زوايا', 's5': 'نفخ نيتروجين', 's6': 'خدمة البطاريات', 's10': 'فحص العربية',
  'h.eye': 'إطارات · بطاريات · زيوت · خدمة', 'h.h1': 'إطارات جديدة، نركّبها لك أينما كنت.',
  'h.p': 'اشترِ أونلاين، وركّب في أي فرع من فروع ناسيتا أوتوكير أو عند بابك مع الورشة المتنقلة.',
  'c.tires': 'الإطارات', 'c.bat': 'البطاريات', 'c.oil': 'الزيوت', 'c.svc': 'الخدمات', 'c.bycar': 'بالعربية', 'c.bysize': 'بالمقاس',
  'f.make': 'الماركة', 'f.model': 'الموديل', 'f.year': 'السنة', 'f.fit': 'مكان التركيب', 'f.fit1': 'فرع المعادي', 'f.fit2': 'الورشة المتنقلة، عندي',
  'f.fit3': 'من غير تركيب', 'f.width': 'العرض', 'f.ratio': 'النسبة', 'f.rim': 'القطر', 'f.service': 'الخدمة', 'f.where': 'فين',
  'c.find': 'دوّر على إطارات', 'c.findb': 'دوّر على بطاريات', 'c.findo': 'دوّر على زيوت', 'c.pop': 'مقاسات شائعة', 'c.read': 'مش عارف مقاسك؟',
  'd1.t': 'خصم على كل الإطارات', 'd1.p': 'بيتطبّق تلقائيًا في السلة وعند الدفع.', 'd2.t': 'اشترِ 3 وخد الرابع مجانًا', 'd2.p': 'ضيف 4 إطارات متطابقة للسلة والخصم بيتطبّق لوحده.',
  'd3.t': 'تركيب مجاني في فروع مختارة', 'd3.p': 'اشترِ أونلاين، واختار الفرع، ونحن نركّب.',
  'cat.h': 'عربيتك محتاجة إيه؟', 'cat.all': 'تسوّق كل المنتجات', 'cat.t': '11 ماركة، من Nexen لحد Michelin', 'cat.b': 'Hugel وDurana وYuasa', 'cat.oil': 'زيوت المحرك', 'cat.o': 'Castrol وMobil', 'cat.s': 'تركيب وترصيص وضبط زوايا وخدمة بطاريات وفحص',
  'bs.h': 'الأكثر طلبًا', 'bs.all': 'الكل', 'bs.note': 'الأسعار شاملة الضريبة، والمخزون المعروض مباشر من متجر ناسيتا.',
  'sg.eye': 'دليل المقاس', 'sg.h': 'مش عارف مقاسك؟ اقراه من الإطار نفسه.', 'sg.p': 'مكتوب على جنب الإطار. اضغط على كل جزء وشوف معناه.', 'sg.cta': 'دوّر بالمقاس', 'sg.cta2': 'دوّر بالعربية',
  'sg.0t': 'العرض · 205 مم', 'sg.0p': 'عرض الإطار من جنب لجنب.', 'sg.1t': 'نسبة الارتفاع · 55', 'sg.1p': 'ارتفاع جنب الإطار كنسبة من العرض.',
  'sg.2t': 'قطر الجنط · 16 بوصة', 'sg.2p': 'مقاس الجنط اللي الإطار بيركب عليه. حرف R معناه راديال.', 'sg.3t': 'الحمولة والسرعة · 91V', 'sg.3p': 'الرقم 91 هو مؤشر الحمولة، والحرف V أقصى سرعة، 240 كم/س.',
  'ft.h': 'بنركّب في الفرع، أو عند بابك.', 'mw.h': 'إحنا بنجيلك.', 'mw.p': 'إطارات وبطاريات وفحص سريع، في بيتك أو مكتبك.', 'mw.cta': 'اطلب زيارة', 'mw.ph': '01X XXXX XXXX', 'mw.n': 'هنكلمك نأكد الميعاد والمكان.',
  'b.pick': 'اختار فرع التركيب', 'b.maadi': 'المعادي', 'b.maadia': 'محطة موبيل، شارع 9، قدّام مترو المعادي',
  'b.shoubra': 'شبرا', 'b.shoubraa': '158 شارع جسر البحر، جنب ميدان الخلفاوي',
  'b.z1': 'زايد 1، بيفرلي هيلز', 'b.z1a': 'محطة توتال، قدّام بوابة بيفرلي هيلز، 6 أكتوبر',
  'b.z2': 'زايد 2، دهشور', 'b.z2a': 'محطة شل أوت، طريق دهشور الرابط، مقابل مدخل زايد 3',
  'b.mer': 'المرغني', 'b.mera': 'محطة مصر للبترول، شارع المرغني، قدّام بوابة 8 لنادي هليوبوليس', 'b.all': 'كل الفروع',
  'bd.h': 'تسوّق حسب الماركة',
  'tr.t': 'إطارات للمقارنة', 'tr.clear': 'مسح', 'tr.go': 'قارن',
  'ft.p': 'إطارات وبطاريات وزيوت وصيانة، في الفرع أو عندك.', 'ft.shop': 'تسوّق', 'ft.about': 'عن ناسيتا', 'ft.brands': 'علاماتنا', 'ft.faq': 'الأسئلة الشائعة',
  'ft.help': 'المساعدة', 'ft.contact': 'تواصل معنا', 'ft.ship': 'الشحن', 'ft.ret': 'الاسترجاع', 'ft.terms': 'الشروط', 'ft.priv': 'الخصوصية',
  'tb.home': 'الرئيسية', 'tb.book': 'احجز', 'tb.cart': 'السلة',
  'p.off': 'خصم 25%', 'p.left': 'متبقي {n}', 'p.add': 'أضف', 'p.cmp': 'قارن', 'p.added': 'اتضاف للسلة', 'p.w1': 'ضمان سنة', 'p.w18': 'ضمان 18 شهر', 'p.syn': 'تخليقي بالكامل', 'p.diesel': 'ديزل',
};

type Lang = 'en' | 'ar';
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

// English is read from the HTML itself so the two languages never drift apart.
const en = new Map<Element, string>();
const enPh = new Map<Element, string>();
$$('[data-i18n]').forEach((e) => en.set(e, e.innerHTML));
$$('[data-i18n-ph]').forEach((e) => enPh.set(e, (e as HTMLInputElement).placeholder));

let lang: Lang = 'en';
function setLang(next: Lang) {
  lang = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  document.title = next === 'ar' ? 'متجر ناسيتا أوتوكير — إطارات وبطاريات وزيوت وصيانة' : 'NACITA AutoCare Shop — tires, batteries, oil and service';
  $$('[data-i18n]').forEach((e) => { const k = e.getAttribute('data-i18n')!; e.innerHTML = next === 'ar' && ar[k] ? ar[k] : en.get(e)!; });
  $$('[data-i18n-ph]').forEach((e) => { const k = e.getAttribute('data-i18n-ph')!; (e as HTMLInputElement).placeholder = next === 'ar' && ar[k] ? ar[k] : enPh.get(e)!; });
  $$('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === next));
  try { localStorage.setItem('nacita-lang', next); } catch { /* ignore */ }
  document.dispatchEvent(new Event('langchange'));
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang as Lang)));
let saved: string | null = null;
try { saved = localStorage.getItem('nacita-lang'); } catch { /* ignore */ }
if (saved === 'ar' || new URLSearchParams(location.search).get('lang') === 'ar') setLang('ar');

// header: utility bar collapses on scroll
const hd = $('#hd')!;
const onScroll = () => hd.classList.toggle('min', scrollY > 80);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// mega menus: hover (desktop) + click/keyboard
const items = $$('#nav > li[data-mega]');
let closeT: number | undefined;
const closeAll = () => items.forEach((li) => { li.classList.remove('open'); li.querySelector('button')?.setAttribute('aria-expanded', 'false'); });
const openMega = (li: HTMLElement) => { clearTimeout(closeT); closeAll(); li.classList.add('open'); li.querySelector('button')?.setAttribute('aria-expanded', 'true'); };
items.forEach((li) => {
  li.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) openMega(li); });
  li.addEventListener('mouseleave', () => { closeT = window.setTimeout(closeAll, 120); });
  li.querySelector('button')!.addEventListener('click', () => (li.classList.contains('open') ? closeAll() : openMega(li)));
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); closeDrawer(); } });
document.addEventListener('click', (e) => { if (!(e.target as Element).closest('#nav')) closeAll(); });

// mobile drawer
const drawer = $('#drawer')!;
function closeDrawer() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
$('#burger')!.addEventListener('click', () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; });
$('#dclose')!.addEventListener('click', closeDrawer);
$('#dbd')!.addEventListener('click', closeDrawer);
$$('#drawer a').forEach((a) => a.addEventListener('click', closeDrawer));

// hero console: category tabs + by car / by size
$$('.tabs [data-tab]').forEach((b) => b.addEventListener('click', () => {
  $$('.tabs [data-tab]').forEach((x) => x.classList.toggle('on', x === b));
  $$('.pane').forEach((p) => p.classList.toggle('on', p.dataset.pane === b.dataset.tab));
}));
$$('.modes [data-mode]').forEach((b) => b.addEventListener('click', () => {
  $$('.modes [data-mode]').forEach((x) => x.classList.toggle('on', x === b));
  $$('[data-mode-pane]').forEach((p) => ((p as HTMLElement).hidden = p.dataset.modePane !== b.dataset.mode));
}));
$$('.ptabs button').forEach((b) => b.addEventListener('click', () => $$('.ptabs button').forEach((x) => x.classList.toggle('on', x === b))));

// ---- products (real data from the live NACITA store) ----
type P = { id: string; k: 'tires' | 'bat' | 'oil'; brand: string; name: string; spec: string; spec_ar: string; price: number; was?: number; left?: number; img: string };
const CDN = 'https://cdn.shopify.com/s/files/1/0674/7586/5910/files/';
const products: P[] = [
  { id: 'kumho-hs63', k: 'tires', brand: 'Kumho', name: 'HS63', spec: '205/65 R16 · H', spec_ar: '205/65 R16 · H', price: 4886.25, was: 6515, left: 4, img: CDN + 'tL7Kcq08Ze4Ti7E_PbYzAblUPUY0uTdjuhKFT4g6zurKIw0iwtYDdGcqvhkfLCKBJ9mVSCsJnv3dRFsiuoOCTniCMrWG-Jj-cN-_w3xHqm4xAASGPsDaVYF0uFPm_yUYI1oU4MZa-LDn0SYurCq2WkKUGcPv9TihzhvKvO4Q8bhOhix5pkbgugR_a8844124-9cd3-4609-ba5a-4d4f6bf57185.jpg?v=1795699437' },
  { id: 'conti-uc', k: 'tires', brand: 'Continental', name: 'UltraContact', spec: '195/65 R15 · H', spec_ar: '195/65 R15 · H', price: 4220.25, was: 5627, left: 4, img: CDN + 'tL7Kcq08Ze4Ti7E_PbYzAblUPUY0uTdjuhKFT4g6zurKIw0iwtYDdGcqvhkfLCKBJ9mVSCsJnv3dRFsiuoOCTniCMrWG-Jj-cN-_w3xHqm4xAASGPsDaVYF0uFPm_yUYI1oU4MZa-LDn0SYurCq2WkKUGcPv9TihzhvKvO4Q8bhOhix5pkbgugR.jpg?v=1795351584' },
  { id: 'michelin-p5', k: 'tires', brand: 'Michelin', name: 'Primacy 5', spec: '215/60 R17 · H', spec_ar: '215/60 R17 · H', price: 7005.75, was: 9341, left: 2, img: CDN + 'Michelin_Primacy_5_Tire_Showcase.png?v=1794396203' },
  { id: 'kumho-ta21', k: 'tires', brand: 'Kumho', name: 'TA21', spec: '195/60 R15 · H', spec_ar: '195/60 R15 · H', price: 3330, was: 4440, left: 8, img: CDN + 'tL7Kcq08Ze4Ti7E_PbYzAblUPUY0uTdjuhKFT4g6zurKIw0iwtYDdGcqvhkfLCKBJ9mVSCsJnv3dRFsiuoOCTniCMrWG-Jj-cN-_w3xHqm4xAASGPsDaVYF0uFPm_yUYI1oU4MZa-LDn0SYurCq2WkKUGcPv9TihzhvKvO4Q8bhOhix5pkbgugR_8661ff9b-20a0-408c-a7f1-54af1192654c.jpg?v=1795699293' },
  { id: 'durana-n80', k: 'bat', brand: 'Durana', name: 'N80 · 80A CMF', spec: 'N80 · 12V', spec_ar: 'N80 · 12 فولت', price: 2651.25, was: 3535, left: 6, img: CDN + 'n80_abad6d47-2f41-4af7-8a16-5237db228ac7.png?v=1784542683' },
  { id: 'hugel-td70l', k: 'bat', brand: 'Hugel', name: 'TD70L EFB', spec: '60A · EFB', spec_ar: '60 أمبير · EFB', price: 3963, was: 5284, left: 4, img: CDN + 'rn-image_picker_lib_temp_88c6c66d-636e-4f41-81d8-8a852183b575.jpg?v=1784552799' },
  { id: 'castrol-edge-1l', k: 'oil', brand: 'Castrol', name: 'EDGE 5W-40 A3/B4', spec: '1 L · Full synthetic', spec_ar: '1 لتر · تخليقي بالكامل', price: 866, img: CDN + 'Castrol_Edge_5W40_12X1L.jpg?v=1778661583' },
  { id: 'castrol-crb', k: 'oil', brand: 'Castrol', name: 'CRB Multi 20W-50 CH-4', spec: '22 L · Diesel', spec_ar: '22 لتر · ديزل', price: 5422, img: CDN + 'CRB_Multi_20W-50_22L__jpg.jpg?v=1781691798' },
];
const egp = (n: number) => 'EGP ' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const tr = (k: string, v: Record<string, string | number> = {}) => (lang === 'ar' ? ar[k] : { 'p.off': '25% off', 'p.left': '{n} left', 'p.add': 'Add', 'p.cmp': 'Compare', 'p.added': 'Added to cart', 'tr.t': 'tires selected to compare' }[k] ?? k).replace(/\{(\w+)\}/g, (_, x) => String(v[x]));
let filter: 'all' | 'tires' | 'bat' | 'oil' = 'all';
const grid = $('#grid')!;
const cmpSet = new Set<string>();
let cartN = 2;
function renderGrid() {
  grid.innerHTML = products.filter((p) => filter === 'all' || p.k === filter).map((p) => `
    <article class="pc rv in" data-id="${p.id}">
      ${p.was ? `<span class="tag">${tr('p.off')}</span>` : ''}
      <div class="img"><img src="${p.img}" alt="${p.brand} ${p.name}" loading="lazy"></div>
      <div><div class="br">${p.brand}</div><h3 class="ltr">${p.name}</h3></div>
      <div class="sp ${p.k === 'tires' ? '' : 'specs'}" style="${p.k === 'tires' ? '' : 'font-family:inherit;direction:inherit'}">${lang === 'ar' ? p.spec_ar : p.spec}</div>
      ${p.left ? `<span class="low">${tr('p.left', { n: p.left })}</span>` : '<span class="stock">' + (lang === 'ar' ? 'متاح' : 'In stock') + '</span>'}
      ${p.k === 'tires' ? `<label class="cmp"><input type="checkbox" ${cmpSet.has(p.id) ? 'checked' : ''}><span>${tr('p.cmp')}</span></label>` : ''}
      <div class="pr"><b class="ltr">${egp(p.price)}</b>${p.was ? `<s class="ltr">${egp(p.was)}</s>` : ''}</div>
      <div class="act"><button class="btn btn-g sm" type="button" data-add>${tr('p.add')}</button></div>
    </article>`).join('');
}
const toast = $('#toast')!;
let toastT: number | undefined;
function say(m: string) { toast.textContent = m; toast.classList.add('on'); clearTimeout(toastT); toastT = window.setTimeout(() => toast.classList.remove('on'), 1800); }
grid.addEventListener('click', (e) => {
  const b = (e.target as Element).closest('[data-add]'); if (!b) return;
  const card = b.closest('.pc')!; card.classList.add('added'); cartN += 1;
  $$('.badge').forEach((x) => (x.textContent = String(cartN))); say(tr('p.added'));
  setTimeout(() => card.classList.remove('added'), 1200);
});
const tray = $('#tray')!, trayN = $('#trayN')!;
grid.addEventListener('change', (e) => {
  const i = e.target as HTMLInputElement; if (i.type !== 'checkbox') return;
  const id = i.closest('.pc')!.getAttribute('data-id')!; i.checked ? cmpSet.add(id) : cmpSet.delete(id);
  trayN.textContent = String(cmpSet.size); (tray as HTMLElement).hidden = cmpSet.size === 0;
});
$('#trayClear')!.addEventListener('click', () => { cmpSet.clear(); renderGrid(); (tray as HTMLElement).hidden = true; });
function setFilter(f: typeof filter) { filter = f; $$('#ptabs button').forEach((x) => x.classList.toggle('on', x.dataset.f === f)); renderGrid(); }
$$('#ptabs button').forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.f as typeof filter)));
$$('[data-filter]').forEach((a) => a.addEventListener('click', () => setFilter(a.getAttribute('data-filter') as typeof filter)));
renderGrid();
const _setLang = setLang;
// re-render dynamic content when the language flips
document.addEventListener('langchange', renderGrid);

// size guide
$$('#sgs button').forEach((b) => b.addEventListener('click', () => {
  $$('#sgs button').forEach((x) => x.classList.toggle('on', x === b));
  $$('#sgx > div').forEach((d) => d.classList.toggle('on', d.dataset.k === b.dataset.k));
}));
// scroll reveal
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
$$('section .sh, .dl, .cat, .sg-card, .mwc, .sv2, .brp, .bgrid a').forEach((e) => { e.classList.add('rv'); io.observe(e); });
