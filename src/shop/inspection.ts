import { page, hero, ctaBand, sectionHead, faq, ic, reg, tr } from './x';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'in.crumb': 'فحص السيارة', 'in.h': 'اعرف حالة<br>عربيتك.', 'in.p': 'فحص مجاني مع كل خدمة. فني بيراجع الأساسيات ويقولك الصورة كاملة بصراحة.', 'in.b': 'احجز فحص',
  'in.s1': 'مجاني', 'in.s2': 'دقيقة تقريبًا', 'in.s3': 'بدون التزام',
  'in.chk': 'إيه اللي بنفحصه', 'in.chkp': 'نقاط أساسية بتأثر على أمانك ومصروفاتك.',
  'in.c1': 'الإطارات', 'in.c1p': 'عمق الدرجة، التآكل، الضغط، وأي تلف في الجنب.',
  'in.c2': 'الفرامل', 'in.c2p': 'الفحمات والديسكات وسائل الفرامل.',
  'in.c3': 'البطارية', 'in.c3p': 'اختبار الشحن وحالة الأطراف.',
  'in.c4': 'السوائل', 'in.c4p': 'الزيت والمياه وسائل التبريد.',
  'in.c5': 'العجل والتعليق', 'in.c5p': 'الزوايا والاهتزاز وأي صوت غريب.',
  'in.c6': 'الإضاءة', 'in.c6p': 'الكشافات وأنوار الفرامل والإشارات.',
  'in.how': 'بتتم إزاي', 'in.howp': 'مفيش تعقيد.', 'in.h1': 'تيجي أو تحجز', 'in.h1p': 'في أي فرع أو من الورشة المتنقلة.', 'in.h2': 'الفني بيفحص', 'in.h2p': 'وإنت شايف اللي بيحصل.', 'in.h3': 'بتاخد التقرير', 'in.h3p': 'اللي سليم واللي محتاج اهتمام، وإنت اللي تقرر.',
  'in.fq': 'أسئلة عن الفحص', 'in.fqp': 'لو محتاج حاجة تانية اتصل بنا.',
  'in.q1': 'الفحص فعلًا مجاني؟', 'in.a1': 'أيوه، مجاني مع أي خدمة من خدماتنا.', 'in.q2': 'لازم أعمل الإصلاح عندكم؟', 'in.a2': 'لأ. التقرير ملكك وتقرر إنت.',
  'in.rep': 'تقرير الفحص', 'in.samp': 'نموذج', 'in.ok': 'سليم', 'in.watch': 'محتاج متابعة', 'in.cta': 'احجز فحصك', 'in.ctap': 'اختار الفرع والميعاد.',
});
const items = [['tire', 1], ['shield', 2], ['bat', 3], ['oil', 4], ['wrench', 5], ['star', 6]] as [string, number][];
const render = () => hero({ img: '/img/x/s-tread.webp', pos: '30% 50%', crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('in.crumb', 'Vehicle inspection')]], title: tr('in.h', 'Know your<br>car.'), lead: tr('in.p', 'A free inspection with every service. A technician checks the essentials and tells you the full picture, straight.'), ctas: `<a class="btn btn-brand" href="/shop/book/?s=inspection">${tr('in.b', 'Book an inspection')}</a>` })
  + `<section class="xs"><div class="wrap">${sectionHead(tr('in.chk', 'What we check'), tr('in.chkp', 'Core points that affect your safety and your costs.'))}<div class="irp"><div class="irp-m rv"><img src="/img/f/cat-care.webp" alt="" loading="lazy"/><div class="irp-c"><div class="irp-h"><b>${tr('in.rep', 'Inspection report')}</b><span>${tr('in.samp', 'Sample')}</span></div>${items.map(([i, n]) => `<div class="irp-r">${ic(i)}<span>${tr('in.c' + n, ['', 'Tires', 'Brakes', 'Battery', 'Fluids', 'Wheels and suspension', 'Lights'][n])}</span><em class="${n === 3 ? 'w' : 'g'}">${n === 3 ? tr('in.watch', 'Check soon') : tr('in.ok', 'Good')}</em></div>`).join('')}</div></div><div class="irp-l">${items.map(([i, n]) => `<div class="rv"><span class="b">${ic(i)}</span><div><h3>${tr('in.c' + n, ['', 'Tires', 'Brakes', 'Battery', 'Fluids', 'Wheels and suspension', 'Lights'][n])}</h3><p>${tr('in.c' + n + 'p', ['', 'Tread depth, wear, pressure and sidewall damage.', 'Pads, discs and brake fluid.', 'Charge test and terminals.', 'Oil, coolant and washer fluid.', 'Angles, vibration and odd noises.', 'Headlights, brake lights and indicators.'][n])}</p></div></div>`).join('')}</div></div></div></section>`
  + `<section class="xs sstep"><img class="sstep-bg" src="/img/x/s-fitting.webp" alt="" loading="lazy"/><div class="wrap">${sectionHead(tr('in.how', 'How it works'), tr('in.howp', 'No complications.'))}<div class="sst">${[1, 2, 3].map((n) => `<div class="rv"><span class="no">0${n}</span><h3>${tr('in.h' + n, ['', 'Come in or book', 'The technician checks', 'You get the report'][n])}</h3><p>${tr('in.h' + n + 'p', ['', 'At any branch or with the Mobile Workshop.', 'And you can watch what is done.', 'What is fine and what needs attention. You decide.'][n])}</p></div>`).join('')}</div></div></section>`
  + faq(tr('in.fq', 'Inspection questions'), tr('in.fqp', 'Need something else? Call us.'), [[tr('in.q1', 'Is it really free?'), tr('in.a1', 'Yes, free with any service we offer.')], [tr('in.q2', 'Do I have to do repairs with you?'), tr('in.a2', 'No. The report is yours and you decide.')]])
  + ctaBand({ img: '/img/x/br-hero.webp', pos: '50% 60%', title: tr('in.cta', 'Book your inspection'), lead: tr('in.ctap', 'Pick a branch and a time.'), ctas: `<a class="btn btn-brand" href="/shop/book/?s=inspection">${tr('in.b', 'Book an inspection')}</a>` });
page(render);
