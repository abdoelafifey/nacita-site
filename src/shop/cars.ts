// Demo vehicle data. The real fitment table comes from the Shopify catalog later.
/** `size` is the tire size the driver chose in My Car. Empty means "use what NACITA recommends for the model". */
export type Car = { make: string; model: string; year: string; size?: string };
type Model = { id: string; ar: string; tires: string[]; bat: string[] };
type Make = { id: string; ar: string; models: Model[] };

const small = ['bat-ns60', 'bat-durana-plus'];
const mid = ['bat-durana-plus', 'bat-hugel-ultra'];
const suv = ['bat-hugel-ultra', 'bat-hugel-75'];

export const makes: Make[] = [
  { id: 'Toyota', ar: 'تويوتا', models: [
    { id: 'Corolla', ar: 'كورولا', tires: ['205/55 R16', '195/65 R15'], bat: mid },
    { id: 'Yaris', ar: 'ياريس', tires: ['185/65 R15', '175/70 R13'], bat: small },
    { id: 'Camry', ar: 'كامري', tires: ['215/60 R16', '205/60 R16'], bat: suv }] },
  { id: 'Hyundai', ar: 'هيونداي', models: [
    { id: 'Elantra', ar: 'إلنترا', tires: ['205/55 R16', '195/65 R15'], bat: mid },
    { id: 'Accent', ar: 'أكسنت', tires: ['185/65 R15', '195/55 R16'], bat: small },
    { id: 'Tucson', ar: 'توسان', tires: ['265/65 R17', '215/60 R16'], bat: suv }] },
  { id: 'Kia', ar: 'كيا', models: [
    { id: 'Cerato', ar: 'سيراتو', tires: ['205/55 R16', '195/65 R15'], bat: mid },
    { id: 'Sportage', ar: 'سبورتاج', tires: ['215/60 R16', '265/65 R17'], bat: suv },
    { id: 'Picanto', ar: 'بيكانتو', tires: ['175/70 R13', '185/65 R15'], bat: small }] },
  { id: 'Nissan', ar: 'نيسان', models: [
    { id: 'Sunny', ar: 'صني', tires: ['185/65 R15', '195/55 R16'], bat: small },
    { id: 'Sentra', ar: 'سنترا', tires: ['205/55 R16', '205/60 R16'], bat: mid },
    { id: 'Qashqai', ar: 'قشقاي', tires: ['215/60 R16', '265/65 R17'], bat: suv }] },
  { id: 'Chevrolet', ar: 'شيفروليه', models: [
    { id: 'Optra', ar: 'أوبترا', tires: ['195/65 R15', '205/55 R16'], bat: mid },
    { id: 'Cruze', ar: 'كروز', tires: ['205/60 R16', '215/60 R16'], bat: mid },
    { id: 'Aveo', ar: 'أفيو', tires: ['175/70 R13', '185/65 R15'], bat: small }] },
];
export const years = ['2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015'];
export const widths = ['175', '185', '195', '205', '215', '265'];
export const ratios = ['55', '60', '65', '70'];
export const rims = ['R13', 'R15', 'R16', 'R17'];

export const findModel = (c: Car | null) => {
  if (!c) return null;
  const m = makes.find((x) => x.id === c.make);
  return m?.models.find((x) => x.id === c.model) ?? null;
};
export const carName = (c: Car, ar: boolean) => {
  const m = makes.find((x) => x.id === c.make); const mo = m?.models.find((x) => x.id === c.model);
  return `${ar ? m?.ar : c.make} ${ar ? mo?.ar : c.model} ${c.year}`;
};
/** Sizes NACITA lists for the model; the first one is the recommended size. */
export const modelSizes = (c: Car | null) => findModel(c)?.tires ?? [];
/** The size we show and filter by: the driver's own choice, or the recommended one. */
export const tireOf = (c: Car | null) => (c?.size || modelSizes(c)[0]) ?? '';
/** Tire sizes that count as fitting the car: only the chosen size when the driver picked one. */
export const fitSizes = (c: Car | null) => (c?.size ? [c.size] : modelSizes(c));
