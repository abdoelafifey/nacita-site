/**
 * Demo data for the branch picker and the Mobile Workshop.
 * NACITA has not sent the real branch addresses, opening hours, covered areas or visit fees yet,
 * so every value here is a placeholder to be replaced before launch.
 */

/** Branch address and opening hours, keyed by the branch's English name in ../branches. [en, ar] */
const H1: [string, string] = ['Daily · 9 AM – 10 PM', 'يوميًا · 9 ص – 10 م'];
const H2: [string, string] = ['Sat – Thu · 9 AM – 10 PM · Fri from 2 PM', 'السبت – الخميس · 9 ص – 10 م · الجمعة من 2 م'];
const H3: [string, string] = ['Sun – Thu · 9 AM – 6 PM', 'الأحد – الخميس · 9 ص – 6 م'];
export const branchInfo: Record<string, { addr: [string, string]; hours: [string, string] }> = {
  Zayed: { addr: ['26th of July Corridor, Sheikh Zayed City, Giza', 'محور 26 يوليو، مدينة الشيخ زايد، الجيزة'], hours: H1 },
  'Smart Village': { addr: ['Smart Village, Cairo–Alex Desert Road, Giza', 'القرية الذكية، طريق مصر إسكندرية الصحراوي، الجيزة'], hours: H3 },
  'El Mohandseen': { addr: ['Gameat El Dewal El Arabeya St, Mohandessin, Giza', 'شارع جامعة الدول العربية، المهندسين، الجيزة'], hours: H2 },
  Maadi: { addr: ['Road 9, Maadi, Cairo', 'شارع 9، المعادي، القاهرة'], hours: H2 },
  Shubra: { addr: ['Shubra St, Shubra, Cairo', 'شارع شبرا، شبرا، القاهرة'], hours: H2 },
  Sheraton: { addr: ['Abdel Hamid Badawy St, after Radisson Blu, Sheraton, Heliopolis', 'شارع عبد الحميد بدوي بعد راديسون بلو، شيراتون، مصر الجديدة'], hours: H1 },
  'Abo Bakr': { addr: ['Abu Bakr El Seddik St, Heliopolis, Cairo', 'شارع أبو بكر الصديق، مصر الجديدة، القاهرة'], hours: H2 },
  'El Faroukeya': { addr: ['El Faroukeya, Cairo', 'الفاروقية، القاهرة'], hours: H2 },
  Katameya: { addr: ['Ring Road, Katameya, New Cairo', 'الطريق الدائري، القطامية، القاهرة الجديدة'], hours: H1 },
  Obour: { addr: ['Cairo–Ismailia Road, Obour City', 'طريق مصر الإسماعيلية، مدينة العبور'], hours: H1 },
  'Al Rehab': { addr: ['Al Rehab City, New Cairo', 'مدينة الرحاب، القاهرة الجديدة'], hours: H2 },
  'El Tagamoaa': { addr: ['90th St, Fifth Settlement, New Cairo', 'شارع التسعين، التجمع الخامس، القاهرة الجديدة'], hours: H1 },
  Madinaty: { addr: ['Madinaty, Cairo–Suez Road', 'مدينتي، طريق القاهرة السويس'], hours: H2 },
  Heliopolis: { addr: ['El Merghany St, Heliopolis, Cairo', 'شارع الميرغني، مصر الجديدة، القاهرة'], hours: H2 },
  Smouha: { addr: ['Victor Emmanuel St, Smouha, Alexandria', 'شارع فيكتور عمانويل، سموحة، الإسكندرية'], hours: H2 },
  'San Stefano': { addr: ['El Geish Road, San Stefano, Alexandria', 'طريق الجيش، سان ستيفانو، الإسكندرية'], hours: H1 },
};

/** Areas the Mobile Workshop covers, with the visit fee in EGP. g: 1 = Cairo & Giza, 2 = Alexandria. */
export type Area = { k: string; en: string; ar: string; g: 1 | 2; fee: number };
export const areas: Area[] = [
  { k: 'heliopolis', en: 'Heliopolis', ar: 'مصر الجديدة', g: 1, fee: 150 },
  { k: 'nasr', en: 'Nasr City', ar: 'مدينة نصر', g: 1, fee: 150 },
  { k: 'newcairo', en: 'New Cairo', ar: 'القاهرة الجديدة', g: 1, fee: 200 },
  { k: 'rehab', en: 'Al Rehab', ar: 'الرحاب', g: 1, fee: 200 },
  { k: 'madinaty', en: 'Madinaty', ar: 'مدينتي', g: 1, fee: 250 },
  { k: 'shorouk', en: 'El Shorouk', ar: 'الشروق', g: 1, fee: 250 },
  { k: 'obour', en: 'Obour', ar: 'العبور', g: 1, fee: 250 },
  { k: 'maadi', en: 'Maadi', ar: 'المعادي', g: 1, fee: 150 },
  { k: 'mokattam', en: 'Mokattam', ar: 'المقطم', g: 1, fee: 200 },
  { k: 'downtown', en: 'Downtown', ar: 'وسط البلد', g: 1, fee: 150 },
  { k: 'zamalek', en: 'Zamalek', ar: 'الزمالك', g: 1, fee: 150 },
  { k: 'mohandessin', en: 'Mohandessin', ar: 'المهندسين', g: 1, fee: 150 },
  { k: 'dokki', en: 'Dokki', ar: 'الدقي', g: 1, fee: 150 },
  { k: 'zayed', en: 'Sheikh Zayed', ar: 'الشيخ زايد', g: 1, fee: 250 },
  { k: 'october', en: '6th of October', ar: '6 أكتوبر', g: 1, fee: 250 },
  { k: 'smouha', en: 'Smouha', ar: 'سموحة', g: 2, fee: 150 },
  { k: 'sidigaber', en: 'Sidi Gaber', ar: 'سيدي جابر', g: 2, fee: 150 },
  { k: 'stefano', en: 'San Stefano', ar: 'سان ستيفانو', g: 2, fee: 150 },
  { k: 'miami', en: 'Miami', ar: 'ميامي', g: 2, fee: 200 },
  { k: 'agami', en: 'Agami', ar: 'العجمي', g: 2, fee: 250 },
];
