import { isoDay, isAr, areaOf, branchIdx } from './shell';

/*
 * Shared by the booking page and the single service pages, so both always show the same
 * price, duration and free times. Demo: prices, durations and availability are placeholders
 * until NACITA sends its real data and the booking system behind it.
 */
export type BSvc = { id: string; ic: string; en: string; sd: string; price: number; min: number };
/** Placeholder prices (EGP) and durations (minutes) until NACITA sends the real ones. */
export const bookSvcs: BSvc[] = [
  { id: 'fitting', ic: 'i-tire', en: 'Tire fitting', sd: 'Fitting for 4 tires. Free if you buy them from us', price: 200, min: 45 },
  { id: 'balancing', ic: 'i-tire', en: 'Wheel balancing', sd: 'Precise balancing for a steady ride', price: 250, min: 30 },
  { id: 'alignment', ic: 'i-car', en: 'Wheel alignment', sd: 'Set the angles so tires last longer', price: 150, min: 45 },
  { id: 'repair', ic: 'i-wrench', en: 'Tire repair', sd: 'Patch and repair punctures', price: 100, min: 30 },
  { id: 'nitrogen', ic: 'i-drop', en: 'Nitrogen inflation', sd: 'Nitrogen for steadier pressure', price: 300, min: 20 },
  { id: 'battery', ic: 'i-bat', en: 'Battery service', sd: 'Charge check and battery fitting', price: 0, min: 20 },
  { id: 'inspection', ic: 'i-shield', en: 'Vehicle inspection', sd: 'A full check at no charge', price: 0, min: 30 },
];
export const bookSvc = (id: string) => bookSvcs.find((s) => s.id === id) ?? null;

export type Where = 'branch' | 'home';
/** Branch: exact start times. Mobile Workshop: 2-hour arrival windows. [key, start hour, EN, AR] */
export const brTimes: [string, number, string, string][] = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].flatMap((h) => [0, 30].map((m) => {
  const h12 = h > 12 ? h - 12 : h; const t = `${h12}:${m ? '30' : '00'}`;
  return [`${String(h).padStart(2, '0')}${m ? '30' : '00'}`, h + m / 60, `${t} ${h < 12 ? 'AM' : 'PM'}`, `${t} ${h < 12 ? 'ص' : 'م'}`] as [string, number, string, string];
}));
export const mwTimes: [string, number, string, string][] = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map((h) => {
  const a = (x: number) => (x > 12 ? x - 12 : x), m = (x: number) => (x < 12 ? 'AM' : 'PM'), am = (x: number) => (x < 12 ? 'ص' : 'م');
  const e = m(h) !== m(h + 1) ? `${a(h)} ${m(h)}–${a(h + 1)} ${m(h + 1)}` : `${a(h)}–${a(h + 1)} ${m(h + 1)}`;
  const r = am(h) !== am(h + 1) ? `من ${a(h)} ${am(h)} لـ ${a(h + 1)} ${am(h + 1)}` : `من ${a(h)} لـ ${a(h + 1)} ${am(h + 1)}`;
  return [String(h).padStart(2, '0'), h, e, r] as [string, number, string, string];
});
export const timesOf = (w: Where) => (w === 'home' ? mwTimes : brTimes);
export const placeKeyOf = (w: Where) => (w === 'home' ? 'a' + (areaOf()?.k ?? '') : 'b' + (branchIdx() ?? ''));
export const hash = (s: string) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
export const days = () => Array.from({ length: 14 }, (_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i); return d; });
/** A slot has passed when it starts within the hour. */
export const past = (day: string, h: number) => day === isoDay(new Date()) && h <= new Date().getHours() + new Date().getMinutes() / 60 + 1;
/** A slot is free unless it has passed or the demo marks it taken. */
export const slotFree = (w: Where, day: string, k: string, h: number) => !past(day, h) && hash(placeKeyOf(w) + day + k) % (w === 'home' ? 3 : 4) !== 0;
export const freeTimesOf = (w: Where, day: string) => timesOf(w).filter(([k, h]) => slotFree(w, day, k, h));
export const dayFullOf = (w: Where, day: string) => !freeTimesOf(w, day).length || (hash(placeKeyOf(w) + day) % 9 === 4 && day !== isoDay(new Date()));
/** The earliest free time from now: [iso day, slot key]. */
export function soonestOf(w: Where): [string, string] | null {
  for (const d of days().map(isoDay)) { if (dayFullOf(w, d)) continue; const t = freeTimesOf(w, d)[0]; if (t) return [d, t[0]]; }
  return null;
}
/** "Today · 4:30 PM", "Tomorrow · 9–11 AM" or "Sat 19 · 10:00 AM". */
export function soonLabel(w: Where, so: [string, string], today: string, tomorrow: string) {
  const t = timesOf(w).find(([k]) => k === so[1]); const d = new Date(so[0] + 'T12:00');
  const td = isoDay(new Date()), tm = isoDay(new Date(Date.now() + 864e5));
  const day = so[0] === td ? today : so[0] === tm ? tomorrow : `${d.toLocaleDateString(isAr() ? 'ar-EG-u-nu-latn' : 'en-GB', { weekday: 'short' })} ${d.getDate()}`;
  return `${day} · ${t ? (isAr() ? t[3] : t[2]) : ''}`;
}
