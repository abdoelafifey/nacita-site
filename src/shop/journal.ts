import { page, crumb, ctaBand, ic, reg, tr, $, $$ } from './x';
import { posts, fdate, L } from './jdata';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'jn.crumb': 'المجلة', 'jn.h': 'نصايح<br>وأخبار.', 'jn.p': 'مقالات بسيطة عن الإطارات والبطاريات والعناية بالعربية، وآخر أخبار ناسيتا وSailun.',
  'jn.all': 'الكل', 'jn.tips': 'نصايح', 'jn.sailun': 'أخبار Sailun', 'jn.nacita': 'أخبار ناسيتا',
  'jn.min': 'دقايق قراية', 'jn.latest': 'الأحدث', 'jn.more': 'اقرا المقال', 'jn.none': 'مفيش مقالات هنا لسه.',
  'jn.cta': 'محتاج مساعدة؟', 'jn.ctap': 'فريقنا بيرد على أي سؤال.', 'jn.ctab': 'تواصل معنا',
});
type Tab = 'all' | 'tips' | 'sailun' | 'nacita';
const fromUrl = (): Tab => { const t = new URLSearchParams(location.search).get('t') as Tab | null; return t && ['tips', 'sailun', 'nacita'].includes(t) ? t : location.pathname.includes('/news') ? 'sailun' : 'all'; };
let tab: Tab = fromUrl();
const tags = (k: string) => (k === 'tips' ? tr('jn.tips', 'Tips') : k === 'sailun' ? tr('jn.sailun', 'Sailun news') : tr('jn.nacita', 'NACITA news'));
const meta = (p: (typeof posts)[number]) => `<small><b class="tg tg-${p.kind}">${tags(p.kind)}</b>${fdate(p.date)} · ${p.min} ${tr('jn.min', 'min read')}</small>`;

function body() {
  const list = posts.filter((p) => tab === 'all' || p.kind === tab).sort((a, b) => b.date.localeCompare(a.date));
  if (!list.length) return `<p class="br-none">${tr('jn.none', 'Nothing here yet.')}</p>`;
  const [f, ...rest] = list, side = rest.slice(0, 3), grid = rest.slice(3);
  const card = (p: (typeof posts)[number]) => `<a class="jn-c rv" href="/shop/post/?id=${p.id}"><div class="jn-m"><img src="${p.img}" alt="" loading="lazy" style="object-position:${p.pos}"/></div><div class="jn-b">${meta(p)}<h3>${L(p.title[0], p.title[1])}</h3><p>${L(p.ex[0], p.ex[1])}</p></div></a>`;
  return `<div class="jn-top"><a class="jn-hero rv" href="/shop/post/?id=${f.id}"><img src="${f.img}" alt="" style="object-position:${f.pos}" fetchpriority="high"/><div class="in">${meta(f)}<h2>${L(f.title[0], f.title[1])}</h2><p>${L(f.ex[0], f.ex[1])}</p><span class="go">${ic('arr')}</span></div></a>
${side.length ? `<aside class="jn-side rv"><h4>${tr('jn.latest', 'Latest')}</h4>${side.map((p) => `<a href="/shop/post/?id=${p.id}"><img src="${p.img}" alt="" loading="lazy" style="object-position:${p.pos}"/><div>${meta(p)}<h3>${L(p.title[0], p.title[1])}</h3></div></a>`).join('')}</aside>` : ''}</div>
${grid.length ? `<div class="jn-g">${grid.map(card).join('')}</div>` : ''}`;
}
const render = () => {
  const n = (k: Tab) => (k === 'all' ? posts.length : posts.filter((p) => p.kind === k).length);
  return `<header class="jh"><div class="wrap"><div class="xh-top" style="position:static;padding:24px 0 0">${crumb([[tr('x.home', 'Home'), '/shop/'], [tr('jn.crumb', 'Journal')]])}</div>
<div class="jh-r"><h1 class="xh-h rv">${tr('jn.h', 'Tips<br>and news.')}</h1><p class="rv">${tr('jn.p', 'Simple reads on tires, batteries and car care, plus the latest from NACITA and Sailun.')}</p></div>
<div class="xchips rv" id="jt">${(['all', 'tips', 'sailun', 'nacita'] as Tab[]).map((k) => `<button type="button" data-t="${k}" class="${tab === k ? 'on' : ''}">${k === 'all' ? tr('jn.all', 'All') : tags(k)}<small>${n(k)}</small></button>`).join('')}</div></div></header>
<section class="xs jn-s"><div class="wrap" id="jb">${body()}</div></section>`
    + ctaBand({ img: '/img/x/br-hero.webp', pos: '50% 60%', title: tr('jn.cta', 'Need a hand?'), lead: tr('jn.ctap', 'Our team answers any question.'), ctas: `<a class="btn btn-brand" href="/shop/contact/">${tr('jn.ctab', 'Contact us')}</a>` });
};
page(render, () => $('#jt')!.addEventListener('click', (e) => {
  const b = (e.target as Element).closest<HTMLElement>('[data-t]'); if (!b) return; tab = b.dataset.t as Tab;
  $$('#jt button').forEach((x) => x.classList.toggle('on', x === b)); $('#jb')!.innerHTML = body(); $$('#jb .rv').forEach((x) => x.classList.add('in'));
  history.replaceState(null, '', tab === 'all' ? location.pathname : `${location.pathname}?t=${tab}`);
}));
