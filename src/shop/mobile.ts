import { page, crumb, ctaBand, sectionHead, faq, ic, reg, tr, $, $$, gsap } from './x';
import './mw.css';
import { areaOf, earliest, isAr, money, pickArea } from './shell';
import { areas } from './areas';
import { ScrollTrigger, reduce } from './motion';

/*
 * Mobile Workshop page.
 * Durations, steps, van kit and payment wording are demo content based on how mobile tyre services
 * usually run; NACITA has to confirm them (and the areas and fees in ./areas) before launch.
 */
reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'mw.crumb': 'الورشة المتنقلة', 'mw.bo': 'احجز أونلاين', 'mw.wa': 'أرسل موقعك على واتساب', 'mw.call': 'اتصل 19725', 'mw.ck': 'شوف منطقتك', 'mw.ckp': 'اختار منطقتك', 'mw.ckh': 'اختار منطقتك وهتعرف رسوم الزيارة وأقرب ميعاد.', 'mw.cov': 'بنوصل', 'mw.fee': 'رسوم الزيارة', 'mw.van': 'أقرب ميعاد', 'mw.today': 'النهارده', 'mw.tom': 'بكرة', 'bn.cg': 'القاهرة والجيزة', 'bn.alx': 'الإسكندرية', 'mw.h': 'الورشة<br>بتيجيلك.', 'mw.p': 'تركيب إطارات وتغيير بطارية وزيت في بيتك أو شغلك، من غير ما تضيّع يومك.', 'mw.b': 'اطلب زيارة',
  'mw.fq': 'أسئلة عن الورشة المتنقلة', 'mw.fqp': 'لو محتاج حاجة اتصل بنا.',
  'mw.q1': 'بتغطوا أنهي مناطق؟', 'mw.a1': 'القاهرة الكبرى والإسكندرية. اختار منطقتك من أول الصفحة وهتعرف لو بنوصلها ورسوم الزيارة كام.', 'mw.q2': 'السعر بيختلف؟', 'mw.a2': 'بنقولك السعر قبل ما نبدأ.',
  'mw.cta': 'جاهز تطلب زيارة؟', 'mw.ctap': 'اختار الخدمة والعنوان وفترة فاضية، والزيارة بتتأكد على طول.',
});
const L = (en: string, ar: string) => (isAr() ? ar : en);

/* ---------- 1. Jobs explorer ---------- */
type Job = { i: string; img: string; pos: string; t: [string, string]; min: [string, string]; p: [string, string]; inc: [string, string][]; need: [string, string]; more?: [string, string, string] };
const jobs: Job[] = [
  { i: 'tire', img: '/img/x/mw-job-tire.webp', pos: '40% 50%', t: ['Tire fitting', 'تركيب إطارات'], min: ['About 45 min for 4 tires', 'حوالي 45 دقيقة لـ 4 إطارات'],
    p: ['We take off the old tires and mount and balance the new ones on the machines in the van, right next to your car.', 'بنفك الإطارات القديمة ونركّب الجديدة ونرصّصها على المكن اللي جوه العربية، جنب عربيتك على طول.'],
    inc: [['Mounting and balancing in the van', 'تركيب وترصيص جوه عربية الورشة'], ['New valves and the right air pressure', 'بلوف جديدة وضغط هوا مظبوط'], ['Wheel nuts tightened to your car’s setting', 'ربط الصواميل بالعزم المظبوط لعربيتك'], ['Old tires taken away', 'بناخد الإطارات القديمة معانا']],
    need: ['Your wheel lock key, if your wheels have one.', 'مفتاح أمان الجنط، لو جنوطك فيها.'], more: ['/shop/products/?c=tires', 'Shop tires', 'تسوّق الإطارات'] },
  { i: 'bat', img: '/img/x/mw-job-battery.webp', pos: '45% 50%', t: ['Battery swap', 'تغيير بطارية'], min: ['About 20 min', 'حوالي 20 دقيقة'],
    p: ['We test the battery and the charging first, and change it only if it needs changing.', 'بنفحص البطارية والشحن الأول، ومش بنغيّرها غير لو محتاجة فعلًا.'],
    inc: [['Battery and charging test', 'فحص البطارية والدينامو'], ['Your car’s settings kept during the swap', 'بنحافظ على إعدادات عربيتك وإحنا بنغيّر'], ['Terminals cleaned and tightened', 'تنضيف الأقطاب وربطها'], ['Old battery taken for recycling', 'بناخد البطارية القديمة لإعادة التدوير']],
    need: ['The car keys, so we can start the car after.', 'مفاتيح العربية، عشان نشغّلها بعد التغيير.'], more: ['/shop/products/?c=bat', 'Shop batteries', 'تسوّق البطاريات'] },
  { i: 'oil', img: '/img/x/mw-job-oil.webp', pos: '45% 50%', t: ['Oil change', 'تغيير زيت'], min: ['About 30 min', 'حوالي 30 دقيقة'],
    p: ['Castrol oil and a new filter that match your car, with nothing spilled on the ground.', 'زيت كاسترول وفلتر جديد مناسبين لعربيتك، من غير ولا نقطة على الأرض.'],
    inc: [['Old oil drained into a closed tank', 'تفريغ الزيت القديم في تانك مقفول'], ['New oil filter', 'فلتر زيت جديد'], ['Other fluid levels checked', 'مراجعة مستوى باقي السوايل'], ['A sticker with the next change date', 'ستيكر بميعاد التغيير الجاي']],
    need: ['A flat spot where the car can stay still.', 'مكان مستوي تفضل العربية واقفة فيه.'], more: ['/shop/products/?c=oil', 'Shop oil', 'تسوّق الزيوت'] },
  { i: 'shield', img: '/img/x/mw-job-check.webp', pos: '55% 50%', t: ['Free inspection', 'فحص مجاني'], min: ['About 15 min, with any visit', 'حوالي 15 دقيقة، مع أي زيارة'],
    p: ['A quick check of the parts that wear out, sent to you on WhatsApp after the visit.', 'فحص سريع للحاجات اللي بتستهلك، وبنبعتلك النتيجة على واتساب بعد الزيارة.'],
    inc: [['Tire tread and pressure', 'عمق مداس الإطارات والضغط'], ['Battery health', 'حالة البطارية'], ['Oil, coolant and brake fluid', 'الزيت والمياه وزيت الفرامل'], ['Lights and wipers', 'الأنوار والمساحات']],
    need: ['Nothing. It comes with every visit.', 'ولا حاجة. بييجي مع كل زيارة.'], more: ['/shop/inspection/', 'About the inspection', 'عن الفحص'] },
];
let job = 0;
const feeLine = () => {
  const a = areaOf();
  return a
    ? `${ic('van')}<span>${L('Visit fee in', 'رسوم الزيارة في')} ${isAr() ? a.ar : a.en}: <b>${money(a.fee)}</b></span><button type="button" data-pick-area>${L('Change', 'غيّر')}</button>`
    : `${ic('van')}<button type="button" data-pick-area>${L('Pick your area to see the visit fee', 'اختار منطقتك وشوف رسوم الزيارة')}</button>`;
};
const panel = (n: number) => {
  const j = jobs[n];
  const P = (p: [string, string]) => L(p[0], p[1]);
  return `<div class="mwx-m"><img src="${j.img}" alt="${P(j.t)}" style="object-position:${j.pos}"/><span class="mwx-time">${ic('clock')}${P(j.min)}</span></div>
<div class="mwx-c"><h3>${P(j.t)}</h3><p>${P(j.p)}</p>
<div><span class="lab">${L('What’s included', 'بيشمل إيه')}</span><ul class="mwx-inc">${j.inc.map((x) => `<li>${ic('check')}<span>${P(x)}</span></li>`).join('')}</ul></div>
<div class="mwx-need">${ic('info')}<span><span class="lab">${L('Have ready', 'جهّز')}</span>${P(j.need)}</span></div>
<p class="mwx-fee" data-mwfee>${feeLine()}</p>
<div class="mwx-cta"><a class="btn btn-brand" href="/shop/book/?s=mobile">${ic('cal')}${L('Book this visit', 'احجز الزيارة دي')}</a>${j.more ? `<a class="btn btn-out" href="${j.more[0]}">${L(j.more[1], j.more[2])}</a>` : ''}</div></div>`;
};
const explorer = () => `<section class="xs mwx-s"><div class="wrap">${sectionHead(L('What we do at your door', 'بنعمل إيه عند بابك'), L('Pick a job to see what’s included, how long it takes and what to have ready.', 'اختار الشغل وشوف بيشمل إيه، بياخد قد إيه، وتجهّز إيه.'))}
<div class="mwx rv"><div class="mwx-tabs" role="tablist" aria-label="${L('Jobs', 'الخدمات')}">${jobs.map((j, n) => `<button type="button" role="tab" id="mwxt${n}" aria-controls="mwP" aria-selected="${n === job}" tabindex="${n === job ? 0 : -1}" data-mwx="${n}"><span class="ico">${ic(j.i)}</span><span class="tx"><b>${L(j.t[0], j.t[1])}</b><small>${L(j.min[0], j.min[1])}</small></span></button>`).join('')}</div>
<div class="mwx-p" id="mwP" role="tabpanel" aria-labelledby="mwxt${job}">${panel(job)}</div></div></div></section>`;
function setJob(n: number, focus = false) {
  if (n === job) return;
  job = n;
  $$('[data-mwx]').forEach((b) => { const on = Number(b.dataset.mwx) === n; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; if (on && focus) b.focus(); });
  const p = $('#mwP'); if (!p) return;
  p.setAttribute('aria-labelledby', 'mwxt' + n);
  p.innerHTML = panel(n);
  if (!reduce) gsap.fromTo(p.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out' });
}

/* ---------- 2. Inside the van (hotspots on /img/x/mw-van.webp) ---------- */
const kit: [number, number, string, string, string, string][] = [
  [27.5, 40, 'Tires on board', 'إطارات جاهزة معانا', 'The tires you ordered, or the common sizes for your car, racked and ready.', 'الإطارات اللي طلبتها، أو المقاسات المنتشرة لعربيتك، متعلّقة وجاهزة.'],
  [40, 27, 'Torque wrench and tools', 'مفتاح عزم وعدّة كاملة', 'Every wheel nut is tightened to the setting your car maker gives.', 'كل صامولة بتتربط بالعزم اللي الشركة المصنّعة محدداه.'],
  [35.8, 52, 'Tire changer and balancer', 'مكنة فك وتركيب وترصيص', 'Your tires are mounted and balanced on these machines, right next to your car.', 'الإطارات بتتركّب وتترصّص على المكن ده، جنب عربيتك على طول.'],
  [42.5, 42, 'Parts drawer', 'درج قطع الغيار', 'Valves, oil filters, balancing weights and battery terminals.', 'بلوف، فلاتر زيت، أوزان ترصيص وأقطاب بطاريات.'],
  [56, 58, 'Its own air and power', 'هوا وكهربا خاصين بيها', 'A compressor and power on board, so we need nothing from your home.', 'كمبروسر وكهربا جوه العربية، فمش محتاجين منك أي حاجة من البيت.'],
  [44, 70, 'Jack and stands', 'كريك وحوامل', 'Your car is lifted on level ground and held on stands while we work.', 'عربيتك بتترفع على أرض مستوية وبتتسند على حوامل وإحنا شغالين.'],
  [73, 45, 'A trained technician', 'فني متدرّب', 'From our branches, in NACITA uniform, and goes over the job with you.', 'من فروعنا، بلبس نسيتا، وبيراجع الشغل معاك.'],
];
// labels that would cover a neighbouring pin open to the left
const tipL = (n: number) => n === 0 || n === 2 || kit[n][0] > 60;
const also: [string, string][] = [['Battery tester', 'جهاز فحص بطاريات'], ['Oil drain tank', 'تانك تفريغ زيت'], ['Safety cones', 'أقماع أمان'], ['Fire extinguisher', 'طفاية حريق']];
let pin = 0;
const van = () => `<section class="xs ink mwv"><div class="wrap">${sectionHead(L('A tire bay on wheels', 'ورشة كاملة على عجل'), L('Tap a number to see what each part of the van does.', 'دوس على أي رقم وشوف كل حاجة في العربية بتعمل إيه.'))}
<div class="mwv-g"><div class="mwv-m rv"><img src="/img/x/mw-van.webp" alt="${L('Inside the NACITA Mobile Workshop van', 'جوه عربية ورشة نسيتا المتنقلة')}" loading="lazy"/>${kit.map(([x, y, e, a], n) => `<button type="button" class="pin${n === pin ? ' on' : ''}" style="--x:${x}%;--y:${y}%" data-pin="${n}" aria-label="${n + 1}. ${L(e, a)}">${n + 1}</button>`).join('')}<span class="mwv-tip${tipL(pin) ? ' l' : ''}" id="mwTip" style="--x:${kit[pin][0]}%;--y:${kit[pin][1]}%" aria-hidden="true">${L(kit[pin][2], kit[pin][3])}</span></div>
<ol class="mwv-l rv">${kit.map(([, , e, a, pe, pa], n) => `<li><button type="button" class="${n === pin ? 'on' : ''}" aria-expanded="${n === pin}" data-pin="${n}"><span class="n">${n + 1}</span><b>${L(e, a)}</b><p>${L(pe, pa)}</p></button></li>`).join('')}</ol></div>
<div class="mwv-also rv"><span class="lab">${L('Also on board', 'وكمان جوه العربية')}</span><ul>${also.map(([e, a]) => `<li>${ic('check')}${L(e, a)}</li>`).join('')}</ul></div></div></section>`;
function setPin(n: number) {
  pin = n;
  $$('.mwv [data-pin]').forEach((b) => { const on = Number(b.dataset.pin) === n; b.classList.toggle('on', on); if (b.hasAttribute('aria-expanded')) b.setAttribute('aria-expanded', String(on)); });
  const t = $('#mwTip'); if (!t) return;
  t.style.setProperty('--x', kit[n][0] + '%'); t.style.setProperty('--y', kit[n][1] + '%');
  t.classList.toggle('l', tipL(n));
  t.textContent = L(kit[n][2], kit[n][3]);
}

/* ---------- 3. The visit, step by step (scroll-driven) ---------- */
const steps: [string, string, string, string, string, string][] = [
  ['Book in a minute', 'احجز في دقيقة', 'Pick the job, your area and a time online, on WhatsApp or on 19725.', 'اختار الشغل ومنطقتك والميعاد أونلاين أو على واتساب أو على 19725.', 'Booked', 'تم الحجز'],
  ['Confirmed right away', 'التأكيد على طول', 'Time and price reach you by SMS and WhatsApp, and the van comes ready.', 'الميعاد والسعر بيوصلوك برسالة وعلى واتساب، والعربية بتيجي جاهزة.', 'Confirmed', 'تم التأكيد'],
  ['On the way', 'في الطريق', 'You get a WhatsApp message when the technician sets off, with their name.', 'بتوصلك رسالة واتساب لما الفني يتحرك، فيها اسمه.', 'On the way', 'في الطريق'],
  ['Safe set-up', 'تجهيز آمن', 'Cones out, your car lifted on level ground, and the free check starts.', 'بنحط الأقماع، نرفع العربية على أرض مستوية، ونبدأ الفحص المجاني.', 'Setting up', 'بنجهّز'],
  ['The job', 'الشغل', 'Most jobs take 20 to 45 minutes. You carry on with your day.', 'أغلب الشغل بياخد من 20 لـ 45 دقيقة، وانت تكمّل يومك عادي.', 'Working on your car', 'شغالين على عربيتك'],
  ['Check, pay, done', 'راجع وادفع وخلاص', 'We go over the work with you, you pay, and the old parts leave with us.', 'بنراجع الشغل معاك، تدفع، والقديم بيمشي معانا.', 'All done', 'خلصنا'],
];
let step = 0;
const hint = (n: number) => {
  if (n === 1) { const e = earliest(); return `${e.day === 'today' ? tr('mw.today', 'Today') : tr('mw.tom', 'Tomorrow')} · ${e.time}`; }
  return [L('We have your request', 'طلبك وصلنا'), '', L('About 25 min away', 'باقي حوالي 25 دقيقة'), L('Free inspection started', 'بدأ الفحص المجاني'), L('About 30 min left', 'باقي حوالي 30 دقيقة'), L('Inspection report sent on WhatsApp', 'تقرير الفحص اتبعت على واتساب')][n];
};
const pct = (n: number) => (n / (steps.length - 1)) * 100;
const cardFoot = () => { const a = areaOf(); return `<div><small>${L('Area', 'المنطقة')}</small><b>${a ? (isAr() ? a.ar : a.en) : '—'}</b></div><div><small>${tr('mw.fee', 'Visit fee')}</small><b>${a ? money(a.fee) : '—'}</b></div>`; };
const timeline = () => `<section class="xs mwt"><div class="wrap">${sectionHead(L('Your visit, step by step', 'زيارتك خطوة بخطوة'), L('From booking to driving off.', 'من الحجز لحد ما تتحرك بعربيتك.'))}
<div class="mwt-g"><aside class="mwt-card" aria-live="polite"><div class="mwt-top"><span class="lab">${L('Your visit', 'زيارتك')}</span><span class="mwt-live"><i></i>${L('Updates on WhatsApp', 'تحديثات على واتساب')}</span></div>
<div><small class="mwt-of" id="mwOf">${L(`Step ${step + 1} of ${steps.length}`, `خطوة ${step + 1} من ${steps.length}`)}</small><p class="mwt-st" id="mwSt">${L(steps[step][4], steps[step][5])}</p><p class="mwt-hint" id="mwHi">${hint(step)}</p></div>
<div class="mwt-trk" style="--p:${pct(step)}%"><span class="mwt-fill"></span>${steps.map((_, n) => `<i style="left:${pct(n)}%"></i>`).join('')}<span class="mwt-van">${ic('van')}</span></div>
<div class="mwt-foot" id="mwFt">${cardFoot()}</div></aside>
<div class="mwt-lw"><span class="mwt-line"></span><ol class="mwt-l">${steps.map(([e, a, pe, pa], n) => `<li class="${n === step ? 'on' : n < step ? 'past' : ''}" data-step="${n}"><span class="no">${n + 1}</span><h3>${L(e, a)}</h3><p>${L(pe, pa)}</p></li>`).join('')}</ol></div></div></div></section>`;
function setStep(n: number) {
  if (n === step && $('#mwSt')?.dataset.s === String(n)) return;
  step = n;
  $$('.mwt-l li').forEach((li, i) => { li.classList.toggle('on', i === n); li.classList.toggle('past', i < n); });
  const st = $('#mwSt'), hi = $('#mwHi'), of = $('#mwOf'), tk = $('.mwt-trk');
  if (!st || !hi || !of || !tk) return;
  st.dataset.s = String(n);
  st.textContent = L(steps[n][4], steps[n][5]); hi.textContent = hint(n);
  of.textContent = L(`Step ${n + 1} of ${steps.length}`, `خطوة ${n + 1} من ${steps.length}`);
  tk.style.setProperty('--p', pct(n) + '%');
  if (!reduce) gsap.fromTo([st, hi], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, ease: 'power2.out' });
}

/* ---------- 4. Before we arrive ---------- */
const prep = () => `<section class="xs tint"><div class="wrap">${sectionHead(L('Before we arrive', 'قبل ما نوصل'), L('Four small things make the visit quick.', 'أربع حاجات بسيطة تخلّي الزيارة أسرع.'))}
<ul class="mwp">${([
  ['pin', 'A flat, safe spot', 'مكان مستوي وآمن', 'A driveway, a garage or the car park at work. Not a slope or a busy road.', 'جراج أو مدخل بيت أو باركينج الشغل. مش منحدر ولا شارع زحمة.'],
  ['car', 'Room around the car', 'مساحة حوالين العربية', 'Space to open the doors on both sides, and a spot for the van close by.', 'مساحة تتفتح فيها الأبواب من الناحيتين، ومكان تركن فيه عربيتنا قريب.'],
  ['lock', 'Keys at hand', 'المفاتيح جاهزة', 'Someone with the keys and the wheel lock key at the start and the end.', 'حد معاه المفاتيح ومفتاح أمان الجنط في الأول والآخر.'],
  ['van', 'Nothing else', 'ولا حاجة تانية', 'We bring our own power, air and tools. You don’t need to stay by the car.', 'معانا الكهربا والهوا والعدّة. ومش لازم تفضل جنب العربية.'],
] as const).map(([i, e, a, pe, pa], n) => `<li class="rv"><span class="no">0${n + 1}</span><span class="ico">${ic(i)}</span><b>${L(e, a)}</b><p>${L(pe, pa)}</p></li>`).join('')}</ul></div></section>`;

/* ---------- 5. Home or branch ---------- */
const yes = () => `<span class="y">${ic('check')}${L('Yes', 'أيوه')}</span>`;
const cmp = () => {
  const rows: [string, string, string, string][] = [
    [L('Tire fitting and balancing', 'تركيب وترصيص الإطارات'), yes(), yes(), ''],
    [L('Battery and oil change', 'تغيير البطارية والزيت'), yes(), yes(), ''],
    [L('Wheel alignment', 'ظبط الزوايا'), `<span class="n">${L('At a branch', 'في الفرع')}</span>`, yes(), ''],
    [L('Brakes and bigger repairs', 'الفرامل والإصلاحات الكبيرة'), `<span class="n">${L('At a branch', 'في الفرع')}</span>`, yes(), ''],
    [L('Your time', 'وقتك'), `<b>${L('Carry on with your day', 'تكمّل يومك عادي')}</b>`, `<b>${L('Drive there and wait', 'تروح وتستنى')}</b>`, ''],
    [L('Extra cost', 'تكلفة زيادة'), `<b>${L('Visit fee by area', 'رسوم زيارة حسب المنطقة')}</b>`, `<b>${L('None', 'مفيش')}</b>`, ''],
  ];
  const col = (k: 1 | 2, cls: string, title: string, icon: string, cta: string) => `<div class="${cls} rv"><h3><span class="ico">${ic(icon)}</span>${title}</h3><ul>${rows.map((r) => `<li><span>${r[0]}</span>${r[k]}</li>`).join('')}</ul>${cta}</div>`;
  return `<section class="xs tint"><div class="wrap">${sectionHead(L('At home or at a branch?', 'في مكانك ولا في الفرع؟'), L('Most jobs work where you are. A few need a branch.', 'أغلب الشغل ينفع عندك، وفيه شغل محتاج فرع.'))}
<div class="mwc2">${col(1, 'hi', tr('mw.crumb', 'Mobile Workshop'), 'van', `<a class="btn btn-brand" href="/shop/book/?s=mobile">${ic('cal')}${L('Book a visit', 'احجز زيارة')}</a>`)}${col(2, '', L('Branch', 'الفرع'), 'building', `<a class="btn btn-out" href="/shop/branches/">${ic('pin')}${L('Find a branch', 'شوف أقرب فرع')}</a>`)}</div></div></section>`;
};

/* ---------- 6. Areas and fees ---------- */
const chips = (g: 1 | 2) => `<div><span class="lab">${g === 1 ? tr('bn.cg', 'Cairo & Giza') : tr('bn.alx', 'Alexandria')}</span><div class="mwa-c">${areas.filter((a) => a.g === g).map((a) => `<button type="button" data-mwa="${a.k}" aria-pressed="${areaOf()?.k === a.k}">${ic('check')}<span>${isAr() ? a.ar : a.en}</span><small>${money(a.fee)}</small></button>`).join('')}</div></div>`;
/** Every area and its fee, folded inside the area checker for whoever wants the whole list. */
const allAreas = () => `<details class="mwall"><summary>${L('All areas and fees', 'كل المناطق والرسوم')}${ic('chev')}</summary><div class="mwa">${chips(1)}${chips(2)}<p class="mwh">${L('Not on the list? Call 19725 and ask.', 'منطقتك مش موجودة؟ اتصل بـ 19725 واسأل.')}</p></div></details>`;

/* ---------- Hero area checker (comment 19) ---------- */
const opts = (g: 1 | 2) => `<optgroup label="${g === 1 ? tr('bn.cg', 'Cairo & Giza') : tr('bn.alx', 'Alexandria')}">${areas.filter((a) => a.g === g).map((a) => `<option value="${a.k}"${areaOf()?.k === a.k ? ' selected' : ''}>${isAr() ? a.ar : a.en}</option>`).join('')}</optgroup>`;
const result = () => {
  const a = areaOf();
  if (!a) return `<p class="mwh">${tr('mw.ckh', 'Pick your area to see the visit fee and the earliest time.')}</p>`;
  const e = earliest();
  return `<p class="ok">${ic('check')}<span>${tr('mw.cov', 'We cover')} ${isAr() ? a.ar : a.en}</span></p><dl><div><dt>${tr('mw.fee', 'Visit fee')}</dt><dd>${money(a.fee)}</dd></div><div><dt>${tr('mw.van', 'Earliest time')}</dt><dd>${e.day === 'today' ? tr('mw.today', 'Today') : tr('mw.tom', 'Tomorrow')} · ${e.time}</dd></div></dl>`;
};
const checker = () => `<div class="mwck"><span class="lab">${tr('mw.ck', 'Check your area')}</span><select class="sel" data-areasel aria-label="${tr('mw.ck', 'Check your area')}"><option value=""${areaOf() ? '' : ' selected'}>${tr('mw.ckp', 'Choose your area')}</option>${opts(1)}${opts(2)}</select><div class="mwr" id="mwR">${result()}</div>${allAreas()}</div>`;

/** Keep every place that shows the area in step: hero checker, job panel, visit card, area chips. */
addEventListener('areachange', () => {
  const r = $('#mwR'); if (r) r.innerHTML = result();
  const s = $<HTMLSelectElement>('.mwck [data-areasel]'); if (s) s.value = areaOf()?.k ?? '';
  const f = $('[data-mwfee]'); if (f) f.innerHTML = feeLine();
  const ft = $('#mwFt'); if (ft) ft.innerHTML = cardFoot();
  $$('[data-mwa]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mwa === areaOf()?.k)));
});
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const jb = t.closest<HTMLElement>('[data-mwx]'); if (jb) { setJob(Number(jb.dataset.mwx)); return; }
  const pb = t.closest<HTMLElement>('[data-pin]'); if (pb) { setPin(Number(pb.dataset.pin)); return; }
  const ab = t.closest<HTMLElement>('[data-mwa]'); if (ab) { pickArea(ab.dataset.mwa === areaOf()?.k ? null : ab.dataset.mwa!); return; }
  const sb = t.closest<HTMLElement>('.mwt-l li'); if (sb) setStep(Number(sb.dataset.step));
});
/** Arrow keys move between job tabs. */
document.addEventListener('keydown', (e) => {
  const b = (e.target as Element).closest?.<HTMLElement>('[data-mwx]'); if (!b) return;
  const fwd = isAr() ? ['ArrowLeft', 'ArrowDown'] : ['ArrowRight', 'ArrowDown'], back = isAr() ? ['ArrowRight', 'ArrowUp'] : ['ArrowLeft', 'ArrowUp'];
  const d = fwd.includes(e.key) ? 1 : back.includes(e.key) ? -1 : 0; if (!d) return;
  e.preventDefault(); setJob((job + d + jobs.length) % jobs.length, true);
});

let sts: ScrollTrigger[] = [];
function after() {
  sts.forEach((s) => s.kill()); sts = [];
  const l = $('.mwt-lw');
  if (!l) return;
  // One trigger for the whole list: the step is the last one whose top has passed the 58% line, so a fast scroll never skips a step.
  const sync = (p: number) => {
    l.style.setProperty('--lp', p.toFixed(3));
    const y = innerHeight * 0.58; let n = 0;
    $$('.mwt-l li').forEach((li, i) => { if (li.getBoundingClientRect().top <= y) n = i; });
    if (n !== step) setStep(n);
  };
  sts.push(ScrollTrigger.create({ trigger: l, start: 'top 58%', end: 'bottom 58%', onUpdate: (s) => sync(s.progress), onRefresh: (s) => sync(s.progress) }));
}

/* ---------- Hero: full-bleed photo of a visit, headline, actions and facts; the area checker docks under it ---------- */
const top = () => `<header class="mwhero"><div class="mwhero-bg"><img src="/img/x/mw-hero.webp" alt="${L('A NACITA technician fitting a tire on a driveway, next to the Mobile Workshop van', 'فني نسيتا بيركّب إطار قدام البيت، جنب عربية الورشة المتنقلة')}" fetchpriority="high"/></div>
<div class="wrap mwhero-crumb">${crumb([[tr('x.home', 'Home'), '/shop/'], [tr('mw.crumb', 'Mobile Workshop')]])}</div>
<div class="wrap mwhero-in"><h1 class="rv">${tr('mw.h', 'The workshop<br>comes to you.')}</h1>
<div class="mwhero-row rv"><div class="mwhero-side"><p>${tr('mw.p', 'Tire fitting, battery and oil changes at your home or office, without losing your day.')}</p>
<div class="mwhero-cta"><a class="btn btn-brand" href="/shop/book/?s=mobile">${ic('cal')}${tr('mw.bo', 'Book online')}</a><a class="btn mwhero-wa" href="https://wa.me/" target="_blank" rel="noopener">${ic('chat')}${tr('mw.wa', 'WhatsApp your location')}</a></div>
<a class="mwhero-call" href="tel:19725">${ic('phone')}<span>${L('Or call us on', 'أو كلّمنا على')} <b>19725</b></span></a></div>
<ul class="mwhero-facts">${([[L('20–45 min', '20–45 دقيقة'), L('for most jobs', 'لأغلب الشغل')], [String(areas.length), L('areas in Cairo and Alex', 'منطقة في القاهرة وإسكندرية')], [L('Free check', 'فحص مجاني'), L('with every visit', 'مع كل زيارة')]] as const).map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ul></div></div></header>
<div class="wrap mwhero-dock rv">${checker()}</div>`;

const render = () => top()
  + explorer() + cmp() + van() + timeline() + prep()
  + faq(tr('mw.fq', 'Mobile Workshop questions'), tr('mw.fqp', 'Need something? Call us.'), [
    [tr('mw.q1', 'Which areas do you cover?'), tr('mw.a1', 'Greater Cairo and Alexandria. Pick your area at the top of the page to see if we cover it and the visit fee.')],
    [L('How long does it take?', 'بياخد قد إيه؟'), L('Most jobs take 20 to 45 minutes once the van is set up. Four tires take about 45 minutes.', 'أغلب الشغل بياخد من 20 لـ 45 دقيقة بعد ما نجهّز. أربع إطارات بياخدوا حوالي 45 دقيقة.')],
    [L('Do I need to be there?', 'لازم أكون موجود؟'), L('Someone needs to hand over the keys at the start and check the work at the end. You don’t need to stay by the car.', 'لازم حد يسلّمنا المفاتيح في الأول ويراجع الشغل في الآخر. مش لازم تفضل جنب العربية.')],
    [L('How much space do you need?', 'محتاجين مساحة قد إيه؟'), L('A flat spot with room to open the car doors on both sides, and a place for the van to park close by.', 'مكان مستوي فيه مساحة تتفتح فيها أبواب العربية من الناحيتين، ومكان تركن فيه عربيتنا قريب.')],
    [L('What happens to my old parts?', 'القطع القديمة بتروح فين؟'), L('We take old tires, batteries and oil with us for recycling, unless you’d like to keep them.', 'بناخد الإطارات والبطاريات والزيت القديم معانا لإعادة التدوير، إلا لو حابب تحتفظ بيهم.')],
    [L('How do I pay?', 'بدفع إزاي؟'), L('Online when you book, or by card when the job is done.', 'أونلاين وانت بتحجز، أو بالكارت بعد ما نخلص.')],
    [tr('mw.q2', 'Does the price change?'), tr('mw.a2', 'We tell you the price before we start.')],
  ]).replace('class="xs"', 'class="xs tint"')
  + ctaBand({ img: '/img/x/mw-van.webp', pos: '50% 50%', title: tr('mw.cta', 'Ready to request a visit?'), lead: tr('mw.ctap', 'Pick the service, the address and a free window, and your visit is confirmed right away.'), ctas: `<a class="btn btn-brand" href="/shop/book/?s=mobile">${tr('mw.b', 'Request a visit')}</a>` });
page(render, after);
