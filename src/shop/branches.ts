import { page, hero, ctaBand, ic, reg, tr, $, $$ } from './x';
import { branches } from '../branches';
import { branchIdx, pickBranch, isAr, paintBranchUI } from './shell';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'br.crumb': 'الفروع', 'br.h': '16 فرع.<br>معيار واحد.', 'br.p': 'اختر الفرع الأقرب ليك، وهتشوف التوفر والمواعيد على أساسه في كل صفحة.',
  's.br': 'فرع', 's.cities': 'مدينتين', 's.cg': 'القاهرة والجيزة', 's.alx': 'الإسكندرية',
  'br.find': 'الفرع اللي يناسبك', 'br.findp': 'ابحث بالاسم أو اختار المدينة، وبعدها اختار الفرع وكمّل شراء أو حجز.',
  'br.all': 'الكل', 'br.cg': 'القاهرة والجيزة', 'br.alx': 'الإسكندرية', 'br.search': 'ابحث عن فرع', 'br.none': 'مفيش فرع بالاسم ده. جرّب اسم تاني.',
  'br.choose': 'اختر الفرع ده', 'br.yours': 'فرعك', 'br.book': 'احجز هنا', 'br.fit': 'التركيب والتوفر بيختلفوا من فرع لفرع.',
  'br.map': 'خريطة تقريبية للفروع', 'br.mapn': 'مواقع تقريبية للعرض. العناوين الدقيقة بتتأكد مع العميل.',
  'br.mw.h': 'مفيش فرع قريب؟<br>إحنا بنيجيلك.', 'br.mw.p': 'الورشة المتنقلة بتركّب الإطارات وتغيّر البطارية والزيت في بيتك أو شغلك.', 'br.mw.b': 'اطلب زيارة', 'br.mw.c': 'اعرف أكتر',
});

const flat = [...branches.cairo.map(([e, a]) => ({ e, a, g: 1 })), ...branches.alex.map(([e, a]) => ({ e, a, g: 2 }))];

// Approximate positions (lng, lat) for the schematic map: illustrative only.
const geo: Record<string, [number, number]> = {
  Zayed: [30.97, 30.02], 'Smart Village': [31.02, 30.07], 'El Mohandseen': [31.2, 30.06], Maadi: [31.26, 29.96], Shubra: [31.24, 30.1],
  Sheraton: [31.37, 30.11], 'Abo Bakr': [31.3, 30.12], 'El Faroukeya': [31.34, 30.04], Katameya: [31.4, 29.99], Obour: [31.46, 30.21],
  'Al Rehab': [31.49, 30.06], 'El Tagamoaa': [31.46, 30.02], Madinaty: [31.64, 30.1], Heliopolis: [31.33, 30.08],
  Smouha: [29.94, 31.21], 'San Stefano': [29.97, 31.245],
};
const proj = (i: number): [number, number] => {
  const f = flat[i]; const [lng, lat] = geo[f.e];
  if (f.g === 1) return [30 + ((lng - 30.9) / 0.8) * 740, 40 + ((30.25 - lat) / 0.38) * 440];
  return [150 + (lng - 29.9) * 3600 * 0.9 + 60, 150 + (31.26 - lat) * 3600 * 0.8 - 30];
};

let city: 0 | 1 | 2 = 0, q = '', hot = -1;

function list() {
  const ql = q.trim().toLowerCase();
  const sel = branchIdx();
  const rows = flat.map((b, i) => ({ b, i })).filter(({ b }) => (city === 0 || b.g === city) && (!ql || b.e.toLowerCase().includes(ql) || b.a.includes(q.trim())));
  if (!rows.length) return `<p class="br-none">${tr('br.none', 'No branch with that name. Try another.')}</p>`;
  return rows.map(({ b, i }) => `<article class="brc rv${sel === i ? ' on' : ''}" data-i="${i}">
<span class="no">${String(i + 1).padStart(2, '0')}</span>
<div class="nm"><h3>${isAr() ? b.a : b.e}</h3><small>${b.g === 1 ? tr('br.cg', 'Cairo & Giza') : tr('br.alx', 'Alexandria')}</small></div>
${sel === i ? `<span class="yb">${ic('check')}${tr('br.yours', 'Your branch')}</span>` : ''}
<div class="ac"><button class="btn btn-dark sm" data-pick="${i}" type="button">${tr('br.choose', 'Choose this branch')}</button><button class="btn btn-out sm" data-book="${i}" type="button">${tr('br.book', 'Book here')}</button></div></article>`).join('');
}

function mapSVG() {
  const g1 = flat.map((b, i) => ({ b, i })).filter(({ b }) => b.g === 1), g2 = flat.map((b, i) => ({ b, i })).filter(({ b }) => b.g === 2);
  const sel = branchIdx();
  const dot = ({ b, i }: { b: (typeof flat)[number]; i: number }) => {
    const [x, y] = proj(i); const on = hot === i || sel === i;
    return `<g class="d${on ? ' on' : ''}" data-d="${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="p" r="16"/><circle class="c" r="7"/><text x="0" y="-18" text-anchor="middle">${isAr() ? b.a : b.e}</text></g>`;
  };
  return `<svg viewBox="0 0 800 520" role="img" aria-label="${tr('br.map', 'Approximate map of branches')}">
<defs><pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="rgba(255,255,255,.14)"/></pattern></defs>
<rect width="800" height="520" fill="url(#dots)"/>
<path class="nile" d="M392 0C376 110 356 190 372 280S352 450 346 520"/>
<text class="nl" x="404" y="300" transform="rotate(86 404 300)">${isAr() ? 'النيل' : 'NILE'}</text>
${g1.map(dot).join('')}
</svg>
<div class="alxm"><b>${tr('br.alx', 'Alexandria')}</b><svg viewBox="0 0 200 120">${g2.map((r) => {
    const [x, y] = [r.i === g2[0].i ? 70 : 128, r.i === g2[0].i ? 70 : 48]; const on = hot === r.i || sel === r.i;
    return `<g class="d${on ? ' on' : ''}" data-d="${r.i}" transform="translate(${x} ${y})"><circle class="p" r="14"/><circle class="c" r="6"/><text x="0" y="${r.i === g2[0].i ? 28 : -18}" text-anchor="middle">${isAr() ? r.b.a : r.b.e}</text></g>`;
  }).join('')}</svg></div>`;
}

function render() {
  return hero({
    img: '/img/showroom.webp', pos: '50% 60%',
    crumbs: [[tr('x.home', 'Home'), '/shop/'], [tr('br.crumb', 'Branches')]],
    title: tr('br.h', '16 branches.<br>One standard.'),
    lead: tr('br.p', 'Pick the branch closest to you and we show stock and appointments for it across the shop.'),
    stats: [[16, tr('s.br', 'branches')], [14, tr('s.cg', 'Cairo & Giza')], [2, tr('s.alx', 'Alexandria')]],
  }) + `<section class="xs"><div class="wrap">
<div class="xs-h rv"><h2>${tr('br.find', 'Find your branch')}</h2><p>${tr('br.findp', 'Search by name or pick a city, then choose the branch and carry on shopping or booking.')}</p></div>
<div class="br-tools rv"><div class="xchips" id="bc">${([[0, 'br.all', 'All', 16], [1, 'br.cg', 'Cairo & Giza', 14], [2, 'br.alx', 'Alexandria', 2]] as [number, string, string, number][]).map(([v, k, e, n]) => `<button type="button" data-c="${v}" class="${city === v ? 'on' : ''}">${tr(k, e)}<small>${n}</small></button>`).join('')}</div>
<label class="br-s">${ic('search')}<input id="bq" type="search" value="${q}" placeholder="${tr('br.search', 'Search for a branch')}" autocomplete="off"/></label></div>
<div class="br-grid"><div class="br-l" id="bl">${list()}</div>
<aside class="br-m"><div class="br-mc" id="bm">${mapSVG()}</div><p class="br-note">${tr('br.mapn', 'Approximate positions for illustration. Exact addresses are confirmed with the client.')}</p></aside></div>
<p class="br-fit">${ic('clock')}${tr('br.fit', 'Fitting and stock vary by branch.')}</p></div></section>`
    + ctaBand({ img: '/img/mobile.webp', pos: '40% 50%', title: tr('br.mw.h', 'No branch nearby?<br>We come to you.'), lead: tr('br.mw.p', 'The Mobile Workshop fits tires and changes batteries and oil at your home or office.'), ctas: `<a class="btn btn-brand" href="/shop/book/?s=mobile">${tr('br.mw.b', 'Request a visit')}</a><a class="btn btn-out" href="/shop/mobile-workshop/">${tr('br.mw.c', 'Learn more')}</a>` });
}

page(render, () => {
  const refresh = () => { $('#bl')!.innerHTML = list(); $('#bm')!.innerHTML = mapSVG(); $$('#bl .rv').forEach((e) => e.classList.add('in')); };
  $('#bc')!.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-c]'); if (!b) return; city = Number(b.dataset.c) as 0 | 1 | 2; $$('#bc button').forEach((x) => x.classList.toggle('on', x === b)); refresh(); });
  $('#bq')!.addEventListener('input', (e) => { q = (e.target as HTMLInputElement).value; $('#bl')!.innerHTML = list(); $$('#bl .rv').forEach((x) => x.classList.add('in')); });
  $('#bl')!.addEventListener('click', (e) => {
    const t = e.target as Element;
    const p = t.closest<HTMLElement>('[data-pick]'); if (p) { pickBranch(Number(p.dataset.pick)); paintBranchUI(); refresh(); return; }
    const b = t.closest<HTMLElement>('[data-book]'); if (b) { pickBranch(Number(b.dataset.book)); location.href = '/shop/book/'; }
  });
  $('#bl')!.addEventListener('mouseover', (e) => { const c = (e.target as Element).closest<HTMLElement>('.brc'); const i = c ? Number(c.dataset.i) : -1; if (i !== hot) { hot = i; $('#bm')!.innerHTML = mapSVG(); } });
  $('#bl')!.addEventListener('mouseleave', () => { if (hot !== -1) { hot = -1; $('#bm')!.innerHTML = mapSVG(); } });
  $('#bm')!.addEventListener('click', (e) => { const d = (e.target as Element).closest<HTMLElement>('[data-d]'); if (!d) return; const i = Number(d.dataset.d); city = 0; q = ''; refresh(); $(`.brc[data-i="${i}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); });
});
