import { page, hero, ctaBand, ic, reg, tr } from './x';
import { posts, byPost, fdate, L } from './jdata';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'bl.crumb': 'نصايح وأخبار', 'nw.crumb': 'أخبار Sailun', 'jn.min': 'دقايق قراية', 'ps.more': 'اقرا كمان',
  'ps.cta': 'محتاج فحص أو خدمة؟', 'ps.ctap': 'احجز في أقرب فرع.', 'ps.ctab': 'احجز خدمة',
});
const render = () => {
  const p = byPost(new URLSearchParams(location.search).get('id') || ''); const t = L(p.title[0], p.title[1]);
  document.title = t + ' | NACITA AutoCare';
  const back = p.kind === 'news' ? ['/shop/news/', tr('nw.crumb', 'Sailun news')] : ['/shop/blog/', tr('bl.crumb', 'Tips & news')];
  const more = posts.filter((x) => x.id !== p.id).slice(0, 3);
  return hero({ img: p.img, pos: p.pos, crumbs: [[tr('x.home', 'Home'), '/shop/'], [back[1], back[0]], [t]], title: t, lead: `${fdate(p.date)} · ${p.min} ${tr('jn.min', 'min read')}` })
    + `<section class="xs"><div class="wrap"><article class="ps rv"><p class="lead">${L(p.ex[0], p.ex[1])}</p>${L(p.body[0], p.body[1]).map((x) => `<p>${x}</p>`).join('')}</article></div></section>`
    + `<section class="xs sub"><div class="wrap"><div class="jn-g">${more.map((m) => `<a class="jn-c rv" href="/shop/post/?id=${m.id}"><div class="jn-m"><img src="${m.img}" alt="" loading="lazy" style="object-position:${m.pos}"/></div><div class="jn-b"><small>${L(m.tag[0], m.tag[1])} · ${fdate(m.date)}</small><h3>${L(m.title[0], m.title[1])}</h3></div></a>`).join('')}</div></div></section>`
    + ctaBand({ img: '/img/showroom.webp', pos: '50% 60%', title: tr('ps.cta', 'Need a check or a service?'), lead: tr('ps.ctap', 'Book at your nearest branch.'), ctas: `<a class="btn btn-brand" href="/shop/services/">${tr('ps.ctab', 'Book a service')}</a>` });
};
page(render);
