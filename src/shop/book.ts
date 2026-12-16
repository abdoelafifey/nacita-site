import './cart.css';
import './book.css';
import { isoDay, $, boot, reg, tr, isAr, esc, gsap, mycar, onLang, setTitle, money, branchName, branchIdx, openCar, areaOf, areaSelect } from './shell';
import { carName } from './cars';
import { branches } from '../branches';
import { branchInfo } from './areas';
import { reduce } from './motion';

/*
 * Book a service (client comment 35): the customer picks a real free time and gets the booking confirmed on the spot,
 * by SMS and WhatsApp, with no call from NACITA needed.
 * Demo: prices, durations and which times are free are placeholders until NACITA sends its real data
 * and the booking system behind it.
 */

reg({
  'bk.home': 'الرئيسية', 'bk.crumb': 'احجز خدمة', 'bk.h': 'احجز خدمة', 'bk.p': 'اختار الخدمة والمكان وميعاد فاضي، وتأكيد الحجز بيوصلك على طول.',
  'bk.1': 'إيه الخدمة؟', 'bk.2': 'فين؟', 'bk.3': 'امتى؟', 'bk.4': 'بياناتك',
  'bk.branch': 'في الفرع', 'bk.home2': 'الورشة المتنقلة', 'bk.pick': 'اختار الفرع', 'bk.pickp': '16 فرع في القاهرة والجيزة والإسكندرية', 'bk.chg': 'غيّر',
  'bk.homep': 'بنيجيلك البيت أو الشغل. الفريق بيوصل في خلال الفترة اللي تختارها.',
  'bk.addr': 'العنوان', 'bk.addrp': 'الشارع ورقم العمارة والدور',
  'bk.name': 'الاسم بالكامل', 'bk.phone': 'رقم الموبايل', 'bk.phonep': 'هنبعتلك تأكيد الحجز على الرقم ده برسالة وعلى واتساب.', 'bk.note': 'ملاحظات (اختياري)', 'bk.car': 'سيارتك', 'bk.addcar': 'أضف سيارتك', 'bk.chcar': 'غيّر',
  'bk.sum': 'ملخص الحجز', 'bk.none': 'اختار خدمة واحدة على الأقل', 'bk.free': 'فحص مجاني للسيارة مع كل خدمة', 'bk.total': 'الإجمالي', 'bk.paybr': 'بتدفع في الفرع بعد الخدمة.', 'bk.payhm': 'بتدفع للفني بعد الخدمة.',
  'bk.visit': 'رسوم الزيارة', 'bk.visitp': 'اختار منطقتك وهتظهر رسوم الزيارة', 'bk.confirm': 'أكّد الحجز', 'bk.instant': 'التأكيد بيوصلك على طول برسالة وعلى واتساب.',
  'bk.ok': 'حجزك اتأكد', 'bk.okp': 'بعتنالك التفاصيل برسالة وعلى واتساب على', 'bk.ref': 'رقم الحجز', 'bk.again': 'احجز خدمة تانية', 'bk.shop': 'تسوّق الإطارات',
  'bk.ical': 'ضيفه للتقويم', 'bk.dir': 'الاتجاهات للفرع', 'bk.okmw': 'هنبعتلك على واتساب لما الفريق يتحرك ناحيتك.', 'bk.okchg': 'لو حبيت تغيّر الميعاد أو تلغيه، رد على رسالة الواتساب.',
  'bk.err.svc': 'اختار خدمة', 'bk.err.req': 'الحقل ده مطلوب', 'bk.err.phone': 'اكتب رقم موبايل مصري صحيح، زي 01012345678', 'bk.err.branch': 'اختار الفرع الأول', 'bk.err.area': 'اختار منطقتك', 'bk.err.slot': 'اختار ميعاد',
  'bk.full': 'محجوز', 'bk.today': 'النهارده', 'bk.tom': 'بكرة', 'bk.times': 'المواعيد الفاضية', 'bk.wins': 'فترات الوصول الفاضية', 'bk.nofree': 'مفيش مواعيد فاضية في اليوم ده. اختار يوم تاني.', 'bk.min': 'دقيقة',
  'sv.fitting': 'تركيب إطارات', 'sv.balancing': 'ترصيص الكفرات', 'sv.alignment': 'ضبط الزوايا', 'sv.repair': 'إصلاح الإطارات', 'sv.nitrogen': 'نفخ بالنيتروجين', 'sv.battery': 'خدمة البطاريات', 'sv.inspection': 'فحص السيارة',
  'sd.fitting': 'تركيب 4 إطارات. ببلاش لو اشتريتها منّا', 'sd.balancing': 'ترصيص دقيق علشان عربيتك تمشي ثابتة', 'sd.alignment': 'ضبط زوايا العجل علشان الإطارات تعيش أكتر', 'sd.repair': 'ترقيع وإصلاح الثقوب', 'sd.nitrogen': 'نفخ بالنيتروجين لضغط ثابت', 'sd.battery': 'فحص الشحن وتركيب البطارية', 'sd.inspection': 'فحص شامل بدون مقابل',
  'sd.free': 'مجانًا',
  'bk.p2': 'اختار الخدمة والمكان وميعاد فاضي. الحجز بيتأكد على طول، من غير ما حد يتصل بيك.',
  'bk.tr1': 'تأكيد فوري من غير مكالمات', 'bk.tr2': 'الدفع بعد الخدمة', 'bk.tr3': 'فحص مجاني مع كل خدمة',
  'bk.stepof': 'خطوة {n} من 4', 'bk.next': 'كمّل', 'bk.edit': 'تعديل',
  'bk.brp': 'من غير رسوم زيارة', 'bk.mwp': 'بنيجيلك البيت أو الشغل', 'bk.mwfee': 'رسوم الزيارة حسب منطقتك', 'bk.brn': '16 فرع',
  'bk.soon': 'أقرب ميعاد فاضي', 'bk.morn': 'صباحًا', 'bk.aft': 'بعد الضهر', 'bk.eve': 'بالليل',
  'bk.your': 'حجزك', 'bk.svcn': '{n} خدمة', 'bk.svc1': 'خدمة واحدة', 'bk.svc2': 'خدمتين', 'bk.abt': 'حوالي {m}', 'bk.picks': 'اختار خدمة علشان تكمّل',
  'bk.okp2': 'بعتنالك التفاصيل برسالة وعلى واتساب. مش محتاج تستنى مكالمة.', 'bk.ready': 'جاهزين نستقبلك', 'bk.carno': 'لسه مضفتش عربيتك', 'bk.win1': 'ميعاد الوصول', 'bk.at': 'الميعاد', 'bk.place': 'المكان',
});

type Svc = { id: string; ic: string; en: string; sd: string; price: number; min: number };
/** Placeholder prices (EGP) and durations (minutes) until NACITA sends the real ones. */
const svcs: Svc[] = [
  { id: 'fitting', ic: 'i-tire', en: 'Tire fitting', sd: 'Fitting for 4 tires. Free if you buy them from us', price: 200, min: 45 },
  { id: 'balancing', ic: 'i-tire', en: 'Wheel balancing', sd: 'Precise balancing for a steady ride', price: 250, min: 30 },
  { id: 'alignment', ic: 'i-car', en: 'Wheel alignment', sd: 'Set the angles so tires last longer', price: 150, min: 45 },
  { id: 'repair', ic: 'i-wrench', en: 'Tire repair', sd: 'Patch and repair punctures', price: 100, min: 30 },
  { id: 'nitrogen', ic: 'i-drop', en: 'Nitrogen inflation', sd: 'Nitrogen for steadier pressure', price: 300, min: 20 },
  { id: 'battery', ic: 'i-bat', en: 'Battery service', sd: 'Charge check and battery fitting', price: 0, min: 20 },
  { id: 'inspection', ic: 'i-shield', en: 'Vehicle inspection', sd: 'A full check at no charge', price: 0, min: 30 },
];
const q = new URLSearchParams(location.search);
const pre = q.get('s');
let sel = new Set<string>(pre && svcs.some((s) => s.id === pre) ? [pre] : []);
let where: 'branch' | 'home' = pre === 'mobile' ? 'home' : 'branch';
type F = { name: string; phone: string; addr: string; note: string; date: string; slot: string };
const f: F = { name: '', phone: '', addr: '', note: '', date: '', slot: '' };
try { const s = JSON.parse(localStorage.getItem('nacita-checkout') ?? '{}'); f.name = s.name ?? ''; f.phone = s.phone ?? ''; f.addr = s.addr ?? ''; } catch { /* ignore */ }
let errs: Record<string, string> = {}, done = false, ref = '';

/* ---------- when: real free times (demo availability) ---------- */
const loc = () => (isAr() ? 'ar-EG-u-nu-latn' : 'en-GB');
/** Branch: exact start times. Mobile Workshop: 2-hour arrival windows. [key, start hour, EN, AR] */
const brTimes: [string, number, string, string][] = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].flatMap((h) => [0, 30].map((m) => {
  const h12 = h > 12 ? h - 12 : h; const t = `${h12}:${m ? '30' : '00'}`;
  return [`${String(h).padStart(2, '0')}${m ? '30' : '00'}`, h + m / 60, `${t} ${h < 12 ? 'AM' : 'PM'}`, `${t} ${h < 12 ? 'ص' : 'م'}`] as [string, number, string, string];
}));
const mwTimes: [string, number, string, string][] = [['09', 9, '9–11 AM', 'من 9 لـ 11 ص'], ['11', 11, '11 AM–1 PM', 'من 11 ص لـ 1 م'], ['13', 13, '1–3 PM', 'من 1 لـ 3 م'], ['15', 15, '3–5 PM', 'من 3 لـ 5 م'], ['17', 17, '5–7 PM', 'من 5 لـ 7 م']];
const times = () => (where === 'home' ? mwTimes : brTimes);
const placeKey = () => (where === 'home' ? 'a' + (areaOf()?.k ?? '') : 'b' + (branchIdx() ?? ''));
const hash = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
const days = () => Array.from({ length: 10 }, (_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i); return d; });
/** A slot is free unless it has passed (or starts within the hour) or the demo marks it taken. */
const past = (day: string, h: number) => day === isoDay(new Date()) && h <= new Date().getHours() + new Date().getMinutes() / 60 + 1;
function free(day: string, k: string, h: number) {
  if (past(day, h)) return false;
  return hash(placeKey() + day + k) % (where === 'home' ? 3 : 4) !== 0;
}
const freeTimes = (day: string) => times().filter(([k, h]) => free(day, k, h));
const dayFull = (day: string) => !freeTimes(day).length || (hash(placeKey() + day) % 9 === 4 && day !== isoDay(new Date()));
function pickDay() {
  const ds = days().map(isoDay);
  if (!f.date || !ds.includes(f.date) || dayFull(f.date)) f.date = ds.find((d) => !dayFull(d)) ?? ds[0];
  if (f.slot && !freeTimes(f.date).some(([k]) => k === f.slot)) f.slot = '';
}
const slotLabel = () => { const t = times().find(([k]) => k === f.slot); return t ? (isAr() ? t[3] : t[2]) : ''; };
const dayLabel = (iso: string, o: Intl.DateTimeFormatOptions = { weekday: 'long', day: 'numeric', month: 'long' }) => new Date(iso + 'T12:00').toLocaleDateString(loc(), o);

/* ---------- place ---------- */
const brFlat = [...branches.cairo, ...branches.alex];
const brInfo = () => { const i = branchIdx(); return i === null ? null : branchInfo[brFlat[i][0]] ?? null; };

const fld = (k: keyof F, label: string, type = 'text', ph = '', ac = '', hint = '') => `<label class="fd${errs[k] ? ' bad' : ''}"><span>${label}</span><input name="${k}" type="${type}" value="${esc(f[k])}" placeholder="${ph}" autocomplete="${ac}" ${type === 'tel' ? 'inputmode="tel" dir="ltr"' : ''}/>${errs[k] ? `<em>${errs[k]}</em>` : hint ? `<small class="hint">${hint}</small>` : ''}</label>`;
const price = (s: Svc) => (s.price ? money(s.price) : tr('sd.free', 'Free'));
const ard = (v: string | number) => String(v).replace(/\d/g, (c) => '٠١٢٣٤٥٦٧٨٩'[Number(c)]);
const mins = (n: number) => (isAr() ? `${ard(n)} ${tr('bk.min', 'min')}` : `${n} min`);
const chosen = () => svcs.filter((s) => sel.has(s.id));
const total = () => chosen().reduce((n, s) => n + s.price, 0) + (where === 'home' && areaOf() && chosen().length ? areaOf()!.fee : 0);
const placeTxt = () => (where === 'branch' ? branchName() ?? '' : (isAr() ? areaOf()?.ar : areaOf()?.en) ?? '');

const fullMin = () => chosen().reduce((n, s) => n + s.min, 0);
const hm = (n: number) => { const h = Math.floor(n / 60), m = n % 60; return isAr() ? (h ? `${ard(h)} س${m ? ` و${ard(m)} د` : ''}` : `${ard(m)} ${tr('bk.min', 'min')}`) : (h ? `${h} h${m ? ` ${m} min` : ''}` : `${m} min`); };
const fmt = (k: string, v: Record<string, string | number>) => Object.entries(v).reduce((t, [a, b]) => t.replace(`{${a}}`, String(b)), k);
const ic = (id: string, c = '') => `<svg class="ic${c ? ' ' + c : ''}"><use href="#${id}"></use></svg>`;
const phoneOk = () => /^(\+?20|0)?1[0125]\d{8}$/.test(f.phone.replace(/\s|-/g, ''));

/* ---------- steps: one open at a time, done steps fold to one line ---------- */
const okStep = (n: number) => n === 1 ? sel.size > 0 : n === 2 ? (where === 'branch' ? branchIdx() !== null : !!areaOf() && !!f.addr.trim()) : n === 3 ? !!f.slot : !!f.name.trim() && phoneOk();
const firstOpen = () => [1, 2, 3, 4].find((n) => !okStep(n)) ?? 4;
let step = firstOpen();
const reach = (n: number) => n <= firstOpen() || okStep(n);
const stepT = (n: number) => [tr('bk.1', 'What do you need?'), tr('bk.2', 'Where?'), tr('bk.3', 'When?'), tr('bk.4', 'Your details')][n - 1];
function recap(n: number) {
  if (n === 1) { const c = chosen(); return c.length ? `${c.map((s) => tr('sv.' + s.id, s.en)).join(isAr() ? '، ' : ', ')} · ${hm(fullMin())}` : ''; }
  if (n === 2) return where === 'branch' ? (branchName() ? `${tr('bk.branch', 'At a branch')} · ${esc(branchName()!)}` : '') : (areaOf() ? `${tr('bk.home2', 'Mobile Workshop')} · ${esc(placeTxt())}` : '');
  if (n === 3) return f.slot ? `${dayLabel(f.date)} · ${slotLabel()}` : '';
  return f.name ? `${esc(f.name)} · <span class="ltr">${esc(f.phone)}</span>` : '';
}

function svcHTML() {
  return `<div class="bk-list" role="group">${svcs.map((s) => `<label class="bk-sv${sel.has(s.id) ? ' on' : ''}"><input type="checkbox" value="${s.id}"${sel.has(s.id) ? ' checked' : ''}/><span class="fi">${ic(s.ic)}</span><span class="ft"><b>${tr('sv.' + s.id, s.en)}</b><small>${tr('sd.' + s.id, s.sd)}</small></span><span class="pz"><b>${price(s)}</b><small>${mins(s.min)}</small></span><i class="cb">${ic('i-check')}</i></label>`).join('')}</div>${errs.svc ? `<em class="er">${errs.svc}</em>` : ''}`;
}

function whereHTML() {
  const opt = (k: 'branch' | 'home', icn: string, t: string, a: string, b: string) => `<button type="button" class="bk-opt${where === k ? ' on' : ''}" data-where="${k}" role="radio" aria-checked="${where === k}"><span class="fi">${ic(icn)}</span><span class="ft"><b>${t}</b><small>${a}</small><small>${b}</small></span><i class="rd"></i></button>`;
  const opts = `<div class="bk-opts" role="radiogroup">${opt('branch', 'i-pin', tr('bk.branch', 'At a branch'), tr('bk.pickp', '16 branches in Cairo, Giza and Alexandria'), tr('bk.brp', 'No visit fee'))}${opt('home', 'i-van', tr('bk.home2', 'Mobile Workshop'), tr('bk.mwp', 'We come to your home or work'), tr('bk.mwfee', 'Visit fee depends on your area'))}</div>`;
  if (where === 'home') return opts + `<div class="two bk-mw">${areaSelect(errs.area)}${fld('addr', tr('bk.addr', 'Address'), 'text', tr('bk.addrp', 'Street, building, floor'), 'street-address')}</div>`;
  const n = branchName(); const inf = brInfo();
  const row = n ? `<div class="carrow bk-br">${ic('i-pin')}<span><b>${esc(n)}</b>${inf ? `<small>${esc(isAr() ? inf.addr[1] : inf.addr[0])}</small><small>${esc(isAr() ? inf.hours[1] : inf.hours[0])}</small>` : ''}</span><button type="button" data-pick-branch>${tr('bk.chg', 'Change')}</button></div>`
    : `<button type="button" class="bk-pickbr${errs.branch ? ' bad' : ''}" data-pick-branch>${ic('i-pin')}<span><b>${tr('bk.pick', 'Choose a branch')}</b><small>${tr('bk.pickp', '16 branches in Cairo, Giza and Alexandria')}</small></span>${ic('i-chevr', 'flip')}</button>`;
  return opts + row + (errs.branch ? `<em class="er">${errs.branch}</em>` : '');
}

/** The earliest free time from now, so most people book in one tap. */
function soonest(): [string, string] | null {
  for (const d of days().map(isoDay)) { if (dayFull(d)) continue; const t = freeTimes(d)[0]; if (t) return [d, t[0]]; }
  return null;
}
function whenHTML() {
  const today = isoDay(new Date()), tom = isoDay(new Date(Date.now() + 864e5));
  const top = (k: string, d: Date) => k === today ? tr('bk.today', 'Today') : k === tom ? tr('bk.tom', 'Tomorrow') : d.toLocaleDateString(loc(), { weekday: 'short' });
  const so = soonest();
  const soT = so ? (() => { const t = times().find(([k]) => k === so[1])!; const d = new Date(so[0] + 'T12:00'); return `${top(so[0], d)}${so[0] === today || so[0] === tom ? '' : ' ' + d.getDate()} · ${isAr() ? t[3] : t[2]}`; })() : '';
  const isSo = so && f.date === so[0] && f.slot === so[1];
  const soBtn = so ? `<button type="button" class="bk-soon${isSo ? ' on' : ''}" data-soon>${ic('i-clock')}<span><small>${tr('bk.soon', 'Earliest free time')}</small><b>${soT}</b></span>${isSo ? ic('i-check', 'ok') : ic('i-chevr', 'flip')}</button>` : '';
  const strip = days().map((d) => {
    const k = isoDay(d); const full = dayFull(k);
    return `<button type="button" class="bk-day${k === f.date ? ' on' : ''}" data-day="${k}"${full ? ' disabled' : ''} aria-pressed="${k === f.date}"><small>${top(k, d)}</small><b>${d.getDate()}</b><small>${full ? tr('bk.full', 'Full') : d.toLocaleDateString(loc(), { month: 'short' })}</small></button>`;
  }).join('');
  const ts = times().filter(([, h]) => !past(f.date, h));
  const anyFree = ts.some(([k, h]) => free(f.date, k, h));
  const grp = (lbl: string, a: number, b: number) => { const g = ts.filter(([, h]) => h >= a && h < b); return g.length ? `<div class="bk-tg"><p>${lbl}</p><div class="bk-slots${where === 'home' ? ' wide' : ''}">${g.map(([k, h, e, r]) => { const ok = free(f.date, k, h); return `<button type="button" class="bk-slot${f.slot === k ? ' on' : ''}" data-slot="${k}"${ok ? '' : ' disabled'} aria-pressed="${f.slot === k}">${isAr() ? r : e}</button>`; }).join('')}</div></div>` : ''; };
  const grid = anyFree ? grp(tr('bk.morn', 'Morning'), 0, 12) + grp(tr('bk.aft', 'Afternoon'), 12, 17) + grp(tr('bk.eve', 'Evening'), 17, 24) : `<p class="bk-sub">${tr('bk.nofree', 'No free times on this day. Pick another day.')}</p>`;
  return `${soBtn}<div class="bk-days" role="group">${strip}</div><p class="bk-lbl">${where === 'home' ? tr('bk.wins', 'Free arrival windows') : tr('bk.times', 'Free times')} · <b>${dayLabel(f.date)}</b></p>${grid}${errs.slot ? `<em class="er">${errs.slot}</em>` : ''}`;
}

function youHTML() {
  const c = mycar.get();
  return `<div class="two">${fld('name', tr('bk.name', 'Full name'), 'text', '', 'name')}${fld('phone', tr('bk.phone', 'Mobile number'), 'tel', '01XXXXXXXXX', 'tel', tr('bk.phonep', 'We send your booking confirmation to this number by SMS and WhatsApp.'))}</div><div class="carrow">${ic('i-car')}<span><small>${tr('bk.car', 'Your car')}</small><b>${c ? esc(carName(c, isAr())) : tr('bk.carno', 'No car added yet')}</b></span><button type="button" data-act="chcar">${c ? tr('bk.chcar', 'Change') : tr('bk.addcar', 'Add your car')}</button></div>${fld('note', tr('bk.note', 'Notes (optional)'))}`;
}

const body = (n: number) => [svcHTML, whereHTML, whenHTML, youHTML][n - 1]();
const act = (n: number) => n < 4 ? `<button type="button" class="btn btn-brand bk-go" data-next>${tr('bk.next', 'Continue')}${ic('i-arrow', 'flip')}</button>` : `<button type="button" class="btn btn-brand bk-go" data-submit data-mag>${tr('bk.confirm', 'Confirm booking')}</button>`;
function stepHTML(n: number) {
  const open = n === step, ok = okStep(n) && !open, can = !open && reach(n);
  const rc = recap(n);
  return `<section class="bk-st${open ? ' open' : ''}${ok ? ' ok' : ''}${open || can ? '' : ' off'}" id="bk-s${n}"><header class="bk-sh"${can ? ` data-open="${n}" role="button" tabindex="0"` : ''}><i class="no">${ok ? ic('i-check') : n}</i><span class="tl"><b>${stepT(n)}</b>${!open && rc ? `<small>${rc}</small>` : ''}</span>${can ? `<span class="ed">${tr('bk.edit', 'Edit')}</span>` : ''}</header>${open ? `<div class="bk-bd">${body(n)}<div class="bk-act">${act(n)}</div></div>` : ''}</section>`;
}

function summary() {
  const ch = chosen(); const a = where === 'home' ? areaOf() : null; const c = mycar.get();
  const rows = ch.length ? ch.map((s) => `<div class="sr2"><span>${tr('sv.' + s.id, s.en)}<small>${mins(s.min)}</small></span><b>${price(s)}</b></div>`).join('') : `<p class="none">${tr('bk.none', 'Pick at least one service')}</p>`;
  const fee = where === 'home' ? (a ? `<div class="sr2"><span>${tr('bk.visit', 'Visit fee')}</span><b>${money(a.fee)}</b></div>` : `<p class="vf">${ic('i-van')}${tr('bk.visitp', 'Pick your area to see the visit fee')}</p>`) : '';
  const place = placeTxt(); const when = f.slot ? `${dayLabel(f.date, { weekday: 'short', day: 'numeric', month: 'short' })} · ${slotLabel()}` : '';
  const meta = `<div class="bk-meta">${c ? `<div>${ic('i-car')}<span>${esc(carName(c, isAr()))}</span></div>` : ''}<div class="${place ? '' : 'nil'}">${ic(where === 'home' ? 'i-van' : 'i-pin')}<span>${place ? esc(place) : '—'}</span></div><div class="${when ? '' : 'nil'}">${ic('i-clock')}<span>${when || '—'}</span></div></div>`;
  const tt = ch.length ? `<div class="tt"><span>${tr('bk.total', 'Total')}<small>${where === 'home' ? tr('bk.payhm', 'Pay the technician after the service.') : tr('bk.paybr', 'Pay at the branch after the service.')}</small></span><b>${money(total())}</b></div>` : '';
  return `<aside class="sum bk-sum"><h3>${tr('bk.your', 'Your booking')}</h3>${meta}<div class="rows">${rows}${fee}</div>${tt}<div class="fr2">${ic('i-shield')}${tr('bk.free', 'Free vehicle inspection with every service')}</div></aside>`;
}
/** Mobile: the total and the next step stay in reach at the bottom of the screen. */
function bar() {
  const n = chosen().length;
  const l = n ? `<small>${n === 1 ? tr('bk.svc1', '1 service') : n === 2 && isAr() ? tr('bk.svc2', '2 services') : isAr() && n > 10 ? `${ard(n)} خدمة` : isAr() ? `${ard(n)} خدمات` : fmt(tr('bk.svcn', '{n} services'), { n })} · ${hm(fullMin())}</small><b>${money(total())}</b>` : `<small>${fmt(tr('bk.stepof', 'Step {n} of 4'), { n: step })}</small><b class="sm">${tr('bk.picks', 'Pick a service to continue')}</b>`;
  return `<div class="bk-bar"><div>${l}</div>${step < 4 ? `<button type="button" class="btn btn-brand" data-next>${tr('bk.next', 'Continue')}</button>` : `<button type="button" class="btn btn-brand" data-submit>${tr('bk.confirm', 'Confirm booking')}</button>`}</div>`;
}
function prog() {
  return `<div class="bk-prog" aria-hidden="true"><span class="lb">${fmt(tr('bk.stepof', 'Step {n} of 4'), { n: step })}</span><div class="bars">${[1, 2, 3, 4].map((n) => `<i class="${n === step ? 'on' : n < step && okStep(n) ? 'ok' : ''}"></i>`).join('')}</div></div>`;
}

function render(anim = false) {
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('bk.home', 'Home')}</a>${ic('i-chevr', 'flip')}<span aria-current="page">${tr('bk.crumb', 'Book a service')}</span>`;
  setTitle('Book a service — NACITA AutoCare', 'احجز خدمة — ناسيتا أوتو كير');
  const root = $('#bk')!;
  document.body.classList.toggle('bk-done-on', done);
  if (done) { root.innerHTML = doneHTML(); if (!reduce) { gsap.from('.bk-tk', { y: 30, opacity: 0, duration: 0.9, ease: 'expo.out' }); gsap.from('.chk', { scale: 0.4, opacity: 0, duration: 0.8, delay: 0.15, ease: 'back.out(1.8)' }); gsap.fromTo('.chk path', { strokeDashoffset: 40 }, { strokeDashoffset: 0, duration: 0.7, delay: 0.45 }); } return; }
  pickDay();
  const trust = `<ul class="bk-trust"><li>${ic('i-check')}${tr('bk.tr1', 'Confirmed instantly, no calls')}</li><li>${ic('i-card')}${tr('bk.tr2', 'Pay after the service')}</li><li>${ic('i-shield')}${tr('bk.tr3', 'Free inspection with every service')}</li></ul>`;
  root.innerHTML = `<div class="bk-h"><h1 class="h2">${tr('bk.h', 'Book a service')}</h1><p>${tr('bk.p2', 'Pick the service, the place and a free time. Your booking is confirmed right away, with no call needed.')}</p>${trust}</div><div class="ck-grid bk-grid"><div class="main">${prog()}<div class="bk-steps">${[1, 2, 3, 4].map(stepHTML).join('')}</div></div>${summary()}</div>${bar()}`;
  if (anim && !reduce) gsap.from(['.bk-prog', '.bk-st', '.bk-sum'], { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06, clearProps: 'all' });
}
/** Refresh the parts that follow from a choice, without rebuilding the open step's fields. */
function side() { const s = $('.bk-sum'); if (s) s.outerHTML = summary(); const b = $('.bk-bar'); if (b) b.outerHTML = bar(); const p = $('.bk-prog'); if (p) p.outerHTML = prog(); }
function paint() { pickDay(); const o = $(`#bk-s${step} .bk-bd`); if (o) { o.innerHTML = `${body(step)}<div class="bk-act">${act(step)}</div>`; } side(); }
function go(n: number, focus = true) {
  step = n; errs = {}; render();
  if (!reduce) gsap.from(`#bk-s${n} .bk-bd`, { opacity: 0, y: 12, duration: 0.55, ease: 'expo.out', clearProps: 'all' });
  if (focus) { const el = $(`#bk-s${n}`); const r = el?.getBoundingClientRect(); if (el && r && (r.top < 90 || r.top > innerHeight * 0.45)) el.scrollIntoView({ block: 'start', behavior: reduce ? 'auto' : 'smooth' }); }
}
function check(n: number) {
  errs = {};
  if (n === 1 && !sel.size) errs.svc = tr('bk.err.svc', 'Pick a service');
  if (n === 2 && where === 'branch' && branchIdx() === null) errs.branch = tr('bk.err.branch', 'Choose a branch first');
  if (n === 2 && where === 'home') { if (!areaOf()) errs.area = tr('bk.err.area', 'Choose your area'); if (!f.addr.trim()) errs.addr = tr('bk.err.req', 'Required'); }
  if (n === 3 && !f.slot) errs.slot = tr('bk.err.slot', 'Choose a time');
  if (n === 4) { if (!f.name.trim()) errs.name = tr('bk.err.req', 'Required'); if (!phoneOk()) errs.phone = tr('bk.err.phone', 'Enter a valid mobile number'); }
  return !Object.keys(errs).length;
}
function bad() { paint(); const e = $('.bk-st.open .bad, .bk-st.open .er'); e?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); (e?.querySelector('input,select') as HTMLElement | null)?.focus({ preventScroll: true }); }
function next() {
  if (!check(step)) { bad(); return; }
  const after = [1, 2, 3, 4].find((n) => n > step && !okStep(n)) ?? [1, 2, 3, 4].find((n) => !okStep(n)) ?? 4;
  go(after);
}
function submit() {
  for (const n of [1, 2, 3, 4]) if (!check(n)) { if (n !== step) go(n); bad(); return; }
  ref = 'BK-' + Math.floor(100000 + Math.random() * 900000); done = true; render(); scrollTo(0, 0);
}

function ics() {
  const [h, m] = f.slot.length === 4 ? [+f.slot.slice(0, 2), +f.slot.slice(2)] : [+f.slot, 0];
  const len = where === 'home' ? 120 : Math.max(30, fullMin());
  const st = new Date(f.date + 'T00:00'); st.setHours(h, m); const en = new Date(st.getTime() + len * 6e4);
  const z = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const inf = brInfo(); const place = where === 'branch' ? `NACITA ${brFlat[branchIdx() ?? 0][0]}${inf ? ', ' + inf.addr[0] : ''}` : `${areaOf()?.en ?? ''}, ${f.addr}`;
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NACITA//Booking//EN', 'BEGIN:VEVENT', `UID:${ref}@nacita`, `DTSTAMP:${z(new Date())}`, `DTSTART:${z(st)}`, `DTEND:${z(en)}`, `SUMMARY:NACITA · ${chosen().map((s) => s.en).join(', ')}`, `LOCATION:${place.replace(/,/g, '\\,')}`, `DESCRIPTION:Booking ${ref}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = `nacita-${ref}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
/** Confirmation as a booking ticket: when, where, what, total, and the next steps, no call involved. */
function doneHTML() {
  const ch = chosen(); const inf = brInfo(); const c = mycar.get();
  const d = new Date(f.date + 'T12:00');
  const dir = where === 'branch' && inf ? `<a class="btn btn-out" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('NACITA ' + inf.addr[0])}">${ic('i-pin')}${tr('bk.dir', 'Get directions')}</a>` : '';
  const placeB = where === 'branch' ? `<b>${esc(branchName() ?? '')}</b>${inf ? `<small>${esc(isAr() ? inf.addr[1] : inf.addr[0])}</small>` : ''}` : `<b>${tr('bk.home2', 'Mobile Workshop')} · ${esc(placeTxt())}</b><small>${esc(f.addr)}</small>`;
  return `<div class="bk-done"><div class="bk-tk">
<div class="bk-tkh"><div class="chk"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 14-16"/></svg></div><div><h1 class="h3">${tr('bk.ok', 'Your booking is confirmed')}</h1><p>${tr('bk.okp2', 'We sent the details by SMS and WhatsApp. No need to wait for a call.')}</p></div></div>
<div class="bk-tkw"><div class="dt"><small>${d.toLocaleDateString(loc(), { weekday: 'long' })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString(loc(), { month: 'long' })}</small></div><div class="wh"><div><small>${where === 'home' ? tr('bk.win1', 'Arrival window') : tr('bk.at', 'Time')}</small><b>${slotLabel()}</b></div><div><small>${tr('bk.place', 'Place')}</small>${placeB}</div></div></div>
<div class="bk-cut"></div>
<div class="bk-tkb">${ch.map((s) => `<div class="sr2"><span>${tr('sv.' + s.id, s.en)}<small>${mins(s.min)}</small></span><b>${price(s)}</b></div>`).join('')}${where === 'home' && areaOf() ? `<div class="sr2"><span>${tr('bk.visit', 'Visit fee')}</span><b>${money(areaOf()!.fee)}</b></div>` : ''}<div class="tt"><span>${tr('bk.total', 'Total')}<small>${where === 'home' ? tr('bk.payhm', 'Pay the technician after the service.') : tr('bk.paybr', 'Pay at the branch after the service.')}</small></span><b>${money(total())}</b></div>
<div class="bk-ids"><div><small>${tr('bk.ref', 'Booking number')}</small><b class="ltr">${ref}</b></div><div><small>${tr('bk.phone', 'Mobile number')}</small><b class="ltr">${esc(f.phone)}</b></div>${c ? `<div><small>${tr('bk.car', 'Your car')}</small><b>${esc(carName(c, isAr()))}</b></div>` : ''}</div></div>
<div class="bk-tka"><button class="btn btn-brand" type="button" data-ics>${ic('i-cal')}${tr('bk.ical', 'Add to calendar')}</button>${dir}</div></div>
<ul class="bk-next">${where === 'home' ? `<li>${ic('i-wa')}${tr('bk.okmw', 'We will WhatsApp you when the team is on the way.')}</li>` : ''}<li>${ic('i-chat')}${tr('bk.okchg', 'To change or cancel, reply to the WhatsApp message.')}</li></ul>
<div class="acts sm"><button class="btn btn-out" type="button" data-again>${tr('bk.again', 'Book another service')}</button><a class="btn btn-out" href="/shop/products/?c=tires">${tr('bk.shop', 'Shop tires')}</a></div></div>`;
}

document.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (t.closest('[data-act=chcar]')) { openCar(); return; }
  const o = t.closest<HTMLElement>('[data-open]'); if (o) { go(+o.dataset.open!); return; }
  const w = t.closest<HTMLElement>('[data-where]'); if (w) { if (where !== w.dataset.where) { where = w.dataset.where as typeof where; f.slot = ''; } delete errs.branch; delete errs.area; delete errs.addr; paint(); return; }
  if (t.closest('[data-soon]')) { const so = soonest(); if (so) { [f.date, f.slot] = so; delete errs.slot; paint(); } return; }
  const d = t.closest<HTMLButtonElement>('[data-day]'); if (d && !d.disabled) { f.date = d.dataset.day!; paint(); return; }
  const s = t.closest<HTMLButtonElement>('[data-slot]'); if (s && !s.disabled) { f.slot = s.dataset.slot!; delete errs.slot; paint(); return; }
  if (t.closest('[data-next]')) { next(); return; }
  if (t.closest('[data-ics]')) { ics(); return; }
  if (t.closest('[data-again]')) { done = false; sel = new Set(); f.slot = ''; f.note = ''; step = 1; render(true); scrollTo(0, 0); return; }
  if (t.closest('[data-submit]')) submit();
});
document.addEventListener('keydown', (e) => { const h = (e.target as Element).closest?.('[data-open]'); if (h && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); go(+(h as HTMLElement).dataset.open!); } });
document.addEventListener('change', (e) => {
  const i = e.target as HTMLInputElement;
  if (i.type === 'checkbox' && i.closest('.bk-list')) { i.checked ? sel.add(i.value) : sel.delete(i.value); delete errs.svc; i.closest('.bk-sv')!.classList.toggle('on', i.checked); $('#bk-s1 .er')?.remove(); side(); }
});
document.addEventListener('input', (e) => { const i = e.target as HTMLInputElement; if (i.name in f) { (f as Record<string, string>)[i.name] = i.value; if (errs[i.name]) { delete errs[i.name]; i.closest('.fd')?.classList.remove('bad'); i.closest('.fd')?.querySelector('em')?.remove(); } } });
addEventListener('carchange', () => { if (done) return; if (step === 4) { const o = $('#bk-s4 .bk-bd'); if (o) o.innerHTML = `${body(4)}<div class="bk-act">${act(4)}</div>`; } side(); });
addEventListener('branchchange', () => { delete errs.branch; if (!done) { if (where === 'branch') f.slot = ''; paint(); } });
addEventListener('areachange', () => { delete errs.area; if (!done) paint(); });
onLang(() => render());
boot();
render(true);
