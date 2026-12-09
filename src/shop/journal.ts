import { page, hero, ctaBand, ic, reg, tr } from './x';
import { posts, fdate, L } from './jdata';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'bl.crumb': 'نصايح وأخبار', 'bl.h': 'نصايح<br>لعربيتك.', 'bl.p': 'مقالات بسيطة عن الإطارات والبطاريات والعناية بالعربية.',
  'nw.crumb': 'أخبار Sailun', 'nw.h': 'أخبار<br>Sailun.', 'nw.p': 'آخر أخبار إطارات Sailun وناسيتا.',
  'jn.read': 'اقرا المقال', 'jn.min': 'دقايق قراية', 'jn.all': 'المقالات', 'jn.n': 'الأخبار', 'jn.b': 'النصايح',
  'jn.cta': 'محتاج مساعدة؟', 'jn.ctap': 'فريقنا بيرد على أي سؤال.', 'jn.ctab': 'تواصل معنا',
});
const news = location.pathname.includes('/news');
const render = () => {
  const list = posts.filter((p) => p.kind === (news ? 'news' : 'blog')), [f, ...rest] = list;
  const card = (p: (typeof posts)[number]) => `<a class="jn-c rv" href="/shop/post/?id=${p.id}"><div class="jn-m"><img src="${p.img}" alt="" loading="lazy" style="object-position:${p.pos}"/></div><div class="jn-b"><small>${L(p.tag[0], p.tag[1])} · ${fdate(p.date)}</small><h3>${L(p.title[0], p.title[1])}</h3><p>${L(p.ex[0], p.ex[1])}</p></div></a>`;
  return hero({ img: news ? '/img/f/p-sailun-eco.webp' : '/img/f/cat-care.webp', pos: '50% 50%', crumbs: [[tr('x.home', 'Home'), '/shop/'], [news ? tr('nw.crumb', 'Sailun news') : tr('bl.crumb', 'Tips & news')]], title: news ? tr('nw.h', 'Sailun<br>news.') : tr('bl.h', 'Tips for<br>your car.'), lead: news ? tr('nw.p', 'The latest on Sailun tires and NACITA.') : tr('bl.p', 'Simple reads on tires, batteries and car care.') })
    + `<section class="xs"><div class="wrap"><a class="jn-f rv" href="/shop/post/?id=${f.id}"><div class="jn-m"><img src="${f.img}" alt="" style="object-position:${f.pos}"/></div><div class="jn-b"><small>${L(f.tag[0], f.tag[1])} · ${fdate(f.date)} · ${f.min} ${tr('jn.min', 'min read')}</small><h2>${L(f.title[0], f.title[1])}</h2><p>${L(f.ex[0], f.ex[1])}</p><span class="go">${ic('arr')}</span></div></a>
${rest.length ? `<div class="jn-g">${rest.map(card).join('')}</div>` : ''}</div></section>`
    + ctaBand({ img: '/img/showroom.webp', pos: '50% 60%', title: tr('jn.cta', 'Need a hand?'), lead: tr('jn.ctap', 'Our team answers any question.'), ctas: `<a class="btn btn-brand" href="/shop/contact/">${tr('jn.ctab', 'Contact us')}</a>` });
};
page(render);
