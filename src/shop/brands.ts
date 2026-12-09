import { openCar } from './shell';
import { page, hero, ctaBand, sectionHead, reg, tr, ic } from './x';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'bd.crumb': 'الماركات', 'bd.h': 'ماركات<br>نثق فيها.', 'bd.p': 'إطارات من أكبر الماركات العالمية، وSailun وكيل حصري عندنا.',
  'bd.all': 'كل الماركات', 'bd.allp': 'اختار ماركة وشوف إطاراتها المتاحة.', 'bd.shop': 'شوف الإطارات',
  'bd.sl.h': 'Sailun، وكيلها الحصري في مصر', 'bd.sl.p': 'إطارات بجودة عالمية وسعر عادل، ومتاحة في كل فروعنا.', 'bd.sl.b': 'إطارات Sailun',
  'bd.cta': 'مش عارف تختار؟', 'bd.ctap': 'قولنا عربيتك وإحنا نرشّحلك الإطار المناسب.', 'bd.ctab': 'ابحث بعربيتك',
});
const logos: Record<string, string> = { Sailun: 'sailun', Pirelli: 'pirelli', Michelin: 'michelin', Bridgestone: 'bridgestone', Continental: 'continental' };
const more = ['Hankook', 'Kumho', 'Nexen', 'Nankang', 'Firestone', 'Sumitomo'];
const tile = (b: string) => `<a class="bd-t rv" href="/shop/products/?c=tires&brand=${b}">${logos[b] ? `<img src="/logos/${logos[b]}.png" alt="${b}" loading="lazy"/>` : `<b>${b}</b>`}<span>${tr('bd.shop', 'Shop tires')}${ic('arr')}</span></a>`;
const render = () => hero({ img: '/img/f/cat-tires.webp', pos: '50% 50%', crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('bd.crumb', 'Brands')]], title: tr('bd.h', 'Brands we<br>trust.'), lead: tr('bd.p', 'Tires from the biggest global brands, with Sailun exclusive to us.') })
  + `<section class="xs"><div class="wrap">${sectionHead(tr('bd.all', 'All brands'), tr('bd.allp', 'Pick a brand to see the tires available.'))}<div class="bd-g">${[...Object.keys(logos), ...more].map(tile).join('')}</div></div></section>`
  + ctaBand({ img: '/img/f/p-sailun-elite.webp', pos: '50% 50%', title: tr('bd.sl.h', 'Sailun, exclusive in Egypt'), lead: tr('bd.sl.p', 'Global quality at a fair price, in every branch.'), ctas: `<a class="btn btn-brand" href="/shop/products/?c=tires&brand=Sailun">${tr('bd.sl.b', 'Sailun tires')}</a>` })
  + ctaBand({ img: '/img/f/hero.webp', pos: '50% 45%', title: tr('bd.cta', 'Not sure which to pick?'), lead: tr('bd.ctap', 'Tell us your car and we suggest the right tire.'), ctas: `<button class="btn btn-brand" type="button" id="bdcar">${tr('bd.ctab', 'Search by car')}</button>` });
page(render, () => document.getElementById('bdcar')?.addEventListener('click', () => openCar()));
