import { page, hero, ctaBand, sectionHead, faq, ic, reg, tr } from './x';
import { areaOf, earliest, isAr, money, $ } from './shell';
import { areas } from './areas';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'mw.crumb': 'الورشة المتنقلة', 'mw.fl1': 'الخط الساخن', 'mw.fl2': 'اتأكد إن منطقتك مغطّاة', 'mw.bo': 'احجز أونلاين', 'mw.wa': 'أرسل موقعك على واتساب', 'mw.call': 'اتصل 19725', 'mw.ck': 'شوف منطقتك', 'mw.ckp': 'اختار منطقتك', 'mw.ckh': 'اختار منطقتك وهتعرف رسوم الزيارة وأقرب ميعاد.', 'mw.cov': 'بنوصل', 'mw.fee': 'رسوم الزيارة', 'mw.van': 'أقرب ميعاد', 'mw.today': 'النهارده', 'mw.tom': 'بكرة', 'bn.cg': 'القاهرة والجيزة', 'bn.alx': 'الإسكندرية', 'mw.h': 'الورشة<br>بتيجيلك.', 'mw.p': 'تركيب إطارات وتغيير بطارية وزيت في بيتك أو شغلك، من غير ما تضيّع يومك.', 'mw.b': 'اطلب زيارة',
  'mw.s1': 'فروع بنخدم منها', 'mw.s2': 'خدمات في الزيارة',
  'mw.do': 'إيه اللي بتعمله', 'mw.dop': 'أشهر الشغل اللي بيتعمل في مكانك.',
  'mw.d1': 'تركيب إطارات', 'mw.d1p': 'تركيب وترصيص على عربية الورشة.', 'mw.d2': 'تغيير بطارية', 'mw.d2p': 'فحص وتركيب بطارية جديدة.', 'mw.d3': 'تغيير زيت', 'mw.d3p': 'زيت وفلتر في مكانك.', 'mw.d4': 'فحص مجاني', 'mw.d4p': 'فحص للعربية مع الزيارة.',
  'mw.how': 'بتتم إزاي', 'mw.howp': 'ثلاث خطوات.', 'mw.h1': 'اطلب الزيارة', 'mw.h1p': 'اختار الخدمة وقولنا العنوان.', 'mw.h2': 'بنأكد الميعاد', 'mw.h2p': 'بنكلمك ونحدد الوقت.', 'mw.h3': 'الفريق يوصلك', 'mw.h3p': 'بنخلص الشغل ونفحص قبل ما نمشي.',
  'mw.fq': 'أسئلة عن الورشة المتنقلة', 'mw.fqp': 'لو محتاج حاجة اتصل بنا.',
  'mw.q1': 'بتغطوا أنهي مناطق؟', 'mw.a1': 'القاهرة الكبرى والإسكندرية. اختار منطقتك من أول الصفحة وهتعرف لو بنوصلها ورسوم الزيارة كام.', 'mw.q2': 'السعر بيختلف؟', 'mw.a2': 'بنقولك السعر قبل ما نبدأ.',
  'mw.cta': 'جاهز تطلب زيارة؟', 'mw.ctap': 'اختار الخدمة والعنوان وإحنا هنأكد معاك.',
});
const d = [['tire', 'Tire fitting', 'Mounting and balancing on the van.'], ['bat', 'Battery swap', 'Test and fit a new battery.'], ['oil', 'Oil change', 'Oil and filter at your spot.'], ['shield', 'Free inspection', 'A check-up with the visit.']];
const mwImg = ['/img/f/cat-tires.webp', '/img/f/cat-batteries.webp', '/img/f/cat-oil.webp', '/img/f/cat-care.webp'];
/** Area checker at the top of the page: pick an area, see the visit fee and the earliest van (demo areas and fees). */
const opts = (g: 1 | 2) => `<optgroup label="${g === 1 ? tr('bn.cg', 'Cairo & Giza') : tr('bn.alx', 'Alexandria')}">${areas.filter((a) => a.g === g).map((a) => `<option value="${a.k}"${areaOf()?.k === a.k ? ' selected' : ''}>${isAr() ? a.ar : a.en}</option>`).join('')}</optgroup>`;
const result = () => {
  const a = areaOf();
  if (!a) return `<p class="hint">${tr('mw.ckh', 'Pick your area to see the visit fee and the earliest time.')}</p>`;
  const e = earliest();
  return `<p class="ok">${ic('check')}<span>${tr('mw.cov', 'We cover')} ${isAr() ? a.ar : a.en}</span></p><dl><div><dt>${tr('mw.fee', 'Visit fee')}</dt><dd>${money(a.fee)}</dd></div><div><dt>${tr('mw.van', 'Earliest time')}</dt><dd>${e.day === 'today' ? tr('mw.today', 'Today') : tr('mw.tom', 'Tomorrow')} · ${e.time}</dd></div></dl>`;
};
const checker = () => `<div class="mwchk"><span class="lab">${tr('mw.ck', 'Check your area')}</span><select class="sel" data-areasel aria-label="${tr('mw.ck', 'Check your area')}"><option value=""${areaOf() ? '' : ' selected'}>${tr('mw.ckp', 'Choose your area')}</option>${opts(1)}${opts(2)}</select><div class="mwr" id="mwR">${result()}</div></div>`;
addEventListener('areachange', () => { const r = $('#mwR'); if (r) r.innerHTML = result(); });
const render = () => hero({ v: 'ink', aside: `<div class="xmedia"><img src="/img/f/mw-van.webp" alt="" style="object-position:50% 50%" fetchpriority="high"/></div>${checker()}`, crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('mw.crumb', 'Mobile Workshop')]], title: tr('mw.h', 'The workshop<br>comes to you.'), lead: tr('mw.p', 'Tire fitting, battery and oil changes at your home or office, without losing your day.'), ctas: `<a class="btn btn-brand" href="/shop/book/?s=mobile">${ic('cal')}${tr('mw.bo', 'Book online')}</a><a class="btn btn-ghost" href="https://wa.me/" target="_blank" rel="noopener">${ic('chat')}${tr('mw.wa', 'WhatsApp your location')}</a><a class="btn btn-ghost" href="tel:19725">${ic('phone')}${tr('mw.call', 'Call 19725')}</a>` })
  + `<section class="xs"><div class="wrap">${sectionHead(tr('mw.do', 'What it does'), tr('mw.dop', 'Common jobs done where you are.'))}<div class="osv mwc">${d.map(([i, t, p], n) => `<div class="rv"><img src="${mwImg[n]}" alt="" loading="lazy"/><div class="mwc-t"><span class="ico">${ic(i)}</span><h3>${tr('mw.d' + (n + 1), t)}</h3><p>${tr('mw.d' + (n + 1) + 'p', p)}</p></div></div>`).join('')}</div></div></section>`
  + `<section class="xs sstep"><img class="sstep-bg" src="/img/mobile.webp" alt="" loading="lazy" style="object-position:40% 50%"/><div class="wrap">${sectionHead(tr('mw.how', 'How it works'), tr('mw.howp', 'Three steps.'))}<div class="sst">${[['Request a visit', 'Pick the service and tell us the address.'], ['We confirm the time', 'We call and set a time.'], ['The team arrives', 'We do the job and check before we leave.']].map(([t, p], n) => `<div class="rv"><span class="no">0${n + 1}</span><h3>${tr('mw.h' + (n + 1), t)}</h3><p>${tr('mw.h' + (n + 1) + 'p', p)}</p></div>`).join('')}</div></div></section>`
  + faq(tr('mw.fq', 'Mobile Workshop questions'), tr('mw.fqp', 'Need something? Call us.'), [[tr('mw.q1', 'Which areas do you cover?'), tr('mw.a1', 'Greater Cairo and Alexandria. Pick your area at the top of the page to see if we cover it and the visit fee.')], [tr('mw.q2', 'Does the price change?'), tr('mw.a2', 'We tell you the price before we start.')]])
  + ctaBand({ img: '/img/mobile.webp', pos: '40% 50%', title: tr('mw.cta', 'Ready to request a visit?'), lead: tr('mw.ctap', 'Pick the service and address and we will confirm.'), ctas: `<a class="btn btn-brand" href="/shop/book/?s=mobile">${tr('mw.b', 'Request a visit')}</a>` });
page(render);
