import { page, crumb, ctaBand, ic, reg, tr, $ } from './x';
import { posts, byPost, fdate, L } from './jdata';
import { say, gsap } from './shell';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'jn.crumb': 'المجلة', 'jn.tips': 'نصايح', 'jn.sailun': 'أخبار Sailun', 'jn.nacita': 'أخبار ناسيتا', 'jn.min': 'دقايق قراية',
  'ps.copy': 'انسخ الرابط', 'ps.copied': 'اتنسخ الرابط', 'ps.back': 'كل المقالات', 'ps.more': 'اقرا كمان',
  'ps.cta': 'محتاج فحص أو خدمة؟', 'ps.ctap': 'احجز في أقرب فرع.', 'ps.ctab': 'احجز خدمة',
});
const render = () => {
  const p = byPost(new URLSearchParams(location.search).get('id') || ''); const t = L(p.title[0], p.title[1]);
  document.title = t + ' | NACITA AutoCare';
  const tag = p.kind === 'tips' ? tr('jn.tips', 'Tips') : p.kind === 'sailun' ? tr('jn.sailun', 'Sailun news') : tr('jn.nacita', 'NACITA news');
  const more = posts.filter((x) => x.id !== p.id).slice(0, 3);
  const body = L(p.body[0], p.body[1]);
  const art = p.kind === 'tips' ? `<ol class="pts">${body.map((x, i) => `<li class="rv"><span>0${i + 1}</span><p>${x}</p></li>`).join('')}</ol>` : body.map((x) => `<p class="rv">${x}</p>`).join('');
  return `<div class="pbar" id="pbar"></div><header class="ph2"><div class="wrap"><div class="xh-top" style="position:static;padding:24px 0 0">${crumb([[tr('x.home', 'Home'), '/shop/'], [tr('jn.crumb', 'Journal'), '/shop/blog/'], [t]])}</div>
<div class="ph2-t rv"><span class="tg tg-${p.kind}">${tag}</span><h1 class="xh-h">${t}</h1><div class="ph2-m"><span>${fdate(p.date)}</span><span>${p.min} ${tr('jn.min', 'min read')}</span><button type="button" id="pcp">${ic('ext')}${tr('ps.copy', 'Copy link')}</button></div></div>
<div class="ph2-i rv"><img src="${p.img}" alt="" style="object-position:${p.pos}" data-par="30" fetchpriority="high"/></div></div></header>
<section class="xs"><div class="wrap ps2"><aside><a class="bk" href="/shop/blog/">${ic('arr')}${tr('ps.back', 'All articles')}</a></aside><article><p class="lead rv">${L(p.ex[0], p.ex[1])}</p>${art}</article></div></section>
<section class="xs sub"><div class="wrap"><div class="xs-h rv"><h2>${tr('ps.more', 'Read next')}</h2></div><div class="jn-g">${more.map((m) => `<a class="jn-c rv" href="/shop/post/?id=${m.id}"><div class="jn-m"><img src="${m.img}" alt="" loading="lazy" style="object-position:${m.pos}"/></div><div class="jn-b"><small>${fdate(m.date)} · ${m.min} ${tr('jn.min', 'min read')}</small><h3>${L(m.title[0], m.title[1])}</h3></div></a>`).join('')}</div></div></section>`
    + ctaBand({ img: '/img/showroom.webp', pos: '50% 60%', title: tr('ps.cta', 'Need a check or a service?'), lead: tr('ps.ctap', 'Book at your nearest branch.'), ctas: `<a class="btn btn-brand" href="/shop/services/">${tr('ps.ctab', 'Book a service')}</a>` });
};
page(render, () => {
  $('#pcp')?.addEventListener('click', () => { navigator.clipboard?.writeText(location.href).catch(() => {}); say(tr('ps.copied', 'Link copied')); });
  const bar = $('#pbar') as HTMLElement | null, upd = () => { const h = document.documentElement; if (bar) bar.style.transform = `scaleX(${Math.min(1, h.scrollTop / Math.max(1, h.scrollHeight - innerHeight))})`; };
  addEventListener('scroll', upd, { passive: true }); upd(); void gsap;
});
