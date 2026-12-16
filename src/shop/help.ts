import './cart.css';
import './help.css';
import { $, $$, boot, reg, tr, esc, gsap, onLang, setTitle, openCar } from './shell';
import { reduce, scrollToEl } from './motion';

reg({
  'hl.home': 'الرئيسية', 'hl.crumb': 'المساعدة', 'hl.h': 'إزاي نقدر نساعدك؟',
  'hl.size': 'مقاس الإطار', 'hl.track': 'تتبّع الطلب', 'hl.ship': 'الشحن والتوصيل', 'hl.ret': 'الاسترجاع والضمان', 'hl.terms': 'الشروط والأحكام', 'hl.priv': 'الخصوصية', 'hl.contact': 'تواصل معنا',
  'hl.size.p': 'المقاس مكتوب على جنب الإطار، وغالبًا على ملصق في باب السواق كمان. اضغط على أي جزء تحت وشوف معناه.',
  'hl.w': 'العرض بالمللي', 'hl.w.p': 'عرض الإطار من جنب لجنب، بالمللي متر. هنا 205 مم.', 'hl.r': 'النسبة', 'hl.r.p': 'ارتفاع جنب الإطار كنسبة من العرض. هنا 55%، يعني الجنب أقل بشوية من نص العرض.',
  'hl.t': 'النوع', 'hl.t.p': 'حرف R معناه إطار راديال، وده النوع الشائع في كل السيارات الملاكي.', 'hl.d': 'قطر الجنط', 'hl.d.p': 'قطر الجنط بالبوصة. هنا 16 بوصة.', 'hl.l': 'مؤشر الحمولة', 'hl.l.p': 'رقم بيدل على أقصى وزن يتحمله الإطار. هنا 91.', 'hl.s': 'رمز السرعة', 'hl.s.p': 'حرف بيدل على أقصى سرعة مسموحة للإطار. هنا V.',
  'hl.find': 'دور على إطارات لعربيتي', 'hl.bysize': 'ابحث بالمقاس', 'hl.addcar': 'أضف سيارتي',
  'hl.track.p': 'اكتب رقم الطلب والموبايل اللي سجّلت بيه.', 'hl.order': 'رقم الطلب', 'hl.phone': 'رقم الموبايل', 'hl.check': 'تتبّع', 'hl.err': 'اتأكد من رقم الطلب (زي NA-123456) ورقم الموبايل.',
  'hl.st1': 'تم استلام الطلب', 'hl.st2': 'تم تأكيد الموعد', 'hl.st3': 'جاهز للتركيب', 'hl.st4': 'تم التركيب', 'hl.demo': 'مثال توضيحي لحالة الطلب.',
  'hl.draft': 'نص مبدئي للنموذج التجريبي. الصياغة النهائية بتيجي من ناسيتا.',
  'hl.ship.1': 'بنوصّل لعنوانك أو بنجهّز الطلب في الفرع اللي تختاره.', 'hl.ship.2': 'رسوم التوصيل والتركيب بتظهر قبل ما تأكد الطلب.', 'hl.ship.3': 'في الورشة المتنقلة بتختار فترة الوصول بنفسك وإنت بتطلب.',
  'hl.ret.1': 'الضمان بيغطي عيوب التصنيع حسب المدة المكتوبة على كل منتج.', 'hl.ret.2': 'تقدر ترجّع المنتج قبل التركيب بشروط الحالة والتغليف الأصلي.', 'hl.ret.3': 'لأي استفسار، كلّمنا على 19725 ونتصرف.',
  'hl.terms.1': 'الأسعار شاملة ضريبة القيمة المضافة وبتتأكد وقت الدفع.', 'hl.terms.2': 'العروض ليها مدة، وممكن تتغير من غير إشعار مسبق.', 'hl.terms.3': 'التركيب بيتم بعد فحص المركبة، وممكن يتأجل لو في مشكلة سلامة.',
  'hl.priv.1': 'بنجمع بياناتك الضرورية بس عشان نأكد الطلب والموعد.', 'hl.priv.2': 'مبنشاركش بياناتك مع أي طرف خارجي إلا اللي محتاجه لتنفيذ الطلب.', 'hl.priv.3': 'تقدر تطلب تعديل بياناتك أو مسحها في أي وقت.',
  'hl.u.mm': 'مم', 'hl.u.in': 'بوصة', 'hl.c.call': 'اتصل', 'hl.c.wa': 'واتساب', 'hl.c.mail': 'إيميل',
});

const parts: [string, string, string, string][] = [['205', 'hl.w', 'Width in mm', 'Tire width from sidewall to sidewall, in millimetres. Here 205 mm.'], ['55', 'hl.r', 'Aspect ratio', 'Sidewall height as a percentage of the width. Here 55%, so the sidewall is a little over half the width.'], ['R', 'hl.t', 'Construction', 'R means radial, the standard build for passenger cars.'], ['16', 'hl.d', 'Rim diameter', 'The wheel diameter in inches. Here 16 inches.'], ['91', 'hl.l', 'Load index', 'A number for the maximum weight the tire can carry. Here 91.'], ['V', 'hl.s', 'Speed rating', 'A letter for the maximum speed the tire is rated for. Here V.']];
const en: Record<string, string> = { 'hl.w.p': parts[0][3], 'hl.r.p': parts[1][3], 'hl.t.p': parts[2][3], 'hl.d.p': parts[3][3], 'hl.l.p': parts[4][3], 'hl.s.p': parts[5][3] };
const secs: [string, string, string][] = [['size', 'hl.size', 'Tire size'], ['track', 'hl.track', 'Track order'], ['ship', 'hl.ship', 'Shipping & delivery'], ['returns', 'hl.ret', 'Returns & warranty'], ['terms', 'hl.terms', 'Terms'], ['privacy', 'hl.priv', 'Privacy'], ['contact', 'hl.contact', 'Contact']];
const enT: Record<string, string[]> = {
  ship: ['We deliver to your address or prepare the order at the branch you choose.', 'Delivery and fitting fees are shown before you confirm the order.', 'With the Mobile Workshop, you pick the arrival window yourself when you order.'],
  returns: ['Warranty covers manufacturing defects for the period shown on each product.', 'You can return a product before fitting, in its original condition and packaging.', 'For any question, call 19725 and we will sort it out.'],
  terms: ['Prices include VAT and are confirmed at payment.', 'Offers run for a limited time and can change without notice.', 'Fitting happens after a vehicle check and can be postponed for safety reasons.'],
  privacy: ['We collect only what we need to confirm your order and appointment.', 'We do not share your data except what is needed to complete the order.', 'You can ask us to correct or delete your data at any time.'],
};
// scroll so the section title sits under the sticky header; the clicked tab stays marked until the reader scrolls by hand
let lockId = '';
function mark(id: string) { $$('#hnav a').forEach((l) => l.classList.toggle('on', l.dataset.s === id)); }
function goSec(el: HTMLElement) { lockId = el.id; mark(el.id); const y = el.getBoundingClientRect().top + scrollY - 150; scrollToEl(Math.max(0, y), 0); }
let pick = 0, track: 'idle' | 'bad' | 'ok' = 'idle';
function render() {
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('hl.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('hl.crumb', 'Help')}</span>`;
  setTitle('Help — NACITA AutoCare', 'المساعدة — ناسيتا أوتو كير');
  $('#hnav')!.innerHTML = `<b>${tr('hl.h', 'How can we help?')}</b>${secs.map(([id, k, e]) => `<a href="#${id}" data-s="${id}">${tr(k, e)}</a>`).join('')}`;
  const pt = parts[pick];
  const size = `<section id="size" class="hs-sec"><h2 class="h3">${tr('hl.size', 'Tire size')}</h2><p class="lead2">${tr('hl.size.p', 'The size is printed on the side of the tire, and usually on a sticker in the driver door frame too. Tap any part below to see what it means.')}</p>
<div class="szd" dir="ltr"><div class="sz">${parts.map((p, i) => `<button type="button" class="${i === pick ? 'on' : ''}" data-part="${i}"><b>${p[0]}</b><small>${[tr('hl.u.mm', 'mm'), '%', '', tr('hl.u.in', 'in'), '', ''][i]}</small></button>${i === 1 ? '<i>/</i>' : ''}`).join('')}</div></div>
<div class="pexp"><b>${tr(pt[1], pt[2])}</b><p>${tr(pt[1] + '.p', en[pt[1] + '.p'])}</p></div><div class="ctas"><button class="btn btn-brand" type="button" data-act="chcar"><svg class="ic"><use href="#i-car"></use></svg>${tr('hl.find', 'Find tires for my car')}</button><a class="btn btn-out" href="/shop/products/?c=tires">${tr('hl.bysize', 'Search by size')}</a></div></section>`;
  const steps = ['hl.st1', 'hl.st2', 'hl.st3', 'hl.st4'], se = ['Order received', 'Appointment confirmed', 'Ready for fitting', 'Fitted'];
  const tr2 = `<section id="track" class="hs-sec"><h2 class="h3">${tr('hl.track', 'Track your order')}</h2><p class="lead2">${tr('hl.track.p', 'Enter your order number and the mobile number you used.')}</p><form class="tf" id="tf"><label class="fd${track === 'bad' ? ' bad' : ''}"><span>${tr('hl.order', 'Order number')}</span><input name="o" placeholder="NA-123456" dir="ltr" autocomplete="off"/></label><label class="fd${track === 'bad' ? ' bad' : ''}"><span>${tr('hl.phone', 'Mobile number')}</span><input name="p" placeholder="01XXXXXXXXX" dir="ltr" inputmode="tel" autocomplete="tel"/></label><button class="btn btn-dark" type="submit">${tr('hl.check', 'Track')}</button></form>${track === 'bad' ? `<em class="er">${tr('hl.err', 'Check the order number (like NA-123456) and the mobile number.')}</em>` : ''}${track === 'ok' ? `<ol class="tl">${steps.map((k, i) => `<li class="${i < 2 ? 'dn' : i === 2 ? 'on' : ''}"><i>${i < 2 ? '<svg class="ic"><use href="#i-check"></use></svg>' : i + 1}</i><span>${tr(k, se[i])}</span></li>`).join('')}</ol><p class="note3">${tr('hl.demo', 'Illustrative status for the demo.')}</p>` : ''}</section>`;
  const list = (id: string, k: string, e: string, key: string) => `<section id="${id}" class="hs-sec"><h2 class="h3">${tr(k, e)}</h2><ul class="pl">${enT[key].map((t, i) => `<li>${tr(`hl.${key === 'returns' ? 'ret' : key === 'privacy' ? 'priv' : key}.${i + 1}`, t)}</li>`).join('')}</ul><p class="note3">${tr('hl.draft', 'Draft text for the prototype. Final wording comes from NACITA.')}</p></section>`;
  const contact = `<section id="contact" class="hs-sec"><h2 class="h3">${tr('hl.contact', 'Contact us')}</h2><div class="cg"><a class="cc" href="tel:19725"><svg class="ic"><use href="#i-phone"></use></svg><span><small>${tr('hl.c.call', 'Call')}</small><b class="ltr">19725</b></span></a><a class="cc" href="https://wa.me/" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"></use></svg><span><small>${tr('hl.c.wa', 'WhatsApp')}</small><b>19725</b></span></a><a class="cc" href="mailto:info@nacitaautocare.com"><svg class="ic"><use href="#i-mail"></use></svg><span><small>${tr('hl.c.mail', 'Email')}</small><b class="ltr cc-em">info@nacitaautocare.com</b></span></a></div></section>`;
  $('#hbody')!.innerHTML = size + tr2 + list('ship', 'hl.ship', 'Shipping & delivery', 'ship') + list('returns', 'hl.ret', 'Returns & warranty', 'returns') + list('terms', 'hl.terms', 'Terms', 'terms') + list('privacy', 'hl.priv', 'Privacy', 'privacy') + contact;
  spy();
}
let spyOn = false;
function spy() {
  mark(lockId || 'size');
  if (spyOn) return; spyOn = true;
  const pick = () => {
    if (lockId) return;
    const list = $$<HTMLElement>('.hs-sec'); if (!list.length) return;
    let cur = list[0].id;
    list.forEach((s) => { if (s.getBoundingClientRect().top <= 220) cur = s.id; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = list[list.length - 1].id;
    mark(cur);
  };
  addEventListener('scroll', pick, { passive: true });
  ['wheel', 'touchmove', 'keydown'].forEach((ev) => addEventListener(ev, () => { lockId = ''; }, { passive: true }));
}
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const p = t.closest<HTMLElement>('[data-part]'); if (p) { pick = +p.dataset.part!; $$('[data-part]').forEach((x, i) => x.classList.toggle('on', i === pick)); const b = $('.pexp')!; b.innerHTML = `<b>${tr(parts[pick][1], parts[pick][2])}</b><p>${tr(parts[pick][1] + '.p', en[parts[pick][1] + '.p'])}</p>`; if (!reduce) gsap.from(b.children, { y: 10, opacity: 0, duration: 0.5, ease: 'expo.out', stagger: 0.05 }); return; }
  if (t.closest('[data-act=chcar]')) openCar();
  const a = t.closest<HTMLAnchorElement>('#hnav a'); if (a) { e.preventDefault(); e.stopImmediatePropagation(); goSec($("#" + a.dataset.s!)!); history.replaceState(null, '', '#' + a.dataset.s); }
});
document.addEventListener('submit', (e) => {
  const f = e.target as HTMLFormElement; if (f.id !== 'tf') return; e.preventDefault();
  const o = (f.elements.namedItem('o') as HTMLInputElement).value.trim().toUpperCase(), ph = (f.elements.namedItem('p') as HTMLInputElement).value.replace(/\s|-/g, '');
  track = /^NA-\d{6}$/.test(o) && /^(\+?20|0)?1[0125]\d{8}$/.test(ph) ? 'ok' : 'bad'; render(); $('#track')?.scrollIntoView({ block: 'center' });
});
onLang(render); void esc;
boot();
render();
if (location.hash) setTimeout(() => { const t = $(location.hash); if (t) goSec(t); }, 400);
