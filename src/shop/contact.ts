import { page, hero, ctaBand, faq, ic, reg, tr, $ } from './x';
import { say } from './shell';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'ct.crumb': 'تواصل معنا', 'ct.h': 'كلمنا.<br>إحنا سامعينك.', 'ct.p': 'اتصل أو ابعت رسالة، وفريقنا يرد عليك في أقرب وقت.',
  'ct.c1': 'اتصل بنا', 'ct.c1p': '19725', 'ct.c1s': 'خدمة العملاء',
  'ct.c2': 'واتساب', 'ct.c2p': 'ابعتلنا رسالة', 'ct.c2s': 'رد سريع',
  'ct.c3': 'الإيميل', 'ct.c3s': 'للاستفسارات والشراكات',
  'ct.fh': 'ابعتلنا رسالة', 'ct.fp': 'اكتب لنا وهنرجعلك.',
  'ct.n': 'الاسم', 'ct.ph': 'رقم الموبايل', 'ct.t': 'الموضوع', 'ct.m': 'رسالتك',
  'ct.t1': 'استفسار عن منتج', 'ct.t2': 'حجز خدمة', 'ct.t3': 'طلب عرض سعر', 'ct.t4': 'حاجة تانية',
  'ct.send': 'ابعت الرسالة', 'ct.ok': 'وصلت رسالتك. هنكلمك قريب.',
  'ct.br': 'زور أقرب فرع', 'ct.brp': '16 فرع في القاهرة والجيزة والإسكندرية.', 'ct.brb': 'شوف الفروع',
});
const render = () => hero({ img: '/img/f/hero.webp', pos: '50% 45%', crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('ct.crumb', 'Contact')]], title: tr('ct.h', 'Talk to us.<br>We are listening.'), lead: tr('ct.p', 'Call or send a message and our team replies as soon as possible.') })
  + `<section class="xs"><div class="wrap"><div class="xg" style="--c:3">
<a class="xc rv" href="tel:19725"><span class="ico">${ic('phone')}</span><h3>${tr('ct.c1', 'Call us')}</h3><p class="big">19725</p><p>${tr('ct.c1s', 'Customer service')}</p></a>
<a class="xc rv" href="#"><span class="ico">${ic('wa')}</span><h3>${tr('ct.c2', 'WhatsApp')}</h3><p class="big">${tr('ct.c2p', 'Send us a message')}</p><p>${tr('ct.c2s', 'Quick replies')}</p></a>
<a class="xc rv" href="mailto:info@nacitaautocare.com"><span class="ico">${ic('mail')}</span><h3>${tr('ct.c3', 'Email')}</h3><p class="big ltr">info@nacitaautocare.com</p><p>${tr('ct.c3s', 'Questions and partnerships')}</p></a></div></div></section>
<section class="xs sub"><div class="wrap xfq"><div class="rv"><h2 class="h3">${tr('ct.fh', 'Send us a message')}</h2><p>${tr('ct.fp', 'Write to us and we will get back to you.')}</p></div>
<form class="ct-f rv" id="cf" novalidate><label><span>${tr('ct.n', 'Name')}</span><input name="n" required autocomplete="name"/></label><label><span>${tr('ct.ph', 'Mobile number')}</span><input name="p" required type="tel" inputmode="tel" autocomplete="tel"/></label>
<label><span>${tr('ct.t', 'Topic')}</span><select name="t">${[1, 2, 3, 4].map((i) => `<option>${tr('ct.t' + i, ['', 'Product question', 'Book a service', 'Request a quote', 'Something else'][i])}</option>`).join('')}</select></label>
<label><span>${tr('ct.m', 'Your message')}</span><textarea name="m" rows="4"></textarea></label><button class="btn btn-brand" type="submit">${tr('ct.send', 'Send message')}</button></form></div></section>`
  + ctaBand({ img: '/img/showroom.webp', pos: '50% 60%', title: tr('ct.br', 'Visit your nearest branch'), lead: tr('ct.brp', '16 branches across Cairo, Giza and Alexandria.'), ctas: `<a class="btn btn-brand" href="/shop/branches/">${tr('ct.brb', 'See branches')}</a>` });
page(render, () => $('#cf')!.addEventListener('submit', (e) => {
  e.preventDefault(); const f = e.target as HTMLFormElement; const bad = ['n', 'p'].filter((k) => !(f.elements.namedItem(k) as HTMLInputElement).value.trim());
  f.querySelectorAll('input').forEach((i) => i.classList.toggle('bad', bad.includes(i.name)));
  if (bad.length) return; say(tr('ct.ok', 'Message received. We will call you soon.')); f.reset();
}));
