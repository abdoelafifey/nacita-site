import { page, hero, ctaBand, sectionHead, faq, ic, reg, tr } from './x';
import { svcs, byId, L } from './svcdata';
import { money } from './shell';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'sd.crumb': 'الخدمات', 'sd.book': 'احجز الخدمة', 'sd.incl': 'إيه اللي بتشمله', 'sd.inclp': 'كل خدمة بتتعمل بمعدات معايرة وعلى إيد فنيين معتمدين.',
  'sd.signs': 'إمتى تحتاجها', 'sd.signsp': 'علامات بسيطة بتقولك إن الوقت جه.', 'sd.how': 'بتتم إزاي', 'sd.howp': 'ثلاث خطوات واضحة.',
  'sd.fq': 'أسئلة شائعة', 'sd.fqp': 'لو محتاج حاجة تانية، اتصل بنا.', 'sd.from': 'يبدأ من', 'sd.more': 'خدمات تانية', 'sd.morep': 'ممكن تحتاجها مع الخدمة دي.',
  'sd.freeb': 'مجاني', 'sd.f1': 'مكان التنفيذ', 'sd.f1v': 'فرع أو ورشة متنقلة', 'sd.f2': 'الحجز', 'sd.f2v': 'التأكيد على طول', 'sd.f3': 'السعر', 'sd.f3p': 'واضح قبل ما تحجز', 'sd.step': 'الخطوة', 'sd.cta.h': 'جاهز تحجز؟', 'sd.cta.p': 'اختار الفرع وميعاد فاضي، والحجز بيتأكد على طول.',
});

/** Three different photos per service so the page never repeats the hero shot. */
const IM: Record<string, [string, string, string]> = {
  tires: ['tread', 'alignment', 'fitting'], balancing: ['fitting', 'tread', 'balancing'], alignment: ['balancing', 'tread', 'alignment'],
  nitrogen: ['tread', 'fitting', 'nitrogen'], nontire: ['fitting', 'battery', 'battery'],
};
const im = (id: string, k: number) => `/img/x/s-${(IM[id] ?? IM.tires)[k]}.webp`;
const sIc = ['tire', 'car', 'wrench'];

const render = () => {
  const s = byId(new URLSearchParams(location.search).get('id') || '');
  const t = L(s.title.en, s.title.ar);
  document.title = t + ' | NACITA AutoCare';
  const bk = `<a class="btn btn-brand" href="/shop/book/?s=${s.book}">${tr('sd.book', 'Book this service')}</a>`;
  const media = `<div class="xmedia" data-par="0"><img src="${s.img}" alt="" style="object-position:${s.pos}" fetchpriority="high"/></div><div class="xfloat"><small>${tr('sd.from', 'Starts from')}</small><b>${s.price ? money(s.price) : tr('sd.freeb', 'Free')}</b><span>${L(s.priceNote.en, s.priceNote.ar)}</span></div>`;
  return hero({ v: 'light', aside: media, crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('sd.crumb', 'Services'), '/shop/services/'], [t]], title: t, lead: L(s.lead.en, s.lead.ar), ctas: bk + `<a class="btn btn-out" href="tel:19725">${tr('x.call', 'Call 19725')}</a>` })
    + `<section class="sfacts"><div class="wrap"><div class="sf rv"><div>${ic('pin')}<small>${tr('sd.f1', 'Where')}</small><b>${tr('sd.f1v', 'Branch or Mobile Workshop')}</b></div><div>${ic('check')}<small>${tr('sd.f2', 'Booking')}</small><b>${tr('sd.f2v', 'Confirmed right away')}</b></div><div>${ic('tag')}<small>${tr('sd.f3', 'Price')}</small><b>${s.price ? money(s.price) : tr('sd.freeb', 'Free')}</b><em>${tr('sd.f3p', 'Clear before you book')}</em></div></div></div></section>`
    + `<section class="xs"><div class="wrap xsp"><div class="xsp-t rv"><h2 class="h3">${tr('sd.incl', 'What is included')}</h2><p>${tr('sd.inclp', 'Every service uses calibrated equipment and certified technicians.')}</p>
<ul class="xlist">${L(s.incl.en, s.incl.ar).map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul>
<div class="xprice">${s.price ? `${tr('sd.from', 'Starts from')} <b>${money(s.price)}</b>` : ''}<small>${L(s.priceNote.en, s.priceNote.ar)}</small></div><div class="xact">${bk}</div></div>
<div class="xsp-m rv"><img src="${im(s.id, 0)}" alt="" style="object-position:30% 50%"/></div></div></section>`
    + `<section class="xs sub"><div class="wrap">${sectionHead(tr('sd.signs', 'When you need it'), tr('sd.signsp', 'Simple signs it is time.'))}<div class="sgn"><div class="sgn-m rv"><img src="${im(s.id, 1)}" alt="" loading="lazy"/></div><div class="sgn-l">${L(s.signs.en, s.signs.ar).map(([h, p], i) => `<div class="rv"><span class="b">${ic(sIc[i % 3])}</span><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}</div></div></div></section>`
    + `<section class="xs sstep"><img class="sstep-bg" src="${im(s.id, 2)}" alt="" loading="lazy"/><div class="wrap">${sectionHead(tr('sd.how', 'How it works'), tr('sd.howp', 'Three clear steps.'))}<div class="sst">${L(s.steps.en, s.steps.ar).map(([h, p], i) => `<div class="rv"><span class="no">0${i + 1}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>`
    + faq(tr('sd.fq', 'Common questions'), tr('sd.fqp', 'Need something else? Call us.'), L(s.faq.en, s.faq.ar))
    + `<section class="xs sub"><div class="wrap">${sectionHead(tr('sd.more', 'Other services'), tr('sd.morep', 'You may need these with it.'))}<div class="osv">${svcs.filter((x) => x.id !== s.id).map((x) => `<a class="rv" href="/shop/service/?id=${x.id}"><img src="${x.img}" alt="" loading="lazy"/><span>${L(x.title.en, x.title.ar)}${ic('arr')}</span></a>`).join('')}</div></div></div></section>`
    + ctaBand({ img: '/img/x/br-hero.webp', pos: '50% 60%', title: tr('sd.cta.h', 'Ready to book?'), lead: tr('sd.cta.p', 'Pick a branch and a free time and your booking is confirmed right away.'), ctas: bk });
};
page(render);
