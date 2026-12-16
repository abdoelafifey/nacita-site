import './service.css';
import { page, faq, sectionHead, ic, reg, tr, $, esc } from './x';
import { svcs, byId, L, type Svc } from './svcdata';
import { money, mycar, openCar, carUrl, branchName, areaOf, isAr } from './shell';
import { carName, tireOf, type Car } from './cars';
import { bookSvc, soonestOf, soonLabel, type Where } from './bookdata';
import { gsap, ScrollTrigger, reduce } from './motion';

/*
 * Single service page (client comment 34): shorter, interactive, and tied to the driver's car.
 * The booking card up top shows the car from "My car", the price and time, branch or Mobile Workshop
 * and the earliest free time; a short "Does your car need it?" check answers on tap.
 * Prices, durations and free times come from the same placeholder data as the booking page.
 */

reg({
  'x.home': 'الرئيسية', 'sd.crumb': 'الخدمات', 'sd.book': 'احجز الخدمة', 'sd.from': 'يبدأ من', 'sd.freeb': 'مجانًا', 'sd.min': 'دقيقة',
  'sv.car': 'عربيتك', 'sv.chg': 'غيّر', 'sv.add': 'أضف عربيتك', 'sv.addp': 'علشان نعرف الخدمة لأنهي عربية', 'sv.size': 'مقاس إطاراتها', 'sv.fit': 'إطارات تركبها', 'sv.bat': 'بطاريات تركبها',
  'sv.br': 'في الفرع', 'sv.brp': 'من غير رسوم زيارة', 'sv.mw': 'الورشة المتنقلة', 'sv.mwp': 'بنيجيلك البيت أو الشغل', 'sv.fee': '+ رسوم زيارة حسب منطقتك', 'sv.feea': '+ رسوم زيارة',
  'sv.soon': 'أقرب ميعاد فاضي', 'sv.today': 'النهارده', 'sv.tom': 'بكرة', 'sv.nearb': 'في أقرب فرع ليك', 'sv.neara': 'في منطقتك',
  'sv.t1': 'تأكيد فوري', 'sv.t2': 'الدفع بعد الخدمة', 'sv.about': 'حوالي', 'sv.f3': 'فحص مجاني للعربية',
  'sv.need': 'عربيتك محتاجاها؟', 'sv.needp': 'دوس على اللي بتلاحظه، وهنقولك على طول.', 'sv.none': 'مفيش حاجة من دول', 'sv.nonep': 'العربية ماشية تمام',
  'sv.r0': 'اختار علامة أو أكتر من اللي فوق.', 'sv.ryes': 'غالبًا {car} محتاجة {svc}.', 'sv.ryes0': 'غالبًا عربيتك محتاجة {svc}.', 'sv.ryesp': 'الفني بيفحصها الأول ويقولك قبل أي شغل، والفحص مجاني مع الخدمة.',
  'sv.rno': 'غالبًا مش محتاجاها دلوقتي.', 'sv.rnop': 'تقدر تستنى. ولو حسّيت بأي حاجة بعدين، الفحص مجاني مع أي خدمة.', 'sv.other': 'شوف باقي الخدمات',
  'sv.visit': 'زيارتك خطوة بخطوة', 'sv.visitp': 'كل خدمة بتتعمل بمعدات معايرة وعلى إيد فنيين معتمدين.', 'sv.incl': 'بتشمل', 'sv.more': 'خدمات ممكن تحتاجها معاها', 'sv.fq': 'أسئلة شائعة', 'sv.fqp': 'لو محتاج حاجة تانية، كلّمنا على 19725.',
  'sv.ftires': 'مجاني مع الإطارات', 'sv.chips2': 'في الفرع أو عندك',
  'sv.fits': 'مناسبة لـ{car}', 'sv.same': 'بتتعمل في نفس الزيارة', 'sv.addv': 'ضيفها للزيارة', 'sv.added': 'اتضافت لزيارتك', 'sv.morep': 'ضيفها لنفس الزيارة، والإجمالي بيتحدث في الحجز على طول.',
  'sv.tot': 'إجمالي الزيارة من', 'sv.yv': 'زيارتك', 'sv.totl': 'الإجمالي من', 'sv.time': 'الوقت', 'sv.bookv': 'احجز الزيارة',
});

/** Photo for each visit step: [file, focus, zoom]. The image changes as the steps scroll by. */
const VIS: Record<string, [string, string, number?][]> = {
  tires: [['ct-hero', '50% 50%'], ['br-hero', '50% 55%'], ['s-fitting', '50% 50%']],
  balancing: [['mw-job-tire', '50% 50%'], ['s-balancing', '50% 50%'], ['mw-job-check', '50% 50%']],
  alignment: [['s-alignment', '38% 66%', 1.45], ['s-alignment', '82% 36%', 1.7], ['mw-job-check', '50% 50%']],
  nitrogen: [['mw-job-tire', '50% 50%'], ['s-nitrogen', '50% 50%'], ['mw-job-check', '50% 50%']],
  nontire: [['ct-hero', '50% 50%'], ['mw-job-check', '50% 50%'], ['s-battery', '50% 50%']],
};
const nf = (v: number, d = 0) => v.toLocaleString(isAr() ? 'ar-EG' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const ard = (v: string | number) => (isAr() ? String(v).replace(/\d/g, (c) => '٠١٢٣٤٥٦٧٨٩'[Number(c)]) : String(v));
const fmt = (k: string, v: Record<string, string>) => Object.entries(v).reduce((t, [a, b]) => t.replace(`{${a}}`, b), k);

const s: Svc = byId(new URLSearchParams(location.search).get('id') || '');
const b = bookSvc(s.book);
const tireSvc = s.id !== 'nontire';
let where: Where = 'branch';
const picked = new Set<number>(); let none = false;
/* services added to the same visit from "You may need these with it"; they add to the card's total and the booking link */
const added = new Set<string>();
const others = svcs.filter((x) => x.id !== s.id && bookSvc(x.book));
const addedB = () => others.filter((x) => added.has(x.id)).map((x) => bookSvc(x.book)!);
const totP = () => (b?.price ?? 0) + addedB().reduce((a, x) => a + x.price, 0);
const moreN = (n: number) => (isAr() ? (n === 1 ? 'خدمة كمان' : n === 2 ? 'خدمتين كمان' : `${ard(n)} خدمات كمان`) : `${n} more service${n === 1 ? '' : 's'}`);
const totM = () => (b?.min ?? 0) + addedB().reduce((a, x) => a + x.min, 0);

const title = () => L(s.title.en, s.title.ar);
const priceTxt = () => (totP() ? money(totP()) : tr('sd.freeb', 'Free'));
const minOf = (m: number) => `${tr('sv.about', 'About')} ${ard(m)} ${tr('sd.min', 'min')}`;
const minTxt = () => (b ? minOf(totM()) : '');
const ownMin = () => (b ? minOf(b.min) : '');
function bookUrl(so?: [string, string] | null) {
  const p = new URLSearchParams({ s: [s.book, ...others.filter((x) => added.has(x.id)).map((x) => x.book)].join(',') });
  if (where === 'home') p.set('w', 'home');
  if (so) { p.set('d', so[0]); p.set('t', so[1]); }
  return `/shop/book/?${p}`;
}

/* ---------- booking card ---------- */
function carHTML(c: Car | null) {
  if (!c) return `<button type="button" class="svk-car add" data-car><span class="fi">${ic('car')}</span><span class="ft"><b>${tr('sv.add', 'Add your car')}</b><small>${tr('sv.addp', 'So we know which car the service is for')}</small></span>${ic('plus', 'pl')}</button>`;
  const extra = tireSvc && tireOf(c)
    ? `<small>${tr('sv.size', 'Tire size')} <span class="ltr">${esc(tireOf(c))}</span>${s.id === 'tires' ? ` · <a href="${carUrl(c, 'tires')}">${tr('sv.fit', 'Tires that fit')}</a>` : ''}</small>`
    : !tireSvc ? `<small><a href="${carUrl(c, 'bat')}">${tr('sv.bat', 'Batteries that fit')}</a></small>` : '';
  return `<div class="svk-car"><span class="fi">${ic('car')}</span><span class="ft"><small>${tr('sv.car', 'Your car')}</small><b>${esc(carName(c, isAr()))}</b>${extra}</span><button type="button" class="lnk" data-car>${tr('sv.chg', 'Change')}</button></div>`;
}
function cardHTML() {
  const so = soonestOf(where);
  const place = where === 'home' ? (areaOf() ? esc(isAr() ? areaOf()!.ar : areaOf()!.en) : tr('sv.neara', 'In your area')) : (branchName() ? esc(branchName()!) : tr('sv.nearb', 'At your nearest branch'));
  const fee = where === 'home' ? `<em>${areaOf() ? `${tr('sv.feea', '+ visit fee')} ${money(areaOf()!.fee)}` : tr('sv.fee', '+ visit fee for your area')}</em>` : '';
  const opt = (k: Where, icn: string, t: string, p: string) => `<button type="button" role="radio" aria-checked="${where === k}" class="${where === k ? 'on' : ''}" data-w="${k}">${ic(icn)}<span><b>${t}</b><small>${p}</small></span></button>`;
  return `${carHTML(mycar.get())}
<div class="svk-seg" role="radiogroup">${opt('branch', 'pin', tr('sv.br', 'At a branch'), tr('sv.brp', 'No visit fee'))}${opt('home', 'van', tr('sv.mw', 'Mobile Workshop'), tr('sv.mwp', 'We come to you'))}</div>
<div class="svk-pr"><div><small>${added.size ? tr('sv.tot', 'Visit total from') : b?.price ? tr('sd.from', 'Starts from') : '&nbsp;'}</small><b>${priceTxt()}</b>${fee}</div><span class="dur">${ic('clock')}${minTxt()}</span></div>
${added.size ? `<p class="svk-add">${ic('plus')}<span>${others.filter((x) => added.has(x.id)).map((x) => L(x.title.en, x.title.ar)).join(isAr() ? '، ' : ', ')}</span></p>` : `<p class="svk-note">${L(s.priceNote.en, s.priceNote.ar)}</p>`}
${so ? `<a class="svk-soon" href="${bookUrl(so)}">${ic('cal')}<span><small>${tr('sv.soon', 'Earliest free time')}</small><b>${soonLabel(where, so, tr('sv.today', 'Today'), tr('sv.tom', 'Tomorrow'))}</b><em>${place}</em></span>${ic('chevr', 'go')}</a>` : ''}
<a class="btn btn-brand svk-go" href="${bookUrl()}">${added.size ? tr('sv.bookv', 'Book the visit') : tr('sd.book', 'Book this service')}</a>
<ul class="svk-tr"><li>${ic('check')}${tr('sv.t1', 'Confirmed right away')}</li><li>${ic('check')}${tr('sv.t2', 'Pay after the service')}</li></ul>`;
}

/* ---------- "Does your car need it?" ---------- */
const signs = () => L(s.signs.en, s.signs.ar);
/** A real photo for each sign, in the order of the signs in svcdata. */
const SIGNP: Record<string, string[]> = {
  tires: ['svt-tires-new', 'svt-tires-worn', 'svt-tires-screw'],
  balancing: ['svt-bal-shake', 'svt-bal-wear', 'svt-bal-pothole'],
  alignment: ['svt-al-pull', 'svx-steer', 'svx-tread-worn'],
  nitrogen: ['svt-n2-check', 'svt-n2-heat', 'svt-n2-fleet'],
  nontire: ['svt-nt-battery', 'svt-ac', 'svt-nt-brakes'],
};
const signImg = (i: number) => { const f = (SIGNP[s.id] ?? SIGNP.alignment)[i]; return f ? `<img src="/img/x/${f}.webp" alt="" width="240" height="240" loading="lazy" decoding="async"/>` : ''; };
function resultHTML() {
  const c = mycar.get();
  if (none) return `<div class="svn-r no"><span class="ri">${ic('check')}</span><div><b>${tr('sv.rno', 'You probably do not need it right now.')}</b><p>${tr('sv.rnop', 'You can wait. If you notice anything later, the check is free with any service.')}</p><a class="lnk" href="/shop/services/">${tr('sv.other', 'See other services')}</a></div></div>`;
  if (!picked.size) return `<div class="svn-r idle"><span class="ri">${ic('info')}</span><p>${tr('sv.r0', 'Pick one or more of the signs above.')}</p></div>`;
  const svc = isAr() ? title() : title().toLowerCase();
  const h = c ? fmt(tr('sv.ryes', 'Your {car} probably needs {svc}.'), { car: esc(carName(c, isAr())), svc }) : fmt(tr('sv.ryes0', 'Your car probably needs {svc}.'), { svc });
  return `<div class="svn-r yes"><span class="ri">${ic('wrench')}</span><div><b>${h}</b><p>${tr('sv.ryesp', 'The technician checks it first and tells you before any work. The check is free with the service.')}</p></div><a class="btn btn-brand" href="${bookUrl()}">${tr('sd.book', 'Book this service')}</a></div>`;
}
const needHTML = () => `<section class="xs svn"><div class="wrap svn-g"><div class="rv svn-t"><h2 class="h3">${tr('sv.need', 'Does your car need it?')}</h2><p>${tr('sv.needp', 'Tap what you notice and we tell you right away.')}</p></div>
<div class="rv"><div class="svn-l" role="group">${signs().map(([h, p], i) => `<button type="button" class="svn-o${picked.has(i) ? ' on' : ''}" aria-pressed="${picked.has(i)}" data-sign="${i}"><span class="fi ph">${signImg(i)}</span><span class="ft"><b>${h}</b><small>${p}</small></span><i class="cb">${ic('check')}</i></button>`).join('')}<button type="button" class="svn-o nn${none ? ' on' : ''}" aria-pressed="${none}" data-sign="none"><span class="fi">${ic('shield')}</span><span class="ft"><b>${tr('sv.none', 'None of these')}</b><small>${tr('sv.nonep', 'The car drives fine')}</small></span><i class="cb">${ic('check')}</i></button></div>
<div id="svn-r" aria-live="polite">${resultHTML()}</div></div></div></section>`;

/* ---------- alignment: a photo of the car from above on a moving road ----------
 * Layers: road (asphalt + lane lines, scrolls while on screen), tire tracks, wheels, car body, wheel guide lines.
 * The car photo hides its wheels, so the four wheels are their own layers and the front two turn with the slider.
 * Geometry is in a 1600x900 stage; the car box is 62% wide and keeps the photo's 1300x568 ratio. */
const PH = s.id === 'alignment';
/* the other services: a real photo stage with the reading drawn on it (tread, shaking, pressure gauge, battery tester) */
const NG = { x: 1006, y: 431, r: 250 }; /* nitrogen gauge dial center and radius in the 1600x900 stage */
const psiA = (p: number) => 20 + (p - 35) * 14; /* needle angle: 35 PSI points a little right of the top */
const arc = (r: number, a0: number, a1: number) => { const pt = (a: number) => [NG.x + r * Math.sin(a * Math.PI / 180), NG.y - r * Math.cos(a * Math.PI / 180)].map((v) => v.toFixed(1)).join(' '); return `M${pt(a0)}A${r} ${r} 0 0 ${a1 > a0 ? 1 : 0} ${pt(a1)}`; };
const pic = (f: string, c = '', pos = '') => `<img class="${c}" src="/img/x/${f}.webp" srcset="/img/x/${f}-sm.webp 800w, /img/x/${f}.webp 1600w" sizes="(max-width:900px) 92vw, 760px" alt="" width="1600" height="900" loading="lazy" decoding="async"${pos ? ` style="object-position:${pos}"` : ''}/>`;
const spHTML = () => {
  const inner: Record<string, string> = {
    tires: `${pic('svp-tires-after', 'af')}${pic('svp-tires-before', 'bf')}`,
    balancing: `<div class="shk">${pic('svp-bal')}</div>`,
    nitrogen: `${pic('svp-n2')}<svg class="ndl" viewBox="0 0 1600 900"><path class="zn" d="${arc(196, psiA(31), psiA(27))}"/><path class="tg" d="${arc(196, psiA(35) - 2.5, psiA(35) + 2.5)}"/>
<g id="svpNd" style="transform-origin:${NG.x}px ${NG.y}px"><path d="M${NG.x - 7} ${NG.y + 46}L${NG.x - 2.5} ${NG.y - 205}L${NG.x + 2.5} ${NG.y - 205}L${NG.x + 7} ${NG.y + 46}Z"/></g><circle cx="${NG.x}" cy="${NG.y}" r="15" class="pin"/>
<text x="${NG.x}" y="${NG.y + 112}" id="svpPsi"></text></svg><span class="mo" id="svpMo"></span>`,
    nontire: `${pic('svp-bat')}<span class="lcd" id="svpLcd"><b></b><i><s></s><s></s><s></s><s></s><s></s></i></span>`,
  };
  return `<div class="svx-ph svp svp-${s.id}" id="svxPh" aria-hidden="true">${inner[s.id] ?? ''}</div>`;
};
/* nitrogen: six months play on the gauge while it is on screen; the pressure falls faster with air than with nitrogen */
let mo = 6;
function setN2(t: number) {
  const p = 35 - (1 - 0.67 * t) * mo;
  const nd = $('#svpNd') as SVGGElement | null; if (nd) nd.style.transform = `rotate(${psiA(p).toFixed(2)}deg)`;
  const ps = $('#svpPsi'); if (ps) ps.textContent = `${nf(p, 1)} PSI`;
  const m = $('#svpMo'); if (m) { const r = Math.round(mo); m.innerHTML = r < 1 ? L('Just filled', 'لسه منفوخ') : isAr() ? (r === 1 ? 'بعد <b>شهر</b>' : r === 2 ? 'بعد <b>شهرين</b>' : `بعد <b>${nf(r)}</b> شهور`) : `After <b>${r}</b> ${r === 1 ? 'month' : 'months'}`; }
  $('#svxPh')?.classList.toggle('low', p < 31);
}
function setSp(t: number) {
  const ph = $('#svxPh'); if (!ph) return;
  const u = 1 - t; ph.style.setProperty('--u', u.toFixed(3)); ph.style.setProperty('--t', t.toFixed(3));
  if (s.id === 'nitrogen') setN2(t);
  if (s.id === 'nontire') {
    const v = 11.6 + t, l = $('#svpLcd');
    if (l) { l.querySelector('b')!.textContent = `${v.toFixed(1)}V`; l.querySelectorAll('s').forEach((x, i) => x.classList.toggle('on', i < Math.round(1 + 4 * t))); l.classList.toggle('ok', t >= 0.5); }
  }
  const i0 = $('#svxI0');
  if (i0 && s.id === 'balancing') i0.textContent = t < 0.5 ? `${L('Missing', 'ناقص')} ${nf(Math.round(45 * u))} ${L('g', 'جم')}` : L('Added on the rim', 'اتركّبت على الجنط');
  if (i0 && s.id === 'nontire') i0.textContent = `\u2066${nf(Math.round(22 - 16 * t))}°C\u2069`;
}
const CW = 992, CH = CW * 568 / 1300, CY = 450;
/* wheel centers sit right at the body edge (body runs 8.5%..96.2% of the photo's height), so about half of each tire shows past the fenders, as in a real top view */
const WX = { f: 0.789, r: 0.221 }, WY = { t: 0.074, b: 0.972 };
const phHTML = () => {
  const wh = (k: string, x: number, y: number) => `<span class="wh" data-k="${k}" style="left:${x * 100}%;top:${y * 100}%"></span>`;
  return `<div class="svx-ph" id="svxPh" aria-hidden="true"><div class="svx-fl">
<div class="svx-road"><i></i></div>
<svg class="svx-trk" viewBox="0 0 1600 900" preserveAspectRatio="none"><defs><linearGradient id="svxTg" gradientUnits="userSpaceOnUse" x1="0" x2="620" y1="0" y2="0"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#0b0c0d" stop-opacity=".55"/></linearGradient></defs><path data-k="t1"/><path data-k="t2"/></svg>
<div class="svx-car" id="svxCar" style="width:${CW / 16}%;top:${CY / 9}%"><div class="svx-wob"><span class="sh"></span>
${wh('rl', WX.r, WY.t)}${wh('rr', WX.r, WY.b)}${wh('fl', WX.f, WY.t)}${wh('fr', WX.f, WY.b)}
<img class="body" src="/img/x/svx-car.webp" alt="" width="1300" height="568" loading="lazy" decoding="async"/>
</div></div></div></div>`;
};
const fig = (img: string, sm: string, sa: string) => `<figure><span class="im"><img src="/img/x/${img}.webp" alt="" loading="lazy"/></span><figcaption><small>${L(sm, sa)}</small><b id="svxI0"></b></figcaption></figure>`;
const insHTML = () => s.id === 'balancing' ? `<div class="svx-in rv">${fig('svt-bal-weight', 'Wheel weights', 'أثقال الترصيص')}</div>`
  : s.id === 'nontire' ? `<div class="svx-in rv">${fig('svt-ac', 'A/C air at the vent', 'هوا التكييف من الفتحة')}</div>`
  : !PH ? '' : `<div class="svx-in rv"><figure><span class="im"><img src="/img/x/svx-tread-even.webp" alt="" loading="lazy"/><img data-k="tw" src="/img/x/svx-tread-worn.webp" alt="" loading="lazy"/></span><figcaption><small>${L('Tire tread', 'سطح الإطار')}</small><b id="svxI0"></b></figcaption></figure>
<figure><span class="im"><img data-k="sw" src="/img/x/svx-steer.webp" alt="" loading="lazy"/></span><figcaption><small>${L('Steering wheel', 'الدريكسيون')}</small><b id="svxI1"></b></figcaption></figure></div>`;
function setPh(t: number) {
  const ph = $('#svxPh'); if (!ph) return;
  const u = 1 - t, c = `rgb(${[232, 150, 72].map((a, i) => Math.round(a + ([166, 204, 57][i] - a) * t)).join(',')})`;
  const yaw = -3 * u, ty = -70 * u, fl = -9 * u, fr = -5 * u;
  ph.style.setProperty('--u', u.toFixed(3)); ph.style.setProperty('--c', c);
  const car = $('#svxCar') as HTMLElement; car.style.top = `${(CY + ty) / 9}%`; car.style.transform = `translate(-50%,-50%) rotate(${yaw}deg)`;
  const f = (k: string) => document.querySelector<HTMLElement>(`.svx-ph [data-k="${k}"], .svx-in [data-k="${k}"]`)!;
  f('fl').style.transform = `translate(-50%,-50%) rotate(${fl}deg)`; f('fr').style.transform = `translate(-50%,-50%) rotate(${fr}deg)`;
  /* tire tracks from the rear wheels back to the edge: a bend before, a straight line after */
  const a = yaw * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), cy0 = CY + ty;
  [WY.t, WY.b].forEach((wy, i) => {
    const lx = (WX.r - 0.5) * CW, ly = (wy - 0.5) * CH;
    const px = 800 + lx * ca - ly * sa, py = cy0 + lx * sa + ly * ca;
    const ex = -40, ey = py + 230 * u;
    f(`t${i + 1}`).setAttribute('d', `M${px.toFixed(1)} ${py.toFixed(1)}C${(px - 260 * ca).toFixed(1)} ${(py - 260 * sa).toFixed(1)} ${ex + 320} ${ey.toFixed(1)} ${ex} ${ey.toFixed(1)}`);
  });
  f('tw').style.opacity = String(Math.min(1, u * 1.15));
  f('sw').style.transform = `rotate(${-16 * u}deg)`;
  const i0 = $('#svxI0'), i1 = $('#svxI1');
  if (i0) i0.textContent = t < 0.5 ? L('Worn on the inner edge', 'ممسوح من الحرف الجوّاني') : L('Even across the tread', 'متساوي على كل السطح');
  if (i1) i1.textContent = t < 0.5 ? L('Off-center', 'مايل') : L('Centered', 'معدول');
}

/* ---------- see the difference: before/after drawing, live readings and count-up numbers ---------- */
type RO = [string, string, (t: number) => string];
const lv = (t: number, a: [string, string], b: [string, string], c?: [string, string]) => { const x = c ? (t < 0.4 ? a : t < 0.85 ? b : c) : (t < 0.5 ? a : b); return L(x[0], x[1]); };
const READ: Record<string, RO[]> = {
  alignment: [['Wheel angle', 'زاوية العجل', (t) => '\u2066' + nf(1.8 * (1 - t), 1) + '°\u2069'], ['Direction', 'اتجاه العربية', (t) => lv(t, ['Pulls to one side', 'بتشد لجنب'], ['Straight', 'مستقيمة'])]],
  balancing: [['Missing weight', 'الوزن الناقص', (t) => `${nf(Math.round(45 * (1 - t)))} ${L('g', 'جم')}`], ['Shaking', 'الرعشة', (t) => lv(t, ['Strong', 'عالية'], ['Light', 'خفيفة'], ['None', 'مفيش'])]],
  tires: [['Tread depth', 'عمق المداس', (t) => `${nf(1.6 + 6.4 * t, 1)} ${L('mm', 'مم')}`], ['Grip in the rain', 'المسك وقت المطر', (t) => lv(t, ['Weak', 'ضعيف'], ['OK', 'مقبول'], ['Strong', 'قوي'])]],
  nitrogen: [['Filled with', 'النفخ بـ', (t) => lv(t, ['Regular air', 'هوا عادي'], ['Nitrogen', 'نيتروجين'])], ['Pressure loss', 'نقص الضغط', (t) => lv(t, ['Faster', 'أسرع'], ['Slower', 'أبطأ'])]],
  nontire: [['Battery voltage', 'جهد البطارية', (t) => `${nf(11.6 + t, 1)} ${L('V', 'فولت')}`], ['Engine start', 'التقويم', (t) => lv(t, ['Slow', 'بطيء'], ['OK', 'مقبول'], ['Instant', 'على طول'])]],
};
const CAP: Record<string, [string, string][]> = {
  alignment: [['The car pulls to one side and the tire edge wears out.', 'العربية بتشد لجنب والإطار بيتاكل من الحرف.'], ['The car drives straight and the tires wear evenly.', 'العربية ماشية مستقيم والإطار بيتاكل بالتساوي.']],
  balancing: [['The steering wheel shakes at speed.', 'الدريكسيون بيترعش على السرعة.'], ['A smooth drive with no shaking.', 'سواقة هادية من غير رعشة.']],
  tires: [['Worn tread and weak grip.', 'مداس ممسوح ومسك ضعيف.'], ['New tread and better grip on the road.', 'مداس جديد ومسك أحسن على الطريق.']],
  nitrogen: [['Regular air: the pressure drops faster.', 'الهوا العادي: الضغط بيقل أسرع.'], ['Nitrogen: the pressure stays steady longer.', 'النيتروجين: الضغط بيفضل ثابت مدة أطول.']],
  nontire: [['A weak battery, a slow start and warm A/C.', 'بطارية ضعيفة، وتقويم بطيء، وتكييف مش بيبرّد.'], ['A charged battery, an instant start and cold A/C.', 'بطارية مشحونة، والعربية بتدور على طول، والتكييف ساقع.']],
};
const AX: Record<string, [string, string]> = {
  alignment: ['Seen from above: the tire tracks on the road show which way the car goes.', 'من فوق: أثر الكاوتش على الأسفلت بيوريك العربية ماشية إزاي.'],
  balancing: ['From the driver seat at 100 km/h.', 'من كرسي السواق على سرعة ١٠٠ كم/س.'],
  tires: ['A tread gauge measures how deep the grooves are.', 'مقياس المداس بيقيس عمق المجاري في الإطار.'],
  nitrogen: ['The gauge plays six months of driving. The green mark is the right pressure.', 'العداد بيعرض ٦ شهور سواقة. العلامة الخضرا هي الضغط الصح.'],
  nontire: ['The tester reads the battery voltage.', 'جهاز الفحص بيقرا جهد البطارية.'],
};
type Stat = { n: number; pre?: string; suf?: string; l: string; est?: boolean };
function stats(): Stat[] {
  const egp = (n: number, l: string): Stat => ({ n, pre: L('EGP', ''), suf: L('', 'جنيه'), l });
  const br: Stat = { n: 16, suf: L('', 'فرع'), l: L('branches in Cairo, Giza and Alexandria', 'في القاهرة والجيزة وإسكندرية') };
  const out: Stat[] = [];
  if (b?.min) out.push({ n: b.min, suf: L('min', 'دقيقة'), l: L('About this long', 'المدة تقريبًا') });
  if (s.id === 'nontire') out.push(egp(500, L('A/C recharging starts from', 'شحن التكييف يبدأ من')));
  else if (b?.price) out.push(egp(b.price, L('Starts from', 'يبدأ من')));
  const x: Record<string, Stat> = {
    alignment: { n: 10000, pre: L('Up to', 'لحد'), suf: L('km', 'كم'), l: L('more tire life', 'عمر زيادة للإطار'), est: true },
    balancing: { n: 10000, pre: L('Every', 'كل'), suf: L('km', 'كم'), l: L('is a good time to rebalance', 'وقت كويس تعيد الترصيص'), est: true },
    nitrogen: { n: 3, pre: L('Up to', 'لحد'), suf: '×', l: L('slower pressure loss than air', 'أبطأ في نقص الضغط عن الهوا'), est: true },
  };
  out.push(x[s.id] ?? br);
  return out;
}
const statHTML = (x: Stat) => `<div><b>${x.pre ? `<small>${x.pre}</small>` : ''}<i data-n="${x.n}">${nf(x.n)}</i>${x.suf ? `<small>${x.suf}${x.est ? '<sup>*</sup>' : ''}</small>` : x.est ? '<sup>*</sup>' : ''}</b><span>${x.l}</span></div>`;
let dt = 0;
const diffHTML = () => {
  const st = stats(), est = st.some((x) => x.est), rd = READ[s.id] ?? READ.alignment;
  return `<section class="xs ink svx"><div class="wrap"><div class="svx-g tall">
<div class="svx-t rv"><h2 class="h3">${L('See the difference', 'شوف الفرق بنفسك')}</h2><p>${L('Move the slider from before to after.', 'حرّك المؤشر من قبل لبعد.')}</p><p class="svx-cap" id="svxCap" aria-live="polite">${capHTML(dt)}</p></div>
<div class="svx-st rv"><div class="svx-ro">${rd.map(([e, a, f], i) => `<div><small>${L(e, a)}</small><b id="svxR${i}">${f(dt)}</b></div>`).join('')}</div>
${PH ? phHTML() : spHTML()}${AX[s.id] ? `<p class="svx-lg">${L(AX[s.id][0], AX[s.id][1])}</p>` : ''}
<div class="svx-sl"><span>${L('Before', 'قبل')}</span><input type="range" id="svxIn" min="0" max="100" step="1" value="${Math.round(dt * 100)}" style="--p:${dt * 100}%" aria-label="${L('Before and after', 'قبل وبعد')}"/><span>${L('After', 'بعد')}</span></div></div>${insHTML()}</div>
<div class="svx-n rv" style="--c:${st.length}">${st.map(statHTML).join('')}</div>
<p class="svx-fn">${L('Photos for illustration.', 'صور توضيحية.')}${est ? ' ' + L('* General estimate: it varies with the car, the road and how you drive.', '* تقدير عام، بيختلف حسب العربية والطريق وطريقة السواقة.') : ''}</p></div></section>`;
};
const capHTML = (t: number) => { const c = (CAP[s.id] ?? CAP.alignment)[t < 0.5 ? 0 : 1]; return `<span class="tg${t < 0.5 ? '' : ' af'}">${t < 0.5 ? L('Before', 'قبل') : L('After', 'بعد')}</span><span>${L(c[0], c[1])}</span>`; };
let capOn = -1;
function setDiff(t: number, fromInput = false) {
  dt = t;
  if (PH) setPh(t); else setSp(t);
  (READ[s.id] ?? READ.alignment).forEach(([, , f], i) => { const r = $(`#svxR${i}`); if (r) r.textContent = f(t); });
  const half = t < 0.5 ? 0 : 1, cp = $('#svxCap'); if (cp && half !== capOn) { capOn = half; cp.innerHTML = capHTML(t); }
  const inp = $('#svxIn') as HTMLInputElement | null; if (inp) { if (!fromInput) inp.value = String(Math.round(t * 100)); inp.style.setProperty('--p', `${t * 100}%`); }
}

/* ---------- your visit: steps scroll by, the photo changes with each step ---------- */
const visitHTML = () => { const im = VIS[s.id] ?? VIS.alignment, img = (m: [string, string, number?], c = '') => `<img class="${c}" src="/img/x/${m[0]}.webp" alt="" loading="lazy" style="object-position:${m[1]}${m[2] ? `;--z:${m[2]};transform-origin:${m[1]}` : ''}"/>`;
  return `<section class="xs sub"><div class="wrap">${sectionHead(tr('sv.visit', 'Your visit, step by step'), tr('sv.visitp', 'Every service uses calibrated equipment and certified technicians.'))}
<div class="svv"><div class="svv-m" aria-hidden="true">${im.map((m, i) => img(m, i === 0 ? 'on' : '')).join('')}<span class="svv-d">${ic('clock')}${ownMin()}</span></div>
<div class="svv-t"><div class="svv-lw"><span class="svv-line"></span><ol class="svv-s">${L(s.steps.en, s.steps.ar).map(([h, p], i) => `<li class="${i === 0 ? 'on' : ''}"><span class="no">${ard(i + 1)}</span><div>${img(im[i] ?? im[0], 'th')}<h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol></div>
<div class="svv-i rv"><p>${tr('sv.incl', 'Included')}</p><ul>${L(s.incl.en, s.incl.ar).map((x) => `<li>${ic('check')}${x}</li>`).join('')}<li>${ic('check')}${tr('sv.f3', 'Free vehicle inspection')}</li></ul></div></div></div></div></section>`;
};

/* ---------- other services ---------- */
const moreCard = (x: Svc) => {
  const bx = bookSvc(x.book)!, c = mycar.get(), on = added.has(x.id);
  return `<article class="svm-c rv${on ? ' on' : ''}" data-mc="${x.id}"><a class="ph" href="/shop/service/?id=${x.id}" aria-label="${esc(L(x.title.en, x.title.ar))}"><img src="${x.img.replace('.webp', '-sm.webp')}" alt="" loading="lazy" decoding="async"/>${c ? `<span class="fit">${ic('check')}${fmt(tr('sv.fits', 'Fits your {car}'), { car: esc(carName(c, isAr())) })}</span>` : ''}</a>
<div class="bd"><h3><a href="/shop/service/?id=${x.id}">${L(x.title.en, x.title.ar)}</a></h3>
<p class="mt"><b>${bx.price ? money(bx.price) : tr('sd.freeb', 'Free')}</b><span>${ic('clock')}${minOf(bx.min)}</span></p>
<p class="sv">${tr('sv.same', 'Done in the same visit')}</p>
<button type="button" class="svm-add" data-visit="${x.id}" aria-pressed="${on}">${on ? `${ic('check')}${tr('sv.added', 'Added to your visit')}` : `${ic('plus')}${tr('sv.addv', 'Add to visit')}`}</button></div></article>`;
};
const sumHTML = () => (added.size ? `<div class="svm-sum"><span class="t"><small>${tr('sv.yv', 'Your visit')}</small><b>${title()} + ${moreN(added.size)}</b></span><span class="t"><small>${tr('sv.totl', 'Total from')}</small><b>${priceTxt()}</b></span><span class="t"><small>${tr('sv.time', 'Time')}</small><b>${minTxt()}</b></span><a class="btn btn-brand" href="${bookUrl()}">${tr('sv.bookv', 'Book the visit')}</a></div>` : '');
const moreHTML = () => `<section class="xs sub svm-s"><div class="wrap">${sectionHead(tr('sv.more', 'You may need these with it'), tr('sv.morep', 'Add them to the same visit, and the total updates in your booking.'))}<div class="svm" role="list">${others.map(moreCard).join('')}</div><div id="svmSum" aria-live="polite">${sumHTML()}</div></div></section>`;

/* ---------- sticky bar (mobile, and desktop once the card scrolls away) ---------- */
const barHTML = () => { const c = mycar.get(); return `<div class="svbar-in wrap"><span class="t"><b>${title()}</b><small>${added.size ? `+ ${moreN(added.size)} · ` : c ? esc(carName(c, isAr())) + ' · ' : ''}${priceTxt()}</small></span><a class="btn btn-brand" href="${bookUrl()}">${added.size ? tr('sv.bookv', 'Book the visit') : tr('sd.book', 'Book this service')}</a></div>`; };

const render = () => {
  document.title = title() + ' | NACITA AutoCare';
  const crumbs = `<nav class="crumb" aria-label="Breadcrumb"><a href="/shop/">${tr('x.home', 'Home')}</a>${ic('chev')}<a href="/shop/services/">${tr('sd.crumb', 'Services')}</a>${ic('chev')}<span aria-current="page">${title()}</span></nav>`;
  return `<header class="svh"><div class="wrap">${crumbs}<div class="svh-g">
<div class="svh-t rv"><h1 class="xh-h">${title()}</h1><p>${L(s.lead.en, s.lead.ar)}</p>
<ul class="svh-c"><li>${ic('clock')}${ownMin()}</li><li>${ic('van')}${tr('sv.chips2', 'Branch or at home')}</li><li>${ic('shield')}${tr('sv.f3', 'Free vehicle inspection')}</li></ul></div>
<div class="svh-m rv"><img src="${s.img}" alt="" style="object-position:${s.pos}" fetchpriority="high"/></div>
<aside class="svk rv" id="svk" aria-label="${tr('sd.book', 'Book this service')}">${cardHTML()}</aside></div></div></header>`
    + diffHTML() + needHTML() + visitHTML()
    + faq(tr('sv.fq', 'Common questions'), tr('sv.fqp', 'Need something else? Call us on 19725.'), L(s.faq.en, s.faq.ar).slice(0, 3))
    + moreHTML()
    + `<div class="svbar" id="svbar" aria-hidden="true">${barHTML()}</div>`;
};

const paintMore = () => { document.querySelectorAll<HTMLElement>('[data-mc]').forEach((el) => { const x = others.find((o) => o.id === el.dataset.mc); if (x) { const n = document.createElement('div'); n.innerHTML = moreCard(x); const nc = n.firstElementChild as HTMLElement; nc.classList.add('in'); el.replaceWith(nc); } }); const sm = $('#svmSum'); if (sm) sm.innerHTML = sumHTML(); };
const paintCard = () => { const k = $('#svk'); if (k) k.innerHTML = cardHTML(); const r = $('#svn-r'); if (r) r.innerHTML = resultHTML(); const bar = $('#svbar'); if (bar) bar.innerHTML = barHTML(); };
let io: IntersectionObserver | null = null, phIo: IntersectionObserver | null = null;
let sts: ScrollTrigger[] = []; let play: gsap.core.Tween | null = null; let moTw: gsap.core.Timeline | null = null;
function after() {
  io?.disconnect(); sts.forEach((x) => x.kill()); sts = []; play?.kill(); play = null; capOn = -1;
  const k = $('#svk'), bar = $('#svbar');
  if (k && bar) {
    io = new IntersectionObserver(([e]) => { const show = !e.isIntersecting && (e.boundingClientRect.top < 0 || matchMedia('(max-width:900px)').matches); bar.classList.toggle('on', show); bar.setAttribute('aria-hidden', String(!show)); });
    io.observe(k);
  }
  /* before/after: draw the current value, play once from before to after when it comes into view */
  setDiff(dt);
  const inp = $('#svxIn') as HTMLInputElement | null;
  if (inp) {
    let raf = 0;
    inp.addEventListener('input', () => { play?.kill(); cancelAnimationFrame(raf); raf = requestAnimationFrame(() => setDiff(+inp.value / 100, true)); });
    inp.addEventListener('pointerdown', () => play?.kill());
    if (!reduce && dt === 0) sts.push(ScrollTrigger.create({ trigger: '.svx-st', start: 'top 70%', once: true, onEnter: () => { const o = { t: dt }; play = gsap.to(o, { t: 1, duration: 2.6, delay: 0.35, ease: 'power2.inOut', onUpdate: () => setDiff(o.t) }); } }));
  }
  /* the road under the car moves only while it is on screen */
  const ph = $('#svxPh');
  moTw?.kill(); moTw = null; mo = 6;
  if (ph && !reduce) {
    phIo?.disconnect();
    if (s.id === 'nitrogen') { const o = { m: 0 }; mo = 0; moTw = gsap.timeline({ repeat: -1, repeatDelay: 1.4, paused: true }).to(o, { m: 6, duration: 5.5, ease: 'none', onUpdate: () => { mo = o.m; setN2(dt); } }); setN2(dt); }
    phIo = new IntersectionObserver(([e]) => { ph.classList.toggle('on', e.isIntersecting); if (moTw) e.isIntersecting ? moTw.play() : moTw.pause(); });
    phIo.observe(ph);
  }
  /* numbers count up when they come into view */
  const nums = Array.from(document.querySelectorAll<HTMLElement>('.svx-n [data-n]'));
  if (nums.length && !reduce) {
    nums.forEach((el) => (el.textContent = nf(0)));
    sts.push(ScrollTrigger.create({ trigger: '.svx-n', start: 'top 88%', once: true, onEnter: () => nums.forEach((el, i) => { const to = +el.dataset.n!, o = { v: 0 }; gsap.to(o, { v: to, duration: 1.6, delay: i * 0.12, ease: 'power3.out', onUpdate: () => (el.textContent = nf(Math.round(o.v))), onComplete: () => (el.textContent = nf(to)) }); }) }));
  }
  /* visit steps: the step at 60% of the screen is the current one, its photo shows */
  const lw = $('.svv-lw');
  if (lw) {
    const lis = Array.from(lw.querySelectorAll<HTMLElement>('li')), ims = Array.from(document.querySelectorAll<HTMLElement>('.svv-m img'));
    let cur = -1;
    const sync = (p: number) => {
      lw.style.setProperty('--lp', String(p));
      const y = innerHeight * 0.6; let n = 0;
      lis.forEach((li, i) => { if (li.getBoundingClientRect().top <= y) n = i; });
      if (n === cur) return; cur = n;
      lis.forEach((li, i) => { li.classList.toggle('on', i === n); li.classList.toggle('past', i < n); });
      ims.forEach((im, i) => im.classList.toggle('on', i === n));
    };
    sts.push(ScrollTrigger.create({ trigger: lw, start: 'top 60%', end: 'bottom 60%', onUpdate: (x) => sync(x.progress), onRefresh: (x) => sync(x.progress) }));
  }
}
page(render, after);

document.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (t.closest('[data-car]')) { e.preventDefault(); e.stopPropagation(); openCar(); return; }
  const w = t.closest<HTMLElement>('[data-w]');
  if (w) { where = w.dataset.w as Where; paintCard(); return; }
  const ad = t.closest<HTMLElement>("[data-visit]");
  if (ad) { const id = ad.dataset.visit!; if (added.has(id)) added.delete(id); else added.add(id); paintCard(); paintMore(); ($(`[data-visit="${id}"]`) as HTMLElement | null)?.focus({ preventScroll: true }); return; }
  const sg = t.closest<HTMLElement>('[data-sign]');
  if (sg) {
    const v = sg.dataset.sign!;
    if (v === 'none') { none = !none; picked.clear(); } else { none = false; const i = +v; if (picked.has(i)) picked.delete(i); else picked.add(i); }
    document.querySelectorAll<HTMLElement>('[data-sign]').forEach((o) => { const on = o.dataset.sign === 'none' ? none : picked.has(+o.dataset.sign!); o.classList.toggle('on', on); o.setAttribute('aria-pressed', String(on)); });
    const r = $('#svn-r'); if (r) r.innerHTML = resultHTML();
  }
});
for (const ev of ['carchange', 'branchchange', 'areachange']) addEventListener(ev, paintCard);
addEventListener('carchange', paintMore);
