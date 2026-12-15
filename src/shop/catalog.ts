// Demo catalogue (prices in EGP). Deals follow the "25% off all tires" promo; the live store replaces this with Shopify data.
export type Cat = 'tires' | 'bat' | 'oil' | 'care' | 'acc';
export type Product = {
  id: string; cat: Cat; brand: string; origin: 'china' | 'egypt' | 'turkey' | 'italy' | 'france' | 'japan' | 'germany' | 'korea' | 'uk' | 'taiwan';
  name: string; spec: string; img: string; list: number; deal: boolean;
  warranty: number; // months, 0 = none
  stock: 'in' | 'low'; tag?: 'best' | 'rec' | 'prem' | 'new';
  type?: 'passenger' | 'suv'; size?: string; w?: string; r?: string; rim?: string; load?: string; speed?: string; season?: string;
  ah?: number; cca?: number; code?: string; vol?: string; grade?: string; rating: number; reviews: number;
  /** Demo: months since production (tires and batteries). The live store reads the DOT / production code. */
  made?: number;
  /** Client comment 13: off the price when you hand in your old battery. Demo amounts until NACITA confirms them. */
  trade?: number;
  sku?: string;
};
const E = '/img/f/';
export const products: Product[] = [
  { id: 'sailun-eco', cat: 'tires', brand: 'Sailun', origin: 'china', name: 'Atrezzo Eco', spec: '175/70 R13 · TR', img: E + 'p-sailun-eco-cut.webp', list: 2385, deal: true, warranty: 24, stock: 'in', tag: 'best', type: 'passenger', size: '175/70 R13', w: '175', r: '70', rim: 'R13', load: '82', speed: 'T', season: 'all', rating: 4.4, reviews: 128, made: 3 },
  { id: 'sailun-elite', cat: 'tires', brand: 'Sailun', origin: 'china', name: 'Atrezzo Elite', spec: '205/60 R16 · VR', img: E + 'p-sailun-elite-cut.webp', list: 3653, deal: true, warranty: 24, stock: 'in', tag: 'rec', type: 'passenger', size: '205/60 R16', w: '205', r: '60', rim: 'R16', load: '92', speed: 'V', season: 'all', rating: 4.6, reviews: 96, made: 6 },
  { id: 'pirelli-p1', cat: 'tires', brand: 'Pirelli', origin: 'italy', name: 'Cinturato P1', spec: '195/55 R16 · V', img: E + 'p-sailun-elite-cut.webp', list: 5260, deal: true, warranty: 36, stock: 'in', tag: 'prem', type: 'passenger', size: '195/55 R16', w: '195', r: '55', rim: 'R16', load: '87', speed: 'V', season: 'summer', rating: 4.7, reviews: 64, made: 13 },
  { id: 'michelin-pr4', cat: 'tires', brand: 'Michelin', origin: 'france', name: 'Primacy 4', spec: '205/55 R16 · V', img: E + 'p-sailun-eco-cut.webp', list: 6520, deal: true, warranty: 36, stock: 'low', tag: 'prem', type: 'passenger', size: '205/55 R16', w: '205', r: '55', rim: 'R16', load: '91', speed: 'V', season: 'all', rating: 4.8, reviews: 211, made: 4 },
  { id: 'bridgestone-t005', cat: 'tires', brand: 'Bridgestone', origin: 'japan', name: 'Turanza T005', spec: '215/60 R16 · V', img: E + 'p-sailun-elite-cut.webp', list: 5890, deal: true, warranty: 36, stock: 'in', type: 'passenger', size: '215/60 R16', w: '215', r: '60', rim: 'R16', load: '95', speed: 'V', season: 'all', rating: 4.6, reviews: 87, made: 16 },
  { id: 'continental-cc6', cat: 'tires', brand: 'Continental', origin: 'germany', name: 'ComfortContact 6', spec: '205/55 R16 · V', img: E + 'p-sailun-eco-cut.webp', list: 5530, deal: true, warranty: 36, stock: 'in', tag: 'new', type: 'passenger', size: '205/55 R16', w: '205', r: '55', rim: 'R16', load: '91', speed: 'V', season: 'all', rating: 4.7, reviews: 58, made: 2 },
  { id: 'nankang-as1', cat: 'tires', brand: 'Nankang', origin: 'taiwan', name: 'AS-1', spec: '185/65 R15 · H', img: E + 'p-sailun-eco-cut.webp', list: 3050, deal: true, warranty: 24, stock: 'in', type: 'passenger', size: '185/65 R15', w: '185', r: '65', rim: 'R15', load: '88', speed: 'H', season: 'all', rating: 4.3, reviews: 73, made: 14 },
  { id: 'hankook-k435', cat: 'tires', brand: 'Hankook', origin: 'korea', name: 'Kinergy Eco', spec: '195/65 R15 · H', img: E + 'p-sailun-elite-cut.webp', list: 3970, deal: true, warranty: 24, stock: 'in', type: 'passenger', size: '195/65 R15', w: '195', r: '65', rim: 'R15', load: '91', speed: 'H', season: 'all', rating: 4.5, reviews: 102, made: 8 },
  { id: 'kumho-es31', cat: 'tires', brand: 'Kumho', origin: 'korea', name: 'Ecsta HS52', spec: '205/55 R16 · V', img: E + 'p-sailun-elite-cut.webp', list: 4280, deal: true, warranty: 24, stock: 'in', type: 'passenger', size: '205/55 R16', w: '205', r: '55', rim: 'R16', load: '91', speed: 'V', season: 'summer', rating: 4.4, reviews: 46, made: 5 },
  { id: 'nexen-nblue', cat: 'tires', brand: 'Nexen', origin: 'korea', name: "N'blue HD Plus", spec: '195/65 R15 · H', img: E + 'p-sailun-eco-cut.webp', list: 3640, deal: true, warranty: 24, stock: 'in', type: 'passenger', size: '195/65 R15', w: '195', r: '65', rim: 'R15', load: '91', speed: 'H', season: 'all', rating: 4.3, reviews: 38, made: 15 },
  { id: 'sailun-terramax', cat: 'tires', brand: 'Sailun', origin: 'china', name: 'Terramax CVR', spec: '265/65 R17 · H', img: E + 'p-sailun-elite-cut.webp', list: 6370, deal: true, warranty: 24, stock: 'low', type: 'suv', size: '265/65 R17', w: '265', r: '65', rim: 'R17', load: '112', speed: 'H', season: 'all', rating: 4.4, reviews: 41, made: 10 },
  { id: 'bat-durana-plus', cat: 'bat', brand: 'Durana', origin: 'egypt', name: 'TD70L Plus', spec: '62 Ah · 480 CCA', img: E + 'p-durana-cut.webp', list: 2745, deal: true, warranty: 12, stock: 'low', tag: 'best', ah: 62, cca: 480, code: 'TD70L', rating: 4.5, reviews: 154, made: 2, trade: 300 },
  { id: 'bat-hugel-ultra', cat: 'bat', brand: 'Hugel', origin: 'turkey', name: 'TD70L Ultra', spec: '62 Ah · L2 062 054 013', img: E + 'p-hugel-cut.webp', list: 4253, deal: true, warranty: 18, stock: 'low', tag: 'prem', ah: 62, cca: 540, code: 'L2 062 054 013', rating: 4.7, reviews: 89, made: 7, trade: 400 },
  { id: 'bat-ns60', cat: 'bat', brand: 'Durana', origin: 'egypt', name: 'NS60 Classic', spec: '45 Ah · 380 CCA', img: E + 'p-durana-cut.webp', list: 1980, deal: true, warranty: 12, stock: 'in', ah: 45, cca: 380, code: 'NS60', rating: 4.3, reviews: 77, made: 15, trade: 200 },
  { id: 'bat-hugel-75', cat: 'bat', brand: 'Hugel', origin: 'turkey', name: 'Power 75', spec: '75 Ah · 640 CCA', img: E + 'p-hugel-cut.webp', list: 4980, deal: true, warranty: 18, stock: 'in', ah: 75, cca: 640, code: 'L3 075 066 015', rating: 4.6, reviews: 52, made: 4, trade: 450 },
  { id: 'oil-magnatec', cat: 'oil', brand: 'Castrol', origin: 'uk', name: 'Magnatec 5W-30', spec: '4 L · Synthetic blend', img: E + 'cat-oil.webp', list: 1350, deal: false, warranty: 0, stock: 'in', tag: 'best', vol: '4 L', grade: '5W-30', rating: 4.6, reviews: 240 },
  { id: 'oil-edge', cat: 'oil', brand: 'Castrol', origin: 'uk', name: 'Edge 5W-40', spec: '4 L · Full synthetic', img: E + 'cat-oil.webp', list: 2150, deal: false, warranty: 0, stock: 'in', tag: 'prem', vol: '4 L', grade: '5W-40', rating: 4.8, reviews: 175 },
  { id: 'oil-magnatec-1', cat: 'oil', brand: 'Castrol', origin: 'uk', name: 'Magnatec 5W-30', spec: '1 L · Synthetic blend', img: E + 'cat-oil.webp', list: 390, deal: false, warranty: 0, stock: 'in', vol: '1 L', grade: '5W-30', rating: 4.6, reviews: 92 },
  { id: 'oil-gtx', cat: 'oil', brand: 'Castrol', origin: 'uk', name: 'GTX 20W-50', spec: '4 L · Mineral', img: E + 'cat-oil.webp', list: 920, deal: false, warranty: 0, stock: 'in', vol: '4 L', grade: '20W-50', rating: 4.4, reviews: 310 },
  { id: 'oil-gtx-5', cat: 'oil', brand: 'Castrol', origin: 'uk', name: 'GTX 20W-50', spec: '5 L · Mineral', img: E + 'cat-oil.webp', list: 1120, deal: false, warranty: 0, stock: 'in', vol: '5 L', grade: '20W-50', rating: 4.4, reviews: 141 },
  { id: 'care-shampoo', cat: 'care', brand: 'NACITA', origin: 'egypt', name: 'Car shampoo', spec: '1 L · pH neutral', img: E + 'p-shampoo-cut.webp', list: 180, deal: false, warranty: 0, stock: 'in', rating: 4.3, reviews: 34 },
  { id: 'care-microfiber', cat: 'care', brand: 'NACITA', origin: 'egypt', name: 'Microfiber kit', spec: '5 cloths', img: E + 'p-microfiber-cut.webp', list: 220, deal: false, warranty: 0, stock: 'in', rating: 4.5, reviews: 28 },
  { id: 'care-shine', cat: 'care', brand: 'NACITA', origin: 'egypt', name: 'Tire shine', spec: '500 ml spray', img: E + 'p-shine-cut.webp', list: 150, deal: false, warranty: 0, stock: 'in', rating: 4.2, reviews: 19 },
  // Accessories: demo items with a placeholder picture until NACITA sends the real range and photos.
  { id: 'acc-mats', cat: 'acc', brand: 'NACITA', origin: 'egypt', name: 'Floor mats', spec: 'Set of 4 · rubber', img: E + 'acc.svg', list: 650, deal: false, warranty: 0, stock: 'in', rating: 4.4, reviews: 22 },
  { id: 'acc-inflator', cat: 'acc', brand: 'NACITA', origin: 'china', name: 'Tire inflator', spec: '12 V · digital gauge', img: E + 'acc.svg', list: 1450, deal: false, warranty: 12, stock: 'in', rating: 4.5, reviews: 31 },
  { id: 'acc-phone', cat: 'acc', brand: 'NACITA', origin: 'china', name: 'Phone holder', spec: 'Vent mount', img: E + 'acc.svg', list: 280, deal: false, warranty: 0, stock: 'in', rating: 4.1, reviews: 17 },
  { id: 'acc-kit', cat: 'acc', brand: 'NACITA', origin: 'egypt', name: 'Emergency kit', spec: 'Triangle, cables, first aid', img: E + 'acc.svg', list: 520, deal: false, warranty: 0, stock: 'in', rating: 4.6, reviews: 12 },
];
/** Add-on services sold from the PDP. Kept out of `products` so they never show in listings, but they travel in the cart like any product. */
export const services: Product[] = [
  { id: 'svc-alignment', cat: 'care', brand: 'NACITA', origin: 'egypt', name: 'Wheel alignment', spec: 'Per car · at the branch', img: E + 'svc-alignment.webp', list: 150, deal: false, warranty: 0, stock: 'in', rating: 0, reviews: 0 },
  { id: 'svc-balancing', cat: 'care', brand: 'NACITA', origin: 'egypt', name: 'Wheel balancing', spec: 'Per car · at the branch', img: E + 'svc-balancing.webp', list: 250, deal: false, warranty: 0, stock: 'in', rating: 0, reviews: 0 },
  { id: 'svc-alignment-free', cat: 'care', brand: 'NACITA', origin: 'egypt', name: 'Wheel alignment (free with 4 tires)', spec: 'Included in the bundle', img: E + 'svc-alignment.webp', list: 0, deal: false, warranty: 0, stock: 'in', rating: 0, reviews: 0 },
];
/** Demo SKU codes until the real ones come from Shopify. */
const skuPre: Record<Cat, string> = { tires: '11', bat: '21', oil: '31', care: '41', acc: '51' };
products.forEach((p, i) => { p.sku ??= skuPre[p.cat] + String(20801 + i * 137).padStart(7, '0'); });
/** Placeholder rule until NACITA confirms it: made in the last 12 months = new production. */
/** Tire codes in plain words: speed rating -> top speed (km/h), load index -> kg per tire. Used on the product page and in compare. */
export const SPEED_KMH: Record<string, number> = { T: 190, TR: 190, H: 210, V: 240, VR: 210, W: 270, Y: 300 };
export const LOAD_KG: Record<string, number> = { '82': 475, '87': 545, '88': 560, '91': 615, '92': 630, '95': 690, '112': 1120 };
export const NEW_MONTHS = 12;
export const isNewProd = (p: Product) => p.made !== undefined && p.made < NEW_MONTHS;
export const byId = (id: string) => products.find((p) => p.id === id) ?? services.find((p) => p.id === id);
export const sale = (p: Product) => (p.deal ? Math.round(p.list * 0.75 * 100) / 100 : p.list);
/** Client comment 13: battery price when the old battery is handed in. */
export const tradeOff = (p: Product) => (p.cat === 'bat' ? p.trade ?? 0 : 0);
export const withOld = (p: Product) => sale(p) - tradeOff(p);
export const homeIds = ['sailun-eco', 'sailun-elite', 'bat-durana-plus', 'bat-hugel-ultra'];
