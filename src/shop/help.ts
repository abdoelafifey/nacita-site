import './cart.css';
import './help.css';
import { $, $$, boot, reg, tr, gsap, onLang, setTitle, openCar, isAr } from './shell';
import { reduce, scrollToEl } from './motion';

reg({
  'hl.home': 'الرئيسية', 'hl.crumb': 'المساعدة', 'hl.h': 'إزاي نقدر نساعدك؟',
  'hl.sub': 'دوّر على سؤالك أو اختار موضوع من تحت.', 'hl.ph': 'ابحث عن سؤال، زي “مقاس الإطار”',
  'hl.chip1': 'إيه معنى <bdi dir="ltr">205/55 R16</bdi>؟', 'hl.chip2': 'تتبّع طلبي', 'hl.chip3': 'الاسترجاع والضمان',
  'hl.size': 'مقاس الإطار', 'hl.track': 'تتبّع الطلب', 'hl.ship': 'الشحن والتوصيل', 'hl.ret': 'الاسترجاع والضمان', 'hl.terms': 'الشروط والأحكام', 'hl.priv': 'الخصوصية', 'hl.contact': 'تواصل معنا', 'hl.book': 'احجز خدمة',
  'hl.d.size': 'اقرا الأرقام اللي على إطارك', 'hl.d.track': 'شوف طلبك وصل فين', 'hl.d.ship': 'التوصيل والتركيب والرسوم', 'hl.d.ret': 'الضمان والاسترجاع', 'hl.d.book': 'اختار الخدمة والموعد', 'hl.d.contact': 'واتساب أو اتصال أو إيميل',
  'hl.size.p': 'المقاس مكتوب على جنب الإطار، وغالبًا على ملصق في باب السواق كمان. اضغط على أي جزء تحت وشوف معناه.',
  'hl.w': 'العرض بالمللي', 'hl.w.p': 'عرض الإطار من جنب لجنب، بالمللي متر. هنا 205 مم.', 'hl.r': 'النسبة', 'hl.r.p': 'ارتفاع جنب الإطار كنسبة من العرض. هنا 55%، يعني الجنب أقل بشوية من نص العرض.',
  'hl.t': 'النوع', 'hl.t.p': 'حرف R معناه إطار راديال، وده النوع الشائع في كل السيارات الملاكي.', 'hl.d': 'قطر الجنط', 'hl.d.p': 'قطر الجنط بالبوصة. هنا 16 بوصة.', 'hl.l': 'مؤشر الحمولة', 'hl.l.p': 'رقم بيدل على أقصى وزن يتحمله الإطار. هنا 91.', 'hl.s': 'رمز السرعة', 'hl.s.p': 'حرف بيدل على أقصى سرعة مسموحة للإطار. هنا V.',
  'hl.find': 'دور على إطارات لعربيتي', 'hl.bysize': 'ابحث بالمقاس', 'hl.addcar': 'أضف سيارتي',
  'hl.where': 'فين ألاقي المقاس؟',
  'hl.f1': 'على جنب الإطار', 'hl.f1.p': 'دوّر على كود زي <bdi dir="ltr">205/55 R16 91V</bdi> مكتوب على الجنب.',
  'hl.f2': 'في باب السواق', 'hl.f2.p': 'في ملصق جوه إطار الباب بيكتب المقاسات اللي العربية جاية بيها.',
  'hl.f3': 'في كتيّب العربية', 'hl.f3.p': 'الكتيّب بيذكر كل المقاسات اللي عربيتك بتقبلها.',
  'hl.wa.h': 'ابعتلنا صورة الإطار على واتساب ونساعدك', 'hl.wa.p': 'مش لازم تقرا الأرقام. إحنا هنلاقيلك المقاس المناسب.', 'hl.wa.b': 'ابعت صورة على واتساب',
  'hl.wa.msg': 'أهلًا ناسيتا، دي صورة إطار عربيتي. تساعدوني ألاقي المقاس المناسب؟',
  'hl.faq': 'أسئلة شائعة',
  'hl.q.s1': 'ينفع أركّب مقاس مختلف عن اللي على عربيتي؟', 'hl.a.s1': 'الأفضل تلتزم بالمقاس الموصى بيه لعربيتك. لو عايز تغيّره، ابعتلنا المقاس أو صورة الإطار وفريقنا يقولك إيه الآمن.',
  'hl.q.s2': 'مقاس الإطار الأمامي والخلفي واحد؟', 'hl.a.s2': 'في أغلب العربيات آه. بعض العربيات مقاس الأمامي غير الخلفي، فاتأكد من كل إطار.',
  'hl.q.s3': 'مش قادر أقرا المقاس، أعمل إيه؟', 'hl.a.s3': 'ابعتلنا صورة على واتساب ونقرا المقاس معاك.',
  'hl.q.s4': 'لازم أغيّر الإطارات الأربعة مرة واحدة؟', 'hl.a.s4': 'مش دايمًا، بس الإطارين على نفس المحور لازم يتطابقوا في المقاس والماركة. فريقنا بينصحك بعد فحص سريع.',
  'hl.q.t1': 'مش لاقي رقم الطلب', 'hl.a.t1': 'الرقم (زي NA-123456) بيوصلك برسالة وإيميل بعد تأكيد الطلب. لو مش لاقيه، كلّمنا على 19725.',
  'hl.q.t2': 'ينفع أغيّر موعدي؟', 'hl.a.t2': 'أيوه، كلّمنا على 19725 أو ابعتلنا على واتساب ومعاك رقم الطلب.',
  'hl.q.h1': 'التوصيل بيتم إزاي؟', 'hl.q.h2': 'إيه رسوم التوصيل والتركيب؟', 'hl.q.h3': 'أقدر أختار ميعاد وصول الورشة المتنقلة؟',
  'hl.q.r1': 'الضمان بيغطي إيه؟', 'hl.q.r2': 'أقدر أرجّع المنتج؟', 'hl.q.r3': 'أسأل مين لو عندي مشكلة؟',
  'hl.kw.size': 'عرض نسبة جنط حمولة سرعة إطار كاوتش مقاس', 'hl.kw.track': 'طلب رقم حالة موعد', 'hl.kw.ship': 'شحن توصيل رسوم', 'hl.kw.returns': 'ضمان استرجاع ارجاع', 'hl.kw.terms': 'شروط احكام اسعار ضريبة', 'hl.kw.privacy': 'خصوصية بيانات',
  'hl.nores': 'مفيش نتايج لـ', 'hl.nores2': 'ابعتلنا على واتساب ونرد عليك.',
  'hl.track.p': 'اكتب رقم الطلب والموبايل اللي سجّلت بيه.', 'hl.order': 'رقم الطلب', 'hl.phone': 'رقم الموبايل', 'hl.check': 'تتبّع', 'hl.err': 'اتأكد من رقم الطلب (زي NA-123456) ورقم الموبايل.',
  'hl.st1': 'تم استلام الطلب', 'hl.st2': 'تم تأكيد الموعد', 'hl.st3': 'جاهز للتركيب', 'hl.st4': 'تم التركيب', 'hl.demo': 'مثال توضيحي لحالة الطلب.',
  'hl.ship.1': 'بنوصّل لعنوانك أو بنجهّز الطلب في الفرع اللي تختاره.', 'hl.ship.2': 'رسوم التوصيل والتركيب بتظهر قبل ما تأكد الطلب.', 'hl.ship.3': 'في الورشة المتنقلة بتختار فترة الوصول بنفسك وإنت بتطلب.',
  'hl.ret.1': 'الضمان بيغطي عيوب التصنيع حسب المدة المكتوبة على كل منتج.', 'hl.ret.2': 'تقدر ترجّع المنتج قبل التركيب بشروط الحالة والتغليف الأصلي.', 'hl.ret.3': 'لأي استفسار، كلّمنا على 19725 ونتصرف.',
  'hl.terms.1': 'الأسعار شاملة ضريبة القيمة المضافة وبتتأكد وقت الدفع.', 'hl.terms.2': 'العروض ليها مدة، وممكن تتغير من غير إشعار مسبق.', 'hl.terms.3': 'التركيب بيتم بعد فحص المركبة، وممكن يتأجل لو في مشكلة سلامة.',
  'hl.priv.1': 'بنجمع بياناتك الضرورية بس عشان نأكد الطلب والموعد.', 'hl.priv.2': 'مبنشاركش بياناتك مع أي طرف خارجي إلا اللي محتاجه لتنفيذ الطلب.', 'hl.priv.3': 'تقدر تطلب تعديل بياناتك أو مسحها في أي وقت.',
  'hl.u.mm': 'مم', 'hl.u.in': 'بوصة', 'hl.c.call': 'اتصل', 'hl.c.wa': 'واتساب', 'hl.c.mail': 'إيميل',
  'hl.more': 'لسه محتاج مساعدة؟', 'hl.more.p': 'واتساب أسرع طريقة توصلنا بيها.', 'hl.fast': 'الأسرع',
});

type Topic = 'size' | 'track' | 'ship' | 'returns' | 'terms' | 'privacy';
const parts: [string, string, string, string][] = [['205', 'hl.w', 'Width in mm', 'Tire width from sidewall to sidewall, in millimetres. Here 205 mm.'], ['55', 'hl.r', 'Aspect ratio', 'Sidewall height as a percentage of the width. Here 55%, so the sidewall is a little over half the width.'], ['R', 'hl.t', 'Construction', 'R means radial, the standard build for passenger cars.'], ['16', 'hl.d', 'Rim diameter', 'The wheel diameter in inches. Here 16 inches.'], ['91', 'hl.l', 'Load index', 'A number for the maximum weight the tire can carry. Here 91.'], ['V', 'hl.s', 'Speed rating', 'A letter for the maximum speed the tire is rated for. Here V.']];
const en: Record<string, string> = { 'hl.w.p': parts[0][3], 'hl.r.p': parts[1][3], 'hl.t.p': parts[2][3], 'hl.d.p': parts[3][3], 'hl.l.p': parts[4][3], 'hl.s.p': parts[5][3] };
const enT: Record<string, string[]> = {
  ship: ['We deliver to your address or prepare the order at the branch you choose.', 'Delivery and fitting fees are shown before you confirm the order.', 'With the Mobile Workshop, you pick the arrival window yourself when you order.'],
  returns: ['Warranty covers manufacturing defects for the period shown on each product.', 'You can return a product before fitting, in its original condition and packaging.', 'For any question, call 19725 and we will sort it out.'],
  terms: ['Prices include VAT and are confirmed at payment.', 'Offers run for a limited time and can change without notice.', 'Fitting happens after a vehicle check and can be postponed for safety reasons.'],
  privacy: ['We collect only what we need to confirm your order and appointment.', 'We do not share your data except what is needed to complete the order.', 'You can ask us to correct or delete your data at any time.'],
};
const keyOf: Record<string, string> = { ship: 'ship', returns: 'ret', terms: 'terms', privacy: 'priv' };
// topic -> [title key, title EN, keyword key, keyword EN]
const TT: Record<Topic, [string, string, string, string]> = {
  size: ['hl.size', 'Tire size', 'hl.kw.size', 'width ratio rim load speed rating tyre 205 55 r16'], track: ['hl.track', 'Track your order', 'hl.kw.track', 'order number status appointment'],
  ship: ['hl.ship', 'Shipping & delivery', 'hl.kw.ship', 'shipping delivery fees'], returns: ['hl.ret', 'Returns & warranty', 'hl.kw.returns', 'warranty return refund'],
  terms: ['hl.terms', 'Terms', 'hl.kw.terms', 'terms conditions prices vat'], privacy: ['hl.priv', 'Privacy', 'hl.kw.privacy', 'privacy data'],
};
type Faq = { id: string; t: Topic; q: string; a: string };
const faqs = (): Faq[] => {
  const x = (id: string, t: Topic, q: string, a: string): Faq => ({ id, t, q: tr('hl.q.' + id, q), a: tr('hl.a.' + id, a) });
  const L = (id: string, t: Topic, q: string, k: string, i: number): Faq => ({ id, t, q: tr('hl.q.' + id, q), a: tr(`hl.${k}.${i + 1}`, enT[t][i]) });
  return [
    x('s1', 'size', 'Can I fit a different size than the one on my car?', 'It is best to stay with the size recommended for your car. If you want to change it, send us the size or a photo of the tire and our team will tell you what is safe.'),
    x('s2', 'size', 'Are the front and rear tire sizes the same?', 'On most cars, yes. Some cars have different sizes front and rear, so check each tire.'),
    x('s3', 'size', 'I cannot read the size. What do I do?', 'Send us a photo on WhatsApp and we will read it for you.'),
    x('s4', 'size', 'Do I need to change all four tires together?', 'Not always, but the two tires on the same axle should match in size and brand. Our team can advise after a quick check.'),
    x('t1', 'track', 'I cannot find my order number', 'The number (like NA-123456) is sent to you by message and email after you confirm the order. If you cannot find it, call 19725.'),
    x('t2', 'track', 'Can I change my appointment?', 'Yes. Call 19725 or message us on WhatsApp with your order number.'),
    L('h1', 'ship', 'How does delivery work?', 'ship', 0), L('h2', 'ship', 'What are the delivery and fitting fees?', 'ship', 1), L('h3', 'ship', 'Can I choose when the Mobile Workshop arrives?', 'ship', 2),
    L('r1', 'returns', 'What does the warranty cover?', 'ret', 0), L('r2', 'returns', 'Can I return a product?', 'ret', 1), L('r3', 'returns', 'Who do I ask if I have a problem?', 'ret', 2),
  ];
};
const waUrl = () => 'https://wa.me/?text=' + encodeURIComponent(tr('hl.wa.msg', 'Hi NACITA, this is a photo of my tire. Can you help me find the right size?'));
const ic = (n: string, c = '') => `<svg class="ic${c ? ' ' + c : ''}"><use href="#i-${n}"></use></svg>`;
const nz = (s: string) => s.toLowerCase().replace(/[ً-ْ]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
const toY = (el: Element, off = 140) => scrollToEl(Math.max(0, el.getBoundingClientRect().top + scrollY - off), 0);

let topic: Topic = 'size', pick = 0, track: 'idle' | 'bad' | 'ok' = 'idle';
const hashTopic = (): Topic | '' => { const h = location.hash.slice(1); return (h in TT ? h : '') as Topic | ''; };

function heroHTML() {
  return `<section class="hh"><h1>${tr('hl.h', 'How can we help?')}</h1><p>${tr('hl.sub', 'Search for a question or pick a topic below.')}</p>
<div class="hsb"><label class="hsi">${ic('search')}<input id="hq" type="search" autocomplete="off" enterkeyhint="search" placeholder="${tr('hl.ph', 'Search for a question, like “tire size”')}" aria-label="${tr('hl.ph', 'Search')}"/></label><div class="hres" id="hres" hidden></div></div>
<div class="hch"><button type="button" data-go="size">${tr('hl.chip1', 'What does 205/55 R16 mean?')}</button><button type="button" data-go="track">${tr('hl.chip2', 'Track my order')}</button><button type="button" data-go="returns">${tr('hl.chip3', 'Returns & warranty')}</button></div></section>`;
}
function cardsHTML() {
  const c = (id: string, ico: string, k: string, e: string, dk: string, de: string, extra = '') => `<${id === 'book' ? 'a href="/shop/book/"' : 'button type="button"'} class="tc${topic === id ? ' on' : ''}" data-go="${id}"${topic === id ? ' aria-pressed="true"' : ''}>${extra}<span class="tci">${ic(ico)}</span><span class="tct"><b>${tr(k, e)}</b><small>${tr(dk, de)}</small></span>${id === 'book' || id === 'contact' ? ic(id === 'book' ? 'arr' : 'chev', id === 'book' ? 'flip tca' : 'tca') : ''}</${id === 'book' ? 'a' : 'button'}>`;
  return `<div class="tcs">${c('size', 'tire', 'hl.size', 'Tire size', 'hl.d.size', 'Read the numbers on your tire')}${c('track', 'truck', 'hl.track', 'Track order', 'hl.d.track', 'See where your order is')}${c('ship', 'van', 'hl.ship', 'Shipping & delivery', 'hl.d.ship', 'Delivery, fitting and fees')}${c('returns', 'swap', 'hl.ret', 'Returns & warranty', 'hl.d.ret', 'Warranty and returns')}${c('book', 'cal', 'hl.book', 'Book a service', 'hl.d.book', 'Pick a service and a time')}${c('contact', 'chat', 'hl.contact', 'Contact us', 'hl.d.contact', 'WhatsApp, call or email')}</div>
<p class="hlg"><button type="button" data-go="terms" class="${topic === 'terms' ? 'on' : ''}">${tr('hl.terms', 'Terms')}</button><i></i><button type="button" data-go="privacy" class="${topic === 'privacy' ? 'on' : ''}">${tr('hl.priv', 'Privacy')}</button></p>`;
}
function faqHTML(t: Topic) {
  const l = faqs().filter((f) => f.t === t); if (!l.length) return '';
  return `<div class="hqs"><h3>${tr('hl.faq', 'Common questions')}</h3>${l.map((f) => `<details class="hq" id="q-${f.id}"><summary>${f.q}${ic('chev')}</summary><div class="hqa">${f.a}</div></details>`).join('')}</div>`;
}
function sizeHTML() {
  const pt = parts[pick];
  return `<p class="lead2">${tr('hl.size.p', 'The size is printed on the side of the tire, and usually on a sticker in the driver door frame too. Tap any part below to see what it means.')}</p>
<div class="szd" dir="ltr"><div class="sz">${parts.map((p, i) => `<button type="button" class="${i === pick ? 'on' : ''}" data-part="${i}"><b>${p[0]}</b><small>${[tr('hl.u.mm', 'mm'), '%', '', tr('hl.u.in', 'in'), '', ''][i]}</small></button>${i === 0 ? "<i>/</i>" : ""}`).join('')}</div></div>
<div class="pexp"><b>${tr(pt[1], pt[2])}</b><p>${tr(pt[1] + '.p', en[pt[1] + '.p'])}</p></div>
<h3 class="h4">${tr('hl.where', 'Where to find your size')}</h3>
<div class="fnd">${[['tire', 'hl.f1', 'On the tire sidewall', 'Look for a code like 205/55 R16 91V printed on the side.'], ['car', 'hl.f2', 'On the driver door frame', 'A sticker inside the door frame lists the sizes your car came with.'], ['info', 'hl.f3', "In the owner's manual", 'The manual lists every size your car supports.']].map(([i, k, e, p], n) => `<div class="fn"><span class="fni">${ic(i)}</span><b>${tr(k, e)}</b><p>${tr(k + '.p', p)}</p><em>${n + 1}</em></div>`).join('')}</div>
<div class="wat"><span class="wai">${ic('wa')}</span><div class="wat-t"><h3>${tr('hl.wa.h', "Send us a photo of your tire on WhatsApp and we'll help you out")}</h3><p>${tr('hl.wa.p', 'No need to read the numbers. We will find the right size for you.')}</p></div><a class="btn btn-brand" href="${waUrl()}" target="_blank" rel="noopener">${ic('wa')}${tr('hl.wa.b', 'Send a photo on WhatsApp')}</a></div>
<div class="ctas"><button class="btn btn-brand" type="button" data-act="chcar">${ic('car')}${tr('hl.find', 'Find tires for my car')}</button><a class="btn btn-out" href="/shop/products/?c=tires">${tr('hl.bysize', 'Search by size')}</a></div>`;
}
function trackHTML() {
  const steps = ['hl.st1', 'hl.st2', 'hl.st3', 'hl.st4'], se = ['Order received', 'Appointment confirmed', 'Ready for fitting', 'Fitted'];
  return `<p class="lead2">${tr('hl.track.p', 'Enter your order number and the mobile number you used.')}</p><form class="tf" id="tf"><label class="fd${track === 'bad' ? ' bad' : ''}"><span>${tr('hl.order', 'Order number')}</span><input name="o" placeholder="NA-123456" dir="ltr" autocomplete="off"/></label><label class="fd${track === 'bad' ? ' bad' : ''}"><span>${tr('hl.phone', 'Mobile number')}</span><input name="p" placeholder="01XXXXXXXXX" dir="ltr" inputmode="tel" autocomplete="tel"/></label><button class="btn btn-brand" type="submit">${tr('hl.check', 'Track')}</button></form>${track === 'bad' ? `<em class="er">${tr('hl.err', 'Check the order number (like NA-123456) and the mobile number.')}</em>` : ''}${track === 'ok' ? `<ol class="tl">${steps.map((k, i) => `<li class="${i < 2 ? 'dn' : i === 2 ? 'on' : ''}"><i>${i < 2 ? ic('check') : i + 1}</i><span>${tr(k, se[i])}</span></li>`).join('')}</ol><p class="note3">${tr('hl.demo', 'Illustrative status for the demo.')}</p>` : ''}`;
}
function listHTML(t: Topic) { const k = keyOf[t]; return `<ul class="pl">${enT[t].map((x, i) => `<li>${tr(`hl.${k}.${i + 1}`, x)}</li>`).join('')}</ul>`; }
function panelHTML() {
  const [k, e] = TT[topic];
  const body = topic === 'size' ? sizeHTML() : topic === 'track' ? trackHTML() : topic === 'terms' || topic === 'privacy' ? listHTML(topic) : '';
  return `<h2 class="h3">${tr(k, e)}</h2>${body}${faqHTML(topic)}`;
}
function contactHTML() {
  return `<section id="contact" class="cb"><div class="cb-h"><h2 class="h3">${tr('hl.more', 'Still need help?')}</h2><p>${tr('hl.more.p', 'WhatsApp is the fastest way to reach us.')}</p></div><div class="cg"><a class="cc fast" href="https://wa.me/" target="_blank" rel="noopener">${ic('wa')}<span><small>${tr('hl.c.wa', 'WhatsApp')}</small><b class="ltr">19725</b></span><em>${tr('hl.fast', 'Fastest')}</em></a><a class="cc" href="tel:19725">${ic('phone')}<span><small>${tr('hl.c.call', 'Call')}</small><b class="ltr">19725</b></span></a><a class="cc" href="mailto:info@nacitaautocare.com">${ic('mail')}<span><small>${tr('hl.c.mail', 'Email')}</small><b class="ltr cc-em">info@nacitaautocare.com</b></span></a></div></section>`;
}
function renderPanel(anim = false) {
  const p = $('#hpanel')!; p.innerHTML = panelHTML();
  if (anim && !reduce) gsap.from(p.children, { y: 14, opacity: 0, duration: 0.5, ease: 'expo.out', stagger: 0.04, clearProps: 'all' });
}
function render() {
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('hl.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('hl.crumb', 'Help')}</span>`;
  setTitle('Help — NACITA AutoCare', 'المساعدة — ناسيتا أوتو كير');
  $('#hbody')!.innerHTML = heroHTML() + `<div id="hcards">${cardsHTML()}</div><section id="hpanel" class="hpn" aria-live="polite"></section>` + contactHTML();
  renderPanel();
}
function setTopic(t: Topic, scroll = true, openId = '') {
  topic = t; history.replaceState(null, '', '#' + t);
  $('#hcards')!.innerHTML = cardsHTML(); renderPanel(true);
  if (openId) { const d = $<HTMLDetailsElement>('#q-' + openId); if (d) d.open = true; }
  if (scroll) setTimeout(() => toY(openId && $('#q-' + openId) ? $('#q-' + openId)! : $('#hpanel')!), 30);
}
function search(q: string) {
  const box = $('#hres')!, toks = nz(q).split(/\s+/).filter(Boolean);
  if (!toks.length) { box.hidden = true; return; }
  const hits = faqs().filter((f) => { const [k, e, kk, ke] = TT[f.t]; const h = nz(`${f.q} ${f.a} ${tr(k, e)} ${tr(kk, ke)}`); return toks.every((x) => h.includes(x)); }).slice(0, 5);
  const topicHits = (Object.keys(TT) as Topic[]).filter((t) => !hits.some((h) => h.t === t) && toks.every((x) => nz(`${tr(TT[t][0], TT[t][1])} ${tr(TT[t][2], TT[t][3])}`).includes(x))).slice(0, 2);
  box.hidden = false;
  box.innerHTML = hits.length || topicHits.length
    ? hits.map((h) => `<button type="button" data-hit="${h.id}" data-t="${h.t}"><b>${h.q}</b><small>${tr(TT[h.t][0], TT[h.t][1])}</small></button>`).join('') + topicHits.map((t) => `<button type="button" data-go="${t}"><b>${tr(TT[t][0], TT[t][1])}</b></button>`).join('')
    : `<p class="hno">${tr('hl.nores', 'No results for')} “${q.replace(/[<>&"]/g, '')}”. <a href="${waUrl()}" target="_blank" rel="noopener">${tr('hl.nores2', 'Send us a message on WhatsApp and we will answer.')}</a></p>`;
}
document.addEventListener('input', (e) => { const t = e.target as HTMLInputElement; if (t.id === 'hq') search(t.value); });
document.addEventListener('keydown', (e) => {
  if ((e.target as HTMLElement).id !== 'hq') return;
  if (e.key === 'Escape') $('#hres')!.hidden = true;
  if (e.key === 'Enter') { e.preventDefault(); const f = $<HTMLElement>('#hres [data-hit],#hres [data-go]'); if (f) f.click(); }
});
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (!t.closest('.hsb')) { const r = $('#hres'); if (r) r.hidden = true; }
  const p = t.closest<HTMLElement>('[data-part]'); if (p) { pick = +p.dataset.part!; $$('[data-part]').forEach((x, i) => x.classList.toggle('on', i === pick)); const b = $('.pexp')!; b.innerHTML = `<b>${tr(parts[pick][1], parts[pick][2])}</b><p>${tr(parts[pick][1] + '.p', en[parts[pick][1] + '.p'])}</p>`; if (!reduce) gsap.from(b.children, { y: 10, opacity: 0, duration: 0.5, ease: 'expo.out', stagger: 0.05 }); return; }
  if (t.closest('[data-act=chcar]')) { openCar(); return; }
  const h = t.closest<HTMLElement>('[data-hit]'); if (h) { $('#hres')!.hidden = true; ($('#hq') as HTMLInputElement).value = ''; setTopic(h.dataset.t as Topic, true, h.dataset.hit!); return; }
  const g = t.closest<HTMLElement>('[data-go]'); if (g && g.tagName !== 'A') {
    const id = g.dataset.go!;
    if ($('#hres')) { $('#hres')!.hidden = true; }
    if (id === 'contact') { toY($('#contact')!, 120); return; }
    setTopic(id as Topic, true);
  }
});
document.addEventListener('submit', (e) => {
  const f = e.target as HTMLFormElement; if (f.id !== 'tf') return; e.preventDefault();
  const o = (f.elements.namedItem('o') as HTMLInputElement).value.trim().toUpperCase(), ph = (f.elements.namedItem('p') as HTMLInputElement).value.replace(/\s|-/g, '');
  track = /^NA-\d{6}$/.test(o) && /^(\+?20|0)?1[0125]\d{8}$/.test(ph) ? 'ok' : 'bad'; renderPanel(); $('#hpanel')?.scrollIntoView({ block: 'nearest' });
});
const h0 = hashTopic(); if (h0) topic = h0;
onLang(render); void isAr;
boot();
render();
if (location.hash === '#contact') setTimeout(() => toY($('#contact')!, 120), 400);
else if (h0) setTimeout(() => toY($('#hpanel')!), 400);
