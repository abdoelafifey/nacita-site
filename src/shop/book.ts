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
const mwTimes: [string, number, string, string][] = [['09', 9, '9–11 AM', '9–11 ص'], ['11', 11, '11 AM–1 PM', '11 ص–1 م'], ['13', 13, '1–3 PM', '1–3 م'], ['15', 15, '3–5 PM', '3–5 م'], ['17', 17, '5–7 PM', '5–7 م']];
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
const mins = (n: number) => (isAr() ? `${n} ${tr('bk.min', 'min')}` : `${n} min`);
const chosen = () => svcs.filter((s) => sel.has(s.id));
const total = () => chosen().reduce((n, s) => n + s.price, 0) + (where === 'home' && areaOf() && chosen().length ? areaOf()!.fee : 0);
const placeTxt = () => (where === 'branch' ? branchName() ?? '' : (isAr() ? areaOf()?.ar : areaOf()?.en) ?? '');

function summary() {
  const ch = chosen(); const a = where === 'home' ? areaOf() : null;
  const rows = ch.length ? ch.map((s) => `<div class="sr2"><span>${tr('sv.' + s.id, s.en)}</span><b>${price(s)}</b></div>`).join('') : `<p class="none">${tr('bk.none', 'Pick at least one service')}</p>`;
  const fee = where === 'home' ? (a ? `<div class="sr2"><span>${tr('bk.visit', 'Visit fee')}</span><b>${money(a.fee)}</b></div>` : `<p class="vf"><svg class="ic"><use href="#i-van"></use></svg>${tr('bk.visitp', 'Pick your area to see the visit fee')}</p>`) : '';
  const place = placeTxt(); const when = f.slot ? `${dayLabel(f.date, { weekday: 'short', day: 'numeric', month: 'short' })} · ${slotLabel()}` : '';
  const meta = place || when ? `<div class="bk-meta">${place ? `<div><svg class="ic"><use href="#${where === 'home' ? 'i-van' : 'i-pin'}"></use></svg><span>${esc(place)}</span></div>` : ''}${when ? `<div><svg class="ic"><use href="#i-clock"></use></svg><span>${when}</span></div>` : ''}</div>` : '';
  const tt = ch.length ? `<div class="tt"><span>${tr('bk.total', 'Total')}<small>${where === 'home' ? tr('bk.payhm', 'Pay the technician after the service.') : tr('bk.paybr', 'Pay at the branch after the service.')}</small></span><b>${money(total())}</b></div>` : '';
  return `<aside class="sum"><h3>${tr('bk.sum', 'Booking summary')}</h3><div class="rows">${rows}${fee}</div>${meta}<div class="fr2"><svg class="ic"><use href="#i-shield"></use></svg>${tr('bk.free', 'Free vehicle inspection with every service')}</div>${tt}<button class="btn btn-brand" type="button" data-submit data-mag>${tr('bk.confirm', 'Confirm booking')}</button><p class="bk-inst"><svg class="ic"><use href="#i-wa"></use></svg>${tr('bk.instant', 'You get the confirmation right away by SMS and WhatsApp.')}</p></aside>`;
}

function whereHTML() {
  const seg = `<div class="seg bk-seg" role="tablist"><button type="button" role="tab" data-where="branch" class="${where === 'branch' ? 'on' : ''}" aria-selected="${where === 'branch'}"><svg class="ic"><use href="#i-pin"></use></svg>${tr('bk.branch', 'At a branch')}</button><button type="button" role="tab" data-where="home" class="${where === 'home' ? 'on' : ''}" aria-selected="${where === 'home'}"><svg class="ic"><use href="#i-van"></use></svg>${tr('bk.home2', 'Mobile Workshop')}</button></div>`;
  if (where === 'home') return seg + `<p class="bk-sub">${tr('bk.homep', 'We come to your home or work. The team arrives within the window you pick.')}</p><div class="two">${areaSelect(errs.area)}${fld('addr', tr('bk.addr', 'Address'), 'text', tr('bk.addrp', 'Street, building, floor'), 'street-address')}</div>`;
  const n = branchName(); const inf = brInfo();
  const row = n ? `<div class="carrow bk-br"><svg class="ic"><use href="#i-pin"></use></svg><span><b>${esc(n)}</b>${inf ? `<small>${esc(isAr() ? inf.addr[1] : inf.addr[0])}</small><small>${esc(isAr() ? inf.hours[1] : inf.hours[0])}</small>` : ''}</span><button type="button" data-pick-branch>${tr('bk.chg', 'Change')}</button></div>`
    : `<button type="button" class="bk-pickbr${errs.branch ? ' bad' : ''}" data-pick-branch><svg class="ic"><use href="#i-pin"></use></svg><span><b>${tr('bk.pick', 'Choose a branch')}</b><small>${tr('bk.pickp', '16 branches in Cairo, Giza and Alexandria')}</small></span><svg class="ic flip"><use href="#i-chevr"></use></svg></button>`;
  return seg + row + (errs.branch ? `<em class="er">${errs.branch}</em>` : '');
}

function whenHTML() {
  const today = isoDay(new Date()), tom = isoDay(new Date(Date.now() + 864e5));
  const strip = days().map((d) => {
    const k = isoDay(d); const full = dayFull(k);
    const top = k === today ? tr('bk.today', 'Today') : k === tom ? tr('bk.tom', 'Tomorrow') : d.toLocaleDateString(loc(), { weekday: 'short' });
    return `<button type="button" class="bk-day${k === f.date ? ' on' : ''}" data-day="${k}"${full ? ' disabled' : ''} aria-pressed="${k === f.date}"><small>${top}</small><b>${d.getDate()}</b><small>${full ? tr('bk.full', 'Full') : d.toLocaleDateString(loc(), { month: 'short' })}</small></button>`;
  }).join('');
  const ts = times().filter(([, h]) => !past(f.date, h));
  const anyFree = ts.some(([k, h]) => free(f.date, k, h));
  const grid = anyFree ? `<div class="bk-slots${where === 'home' ? ' wide' : ''}">${ts.map(([k, h, e, r]) => { const ok = free(f.date, k, h); return `<button type="button" class="bk-slot${f.slot === k ? ' on' : ''}" data-slot="${k}"${ok ? '' : ' disabled'} aria-pressed="${f.slot === k}">${isAr() ? r : e}</button>`; }).join('')}</div>` : `<p class="bk-sub">${tr('bk.nofree', 'No free times on this day. Pick another day.')}</p>`;
  return `<div class="bk-days" role="group">${strip}</div><p class="bk-lbl">${where === 'home' ? tr('bk.wins', 'Free arrival windows') : tr('bk.times', 'Free times')} · <b>${dayLabel(f.date)}</b></p>${grid}${errs.slot ? `<em class="er">${errs.slot}</em>` : ''}`;
}

function render(anim = false) {
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('bk.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('bk.crumb', 'Book a service')}</span>`;
  setTitle('Book a service — NACITA AutoCare', 'احجز خدمة — ناسيتا أوتو كير');
  const root = $('#bk')!;
  if (done) { root.innerHTML = doneHTML(); if (!reduce) { gsap.from('.chk', { scale: 0.4, opacity: 0, duration: 0.8, ease: 'back.out(1.8)' }); gsap.fromTo('.chk path', { strokeDashoffset: 40 }, { strokeDashoffset: 0, duration: 0.7, delay: 0.35 }); } return; }
  pickDay();
  const c = mycar.get();
  const cards = svcs.map((s) => `<label class="svc${sel.has(s.id) ? ' on' : ''}"><input type="checkbox" value="${s.id}"${sel.has(s.id) ? ' checked' : ''}/><span class="fi"><svg class="ic"><use href="#${s.ic}"></use></svg></span><span class="ft"><b>${tr('sv.' + s.id, s.en)}</b><small>${tr('sd.' + s.id, s.sd)}</small></span><span class="pz">${price(s)}<small>${mins(s.min)}</small></span><i><svg class="ic"><use href="#i-check"></use></svg></i></label>`).join('');
  const you = `<div class="two">${fld('name', tr('bk.name', 'Full name'), 'text', '', 'name')}${fld('phone', tr('bk.phone', 'Mobile number'), 'tel', '01XXXXXXXXX', 'tel', tr('bk.phonep', 'We send your booking confirmation to this number by SMS and WhatsApp.'))}</div><div class="carrow"><svg class="ic"><use href="#i-car"></use></svg><span><small>${tr('bk.car', 'Your car')}</small><b>${c ? esc(carName(c, isAr())) : '—'}</b></span><button type="button" data-act="chcar">${c ? tr('bk.chcar', 'Change') : tr('bk.addcar', 'Add your car')}</button></div>${fld('note', tr('bk.note', 'Notes (optional)'))}`;
  const n = (i: number, t: string, b: string, id: string) => `<section class="card sec" id="${id}"><h3><i>${i}</i>${t}</h3>${b}</section>`;
  root.innerHTML = `<div class="bk-h"><h1 class="h2">${tr('bk.h', 'Book a service')}</h1><p>${tr('bk.p', 'Pick the service, the place and a free time. Your booking is confirmed right away.')}</p></div><div class="ck-grid"><div class="main">${n(1, tr('bk.1', 'What do you need?'), `<div class="svcs">${cards}</div>${errs.svc ? `<em class="er">${errs.svc}</em>` : ''}`, 'bk-s1')}${n(2, tr('bk.2', 'Where?'), whereHTML(), 'bk-s2')}${n(3, tr('bk.3', 'When?'), whenHTML(), 'bk-s3')}${n(4, tr('bk.4', 'Your details'), you, 'bk-s4')}</div>${summary()}</div>`;
  if (anim && !reduce) gsap.from('.sec', { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.07, clearProps: 'all' });
}
/** Re-render the parts that changed without rebuilding the form fields (keeps what the user typed and the scroll). */
function paint() { const s2 = $('#bk-s2'), s3 = $('#bk-s3'); pickDay(); if (s2) s2.innerHTML = `<h3><i>2</i>${tr('bk.2', 'Where?')}</h3>${whereHTML()}`; if (s3) s3.innerHTML = `<h3><i>3</i>${tr('bk.3', 'When?')}</h3>${whenHTML()}`; const s = $('.sum'); if (s) s.outerHTML = summary(); }

function ics() {
  const [h, m] = f.slot.length === 4 ? [+f.slot.slice(0, 2), +f.slot.slice(2)] : [+f.slot, 0];
  const len = where === 'home' ? 120 : Math.max(30, chosen().reduce((n, s) => n + s.min, 0));
  const st = new Date(f.date + 'T00:00'); st.setHours(h, m); const en = new Date(st.getTime() + len * 6e4);
  const z = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const inf = brInfo(); const place = where === 'branch' ? `NACITA ${brFlat[branchIdx() ?? 0][0]}${inf ? ', ' + inf.addr[0] : ''}` : `${areaOf()?.en ?? ''}, ${f.addr}`;
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NACITA//Booking//EN', 'BEGIN:VEVENT', `UID:${ref}@nacita`, `DTSTAMP:${z(new Date())}`, `DTSTART:${z(st)}`, `DTEND:${z(en)}`, `SUMMARY:NACITA · ${chosen().map((s) => s.en).join(', ')}`, `LOCATION:${place.replace(/,/g, '\\,')}`, `DESCRIPTION:Booking ${ref}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' })); a.download = `nacita-${ref}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function doneHTML() {
  const ch = chosen(); const inf = brInfo();
  const placeRow = where === 'branch' ? `<div class="kv"><span>${tr('bk.branch', 'At a branch')}</span><b>${esc(branchName() ?? '')}${inf ? `<small>${esc(isAr() ? inf.addr[1] : inf.addr[0])}</small>` : ''}</b></div>` : `<div class="kv"><span>${tr('bk.home2', 'Mobile Workshop')}</span><b>${esc(placeTxt())}<small>${esc(f.addr)}</small></b></div>`;
  const dir = where === 'branch' && inf ? `<a class="btn btn-out" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('NACITA ' + inf.addr[0])}"><svg class="ic"><use href="#i-pin"></use></svg>${tr('bk.dir', 'Get directions')}</a>` : '';
  return `<div class="done bk-done"><div class="chk"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 14-16"/></svg></div><h1 class="h3">${tr('bk.ok', 'Your booking is confirmed')}</h1><p>${tr('bk.okp', 'We sent the details by SMS and WhatsApp to')} <b class="ltr">${esc(f.phone)}</b></p><p class="bk-ref">${tr('bk.ref', 'Booking number')} <b class="ltr">${ref}</b></p>
<div class="card dl"><h3>${tr('bk.sum', 'Booking summary')}</h3><div class="kv"><span>${tr('bk.3', 'When?')}</span><b>${dayLabel(f.date)} · ${slotLabel()}</b></div>${placeRow}${ch.map((s) => `<div class="kv"><span>${tr('sv.' + s.id, s.en)}</span><b>${price(s)}</b></div>`).join('')}${where === 'home' && areaOf() ? `<div class="kv"><span>${tr('bk.visit', 'Visit fee')}</span><b>${money(areaOf()!.fee)}</b></div>` : ''}<div class="tt"><span>${tr('bk.total', 'Total')}<small>${where === 'home' ? tr('bk.payhm', 'Pay the technician after the service.') : tr('bk.paybr', 'Pay at the branch after the service.')}</small></span><b>${money(total())}</b></div></div>
<div class="acts"><button class="btn btn-brand" type="button" data-ics><svg class="ic"><use href="#i-cal"></use></svg>${tr('bk.ical', 'Add to calendar')}</button>${dir}</div>
<ul class="bk-next">${where === 'home' ? `<li><svg class="ic"><use href="#i-wa"></use></svg>${tr('bk.okmw', 'We will WhatsApp you when the team is on the way.')}</li>` : ''}<li><svg class="ic"><use href="#i-chat"></use></svg>${tr('bk.okchg', 'To change or cancel, reply to the WhatsApp message.')}</li></ul>
<div class="acts sm"><button class="btn btn-out" type="button" data-again>${tr('bk.again', 'Book another service')}</button><a class="btn btn-out" href="/shop/products/?c=tires">${tr('bk.shop', 'Shop tires')}</a></div></div>`;
}
function validate() {
  errs = {};
  if (!sel.size) errs.svc = tr('bk.err.svc', 'Pick a service');
  if (where === 'branch' && branchIdx() === null) errs.branch = tr('bk.err.branch', 'Choose a branch first');
  if (where === 'home') { if (!areaOf()) errs.area = tr('bk.err.area', 'Choose your area'); if (!f.addr.trim()) errs.addr = tr('bk.err.req', 'Required'); }
  if (!f.slot) errs.slot = tr('bk.err.slot', 'Choose a time');
  if (!f.name.trim()) errs.name = tr('bk.err.req', 'Required');
  if (!/^(\+?20|0)?1[0125]\d{8}$/.test(f.phone.replace(/\s|-/g, ''))) errs.phone = tr('bk.err.phone', 'Enter a valid mobile number');
  return !Object.keys(errs).length;
}
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (t.closest('[data-act=chcar]')) { openCar(); return; }
  const w = t.closest<HTMLElement>('[data-where]'); if (w) { where = w.dataset.where as typeof where; delete errs.branch; delete errs.area; delete errs.slot; paint(); return; }
  const d = t.closest<HTMLButtonElement>('[data-day]'); if (d && !d.disabled) { f.date = d.dataset.day!; paint(); return; }
  const s = t.closest<HTMLButtonElement>('[data-slot]'); if (s && !s.disabled) { f.slot = s.dataset.slot!; delete errs.slot; paint(); return; }
  if (t.closest('[data-ics]')) { ics(); return; }
  if (t.closest('[data-again]')) { done = false; sel = new Set(); f.slot = ''; f.note = ''; render(true); scrollTo(0, 0); return; }
  if (t.closest('[data-submit]')) { if (!validate()) { render(); $('.bad, .er')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; } ref = 'BK-' + Math.floor(100000 + Math.random() * 900000); done = true; render(); scrollTo(0, 0); }
});
document.addEventListener('change', (e) => {
  const i = e.target as HTMLInputElement;
  if (i.type === 'checkbox' && i.closest('.svcs')) { i.checked ? sel.add(i.value) : sel.delete(i.value); delete errs.svc; i.closest('.svc')!.classList.toggle('on', i.checked); $('#bk-s1 .er')?.remove(); const s = $('.sum'); if (s) s.outerHTML = summary(); }
});
document.addEventListener('input', (e) => { const i = e.target as HTMLInputElement; if (i.name in f) { (f as Record<string, string>)[i.name] = i.value; if (errs[i.name]) { delete errs[i.name]; i.closest('.fd')?.classList.remove('bad'); i.closest('.fd')?.querySelector('em')?.remove(); } } });
addEventListener('carchange', () => !done && render());
addEventListener('branchchange', () => { delete errs.branch; if (!done) paint(); });
addEventListener('areachange', () => { delete errs.area; if (!done) paint(); });
onLang(() => render());
boot();
render(true);
