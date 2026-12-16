import { isAr } from './shell';

export const L = <T,>(en: T, ar: T): T => (isAr() ? ar : en);
type B<T> = { en: T; ar: T };
export type Svc = {
  id: string; book: string; img: string; pos: string; ic: string; price: number | null;
  title: B<string>; lead: B<string>; short: B<string>; incl: B<string[]>; signs: B<[string, string][]>; steps: B<[string, string][]>; faq: B<[string, string][]>;
  priceNote: B<string>;
};

export const svcs: Svc[] = [
  {
    id: 'tires', book: 'fitting', img: '/img/x/s-fitting.webp', pos: '50% 50%', ic: 'tire', price: null,
    title: { en: 'Tire fitting', ar: 'تركيب الإطارات' },
    lead: { en: 'New tires fitted properly: mounted, balanced and checked before you drive off.', ar: 'بنركّب إطاراتك الجديدة صح: تركيب، وزن، وفحص قبل ما تمشي.' },
    short: { en: 'New or existing tires, mounted and balanced by certified technicians.', ar: 'إطارات جديدة أو قديمة، تتركّب وتتوزن على إيد فنيين معتمدين.' },
    incl: { en: ['Mounting and demounting on modern machines', 'New valves and torque to spec', 'Balance check on every wheel', 'Old tire disposal'], ar: ['تركيب وفك على ماكينات حديثة', 'بلبل جديدة وربط بالعزم المظبوط', 'فحص وزن لكل عجلة', 'التخلص من الإطار القديم'] },
    signs: { en: [['You just bought new tires', 'Fit them the same day, at a branch or at home.'], ['The tread is worn or the sidewall is damaged', 'We check it and tell you straight if it needs replacing.'], ['Slow leaks or repeated flats', 'We find the cause before putting a new tire on.']], ar: [['اشتريت إطارات جديدة', 'بنركّبها في نفس اليوم، في الفرع أو في بيتك.'], ['الدرجة اتآكلت أو الجنب اتأذى', 'بنفحصه وبنقولك بصراحة لو محتاج تغيير.'], ['هواء بينزل بالراحة أو بنشر كتير', 'بنلاقي السبب قبل ما نركّب إطار جديد.']] },
    steps: { en: [['Book a time', 'Pick the service, the branch and a slot.'], ['Confirmed right away', 'You get the confirmation by SMS and WhatsApp.'], ['Fit and road-check', 'We fit, balance and check before you leave.']], ar: [['احجز ميعاد', 'اختار الخدمة والفرع والوقت.'], ['التأكيد على طول', 'التأكيد بيوصلك برسالة وعلى واتساب.'], ['تركيب وفحص', 'بنركّب ونوزن ونفحص قبل ما تمشي.']] },
    faq: { en: [['How long does it take?', 'Usually under an hour for four tires. You see the time when you book.'], ['Is fitting free?', 'Fitting is free at any NACITA branch when you buy the tires from us.'], ['Can you fit tires I bought elsewhere?', 'Yes. Book a tire fitting and you see the price before you confirm.']], ar: [['بياخد قد إيه؟', 'عادةً أقل من ساعة لأربع إطارات، والوقت بيظهرلك وإنت بتحجز.'], ['التركيب ببلاش؟', 'التركيب مجاني في أي فرع من فروع ناسيتا لو اشتريت الإطارات منّا.'], ['بتركّبوا إطارات اشتريتها من مكان تاني؟', 'أيوه. احجز تركيب إطارات وهتشوف السعر قبل ما تأكد.']] },
    priceNote: { en: 'Free at any branch with tires bought from us', ar: 'مجاني في أي فرع مع الإطارات اللي بتشتريها منّا' },
  },
  {
    id: 'balancing', book: 'balancing', img: '/img/x/s-balancing.webp', pos: '50% 50%', ic: 'tire', price: 250,
    title: { en: 'Wheel balancing', ar: 'ترصيص الكفرات' },
    lead: { en: 'A smooth ride and even tire wear, from a precise spin balance on every wheel.', ar: 'مشوار هادي وإطارات بتتآكل بالتساوي، بترصيص دقيق لكل عجلة.' },
    short: { en: 'Precise balancing for a steady ride.', ar: 'ترصيص دقيق عشان عربيتك تمشي ثابتة.' },
    incl: { en: ['Spin balance on a calibrated machine', 'Weights placed wheel by wheel', 'Rim and tire inspection', 'Final re-check'], ar: ['ترصيص على ماكينة معايرة', 'أوزان بتتحط عجلة عجلة', 'فحص الجنط والإطار', 'مراجعة أخيرة'] },
    signs: { en: [['The steering wheel shakes at speed', 'Usually a sign a wheel is out of balance.'], ['Tread wears unevenly', 'Balancing slows down patchy wear.'], ['New tires or after a pothole', 'Balance again so the ride stays smooth.']], ar: [['الدريكسيون بيهتز مع السرعة', 'غالبًا عجلة مش مترصصة.'], ['الدرجة بتتآكل مش متساوي', 'الترصيص بيبطّئ التآكل المتقطع.'], ['إطارات جديدة أو بعد مطب جامد', 'رصّص تاني عشان المشوار يفضل هادي.']] },
    steps: { en: [['Wheels off', 'We remove and clean each wheel.'], ['Spin and balance', 'The machine finds the heavy spots; we add weights.'], ['Refit and check', 'We torque the wheels and re-check.']], ar: [['فك العجلات', 'بنفك كل عجلة ونضفها.'], ['لف وترصيص', 'الماكينة بتحدد الأماكن التقيلة وبنضيف أوزان.'], ['تركيب ومراجعة', 'بنربط العجلات بالعزم وبنراجع.']] },
    faq: { en: [['How often should I balance?', 'When you fit new tires, rotate them, or feel vibration at speed.'], ['Is the vehicle inspection included?', 'Yes. A free vehicle inspection comes with every service.']], ar: [['كل قد إيه أرصّص؟', 'لما تركّب إطارات جديدة أو تبدّلها، أو لو حسّيت اهتزاز مع السرعة.'], ['الفحص مشمول؟', 'أيوه. فحص السيارة المجاني مع أي خدمة.']] },
    priceNote: { en: 'Per car · vehicle inspection included', ar: 'للعربية · الفحص مشمول' },
  },
  {
    id: 'alignment', book: 'alignment', img: '/img/x/s-alignment.webp', pos: '50% 50%', ic: 'car', price: 150,
    title: { en: 'Wheel alignment', ar: 'ضبط الزوايا' },
    lead: { en: 'Set the angles so tires wear evenly and the car tracks straight.', ar: 'بنضبط زوايا العجل عشان الإطارات تعيش أكتر والعربية تمشي مستقيمة.' },
    short: { en: 'Set the angles so tires last longer.', ar: 'ضبط زوايا العجل عشان الإطارات تعيش أكتر.' },
    incl: { en: ['Camber, caster and toe measured', 'Computer alignment to maker specs', 'Before and after readout', 'Short test drive'], ar: ['قياس الكامبر والكاستر والتو', 'ضبط بالكمبيوتر على مواصفات المصنّع', 'قراءة قبل وبعد', 'تجربة قيادة قصيرة'] },
    signs: { en: [['The car pulls to one side', 'Alignment is the first thing to check.'], ['Steering wheel is off-center', 'It should sit straight when you drive straight.'], ['Tire edges wear fast', 'Bad angles chew the edges first.']], ar: [['العربية بتسحب لناحية', 'ضبط الزوايا أول حاجة تتفحص.'], ['الدريكسيون مش مستقيم', 'المفروض يبقى مستقيم وإنت ماشي مستقيم.'], ['حواف الإطار بتتآكل بسرعة', 'الزوايا الغلط بتاكل الحواف الأول.']] },
    steps: { en: [['Drive on the rack', 'We clamp sensors to each wheel.'], ['Read the angles', 'The computer shows what is off.'], ['Adjust and confirm', 'We set it to spec and print the result.']], ar: [['العربية على الرافعة', 'بنركّب حساسات على كل عجلة.'], ['قراءة الزوايا', 'الكمبيوتر بيوري إيه اللي غلط.'], ['ضبط وتأكيد', 'بنظبط على المواصفات ونطبع النتيجة.']] },
    faq: { en: [['When should I align?', 'After new tires, a hard knock, or if the car pulls.'], ['Does it come with a report?', 'Yes, you get the before and after readout.']], ar: [['أضبط الزوايا إمتى؟', 'بعد إطارات جديدة أو خبطة جامدة أو لو العربية بتسحب.'], ['فيه تقرير؟', 'أيوه، بتاخد قراءة قبل وبعد.']] },
    priceNote: { en: 'Per car · vehicle inspection included', ar: 'للعربية · الفحص مشمول' },
  },
  {
    id: 'nitrogen', book: 'nitrogen', img: '/img/x/s-nitrogen.webp', pos: '50% 50%', ic: 'oil', price: 300,
    title: { en: 'Nitrogen inflation', ar: 'نفخ بالنيتروجين' },
    lead: { en: 'Steadier pressure and fewer top-ups, especially in the heat and on long trips.', ar: 'ضغط أثبت ومرات نفخ أقل، خصوصًا في الحر وعلى السفر.' },
    short: { en: 'Nitrogen for steadier pressure.', ar: 'نفخ بالنيتروجين لضغط ثابت.' },
    incl: { en: ['Air purged from every tire', 'Filled with nitrogen to the right pressure', 'Fresh valve caps', 'Spare checked too'], ar: ['تفريغ الهوا من كل إطار', 'نفخ بالنيتروجين على الضغط المظبوط', 'أغطية بلبل جديدة', 'الاستبن كمان بيتفحص'] },
    signs: { en: [['Pressure drops often', 'Nitrogen leaks out more slowly than air.'], ['Long trips and hot roads', 'Pressure stays steadier as temperature changes.'], ['Fleets and daily drivers', 'Fewer pressure checks to keep up with.']], ar: [['الضغط بينزل كتير', 'النيتروجين بيتسرّب أبطأ من الهوا.'], ['سفر طويل وطرق سخنة', 'الضغط بيفضل أثبت مع تغيّر الحرارة.'], ['أساطيل وسواقة يومية', 'مراجعات ضغط أقل.']] },
    steps: { en: [['Release the air', 'We empty each tire.'], ['Fill with nitrogen', 'Refill to the pressure on your door sticker.'], ['Check and cap', 'Final reading and new caps.']], ar: [['تفريغ الهوا', 'بنفضّي كل إطار.'], ['نفخ بالنيتروجين', 'بنملا على الضغط المكتوب على ملصق الباب.'], ['فحص وأغطية', 'قراءة أخيرة وأغطية جديدة.']] },
    faq: { en: [['Do I need to keep topping up with nitrogen?', 'You can top up with normal air in a pinch. Nitrogen is best for the full fill.'], ['Is it worth it?', 'It helps pressure stay steady. We are happy to tell you if it suits how you drive.']], ar: [['لازم أكمّل نيتروجين كل مرة؟', 'تقدر تكمّل بهوا عادي في الضرورة. النيتروجين أحسن في الملء الكامل.'], ['يستاهل؟', 'بيساعد الضغط يفضل ثابت. وبنقولك لو بيناسب طريقة سواقتك.']] },
    priceNote: { en: 'Per car · vehicle inspection included', ar: 'للعربية · الفحص مشمول' },
  },
  {
    id: 'nontire', book: 'battery', img: '/img/x/s-battery.webp', pos: '50% 50%', ic: 'bat', price: 500,
    title: { en: 'Battery, A/C and more', ar: 'بطارية وتكييف وأكتر' },
    lead: { en: 'Battery testing and fitting, A/C recharging, oil changes and brake checks, all in one visit.', ar: 'فحص وتركيب بطاريات، وشحن تكييف، وتغيير زيت، وفحص فرامل، كله في زيارة واحدة.' },
    short: { en: 'Batteries, A/C recharging, oil changes and brake checks.', ar: 'بطاريات، وشحن تكييف، وتغيير زيت، وفحص فرامل.' },
    incl: { en: ['Battery test and fitting', 'A/C recharging', 'Oil and filter change', 'Brake check'], ar: ['فحص وتركيب بطارية', 'شحن التكييف', 'تغيير الزيت والفلتر', 'فحص الفرامل'] },
    signs: { en: [['Slow starts or a warning light', 'We test the battery on the spot.'], ['The A/C is not cold', 'We check the system and recharge it.'], ['Noise when braking', 'We inspect the pads and discs.']], ar: [['تشغيل تقيل أو لمبة تحذير', 'بنفحص البطارية في المكان.'], ['التكييف مش بيبرّد', 'بنفحص السيستم ونشحنه.'], ['صوت مع الفرامل', 'بنفحص الفحمات والديسكات.']] },
    steps: { en: [['Tell us the problem', 'Book online or call 19725.'], ['We check first', 'Free inspection, then a clear price.'], ['Fix and test', 'We do the work and test before you go.']], ar: [['قولنا المشكلة', 'احجز أونلاين أو اتصل 19725.'], ['بنفحص الأول', 'فحص مجاني وبعدين سعر واضح.'], ['إصلاح واختبار', 'بنخلّص الشغل ونجرّب قبل ما تمشي.']] },
    faq: { en: [['Do I need to book for a battery?', 'You can book, or come in. We test it first and tell you if it needs replacing.'], ['Can the Mobile Workshop do this?', 'Yes. Battery swaps and oil changes can be done at your home or office.']], ar: [['لازم أحجز عشان البطارية؟', 'تقدر تحجز أو تيجي على طول. بنفحصها الأول ونقولك لو محتاجة تغيير.'], ['الورشة المتنقلة بتعمل ده؟', 'أيوه. تغيير البطارية والزيت ممكن يتم في بيتك أو شغلك.']] },
    priceNote: { en: 'Battery test is free. A/C recharging starts from EGP 500', ar: 'فحص البطارية مجاني، وشحن التكييف يبدأ من ٥٠٠ جنيه' },
  },
];
export const byId = (id: string) => svcs.find((s) => s.id === id) ?? svcs[0];
