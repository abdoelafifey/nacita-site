import './shop.css';
import { branches } from '../branches';

const ar: Record<string, string> = {
  // promo + header
  'pb.tag': 'عرض', 'pb.1': 'اشترِ 3 إطارات وخد الرابع مجانًا', 'pb.1l': 'تسوّق الإطارات', 'pb.2': 'خصم 25% على كل الإطارات، يتطبّق تلقائيًا في السلة', 'pb.2l': 'شوف الإطارات', 'u.biz': 'للشركات', 'u.track': 'تتبّع طلبك',
  's.ph': 'ابحث بمقاس الإطار أو العربية أو المنتج', 't.mycar': 'عربيتي', 't.mycarv': 'أضف عربيتك',
  'n.grp': 'مجموعة ناسيتا', 'sw.group': 'مجموعة ناسيتا', 'n.shop': 'المتجر', 'n.tires': 'الإطارات', 'n.svc': 'الخدمات', 'n.svc2': 'الخدمات', 'n.mw': 'الورشة المتنقلة', 'n.mw2': 'الورشة المتنقلة', 'n.br': 'الفروع', 'n.off': 'العروض', 'n.book': 'احجز خدمة',
  'm.promo': 'عروض الإطارات', 'm.promop': 'خصم 25% على كل الإطارات، يتطبّق تلقائيًا عند الدفع.', 'm.seeoffers': 'شوف العروض', 'm.brand': 'حسب الماركة', 'm.type': 'حسب النوع',
  'm.t1': 'ملاكي', 'm.t3': 'نقل خفيف', 'm.t6': 'نقل ثقيل (TBR)', 'm.all': 'كل الإطارات', 'm.bycar': 'دوّر بالعربية', 'm.bysize': 'دوّر بالمقاس', 'm.showfit': 'اعرض المناسب', 'm.showtires': 'اعرض الإطارات', 'm.howsize': 'إزاي أقرا المقاس؟',
  'm.promo3': 'تركيب مظبوط', 'm.promop3': 'تركيب وترصيص وضبط زوايا وأكتر، في فروعنا أو عند بابك.', 'm.book': 'احجز خدمة', 'm.stires': 'خدمات الإطارات', 'm.scar': 'صيانة العربية', 'm.more': 'المزيد',
  's1': 'تركيب إطارات', 's2': 'ترصيص الكفرات', 's3': 'ضبط الزوايا', 's4': 'إصلاح الإطارات', 's5': 'نفخ بالنيتروجين', 's6': 'خدمة البطاريات', 's10': 'فحص العربية',
  // hero
  'h.eye': 'إطارات · بطاريات · زيوت · خدمة', 'h.h1': 'إطارات جديدة،<br>نركّبها لك أينما كنت.', 'h.p': 'اشترِ أونلاين، وركّب في أي فرع من فروع ناسيتا أو في بيتك مع الورشة المتنقلة.',
  'c.tires': 'الإطارات', 'c.bat': 'البطاريات', 'c.oil': 'الزيوت', 'c.svc': 'الخدمات', 'c.bycar': 'بالعربية', 'c.bysize': 'بالمقاس',
  'f.make': 'الماركة', 'f.model': 'الموديل', 'f.year': 'السنة', 'f.width': 'العرض', 'f.ratio': 'النسبة', 'f.rim': 'القطر', 'f.fitat': 'مكان التركيب', 'f.branch': 'اختار الفرع', 'f.home': 'في البيت',
  'c.find': 'دوّر على إطارات', 'c.save': 'احفظ العربية في «عربيتي»', 'c.savep': 'هنعرض لك الإطارات والبطاريات المناسبة ليها بس.', 'c.read': 'إزاي أقرا مقاس الإطار؟', 'c.pop': 'مقاسات شائعة:',
  // mobile workshop
  'mw.engine': 'المحرك', 'mw.oil': 'تغيير الزيت', 'mw.wash': 'غسيل العربية', 'mw.h': 'إحنا<br>بنجيلك.', 'mw.p': 'إطارات وبطاريات وزيوت وفحص للمحرك وغسيل، في بيتك أو مكتبك. من غير ما تروح فرع.',
  'mw.fee': 'رسوم الزيارة من — جنيه', 'mw.req': 'اطلب زيارة', 'mw.call': 'أو اتصل على 19725', 'mw.live': 'مباشر · العربيات خارجة دلوقتي', 'mw.stuck': 'عربيتك وقفت؟ كاوتش مفشوش أو بطارية فاضية؟',
  'mw.eta': 'أقرب عربية النهارده', 'mw.time': 'النهارده · 4:30 م', 'mw.book': 'احجز أونلاين', 'mw.wa': 'ابعتلنا موقعك على واتساب', 'mw.c': 'اتصل على 19725',
  'st1.t': 'اطلب زيارة', 'st1.p': 'أونلاين في دقيقة، أو على واتساب، أو اتصل على 19725.', 'st2.t': 'بنأكد معاك الميعاد', 'st2.p': 'فريقنا بيتصل بيك عشان نحدد الوقت والمكان.',
  'st3.t': 'بنوصلك لحد عندك', 'st3.p': 'التركيب في بيتك أو مكتبك. من غير ما تروح فرع.', 'st4.t': 'بتشتري إطارات أونلاين؟', 'st4.p': 'اختار «في البيت» من البحث فوق. هنجيب لك الإطارات ونركّبها مكانك.',
  // categories
  'cat.h': 'عربيتك<br>محتاجة إيه؟', 'cat.p': 'كل اللي تحتاجه للطريق، بيتفحص ويتركّب على إيد فنيينا.', 'cat.most': 'الأكثر شراءً', 'cat.pop': 'شائع',
  'ty1': 'ملاكي', 'ty2': 'SUV و4×4', 'ty3': 'نقل خفيف', 'ty4': 'رن فلات', 'ty5': 'سيمي سليك', 'ty6': 'نقل وأتوبيس', 'cat.shopall': 'تسوّق كل الإطارات',
  'cat.oil': 'الزيوت والسوائل', 'cat.care': 'العناية بالعربية', 'cat.carep': 'إكسسوارات · تنظيف',
  // best sellers
  'bs.h': 'الأكثر مبيعًا', 'bs.all': 'الكل', 'tg.best': 'الأكثر مبيعًا', 'tg.rec': 'موصى به', 'tg.prem': 'بريميوم', 'p.cmp': 'قارن', 'o.china': '· الصين', 'o.egypt': '· مصر', 'o.turkey': '· تركيا',
  'w.2y': 'ضمان سنتين', 'w.1y': 'ضمان سنة', 'w.18m': 'ضمان 18 شهر', 'p.save': 'وفّر', 'p.vat': 'شامل الضريبة', 'p.in': 'متاح', 'p.low': 'كمية محدودة', 'p.buy': 'اشترِ الآن', 'p.add': 'أضف',
  'in.t': 'قسّط مع',
  // trust
  'rv.n': 'من أكتر من 3,000 تقييم على جوجل', 'rv.q': '«شكر خاص لمحمود الفني، اللي أنقذني من شراء عربية فيها عيوب كتير مستخبية.»', 'rv.by': 'أدهم إبراهيم · تقييم على خرائط جوجل', 'rv.all': 'اقرأ كل التقييمات على جوجل',
  'wy.eye': 'ليه ناسيتا', 'wy.h': 'اشترِ أونلاين،<br>وركّب صح.', 'hw.eye': 'إزاي بيشتغل',
  'hw1.t': 'اختار إطارك', 'hw1.p': 'دوّر بالمقاس أو بالعربية. مش متأكد؟ اتصل على 19725.', 'hw2.t': 'اطلب أونلاين', 'hw2.p': 'بالكارت أو بالتقسيط. بتشوف السعر كامل قبل ما تدفع.', 'hw3.t': 'ركّبه', 'hw3.p': 'في الفرع، أو في بيتك مع الورشة المتنقلة. الفحص مجاني.',
  // services
  'sv.h': 'خدمات بأسعار واضحة من الأول.', 'sv.all': 'كل الخدمات', 'sv.from': 'من', 'sv.book': 'احجز', 'sv.req': 'عند الطلب', 'pk1': 'فحص مجاني للعربية مع كل خدمة', 'pk2': 'تعبئة فريون التكييف من 500 جنيه',
  // branches
  'bn.h': '16 فرع في القاهرة والجيزة والإسكندرية.', 'bn.cg': 'القاهرة والجيزة', 'bn.alx': 'الإسكندرية', 'bn.eye': 'اختار فرعك', 'bn.t': 'اختار الفرع اللي هتركّب فيه', 'bn.p': 'التركيب والمخزون بيختلفوا من فرع لفرع', 'bn.go': 'اختار الفرع',
  // business
  'bz.eye': 'للشركات', 'bz.h': 'عندك أسطول<br>أو ورشة؟', 'bz.p': 'أسعار للشركات وتوريد بالجملة، مباشرة من ناسيتا. اختار اللي يناسبك.', 'bz.inc': 'يشمل',
  'bz.f.chip': 'للأساطيل', 'bz.f.h': 'للأساطيل', 'bz.f.p': 'عربيات شركات أو توصيل أو رايد هيلنج. عرض سعر واحد لكل عربياتك، والتركيب في المكان المناسب لك.', 'bz.f1': 'أسعار شركات على الإطارات والبطاريات والزيوت', 'bz.f2': 'التركيب في الفرع أو مع الورشة المتنقلة', 'bz.f3': 'فاتورة شهرية لشركتك', 'bz.f.cta': 'اطلب عرض سعر للأسطول', 'bz.f.or': 'أو اتصل على 19725',
  'bz.w.chip': 'للورش', 'bz.w.h': 'للورش', 'bz.w.p': 'جراجات ومراكز صيانة محتاجة زيوت وقطع غيار بالجملة بأسعار التجار.', 'bz.w1': 'زيوت كاسترول بأسعار الجملة', 'bz.w2': 'عبوات كبيرة: 4 لتر و5 لتر', 'bz.w3': 'توصيل لحد ورشتك', 'bz.w.cta': 'اطلب أسعار الجملة', 'bz.w.or': 'شوف تشكيلة كاسترول',
  // brands
  'bd.h': 'الماركات اللي بنركّبها.', 'bd.cp': 'شريك كاسترول الرسمي',
  // footer
  'ft.p': 'إطارات وبطاريات وزيوت وصيانة للعربيات من 2010. بنركّب في فروعنا أو مكانك.', 'ft.call': 'اتصل على 19725', 'ft.shop': 'المتجر', 'ft.insp': 'فحص العربية', 'ft.biz': 'للشركات', 'ft.fleet': 'عرض سعر للأسطول', 'ft.cw': 'كاسترول جملة', 'ft.co': 'الشركة',
  'ft.about': 'عن ناسيتا', 'ft.brands': 'الماركات اللي بنبيعها', 'ft.tips': 'نصائح وأخبار', 'ft.sn': 'أخبار سايلون', 'ft.faq': 'الأسئلة الشائعة', 'ft.contact': 'تواصل معنا',
  'ft.copy': '© 2026 ناسيتا أوتو كير', 'ft.tax': 'رقم التسجيل الضريبي', 'ft.ship': 'الشحن', 'ft.ret': 'الاسترجاع', 'ft.terms': 'الشروط', 'ft.priv': 'الخصوصية', 'ft.pay': 'كارت · تقسيط بنكي · تطبيقات التقسيط',
  'tr.t': 'إطارات متحدّدة للمقارنة', 'tr.clear': 'مسح', 'tr.go': 'قارن', 'tb.home': 'الرئيسية', 'tb.book': 'احجز', 'tb.cart': 'السلة',
};
const t = { added: { en: 'Added to cart', ar: 'اتضاف للسلة' } };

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
  document.title = next === 'ar' ? 'متجر ناسيتا أوتو كير — إطارات وبطاريات وزيوت وصيانة' : 'NACITA AutoCare Shop — tires, batteries, oil and service';
  $$('[data-i18n]').forEach((e) => { const k = e.getAttribute('data-i18n')!; e.innerHTML = next === 'ar' && ar[k] ? ar[k] : en.get(e)!; });
  $$('[data-i18n-ph]').forEach((e) => { const k = e.getAttribute('data-i18n-ph')!; (e as HTMLInputElement).placeholder = next === 'ar' && ar[k] ? ar[k] : enPh.get(e)!; });
  $$('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === next));
  try { localStorage.setItem('nacita-lang', next); } catch { /* ignore */ }
  updateTray(); syncFind();
  dispatchEvent(new Event('langchange'));
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang as Lang)));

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
$$('.mega a').forEach((a) => a.addEventListener('click', closeAll));

// placeholder links never jump to the top
document.addEventListener('click', (e) => { const a = (e.target as Element).closest('a[href="#"]'); if (a) e.preventDefault(); });

// mobile drawer
const drawer = $('#drawer')!;
function closeDrawer() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
$('#burger')!.addEventListener('click', () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; });
$('#dclose')!.addEventListener('click', closeDrawer);
$('#dbd')!.addEventListener('click', closeDrawer);
$$('#drawer a').forEach((a) => a.addEventListener('click', closeDrawer));

// ---- hero search console ----
let tab: 'tires' | 'bat' | 'oil' | 'svc' = 'tires';
let mode: 'car' | 'size' = 'car';
const label = { tires: ['Find tires', 'دوّر على إطارات'], bat: ['Find batteries', 'دوّر على بطاريات'], oil: ['Find oil', 'دوّر على زيت'], svc: ['Book a service', 'احجز خدمة'] } as const;
function syncFind() {
  const lbl = $('#findLbl')!; lbl.removeAttribute('data-i18n'); lbl.textContent = label[tab][lang === 'ar' ? 1 : 0];
  const carFields = ['make', 'model', 'year']; const sizeFields = ['width', 'ratio', 'rim'];
  const showSize = tab === 'tires' && mode === 'size';
  $$('#fields .cell[data-f]').forEach((c) => {
    const f = c.dataset.f!;
    if (tab === 'svc') (c as HTMLElement).hidden = !(f === 'make' || f === 'model');
    else (c as HTMLElement).hidden = showSize ? !sizeFields.includes(f) : !carFields.includes(f);
  });
  const modes = $('#modes')!; modes.hidden = tab !== 'tires';
  ($('#findBtn') as HTMLAnchorElement).href = tab === 'svc' ? '#fit' : '#best';
}
$$('.ctab').forEach((b) => b.addEventListener('click', () => { tab = b.dataset.tab as typeof tab; $$('.ctab').forEach((x) => x.classList.toggle('on', x === b)); syncFind(); }));
$$('.mode').forEach((b) => b.addEventListener('click', () => { mode = b.dataset.mode as typeof mode; $$('.mode').forEach((x) => x.classList.toggle('on', x === b)); syncFind(); }));
$$('#fields select').forEach((s) => s.addEventListener('change', () => { s.parentElement!.querySelector('.val')!.textContent = (s as HTMLSelectElement).value; }));
$$('#fitt button').forEach((b) => b.addEventListener('click', () => $$('#fitt button').forEach((x) => x.classList.toggle('on', x === b))));
$('#findBtn')!.addEventListener('click', () => { if (tab === 'tires' || tab === 'bat') setFilter(tab === 'bat' ? 'bat' : 'tires'); });
syncFind();

// ---- best sellers: filter, carousel, compare, cart ----
let filter = 'all';
const prods = $('#prods')!;
function setFilter(f: string) {
  filter = f;
  $$('#ptabs .ptab').forEach((x) => x.classList.toggle('on', x.dataset.f === f));
  $$('.pc', prods).forEach((p) => ((p as HTMLElement).hidden = !(f === 'all' || p.dataset.k === f)));
  prods.scrollTo({ left: 0 }); navState();
}
$$('#ptabs .ptab').forEach((b) => b.addEventListener('click', () => setFilter(b.dataset.f!)));
$$('[data-filter]').forEach((a) => a.addEventListener('click', () => setFilter(a.getAttribute('data-filter')!)));
const prev = $('#pPrev') as HTMLButtonElement, next = $('#pNext') as HTMLButtonElement;
const step = () => ($('.pc:not([hidden])', prods) as HTMLElement).offsetWidth + 16;
const dirf = () => (document.dir === 'rtl' ? -1 : 1);
function navState() { const max = prods.scrollWidth - prods.clientWidth - 2; const x = Math.abs(prods.scrollLeft); prev.disabled = x <= 2; next.disabled = x >= max; }
prev.addEventListener('click', () => prods.scrollBy({ left: -step() * dirf(), behavior: 'smooth' }));
next.addEventListener('click', () => prods.scrollBy({ left: step() * dirf(), behavior: 'smooth' }));
prods.addEventListener('scroll', navState, { passive: true }); addEventListener('resize', navState); navState();

const toast = $('#toast')!; let toastT: number | undefined;
const say = (m: string) => { toast.textContent = m; toast.classList.add('on'); clearTimeout(toastT); toastT = window.setTimeout(() => toast.classList.remove('on'), 1800); };
let cartN = 2;
prods.addEventListener('click', (e) => {
  const b = (e.target as Element).closest('[data-add]'); if (!b) return;
  const card = b.closest('.pc')!; card.classList.add('added'); cartN += 1;
  $('#cartN')!.textContent = String(cartN); const c = $('#cart')!; c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 300);
  say(t.added[lang]); setTimeout(() => card.classList.remove('added'), 1200);
});
const tray = $('#tray') as HTMLElement, trayN = $('#trayN')!;
let cmp = 0;
function updateTray() { trayN.textContent = String(cmp); tray.hidden = cmp === 0; }
prods.addEventListener('change', (e) => { const i = e.target as HTMLInputElement; if (i.type !== 'checkbox') return; cmp += i.checked ? 1 : -1; updateTray(); });
$('#trayClear')!.addEventListener('click', () => { $$<HTMLInputElement>('.cmp input', prods).forEach((i) => (i.checked = false)); cmp = 0; updateTray(); });

// ---- reveal on scroll ----
const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
$$('.sec-t,.bs-h,.pc,.step,.tile,.sc,.perk,.door,.how,.tph,.tcopy>div:first-child,.br-copy>*,.br-map,.biz-h,.br-h,.mw-card,.inst').forEach((el, i) => { el.classList.add('rv'); (el as HTMLElement).style.setProperty('--d', `${(i % 4) * 0.07}s`); io.observe(el); });

// ---- branch picker (shared with the Group page through localStorage) ----
const flat = [...branches.cairo.map(([e, a]) => ({ e, a, g: 1 })), ...branches.alex.map(([e, a]) => ({ e, a, g: 2 }))];
let sel: number | null = null;
try { const v = localStorage.getItem('nacita-branch'); if (v !== null && flat[+v]) sel = +v; } catch { /* ignore */ }
const bdlg = $('#bdlg') as HTMLElement;
const bname = () => (sel === null ? '' : lang === 'ar' ? flat[sel].a : flat[sel].e);
function paintBranch() {
  ['#bd1', '#bd2'].forEach((q, gi) => { const box = $(q)!; box.innerHTML = ''; flat.forEach((b, i) => { if (b.g !== gi + 1) return; const c = document.createElement('button'); c.type = 'button'; c.className = 'chip' + (sel === i ? ' on' : ''); c.textContent = lang === 'ar' ? b.a : b.e; c.addEventListener('click', () => { sel = i; try { localStorage.setItem('nacita-branch', String(i)); } catch { /* ignore */ } paintBranch(); closeB(); }); box.appendChild(c); }); });
  const f = $('#fitBranch')!, bt = $('#bTitle')!;
  if (sel === null) { f.setAttribute('data-i18n', 'f.branch'); bt.setAttribute('data-i18n', 'bn.t'); f.innerHTML = lang === 'ar' ? ar['f.branch'] : en.get(f) ?? 'Choose branch'; bt.innerHTML = lang === 'ar' ? ar['bn.t'] : en.get(bt) ?? 'Pick the branch you fit at'; }
  else { f.removeAttribute('data-i18n'); bt.removeAttribute('data-i18n'); f.textContent = bname(); bt.textContent = lang === 'ar' ? `الفرع المختار: ${bname()}` : `Selected branch: ${bname()}`; }
}
function openB() { bdlg.hidden = false; document.body.style.overflow = 'hidden'; }
function closeB() { bdlg.hidden = true; document.body.style.overflow = ''; }
$$('[data-pick-branch]').forEach((b) => b.addEventListener('click', openB));
$('#fitt [data-fit=branch]')!.addEventListener('click', openB);
$$('[data-close]', bdlg).forEach((b) => b.addEventListener('click', closeB));
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !bdlg.hidden) closeB(); });
window.addEventListener('langchange', paintBranch);
paintBranch();

// ---- boot ----
let saved: string | null = null;
try { saved = localStorage.getItem('nacita-lang'); } catch { /* ignore */ }
if (saved === 'ar' || new URLSearchParams(location.search).get('lang') === 'ar') setLang('ar');
