import { page, hero, ctaBand, sectionHead, faq, ic, reg, tr } from './x';
import { svcs, L } from './svcdata';
import { money } from './shell';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'sv.crumb': 'الخدمات', 'sv.h': 'العربية في<br>إيد أمينة.', 'sv.p': 'تركيب وترصيص وضبط زوايا ونفخ نيتروجين وبطاريات. كل خدمة معاها فحص مجاني للعربية.',
  'sv.s1': 'فروع', 'sv.s2': 'فحص مجاني', 'sv.s3': 'بتجيلك لحد بيتك',
  'sv.all': 'كل الخدمات', 'sv.allp': 'اختار الخدمة وشوف إيه اللي بتشمله وإمتى تحتاجها.',
  'sv.from': 'من', 'sv.free': 'مجاني مع الإطارات', 'sv.more': 'اعرف أكتر', 'sv.book': 'احجز',
  'sv.in.h': 'فحص مجاني مع كل خدمة', 'sv.in.p': 'فني يفحص الإطارات والفرامل والبطارية والسوائل ويقولك الحالة بصراحة، من غير التزام.', 'sv.in.b': 'اعرف عن الفحص',
  'sv.mw.h': 'الخدمة عند بابك.', 'sv.mw.p': 'الورشة المتنقلة بتوصلك وتخلّص الشغل في بيتك أو شغلك.', 'sv.mw.b': 'الورشة المتنقلة',
  'sv.fq': 'أسئلة عن الخدمات', 'sv.fqp': 'لو سؤالك مش هنا، اتصل بنا على 19725.',
  'sv.q1': 'محتاج أحجز قبلها؟', 'sv.a1': 'الحجز بيوفّر وقتك، لكن تقدر تيجي أي فرع. بنأكد الميعاد بالتليفون.',
  'sv.q2': 'الأسعار شاملة الضريبة؟', 'sv.a2': 'أيوه، الأسعار المعروضة شاملة الضريبة.',
  'sv.q3': 'بتخدموا كل أنواع العربيات؟', 'sv.a3': 'ملّاكي وSUV وفان. اتصل لو عندك عربية خاصة.',
});

const render = () => hero({
  img: '/img/f/svc-alignment.webp', pos: '50% 55%',
  crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('sv.crumb', 'Services')]],
  title: tr('sv.h', 'Your car,<br>in safe hands.'), lead: tr('sv.p', 'Fitting, balancing, alignment, nitrogen and batteries. Every service comes with a free vehicle inspection.'),
  stats: [[16, tr('sv.s1', 'branches')], [0, ''], ].filter((s) => s[1]).length ? [[16, tr('sv.s1', 'branches')]] : [],
}) + `<section class="xs"><div class="wrap">${sectionHead(tr('sv.all', 'All services'), tr('sv.allp', 'Pick a service to see what is included and when you need it.'))}
<div class="xrows">${svcs.map((s, i) => `<a class="xr rv" href="/shop/service/?id=${s.id}"><span class="n">0${i + 1}</span><div><h3>${L(s.title.en, s.title.ar)}</h3><p>${L(s.short.en, s.short.ar)}</p></div><span class="xprice">${s.price ? `${tr('sv.from', 'From')} ${money(s.price)}` : tr('sv.free', 'Free with tires')}</span><span class="go">${ic('arr')}</span></a>`).join('')}</div></div></section>`
  + ctaBand({ img: '/img/f/trust.webp', pos: '50% 40%', title: tr('sv.in.h', 'A free inspection with every service'), lead: tr('sv.in.p', 'A technician checks tires, brakes, battery and fluids and tells you the state straight, no obligation.'), ctas: `<a class="btn btn-brand" href="/shop/inspection/">${tr('sv.in.b', 'About the inspection')}</a>` })
  + faq(tr('sv.fq', 'Questions about services'), tr('sv.fqp', 'If yours is not here, call 19725.'), [[tr('sv.q1', 'Do I need to book first?'), tr('sv.a1', 'Booking saves time, but you can walk into any branch. We confirm the slot by phone.')], [tr('sv.q2', 'Are prices tax-inclusive?'), tr('sv.a2', 'Yes, prices shown include tax.')], [tr('sv.q3', 'Do you serve every kind of car?'), tr('sv.a3', 'Sedans, SUVs and vans. Call us for anything special.')]])
  + ctaBand({ img: '/img/mobile.webp', pos: '40% 50%', title: tr('sv.mw.h', 'Service at your door.'), lead: tr('sv.mw.p', 'The Mobile Workshop comes to your home or office and finishes the job there.'), ctas: `<a class="btn btn-brand" href="/shop/mobile-workshop/">${tr('sv.mw.b', 'Mobile Workshop')}</a>` });
page(render);
