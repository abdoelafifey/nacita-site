import './cart.css';
import './book.css';
import { $, $$, boot, reg, tr, isAr, esc, gsap, mycar, onLang, setTitle, money, branchName, openCar, say } from './shell';
import { carName } from './cars';
import { reduce } from './motion';

reg({
  'bk.home': 'الرئيسية', 'bk.crumb': 'احجز خدمة', 'bk.h': 'احجز خدمة', 'bk.p': 'اختار الخدمة والمكان والميعاد. بنتصل بك نأكد في نفس اليوم.',
  'bk.1': 'إيه الخدمة؟', 'bk.2': 'فين؟', 'bk.3': 'امتى؟', 'bk.4': 'بياناتك',
  'bk.branch': 'في أحد فروعنا', 'bk.branchp': 'تعالى لأي فرع من فروعنا الـ 16', 'bk.home2': 'الورشة المتنقلة', 'bk.homep': 'بنيجيلك في بيتك أو مكتبك', 'bk.pick': 'اختر الفرع', 'bk.chg': 'غيّر الفرع',
  'bk.area': 'المنطقة', 'bk.addr': 'العنوان', 'bk.addrp': 'الشارع ورقم العمارة والدور',
  'bk.name': 'الاسم بالكامل', 'bk.phone': 'رقم الموبايل', 'bk.note': 'ملاحظات (اختياري)', 'bk.car': 'سيارتك', 'bk.addcar': 'أضف سيارتك', 'bk.chcar': 'غيّر',
  'bk.sum': 'ملخص الحجز', 'bk.none': 'اختار خدمة واحدة على الأقل', 'bk.free': 'فحص مجاني للسيارة مع كل خدمة', 'bk.est': 'التقدير', 'bk.from': 'من', 'bk.req': 'عند الطلب', 'bk.visit': 'رسوم الزيارة بتتأكد معاك في التليفون', 'bk.confirm': 'أكّد الحجز', 'bk.fin': 'السعر النهائي بيتأكد بعد الفحص.',
  'bk.ok': 'تم استلام حجزك', 'bk.okp': 'هنتصل بك لتأكيد الموعد. رقم الحجز:', 'bk.again': 'احجز خدمة تانية', 'bk.shop': 'تسوّق الإطارات',
  'bk.err.svc': 'اختار خدمة', 'bk.err.req': 'الحقل ده مطلوب', 'bk.err.phone': 'اكتب رقم موبايل مصري صحيح، زي 01012345678', 'bk.err.branch': 'اختر الفرع الأول', 'bk.err.slot': 'اختر الوقت', 'bk.date': 'اليوم', 'bk.time': 'الوقت',
  'sv.fitting': 'تركيب إطارات', 'sv.balancing': 'ترصيص الكفرات', 'sv.alignment': 'ضبط الزوايا', 'sv.repair': 'إصلاح الإطارات', 'sv.nitrogen': 'نفخ بالنيتروجين', 'sv.battery': 'خدمة البطاريات', 'sv.inspection': 'فحص السيارة',
  'sd.fitting': 'تركيب الإطارات الجديدة أو القديمة على الجنط', 'sd.balancing': 'ترصيص دقيق علشان عربيتك تمشي ثابتة', 'sd.alignment': 'ضبط زوايا العجل علشان الإطارات تعيش أكتر', 'sd.repair': 'ترقيع وإصلاح الثقوب', 'sd.nitrogen': 'نفخ بالنيتروجين لضغط ثابت', 'sd.battery': 'فحص الشحن وتركيب البطارية', 'sd.inspection': 'فحص شامل بدون مقابل',
  'sd.free': 'مجانًا',
});

type Svc = { id: string; ic: string; en: string; sd: string; price: number | null; free?: boolean };
const svcs: Svc[] = [
  { id: 'fitting', ic: 'i-tire', en: 'Tire fitting', sd: 'Fit new or existing tires on your rims', price: null },
  { id: 'balancing', ic: 'i-tire', en: 'Wheel balancing', sd: 'Precise balancing for a steady ride', price: 250 },
  { id: 'alignment', ic: 'i-car', en: 'Wheel alignment', sd: 'Set the angles so tires last longer', price: 150 },
  { id: 'repair', ic: 'i-wrench', en: 'Tire repair', sd: 'Patch and repair punctures', price: null },
  { id: 'nitrogen', ic: 'i-drop', en: 'Nitrogen inflation', sd: 'Nitrogen for steadier pressure', price: 300 },
  { id: 'battery', ic: 'i-bat', en: 'Battery service', sd: 'Charge check and battery fitting', price: null },
  { id: 'inspection', ic: 'i-shield', en: 'Vehicle inspection', sd: 'A full check at no charge', price: 0, free: true },
];
const q = new URLSearchParams(location.search);
const pre = q.get('s');
let sel = new Set<string>(pre && svcs.some((s) => s.id === pre) ? [pre] : []);
let where: 'branch' | 'home' = pre === 'mobile' ? 'home' : 'branch';
type F = { name: string; phone: string; area: string; addr: string; note: string; date: string; slot: string };
const f: F = { name: '', phone: '', area: '', addr: '', note: '', date: '', slot: '' };
try { const s = JSON.parse(localStorage.getItem('nacita-checkout') ?? '{}'); f.name = s.name ?? ''; f.phone = s.phone ?? ''; f.area = s.area ?? ''; f.addr = s.addr ?? ''; } catch { /* ignore */ }
let errs: Record<string, string> = {}, done = false, ref = '';
const fmtD = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(isAr() ? 'ar-EG-u-nu-latn' : 'en-GB', o);
const days = () => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + (new Date().getHours() >= 15 ? 1 : 0)); return d; });
const slots: [string, string, string][] = [['09', '9–11 AM', '9–11 ص'], ['11', '11 AM–1 PM', '11 ص–1 م'], ['13', '1–3 PM', '1–3 م'], ['15', '3–5 PM', '3–5 م'], ['17', '5–7 PM', '5–7 م']];
const fld = (k: keyof F, label: string, type = 'text', ph = '', ac = '') => `<label class="fd${errs[k] ? ' bad' : ''}"><span>${label}</span><input name="${k}" type="${type}" value="${esc(f[k])}" placeholder="${ph}" autocomplete="${ac}" ${type === 'tel' ? 'inputmode="tel" dir="ltr"' : ''}/>${errs[k] ? `<em>${errs[k]}</em>` : ''}</label>`;

function summary() {
  const chosen = svcs.filter((s) => sel.has(s.id));
  const priced = chosen.reduce((a, s) => a + (s.price ?? 0), 0);
  const rows = chosen.length ? chosen.map((s) => `<div class="sr2"><span>${tr('sv.' + s.id, s.en)}</span><b>${s.free ? tr('sd.free', 'Free') : s.price ? money(s.price) : `<small>${tr('bk.req', 'On request')}</small>`}</b></div>`).join('') : `<p class="none">${tr('bk.none', 'Pick at least one service')}</p>`;
  return `<aside class="sum"><h3>${tr('bk.sum', 'Booking summary')}</h3><div class="rows">${rows}</div><div class="fr2"><svg class="ic"><use href="#i-shield"></use></svg>${tr('bk.free', 'Free vehicle inspection with every service')}</div>${where === 'home' ? `<p class="vf"><svg class="ic"><use href="#i-van"></use></svg>${tr('bk.visit', 'The visit fee is confirmed by phone')}</p>` : ''}${priced ? `<div class="tt"><span>${tr('bk.est', 'Estimate')}<small>${tr('bk.fin', 'Final price confirmed after inspection.')}</small></span><b>${tr('bk.from', 'from')} ${money(priced)}</b></div>` : ''}<button class="btn btn-brand" type="button" data-submit data-mag>${tr('bk.confirm', 'Confirm booking')}</button></aside>`;
}
function render(anim = false) {
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('bk.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('bk.crumb', 'Book a service')}</span>`;
  setTitle('Book a service — NACITA AutoCare', 'احجز خدمة — ناسيتا أوتو كير');
  const root = $('#bk')!;
  if (done) { root.innerHTML = doneHTML(); if (!reduce) { gsap.from('.chk', { scale: 0.4, opacity: 0, duration: 0.8, ease: 'back.out(1.8)' }); gsap.fromTo('.chk path', { strokeDashoffset: 40 }, { strokeDashoffset: 0, duration: 0.7, delay: 0.35 }); } return; }
  const c = mycar.get(); const br = branchName(); const ds = days();
  const cards = svcs.map((s) => `<label class="svc${sel.has(s.id) ? ' on' : ''}"><input type="checkbox" value="${s.id}"${sel.has(s.id) ? ' checked' : ''}/><span class="fi"><svg class="ic"><use href="#${s.ic}"></use></svg></span><span class="ft"><b>${tr('sv.' + s.id, s.en)}</b><small>${tr('sd.' + s.id, s.sd)}</small></span><span class="pz">${s.free ? tr('sd.free', 'Free') : s.price ? `${tr('bk.from', 'from')} ${money(s.price)}` : `<small>${tr('bk.req', 'On request')}</small>`}</span><i><svg class="ic"><use href="#i-check"></use></svg></i></label>`).join('');
  const wh = `<div class="fopts"><label class="fo${where === 'branch' ? ' on' : ''}"><input type="radio" name="where" value="branch"${where === 'branch' ? ' checked' : ''}/><span class="fi"><svg class="ic"><use href="#i-pin"></use></svg></span><span class="ft"><b>${tr('bk.branch', 'At a NACITA branch')}</b><small>${tr('bk.branchp', 'Come to any of our 16 branches')}</small><button type="button" class="pick" data-pick-branch>${br ? esc(br) + ' · ' + tr('bk.chg', 'Change') : tr('bk.pick', 'Choose branch')}</button></span><i></i></label><label class="fo${where === 'home' ? ' on' : ''}"><input type="radio" name="where" value="home"${where === 'home' ? ' checked' : ''}/><span class="fi"><svg class="ic"><use href="#i-van"></use></svg></span><span class="ft"><b>${tr('bk.home2', 'Mobile Workshop')}</b><small>${tr('bk.homep', 'We come to your home or office')}</small></span><i></i></label></div>${errs.branch ? `<em class="er">${errs.branch}</em>` : ''}${where === 'home' ? `<div class="two">${fld('area', tr('bk.area', 'Area'), 'text', '', 'address-level2')}${fld('addr', tr('bk.addr', 'Address'), 'text', tr('bk.addrp', 'Street, building, floor'), 'street-address')}</div>` : ''}`;
  const when = `<span class="lab">${tr('bk.date', 'Day')}</span><div class="dts">${ds.map((d) => { const k = d.toISOString().slice(0, 10); return `<button type="button" class="dt${f.date === k ? ' on' : ''}" data-date="${k}"><small>${fmtD(d, { weekday: 'short' })}</small><b>${fmtD(d, { day: 'numeric' })}</b></button>`; }).join('')}</div><span class="lab">${tr('bk.time', 'Time')}</span><div class="sls${errs.slot ? ' bad' : ''}">${slots.map(([a, e, r]) => `<button type="button" class="sl${f.slot === a ? ' on' : ''}" data-slot="${a}">${isAr() ? r : e}</button>`).join('')}</div>${errs.slot ? `<em class="er">${errs.slot}</em>` : ''}`;
  const you = `<div class="two">${fld('name', tr('bk.name', 'Full name'), 'text', '', 'name')}${fld('phone', tr('bk.phone', 'Mobile number'), 'tel', '01XXXXXXXXX', 'tel')}</div><div class="carrow"><svg class="ic"><use href="#i-car"></use></svg><span><small>${tr('bk.car', 'Your car')}</small><b>${c ? esc(carName(c, isAr())) : '—'}</b></span><button type="button" data-act="chcar">${c ? tr('bk.chcar', 'Change') : tr('bk.addcar', 'Add your car')}</button></div>${fld('note', tr('bk.note', 'Notes (optional)'))}`;
  const n = (i: number, t: string, b: string, bad = '') => `<section class="card sec${bad}"><h3><i>${i}</i>${t}</h3>${b}</section>`;
  root.innerHTML = `<div class="bk-h"><h1 class="h2">${tr('bk.h', 'Book a service')}</h1><p>${tr('bk.p', 'Pick the service, the place and the time. We call you the same day to confirm.')}</p></div><div class="ck-grid"><div class="main">${n(1, tr('bk.1', 'What do you need?'), `<div class="svcs">${cards}</div>${errs.svc ? `<em class="er">${errs.svc}</em>` : ''}`)}${n(2, tr('bk.2', 'Where?'), wh)}${n(3, tr('bk.3', 'When?'), when)}${n(4, tr('bk.4', 'Your details'), you)}</div>${summary()}</div>`;
  if (anim && !reduce) gsap.from('.sec', { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.07, clearProps: 'all' });
}
function doneHTML() {
  const chosen = svcs.filter((s) => sel.has(s.id)); const d = f.date ? fmtD(new Date(f.date), { weekday: 'long', day: 'numeric', month: 'long' }) : ''; const sl = slots.find((s) => s[0] === f.slot);
  return `<div class="done"><div class="chk"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 14-16"/></svg></div><h1 class="h3">${tr('bk.ok', 'Booking received')}</h1><p>${tr('bk.okp', 'We will call you to confirm the time. Your reference:')} <b class="ltr">${ref}</b></p><div class="card dl"><h3>${tr('bk.sum', 'Booking summary')}</h3>${chosen.map((s) => `<div class="kv"><span>${tr('sv.' + s.id, s.en)}</span><b>${s.free ? tr('sd.free', 'Free') : s.price ? money(s.price) : tr('bk.req', 'On request')}</b></div>`).join('')}<div class="kv"><span>${where === 'branch' ? tr('bk.branch', 'At a NACITA branch') : tr('bk.home2', 'Mobile Workshop')}</span><b>${esc(where === 'branch' ? branchName() ?? '' : `${f.area} · ${f.addr}`)}</b></div><div class="kv"><span>${tr('bk.3', 'When?')}</span><b>${d}${sl ? ' · ' + (isAr() ? sl[2] : sl[1]) : ''}</b></div></div><div class="acts"><a class="btn btn-brand" href="/shop/products/?c=tires">${tr('bk.shop', 'Shop tires')}</a><button class="btn btn-out" type="button" data-again>${tr('bk.again', 'Book another service')}</button></div></div>`;
}
function validate() {
  errs = {};
  if (!sel.size) errs.svc = tr('bk.err.svc', 'Pick a service');
  if (where === 'branch' && !branchName()) errs.branch = tr('bk.err.branch', 'Choose a branch first');
  if (where === 'home') { if (!f.area.trim()) errs.area = tr('bk.err.req', 'Required'); if (!f.addr.trim()) errs.addr = tr('bk.err.req', 'Required'); }
  if (!f.date) f.date = days()[0].toISOString().slice(0, 10);
  if (!f.slot) errs.slot = tr('bk.err.slot', 'Choose a time');
  if (!f.name.trim()) errs.name = tr('bk.err.req', 'Required');
  if (!/^(\+?20|0)?1[0125]\d{8}$/.test(f.phone.replace(/\s|-/g, ''))) errs.phone = tr('bk.err.phone', 'Enter a valid mobile number');
  return !Object.keys(errs).length;
}
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const dt = t.closest<HTMLElement>('[data-date]'); if (dt) { f.date = dt.dataset.date!; $$('.dt').forEach((x) => x.classList.toggle('on', x === dt)); return; }
  const sl = t.closest<HTMLElement>('[data-slot]'); if (sl) { f.slot = sl.dataset.slot!; delete errs.slot; $$('.sl').forEach((x) => x.classList.toggle('on', x === sl)); $('.sls')?.classList.remove('bad'); $('.er')?.remove(); return; }
  if (t.closest('[data-act=chcar]')) { openCar(); return; }
  if (t.closest('[data-again]')) { done = false; sel = new Set(); f.date = ''; f.slot = ''; render(true); scrollTo(0, 0); return; }
  if (t.closest('[data-submit]')) { if (!validate()) { render(); $('.bad, .er')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; } ref = 'BK-' + Math.floor(100000 + Math.random() * 900000); done = true; render(); scrollTo(0, 0); }
});
document.addEventListener('change', (e) => {
  const i = e.target as HTMLInputElement;
  if (i.type === 'checkbox' && i.closest('.svcs')) { i.checked ? sel.add(i.value) : sel.delete(i.value); delete errs.svc; $$('.svc').forEach((x) => x.classList.toggle('on', !!x.querySelector<HTMLInputElement>('input')!.checked)); const s = $('.sum'); if (s) s.outerHTML = summary(); $('.er')?.remove(); }
  if (i.name === 'where') { where = i.value as typeof where; render(); }
});
document.addEventListener('input', (e) => { const i = e.target as HTMLInputElement; if (i.name in f) { (f as Record<string, string>)[i.name] = i.value; if (errs[i.name]) { delete errs[i.name]; i.closest('.fd')?.classList.remove('bad'); i.closest('.fd')?.querySelector('em')?.remove(); } } });
addEventListener('carchange', () => !done && render()); addEventListener('branchchange', () => { delete errs.branch; if (!done) render(); }); onLang(() => render());
void say;
boot();
render(true);
