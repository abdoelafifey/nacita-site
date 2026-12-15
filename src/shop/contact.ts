import { page, crumb, ic, reg, tr, $, $$ } from './x';
import './mw.css';
import './contact.css';
import { say } from './shell';

reg({
  'x.home': 'الرئيسية',
  'ct.crumb': 'تواصل معنا',
  'ct.alt': 'موظف خدمة العملاء في فرع ناسيتا بيرد على عميل قدام الكاونتر',
  'ct.h': 'إحنا على بُعد<br>مكالمة.',
  'ct.p': 'عندك سؤال عن كاوتش أو طلب أو حجز؟ اتصل بينا أو كلمنا واتساب أو ابعتلنا رسالة، وفريقنا يرد عليك في نفس يوم العمل.',
  'ct.call': 'اتصل 19725', 'ct.wa': 'كلمنا واتساب',
  'ct.f1': 'الخط الساخن', 'ct.f2': 'فرع', 'ct.f3v': 'نفس اليوم', 'ct.f3': 'للرد في أيام العمل',
  'ct.ch': 'اختار اللي يريحك', 'ct.chp': 'كل الطرق دي بتوصلك لنفس الفريق.',
  'ct.fast': 'الأسرع', 'ct.c1s': 'خدمة العملاء', 'ct.c1p': 'نساعدك تختار المنتج المناسب، تتابع طلبك أو تحجز خدمة.', 'ct.c1b': 'اتصل دلوقتي',
  'ct.c2': 'واتساب', 'ct.c2p': 'ابعت صورة مقاس الكاوتش أو موقعك ونرد عليك على الشات.', 'ct.c2b': 'ابعتلنا رسالة',
  'ct.c3': 'الإيميل', 'ct.c3p': 'للاستفسارات والشراكات',
  'ct.c4': 'زور فرع', 'ct.c4p': '16 فرع في القاهرة والجيزة والإسكندرية', 'ct.c4b': 'شوف الفروع',
  'ct.qh': 'ممكن تلاقي إجابتك أسرع هنا', 'ct.q1': 'تتبع طلبي', 'ct.q2': 'الاسترجاع والضمان', 'ct.q3': 'اعرف مقاس الكاوتش', 'ct.q4': 'احجز خدمة',
  'ct.fh': 'ابعتلنا رسالة', 'ct.fp': 'اكتب لنا وهنرجعلك.',
  'ct.nx': 'اللي هيحصل بعد كده',
  'ct.s1': 'رسالتك بتوصل لفريق خدمة العملاء.', 'ct.s2': 'حد مننا بيكلمك في نفس يوم العمل.', 'ct.s3': 'نحل المشكلة أو نحجزلك في الفرع اللي يناسبك.',
  'ct.t': 'الموضوع', 'ct.t1': 'استفسار عن منتج', 'ct.t2': 'حجز خدمة', 'ct.t3': 'طلب عرض سعر', 'ct.t4': 'حاجة تانية',
  'ct.n': 'الاسم', 'ct.ph': 'رقم الموبايل', 'ct.m': 'رسالتك', 'ct.mh': 'احكيلنا باختصار، ولو عندك رقم طلب اكتبه.',
  'ct.send': 'ابعت الرسالة', 'ct.ok': 'وصلت رسالتك. هنكلمك قريب.', 'ct.req': 'مطلوب',
});

let topic = 1;
const topics = () => [1, 2, 3, 4].map((i) => tr('ct.t' + i, ['', 'Product question', 'Book a service', 'Request a quote', 'Something else'][i]));

const top = () => `<header class="mwhero cthero"><div class="mwhero-bg"><img src="/img/x/ct-hero.webp" alt="${tr('ct.alt', 'A NACITA customer care advisor talking with a customer at the branch counter')}" fetchpriority="high"/></div>
<div class="wrap mwhero-crumb">${crumb([[tr('x.home', 'Home'), '/shop/'], [tr('ct.crumb', 'Contact')]])}</div>
<div class="wrap mwhero-in"><h1 class="rv">${tr('ct.h', 'We are one<br>call away.')}</h1>
<div class="mwhero-row rv"><div class="mwhero-side"><p>${tr('ct.p', 'A question about a tire, an order or a booking? Call us, message us on WhatsApp or write to us, and our team gets back to you the same working day.')}</p>
<div class="mwhero-cta"><a class="btn btn-brand" href="tel:19725">${ic('phone')}${tr('ct.call', 'Call 19725')}</a><a class="btn mwhero-wa" href="https://wa.me/" target="_blank" rel="noopener">${ic('wa')}${tr('ct.wa', 'WhatsApp us')}</a></div></div>
<ul class="mwhero-facts">${([['19725', tr('ct.f1', 'hotline')], ['16', tr('ct.f2', 'branches')], [tr('ct.f3v', 'Same day'), tr('ct.f3', 'reply on working days')]] as const).map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join('')}</ul></div></div></header>`;

const channels = () => `<section class="xs ct-ch"><div class="wrap"><div class="xs-h rv"><h2>${tr('ct.ch', 'Pick the way that suits you')}</h2><p>${tr('ct.chp', 'Every one of these reaches the same team.')}</p></div>
<div class="ctb">
<a class="ctb-c ctb-call rv" href="tel:19725"><div class="ctb-top"><span class="ctb-ic">${ic('phone')}</span><span class="ctb-tag">${tr('ct.fast', 'Fastest')}</span></div>
<div class="ctb-b"><small>${tr('ct.c1s', 'Customer service')}</small><b class="ctb-num">19725</b><p>${tr('ct.c1p', 'We help you pick the right product, follow an order or book a service.')}</p></div>
<span class="btn btn-brand">${ic('phone')}${tr('ct.c1b', 'Call now')}</span></a>
<a class="ctb-c ctb-wa rv" href="https://wa.me/" target="_blank" rel="noopener"><span class="ctb-ic">${ic('wa')}</span>
<div class="ctb-b"><b>${tr('ct.c2', 'WhatsApp')}</b><p>${tr('ct.c2p', 'Send a photo of your tire size or your location and we reply on chat.')}</p></div><span class="ctb-go">${tr('ct.c2b', 'Message us')}${ic('arr', 'flip')}</span></a>
<a class="ctb-c ctb-mail rv" href="mailto:info@nacitaautocare.com"><span class="ctb-ic">${ic('mail')}</span>
<div class="ctb-b"><b>${tr('ct.c3', 'Email')}</b><p>${tr('ct.c3p', 'For questions and partnerships')}</p></div><span class="ctb-go ltr">info@nacitaautocare.com</span></a>
<a class="ctb-c ctb-br rv" href="/shop/branches/"><img src="/img/x/br-hero.webp" alt="" loading="lazy"/><span class="ctb-ic">${ic('pin')}</span>
<div class="ctb-b"><b>${tr('ct.c4', 'Visit a branch')}</b><p>${tr('ct.c4p', '16 branches across Cairo, Giza and Alexandria')}</p></div><span class="ctb-go">${tr('ct.c4b', 'See branches')}${ic('arr', 'flip')}</span></a>
</div>
<div class="ctq rv"><h3>${tr('ct.qh', 'You might find your answer faster here')}</h3><div class="ctq-l">${([
  ['truck', 'ct.q1', 'Track my order', '/shop/help/#track'],
  ['shield', 'ct.q2', 'Returns & warranty', '/shop/help/#returns'],
  ['tire', 'ct.q3', 'Find my tire size', '/shop/help/#size'],
  ['cal', 'ct.q4', 'Book a service', '/shop/book/'],
] as const).map(([i, k, e, h]) => `<a href="${h}">${ic(i)}<span>${tr(k, e)}</span>${ic('arr', 'flip')}</a>`).join('')}</div></div></div></section>`;

const form = () => `<section class="xs ct-fs" id="write"><div class="wrap ctf">
<div class="ctf-l rv"><h2 class="h3">${tr('ct.fh', 'Send us a message')}</h2><p>${tr('ct.fp', 'Write to us and we will get back to you.')}</p>
<h4>${tr('ct.nx', 'What happens next')}</h4><ol class="ctf-steps">${[['ct.s1', 'Your message reaches our customer service team.'], ['ct.s2', 'Someone from the team calls you back the same working day.'], ['ct.s3', 'We sort it out, or book you in at the branch that suits you.']].map(([k, e], i) => `<li><span>${i + 1}</span>${tr(k, e)}</li>`).join('')}</ol></div>
<form class="ct-f ctf-card rv" id="cf" novalidate>
<fieldset class="ctf-topic"><legend>${tr('ct.t', 'Topic')}</legend><div class="xchips" id="ctt">${topics().map((t, i) => `<button type="button" data-t="${i + 1}" aria-pressed="${topic === i + 1}" class="${topic === i + 1 ? 'on' : ''}">${t}</button>`).join('')}</div></fieldset>
<div class="ctf-2"><label><span>${tr('ct.n', 'Name')}</span><input name="n" required autocomplete="name"/><em>${tr('ct.req', 'Required')}</em></label>
<label><span>${tr('ct.ph', 'Mobile number')}</span><input name="p" required type="tel" inputmode="tel" autocomplete="tel" dir="ltr"/><em>${tr('ct.req', 'Required')}</em></label></div>
<label><span>${tr('ct.m', 'Your message')}</span><textarea name="m" rows="5" placeholder="${tr('ct.mh', 'Tell us in a few words, and add your order number if you have one.')}"></textarea></label>
<button class="btn btn-brand" type="submit">${tr('ct.send', 'Send message')}${ic('arr', 'flip')}</button></form></div></section>`;

const render = () => top() + channels() + form();

page(render, () => {
  $('#ctt')!.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-t]'); if (!b) return;
    topic = Number(b.dataset.t);
    $$<HTMLButtonElement>('#ctt button').forEach((x) => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
  });
  $('#cf')!.addEventListener('submit', (e) => {
    e.preventDefault(); const f = e.target as HTMLFormElement; const bad = ['n', 'p'].filter((k) => !(f.elements.namedItem(k) as HTMLInputElement).value.trim());
    f.querySelectorAll('input').forEach((i) => i.classList.toggle('bad', bad.includes(i.name)));
    if (bad.length) { (f.elements.namedItem(bad[0]) as HTMLInputElement).focus(); return; }
    say(tr('ct.ok', 'Message received. We will call you soon.')); f.reset();
  });
});
