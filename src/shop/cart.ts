import './cart.css';
import { whenFields, isoDay, $, $$, boot, reg, tr, isAr, esc, reveal, gsap, mycar, orders, user, onLang, setTitle, money, cart, fitting, branchName, openBranch, openCar, say, countTo, lineName, lineSpec, specDir, priceOrFree, areaOf, areaSelect, cardHTML, fits } from './shell';
import { products, tradeOff, type Product } from './catalog';
import { carName } from './cars';
import { days, timesOf, slotFree, dayFullOf, type Where } from './bookdata';
import { reduce } from './motion';

reg({
  'ck.you': 'بياناتك', 'ck.youp': 'عشان نأكدلك الموعد ونبعتلك تفاصيل الطلب.', 'ck.n': 'الاسم بالكامل', 'ck.ph': 'رقم الموبايل', 'ck.em': 'الإيميل', 'ck.emp': 'هنبعتلك عليه تأكيد الطلب، وبيه بتفتح حسابك.',
  'ck.err.n': 'اكتب اسمك', 'ck.err.ph': 'اكتب رقم موبايل مصري صحيح، زي 01012345678', 'ck.err.em': 'اكتب إيميل صحيح', 'ck.youedit': 'تعديل', 'ck.youas': 'الطلب باسم', 'ck.acc.who': 'هنعمل الحساب بالبيانات اللي كتبتها:', 'ck.acc.cons': 'بالضغط على «ابعتلي الكود» إنت موافق إننا نعمل لك حساب بالبيانات دي ونبعتلك تأكيدات الطلبات والمواعيد.', 'ck.acc.in': 'طلبك اتحفظ في حسابك', 'ck.acc.inp': 'هتلاقيه في «حسابي» مع باقي طلباتك وحجوزاتك.', 'ck.acc.view': 'افتح حسابي',
  'ck.home': 'الرئيسية', 'ck.cart': 'السلة',
  'ck.empty': 'سلتك فاضية لسه', 'ck.emptyp': 'اختار إطارات أو بطارية، وهنركّبها لك في الفرع أو في بيتك.', 'ck.shop': 'تسوّق الإطارات', 'ck.bat': 'شوف البطاريات',
  'ck.title': 'سلتك', 'ck.items': 'منتجات', 'ck.item1': 'منتج', 'ck.rm': 'إزالة', 'ck.each': 'للقطعة', 'ck.free': 'إطار مجانًا', 'ck.nudge': 'ضيف إطار كمان والرابع مجانًا',
  'ck.fitq': 'فين هتركّب؟', 'ck.fitp': 'اختار مكان التركيب وميعادك هنا، وبعدها كمّل للدفع.', 'ck.f.branch': 'في أحد فروعنا', 'ck.f.branchp': 'فحص مجاني مع التركيب', 'ck.f.home': 'في بيتك', 'ck.f.homep': 'الورشة المتنقلة بتوصلك', 'ck.f.none': 'توصيل بس', 'ck.f.nonep': 'من غير تركيب', 'ck.pick': 'اختر الفرع',
  'ck.cont': 'كمّل تسوّق',
  'ck.sum': 'ملخص الطلب', 'ck.worth': 'قيمة المنتجات', 'ck.save': 'وفّرت', 'ck.ship': 'التوصيل والتركيب', 'ck.shipco': 'بيتحسب في صفحة الدفع', 'ck.incl': 'شامل الضريبة', 'ck.total': 'الإجمالي',
  'ck.car': 'سيارتك', 'ck.addcar': 'أضف سيارتك', 'ck.chcar': 'غيّر', 'ck.carp': 'عشان نتأكد إن المنتج يركب عليها',
  'ck.when': 'الموعد', 'ck.where.b': 'الفرع', 'ck.addr': 'العنوان', 'ck.addrnote': 'عنوانك بالتفصيل هتكتبه في صفحة الدفع.', 'ck.delnote': 'عنوان التوصيل هتكتبه في صفحة الدفع، ورسوم الشحن بتظهر هناك قبل ما تدفع.',
  'ck.err.branch': 'اختر الفرع الأول', 'ck.err.slot': 'اختر الوقت', 'ck.err.area': 'اختار منطقتك',
  'ck.co': 'إتمام الشراء', 'ck.conote': 'العنوان والدفع في الخطوة الجاية: بطاقة أو تقسيط بنكي أو تطبيقات التقسيط.', 'ck.demo': 'نسخة تجريبية: في المتجر الحقيقي الزرار ده بيفتح صفحة الدفع على Shopify.',
  'ck.rec': 'ممكن يعجبك كمان', 'ck.recall': 'تسوّق الكل',
  'ck.ok': 'تم استلام طلبك', 'ck.okp': 'الميعاد اتأكد وبعتنالك التفاصيل برسالة وعلى واتساب. رقم طلبك:', 'ck.okp2': 'هنبعتلك رسالة لما طلبك يخرج. رقم طلبك:', 'ck.track': 'تتبّع الطلب', 'ck.sumry': 'تفاصيل الطلب', 'ck.when2': 'الموعد', 'ck.area': 'المنطقة',
  'ck.old': 'سلّم بطاريتك القديمة', 'ck.oldeach': 'للبطارية', 'ck.trade': 'تسليم البطارية القديمة', 'ck.oldtag': 'مع تسليم القديمة',
  'ck.oldnone': 'تسليم البطارية القديمة بيتم وقت التركيب. اختار التركيب في الفرع أو في البيت، أو اقفل «سلّم بطاريتك القديمة».', 'ck.oldhand': 'جهّز بطاريتك القديمة، هنستلمها وقت تركيب الجديدة.',
  'ck.visit': 'رسوم الزيارة', 'ck.areap': 'اختار منطقتك وهتظهر رسوم الزيارة',
  'ck.acc.h': 'احفظ عربيتك وبياناتك للمرة الجاية', 'ck.acc.p': 'من غير باسورد. هنبعتلك كود على إيميلك تأكد بيه، وبنفس الطريقة هتدخل كل مرة.',
  'ck.acc.em': 'الإيميل', 'ck.acc.send': 'ابعتلي الكود', 'ck.acc.emerr': 'اكتب إيميل صحيح',
  'ck.acc.ch': 'اكتب الكود اللي وصلك', 'ck.acc.cp': 'بعتنا كود من 6 أرقام على', 'ck.acc.code': 'الكود', 'ck.acc.conf': 'أكّد وافتح حسابي',
  'ck.acc.cerr': 'الكود 6 أرقام', 'ck.acc.chg': 'غيّر الإيميل', 'ck.acc.rs': 'ابعت الكود تاني', 'ck.acc.rsin': 'تقدر تطلب كود تاني بعد', 'ck.acc.sec': 'ثانية',
  'ck.acc.sent': 'بعتنالك كود جديد', 'ck.acc.spam': 'مش لاقيه؟ بص في الرسايل المزعجة (Spam).', 'ck.acc.demo': 'نسخة تجريبية: أي 6 أرقام هتشتغل.',
  'ck.acc.b1': 'عربيتك محفوظة، فتشوف على طول إيه اللي يركب عليها', 'ck.acc.b2': 'عروض على قد عربيتك واحتياجاتها', 'ck.acc.b3': 'طلباتك ومواعيدك في مكان واحد',
  'ck.acc.go': 'اعمل حسابي', 'ck.acc.no': 'مش دلوقتي', 'ck.acc.ok': 'حسابك جاهز', 'ck.acc.okp': 'طلبك وعربيتك محفوظين في حسابك.', 'ck.acc.okp2': 'طلبك محفوظ في حسابك. ضيف عربيتك في أي وقت عشان تشوف اللي يركب عليها.', 'ck.acc.soon': 'تقدر تعمل حسابك بعدين من صفحة طلبك.',
});


/** One cart page: items, fitting and appointment, then Checkout (Shopify checkout in the live store). */
let done = false, acc: 'ask' | 'code' | 'ok' | 'no' | 'in' = 'ask', accEmail = '', accErr = '', accWait = 0, accTimer = 0;
let orderNo = '';
type Det = { name: string; phone: string; email: string };
const det: Det = { name: '', phone: '', email: '' };
let detEdit = false;
try { const c = JSON.parse(localStorage.getItem('nacita-checkout') ?? '{}'); det.name = c.name ?? ''; det.phone = c.phone ?? ''; det.email = c.email ?? ''; } catch { /* ignore */ }
{ const u = user.get(); if (u) { det.name = u.name || det.name; det.phone = u.phone || det.phone; det.email = u.email; } }
const phoneOk = (v: string) => /^(\+?20|0)?1[0125]\d{8}$/.test(v.replace(/\s|-/g, ''));
const detOk = () => !!det.name.trim() && phoneOk(det.phone) && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(det.email.trim());
function youCard() {
  const u = user.in(), collapsed = u && detOk() && !detEdit;
  const fl = (k: keyof Det, label: string, type: string, ac: string, ph = '', hint = '') => `<label class="fd${errs[k] ? ' bad' : ''}"><span>${label}</span><input${k !== 'name' ? ' class="ltr"' : ''} name="det-${k}" type="${type}" autocomplete="${ac}" value="${esc(det[k])}"${ph ? ` placeholder="${ph}"` : ''}${type === 'tel' ? ' inputmode="tel"' : type === 'email' ? ' inputmode="email"' : ''}/>${hint && !errs[k] ? `<small class="hint">${hint}</small>` : ''}${errs[k] ? `<em>${errs[k]}</em>` : ''}</label>`;
  return `<div class="card youc"><div class="fh"><h3>${tr('ck.you', 'Your details')}</h3>${collapsed ? '' : `<p>${tr('ck.youp', 'So we can confirm your appointment and send the order details.')}</p>`}</div>${collapsed
    ? `<div class="you-s"><span class="ai"><svg class="ic"><use href="#i-user"></use></svg></span><span><small>${tr('ck.youas', 'Ordering as')}</small><b>${esc(det.name)}</b><small class="ltr">${esc(det.phone)} · ${esc(det.email)}</small></span><button type="button" data-youedit>${tr('ck.youedit', 'Edit')}</button></div>`
    : `<div class="two">${fl('name', tr('ck.n', 'Full name'), 'text', 'name')}${fl('phone', tr('ck.ph', 'Mobile number'), 'tel', 'tel', '01XXXXXXXXX')}</div>${fl('email', tr('ck.em', 'Email'), 'email', 'email', 'name@email.com', u ? '' : tr('ck.emp', 'We email your order confirmation here, and it opens your account.'))}`}</div>`;
}
type Form = { date: string; slot: string };
const f: Form = { date: '', slot: '' };
{ const q = new URLSearchParams(location.search), d = q.get('d'), tt = q.get('t'); if (d && /^\d{4}-\d{2}-\d{2}$/.test(d)) { f.date = d; if (tt && /^\d{2,4}$/.test(tt)) f.slot = tt; } }
const firstDay = () => { const w = whereOf(); return isoDay(days().find((d) => !dayFullOf(w, isoDay(d))) ?? days()[0]); };
let errs: Record<string, string> = {};
const fit = () => fitting.get().mode;
/** Mobile Workshop visit fee for the picked area (demo fees until NACITA sends the real ones). */
const visitFee = () => (fit() === 'home' ? areaOf()?.fee ?? 0 : 0);
const aName = () => { const a = areaOf(); return a ? (isAr() ? a.ar : a.en) : ''; };
const fmtD = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(isAr() ? 'ar-EG-u-nu-latn' : 'en-GB', o);
const slotsOf = (): [string, number, string, string][] => timesOf(fit() === 'home' ? 'home' : 'branch');
const whereOf = (): Where => (fit() === 'home' ? 'home' : 'branch');
const thumb = (l: ReturnType<typeof cart.totals>['lines'][number]) => `<span class="th"><span class="tb"><img alt="" src="${l.p.img}"/></span><u>${l.qty}</u></span>`;

type TLine = ReturnType<typeof cart.totals>['lines'][number];
/** Client comment 13: a battery line notes the old battery trade-in. */
const oldTag = (l: TLine) => (l.old ? `<small class="ot"><svg class="ic"><use href="#i-swap"></use></svg>${tr('ck.oldtag', 'With your old battery')}</small>` : '');
const oldTick = (l: TLine) => (tradeOff(l.p) ? `<label class="oldb"><input type="checkbox" data-old${l.old ? ' checked' : ''}/><i></i><span>${tr('ck.old', 'Hand in your old battery')} <b>− ${money(tradeOff(l.p))}</b>${l.qty > 1 ? ` <small>${tr('ck.oldeach', 'each')}</small>` : ''}</span></label>` : '');
const tradeRow = (t: ReturnType<typeof cart.totals>) => (t.trade > 0 ? `<div class="sv"><dt>${tr('ck.trade', 'Old battery trade-in')}</dt><dd>− ${money(t.trade)}</dd></div>` : '');
function summary(t = cart.totals()) {
  const m = fit(), a = areaOf();
  const ship = m === 'branch' ? tr('ck.f.branchp', 'Free inspection with fitting') : m === 'home' ? (a ? money(a.fee) : tr('ck.areap', 'Pick your area to see the visit fee')) : tr('ck.shipco', 'Calculated at checkout');
  const shipL = m === 'home' && a ? `${tr('ck.visit', 'Visit fee')} · ${esc(aName())}` : tr('ck.ship', 'Delivery & fitting');
  return `<aside class="sum"><h3>${tr('ck.sum', 'Order summary')}</h3><div class="sli">${t.lines.map((l) => `<div class="sr">${thumb(l)}<span class="nm"><b class="ltr">${esc(lineName(l.p))}</b><small class="${specDir(l.p)}">${esc(lineSpec(l.p))}</small>${oldTag(l)}</span><span class="pz">${money(l.line)}</span></div>`).join('')}</div>
<dl><div><dt>${tr('ck.worth', 'Items')}</dt><dd>${money(t.was)}</dd></div>${t.saved > 0 ? `<div class="sv"><dt>${tr('ck.save', 'You save')}</dt><dd>− ${money(t.saved)}</dd></div>` : ''}${tradeRow(t)}<div><dt>${shipL}</dt><dd class="${m === 'home' && a ? '' : 'sm'}">${ship}</dd></div></dl>
<div class="tt"><span>${tr('ck.total', 'Total')}<small>${tr('ck.incl', 'inc. VAT')}</small></span><b id="sumT">${money(t.total + visitFee())}</b></div>
<button class="btn btn-brand co" type="button" data-checkout data-mag><svg class="ic"><use href="#i-lock"></use></svg>${tr('ck.co', 'Checkout')}</button>
<p class="conote">${tr('ck.conote', 'Next: your address and payment. Card, bank installments or installment apps.')}</p>
<p class="demo"><svg class="ic"><use href="#i-info"></use></svg>${tr('ck.demo', 'Prototype: in the live store this button opens the Shopify checkout.')}</p></aside>`;
}
function fitCard() {
  if (!f.date) f.date = firstDay();
  const m = fit(); const c = mycar.get(); const ds = days(); const hasOld = cart.totals().trade > 0;
  const o = (k: string, ic: string, t: string, s: string) => `<label class="fo${m === k ? ' on' : ''}"><input type="radio" name="fit" value="${k}"${m === k ? ' checked' : ''}/><span class="fi"><svg class="ic"><use href="#${ic}"></use></svg></span><span class="ft"><b>${t}</b><small>${s}</small></span><i></i></label>`;
  if (f.slot && !slotsOf().some((x) => x[0] === f.slot)) f.slot = '';
  const when = whenFields(f.date, f.slot, errs.slot, ds, slotsOf(), ddOpen, calM, (d, k, h) => slotFree(whereOf(), d, k, h), (d) => dayFullOf(whereOf(), d));
  const det = m === 'branch'
    ? `<div class="bsel${errs.branch ? ' bad' : ''}"><span class="fl">${tr('ck.where.b', 'Branch')}</span><button type="button" data-pick-branch><svg class="ic"><use href="#i-pin"></use></svg>${branchName() ? esc(branchName()!) : tr('ck.pick', 'Choose branch')}<svg class="ic"><use href="#i-chev"></use></svg></button>${errs.branch ? `<em>${errs.branch}</em>` : ''}</div>${when}`
    : m === 'home'
      ? `${areaSelect(errs.harea)}${when}<p class="cknote"><svg class="ic"><use href="#i-info"></use></svg>${tr('ck.addrnote', 'You will add your full address at checkout.')}</p>`
      : `<p class="cknote"><svg class="ic"><use href="#i-truck"></use></svg>${tr('ck.delnote', 'You will add the delivery address at checkout, where the shipping fee is shown before you pay.')}</p>${hasOld ? `<p class="cknote warn"><svg class="ic"><use href="#i-info"></use></svg>${tr('ck.oldnone', 'Your old battery is handed in when we fit the new one. Choose fitting at a branch or at home, or switch off "Hand in your old battery".')}</p>` : ''}`;
  const car = `<div class="carrow"><svg class="ic"><use href="#i-car"></use></svg><span><small>${tr('ck.car', 'Your car')}</small><b>${c ? esc(carName(c, isAr())) : tr('ck.carp', 'So we can check it fits')}</b></span><button type="button" data-act="chcar">${c ? tr('ck.chcar', 'Change') : tr('ck.addcar', 'Add your car')}</button></div>`;
  return `<div class="card fitc"><div class="fh"><h3>${tr('ck.fitq', 'Where do you want it fitted?')}</h3><p>${tr('ck.fitp', 'Pick where and when here, then go to checkout.')}</p></div><div class="fopts">${o('branch', 'i-pin', tr('ck.f.branch', 'At a NACITA branch'), tr('ck.f.branchp', 'Free inspection with fitting'))}${o('home', 'i-van', tr('ck.f.home', 'At home'), tr('ck.f.homep', 'The Mobile Workshop comes to you'))}${o('none', 'i-truck', tr('ck.f.none', 'Delivery only'), tr('ck.f.nonep', 'No fitting'))}</div>
<div class="fdet">${det}</div>${car}</div>`;
}
/** "You may also like": items not in the cart, other categories first so they add to the order. */
function recs() {
  const inCart = new Set(cart.get().map((i) => i.id));
  const cats = new Set(cart.totals().lines.map((l) => l.p.cat));
  const pool = products.filter((p) => !inCart.has(p.id) && p.img);
  const score = (p: Product) => (cats.has(p.cat) ? 0 : 5) + (fits(p) === true ? 3 : 0) + (p.deal ? 1 : 0) + (p.tag === 'best' ? 1 : 0) - (p.img.endsWith('.svg') ? 6 : 0);
  const out: Product[] = []; const used = new Set<string>();
  for (const p of [...pool].sort((a, b) => score(b) - score(a))) { if (out.length >= 4) break; if (used.has(p.cat) && out.length < 3) continue; out.push(p); used.add(p.cat); }
  for (const p of pool) { if (out.length >= 4) break; if (!out.includes(p)) out.push(p); }
  if (!out.length) return '';
  return `<section class="crec" aria-labelledby="crecH"><div class="crec-h"><h2 class="h3" id="crecH">${tr('ck.rec', 'You may also like')}</h2><a class="tlink" href="/shop/products/"><span>${tr('ck.recall', 'Shop all')}</span><svg class="ic flip"><use href="#i-arr"></use></svg></a></div><div class="crec-g">${out.map((p) => cardHTML(p)).join('')}</div></section>`;
}
function cartView() {
  const t = cart.totals();
  if (!t.lines.length) return `<div class="empty"><svg class="ic"><use href="#i-cart"></use></svg><h1>${tr('ck.empty', 'Your cart is empty')}</h1><p>${tr('ck.emptyp', 'Pick tires or a battery and we will fit them for you.')}</p><div><a class="btn btn-brand" href="/shop/products/?c=tires">${tr('ck.shop', 'Shop tires')}</a><a class="btn btn-out" href="/shop/products/?c=bat">${tr('ck.bat', 'See batteries')}</a></div></div>${recs()}`;
  const nudge = t.lines.find((l) => l.p.cat === 'tires' && l.qty % 4 === 3);
  return `<div class="ck-grid"><div class="main"><div class="hd2"><h1 class="h3">${tr('ck.title', 'Your cart')}</h1><span>${cart.count()} ${cart.count() === 1 ? tr('ck.item1', 'item') : tr('ck.items', 'items')}</span></div>${nudge ? `<span class="nudge"><svg class="ic"><use href="#i-tag"></use></svg>${tr('ck.nudge', 'Add one more tire and the 4th is free')}</span>` : ''}
<div class="lines">${t.lines.map((l) => `<div class="ln2" data-id="${l.p.id}"><a class="im" href="/shop/product/?id=${l.p.id}"><img alt="" src="${l.p.img}"/></a><div class="in"><span class="lab">${esc(l.p.brand.toUpperCase())}</span><a class="nm ltr" href="/shop/product/?id=${l.p.id}">${esc(lineName(l.p))}</a><span class="sp ${specDir(l.p)}">${esc(lineSpec(l.p))}</span>${oldTick(l)}<div class="q"><button type="button" data-q="-1" aria-label="−"><svg class="ic"><use href="#i-minus"></use></svg></button><b>${l.qty}</b><button type="button" data-q="1" aria-label="+"><svg class="ic"><use href="#i-plus"></use></svg></button><button class="rm" type="button" data-rm>${tr('ck.rm', 'Remove')}</button></div></div><div class="pz"><b>${priceOrFree(l.line)}</b>${l.freeUnits ? `<span class="fr">${l.freeUnits} × ${tr('ck.free', 'free tire')}</span>` : `<small>${l.unit === 0 ? '' : money(l.unit) + ' ' + tr('ck.each', 'each')}</small>`}</div></div>`).join('')}</div>
${fitCard()}${youCard()}<div class="nav2"><a class="tlink" href="/shop/products/?c=tires"><svg class="ic"><use href="#i-chevl"></use></svg><span>${tr('ck.cont', 'Continue shopping')}</span></a></div></div>${summary(t)}</div>${recs()}`;
}
let snap: ReturnType<typeof cart.totals> | null = null, snapFee = 0, snapMode: 'branch' | 'home' | 'none' = 'branch';
function accBlock() {
  const c = mycar.get();
  if (acc === 'in') return `<div class="card accb ok"><span class="ai"><svg class="ic"><use href="#i-check"></use></svg></span><div><h3>${tr('ck.acc.in', 'Your order is saved in your account')}</h3><p>${tr('ck.acc.inp', 'Find it in My account with your other orders and bookings.')}</p></div><a class="btn btn-out btn-s" href="/shop/account/">${tr('ck.acc.view', 'Open my account')}</a></div>`;
  if (acc === 'ok') return `<div class="card accb ok"><span class="ai"><svg class="ic"><use href="#i-check"></use></svg></span><div><h3>${tr('ck.acc.ok', 'Your account is ready')}</h3><p>${c ? tr('ck.acc.okp', 'Your order and car are saved in your account.') : tr('ck.acc.okp2', 'Your order is saved in your account. Add your car anytime to see what fits.')}</p></div></div>`;
  if (acc === 'no') return `<p class="accno">${tr('ck.acc.soon', 'You can create your account later from your order page.')}</p>`;
  if (acc === 'code') return `<div class="card accb"><div class="ah"><span class="ai"><svg class="ic"><use href="#i-user"></use></svg></span><div><h3>${tr('ck.acc.ch', 'Enter the code we sent you')}</h3><p>${tr('ck.acc.cp', 'We sent a 6-digit code to')} <b class="ltr">${esc(accEmail)}</b></p></div></div>
<form class="accf" data-accform="code" novalidate><label class="fd${accErr ? ' bad' : ''}"><span>${tr('ck.acc.code', 'Code')}</span><input class="otp ltr" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" aria-describedby="accdemo"/>${accErr ? `<em>${accErr}</em>` : ''}</label><button class="btn btn-brand" type="submit">${tr('ck.acc.conf', 'Confirm and open my account')}</button></form>
<p class="accmeta">${accWait > 0 ? `<span>${tr('ck.acc.rsin', 'You can ask for a new code in')} <b data-accwait>${accWait}</b> ${tr('ck.acc.sec', 'seconds')}</span>` : `<button class="tlink" type="button" data-accdo="resend">${tr('ck.acc.rs', 'Send the code again')}</button>`}<button class="tlink" type="button" data-accdo="change">${tr('ck.acc.chg', 'Change email')}</button></p>
<p class="cknote" id="accdemo">${tr('ck.acc.spam', "Can't find it? Check your spam folder.")} ${tr('ck.acc.demo', 'Prototype: any 6 digits work.')}</p></div>`;
  return `<div class="card accb"><div class="ah"><span class="ai"><svg class="ic"><use href="#i-user"></use></svg></span><div><h3>${tr('ck.acc.h', 'Save your car and details for next time')}</h3><p>${tr('ck.acc.p', "No password. We email you a code to confirm it's you, and you sign in the same way every time.")}</p></div></div>
<ul>${c ? `<li><svg class="ic"><use href="#i-car"></use></svg><span>${tr('ck.acc.b1', 'Your car is saved, so you see what fits right away')}<b class="ltr">${esc(carName(c, isAr()))}</b></span></li>` : `<li><svg class="ic"><use href="#i-car"></use></svg><span>${tr('ck.acc.b1', 'Your car is saved, so you see what fits right away')}</span></li>`}<li><svg class="ic"><use href="#i-tag"></use></svg><span>${tr('ck.acc.b2', 'Offers picked for your car')}</span></li><li><svg class="ic"><use href="#i-cal"></use></svg><span>${tr('ck.acc.b3', 'Your orders and bookings in one place')}</span></li></ul>
<p class="accwho">${tr('ck.acc.who', 'We create your account with these details:')} <b>${esc(det.name)}</b> · <b class="ltr">${esc(det.phone)}</b></p><form class="accf" data-accform="email" novalidate><label class="fd${accErr ? ' bad' : ''}"><span>${tr('ck.acc.em', 'Email')}</span><input class="ltr" name="email" type="email" inputmode="email" autocomplete="email" placeholder="name@email.com" value="${esc(accEmail)}"/>${accErr ? `<em>${accErr}</em>` : ''}</label><p class="sg-consent">${tr('ck.acc.cons', 'By tapping "Send me the code" you agree that we create an account with these details and send you order and booking confirmations.')}</p><button class="btn btn-brand" type="submit">${tr('ck.acc.send', 'Send me the code')}</button></form>
<div class="aa"><button class="tlink btnl" type="button" data-acc="no">${tr('ck.acc.no', 'Not now')}</button></div></div>`;
}
function accTick() {
  clearInterval(accTimer); accWait = 30;
  accTimer = window.setInterval(() => { accWait--; const w = $('[data-accwait]'); if (accWait <= 0) { clearInterval(accTimer); if (acc === 'code') { const v = $<HTMLInputElement>('.otp')?.value ?? ''; render(); const o = $<HTMLInputElement>('.otp'); if (o) o.value = v; } } else if (w) w.textContent = String(accWait); }, 1000);
}
document.addEventListener('submit', (e) => {
  const fm = (e.target as Element).closest<HTMLFormElement>('[data-accform]'); if (!fm) return; e.preventDefault();
  if (fm.dataset.accform === 'email') {
    const v = (fm.elements.namedItem('email') as HTMLInputElement).value.trim(); accEmail = v;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { accErr = tr('ck.acc.emerr', 'Enter a valid email'); render(); $<HTMLInputElement>('[data-accform] input')?.focus(); return; }
    accErr = ''; acc = 'code'; accTick(); render(); $<HTMLInputElement>('.otp')?.focus();
  } else {
    const v = (fm.elements.namedItem('code') as HTMLInputElement).value.replace(/\D/g, '');
    if (v.length !== 6) { accErr = tr('ck.acc.cerr', 'The code is 6 digits'); render(); const o = $<HTMLInputElement>('.otp'); if (o) { o.value = v; o.focus(); } return; }
    accErr = ''; clearInterval(accTimer); acc = 'ok'; user.set({ email: accEmail, name: det.name.trim(), phone: det.phone.trim() }); render(); say(tr('ck.acc.ok', 'Your account is ready'));
  }
});
document.addEventListener('input', (e) => {
  const o = e.target as HTMLInputElement; if (o.matches?.('.otp')) o.value = o.value.replace(/\D/g, '').slice(0, 6);
  if (o.name?.startsWith('det-')) { const k = o.name.slice(4) as keyof Det; det[k] = o.value; if (errs[k]) { delete errs[k]; o.closest('.fd')?.classList.remove('bad'); o.closest('.fd')?.querySelector('em')?.remove(); } }
});
function doneView() {
  const t = snap!; const m = snapMode; const d = f.date ? fmtD(new Date(f.date), { weekday: 'long', day: 'numeric', month: 'long' }) : '';
  const sl = timesOf(m === 'home' ? 'home' : 'branch').find((s) => s[0] === f.slot); const sltxt = sl ? (isAr() ? sl[3] : sl[2]) : '';
  const where = m === 'branch' ? branchName() ?? '' : m === 'home' ? aName() : '';
  return `<div class="done"><div class="chk"><svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l8 8 14-16"/></svg></div><h1 class="h3">${tr('ck.ok', 'Order received')}</h1><p>${m === 'none' ? tr('ck.okp2', 'We will text you when your order ships. Your order number:') : tr('ck.okp', 'Your time is confirmed and we sent the details by SMS and WhatsApp. Your order number:')} <b class="ltr">${orderNo}</b></p>
${accBlock()}
<div class="card dl"><h3>${tr('ck.sumry', 'Order details')}</h3>${t.lines.map((l) => `<div class="sr">${thumb(l)}<span class="nm"><b class="ltr">${esc(lineName(l.p))}</b><small class="${specDir(l.p)}">${esc(lineSpec(l.p))}</small>${oldTag(l)}</span><span class="pz">${money(l.line)}</span></div>`).join('')}${t.trade > 0 ? `<div class="kv"><span>${tr('ck.trade', 'Old battery trade-in')}</span><b>− ${money(t.trade)}</b></div>${m !== 'none' ? `<p class="cknote"><svg class="ic"><use href="#i-swap"></use></svg>${tr('ck.oldhand', 'Have your old battery ready, we take it when we fit the new one.')}</p>` : ''}` : ''}${m !== 'none' && d ? `<div class="kv"><span>${tr('ck.when2', 'Appointment')}</span><b>${d}${sltxt ? ' · ' + sltxt : ''}</b></div>` : ''}${where ? `<div class="kv"><span>${m === 'branch' ? tr('ck.where.b', 'Branch') : tr('ck.area', 'Area')}</span><b>${esc(where)}</b></div>` : ''}${snapFee ? `<div class="kv"><span>${tr('ck.visit', 'Visit fee')}</span><b>${money(snapFee)}</b></div>` : ''}<div class="tt"><span>${tr('ck.total', 'Total')}</span><b>${money(t.total + snapFee)}</b></div></div>
<div class="acts"><a class="btn btn-brand" href="/shop/help/#track">${tr('ck.track', 'Track order')}</a><a class="btn btn-out" href="/shop/">${tr('ck.cont', 'Continue shopping')}</a></div></div>`;
}
function render(anim = false) {
  const root = $('#ck')!;
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('ck.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('ck.cart', 'Cart')}</span>`;
  root.innerHTML = `<div class="stage">${done ? doneView() : cartView()}</div>`;
  $$('.crec .rv').forEach((e) => e.classList.add('in'));
  setTitle(`${tr('ck.cart', 'Cart')} — NACITA AutoCare`, `السلة — ناسيتا أوتو كير`);
  if (anim && !reduce) gsap.from('.stage > *', { y: 24, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: 0.06, clearProps: 'all' });
  if (done && anim && !reduce) { gsap.from('.chk', { scale: 0.4, opacity: 0, duration: 0.8, ease: 'back.out(1.8)' }); gsap.fromTo('.chk path', { strokeDashoffset: 40 }, { strokeDashoffset: 0, duration: 0.7, delay: 0.35, ease: 'power2.out' }); }
}
let ddOpen = '', calM = '';
function repaintWhen() {
  const w = $('.when2'); if (!w) return;
  const ds = days(); w.outerHTML = whenFields(f.date, f.slot, errs.slot, ds, slotsOf(), ddOpen, calM, (d, k, h) => slotFree(whereOf(), d, k, h), (d) => dayFullOf(whereOf(), d));
}
function validate() {
  errs = {}; const m = fit();
  if (m === 'branch' && !branchName()) errs.branch = tr('ck.err.branch', 'Choose a branch first');
  if (m === 'home' && !areaOf()) errs.harea = tr('ck.err.area', 'Choose your area');
  if (m !== 'none' && !f.date) f.date = firstDay();
  if (!det.name.trim()) errs.name = tr('ck.err.n', 'Enter your name');
  if (!phoneOk(det.phone)) errs.phone = tr('ck.err.ph', 'Enter a valid mobile number');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(det.email.trim())) errs.email = tr('ck.err.em', 'Enter a valid email');
  if (m !== 'none' && !f.slot) errs.slot = tr('ck.err.slot', 'Choose a time');
  return !Object.keys(errs).length;
}
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const wd = t.closest<HTMLElement>('[data-wday]'), ws = t.closest<HTMLElement>('[data-wslot]'), dd = t.closest<HTMLElement>('[data-wdd]'), wc = t.closest<HTMLElement>('[data-wcal]');
  if (wc) { if (wc.dataset.wcal) { const [y, m] = (calM || f.date.slice(0, 7)).split('-').map(Number); const d = new Date(y, m - 1 + (wc.dataset.wcal === 'next' ? 1 : -1), 1); calM = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; repaintWhen(); } return; }
  if (dd) { ddOpen = ddOpen === dd.dataset.wdd ? '' : dd.dataset.wdd!; calM = ''; repaintWhen(); return; }
  if (wd && !(wd as HTMLButtonElement).disabled) { f.date = wd.dataset.wday!; { const sl = slotsOf().find((x) => x[0] === f.slot); if (sl && !slotFree(whereOf(), f.date, sl[0], sl[1])) f.slot = ''; } ddOpen = ''; repaintWhen(); return; }
  if (ws && !(ws as HTMLButtonElement).disabled) { f.slot = ws.dataset.wslot!; delete errs.slot; ddOpen = ''; repaintWhen(); return; }
  if (ddOpen && !t.closest('.dd')) { ddOpen = ''; repaintWhen(); }
  const q = t.closest<HTMLElement>('.ln2 [data-q]'); if (q) { const id = q.closest<HTMLElement>('.ln2')!.dataset.id!; const cur = cart.get().find((i) => i.id === id)!; cart.setQty(id, cur.qty + +q.dataset.q!); return; }
  if (t.closest('.ln2 [data-rm]')) { cart.remove(t.closest<HTMLElement>('.ln2')!.dataset.id!); return; }
  if (t.closest('[data-act=chcar]')) { openCar(); return; }
  if (t.closest('[data-youedit]')) { detEdit = true; render(); return; }
  const a = t.closest<HTMLElement>('[data-acc]'); if (a) { acc = 'no'; accErr = ''; clearInterval(accTimer); render(); return; }
  const ad = t.closest<HTMLElement>('[data-accdo]'); if (ad) { accErr = ''; if (ad.dataset.accdo === 'change') { acc = 'ask'; clearInterval(accTimer); render(); $<HTMLInputElement>('[data-accform] input')?.focus(); } else { accTick(); render(); say(tr('ck.acc.sent', 'We sent you a new code')); $<HTMLInputElement>('.otp')?.focus(); } return; }
  if (t.closest('[data-checkout]')) {
    if (!validate()) { render(); $('.fitc .bad')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    snap = cart.totals(); snapFee = visitFee(); snapMode = fit(); orderNo = 'NA-' + Math.floor(100000 + Math.random() * 900000); orders.add({ no: orderNo, at: new Date().toISOString(), mode: snapMode, total: snap.total + snapFee, car: mycar.get(), lines: snap.lines.map((l) => ({ id: l.p.id, qty: l.qty })) }); try { const c = JSON.parse(localStorage.getItem('nacita-checkout') ?? '{}'); localStorage.setItem('nacita-checkout', JSON.stringify({ ...c, name: det.name.trim(), phone: det.phone.trim(), email: det.email.trim() })); } catch { /* ignore */ } accEmail = det.email.trim(); done = true; acc = user.in() ? 'in' : 'ask'; accErr = ''; clearInterval(accTimer); cart.clear(); render(true); scrollTo({ top: 0 });
  }
});
document.addEventListener('change', (e) => {
  const r = e.target as HTMLInputElement;
  if (r.matches('.ln2 [data-old]')) { cart.setOld(r.closest<HTMLElement>('.ln2')!.dataset.id!, r.checked); return; }
  if (r.name === 'fit') { fitting.set({ mode: r.value as 'branch' | 'home' | 'none' }); errs = {}; render(); }
});
addEventListener('cartchange', () => { if (done) return; const prev = $('#sumT'); render(); const n = $('#sumT'); if (n && prev) countTo(n, cart.totals().total + visitFee(), (v) => money(v), 0); });
addEventListener('carchange', () => render()); addEventListener('branchchange', () => { delete errs.branch; if (!done) render(); }); addEventListener('areachange', () => { delete errs.harea; if (!done) render(); }); onLang(() => render());
void reveal; void openBranch;
boot();
render();
