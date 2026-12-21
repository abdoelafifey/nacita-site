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

/** Approximate [lat, lng] per branch, keyed by English name. Illustrative until NACITA confirms the real addresses. */
export const branchGeo: Record<string, [number, number]> = {
  Zayed: [30.02, 30.97], 'Smart Village': [30.07, 31.02], 'El Mohandseen': [30.06, 31.2], Maadi: [29.96, 31.26], Shubra: [30.1, 31.24],
  Sheraton: [30.11, 31.37], 'Abo Bakr': [30.12, 31.3], 'El Faroukeya': [30.04, 31.34], Katameya: [29.99, 31.4], Obour: [30.21, 31.46],
  'Al Rehab': [30.06, 31.49], 'El Tagamoaa': [30.02, 31.46], Madinaty: [30.1, 31.64], Heliopolis: [30.08, 31.33],
  Smouha: [31.21, 29.94], 'San Stefano': [31.245, 29.97],
};

/** Opening hours as numbers so the picker can say "open until 10 PM". Same demo values as the text above. o/c = hour, off = closed weekdays (0 = Sunday), from = later start on a weekday. */
type Sched = { o: number; c: number; off?: number[]; from?: Record<number, number> };
const SCHED = new Map<[string, string], Sched>([[H1, { o: 9, c: 22 }], [H2, { o: 9, c: 22, from: { 5: 14 } }], [H3, { o: 9, c: 18, off: [5, 6] }]]);
const cairoNow = () => {
  const p = new Intl.DateTimeFormat('en-US', { timeZone: 'Africa/Cairo', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
  const g = (t: string) => p.find((x) => x.type === t)!.value;
  return { dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(g('weekday')), h: (+g('hour') % 24) + +g('minute') / 60 };
};
/** Is the branch open now (Cairo time)? If open: the closing hour. If closed: the next opening, as days from today and the hour. */
export function branchOpen(en: string): { open: true; until: number } | { open: false; days: number; at: number } | null {
  const s = branchInfo[en] && SCHED.get(branchInfo[en].hours); if (!s) return null;
  const { dow, h } = cairoNow();
  const start = (d: number) => (s.off?.includes(d) ? null : s.from?.[d] ?? s.o);
  const t = start(dow);
  if (t !== null && h >= t && h < s.c) return { open: true, until: s.c };
  if (t !== null && h < t) return { open: false, days: 0, at: t };
  for (let k = 1; k <= 7; k++) { const n = start((dow + k) % 7); if (n !== null) return { open: false, days: k, at: n }; }
  return null;
}

/** Approximate [lat, lng] per area, used only for "use my location". Illustrative until NACITA confirms its coverage map. */
export const areaGeo: Record<string, [number, number]> = {
  heliopolis: [30.09, 31.32], nasr: [30.06, 31.34], newcairo: [30.03, 31.47], rehab: [30.06, 31.49], madinaty: [30.1, 31.64], shorouk: [30.12, 31.6], obour: [30.21, 31.46],
  maadi: [29.96, 31.26], mokattam: [30.01, 31.3], downtown: [30.05, 31.24], zamalek: [30.06, 31.22], mohandessin: [30.06, 31.2], dokki: [30.04, 31.21], zayed: [30.02, 30.97], october: [29.97, 30.94],
  smouha: [31.21, 29.94], sidigaber: [31.22, 29.94], stefano: [31.245, 29.97], miami: [31.27, 30.0], agami: [31.1, 29.78],
};

/** Closest listed area to a position, with the distance in km. Illustrative until NACITA confirms its coverage map. */
export function nearestArea(lat: number, lng: number): { k: string; km: number } | null {
  const r = Math.PI / 180; let best = '', bd = 1e9;
  for (const x of areas) { const [la, ln] = areaGeo[x.k]; const h = Math.sin(((la - lat) * r) / 2) ** 2 + Math.cos(lat * r) * Math.cos(la * r) * Math.sin(((ln - lng) * r) / 2) ** 2; const d = 12742 * Math.asin(Math.sqrt(h)); if (d < bd) { bd = d; best = x.k; } }
  return best ? { k: best, km: bd } : null;
}
