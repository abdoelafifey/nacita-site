import './cart.css';
import { whenFields, isoDay, $, $$, boot, reg, tr, isAr, esc, reveal, gsap, mycar, onLang, setTitle, money, cart, fitting, branchName, openBranch, openCar, say, countTo, lineName, lineSpec, priceOrFree, areaOf, areaSelect } from './shell';
import { carName } from './cars';
import { reduce } from './motion';

reg({
  'ck.home': 'الرئيسية', 'ck.cart': 'السلة', 'ck.s1': 'السلة', 'ck.s2': 'البيانات والموعد', 'ck.s3': 'الدفع', 'ck.done': 'تم',
  'ck.empty': 'سلتك فاضية لسه', 'ck.emptyp': 'اختار إطارات أو بطارية، وهنركّبها لك في الفرع أو في بيتك.', 'ck.shop': 'تسوّق الإطارات', 'ck.bat': 'شوف البطاريات',
  'ck.title': 'سلتك', 'ck.items': 'منتج', 'ck.rm': 'إزالة', 'ck.each': 'للقطعة', 'ck.free': 'إطار مجانًا', 'ck.nudge': 'ضيف إطار كمان والرابع مجانًا',
  'ck.fitq': 'فين هتركّب؟', 'ck.f.branch': 'في أحد فروعنا', 'ck.f.branchp': 'فحص مجاني مع التركيب', 'ck.f.home': 'في بيتك', 'ck.f.homep': 'الورشة المتنقلة بتوصلك', 'ck.f.none': 'توصيل بس', 'ck.f.nonep': 'من غير تركيب', 'ck.pick': 'اختر الفرع', 'ck.chg': 'غيّر الفرع',
  'ck.next': 'كمّل', 'ck.back': 'رجوع', 'ck.cont': 'كمّل تسوّق',
  'ck.sum': 'ملخص الطلب', 'ck.worth': 'قيمة المنتجات', 'ck.save': 'وفّرت', 'ck.subt': 'الإجمالي الفرعي', 'ck.ship': 'التوصيل والتركيب', 'ck.tbc': 'بيتأكد في الخطوة الجاية', 'ck.incl': 'شامل الضريبة', 'ck.total': 'الإجمالي', 'ck.youSave': 'وفّرت',
  'ck.det': 'بياناتك', 'ck.name': 'الاسم بالكامل', 'ck.phone': 'رقم الموبايل', 'ck.email': 'الإيميل (اختياري)', 'ck.car': 'سيارتك', 'ck.addcar': 'أضف سيارتك', 'ck.chcar': 'غيّر',
  'ck.when': 'الموعد', 'ck.where.b': 'الفرع', 'ck.date': 'اليوم', 'ck.time': 'الوقت', 'ck.addr': 'العنوان', 'ck.area': 'المنطقة', 'ck.addrp': 'الشارع ورقم العمارة والدور', 'ck.deliv': 'عنوان التوصيل',
  'ck.err.req': 'الحقل ده مطلوب', 'ck.err.phone': 'اكتب رقم موبايل مصري صحيح، زي 01012345678', 'ck.err.branch': 'اختر الفرع الأول', 'ck.err.slot': 'اختر الوقت',
  'ck.pay': 'طريقة الدفع', 'ck.p.card': 'بطاقة', 'ck.p.cardp': 'فيزا أو ماستركارد', 'ck.p.inst': 'تقسيط', 'ck.p.instp': 'قسّط مع شركات التقسيط', 'ck.p.cash': 'الدفع عند الاستلام', 'ck.p.cashp': 'نقدًا في الفرع أو عند التوصيل',
  'ck.cn': 'رقم البطاقة', 'ck.ce': 'تاريخ الانتهاء', 'ck.cc': 'الرمز', 'ck.demo': 'ده نموذج تجريبي. مفيش أي مبلغ بيتسحب.', 'ck.prov': 'شركة التقسيط', 'ck.months': 'المدة', 'ck.mo': 'شهر', 'ck.per': '/ الشهر', 'ck.place': 'أكّد الطلب',
  'ck.ok': 'تم استلام طلبك', 'ck.okp': 'هنتصل بك لتأكيد الموعد. رقم طلبك:', 'ck.track': 'تتبّع الطلب', 'ck.sumry': 'تفاصيل الطلب', 'ck.when2': 'الموعد', 'ck.fitat': 'مكان التركيب',
  'ck.lock': 'بياناتك محمية', 'ck.visit': 'رسوم الزيارة', 'ck.areap': 'اختار منطقتك وهتظهر رسوم الزيارة', 'ck.apick': 'اختار منطقتك', 'ck.achg': 'غيّر', 'ck.err.area': 'اختار منطقتك',
});

type Step = 1 | 2 | 3 | 4;
let step: Step = 1;
let pay: 'card' | 'inst' | 'cash' = 'card', prov = 'valU', months = 12;
let orderNo = '';
type Form = { name: string; phone: string; email: string; area: string; addr: string; date: string; slot: string };
let f: Form = { name: '', phone: '', email: '', area: '', addr: '', date: '', slot: '' };
try { Object.assign(f, JSON.parse(localStorage.getItem('nacita-checkout') ?? '{}')); } catch { /* ignore */ }
let errs: Record<string, string> = {};
const fit = () => fitting.get().mode;
/** Mobile Workshop visit fee for the picked area (demo fees until NACITA sends the real ones). */
const visitFee = () => (fit() === 'home' ? areaOf()?.fee ?? 0 : 0);
const aName = () => { const a = areaOf(); return a ? (isAr() ? a.ar : a.en) : ''; };
const save = () => { try { localStorage.setItem('nacita-checkout', JSON.stringify({ ...f, date: '', slot: '' })); } catch { /* ignore */ } };
const fmtD = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(isAr() ? 'ar-EG-u-nu-latn' : 'en-GB', o);
const days = () => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + (new Date().getHours() >= 15 ? 1 : 0)); return d; });
const slots: [string, string, string, string][] = [['09', '11', '9–11 AM', '9–11 ص'], ['11', '13', '11 AM–1 PM', '11 ص–1 م'], ['13', '15', '1–3 PM', '1–3 م'], ['15', '17', '3–5 PM', '3–5 م'], ['17', '19', '5–7 PM', '5–7 م']];
const catEn = 'Tires';

function stepper() {
  const labels = [tr('ck.s1', 'Cart'), tr('ck.s2', 'Details & fitting'), tr('ck.s3', 'Payment')];
  return `<ol class="stp" aria-label="Progress">${labels.map((l, i) => `<li class="${step === i + 1 ? 'on' : step > i + 1 ? 'dn' : ''}"><i>${step > i + 1 ? '<svg class="ic"><use href="#i-check"></use></svg>' : i + 1}</i><span>${l}</span></li>`).join('<li class="ln" aria-hidden="true"></li>')}</ol>`;
}
function summary(t = cart.totals()) {
  const m = fit(), a = areaOf();
  const ship = m === 'branch' ? tr('ck.f.branchp', 'Free inspection with fitting') : m === 'home' ? (a ? money(a.fee) : tr('ck.areap', 'Pick your area to see the visit fee')) : tr('ck.tbc', 'Confirmed on the next step');
  const shipL = m === 'home' && a ? `${tr('ck.visit', 'Visit fee')} · ${esc(aName())}` : tr('ck.ship', 'Delivery & fitting');
  return `<aside class="sum"><h3>${tr('ck.sum', 'Order summary')}</h3><div class="sli">${t.lines.map((l) => `<div class="sr"><span class="th"><img alt="" src="${l.p.img}"/><u>${l.qty}</u></span><span class="nm"><b class="ltr">${esc(lineName(l.p))}</b><small class="ltr">${esc(l.p.spec)}</small></span><span class="pz">${money(l.line)}</span></div>`).join('')}</div>
<dl><div><dt>${tr('ck.worth', 'Items')}</dt><dd>${money(t.was).replace(/<[^>]+>/g, (m) => m)}</dd></div>${t.saved > 0 ? `<div class="sv"><dt>${tr('ck.save', 'You save')}</dt><dd>− ${money(t.saved)}</dd></div>` : ''}<div><dt>${shipL}</dt><dd class="${m === 'home' && a ? '' : 'sm'}">${ship}</dd></div></dl>
<div class="tt"><span>${tr('ck.total', 'Total')}<small>${tr('ck.incl', 'inc. VAT')}</small></span><b id="sumT">${money(t.total + visitFee())}</b></div><p class="lk"><svg class="ic"><use href="#i-lock"></use></svg>${tr('ck.lock', 'Your details are protected')}</p></aside>`;
}
function fitCards() {
  const br = branchName(); const m = fit();
  const o = (k: string, ic: string, t: string, s: string, x = '') => `<label class="fo${m === k ? ' on' : ''}"><input type="radio" name="fit" value="${k}"${m === k ? ' checked' : ''}/><span class="fi"><svg class="ic"><use href="#${ic}"></use></svg></span><span class="ft"><b>${t}</b><small>${s}</small>${x}</span><i></i></label>`;
  return `<div class="card"><h3>${tr('ck.fitq', 'Where do you want it fitted?')}</h3><div class="fopts">${o('branch', 'i-pin', tr('ck.f.branch', 'At a NACITA branch'), tr('ck.f.branchp', 'Free inspection with fitting'), `<button type="button" class="pick" data-pick-branch>${br ? esc(br) + ' · ' + tr('ck.chg', 'Change') : tr('ck.pick', 'Choose branch')}</button>`)}${o('home', 'i-van', tr('ck.f.home', 'At home'), tr('ck.f.homep', 'The Mobile Workshop comes to you'), `<button type="button" class="pick" data-pick-area>${areaOf() ? esc(aName()) + ' · ' + tr('ck.achg', 'Change') : tr('ck.apick', 'Choose your area')}</button>`)}${o('none', 'i-truck', tr('ck.f.none', 'Delivery only'), tr('ck.f.nonep', 'No fitting'))}</div></div>`;
}
function s1() {
  const t = cart.totals();
  if (!t.lines.length) return `<div class="empty"><svg class="ic"><use href="#i-cart"></use></svg><h1>${tr('ck.empty', 'Your cart is empty')}</h1><p>${tr('ck.emptyp', 'Pick tires or a battery and we will fit them for you.')}</p><div><a class="btn btn-brand" href="/shop/products/?c=tires">${tr('ck.shop', 'Shop tires')}</a><a class="btn btn-out" href="/shop/products/?c=bat">${tr('ck.bat', 'See batteries')}</a></div></div>`;
  const nudge = t.lines.find((l) => l.p.cat === 'tires' && l.qty % 4 === 3);
  return `<div class="ck-grid"><div class="main"><div class="hd2"><h1 class="h3">${tr('ck.title', 'Your cart')}</h1><span>${cart.count()} ${tr('ck.items', 'items')}</span></div>${nudge ? `<span class="nudge"><svg class="ic"><use href="#i-tag"></use></svg>${tr('ck.nudge', 'Add one more tire and the 4th is free')}</span>` : ''}
<div class="lines">${t.lines.map((l) => `<div class="ln2" data-id="${l.p.id}"><a class="im" href="/shop/product/?id=${l.p.id}"><img alt="" src="${l.p.img}"/></a><div class="in"><span class="lab">${esc(l.p.brand.toUpperCase())}</span><a class="nm ltr" href="/shop/product/?id=${l.p.id}">${esc(lineName(l.p))}</a><span class="sp ltr">${esc(lineSpec(l.p))}</span><div class="q"><button type="button" data-q="-1" aria-label="−"><svg class="ic"><use href="#i-minus"></use></svg></button><b>${l.qty}</b><button type="button" data-q="1" aria-label="+"><svg class="ic"><use href="#i-plus"></use></svg></button><button class="rm" type="button" data-rm>${tr('ck.rm', 'Remove')}</button></div></div><div class="pz"><b>${priceOrFree(l.line)}</b>${l.freeUnits ? `<span class="fr">${l.freeUnits} × ${tr('ck.free', 'free tire')}</span>` : `<small>${l.unit === 0 ? '' : money(l.unit) + ' ' + tr('ck.each', 'each')}</small>`}</div></div>`).join('')}</div>
${fitCards()}<div class="nav2"><a class="tlink" href="/shop/products/?c=tires"><svg class="ic"><use href="#i-chevl"></use></svg><span>${tr('ck.cont', 'Continue shopping')}</span></a><button class="btn btn-brand" type="button" data-go="2" data-mag>${tr('ck.next', 'Continue')}<svg class="ic flip"><use href="#i-arr"></use></svg></button></div></div>${summary(t)}</div>`;
}
const fld = (k: keyof Form, label: string, type = 'text', ph = '', ac = '') => `<label class="fd${errs[k] ? ' bad' : ''}"><span>${label}</span><input name="${k}" type="${type}" value="${esc(f[k])}" placeholder="${ph}" autocomplete="${ac}" ${type === 'tel' ? 'inputmode="tel" dir="ltr"' : ''}/>${errs[k] ? `<em>${errs[k]}</em>` : ''}</label>`;
function s2() {
  const t = cart.totals(); const c = mycar.get(); const m = fit(); const ds = days();
  const when = m === 'none' ? '' : `<div class="card"><h3>${tr('ck.when', 'Appointment')}</h3>${m === 'branch' ? `<div class="bsel${errs.branch ? ' bad' : ''}"><span class="lab">${tr('ck.where.b', 'Branch')}</span><button type="button" data-pick-branch><svg class="ic"><use href="#i-pin"></use></svg>${branchName() ? esc(branchName()!) : tr('ck.pick', 'Choose branch')}<svg class="ic"><use href="#i-chev"></use></svg></button>${errs.branch ? `<em>${errs.branch}</em>` : ''}</div>` : `<div class="two">${areaSelect(errs.harea)}${fld('addr', tr('ck.addr', 'Address'), 'text', tr('ck.addrp', 'Street, building, floor'), 'street-address')}</div>`}
${whenFields(f.date, f.slot, errs.slot, ds, slots.map(([a, , e, r]) => [a, +a, e, r] as [string, number, string, string]))}</div>`;
  const deliv = m === 'none' ? `<div class="card"><h3>${tr('ck.deliv', 'Delivery address')}</h3><div class="two">${fld('area', tr('ck.area', 'Area'), 'text', '', 'address-level2')}${fld('addr', tr('ck.addr', 'Address'), 'text', tr('ck.addrp', 'Street, building, floor'), 'street-address')}</div></div>` : '';
  return `<div class="ck-grid"><div class="main"><div class="card"><h3>${tr('ck.det', 'Your details')}</h3><div class="two">${fld('name', tr('ck.name', 'Full name'), 'text', '', 'name')}${fld('phone', tr('ck.phone', 'Mobile number'), 'tel', '01XXXXXXXXX', 'tel')}</div>${fld('email', tr('ck.email', 'Email (optional)'), 'email', '', 'email')}
<div class="carrow"><svg class="ic"><use href="#i-car"></use></svg><span><small>${tr('ck.car', 'Your car')}</small><b>${c ? esc(carName(c, isAr())) : '—'}</b></span><button type="button" data-act="chcar">${c ? tr('ck.chcar', 'Change') : tr('ck.addcar', 'Add your car')}</button></div></div>${when}${deliv}
<div class="nav2"><button class="tlink btnl" type="button" data-go="1"><svg class="ic"><use href="#i-chevl"></use></svg><span>${tr('ck.back', 'Back')}</span></button><button class="btn btn-brand" type="button" data-go="3" data-mag>${tr('ck.next', 'Continue')}<svg class="ic flip"><use href="#i-arr"></use></svg></button></div></div>${summary(t)}</div>`;
}
function s3() {
  const t = cart.totals();
  const po = (k: string, ic: string, ti: string, s: string) => `<label class="fo${pay === k ? ' on' : ''}"><input type="radio" name="pay" value="${k}"${pay === k ? ' checked' : ''}/><span class="fi"><svg class="ic"><use href="#${ic}"></use></svg></span><span class="ft"><b>${ti}</b><small>${s}</small></span><i></i></label>`;
  const cardF = `<div class="cardf"><label class="fd"><span>${tr('ck.cn', 'Card number')}</span><input inputmode="numeric" dir="ltr" placeholder="0000 0000 0000 0000" autocomplete="cc-number"/></label><div class="two"><label class="fd"><span>${tr('ck.ce', 'Expiry')}</span><input dir="ltr" placeholder="MM / YY" autocomplete="cc-exp"/></label><label class="fd"><span>${tr('ck.cc', 'CVV')}</span><input dir="ltr" placeholder="•••" autocomplete="cc-csc"/></label></div></div>`;
  const per = Math.ceil(t.total / months / 10) * 10;
  const instF = `<div class="instf"><span class="lab">${tr('ck.prov', 'Provider')}</span><div class="provs">${['valU', 'Forsa', 'Contact', 'Souhoola'].map((n) => `<button type="button" class="pv${prov === n ? ' on' : ''}" data-prov="${n}"><img alt="${n}" src="/logos/pay-${n.toLowerCase()}.png"/></button>`).join('')}</div><span class="lab">${tr('ck.months', 'Duration')}</span><div class="mos">${[6, 12, 24].map((m) => `<button type="button" class="mo${months === m ? ' on' : ''}" data-mo="${m}"><b>${m}</b><small>${tr('ck.mo', 'months')}</small></button>`).join('')}</div><p class="per"><b>${money(per)}</b> ${tr('ck.per', '/ month')}</p></div>`;
  return `<div class="ck-grid"><div class="main"><div class="card"><h3>${tr('ck.pay', 'Payment method')}</h3><div class="fopts">${po('card', 'i-card', tr('ck.p.card', 'Card'), tr('ck.p.cardp', 'Visa or Mastercard'))}${pay === 'card' ? cardF : ''}${po('inst', 'i-tag', tr('ck.p.inst', 'Installments'), tr('ck.p.instp', 'Pay over time with our partners'))}${pay === 'inst' ? instF : ''}${po('cash', 'i-truck', tr('ck.p.cash', 'Pay on delivery'), tr('ck.p.cashp', 'Cash at the branch or on delivery'))}</div><p class="demo"><svg class="ic"><use href="#i-info"></use></svg>${tr('ck.demo', 'This is a demo. Nothing is charged.')}</p></div>
<div class="nav2"><button class="tlink btnl" type="button" data-go="2"><svg class="ic"><use href="#i-chevl"></use></svg><span>${tr('ck.back', 'Back')}</span></button><button class="btn btn-brand" type="button" data-place data-mag><svg class="ic"><use href="#i-lock"></use></svg>${tr('ck.place', 'Place order')} · ${money(t.total + visitFee()).replace(/<[^>]+>/g, '')}</button></div></div>${summary(t)}</div>`;
}
let snap: ReturnType<typeof cart.totals> | null = null, snapFee = 0;
function s4() {
  const t = snap!; const m = fit(); const d = f.date ? fmtD(new Date(f.date), { weekday: 'long', day: 'numeric', month: 'long' }) : '';
  const sl = slots.find((s) => s[0] === f.slot); const sltxt = sl ? (isAr() ? sl[3] : sl[2]) : '';
  const where = m === 'branch' ? branchName() ?? '' : m === 'home' ? `${aName()} · ${f.addr}` : f.addr ? `${f.area} · ${f.addr}` : '';
  return `<div class="done"><div class="chk"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 14-16"/></svg></div><h1 class="h3">${tr('ck.ok', 'Order received')}</h1><p>${tr('ck.okp', 'We will call you to confirm the time. Your order number:')} <b class="ltr">${orderNo}</b></p>
<div class="card dl"><h3>${tr('ck.sumry', 'Order details')}</h3>${t.lines.map((l) => `<div class="sr"><span class="th"><img alt="" src="${l.p.img}"/><u>${l.qty}</u></span><span class="nm"><b class="ltr">${esc(lineName(l.p))}</b><small class="ltr">${esc(l.p.spec)}</small></span><span class="pz">${money(l.line)}</span></div>`).join('')}${m !== 'none' && d ? `<div class="kv"><span>${tr('ck.when2', 'Appointment')}</span><b>${d}${sltxt ? ' · ' + sltxt : ''}</b></div>` : ''}${where ? `<div class="kv"><span>${m === 'branch' ? tr('ck.where.b', 'Branch') : tr('ck.addr', 'Address')}</span><b>${esc(where)}</b></div>` : ''}${snapFee ? `<div class="kv"><span>${tr('ck.visit', 'Visit fee')}</span><b>${money(snapFee)}</b></div>` : ''}<div class="tt"><span>${tr('ck.total', 'Total')}</span><b>${money(t.total + snapFee)}</b></div></div>
<div class="acts"><a class="btn btn-brand" href="/shop/help/#track">${tr('ck.track', 'Track order')}</a><a class="btn btn-out" href="/shop/">${tr('ck.cont', 'Continue shopping')}</a></div></div>`;
}
function render(anim = false) {
  const root = $('#ck')!;
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('ck.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('ck.cart', 'Cart')}</span>`;
  const empty = !cart.get().length && step < 4;
  const body = step === 4 ? s4() : empty ? s1() : step === 1 ? s1() : step === 2 ? s2() : s3();
  root.innerHTML = (empty || step === 4 ? '' : stepper()) + `<div class="stage">${body}</div>`;
  setTitle(`${tr('ck.cart', 'Cart')} — NACITA AutoCare`, `السلة — ناسيتا أوتو كير`);
  if (anim && !reduce) gsap.from('.stage > *', { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06, clearProps: 'all' });
  if (step === 4 && !reduce) { gsap.from('.chk', { scale: 0.4, opacity: 0, duration: 0.8, ease: 'back.out(1.8)' }); gsap.fromTo('.chk path', { strokeDashoffset: 40 }, { strokeDashoffset: 0, duration: 0.7, delay: 0.35, ease: 'power2.out' }); }
}
function go(n: Step) { step = n; render(true); scrollTo({ top: 0, behavior: 'auto' }); }
function validate2() {
  errs = {}; const m = fit();
  if (!f.name.trim()) errs.name = tr('ck.err.req', 'Required');
  if (!/^(\+?20|0)?1[0125]\d{8}$/.test(f.phone.replace(/\s|-/g, ''))) errs.phone = tr('ck.err.phone', 'Enter a valid Egyptian mobile number, like 01012345678');
  if (m === 'branch' && !branchName()) errs.branch = tr('ck.err.branch', 'Choose a branch first');
  if ((m === 'home' || m === 'none') && !f.addr.trim()) errs.addr = tr('ck.err.req', 'Required');
  if (m === 'none' && !f.area.trim()) errs.area = tr('ck.err.req', 'Required');
  if (m === 'home' && !areaOf()) errs.harea = tr('ck.err.area', 'Choose your area');
  if (m !== 'none' && !f.date) f.date = isoDay(days()[0]);
  if (m !== 'none' && !f.slot) errs.slot = tr('ck.err.slot', 'Choose a time');
  return !Object.keys(errs).length;
}
document.addEventListener('change', (e) => {
  const el = e.target as HTMLSelectElement;
  if (el.matches('[data-datesel]')) { f.date = el.value; const sl = $<HTMLSelectElement>('[data-slotsel]'); if (sl && sl.selectedOptions[0]?.disabled) { f.slot = ''; sl.value = ''; } }
  else if (el.matches('[data-slotsel]')) { f.slot = el.value; if (el.value) { delete errs.slot; el.closest('.fd')?.classList.remove('bad'); el.closest('.fd')?.querySelector('em')?.remove(); } }
});
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const g = t.closest<HTMLElement>('[data-go]'); if (g) { const n = +g.dataset.go! as Step; if (n === 3 && step === 2) { if (!validate2()) { render(); $('.bad')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; } save(); } go(n); return; }
  const q = t.closest<HTMLElement>('[data-q]'); if (q) { const id = q.closest<HTMLElement>('.ln2')!.dataset.id!; const cur = cart.get().find((i) => i.id === id)!; cart.setQty(id, cur.qty + +q.dataset.q!); return; }
  if (t.closest('[data-rm]')) { cart.remove(t.closest<HTMLElement>('.ln2')!.dataset.id!); return; }
  const pv = t.closest<HTMLElement>('[data-prov]'); if (pv) { prov = pv.dataset.prov!; $$('.pv').forEach((x) => x.classList.toggle('on', x === pv)); return; }
  const mo = t.closest<HTMLElement>('[data-mo]'); if (mo) { months = +mo.dataset.mo!; render(); return; }
  if (t.closest('[data-act=chcar]')) { openCar(); return; }
  if (t.closest('[data-pick-area]') && fit() !== 'home') { fitting.set({ mode: 'home' }); render(); return; }
  if (t.closest('[data-place]')) {
    snap = cart.totals(); snapFee = visitFee(); orderNo = 'NA-' + Math.floor(100000 + Math.random() * 900000); cart.clear(); step = 4; render(true); scrollTo({ top: 0 });
  }
});
document.addEventListener('input', (e) => { const i = e.target as HTMLInputElement; if (i.name in f) { (f as Record<string, string>)[i.name] = i.value; if (errs[i.name]) { delete errs[i.name]; i.closest('.fd')?.classList.remove('bad'); i.closest('.fd')?.querySelector('em')?.remove(); } } });
document.addEventListener('change', (e) => {
  const r = e.target as HTMLInputElement;
  if (r.name === 'fit') { fitting.set({ mode: r.value as 'branch' | 'home' | 'none' }); render(); }
  if (r.name === 'pay') { pay = r.value as typeof pay; render(); }
});
addEventListener('cartchange', () => { if (step < 4) { const prev = $('#sumT'); render(); const n = $('#sumT'); if (n && prev) countTo(n, cart.totals().total + visitFee(), (v) => money(v), 0); } });
addEventListener('carchange', () => step === 2 && render()); addEventListener('branchchange', () => { delete errs.branch; if (step < 4) render(); }); addEventListener('areachange', () => { delete errs.harea; if (step < 4) render(); }); onLang(() => render());
void say; void reveal; void catEn;
boot();
render();
