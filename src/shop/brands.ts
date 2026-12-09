import { openCar } from './shell';
import { page, hero, ctaBand, sectionHead, reg, tr, ic } from './x';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'bd.crumb': 'الماركات', 'bd.h': 'ماركات<br>نثق فيها.', 'bd.p': 'إطارات من أكبر الماركات العالمية، وSailun وكيل حصري عندنا.',
  'bd.all': 'كل الماركات', 'bd.allp': 'اختار ماركة وشوف إطاراتها المتاحة.', 'bd.shop': 'شوف الإطارات',
  'bd.ex': 'وكيل حصري', 'bd.sl.h': 'Sailun', 'bd.sl.p': 'جودة عالمية وسعر عادل', 'bd.sl.b': 'إطارات Sailun',
  'bd.f.h': 'ليه Sailun؟', 'bd.f.p': 'إحنا الوكيل الحصري ليها في مصر، وده معناه إن كل حاجة متاحة عندنا مباشرة.',
  'bd.f1': 'وكيل حصري في مصر', 'bd.f2': 'متاحة في كل فروعنا وأونلاين', 'bd.f3': 'تركيب مجاني مع الشراء', 'bd.f4': 'فحص مجاني مع الخدمة',
  'bd.cta': 'مش عارف تختار؟', 'bd.ctap': 'قولنا عربيتك وإحنا نرشّحلك الإطار المناسب.', 'bd.ctab': 'ابحث بعربيتك',
});
const logos: Record<string, string> = { Sailun: 'sailun', Pirelli: 'pirelli', Michelin: 'michelin', Bridgestone: 'bridgestone', Continental: 'continental' };
const more = ['Hankook', 'Kumho', 'Nexen', 'Nankang', 'Firestone', 'Sumitomo'];
const tile = (b: string) => `<a class="bd-t rv" href="/shop/products/?c=tires&brand=${b}"><div class="bd-l">${logos[b] ? `<img class="${b.toLowerCase()}" src="/logos/${logos[b]}.png" alt="${b}" loading="lazy"/>` : `<b>${b}</b>`}</div><span>${tr('bd.shop', 'Shop tires')}${ic('arr')}</span></a>`;
const feat = `<a class="bd-f" href="/shop/products/?c=tires&brand=Sailun"><img src="/img/f/p-sailun-elite.webp" alt="" fetchpriority="high"/><div class="bd-fi"><span class="tag">${tr('bd.ex', 'Exclusive distributor')}</span><img class="lg" src="/logos/sailun.png" alt="Sailun"/><p>${tr('bd.sl.p', 'Global quality at a fair price')}</p></div></a>`;
const render = () => hero({ v: 'split', aside: feat, crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('bd.crumb', 'Brands')]], title: tr('bd.h', 'Brands we<br>trust.'), lead: tr('bd.p', 'Tires from the biggest global brands, with Sailun exclusive to us.'), ctas: `<a class="btn btn-brand" href="/shop/products/?c=tires">${tr('bd.shop', 'Shop tires')}</a>` })
  + `<section class="xs"><div class="wrap">${sectionHead(tr('bd.all', 'All brands'), tr('bd.allp', 'Pick a brand to see the tires available.'))}<div class="bd-g">${[...Object.keys(logos), ...more].map(tile).join('')}</div></div></section>`
  + `<section class="xs ink"><div class="wrap xsp xrev"><div class="xsp-t rv"><h2 class="h3 xbig">${tr('bd.f.h', 'Why Sailun?')}</h2><p>${tr('bd.f.p', 'We are the exclusive distributor in Egypt, so everything is available straight from us.')}</p><ul class="xlist">${[1, 2, 3, 4].map((n) => `<li>${ic('check')}${tr('bd.f' + n, ['', 'Exclusive distributor in Egypt', 'In every branch and online', 'Free fitting with purchase', 'Free inspection with service'][n])}</li>`).join('')}</ul><div class="xact"><a class="btn btn-brand" href="/shop/products/?c=tires&brand=Sailun">${tr('bd.sl.b', 'Sailun tires')}</a></div></div><div class="xsp-m rv"><img src="/img/f/p-sailun-eco.webp" alt="" loading="lazy"/></div></div></section>`
  + ctaBand({ img: '/img/f/hero.webp', pos: '50% 45%', title: tr('bd.cta', 'Not sure which to pick?'), lead: tr('bd.ctap', 'Tell us your car and we suggest the right tire.'), ctas: `<button class="btn btn-brand" type="button" id="bdcar">${tr('bd.ctab', 'Search by car')}</button>` });
page(render, () => document.getElementById('bdcar')?.addEventListener('click', () => openCar()));
