import { L } from './svcdata';
export { L };
export type Post = { id: string; kind: 'tips' | 'sailun' | 'nacita'; img: string; pos: string; date: string; min: number; tag: [string, string]; title: [string, string]; ex: [string, string]; body: [string[], string[]] };
export const posts: Post[] = [
  { id: 'tire-pressure', kind: 'tips', img: '/img/x/s-nitrogen.webp', pos: '50% 50%', date: '2026-11-12', min: 3, tag: ['Tips', 'نصايح'],
    title: ['How to check your tire pressure at home', 'إزاي تفحص ضغط الإطارات في البيت'],
    ex: ['A two-minute habit that saves tires and fuel.', 'عادة بتاخد دقيقتين وبتوفر إطارات وبنزين.'],
    body: [['Check pressure when the tires are cold, ideally before you drive or after the car has rested for a few hours.', 'Use the pressure printed on the sticker inside the driver door, not the number on the tire sidewall.', 'Check once a month and before long trips. Do not forget the spare.', 'If one tire keeps losing air, book a check. It may be a slow leak or a valve problem.'], ['افحص الضغط والإطارات باردة، يفضّل قبل ما تمشي أو بعد ما العربية ترتاح كام ساعة.', 'استخدم الضغط المكتوب على الملصق جوه باب السواق، مش الرقم اللي على جنب الإطار.', 'افحص مرة كل شهر وقبل السفر. ومتنساش الاستبن.', 'لو إطار بيفقد هوا باستمرار، احجز فحص. ممكن يكون نشر بطيء أو مشكلة في البلبل.']] },
  { id: 'when-replace', kind: 'tips', img: '/img/x/s-tread.webp', pos: '30% 50%', date: '2026-10-28', min: 4, tag: ['Tips', 'نصايح'],
    title: ['When should you replace your tires?', 'إمتى تغيّر إطاراتك؟'],
    ex: ['Simple signs that the tread, age or damage says it is time.', 'علامات بسيطة بتقولك إن الوقت جه.'],
    body: [['Look at the tread. If the wear bars are level with the rubber, the tire is done.', 'Cracks, bulges or cuts on the sidewall mean replace now, whatever the tread says.', 'Tires age even when unused. If yours are many years old, have them checked.', 'Uneven wear usually points to alignment or pressure, so fix the cause with the new set.'], ['بص على الدرجة. لو مؤشرات التآكل بقت في مستوى المطاط، الإطار خلص.', 'شقوق أو انتفاخ أو قطع في الجنب معناها غيّر فورًا، مهما كانت الدرجة.', 'الإطارات بتكبر حتى لو مش مستخدمة. لو إطاراتك قديمة، اتفحص.', 'التآكل الغير متساوي غالبًا سببه الزوايا أو الضغط، فصلّح السبب مع الطقم الجديد.']] },
  { id: 'battery-summer', kind: 'tips', img: '/img/x/s-battery.webp', pos: '50% 50%', date: '2026-09-15', min: 3, tag: ['Care', 'عناية'],
    title: ['Why car batteries fail in summer', 'ليه بطاريات العربيات بتضعف في الصيف'],
    ex: ['Heat is harder on a battery than winter. Here is what to watch.', 'الحر أصعب على البطارية من الشتا. دي أهم العلامات.'],
    body: [['Heat speeds up the chemical wear inside a battery, so it weakens quietly and fails when you least expect.', 'Slow starts, dim lights or a warning light are early signs.', 'A quick battery test is free at our branches and takes minutes.', 'Short trips and lots of A/C use also drain a battery faster.'], ['الحر بيسرّع التآكل الكيميائي جوه البطارية، فبتضعف بهدوء وتقع في وقت مش متوقع.', 'تشغيل تقيل أو إضاءة ضعيفة أو لمبة تحذير علامات بدري.', 'اختبار البطارية السريع مجاني في فروعنا وبياخد دقايق.', 'المشاوير القصيرة وكتر استخدام التكييف بيفضّوا البطارية أسرع.']] },
  { id: 'alignment-new-tires', kind: 'tips', img: '/img/x/s-alignment.webp', pos: '50% 50%', date: '2026-12-01', min: 3, tag: ['Tips', 'نصايح'],
    title: ['Why alignment matters after new tires', 'ليه ضبط الزوايا مهم بعد الإطارات الجديدة'],
    ex: ['New tires deserve straight angles. Here is why.', 'الإطارات الجديدة تستاهل زوايا مظبوطة. وده السبب.'],
    body: [['Bad angles wear a new tire unevenly, sometimes within a few thousand kilometres.', 'Alignment sets the wheels to the maker angles so the car tracks straight.', 'If the steering wheel is off-centre or the car pulls to one side, check alignment first.', 'Book it together with fitting so you only visit once.'], ['الزوايا الغلط بتاكل الإطار الجديد مش متساوي، وأحيانًا في كام ألف كيلو.', 'ضبط الزوايا بيرجّع العجل لزوايا المصنّع فتمشي العربية مستقيمة.', 'لو الدريكسيون مش في النص أو العربية بتسحب لناحية، افحص الزوايا الأول.', 'احجزها مع التركيب عشان تزورنا مرة واحدة.']] },
  { id: 'fitting-day', kind: 'tips', img: '/img/x/s-fitting.webp', pos: '50% 50%', date: '2026-11-20', min: 3, tag: ['Care', 'عناية'],
    title: ['What happens during a tire fitting', 'إيه اللي بيحصل وقت تركيب الإطارات'],
    ex: ['From the lift to the final torque check, step by step.', 'من الرافعة لحد ربط العجل، خطوة بخطوة.'],
    body: [['The wheels come off and the old tires are removed from the rims.', 'New tires are mounted, new valves fitted and each wheel is balanced.', 'Wheels go back on and are tightened to the right torque.', 'A final pressure check and a quick road check finish the job.'], ['بنفك العجلات ونشيل الإطارات القديمة من الجنوط.', 'بنركّب الإطارات الجديدة وبلبل جديدة وبنرصّص كل عجلة.', 'بنرجّع العجلات ونربطها بالعزم المظبوط.', 'فحص ضغط أخير وتجربة طريق سريعة وخلصنا.']] },
  { id: 'sailun-range', kind: 'sailun', img: '/img/f/p-sailun-elite.webp', pos: '50% 50%', date: '2026-11-03', min: 2, tag: ['Sailun', 'Sailun'],
    title: ['Sailun range now in every NACITA branch', 'تشكيلة Sailun بقت في كل فروع ناسيتا'],
    ex: ['Sailun tires are available across our branches and online.', 'إطارات Sailun متاحة في فروعنا وأونلاين.'],
    body: [['NACITA is the exclusive distributor of Sailun tires in Egypt.', 'The range is available at every branch and in the online shop, with free fitting on purchase.', 'Ask any branch for the right size for your car.'], ['ناسيتا هي الوكيل الحصري لإطارات Sailun في مصر.', 'التشكيلة متاحة في كل فرع وفي المتجر أونلاين، مع تركيب مجاني عند الشراء.', 'اسأل أي فرع عن المقاس المناسب لعربيتك.']] },
  { id: 'mobile-workshop', kind: 'nacita', img: '/img/f/mw-van.webp', pos: '50% 50%', date: '2026-08-20', min: 2, tag: ['NACITA', 'ناسيتا'],
    title: ['The Mobile Workshop reaches more areas', 'الورشة المتنقلة بتوصل لمناطق أكتر'],
    ex: ['Tire fitting, battery and oil changes at your door.', 'تركيب إطارات وتغيير بطارية وزيت عند بابك.'],
    body: [['Our Mobile Workshop now serves more areas of Greater Cairo.', 'It fits tires and changes batteries and oil at your home or office.', 'Call 19725 to check that your area is covered.'], ['الورشة المتنقلة بقت بتخدم مناطق أكتر في القاهرة الكبرى.', 'بتركّب إطارات وبتغيّر بطارية وزيت في بيتك أو شغلك.', 'اتصل 19725 عشان تتأكد إن منطقتك مغطّاة.']] },
];
export const byPost = (id: string) => posts.find((p) => p.id === id) ?? posts[0];
export const fdate = (d: string) => new Date(d).toLocaleDateString(document.documentElement.lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
