import { page, hero, ctaBand, sectionHead, faq, ic, reg, tr } from './x';
import { svcs, byId, L } from './svcdata';
import { money } from './shell';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'sd.crumb': 'الخدمات', 'sd.book': 'احجز الخدمة', 'sd.incl': 'إيه اللي بتشمله', 'sd.inclp': 'كل خدمة بتتعمل بمعدات معايرة وعلى إيد فنيين معتمدين.',
  'sd.signs': 'إمتى تحتاجها', 'sd.signsp': 'علامات بسيطة بتقولك إن الوقت جه.', 'sd.how': 'بتتم إزاي', 'sd.howp': 'ثلاث خطوات واضحة.',
  'sd.fq': 'أسئلة شائعة', 'sd.fqp': 'لو محتاج حاجة تانية، اتصل بنا.', 'sd.from': 'يبدأ من', 'sd.more': 'خدمات تانية', 'sd.morep': 'ممكن تحتاجها مع الخدمة دي.',
  'sd.cta.h': 'جاهز تحجز؟', 'sd.cta.p': 'اختار الفرع والميعاد وإحنا نأكد بالتليفون.',
});

const render = () => {
  const s = byId(new URLSearchParams(location.search).get('id') || '');
  const t = L(s.title.en, s.title.ar);
  document.title = t + ' | NACITA AutoCare';
  const bk = `<a class="btn btn-brand" href="/shop/book/?s=${s.book}">${tr('sd.book', 'Book this service')}</a>`;
  return hero({ img: s.img, pos: s.pos, crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('sd.crumb', 'Services'), '/shop/services/'], [t]], title: t, lead: L(s.lead.en, s.lead.ar), ctas: bk })
    + `<section class="xs"><div class="wrap xsp"><div class="xsp-t rv"><h2 class="h3">${tr('sd.incl', 'What is included')}</h2><p>${tr('sd.inclp', 'Every service uses calibrated equipment and certified technicians.')}</p>
<ul class="xlist">${L(s.incl.en, s.incl.ar).map((x) => `<li>${ic('check')}${x}</li>`).join('')}</ul>
<div class="xprice">${s.price ? `${tr('sd.from', 'Starts from')} <b>${money(s.price)}</b>` : ''}<small>${L(s.priceNote.en, s.priceNote.ar)}</small></div><div class="xact">${bk}</div></div>
<div class="xsp-m rv"><img src="${s.img}" alt="" style="object-position:${s.pos}"/></div></div></section>`
    + `<section class="xs sub"><div class="wrap">${sectionHead(tr('sd.signs', 'When you need it'), tr('sd.signsp', 'Simple signs it is time.'))}<div class="xg" style="--c:3">${L(s.signs.en, s.signs.ar).map(([h, p], i) => `<div class="xc rv"><span class="ico">${ic(s.ic)}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>`
    + `<section class="xs"><div class="wrap">${sectionHead(tr('sd.how', 'How it works'), tr('sd.howp', 'Three clear steps.'))}<div class="xst" style="--c:3">${L(s.steps.en, s.steps.ar).map(([h, p], i) => `<div class="rv"><span class="no">0${i + 1}</span><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>`
    + faq(tr('sd.fq', 'Common questions'), tr('sd.fqp', 'Need something else? Call us.'), L(s.faq.en, s.faq.ar))
    + `<section class="xs sub"><div class="wrap">${sectionHead(tr('sd.more', 'Other services'), tr('sd.morep', 'You may need these with it.'))}<div class="xrows">${svcs.filter((x) => x.id !== s.id).map((x, i) => `<a class="xr rv" href="/shop/service/?id=${x.id}"><span class="n">0${i + 1}</span><div><h3>${L(x.title.en, x.title.ar)}</h3><p>${L(x.short.en, x.short.ar)}</p></div><span class="go">${ic('arr')}</span></a>`).join('')}</div></div></section>`
    + ctaBand({ img: '/img/showroom.webp', pos: '50% 60%', title: tr('sd.cta.h', 'Ready to book?'), lead: tr('sd.cta.p', 'Pick a branch and a time and we confirm by phone.'), ctas: bk });
};
page(render);
