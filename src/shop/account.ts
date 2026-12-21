import './cart.css';
import './account.css';
import { $, boot, reg, tr, esc, onLang, setTitle, isAr, garage, orders, bookings, bookingStart, user, openAddCar, carUrl, makeName, modelName, money, lineName, lineSpec, specDir, say, MAX_CARS, cart } from './shell';
import type { Order, Booking } from './shell';
import type { Car } from './cars';
import { byId } from './catalog';
import { bookSvc } from './bookdata';
import type { Product } from './catalog';

reg({
  'sv.fitting': 'تركيب إطارات', 'sv.balancing': 'ترصيص الكفرات', 'sv.alignment': 'ضبط الزوايا', 'sv.repair': 'إصلاح الإطارات', 'sv.nitrogen': 'نفخ بالنيتروجين', 'sv.battery': 'خدمة البطاريات', 'sv.inspection': 'فحص السيارة',
  'ac.out': 'تسجيل الخروج', 'ac.outd': 'خرجت من حسابك', 'ac.bk': 'حجوزاتي', 'ac.bk.none': 'مفيش حجوزات لسه', 'ac.bk.nonep': 'احجز خدمة وهتلاقي ميعادها هنا، وتقدر تلغيه قبل ميعاده.', 'ac.bk.new': 'احجز خدمة',
  'ac.bk.up': 'جاي', 'ac.bk.past': 'خلص', 'ac.bk.can': 'اتلغى', 'ac.bk.cancel': 'إلغاء الحجز', 'ac.bk.sure': 'متأكد إنك عايز تلغي الحجز ده؟', 'ac.bk.yes': 'أيوه، ألغيه', 'ac.bk.no': 'لأ، سيبه', 'ac.bk.cd': 'اتلغى الحجز', 'ac.bk.home': 'الورشة المتنقلة', 'ac.bk.ref': 'رقم الحجز', 'ac.bk.cn': 'الإلغاء متاح لحد ميعاد الحجز.',
  'ac.home': 'الرئيسية', 'ac.crumb': 'حسابي', 'ac.h': 'حسابي', 'ac.hi': 'أهلًا', 'ac.sub': 'عربياتك وطلباتك وتذكيراتك في مكان واحد.',
  'ac.next': 'الجاي', 'ac.next.p': 'هنفكّرك بالمواعيد المهمة حسب اللي اشتريته.',
  'ac.t.tires': 'ضمان الإطارات', 'ac.t.oil': 'تغيير الزيت الجاي', 'ac.t.bat': 'فحص البطارية',
  'ac.left': 'باقي', 'ac.until': 'لحد', 'ac.ended': 'الضمان خلص', 'ac.due': 'حان وقته', 'ac.in': 'بعد', 'ac.bought': 'اشتريته',
  'ac.c.tires': 'تفاصيل الضمان', 'ac.c.oil': 'اشتري زيت', 'ac.c.bat': 'احجز فحص',
  'ac.noremind': 'بعد أول طلب هنفكّرك بضمان الإطارات وميعاد تغيير الزيت وفحص البطارية.',
  'ac.cars': 'عربياتي', 'ac.cur': 'العربية الحالية', 'ac.use': 'استخدمها', 'ac.shop': 'تسوّق لها', 'ac.rm': 'احذفها', 'ac.add': 'ضيف عربية', 'ac.addp': 'نظبطلك المنتجات على مقاس عربيتك.', 'ac.full': 'وصلت للحد الأقصى',
  'ac.orders': 'طلباتي', 'ac.order': 'طلب', 'ac.track': 'تتبّع', 'ac.items': 'منتجات', 'ac.item': 'منتج',
  'ac.m.branch': 'تركيب في الفرع', 'ac.m.home': 'الورشة المتنقلة', 'ac.m.none': 'توصيل',
  'ac.s.new': 'تم استلام الطلب', 'ac.s.done': 'تم التنفيذ',
  'ac.noord': 'مفيش طلبات لسه', 'ac.noordp': 'أول ما تطلب هتلاقي طلبك هنا ومعاه تذكيراته.', 'ac.shopnow': 'تسوّق الإطارات', 'ac.sample': 'شوف مثال بيانات',
  'ac.nocar': 'لسه مضفتش عربية', 'ac.removed': 'اتحذفت العربية',
  'ac.ok0': 'كله تمام. عندك', 'ac.ok1': 'تذكير جاي.', 'ac.okn': 'تذكيرات جاية.', 'ac.soon1': 'تذكير ميعاده خلال 30 يوم.', 'ac.soonn': 'تذكيرات ميعادها خلال 30 يوم.',
  'ac.via': 'فكّرني على', 'ac.v.wa': 'واتساب', 'ac.v.sms': 'رسالة', 'ac.v.mail': 'إيميل', 'ac.v.off': 'إيقاف', 'ac.saved': 'اتحفظ اختيارك', 'ac.offn': 'التذكيرات متوقفة. هتفضل ظاهرة هنا بس.',
  'ac.c.oil2': 'اشتري نفس الزيت تاني', 'ac.again': 'اشتري تاني', 'ac.help': 'محتاج مساعدة؟', 'ac.added': 'اتضافت للسلة', 'ac.wamsg': 'أهلًا ناسيتا، محتاج مساعدة في طلب رقم',
});

const lang = () => (isAr() ? 'ar-EG-u-nu-latn' : 'en-GB');
const fmt = (d: Date, o: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' }) => d.toLocaleDateString(lang(), o);
const addM = (d: Date, n: number) => { const x = new Date(d); x.setMonth(x.getMonth() + n); return x; };
const DAY = 86400000;
const ic = (n: string) => `<svg class="ic"><use href="#i-${n}"></use></svg>`;
/** Plain "21 months" / "12 days" with Arabic plural forms. */
function span(days: number) {
  const m = Math.round(days / 30.4);
  if (days >= 60) return isAr() ? `${m === 2 ? 'شهرين' : m <= 10 ? m + ' شهور' : m + ' شهر'}` : `${m} months`;
  const d = Math.max(days, 0);
  return isAr() ? (d === 1 ? 'يوم' : d === 2 ? 'يومين' : d <= 10 ? d + ' أيام' : d + ' يوم') : `${d} day${d === 1 ? '' : 's'}`;
}
type Rem = { kind: 'tires' | 'oil' | 'bat'; p: Product; at: Date; due: Date; pct: number; car?: Car | null };
/** Months until the next oil change or battery check-up. Demo values; NACITA sets the real interval for each product. */
const MONTHS: Record<string, number> = { oil: 6, bat: 6 };
const MONTHS_FOR: Record<string, number> = {};
const via = { get: () => { try { return localStorage.getItem('nacita-remind') ?? 'wa'; } catch { return 'wa'; } }, set: (v: string) => { try { localStorage.setItem('nacita-remind', v); } catch { /* ignore */ } } };
function reminders(): Rem[] {
  const now = Date.now(); const out: Rem[] = []; const seen = new Set<string>();
  for (const o of orders.get()) for (const l of o.lines) {
    const p = byId(l.id) as Product | undefined; if (!p) continue;
    const kind = p.cat === 'tires' ? 'tires' : p.cat === 'oil' ? 'oil' : p.cat === 'bat' ? 'bat' : null; if (!kind || seen.has(kind)) continue;
    const at = new Date(o.at); const due = kind === 'tires' ? addM(at, p.warranty) : addM(at, MONTHS_FOR[p.id] ?? MONTHS[kind]);
    if (kind === 'tires' && p.warranty <= 0) continue;
    seen.add(kind);
    const whole = due.getTime() - at.getTime(), left = due.getTime() - now;
    out.push({ kind, p, at, due, car: o.car, pct: kind === 'tires' ? Math.max(0, Math.min(1, left / whole)) : Math.max(0, Math.min(1, 1 - left / whole)) });
  }
  return out.sort((a, b) => a.due.getTime() - b.due.getTime());
}
function remHTML(r: Rem) {
  const days = Math.ceil((r.due.getTime() - Date.now()) / DAY); const t = r.kind;
  const title = tr('ac.t.' + t, { tires: 'Tire warranty', oil: 'Next oil change', bat: 'Battery check-up' }[t]);
  const ico = t === 'tires' ? 'tire' : t === 'oil' ? 'oil' : 'bat';
  let big: string, sub: string;
  if (t === 'tires') { big = days > 0 ? `${tr('ac.left', '')}${isAr() ? ' ' : ''}${span(days)}${isAr() ? '' : ' left'}`.trim() : tr('ac.ended', 'Warranty ended'); sub = `${tr('ac.until', 'Until')} ${fmt(r.due)}`; }
  else { big = fmt(r.due, { day: 'numeric', month: 'long', year: 'numeric' }); sub = days > 0 ? `${tr('ac.in', 'In')} ${span(days)}` : tr('ac.due', 'Due now'); }
  const soon = t !== 'tires' && days <= 30, cta = t === 'tires' ? ['/shop/help/#returns', tr('ac.c.tires', 'Warranty details')] : t === 'oil' ? [`/shop/product/?id=${r.p.id}`, tr('ac.c.oil2', 'Buy the same oil again')] : ['/shop/book/?s=battery', tr('ac.c.bat', 'Book a check-up')];
  return `<article class="rm${soon ? ' soon' : ''}"><div class="rm-h"><span class="rm-i">${ic(ico)}</span><b>${title}</b></div><div class="rm-v">${big}</div><p class="rm-s">${sub}</p><div class="rm-bar" aria-hidden="true"><i style="width:${Math.round(r.pct * 100)}%"></i></div><p class="rm-p">${r.car ? `<b>${esc(makeName(r.car.make))} ${esc(modelName(r.car.model))}</b><br/>` : ''}<span class="ltr">${esc(lineName(r.p))}</span> · ${tr('ac.bought', 'Bought')} ${fmt(r.at)}</p><a class="${soon ? 'btn btn-brand' : 'btn btn-out'} btn-s" href="${cta[0]}">${cta[1]}</a></article>`;
}
function carHTML(c: Car, i: number, cur: boolean) {
  return `<article class="cr${cur ? ' on' : ''}"><div class="cr-h"><span class="cr-i">${ic('car')}</span>${cur ? `<em>${tr('ac.cur', 'Current car')}</em>` : ''}</div><b>${esc(makeName(c.make))} ${esc(modelName(c.model))}</b><small class="ltr">${esc(c.year)}${c.size ? ' · ' + esc(c.size) : ''}</small><div class="cr-a"><a class="btn btn-out btn-s" href="${carUrl(c)}">${tr('ac.shop', 'Shop for this car')}</a>${cur ? '' : `<button type="button" class="lk" data-use="${i}">${tr('ac.use', 'Use this car')}</button>`}<button type="button" class="lk mute" data-rm="${i}">${tr('ac.rm', 'Remove')}</button></div></article>`;
}
function orderHTML(o: Order) {
  const ps = o.lines.map((l) => ({ p: byId(l.id) as Product, q: l.qty })).filter((x) => x.p);
  const n = ps.reduce((a, b) => a + b.q, 0), done = Date.now() - new Date(o.at).getTime() > 2 * DAY;
  return `<article class="od"><div class="od-th">${ps.slice(0, 3).map((x) => `<span><img alt="" src="${x.p.img}"/></span>`).join('')}</div><div class="od-m"><b class="ltr">${o.no}</b><small>${fmt(new Date(o.at))} · ${n} ${n === 1 ? tr('ac.item', 'item') : tr('ac.items', 'items')} · ${tr('ac.m.' + o.mode, { branch: 'Fitted at branch', home: 'Mobile Workshop', none: 'Delivery' }[o.mode])}</small><span class="od-n">${ps.map((x) => `<span class="ltr">${esc(lineName(x.p))}</span><i class="${specDir(x.p)}">${esc(lineSpec(x.p))}</i>`).join('')}</span></div><div class="od-r"><span class="od-p">${money(o.total)}</span><em class="${done ? 'ok' : ''}">${done ? tr('ac.s.done', 'Completed') : tr('ac.s.new', 'Order received')}</em><div class="od-a">${done ? `<button type="button" class="btn btn-out btn-s" data-again="${o.no}">${tr('ac.again', 'Buy again')}</button>` : `<a class="btn btn-out btn-s" href="/shop/help/#track">${tr('ac.track', 'Track')}</a>`}<a class="lk mute" href="https://wa.me/?text=${encodeURIComponent(tr('ac.wamsg', 'Hi NACITA, I need help with order') + ' ' + o.no)}" target="_blank" rel="noopener">${tr('ac.help', 'Need help?')}</a></div></div></article>`;
}
let cancelRef = '';
function bookingHTML(b: Booking) {
  const start = bookingStart(b), up = b.status === 'booked' && start.getTime() > Date.now();
  const st = b.status === 'cancelled' ? ['can', tr('ac.bk.can', 'Cancelled')] : up ? ['up', tr('ac.bk.up', 'Upcoming')] : ['past', tr('ac.bk.past', 'Done')];
  const d = start.toLocaleDateString(lang(), { weekday: 'short', day: 'numeric', month: 'short' });
  const svc = b.svc.map((id) => (() => { const x = bookSvc(id); return x ? tr('sv.' + id, x.en) : id; })()).join(isAr() ? '، ' : ', ');
  const confirm = cancelRef === b.ref ? `<div class="bk-q" role="alert"><span>${tr('ac.bk.sure', 'Cancel this booking?')}</span><button type="button" class="btn btn-out btn-s" data-cx="${b.ref}">${tr('ac.bk.yes', 'Yes, cancel it')}</button><button type="button" class="btn btn-out btn-s" data-cxno>${tr('ac.bk.no', 'Keep it')}</button></div>` : '';
  return `<article class="bkc ${st[0]}"><div class="bkc-d"><small>${start.toLocaleDateString(lang(), { month: 'short' })}</small><b>${start.getDate()}</b></div><div class="bkc-m"><b>${esc(svc)}</b><small>${d} · ${esc(b.slot.length === 4 ? b.slot : b.slot + ':00')}</small><small>${ic(b.where === 'home' ? 'van' : 'pin')}${esc(b.place)}</small><small class="ltr">${tr('ac.bk.ref', 'Booking')} ${b.ref}</small></div><div class="bkc-r"><em>${st[1]}</em><b>${money(b.total)}</b>${up && cancelRef !== b.ref ? `<button type="button" class="lk" data-cxask="${b.ref}">${tr('ac.bk.cancel', 'Cancel booking')}</button>` : ''}</div>${confirm}</article>`;
}
function name() { const u = user.get(); if (u?.name) return u.name.trim().split(/\s+/)[0]; try { return (JSON.parse(localStorage.getItem('nacita-checkout') ?? '{}').name ?? '').trim().split(/\s+/)[0] as string; } catch { return ''; } }
function statusHTML(rem: Rem[]) {
  const soon = rem.filter((r) => r.kind !== 'tires' && Math.ceil((r.due.getTime() - Date.now()) / DAY) <= 30).length, n = rem.length;
  const txt = soon ? `${soon} ${soon === 1 ? tr('ac.soon1', 'reminder is due within 30 days.') : tr('ac.soonn', 'reminders are due within 30 days.')}` : `${tr('ac.ok0', 'All good. You have')} ${n} ${n === 1 ? tr('ac.ok1', 'reminder coming up.') : tr('ac.okn', 'reminders coming up.')}`;
  return `<p class="ac-st${soon ? ' soon' : ''}">${ic(soon ? 'clock' : 'check')}<span>${txt}</span></p>${via.get() === 'off' ? `<p class="ac-off">${tr('ac.offn', 'Reminders are off. They will still show here.')}</p>` : ''}`;
}
function viaHTML() {
  const v = via.get();
  return `<div class="via" role="group" aria-label="${tr('ac.via', 'Remind me on')}"><span>${tr('ac.via', 'Remind me on')}</span>${[['wa', 'WhatsApp'], ['sms', 'SMS'], ['mail', 'Email'], ['off', 'Off']].map(([k, e]) => `<button type="button" class="${v === k ? 'on' : ''}" data-via="${k}" aria-pressed="${v === k}">${tr('ac.v.' + k, e)}</button>`).join('')}</div>`;
}
function render() {
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('ac.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('ac.crumb', 'My account')}</span>`;
  setTitle('My account — NACITA AutoCare', 'حسابي — ناسيتا أوتو كير');
  const cars = garage.list(), cur = garage.index(), ord = orders.get(), rem = reminders(), nm = name(), bks = bookings.get().sort((a, b) => +bookingStart(a) - +bookingStart(b)).sort((a, b) => (a.status === 'cancelled' ? 1 : 0) - (b.status === 'cancelled' ? 1 : 0));
  const add = cars.length >= MAX_CARS ? '' : `<button type="button" class="cr add" data-addcar>${ic('plus')}<b>${tr('ac.add', 'Add a car')}</b><small>${tr('ac.addp', 'We match products to your car’s size.')}</small></button>`;
  $('#ac')!.innerHTML = `<header class="ac-h"><h1 class="h2">${nm ? `${tr('ac.hi', 'Hi')} ${esc(nm)}` : tr('ac.h', 'My account')}</h1><p>${tr('ac.sub', 'Your cars, orders and reminders in one place.')}</p><div class="ac-who"><span class="ltr">${esc(user.get()?.email ?? '')}</span><button type="button" class="btn btn-out btn-s" data-logout>${ic('lock')}${tr('ac.out', 'Log out')}</button></div></header>
<section class="ac-s"><div class="ac-sh"><h2>${tr('ac.next', 'Coming up')}</h2>${rem.length ? viaHTML() : ''}</div>${rem.length ? statusHTML(rem) : ''}${rem.length ? `<div class="rms">${rem.map(remHTML).join('')}</div>` : `<div class="ac-e">${ic('clock')}<p>${tr('ac.noremind', 'After your first order, we will remind you about your tire warranty, oil change and battery check-up.')}</p></div>`}</section>
<section class="ac-s"><h2>${tr('ac.cars', 'My cars')}</h2><div class="crs">${cars.map((c, i) => carHTML(c, i, i === cur)).join('')}${add}</div></section>
<section class="ac-s"><h2>${tr('ac.bk', 'My bookings')}</h2>${bks.length ? `<div class="bkcs">${bks.map(bookingHTML).join('')}</div><p class="bk-cn">${tr('ac.bk.cn', 'You can cancel until the booking time.')}</p>` : `<div class="ac-e">${ic('cal')}<div><b>${tr('ac.bk.none', 'No bookings yet')}</b><p>${tr('ac.bk.nonep', 'Book a service and it shows up here. You can cancel before it starts.')}</p><div class="ac-ea"><a class="btn btn-brand btn-s" href="/shop/book/">${tr('ac.bk.new', 'Book a service')}</a></div></div></div>`}</section>
<section class="ac-s"><h2>${tr('ac.orders', 'My orders')}</h2>${ord.length ? `<div class="ods">${ord.map(orderHTML).join('')}</div>` : `<div class="ac-e">${ic('bag')}<div><b>${tr('ac.noord', 'No orders yet')}</b><p>${tr('ac.noordp', 'Your orders will show up here, with reminders for what you bought.')}</p><div class="ac-ea"><a class="btn btn-brand" href="/shop/products/?c=tires">${tr('ac.shopnow', 'Shop tires')}</a><a class="lk" href="/shop/account/?demo=1">${tr('ac.sample', 'See with sample data')}</a></div></div></div>`}</section>`;
}
/** Demo only: ?demo=1 fills the page so the reminders can be reviewed. */
function seed() {
  if (new URLSearchParams(location.search).get('demo') !== '1') return;
  const ago = (days: number) => new Date(Date.now() - days * DAY).toISOString();
  orders.set(([
    { no: 'NA-482913', at: ago(60), mode: 'home', total: 2890, car: { make: 'Toyota', model: 'Corolla', year: '2020' }, lines: [{ id: 'bat-durana-plus', qty: 1 }] },
    { no: 'NA-377405', at: ago(170), mode: 'branch', total: 1430, car: { make: 'Toyota', model: 'Corolla', year: '2020' }, lines: [{ id: 'oil-magnatec', qty: 1 }] },
    { no: 'NA-205581', at: ago(120), mode: 'branch', total: 13040, car: { make: 'Toyota', model: 'Corolla', year: '2020' }, lines: [{ id: 'michelin-pr4', qty: 4 }] },
  ] as Order[]).sort((a, b) => +new Date(b.at) - +new Date(a.at)));
  if (!garage.list().length) garage.add({ make: 'Toyota', model: 'Corolla', year: '2020', size: '205/55 R16' });
  try { const s = JSON.parse(localStorage.getItem('nacita-checkout') ?? '{}'); if (!s.name) localStorage.setItem('nacita-checkout', JSON.stringify({ ...s, name: 'Ahmed' })); } catch { /* ignore */ }
  if (!bookings.get().length) { const dd = (n: number) => { const d = new Date(Date.now() + n * DAY); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
    bookings.set([{ ref: 'BK-482113', at: new Date().toISOString(), svc: ['balancing'], where: 'branch', place: 'Smart Village', day: dd(3), slot: '11', total: 250, car: 'Toyota Corolla 2020', status: 'booked' }, { ref: 'BK-390772', at: new Date().toISOString(), svc: ['battery'], where: 'home', place: 'Maadi', day: dd(-9), slot: '13', total: 400, status: 'booked' }]); }
  history.replaceState(null, '', '/shop/account/');
}
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (t.closest('[data-logout]')) { user.out(); try { localStorage.setItem('nacita-flash', 'out'); } catch { /* ignore */ } location.href = '/shop/'; return; }
  const ca = t.closest<HTMLElement>('[data-cxask]'); if (ca) { cancelRef = ca.dataset.cxask!; render(); return; }
  if (t.closest('[data-cxno]')) { cancelRef = ''; render(); return; }
  const cx = t.closest<HTMLElement>('[data-cx]'); if (cx) { bookings.cancel(cx.dataset.cx!); cancelRef = ''; render(); say(tr('ac.bk.cd', 'Booking cancelled')); return; }
  if (t.closest('[data-addcar]')) { openAddCar(); return; }
  const vi = t.closest<HTMLElement>('[data-via]'); if (vi) { via.set(vi.dataset.via!); render(); say(tr('ac.saved', 'Saved')); return; }
  const ag = t.closest<HTMLElement>('[data-again]'); if (ag) { const o = orders.get().find((x) => x.no === ag.dataset.again); if (o) { o.lines.forEach((l) => cart.add(l.id, l.qty)); location.href = '/shop/cart/'; } return; }
  const u = t.closest<HTMLElement>('[data-use]'); if (u) { garage.activate(+u.dataset.use!); render(); return; }
  const r = t.closest<HTMLElement>('[data-rm]'); if (r) { garage.remove(+r.dataset.rm!); render(); say(tr('ac.removed', 'Car removed')); }
});
addEventListener('carchange', render);
onLang(render);
if (new URLSearchParams(location.search).get('demo') === '1' && !user.in()) user.set({ email: 'ahmed@example.com', name: 'Ahmed', phone: '01012345678' });
if (!user.in()) location.replace('/shop/signin/?next=' + encodeURIComponent('/shop/account/'));
seed();
boot();
render();
