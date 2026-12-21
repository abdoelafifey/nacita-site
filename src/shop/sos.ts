import { $, esc, tr, reg, isAr, onLang, lockScroll, areaOf, areaBtnHTML, openArea, money, cart, fitting } from './shell';
import { soonestOf, soonLabel } from './bookdata';
import { nearestArea } from './areas';
import { isoDay, pickArea } from './shell';

reg({
  'sos.safe': 'ركّن على جنب، وشغّل الفلاشر، وابعد عن الطريق.', 'sos.loc': 'استخدم موقعي', 'sos.finding': 'بنحدد مكانك…', 'sos.locbad': 'مقدرناش نحدد مكانك. اختار منطقتك بإيدك.', 'sos.far': 'شكلك برّه المناطق اللي بنغطيها. اتصل بينا.',
  'sos.notoday': 'مفيش ميعاد فاضي النهارده. اتصل بينا ونشوفلك حل.', 'sos.later': 'أو احجز أقرب ميعاد فاضي:',
  'sos.t': 'عربيتك واقفة؟', 'sos.p': 'قولنا إيه اللي حصل وإنت فين، ونطلعلك أقرب ميعاد فاضي للورشة المتنقلة.',
  'sos.q1': 'إيه اللي حصل؟', 'sos.bat': 'البطارية فاضية', 'sos.batp': 'العربية مش بتدور', 'sos.tire': 'إطار مثقوب أو تالف', 'sos.tirep': 'تصليح أو تغيير في مكانك', 'sos.new': 'محتاج إطارات جديدة دلوقتي', 'sos.newp': 'تركيب في مكانك',
  'sos.q2': 'إنت فين؟', 'sos.area': 'اختار منطقتك',
  'sos.cov': 'بنغطي', 'sos.fee': 'رسوم الزيارة', 'sos.win': 'أقرب ميعاد فاضي', 'sos.none': 'مفيش ميعاد فاضي دلوقتي، اتصل بينا.',
  'sos.note': 'ده أقرب ميعاد فاضي عندنا للحجز. التأكيد بيوصلك برسالة وعلى واتساب، ومفيش موعد وصول مضمون قبل التأكيد.',
  'sos.book': 'احجز الميعاد ده', 'sos.cart': 'ضيف للسلة واحجز الميعاد ده', 'sos.call': 'اتصل 19725', 'sos.wa': 'ابعت موقعك على واتساب', 'sos.other': 'مشكلة تانية؟ اتصل بينا', 'sos.x': 'قفل',
  'sos.for': 'محتاجه دلوقتي؟', 'sos.forp': 'لو عايزه يتركّب في مكانك في أقرب ميعاد.',
});

export type SosOpts = { svc?: 'battery' | 'repair' | 'fitting'; product?: { id: string; qty: number; name: string } };
let locBusy = false, locErr = '';
let el: HTMLElement | null = null, svc: string = '', opts: SosOpts = {}, last: Element | null = null;
const ic = (n: string) => `<svg class="ic"><use href="#i-${n}"></use></svg>`;
const opt = (k: string, i: string, t: string, p: string) => `<button type="button" class="sos-o${svc === k ? ' on' : ''}" data-sosvc="${k}" role="radio" aria-checked="${svc === k}"><span class="sos-i">${ic(i)}</span><span><b>${t}</b><small>${p}</small></span></button>`;

function body() {
  const a = areaOf(), so = svc && a ? soonestOf('home') : null;
  const q1 = opts.product ? `<div class="sos-pr">${ic('check')}<span>${esc(opts.product.name)}</span></div>` : `<div class="sos-s"><h4>${tr('sos.q1', 'What happened?')}</h4><div class="sos-os" role="radiogroup">${opt('battery', 'bat', tr('sos.bat', 'Dead battery'), tr('sos.batp', 'The car will not start'))}${opt('repair', 'tire', tr('sos.tire', 'Flat or damaged tire'), tr('sos.tirep', 'Repair or change it where you are'))}${opt('fitting', 'tire', tr('sos.new', 'Need new tires now'), tr('sos.newp', 'Fitted where you are'))}</div></div>`;
  const q2 = `<div class="sos-s"><h4>${tr('sos.q2', 'Where are you?')}</h4><button type="button" class="sos-loc" data-sosloc>${ic('locate')}<span>${locBusy ? tr('sos.finding', 'Finding you…') : tr('sos.loc', 'Use my location')}</span></button>${locErr ? `<p class="sos-le">${locErr}</p>` : ''}<button type="button" class="asel${a ? '' : ' ph'}" data-sosarea>${a ? areaBtnHTML() : `${ic('pin')}<span class="an">${tr('sos.area', 'Choose your area')}</span>${ic('chev').replace('class="ic"', 'class="ic chv"')}`}</button></div>`;
  let res = '';
  if (svc && a) {
    const td = isoDay(new Date()), today = !!so && so[0] === td, mob = matchMedia('(max-width:640px)').matches;
    const when = so ? soonLabel('home', so, tr('wh.today', 'Today'), tr('wh.tom', 'Tomorrow')) : '';
    const href = so ? `/shop/book/?s=${svc}&w=home&d=${so[0]}&t=${so[1]}` : '/shop/book/?s=mobile';
    const book = so ? (opts.product ? `<button type="button" class="btn ${mob ? 'btn-out' : 'btn-brand'}" data-sosgo="${so[0]}|${so[1]}">${tr('sos.cart', 'Add to cart and book this window')}</button>` : `<a class="btn ${mob ? 'btn-out' : 'btn-brand'}" href="${href}">${tr('sos.book', 'Book this window')}</a>`) : '';
    const callPrimary = mob || !today;
    const call = `<a class="btn ${callPrimary ? 'btn-brand' : 'btn-out'}" href="tel:19725">${ic('phone')}${tr('sos.call', 'Call 19725')}</a>`;
    res = `<div class="sos-r"><p class="sos-v">${ic('check')}<span>${tr('sos.cov', 'We cover')} <b>${esc(isAr() ? a.ar : a.en)}</b> · ${tr('sos.fee', 'Visit fee')} <b>${money(a.fee)}</b></span></p>
${today ? `<div class="sos-w">${ic('clock')}<span><small>${tr('sos.win', 'Earliest free window')}</small><b>${when}</b></span></div><p class="sos-n">${tr('sos.note', 'This is the earliest free window in our booking. Confirmation reaches you by SMS and WhatsApp. No arrival time is guaranteed before it is confirmed.')}</p>` : `<p class="sos-no">${ic('info')}<span>${tr('sos.notoday', 'No free window today. Call us and we will find a way.')}</span></p>`}
<div class="sos-a">${callPrimary ? call + (today ? book : '') : book + call}</div>${!today && so ? `<p class="sos-lt">${tr('sos.later', 'Or book the earliest free window:')} <a href="${opts.product ? '#' : href}"${opts.product ? ` data-sosgo="${so[0]}|${so[1]}"` : ''}>${when}</a></p>` : ''}</div>`;
  }
  return `<div class="hdr"><div><h3 id="sosT">${tr('sos.t', 'Stuck on the road?')}</h3><p class="bsub">${tr('sos.p', 'Tell us what happened and where you are. We find the earliest free window for the Mobile Workshop.')}</p></div><button class="x" type="button" data-sosx aria-label="${tr('sos.x', 'Close')}">${ic('x')}</button></div><p class="sos-safe">${ic('info')}<span>${tr('sos.safe', 'Park safely, switch on your hazard lights and stay away from traffic.')}</span></p>${q1}${q2}${res}<p class="sos-f"><a href="tel:19725">${tr('sos.other', 'Something else? Call us')}</a><a href="https://wa.me/" target="_blank" rel="noopener">${ic('chat')}${tr('sos.wa', 'WhatsApp your location')}</a></p>`;
}
function locate() {
  if (locBusy) return; locErr = '';
  if (!navigator.geolocation) { locErr = tr('sos.locbad', 'We could not find you. Choose your area.'); paint(); return; }
  locBusy = true; paint();
  navigator.geolocation.getCurrentPosition((p) => {
    locBusy = false; const n = nearestArea(p.coords.latitude, p.coords.longitude);
    if (!n || n.km > 35) { locErr = tr('sos.far', 'You look to be outside our areas. Call us.'); paint(); return; }
    pickArea(n.k); paint();
  }, () => { locBusy = false; locErr = tr('sos.locbad', 'We could not find you. Choose your area.'); paint(); }, { timeout: 8000, maximumAge: 300000 });
}
function paint() { if (el) $('.pn', el)!.innerHTML = body(); }
function ensure() {
  if (el) return el;
  el = document.createElement('div'); el.className = 'bdlg sos'; el.id = 'sos'; el.hidden = true;
  el.innerHTML = `<div class="bd" data-sosx></div><div class="pn" role="dialog" aria-modal="true" aria-labelledby="sosT"></div>`;
  document.body.appendChild(el);
  el.addEventListener('click', (e) => {
    const t = e.target as Element;
    if (t.closest('[data-sosx]')) { close(); return; }
    const s = t.closest<HTMLElement>('[data-sosvc]'); if (s) { svc = s.dataset.sosvc!; paint(); return; }
    if (t.closest('[data-sosloc]')) { locate(); return; }
    if (t.closest('[data-sosarea]')) { openArea(() => paint()); return; }
    const g = t.closest<HTMLElement>('[data-sosgo]'); if (g) e.preventDefault(); if (g && opts.product) { const [d, tm] = g.dataset.sosgo!.split('|'); cart.add(opts.product.id, opts.product.qty); fitting.set({ mode: 'home' }); location.href = `/shop/cart/?d=${d}&t=${tm}`; }
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && el && !el.hidden && !document.querySelector<HTMLElement>('#bdlg:not([hidden])')) close(); });
  onLang(paint); addEventListener('areachange', paint);
  return el;
}
function close() { if (!el || el.hidden) return; el.hidden = true; lockScroll(false); (last as HTMLElement | null)?.focus?.(); }
export function openSos(o: SosOpts = {}) {
  last = document.activeElement; opts = o; svc = o.svc ?? ''; ensure(); paint(); el!.hidden = false; lockScroll(true);
  $<HTMLElement>('.sos-o, .asel', el!)?.focus();
}
document.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-sos]')) { e.preventDefault(); openSos(); } });
