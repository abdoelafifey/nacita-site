import './pdp.css';
import { wish, lineName, $, $$, boot, reg, tr, isAr, esc, cardHTML, reveal, gsap, mycar, onLang, setTitle, money, openCar, addToCart, cart, compare, say, branchIdx, branchLabel, pickBranch, stockAt, otherBranches, earliest, fits, countTo, lockScroll, prodTxt, lineSpec, specDir, oldBat } from './shell';
import { byId, products, sale, tradeOff, withOld, SPEED_KMH as SPEED, LOAD_KG as LOAD, type Product } from './catalog';
import { carName } from './cars';
import { openSos } from './sos';
import { reduce, scrollToEl } from './motion';

reg({
  'pd.home': 'الرئيسية', 'pd.tires': 'الإطارات', 'pd.bat': 'البطاريات', 'pd.oil': 'الزيوت والسوائل', 'pd.care': 'العناية بالعربية', 'pd.acc': 'الإكسسوارات',
  'pd.save': 'وفّر', 'pd.inc': 'شامل الضريبة', 'pd.pertire': 'للإطار الواحد',
  'pd.fit.yes': 'مناسب لـ', 'pd.fit.no': 'المقاس ده مش مناسب لـ', 'pd.fit.seeok': 'شوف المناسب', 'pd.fit.add': 'تأكد إنه يناسب عربيتك', 'pd.fit.addp': 'أضف سيارتك ونتأكد لك في ثانية.', 'pd.fit.btn': 'أضف سيارتي', 'pd.fit.okp': 'المقاس مطابق لعربيتك ومش محتاج مقاس تاني.',
  'pd.qty': 'الكمية', 'pd.total': 'الإجمالي', 'pd.add': 'أضف للسلة', 'pd.buy': 'اشترِ الآن', 'pd.free3': 'ضيف إطار كمان والرابع مجانًا', 'pd.free4': 'الإطار الرابع مجانًا', 'pd.stock.low': 'كمية محدودة', 'pd.stock.in': 'متاح',
  'pd.origin': 'بلد الصنع', 'pd.warr': 'الضمان', 'pd.prod': 'تاريخ الإنتاج', 'pd.pack': 'العبوة', 'pd.grade': 'اللزوجة', 'pd.brand': 'الماركة', 'pd.yr': 'سنة', 'pd.yrs': 'سنتين', 'pd.yrs3': '3 سنين', 'pd.none': 'من غير ضمان',
  'of.t': 'اشترِ 3 والرابع علينا', 'of.p': 'ادفع ثمن 3 وخد 4. هتوفّر', 'of.all': 'لكل 4 إطارات · شامل الضريبة', 'of.btn': 'أضف 4 إطارات',
  'in.t': 'قسّط', 'in.from': 'قسّط من', 'in.mo': '/ الشهر', 'in.prov': 'اختار شركة التقسيط', 'in.months': 'المدة مع', 'in.est': 'تقدير قبل الرسوم', 'in.more': 'خيارات أكتر', 'in.mon': 'شهر', 'in.calc': 'حاسبة التقسيط', 'in.total': 'الإجمالي', 'in.permo': 'القسط الشهري', 'in.dur': 'المدة', 'in.note': 'ده تقدير قبل الرسوم. الخطة النهائية بتتحدد من شركة التقسيط.', 'in.use': 'خلّصت', 'in.m': 'شهور',
  'ft.t.tires': 'تركيب مجاني في أي فرع من فروع ناسيتا', 'ft.p.tires': 'الترصيص والبلف والنيتروجين مشمولين. بتختار التركيب في الفرع أو في البيت أو توصيل بس من السلة.',
  'ft.t.bat': 'فحص وتركيب مجاني في أي فرع', 'ft.p.bat': 'بنفحص البطارية ونركّبها في الفرع. بتختار التركيب في الفرع أو في البيت أو توصيل بس من السلة.',
  'br.need': 'اختار فرعك عشان تشوف التوفر', 'br.pick': 'اختر الفرع', 'br.your': 'فرعك', 'br.chg': 'غيّر', 'br.earl': 'أقرب موعد', 'br.today': 'اليوم', 'br.tom': 'بكرة',
  'br.out': 'خلص من فرعك', 'pd.rel': 'ممكن يعجبك كمان', 'pd.relall': 'تسوّق الكل', 'br.outp': 'المنتج متاح في الفروع دي. اختار فرع تاني بدل ما تمشي.', 'br.use': 'اختار الفرع ده',
  'cmpb.add': 'قارن', 'cmpb.in': 'في المقارنة', 'wish': 'أضف للمفضلة', 'wish.on': 'اتضاف للمفضلة', 'wish.off': 'اتشال من المفضلة', 'wa.tire': 'اسأل عن الإطار ده على واتساب', 'wa.prod': 'اسأل عن المنتج ده على واتساب',
  'sn.ov': 'نظرة عامة', 'sn.sp': 'المواصفات', 'sn.ao': 'الإضافات', 'sn.faq': 'أسئلة شائعة',
  'hl.tires.h': 'هادي وثابت ومعمول لمشاوير القاهرة اليومية.', 'hl.bat.h': 'بتدوّر العربية من أول مرة، كل مرة.', 'hl.t': 'ليه الإطار ده', 'hl.b': 'ليه البطارية دي',
  'hl.kg': 'كجم', 'hl.kmh': 'كم/س', 'hl.carry': 'بيشيل لكل إطار', 'hl.top': 'أقصى سرعة', 'hl.cap': 'السعة', 'hl.cca': 'تيار البدء البارد', 'hl.warr': 'الضمان', 'hl.load': 'مؤشر الحمولة', 'hl.speed': 'رمز السرعة', 'hl.defects': 'ضد عيوب التصنيع',
  'spx.h': 'التفاصيل بنظرة سريعة', 'spx.size': 'المقاس', 'spx.build': 'التصنيع', 'spx.service': 'الضمان والخدمة', 'spx.power': 'القدرة', 'spx.prodc': 'المنتج', 'spx.fit': 'التركيب', 'spx.fitv': 'مجاني في أي فرع', 'spx.ret': 'الاسترجاع', 'spx.retv': '14 يوم لو مستخدمش', 'spx.upto': 'لحد',
  'sp.width': 'العرض', 'sp.ratio': 'النسبة', 'sp.rim': 'القطر', 'sp.load': 'مؤشر الحمولة', 'sp.speed': 'رمز السرعة', 'sp.type': 'النوع', 'sp.season': 'الموسم', 'sp.ah': 'السعة', 'sp.cca': 'تيار البدء البارد (CCA)', 'sp.code': 'الكود', 'sp.volt': 'الجهد', 'sp.passenger': 'ملاكي', 'sp.suv': 'SUV و4×4', 'sp.all': 'كل المواسم', 'sp.summer': 'صيفي', 'sp.m': 'شهر',
  'ao.h': 'كمّل طلبك', 'ao.p': 'ضيف زيت أو خدمة أو إكسسوار، أو وفّر مع باقة. كله بيروح على نفس السلة.', 'ao.all': 'الكل', 'ao.bun': 'باقات', 'ao.svc': 'خدمات', 'ao.oil': 'زيوت', 'ao.acc': 'إكسسوارات', 'ao.best': 'أوفر', 'ao.add': 'أضف', 'ao.addb': 'أضف الباقة', 'ao.from': 'من',
  'ao.b.t': '4 إطارات + ضبط زوايا مجاني', 'ao.b.p': '4 إطارات بسعر 3، والتركيب وضبط الزوايا مشمولين.', 'ao.s1': 'ضبط زوايا العجل', 'ao.s1p': 'نضبط الزوايا عشان الإطارات تعيش أطول.', 'ao.s2': 'ترصيص العجل', 'ao.s2p': 'ترصيص دقيق عشان المشي يبقى ثابت.', 'ao.o1': 'زيت محرك 4 لتر', 'ao.o1p': 'زيت أصلي من موزّع كاسترول المعتمد.', 'ao.a1': 'ملمّع إطارات', 'ao.a1p': 'بخاخ بيرجّع لمعة الإطار ويحميه.', 'ao.a2': 'طقم ميكروفايبر', 'ao.a2p': '5 قطع للتنظيف من غير خدوش.',
  'ao.perCar': 'للعربية', 'ao.added': 'اتضاف للسلة',
  'fq.h': 'حاجات مفيد تعرفها قبل ما تشتري', 'fq.p': 'لسه محتار؟ كلّمنا على 19725 أو ابعتلنا، وبنرد في دقايق.',
  'fq.size.q': 'أقرا مقاس الإطار إزاي؟', 'fq.fit.q': 'هيناسب عربيتي؟', 'fq.fit.a': 'أضف سيارتك ونتأكد لك. لو المقاس غلط هنقولك بوضوح ونوريك اللي يناسبها.', 'fq.warr.q': 'الضمان بيغطي إيه؟', 'fq.fitting.q': 'التركيب بيتم إزاي؟', 'fq.fitting.a': 'التركيب في الفروع مجاني. بتختار الفرع أو البيت أو توصيل بس من السلة، ورسوم أي زيارة بتظهر لك قبل ما تأكد الطلب.', 'fq.ret.q': 'ينفع أرجّعه؟', 'fq.ret.a': 'ينفع قبل التركيب لو المنتج بحالته وتغليفه الأصلي. التفاصيل في صفحة المساعدة.',
  'fq.bat.q': 'أختار البطارية الصح إزاي؟', 'fq.ship.q': 'التوصيل بياخد قد إيه؟', 'fq.ship.a': 'بنوصّل لعنوانك أو بنجهّز طلبك في الفرع اللي تختاره. المدة ورسوم التوصيل بتظهر لك قبل ما تكمّل.',
  'fq.help': 'صفحة المساعدة', 'fq.old.q': 'تسليم البطارية القديمة بيمشي إزاي؟',
  'tr.t': 'سلّم بطاريتك القديمة', 'tr.sub': 'ووفّر', 'tr.sub2': 'على البطارية دي', 'tr.with': 'السعر مع تسليم القديمة', 'tr.without': 'السعر من غير تسليم القديمة',
  'tr.how': 'بنستلم القديمة وقت تركيب الجديدة، في الفرع أو الورشة المتنقلة بتاخدها من عندك.', 'tr.rule': 'لازم تكون بطارية عربية، بنفس الحجم أو أكبر، ومش مشروخة أو بتسرّب.', 'tr.incl': 'السعر بعد خصم 25% وتسليم القديمة',
  'in.apps': 'تطبيقات التقسيط', 'in.banks': 'تقسيط بنكي', 'in.appsp': 'قسّط شهري من التطبيق.', 'in.banksp': 'قسّط على الكريديت كارد من البنك بتاعك.', 'in.bank': 'البنك', 'in.app': 'التطبيق',
  'bk.nbe': 'البنك الأهلي المصري', 'bk.misr': 'بنك مصر', 'bk.cib': 'البنك التجاري الدولي CIB', 'bk.bdc': 'بنك القاهرة', 'bk.fab': 'بنك أبوظبي الأول', 'bk.mashreq': 'بنك المشرق', 'bk.enbd': 'بنك الإمارات دبي الوطني', 'bk.nbk': 'بنك الكويت الوطني',
  'of.mo': 'أو قسّط الـ4 إطارات من', 'of.with': 'مع', 'of.plans': 'شوف خطط التقسيط', 'in.set': '4 إطارات',
  'pmw.eye': 'الورشة المتنقلة', 'pmw.t': 'الورشة بتيجيلك.', 'pmw.p.tires': 'فريقنا بيجيلك البيت أو الشغل، ويركّب الإطارات الجديدة ويرصّصها في مكانك.', 'pmw.p.bat': 'فريقنا بيجيلك البيت أو الشغل، ويفحص العربية ويركّب البطارية الجديدة في مكانك.', 'pmw.p.oil': 'فريقنا بيجيلك البيت أو الشغل، ويغيّر الزيت والفلتر في مكانك.',
  'pmw.s1': 'اطلب الزيارة', 'pmw.s1p': 'اختار الخدمة والعنوان وفترة فاضية.', 'pmw.s2': 'التأكيد على طول', 'pmw.s2p': 'بيوصلك برسالة وعلى واتساب.', 'pmw.s3': 'الفريق يوصلك', 'pmw.s3p': 'بنخلص الشغل ونفحص قبل ما نمشي.', 'pmw.req': 'اطلب زيارة', 'mw.fl1': 'الخط الساخن', 'mw.fl2': 'اتأكد إن منطقتك مغطّاة', 'pmw.more': 'اعرف أكتر',
  'spx.dsvc': 'التوصيل والخدمة', 'spx.del': 'التوصيل', 'spx.delv': 'لعنوانك أو استلام من الفرع', 'spx.oilc': 'تغيير الزيت', 'spx.oilcv': 'في أي فرع أو في البيت',
  'bb.rev': 'مراجعة شكل الشراء', 'bb.a': 'النسخة A', 'bb.b': 'النسخة B', 'bb.qh': 'محتاج كام إطار؟', 'bb.q1': 'إطار واحد', 'bb.q2': 'إطارين', 'bb.q4': '4 إطارات', 'bb.free': 'الرابع مجانًا', 'bb.other': 'عدد تاني', 'bb.qty': 'الكمية',
  'bb.save': 'احفظ', 'bb.saved': 'محفوظ', 'bb.wa': 'عندك سؤال؟', 'bb.wa2': 'اسألنا على واتساب',
  'or.china': 'الصين', 'or.egypt': 'مصر', 'or.turkey': 'تركيا', 'or.italy': 'إيطاليا', 'or.france': 'فرنسا', 'or.japan': 'اليابان', 'or.germany': 'ألمانيا', 'or.korea': 'كوريا', 'or.uk': 'بريطانيا', 'or.taiwan': 'تايوان',
});

const id = new URLSearchParams(location.search).get('id') ?? '';
const p0 = byId(id);
if (!p0) { location.replace('/shop/products/'); throw new Error('no product'); }
const P: Product = p0;
const catEn = { tires: 'Tires', bat: 'Batteries', oil: 'Oil & fluids', care: 'Car care', acc: 'Accessories' } as const;
let qty = 1, img = 0, prov = 0, months = 12, addTab = 'all';
/** Client comment 14: installment apps and banks are two separate lists. */
let ptype: 'app' | 'bank' = 'app';
/** Client comment 25: the drawer can price the current quantity or the set of 4 (pay for 3). */
let instFor: 'qty' | 'set' = 'qty';
const now = sale(P), hasFit = P.cat === 'tires' || P.cat === 'bat', isTire = P.cat === 'tires';
const apps = [['valu', 'valU'], ['forsa', 'Forsa'], ['contact', 'Contact'], ['souhoola', 'Souhoola']];
/** Placeholder banks until NACITA sends its partner bank list (comment 14). [key, EN name, AR key] */
// [key, EN name, AR key, logo width, logo height] - logos sized by eye so every bank reads the same weight
const banks: [string, string, string, number, number][] = [['nbe', 'NBE', 'bk.nbe', 32, 38], ['misr', 'Banque Misr', 'bk.misr', 76, 31], ['cib', 'CIB', 'bk.cib', 73, 32], ['bdc', 'Banque du Caire', 'bk.bdc', 54, 38], ['fab', 'FAB', 'bk.fab', 63, 37], ['mashreq', 'Mashreq', 'bk.mashreq', 36, 38], ['enbd', 'Emirates NBD', 'bk.enbd', 57, 38], ['nbk', 'NBK', 'bk.nbk', 72, 33]];
const provName = (i: number) => ptype === 'app' ? apps[i][1] : tr(banks[i][2], banks[i][1]);
const provLogo = (i: number) => ptype === 'app' ? `<img alt="" src="/logos/pay-${apps[i][0]}.png"/>` : `<img alt="" src="/img/banks/${banks[i][0]}.webp" width="${banks[i][3]}" height="${banks[i][4]}" style="width:${banks[i][3]}px"/>`;
const provBtns = () => (ptype === 'app' ? apps : banks).map((_, i) => `<button type="button" role="radio" aria-checked="${i === prov}" aria-label="${esc(provName(i))}" title="${esc(provName(i))}" class="${i === prov ? 'on' : ''}${ptype === 'bank' ? ' bk' : ''}" data-prov="${i}">${provLogo(i)}</button>`).join('');
const ptypeSeg = () => `<div class="ptype" role="tablist" aria-label="${tr('in.t', 'Installments')}">${([['app', 'in.apps', 'Installment apps'], ['bank', 'in.banks', 'Bank installments']] as const).map(([k, a, b]) => `<button type="button" role="tab" aria-selected="${k === ptype}" class="${k === ptype ? 'on' : ''}" data-ptype="${k}">${tr(a, b)}</button>`).join('')}</div>`;
const ptypeNote = () => ptype === 'app' ? tr('in.appsp', 'Monthly plans through the app.') : tr('in.banksp', 'Split it on your bank credit card.');
const kg = P.load ? LOAD[P.load] : undefined, kmh = P.speed ? SPEED[P.speed] : undefined;
/** Client comment 13: batteries can be bought with or without handing in the old one. */
const canTrade = tradeOff(P) > 0;
let old = oldBat.get(P.id);
const unit = () => (canTrade && old ? withOld(P) : now);
const total = () => unit() * (qty - (isTire ? Math.floor(qty / 4) : 0));
const mo = (m: number, t = total()) => Math.ceil(t / m);
const num = (n: number) => String(n);
/** Production month from the catalogue, the same date the product card shows. */
const prodDate = () => prodTxt(P);
/** Client comment 16: oils show neither origin nor installments. */
const isOil = P.cat === 'oil';
const warrTxt = () => { if (!P.warranty) return tr('pd.none', 'No warranty'); const y = P.warranty / 12; return Number.isInteger(y) ? (y === 1 ? tr('pd.yr', '1 year') : y === 2 ? tr('pd.yrs', '2 years') : tr('pd.yrs3', '3 years')) : `${P.warranty} ${tr('sp.m', 'months')}`; };
const originName = () => tr('or.' + P.origin, P.origin[0].toUpperCase() + P.origin.slice(1));
const stat = (): { s: 'need' | 'in' | 'low' | 'out' } => { const b = branchIdx(); if (!hasFit) return { s: P.stock === 'low' ? 'low' : 'in' }; if (b === null) return { s: 'need' }; return { s: stockAt(P, b) }; };
/** Client comment 24: Buy now stays on without a branch, the branch is picked in the cart. */
const canBuy = () => stat().s !== 'out';
const canAdd = () => stat().s !== 'out';
/** Client comment 26: a second buy box (version B) for the client to compare with the current one (A, unchanged). Opened with ?v=b, review switch with ?v=a|b. */
const VK = 'nacita-pdp-v';
const vq = new URLSearchParams(location.search).get('v');
if (vq === 'a' || vq === 'b') { try { localStorage.setItem(VK, vq); } catch { /* ignore */ } }
const vSaved = (): string | null => { try { return localStorage.getItem(VK); } catch { return null; } };
let ver: 'a' | 'b' = vSaved() === 'b' ? 'b' : 'a';
const isB = () => ver === 'b';
let qOther = false;
/** B: the picked tile already shows the total and the free tire, so the total row and the note show only for other quantities. */
const tileQty = () => isB() && isTire && !qOther && [1, 2, 4].includes(qty);
const showTot = () => qty > 1 && !tileQty();

function facts() {
  const cells: [string, string, string][] = isOil ? [] : [['i-globe', tr('pd.origin', 'Origin'), originName()]];
  if (P.warranty) cells.push(['i-shield', tr('pd.warr', 'Warranty'), warrTxt()]);
  if (hasFit) cells.push(['i-cal', tr('pd.prod', 'Production'), prodDate()]);
  if (P.cat === 'oil') cells.push(['i-drop', tr('pd.pack', 'Pack'), `<span class="ltr">${P.vol}</span>`], ['i-tag', tr('pd.grade', 'Viscosity'), `<span class="ltr">${P.grade}</span>`]);
  if (P.cat === 'care' || P.cat === 'acc') cells.push(['i-tag', tr('pd.brand', 'Brand'), esc(P.brand)]);
  return `<div class="facts">${cells.map(([ic, l, v]) => `<div><span><svg class="ic"><use href="#${ic}"></use></svg>${l}</span><b>${v}</b></div>`).join('')}</div>`;
}
function fitBox() {
  if (!hasFit) return '';
  const c = mycar.get(); const f = fits(P);
  if (c && f) return `<div class="fitbox ok"><svg class="ic"><use href="#i-check"></use></svg><div><b>${tr('pd.fit.yes', 'Fits your')} ${esc(carName(c, isAr()))}</b><span>${tr('pd.fit.okp', 'Size matches your car. No other size needed.')}</span></div><button type="button" data-act="chcar">${tr('car.change', 'Change car')}</button></div>`;
  if (c) return `<div class="fitbox no"><svg class="ic"><use href="#i-info"></use></svg><div><b>${tr('pd.fit.no', 'This does not match your')} ${esc(carName(c, isAr()))}</b></div><a href="/shop/products/?c=${P.cat}&fit=1">${tr('pd.fit.seeok', 'See what fits')}</a></div>`;
  return `<div class="fitbox ask"><svg class="ic"><use href="#i-car"></use></svg><div><b>${tr('pd.fit.add', 'Check it fits your car')}</b><span>${tr('pd.fit.addp', 'Add your car and we confirm in a second.')}</span></div><button class="go" type="button" data-act="chcar">${tr('pd.fit.btn', 'Add my car')}</button></div>`;
}
function offer() {
  if (!isTire) return '';
  const pay = now * 3, full = now * 4;
  return `<div class="offer"><div class="oi"><img alt="" src="${P.img}"/><div><b>${tr('of.t', 'Buy 3, get the 4th free')}</b><span>${tr('of.p', 'Pay for 3, get 4. You save')} ${money(now)}</span></div></div><div class="ob"><div class="op"><b>${money(pay)}</b><s>${money(full).replace(/<[^>]+>/g, '')}</s><small>${tr('of.all', 'for all 4 tires · VAT included')}</small></div><button class="btn btn-brand" type="button" data-four ${canAdd() ? '' : 'disabled'}>${tr('of.btn', 'Add 4 tires')}</button></div><div id="omo">${offerMo()}</div></div>`;
}
/** Client comment 25: monthly price for the set, opens the calculator for the set. */
function offerMo() {
  if (!isTire || now * 3 < 1000) return '';
  return `<div class="omo"><svg class="ic"><use href="#i-card"></use></svg><span>${tr('of.mo', 'Or pay for the set from')} <b>${money(mo(months, now * 3))}</b> ${tr('in.mo', '/ month')} <small>· ${months} ${tr('in.mon', 'mo')} ${tr('of.with', 'with')} ${esc(provName(prov))}</small></span><button type="button" data-instd="set">${tr('of.plans', 'See plans')}<svg class="ic flip"><use href="#i-arr"></use></svg></button></div>`;
}
function instBlock() {
  if (unit() < 1000 || isOil) return '';
  const t = total();
  return `<div class="inst"><div class="ih"><span class="ii"><svg class="ic"><use href="#i-card"></use></svg></span><div><b>${tr('in.from', 'From')} <span id="instMo">${money(mo(months, t))}</span> ${tr('in.mo', '/ month')}</b><small>${tr('in.prov', 'Pick a provider, then your months')}</small></div><button type="button" class="more" data-instd="qty">${tr('in.more', 'More options')}<svg class="ic flip"><use href="#i-arr"></use></svg></button></div>
${ptypeSeg()}<div class="provs" role="radiogroup">${provBtns()}</div>
<small class="est">${tr('in.months', 'Months with')} ${esc(provName(prov))} · ${tr('in.est', 'estimate before fees')}</small>
<div class="mons">${[6, 12, 24].map((m) => `<button type="button" class="${m === months ? 'on' : ''}" data-mon="${m}"><span>${m} ${tr('in.mon', 'mo')}</span><b>${money(mo(m, t))}</b></button>`).join('')}</div></div>`;
}
/** Client comment 13, as on Nahla's reference (Battireo): one switch, on by default; the price above follows it and the choice goes to the cart. */
function tradeBox() {
  if (!canTrade) return '';
  return `<div class="trade"><label class="trsw"><span class="fi"><svg class="ic"><use href="#i-swap"></use></svg></span><span class="ft"><b>${tr('tr.t', 'Hand in your old battery')}</b><small>${tr('tr.sub', 'and save')} ${money(tradeOff(P))} ${tr('tr.sub2', 'on this battery')}</small></span><input type="checkbox" data-oldbat="${P.id}"${old ? ' checked' : ''}/><i></i></label>
<p class="trn"><svg class="ic"><use href="#i-info"></use></svg><span>${tr('tr.how', 'We take the old one when we fit the new one, at the branch, or the Mobile Workshop takes it at your place.')} ${tr('tr.rule', 'It must be a car battery, the same size or bigger, and not cracked or leaking.')}</span></p></div>`;
}
function fitCard() {
  if (!hasFit) return '';
  const k = isTire ? 'tires' : 'bat';
  return `<div class="fcard"><span class="fi"><svg class="ic"><use href="#i-wrench"></use></svg></span><div><b>${tr('ft.t.' + k, isTire ? 'Free fitting at any NACITA branch' : 'Free check and fitting at any branch')}</b><p>${tr('ft.p.' + k, isTire ? 'Balancing, valves and nitrogen included. You choose branch fitting, fit at home or delivery in your cart.' : 'We test the battery and fit it at the branch. You choose branch fitting, fit at home or delivery in your cart.')}</p></div></div>`;
}
function stockBlock() {
  if (!hasFit) return `<div class="brline"><span class="stk${P.stock === 'low' ? ' low' : ''}">${P.stock === 'low' ? tr('pd.stock.low', 'Limited stock') : tr('pd.stock.in', 'In stock')}</span></div>`;
  const b = branchIdx(); const st = stat().s;
  if (st === 'need') return `<div class="brline need"><svg class="ic"><use href="#i-pin"></use></svg><span>${tr('br.need', 'Choose your branch to see stock')}</span><button type="button" class="pick" data-pick-branch data-stock-for="${P.id}">${tr('br.pick', 'Choose branch')}</button></div>`;
  const bn = esc(branchLabel(b!));
  if (st === 'out') {
    const alt = otherBranches(P, b!, 3);
    return `<div class="outcard"><div class="oh"><svg class="ic"><use href="#i-info"></use></svg><div><b>${tr('br.out', 'Out of stock at your branch')} · ${bn}</b><span>${tr('br.outp', 'It is in stock at these branches. Pick one instead of leaving.')}</span></div></div><div class="alts">${alt.map((i) => `<button type="button" data-bpick="${i}"><span><b>${esc(branchLabel(i))}</b><small>${stockAt(P, i) === 'low' ? tr('pd.stock.low', 'Limited stock') : tr('pd.stock.in', 'In stock')}</small></span><i>${tr('br.use', 'Use this branch')}</i></button>`).join('')}</div></div>`;
  }
  const e = earliest();
  return `<div class="brline"><svg class="ic"><use href="#i-pin"></use></svg><span>${tr('br.your', 'Your branch')}: <b>${bn}</b> · <span class="stk${st === 'low' ? ' low' : ''}">${st === 'low' ? tr('pd.stock.low', 'Limited stock') : tr('pd.stock.in', 'In stock')}</span> · ${tr('br.earl', 'earliest')} ${e.day === 'today' ? tr('br.today', 'today') : tr('br.tom', 'tomorrow')} <span class="ltr">${e.time}</span></span><button type="button" class="pick" data-pick-branch data-stock-for="${P.id}">${tr('br.chg', 'Change')}</button></div>`;
}
const freeNote = () => (!isTire || tileQty() ? '' : qty % 4 === 3 ? `<span class="nudge"><svg class="ic"><use href="#i-tag"></use></svg>${tr('pd.free3', 'Add one more tire and the 4th is free')}</span>` : qty >= 4 ? `<span class="nudge ok"><svg class="ic"><use href="#i-check"></use></svg>${Math.floor(qty / 4)} × ${tr('pd.free4', 'tire free')}</span>` : '');
function buyBox() {
  const inC = compare.get().includes(P.id), w = wish.has(P.id), n = compare.get().length;
  const cmp = hasFit ? `<button type="button" class="btn btn-out cmpb${inC ? ' on' : ''}" data-cmpb aria-pressed="${inC}"><svg class="ic"><use href="#${inC ? 'i-check' : 'i-plus'}"></use></svg><span>${inC ? `${tr('cmpb.in', 'In compare')} (${n})` : tr('cmpb.add', 'Compare')}</span></button>` : '';
  const wa = `https://wa.me/?text=${encodeURIComponent(`${P.brand} ${P.name} ${P.spec}`)}`;
  return `<div class="buyrow"><div class="qty"><button type="button" data-q="-1" aria-label="−"><svg class="ic"><use href="#i-minus"></use></svg></button><b id="qn">${qty}</b><button type="button" data-q="1" aria-label="+"><svg class="ic"><use href="#i-plus"></use></svg></button></div><button class="btn btn-brand" type="button" id="buyBtn"${canBuy() ? '' : ' disabled'}>${tr('pd.buy', 'Buy now')}</button></div>
<div class="buyrow2"><button class="btn btn-out add" type="button" id="addBtn" data-mag${canAdd() ? '' : ' disabled'}><svg class="ic"><use href="#i-cart"></use></svg><span>${tr('pd.add', 'Add to cart')}</span></button>${cmp}<button type="button" class="heart${w ? ' on' : ''}" data-wish aria-pressed="${w}" aria-label="${tr('wish', 'Save')}"><svg class="ic"><use href="#i-heart"></use></svg></button></div>
<a class="wa" href="${wa}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"></use></svg>${isTire ? tr('wa.tire', 'Ask about this tire on WhatsApp') : tr('wa.prod', 'Ask about this product on WhatsApp')}</a>`;
}
const galleryViews = ['', 'zoom1', 'zoom2'];

function specGroups(): [string, [string, string][]][] {
  const L = (k: string, e: string) => tr(k, e);
  const org: [string, string] = [L('pd.origin', 'Made in'), originName()];
  const wr: [string, string] = [L('pd.warr', 'Warranty'), P.warranty ? `${P.warranty} ${L('sp.m', 'months')}` : '—'];
  const svc: [string, string][] = [wr, [L('spx.fit', 'Fitting'), L('spx.fitv', 'Free at any branch')], [L('spx.ret', 'Returns'), L('spx.retv', '14 days if unused')]];
  if (isTire) return [[L('spx.size', 'Size'), [[L('sp.width', 'Width'), (isAr() ? `<span class="egp-ar" dir="rtl">${P.w} مم</span>` : `<span class="ltr">${P.w} mm</span>`)], [L('sp.ratio', 'Aspect ratio'), `<span class="ltr">${P.r}</span>`], [L('sp.rim', 'Rim'), `<span class="ltr">${P.rim}</span>`], [L('sp.load', 'Load index'), `<span class="ltr">${P.load}${kg ? ` · ${kg} ${L('hl.kg', 'kg')}` : ''}</span>`]]],
    [L('spx.build', 'Build'), [[L('sp.type', 'Type'), L('sp.' + P.type, P.type === 'suv' ? 'SUV & 4x4' : 'Passenger')], [L('sp.season', 'Season'), L('sp.' + P.season, P.season === 'all' ? 'All-season' : 'Summer')], [L('sp.speed', 'Speed rating'), `<span class="ltr">${P.speed}${kmh ? ` · ${L('spx.upto', 'up to')} ${kmh} ${L('hl.kmh', 'km/h')}` : ''}</span>`], [L('pd.prod', 'Production date'), prodDate()]]],
    [L('spx.service', 'Warranty & service'), [...svc, org]]];
  if (P.cat === 'bat') return [[L('spx.power', 'Power'), [[L('sp.ah', 'Capacity'), `<span class="ltr">${P.ah} Ah</span>`], [L('sp.cca', 'Cold cranking (CCA)'), `<span class="ltr">${P.cca} A</span>`], [L('sp.volt', 'Voltage'), '<span class="ltr">12 V</span>'], [L('sp.code', 'Code'), `<span class="ltr">${esc(P.code ?? '')}</span>`]]],
    [L('spx.build', 'Build'), [[L('pd.brand', 'Brand'), esc(P.brand)], org, [L('pd.prod', 'Production date'), prodDate()]]],
    [L('spx.service', 'Warranty & service'), svc]];
  const prodRows: [string, string][] = P.cat === 'oil' ? [[L('pd.grade', 'Viscosity'), `<span class="ltr">${P.grade}</span>`], [L('pd.pack', 'Pack'), `<span class="ltr">${P.vol}</span>`]] : [];
  /** Client comment 17: the right card held only Returns; it now carries delivery (and oil change for oils) so both cards match. */
  const del: [string, string] = [L('spx.del', 'Delivery'), L('spx.delv', 'To your address or branch pickup')];
  const oilc: [string, string][] = isOil ? [[L('spx.oilc', 'Oil change'), L('spx.oilcv', 'At any branch or at home')]] : [];
  return [[L('spx.prodc', 'Product'), [...prodRows, [L('pd.brand', 'Brand'), esc(P.brand)], ...(isOil ? [] : [org])]], [L('spx.dsvc', 'Delivery & service'), [del, ...oilc, [L('spx.ret', 'Returns'), L('spx.retv', '14 days if unused')]]]];
}
/** Client comments 15 and 17: the Mobile Workshop, under the details for products we fit or change. */
function mwCard() {
  if (!hasFit && !isOil) return '';
  const k = isTire ? 'tires' : P.cat === 'bat' ? 'bat' : 'oil';
  const lead = { tires: 'Our team comes to your home or office and fits and balances your new tires on the spot.', bat: 'Our team comes to your home or office, checks your car and fits the new battery on the spot.', oil: 'Our team comes to your home or office and changes your oil and filter on the spot.' }[k];
  const steps: [string, string, string][] = [['Request a visit', 'Pick the service, the address and a free window.', 'i-pin'], ['Confirmed right away', 'It reaches you by SMS and WhatsApp.', 'i-check'], ['The team arrives', 'We do the job and check before we leave.', 'i-van']];
  // photo per product type: tire fitting, battery check, oil change (site photos); [src, desktop focus, mobile focus]
  const img = ({ tires: ['/img/f/mw-van.webp', '14% 70%', '12% 72%'], bat: ['/img/x/s-battery.webp', '40% 55%', '45% 60%'], oil: ['/img/castrol.webp', '72% 55%', '70% 60%'] } as Record<string, string[]>)[k];
  return `<div class="pmw"><div class="pmw-tx"><span class="pmw-eye"><svg class="ic"><use href="#i-van"></use></svg>${tr('pmw.eye', 'Mobile Workshop')}</span><h3>${tr('pmw.t', 'The workshop comes to you.')}</h3><p>${tr('pmw.p.' + k, lead)}</p><ol class="pmw-st">${steps.map(([t, d, ic], i) => `<li><i><svg class="ic"><use href="#${ic}"></use></svg></i><div><span class="ltr">0${i + 1}</span><b>${tr(`pmw.s${i + 1}`, t)}</b><small>${tr(`pmw.s${i + 1}p`, d)}</small></div></li>`).join('')}</ol><div class="pmw-cta"><a class="btn btn-brand" href="/shop/book/?s=mobile">${tr('pmw.req', 'Request a visit')}</a>${hasFit ? `<button type="button" class="pmw-now" data-sosnow>${tr('sos.for', 'Need it now?')}</button>` : ''}<a class="pmw-more" href="/shop/mobile-workshop/">${tr('pmw.more', 'Learn more')}<svg class="ic flip"><use href="#i-arr"></use></svg></a></div></div><div class="pmw-img pmw-${k}"><img alt="" loading="lazy" src="${img[0]}" style="--op:${img[1]};--opm:${img[2]}"/><div class="pmw-fl"><i><svg class="ic"><use href="#i-phone"></use></svg></i><div><small>${tr('mw.fl1', 'Hotline')}</small><b class="ltr">19725</b><span>${tr('mw.fl2', 'Check your area')}</span></div></div></div></div>`;
}
function faqItems(): [string, string][] {
  const m = P.warranty;
  const sz = isTire ? [[tr('fq.size.q', 'How do I read my tire size?'), isAr() ? `المقاس ${P.size} معناه: العرض ${P.w} مم، وارتفاع الجنب ${P.r}% من العرض، والجنط ${P.rim}. هتلاقيه مكتوب على جنب إطارك الحالي. <a class="tl2" href="/shop/help/#size">${tr('fq.help', 'Help page')}</a>` : `${P.size} means ${P.w} mm wide, a sidewall height of ${P.r}% of the width, and a ${P.rim} rim. You can find it printed on your current tire. <a class="tl2" href="/shop/help/#size">Tire size guide</a>`]] : P.cat === 'bat' ? [[tr('fq.bat.q', 'How do I choose the right battery?'), isAr() ? `طابق الكود (${esc(P.code ?? '')}) والسعة (${P.ah} أمبير) مع بطاريتك الحالية، أو أضف سيارتك ونتأكد لك.` : `Match the code (${esc(P.code ?? '')}) and capacity (${P.ah} Ah) of your current battery, or add your car and we check it for you.`], ...(canTrade ? [[tr('fq.old.q', 'How does the old battery trade-in work?'), isAr() ? `سيب «سلّم بطاريتك القديمة» شغّال والسعر بينزل ${money(tradeOff(P))}. بنستلم القديمة وقت تركيب الجديدة، في الفرع أو الورشة المتنقلة بتاخدها من عندك. لازم تكون بطارية عربية، بنفس الحجم أو أكبر، ومش مشروخة أو بتسرّب. لو مش هتسلّم حاجة، اقفل الزرار وهتدفع السعر الكامل.` : `Leave "Hand in your old battery" on and the price drops by ${money(tradeOff(P))}. We take the old one when we fit the new one, at the branch or by the Mobile Workshop at your place. It must be a car battery, the same size or bigger, and not cracked or leaking. Nothing to hand in? Switch it off and you pay the full price.`]] : [])] : [];
  const fit: [string, string][] = hasFit ? [[tr('fq.fit.q', 'Will it fit my car?'), tr('fq.fit.a', 'Add your car and we check it for you. If the size is wrong we say so clearly and show what fits.')]] : [];
  const war: [string, string][] = m ? [[tr('fq.warr.q', 'What does the warranty cover?'), isAr() ? `عيوب التصنيع، طول المدة المكتوبة في الصفحة (${m} شهر).` : `Manufacturing defects, for the period shown on this page (${m} months).`]] : [];
  const fi: [string, string][] = hasFit ? [[tr('fq.fitting.q', 'How does fitting work?'), tr('fq.fitting.a', 'Fitting at a branch is free. You choose branch, home or delivery only in your cart, and any visit fee is shown before you confirm.')]] : [[tr('fq.ship.q', 'How long does delivery take?'), tr('fq.ship.a', 'We deliver to your address or prepare your order at the branch you choose. Timing and fees are shown before you continue.')]];
  return [...sz as [string, string][], ...fit, ...war, ...fi, [tr('fq.ret.q', 'Can I return it?'), tr('fq.ret.a', 'Yes, before fitting, in its original condition and packaging. Details are on the help page.')]];
}
type Addon = { k: string; img: string; tag: string; t: string; d: string; price: string; strike?: string; sub: string; id?: string; bundle?: boolean };
const addons = (): Addon[] => {
  if (!isTire) return [];
  const by = (id: string) => byId(id)!;
  const fourPrice = now * 3, fourFull = now * 4 + 150;
  const row = (k: string, id: string, t: string, d: string, tagKey: string, tagEn: string, pre = '') => { const q = by(id); return { k, img: q.img, tag: tr(tagKey, tagEn), t, d, price: (pre ? pre + ' ' : '') + money(sale(q)).replace(/<[^>]+>/g, ''), sub: k === 'svc' ? tr('ao.perCar', 'per car') : tr('pd.inc', 'inc. VAT'), id }; };
  return [{ k: 'bun', img: P.img, tag: tr('ao.best', 'Best value'), t: tr('ao.b.t', '4 tires + free alignment'), d: tr('ao.b.p', 'Four tires at the pay-for-3 price, with fitting and alignment included.'), price: money(fourPrice).replace(/<[^>]+>/g, ''), strike: money(fourFull).replace(/<[^>]+>/g, ''), sub: `${tr('pd.save', 'Save')} ${money(now + 150).replace(/<[^>]+>/g, '')}`, bundle: true },
    row('svc', 'svc-alignment', tr('ao.s1', 'Wheel alignment'), tr('ao.s1p', 'Set the angles so tires last longer.'), 'ao.svc', 'Service', tr('ao.from', 'from')),
    row('svc', 'svc-balancing', tr('ao.s2', 'Wheel balancing'), tr('ao.s2p', 'Precise balancing for a steady ride.'), 'ao.svc', 'Service', tr('ao.from', 'from')),
    row('oil', 'oil-magnatec', tr('ao.o1', 'Engine oil, 4 L'), tr('ao.o1p', 'Genuine oil from the official Castrol distributor.'), 'ao.oil', 'Oil'),
    row('acc', 'care-shine', tr('ao.a1', 'Tire shine'), tr('ao.a1p', 'A spray that brings back the shine and protects the rubber.'), 'ao.acc', 'Accessory'),
    row('acc', 'care-microfiber', tr('ao.a2', 'Microfiber kit'), tr('ao.a2p', 'Five cloths that clean without scratches.'), 'ao.acc', 'Accessory')];
};
function addonsHTML() {
  const items = addons(); if (!items.length) return '';
  const tabs: [string, string, string][] = [['all', 'ao.all', 'All'], ['bun', 'ao.bun', 'Bundles'], ['svc', 'ao.svc', 'Services'], ['oil', 'ao.oil', 'Oils'], ['acc', 'ao.acc', 'Accessories']];
  const shown = items.filter((a) => addTab === 'all' || a.k === addTab);
  return `<div class="sec-h"><div><h2 class="h3">${tr('ao.h', 'Complete your order')}</h2><p>${tr('ao.p', 'Add oil, services or accessories, or save with a bundle. Everything goes into the same cart.')}</p></div><div class="tabs2" role="tablist">${tabs.map(([k, a, b]) => `<button type="button" role="tab" aria-selected="${k === addTab}" class="${k === addTab ? 'on' : ''}" data-ao="${k}">${tr(a, b)}</button>`).join('')}</div></div><div class="ao-g">${shown.map((a) => `<article class="aoc${a.bundle ? ' bun' : ''}"><div class="am"><img alt="" src="${a.img}"/><span class="bdg ${a.bundle ? '' : 'out'}">${a.tag}</span></div><div class="ab"><h3>${a.t}</h3><p>${a.d}</p><div class="ap"><b>${a.price}</b>${a.strike ? `<s>${a.strike}</s>` : ''}<small>${a.sub}</small></div><button type="button" class="btn ${a.bundle ? 'btn-brand' : 'btn-out'}" ${a.bundle ? 'data-bundle' : `data-ao-add="${a.id}"`}>${a.bundle ? tr('ao.addb', 'Add bundle') : tr('ao.add', 'Add')}</button></div></article>`).join('')}</div>`;
}
function highlights() {
  if (!hasFit) return '';
  const st: [string, string, string][] = isTire ? [[kg ? String(kg) : '—', tr('hl.kg', 'kg'), `${tr('hl.carry', 'Carries per tire')}|${tr('hl.load', 'Load index')} ${P.load}`], [kmh ? String(kmh) : '—', tr('hl.kmh', 'km/h'), `${tr('hl.top', 'Top speed')}|${tr('hl.speed', 'Speed rating')} ${P.speed}`], [P.warranty ? String(P.warranty / 12 >= 1 && Number.isInteger(P.warranty / 12) ? P.warranty / 12 : P.warranty) : '—', Number.isInteger(P.warranty / 12) ? (isAr() ? 'سنة' : (P.warranty / 12 === 1 ? 'year' : 'years')) : tr('sp.m', 'months'), `${tr('hl.warr', 'Warranty')}|${tr('hl.defects', 'against manufacturing defects')}`]]
    : [[String(P.ah), 'Ah', `${tr('hl.cap', 'Capacity')}|`], [String(P.cca), 'A', `${tr('hl.cca', 'Cold cranking')}|CCA`], [String(P.warranty / 12 >= 1 && Number.isInteger(P.warranty / 12) ? P.warranty / 12 : P.warranty), Number.isInteger(P.warranty / 12) ? (isAr() ? 'سنة' : (P.warranty / 12 === 1 ? 'year' : 'years')) : tr('sp.m', 'months'), `${tr('hl.warr', 'Warranty')}|${tr('hl.defects', 'against manufacturing defects')}`]];
  const ph = isTire ? '/img/f/trust.webp' : '/img/batteries.webp';
  return `<div class="hl-in wrap"><div class="hl-img"><img alt="" src="${ph}"/></div><div class="hl-tx"><h2>${isTire ? tr('hl.tires.h', 'Quiet, stable, made for daily driving in Egypt.') : tr('hl.bat.h', 'Starts first time, every time.')}</h2><div class="hl-st">${st.map(([n, u, l]) => { const [a, b] = l.split('|'); return `<div><b><span class="ltr">${n}</span> <small>${u}</small></b><span>${a}${b ? `<em>${b}</em>` : ''}</span></div>`; }).join('')}</div></div></div>`;
}

const revBar = () => vSaved() ? `<div class="vsw"><span>${tr('bb.rev', 'Buy box review')}</span><div class="ptype" role="tablist">${(['a', 'b'] as const).map((k) => `<button type="button" role="tab" aria-selected="${k === ver}" class="${k === ver ? 'on' : ''}" data-ver="${k}">${k === 'a' ? tr('bb.a', 'Version A') : tr('bb.b', 'Version B')}</button>`).join('')}</div></div>` : '';
/** B: compare and save move up next to the brand as small, quiet buttons. */
function toolsB() {
  const inC = compare.get().includes(P.id), w = wish.has(P.id), n = compare.get().length;
  const cmp = hasFit ? `<button type="button" class="tl${inC ? ' on' : ''}" data-cmpb aria-pressed="${inC}"><svg class="ic"><use href="#${inC ? 'i-check' : 'i-plus'}"></use></svg><span>${inC ? `${tr('cmpb.in', 'In compare')} (${n})` : tr('cmpb.add', 'Compare')}</span></button>` : '';
  return `${cmp}<button type="button" class="tl heart2${w ? ' on' : ''}" data-wish aria-pressed="${w}"><svg class="ic"><use href="#i-heart"></use></svg><span>${w ? tr('bb.saved', 'Saved') : tr('bb.save', 'Save')}</span></button>`;
}
const stepper = () => `<div class="qty"><button type="button" data-q="-1" aria-label="−"><svg class="ic"><use href="#i-minus"></use></svg></button><b id="qn">${qty}</b><button type="button" data-q="1" aria-label="+"><svg class="ic"><use href="#i-plus"></use></svg></button></div>`;
/** B: tires pick 1, 2 or 4; the set of 4 replaces the separate "Add 4 tires" button. Other products keep the stepper. */
function qpickB() {
  if (!isTire) return `<div class="qrow"><span>${tr('bb.qty', 'Quantity')}</span>${stepper()}</div>`;
  const other = qOther || ![1, 2, 4].includes(qty);
  const t = (n: number, l: string, en: string) => { const pay = now * (n - Math.floor(n / 4)); const on = !other && qty === n; return `<button type="button" role="radio" aria-checked="${on}" class="qt${on ? ' on' : ''}" data-qset="${n}"><span>${tr(l, en)}</span><b>${money(pay)}</b>${n === 4 ? `<s>${money(now * 4).replace(/<[^>]+>/g, '')}</s><em>${tr('bb.free', '4th one free')}</em>` : ''}</button>`; };
  return `<div class="qpick"><span class="qh">${tr('bb.qh', 'How many tires?')}</span><div class="qts" role="radiogroup">${t(1, 'bb.q1', '1 tire')}${t(2, 'bb.q2', '2 tires')}${t(4, 'bb.q4', '4 tires')}</div>${other ? `<div class="qrow"><span>${tr('bb.qty', 'Quantity')}</span>${stepper()}</div>` : `<button type="button" class="qoth" data-qother>${tr('bb.other', 'Other quantity')}</button>`}</div>`;
}
/** B: one row with one main action, WhatsApp as a quiet link. */
function buyBoxB() {
  const wa = `https://wa.me/?text=${encodeURIComponent(`${P.brand} ${P.name} ${P.spec}`)}`;
  return `<div class="bbrow"><button class="btn btn-out add" type="button" id="addBtn" data-mag${canAdd() ? '' : ' disabled'}><svg class="ic"><use href="#i-cart"></use></svg><span>${tr('pd.add', 'Add to cart')}</span></button><button class="btn btn-brand" type="button" id="buyBtn"${canBuy() ? '' : ' disabled'}>${tr('pd.buy', 'Buy now')}</button></div>
<p class="wal"><svg class="ic"><use href="#i-wa"></use></svg><span>${tr('bb.wa', 'Have a question?')} <a href="${wa}" target="_blank" rel="noopener">${tr('bb.wa2', 'Ask us on WhatsApp')}</a></span></p>`;
}
function render() {
  const catL = tr('pd.' + P.cat, catEn[P.cat]);
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('pd.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><a href="/shop/products/?c=${P.cat}">${catL}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page" class="ltr">${esc(P.brand + ' ' + P.name)}</span>`;
  const tagEn = { best: 'BEST SELLER', rec: 'RECOMMENDED', prem: 'PREMIUM', new: 'NEW' } as const;
  const tag = P.tag ? `<span class="bdg ${P.tag === 'prem' ? 'prem' : P.tag === 'best' ? '' : 'out'}">${tr('tg.' + P.tag, tagEn[P.tag])}</span>` : '';
  const gal = `<div class="gal"><div class="gmain" id="gmain"><div class="bd">${tag}${P.deal ? '<span class="bdg deal ltr">-25%</span>' : ''}</div>${galleryViews.map((v, i) => `<img class="gi ${v}${i === img ? ' on' : ''}" alt="${esc(P.brand + ' ' + P.name)}" src="${P.img}"/>`).join('')}</div><div class="gth">${galleryViews.map((v, i) => `<button type="button" data-img="${i}" class="${i === img ? 'on' : ''}" aria-label="${i + 1}"><img class="${v}" alt="" src="${P.img}"/></button>`).join('')}</div></div>`;
  const lab = `<span class="lab">${esc(P.brand.toUpperCase())} <span>${P.cat === 'tires' ? (isAr() ? 'إطار' : 'TOURING TIRE').replace('TOURING TIRE', '').trim() : ''}</span></span>`;
  const info = isB() ? `<div class="info bb">${revBar()}<div class="labrow">${lab}<div class="tools" id="tools">${toolsB()}</div></div><h1 class="ltr">${esc(P.name)}</h1><span class="spec ${specDir(P)}">${esc(lineSpec(P))}</span>
${facts()}${fitBox()}
<div class="price"><b>${money(unit())}</b>${P.deal ? `<s>${money(P.list).replace(/<[^>]+>/g, '')}</s><span class="sv">${tr('pd.save', 'Save')} ${money(P.list - now)}</span>` : ''}${canTrade ? `<span class="trl${old ? ' on' : ''}">${old ? `${tr('tr.with', 'Price with your old battery')} <b>(−${money(tradeOff(P))})</b>` : tr('tr.without', 'Price without old battery')}</span>` : ''}<small>${tr('pd.inc', 'inc. VAT')}${isTire ? ' · ' + tr('pd.pertire', 'per tire') : ''}${P.deal ? ' · ' + (isAr() ? 'السعر بعد خصم 25%' : 'price already includes the 25% discount') : ''}</small></div>${tradeBox()}
<div id="qpick">${qpickB()}</div>
<div class="tot" id="tot"${showTot() ? '' : ' hidden'}><span>${tr('pd.total', 'Total')} · ${qty}</span><b id="totN">${money(total())}</b></div>
<div id="inst">${instBlock()}</div>${fitCard()}
<div id="stock">${stockBlock()}</div>
<div id="buy">${buyBoxB()}</div>
<div class="fnote" id="fnote">${freeNote()}</div></div>` : `<div class="info">${revBar()}${lab}<h1 class="ltr">${esc(P.name)}</h1><span class="spec ${specDir(P)}">${esc(lineSpec(P))}</span>
${facts()}${fitBox()}
<div class="price"><b>${money(unit())}</b>${P.deal ? `<s>${money(P.list).replace(/<[^>]+>/g, '')}</s><span class="sv">${tr('pd.save', 'Save')} ${money(P.list - now)}</span>` : ''}${canTrade ? `<span class="trl${old ? ' on' : ''}">${old ? `${tr('tr.with', 'Price with your old battery')} <b>(−${money(tradeOff(P))})</b>` : tr('tr.without', 'Price without old battery')}</span>` : ''}<small>${tr('pd.inc', 'inc. VAT')}${isTire ? ' · ' + tr('pd.pertire', 'per tire') : ''}${P.deal ? ' · ' + (isAr() ? 'السعر بعد خصم 25%' : 'price already includes the 25% discount') : ''}</small></div>${tradeBox()}
<div class="tot" id="tot"${qty > 1 ? '' : ' hidden'}><span>${tr('pd.total', 'Total')} · ${qty}</span><b id="totN">${money(total())}</b></div>
${offer()}<div id="inst">${instBlock()}</div>${fitCard()}
<div id="stock">${stockBlock()}</div>
<div id="buy">${buyBox()}</div>
<div class="fnote" id="fnote">${freeNote()}</div></div>`;
  const root = $('#pdp')!; const scroll = scrollY;
  root.innerHTML = `<div class="pd-grid">${gal}${info}</div>`;
  scrollTo(0, scroll);
  const tabs: [string, string, string][] = [['top', 'sn.ov', 'Overview'], ['specs', 'sn.sp', 'Specifications'], ...(isTire ? [['addons', 'sn.ao', 'Add-ons'] as [string, string, string]] : []), ['faq', 'sn.faq', 'FAQ']];
  $('#subnav')!.innerHTML = `<div class="wrap sn-in"><nav aria-label="Sections">${tabs.map(([k, a, b], i) => `<a href="#${k}" data-sn="${k}" class="${i === 0 ? 'on' : ''}">${tr(a, b)}</a>`).join('')}</nav><div class="sn-buy"><span><b>${money(unit())}</b><small>${tr('pd.inc', 'inc. VAT')}</small></span><button type="button" class="ico-add" data-sadd aria-label="${tr('pd.add', 'Add to cart')}" ${canAdd() ? '' : 'disabled'}><svg class="ic"><use href="#i-cart"></use></svg></button></div></div>`;
  $('#hl')!.innerHTML = highlights(); ($('#hl') as HTMLElement).hidden = !hasFit;
  $('#specs')!.innerHTML = `<h2 class="h3">${tr('spx.h', 'The details, at a glance')}</h2><div class="spx-g">${specGroups().map(([t, rows]) => `<div class="spx-c"><h3>${t}</h3>${rows.map(([k, v]) => `<div><span>${k}</span><b>${v}</b></div>`).join('')}</div>`).join('')}</div>${mwCard()}`;
  $('#addons')!.innerHTML = addonsHTML(); ($('#addons') as HTMLElement).hidden = !isTire;
  $('#faq')!.innerHTML = `<div class="faq-in"><div><h2 class="h3">${tr('fq.h', 'Good to know before you buy')}</h2><p>${tr('fq.p', 'Still unsure? Call 19725 or chat with us, we reply in minutes.')}</p></div><div class="faq-l">${faqItems().map(([q, a], i) => `<details class="acc"${i === 0 ? ' open' : ''}><summary>${q}<svg class="ic"><use href="#i-chev"></use></svg></summary><div class="accb">${a}</div></details>`).join('')}</div></div>`;
  const f = fits(P);
  const others = products.filter((x) => x.cat === P.cat && x.id !== P.id).sort((a, b) => Number(fits(b) === true) - Number(fits(a) === true) || a.list - b.list).slice(0, 4);
  $('#rel')!.innerHTML = `<div class="rel-h"><h2 class="h3">${f === null ? tr('pd.rel', 'You might also like') : tr('pd.rel', 'You might also like')}</h2><a class="tlink" href="/shop/products/?c=${P.cat}"><span>${tr('pd.relall', 'Shop all')}</span><svg class="ic flip"><use href="#i-arr"></use></svg></a></div><div class="rel-g">${others.map((x) => cardHTML(x)).join('')}</div>`;
  $$('#rel .rv').forEach((e) => e.classList.add('in'));
  paintSticky(); spy();
  setTitle(`${P.brand} ${P.name} — NACITA AutoCare Shop`, `${P.brand} ${P.name} — متجر ناسيتا أوتو كير`);
}
function paintSticky() {
  $('#sbuy')!.innerHTML = `<div><b>${money(total())}</b><small class="ltr">${esc(P.name)}${qty > 1 ? ' × ' + qty : ''}</small></div><button class="btn btn-brand" type="button" data-sadd ${canAdd() ? '' : 'disabled'}>${tr('pd.add', 'Add to cart')}</button>`;
}
let io: IntersectionObserver | null = null;
function spy() {
  io?.disconnect();
  io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const k = (e.target as HTMLElement).dataset.s!; $$('#subnav [data-sn]').forEach((a) => a.classList.toggle('on', (a as HTMLElement).dataset.sn === k)); } }), { rootMargin: '-35% 0px -55% 0px' });
  [['top', '.pd-grid'], ['specs', '#specs'], ['addons', '#addons'], ['faq', '#faq']].forEach(([k, sel]) => { const el = $(sel) as HTMLElement | null; if (el && !el.hidden) { el.dataset.s = k; io!.observe(el); } });
}

/* installment drawer */
function drawer() {
  let d = $('#instd') as HTMLElement | null;
  if (!d) { d = document.createElement('div'); d.id = 'instd'; d.className = 'idr'; d.hidden = true; document.body.appendChild(d); }
  const set = instFor === 'set', t = set ? now * 3 : total();
  d.innerHTML = `<div class="ibk" data-iclose></div><aside role="dialog" aria-modal="true" aria-label="${tr('in.calc', 'Installment calculator')}"><header><h3>${tr('in.calc', 'Installment calculator')}</h3><button type="button" data-iclose aria-label="Close"><svg class="ic"><use href="#i-x"></use></svg></button></header>
<div class="ibd">${ptypeSeg()}<span class="lab2">${ptype === 'app' ? tr('in.app', 'App') : tr('in.bank', 'Bank')}</span><div class="provs big" role="radiogroup">${provBtns()}</div><small class="tnote">${ptypeNote()}</small>
<span class="lab2">${tr('in.dur', 'Months')}</span><div class="mons wrap6">${[6, 9, 12, 18, 24, 36].map((m) => `<button type="button" class="${m === months ? 'on' : ''}" data-mon="${m}"><span>${m} ${tr('in.mon', 'mo')}</span><b>${money(mo(m, t))}</b></button>`).join('')}</div>
<div class="isum"><div><span>${tr('in.total', 'Total')}${set ? ` · ${tr('in.set', '4 tires')}` : qty > 1 ? ` · ${qty}` : ''}</span><b>${money(t)}</b></div><div><span>${tr('in.permo', 'Monthly')}</span><b>${money(mo(months, t))}</b></div><div><span>${tr('in.dur', 'Months')}</span><b>${months}</b></div></div>
<p class="note2">${tr('in.note', 'This is an estimate before fees. The final plan is set by the provider.')}</p></div>
<footer><button type="button" class="btn btn-brand" data-iclose>${tr('in.use', 'Done')}</button></footer></aside>`;
  return d;
}
function openInst() { const d = drawer(); d.hidden = false; requestAnimationFrame(() => d.classList.add('on')); lockScroll(true); }
function closeInst() { const d = $('#instd') as HTMLElement | null; if (!d) return; d.classList.remove('on'); setTimeout(() => { d.hidden = true; }, 300); lockScroll(false); }
function paintInst() { const el = $('#inst'); if (el) el.innerHTML = instBlock(); const om = $('#omo'); if (om) om.innerHTML = offerMo(); const d = $('#instd') as HTMLElement | null; if (d && !d.hidden) { const was = d.classList.contains('on'); drawer(); if (was) d.classList.add('on'); } }

/* gallery hover zoom */
document.addEventListener('mousemove', (e) => {
  const g = (e.target as Element).closest<HTMLElement>('#gmain'); if (!g || !matchMedia('(hover:hover)').matches) return;
  const im = $('.gi.on', g) as HTMLElement | null; if (!im) return; const r = g.getBoundingClientRect();
  im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; g.classList.add('zoom');
});
document.addEventListener('mouseout', (e) => { const g = (e.target as Element).closest('#gmain'); if (g && !(e.relatedTarget as Element | null)?.closest?.('#gmain')) g.classList.remove('zoom'); });
function added(src: Element | null, msg = tr('added', 'Added to cart')) { import('./motion').then(({ fly }) => fly(src, $('#cart'))); const c = $('#cart')!; c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 320); say(msg, { href: '/shop/cart/', label: tr('view', 'View cart') }); }
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const th = t.closest<HTMLElement>('[data-img]'); if (th) { img = +th.dataset.img!; $$('.gi').forEach((x, i) => x.classList.toggle('on', i === img)); $$('.gth button').forEach((x, i) => x.classList.toggle('on', i === img)); return; }
  const q = t.closest<HTMLElement>('[data-q]'); if (q) { qty = Math.max(1, Math.min(12, qty + +q.dataset.q!)); softUpdate(); return; }
  if (t.closest('[data-act=chcar]')) { openCar(); return; }
  const bp = t.closest<HTMLElement>('[data-bpick]'); if (bp) { pickBranch(+bp.dataset.bpick!); return; }
  const vb = t.closest<HTMLElement>('[data-ver]'); if (vb) { const v = vb.dataset.ver as 'a' | 'b'; if (v !== ver) { ver = v; try { localStorage.setItem(VK, v); } catch { /* ignore */ } render(); } return; }
  const qs = t.closest<HTMLElement>('[data-qset]'); if (qs) { qty = +qs.dataset.qset!; qOther = false; softUpdate(); return; }
  if (t.closest('[data-qother]')) { qOther = true; softUpdate(); return; }
  if (t.closest('[data-four]')) { cart.add(P.id, 4); added($('.gi.on')); return; }
  if (t.closest('#addBtn') || t.closest('[data-sadd]')) { if (!canAdd()) return; cart.add(P.id, qty, canTrade ? old : undefined); added($('.gi.on')); return; }
  if (t.closest('[data-sosnow]')) { openSos({ svc: isTire ? 'fitting' : 'battery', product: { id: P.id, qty: isTire ? Math.max(qty, 1) : 1, name: lineName(P) } }); return; }
  if (t.closest('#buyBtn')) { if (!canBuy()) return; cart.add(P.id, qty, canTrade ? old : undefined); location.href = '/shop/cart/'; return; }
  if (t.closest('[data-cmpb]')) { if (!compare.toggle(P.id)) say(tr('cmp.max', 'You can compare up to 4 products')); return; }
  const wb = t.closest<HTMLElement>('[data-wish]'); if (wb) { const on = wish.toggle(P.id); wb.classList.toggle('on', on); wb.setAttribute('aria-pressed', String(on)); if (isB()) $('#tools')!.innerHTML = toolsB(); say(on ? tr('wish.on', 'Saved to your wishlist') : tr('wish.off', 'Removed from your wishlist')); return; }
  const pv = t.closest<HTMLElement>('[data-prov]'); if (pv) { prov = +pv.dataset.prov!; paintInst(); return; }
  const mn = t.closest<HTMLElement>('[data-mon]'); if (mn) { months = +mn.dataset.mon!; paintInst(); return; }
  const pt = t.closest<HTMLElement>('[data-ptype]'); if (pt) { const v = pt.dataset.ptype as 'app' | 'bank'; if (v !== ptype) { ptype = v; prov = 0; paintInst(); } return; }
  const od = t.closest<HTMLElement>('[data-instd]'); if (od) { instFor = od.dataset.instd === 'set' ? 'set' : 'qty'; openInst(); return; }
  if (t.closest('[data-iclose]')) { closeInst(); return; }
  const at = t.closest<HTMLElement>('[data-ao]'); if (at) { addTab = at.dataset.ao!; $('#addons')!.innerHTML = addonsHTML(); if (!reduce) gsap.from('#addons .aoc', { y: 18, opacity: 0, duration: 0.5, ease: 'expo.out', stagger: 0.05 }); return; }
  const aa = t.closest<HTMLElement>('[data-ao-add]'); if (aa) { cart.add(aa.dataset.aoAdd!, 1); added(aa.closest('.aoc')?.querySelector('img') ?? null, tr('ao.added', 'Added to cart')); return; }
  if (t.closest('[data-bundle]')) { cart.add(P.id, 4); cart.add('svc-alignment-free', 1); added($('#addons .bun img')); return; }
  const sn = t.closest<HTMLAnchorElement>('[data-sn]'); if (sn) { e.preventDefault(); const k = sn.dataset.sn!; scrollToEl(k === 'top' ? 0 : $('#' + k)!, -90); return; }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeInst(); });
addEventListener('oldbatchange', (e) => { if (!canTrade || (e as CustomEvent<string>).detail !== P.id || old === oldBat.get(P.id)) return; old = oldBat.get(P.id); render(); });
/** quantity change: update numbers without rebuilding the gallery (keeps zoom/scroll steady) */
function softUpdate() {
  if (isB()) $('#qpick')!.innerHTML = qpickB();
  const qn = $('#qn'); if (qn) qn.textContent = String(qty);
  const tot = $('#tot') as HTMLElement; tot.hidden = !showTot(); tot.firstElementChild!.textContent = `${tr('pd.total', 'Total')} · ${qty}`;
  countTo($('#totN')!, total(), (v) => money(v));
  paintInst();
  $('#fnote')!.innerHTML = freeNote();
  paintSticky();
}
addEventListener('carchange', render); addEventListener('branchchange', render); onLang(render);
addEventListener('comparechange', () => { if (isB()) { const tl = $('#tools'); if (tl) tl.innerHTML = toolsB(); return; } const b = $('#buy'); if (b) b.innerHTML = buyBox(); });
void addToCart; void num;
document.body.classList.add('is-pdp');
boot();
render();
reveal('#specs,.aoc,.faq-in,.rel-h');
