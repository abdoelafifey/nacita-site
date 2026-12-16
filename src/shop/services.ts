import { page, hero, ctaBand, sectionHead, faq, ic, reg, tr, $$ } from './x';
import { svcs, L } from './svcdata';
import { money } from './shell';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'sv.crumb': 'الخدمات', 'sv.h': 'العربية في<br>إيد أمينة.', 'sv.p': 'تركيب وترصيص وضبط زوايا ونفخ نيتروجين وبطاريات. وكل خدمة معاها فحص مجاني للعربية.',
  'sv.book': 'احجز خدمة', 'sv.insp': 'الفحص المجاني',
  'sv.all': 'كل الخدمات', 'sv.allp': 'مرّر على الخدمة وشوف الشغل. دوس عليها وشوف التفاصيل.',
  'sv.from': 'من', 'sv.free': 'مجاني مع الإطارات',
  'sv.in.h': 'فحص مجاني<br>مع كل خدمة.', 'sv.in.p': 'فني يفحص الإطارات والفرامل والبطارية والسوائل ويقولك الحالة بصراحة، من غير أي التزام.', 'sv.in.b': 'اعرف عن الفحص',
  'sv.in1': 'عمق الدرجة وتآكل الإطار', 'sv.in2': 'الفرامل والبطارية', 'sv.in3': 'السوائل والإضاءة', 'sv.in4': 'تقرير واضح تقرر بعده إنت',
  'sv.how': 'الحجز في ٣ خطوات', 'sv.howp': 'مفيش تعقيد ولا انتظار طويل.',
  'sv.h1': 'اختار الخدمة', 'sv.h1p': 'والفرع والوقت اللي يناسبك.', 'sv.h2': 'التأكيد على طول', 'sv.h2p': 'بيوصلك برسالة وعلى واتساب.', 'sv.h3': 'تيجي ونخلّص', 'sv.h3p': 'بنخلّص الشغل ونفحص قبل ما تمشي.',
  'sv.mw.h': 'الخدمة عند بابك.', 'sv.mw.p': 'الورشة المتنقلة بتوصلك وتخلّص الشغل في بيتك أو شغلك.', 'sv.mw.b': 'الورشة المتنقلة',
  'sv.fq': 'أسئلة عن الخدمات', 'sv.fqp': 'لو سؤالك مش هنا، اتصل بنا على 19725.',
  'sv.q1': 'محتاج أحجز قبلها؟', 'sv.a1': 'الحجز بيوفّر وقتك، لكن تقدر تيجي أي فرع. لو حجزت، الميعاد بيتأكد على طول.',
  'sv.q2': 'الأسعار شاملة الضريبة؟', 'sv.a2': 'أيوه، الأسعار المعروضة شاملة الضريبة.',
  'sv.q3': 'بتخدموا كل أنواع العربيات؟', 'sv.a3': 'ملّاكي وSUV وفان. اتصل لو عندك عربية خاصة.',
});

const t = (i: number) => L(svcs[i].title.en, svcs[i].title.ar);
const col = `<div class="xcol"><div><a class="t" href="/shop/service/?id=tires" data-par="14"><img src="${svcs[0].img}" alt="" fetchpriority="high"/><span>${t(0)}</span></a><a class="s" href="/shop/service/?id=nitrogen" data-par="-10"><img src="${svcs[3].img}" alt=""/><span>${t(3)}</span></a></div><div><a class="s" href="/shop/service/?id=alignment" data-par="-14"><img src="${svcs[2].img}" alt=""/><span>${t(2)}</span></a><a class="t" href="/shop/service/?id=balancing" data-par="10"><img src="${svcs[1].img}" alt=""/><span>${t(1)}</span></a></div></div>`;

const render = () => hero({
  v: 'split', crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('sv.crumb', 'Services')]],
  title: tr('sv.h', 'Your car,<br>in safe hands.'), lead: tr('sv.p', 'Fitting, balancing, alignment, nitrogen and batteries. Every service comes with a free vehicle inspection.'),
  ctas: `<a class="btn btn-brand" href="/shop/book/">${tr('sv.book', 'Book a service')}</a><a class="btn btn-out" href="/shop/inspection/">${tr('sv.insp', 'Free inspection')}</a>`, aside: col,
})
  + `<div class="xmq" aria-hidden="true"><div class="xmq-t">${[0, 1].map(() => `${svcs.map((_, i) => `<span>${t(i)}</span><img class="dot" src="/logos/emblem.svg" alt=""/>`).join('')}<span>${tr('sv.insp', 'Free inspection')}</span><img class="dot" src="/logos/emblem.svg" alt=""/>`).join('')}</div></div>`
  + `<section class="xs"><div class="wrap">${sectionHead(tr('sv.all', 'All services'), tr('sv.allp', 'Hover a service to preview it. Tap to see the details.'))}
<div class="sv-w"><div class="xrows" id="svl">${svcs.map((s, i) => `<a class="xr rv${i === 0 ? ' on' : ''}" href="/shop/service/?id=${s.id}" data-i="${i}"><span class="n">0${i + 1}</span><img class="th" src="${s.img}" alt="" loading="lazy"/><div><h3>${t(i)}</h3><p>${L(s.short.en, s.short.ar)}</p></div><span class="xprice">${s.price ? `${tr('sv.from', 'From')} ${money(s.price)}` : tr('sv.free', 'Free with tires')}</span><span class="go">${ic('arr')}</span></a>`).join('')}</div>
<div class="sv-pv rv" aria-hidden="true">${svcs.map((s, i) => `<img src="${s.img}" alt="" class="${i === 0 ? 'on' : ''}" loading="lazy"/>`).join('')}</div></div></div></section>`
  + `<section class="xs ink"><div class="wrap xsp"><div class="xsp-t rv"><h2 class="h3 xbig">${tr('sv.in.h', 'A free inspection<br>with every service.')}</h2><p>${tr('sv.in.p', 'A technician checks tires, brakes, battery and fluids and tells you the state straight, no obligation.')}</p>
<ul class="xlist">${[1, 2, 3, 4].map((n) => `<li>${ic('check')}${tr('sv.in' + n, ['', 'Tread depth and tire wear', 'Brakes and battery', 'Fluids and lights', 'A clear report, you decide'][n])}</li>`).join('')}</ul><div class="xact"><a class="btn btn-brand" href="/shop/inspection/">${tr('sv.in.b', 'About the inspection')}</a></div></div>
<div class="xsp-m rv"><img src="/img/x/s-tread.webp" alt="" loading="lazy" style="object-position:30% 50%"/></div></div></section>`
  + `<section class="xs"><div class="wrap">${sectionHead(tr('sv.how', 'Booking in 3 steps'), tr('sv.howp', 'No complications and no long waits.'))}<div class="xst" style="--c:3">${[1, 2, 3].map((n) => `<div class="rv"><span class="no">0${n}</span><h3>${tr('sv.h' + n, ['', 'Pick a service', 'Confirmed right away', 'Come in and done'][n])}</h3><p>${tr('sv.h' + n + 'p', ['', 'And the branch and time that suit you.', 'It reaches you by SMS and WhatsApp.', 'We finish the job and check before you leave.'][n])}</p></div>`).join('')}</div></div></section>`
  + faq(tr('sv.fq', 'Questions about services'), tr('sv.fqp', 'If yours is not here, call 19725.'), [[tr('sv.q1', 'Do I need to book first?'), tr('sv.a1', 'Booking saves time, but you can walk into any branch. When you book, your time is confirmed right away.')], [tr('sv.q2', 'Are prices tax-inclusive?'), tr('sv.a2', 'Yes, prices shown include tax.')], [tr('sv.q3', 'Do you serve every kind of car?'), tr('sv.a3', 'Sedans, SUVs and vans. Call us for anything special.')]])
  + ctaBand({ img: '/img/x/mw-hero.webp', pos: '50% 60%', title: tr('sv.mw.h', 'Service at your door.'), lead: tr('sv.mw.p', 'The Mobile Workshop comes to your home or office and finishes the job there.'), ctas: `<a class="btn btn-brand" href="/shop/mobile-workshop/">${tr('sv.mw.b', 'Mobile Workshop')}</a>` });
page(render, () => {
  const rows = $$('#svl .xr') as HTMLElement[], imgs = $$('.sv-pv img') as HTMLElement[];
  const on = (i: number) => { rows.forEach((r, k) => r.classList.toggle('on', k === i)); imgs.forEach((m, k) => m.classList.toggle('on', k === i)); };
  rows.forEach((r, i) => { r.addEventListener('mouseenter', () => on(i)); r.addEventListener('focus', () => on(i)); });
});
