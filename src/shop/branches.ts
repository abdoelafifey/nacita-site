import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { page, crumb, ctaBand, ic, reg, tr, $, $$ } from './x';
import './mw.css';
import { branches } from '../branches';
import { branchIdx, pickBranch, isAr, paintBranchUI } from './shell';

reg({
  'x.call': 'اتصل 19725', 'x.home': 'الرئيسية',
  'br.crumb': 'الفروع', 'br.h': '16 فرع.<br>معيار واحد.', 'br.p': 'اختار الفرع الأقرب ليك، وهتشوف التوفر والمواعيد على أساسه في كل صفحة.',
  's.br': 'فرع', 's.cg': 'في القاهرة والجيزة', 's.alx': 'في الإسكندرية',
  'br.alt': 'فرع ناسيتا أوتوكير وقت المغرب، والفني بيستقبل عميل قدام أماكن التركيب', 'br.go': 'شوف أقرب فرع', 'br.bk': 'احجز خدمة', 'br.or': 'أو كلّمنا على',
  'br.yl': 'فرعك', 'br.nol': 'لسه ما اخترتش فرع', 'br.nop': 'اختار الفرع الأقرب ليك من القايمة أو الخريطة تحت.', 'br.show': 'شوفه على الخريطة', 'br.pick': 'اختار فرعك',
  'br.find': 'الفرع اللي يناسبك', 'br.findp': 'دوس على نقطة في الخريطة أو اختار من القايمة، وكمّل شراء أو حجز من نفس الفرع.',
  'br.all': 'الكل', 'br.cg': 'القاهرة والجيزة', 'br.alx': 'الإسكندرية', 'br.search': 'ابحث عن فرع', 'br.none': 'مفيش فرع بالاسم ده. جرّب اسم تاني.',
  'br.choose': 'اختر الفرع ده', 'br.yours': 'فرعك', 'br.book': 'احجز هنا', 'br.hot': 'خدمة العملاء',
  'br.alxp': 'فرعين في الإسكندرية', 'br.note': 'المواقع تقريبية. العناوين الدقيقة هتتأكد قبل الإطلاق.',
  'br.mw.h': 'مفيش فرع قريب؟<br>إحنا بنيجيلك.', 'br.mw.p': 'الورشة المتنقلة بتركّب الإطارات وتغيّر البطارية والزيت في بيتك أو شغلك.', 'br.mw.b': 'اطلب زيارة', 'br.mw.c': 'اعرف أكتر',
});

const flat = [...branches.cairo.map(([e, a]) => ({ e, a, g: 1 })), ...branches.alex.map(([e, a]) => ({ e, a, g: 2 }))];
// approximate [lat, lng], illustrative until real addresses are confirmed
const geo: Record<string, [number, number]> = {
  Zayed: [30.02, 30.97], 'Smart Village': [30.07, 31.02], 'El Mohandseen': [30.06, 31.2], Maadi: [29.96, 31.26], Shubra: [30.1, 31.24],
  Sheraton: [30.11, 31.37], 'Abo Bakr': [30.12, 31.3], 'El Faroukeya': [30.04, 31.34], Katameya: [29.99, 31.4], Obour: [30.21, 31.46],
  'Al Rehab': [30.06, 31.49], 'El Tagamoaa': [30.02, 31.46], Madinaty: [30.1, 31.64], Heliopolis: [30.08, 31.33],
  Smouha: [31.21, 29.94], 'San Stefano': [31.245, 29.97],
};
const pos = (i: number) => geo[flat[i].e];
const nm = (i: number) => (isAr() ? flat[i].a : flat[i].e);

let city: 0 | 1 | 2 = 0, q = '', map: L.Map | null = null, pins: L.Marker[] = [], active = -1;

const visible = () => {
  const ql = q.trim().toLowerCase();
  return flat.map((b, i) => ({ b, i })).filter(({ b }) => (city === 0 || b.g === city) && (!ql || b.e.toLowerCase().includes(ql) || b.a.includes(q.trim())));
};
function listHTML() {
  const sel = branchIdx(), rows = visible();
  if (!rows.length) return `<p class="br-none">${tr('br.none', 'No branch with that name. Try another.')}</p>`;
  return rows.map(({ b, i }) => `<button type="button" class="lr${active === i ? ' on' : ''}" data-i="${i}"><span class="no">${String(i + 1).padStart(2, '0')}</span><span class="nm"><b>${nm(i)}</b><small>${b.g === 1 ? tr('br.cg', 'Cairo & Giza') : tr('br.alx', 'Alexandria')}</small></span>${sel === i ? `<span class="yb">${ic('check')}${tr('br.yours', 'Your branch')}</span>` : `<span class="go">${ic('arr')}</span>`}</button>`).join('');
}
const pinIcon = (i: number, on: boolean, mine: boolean) => L.divIcon({ className: '', iconSize: [38, 38], iconAnchor: [19, 19], html: `<div class="pin${on ? ' on' : ''}${mine ? ' mine' : ''}"><i></i><b>${i + 1}</b></div>` });
const popup = (i: number) => `<div class="pp"><small>${flat[i].g === 1 ? tr('br.cg', 'Cairo & Giza') : tr('br.alx', 'Alexandria')}</small><h4>${nm(i)}</h4><a class="ph" href="tel:19725">${ic('phone')}${tr('br.hot', 'Customer service')} · 19725</a><div class="pa"><button class="btn btn-dark sm" data-pick="${i}" type="button">${tr('br.choose', 'Choose this branch')}</button><button class="btn btn-out sm" data-book="${i}" type="button">${tr('br.book', 'Book here')}</button></div></div>`;

function paintPins() {
  const sel = branchIdx();
  pins.forEach((m, i) => m.setIcon(pinIcon(i, active === i, sel === i)));
}
function fit() {
  if (!map) return;
  const rows = visible(); if (!rows.length) return;
  const g = city === 0 ? flat.map((_, i) => i).filter((i) => flat[i].g === 1) : rows.map((r) => r.i);
  map.flyToBounds(L.latLngBounds(g.map((i) => pos(i))).pad(0.18), { duration: 0.8, maxZoom: city === 2 ? 14 : 12 });
}
function select(i: number, open = true) {
  active = i; paintPins(); $$('#bl .lr').forEach((r) => r.classList.toggle('on', Number((r as HTMLElement).dataset.i) === i));
  const on = $('#bl .lr.on'); if (on) { const bl = $('#bl')!; bl.scrollTo({ top: (on as HTMLElement).offsetTop - bl.clientHeight / 2 + 40, behavior: 'smooth' }); }
  if (map && open) { const z = Math.max(map.getZoom(), 13); map.flyTo(map.unproject(map.project(pos(i), z).subtract([0, 110]), z), z, { duration: 0.7 }); pins[i].bindPopup(popup(i), { offset: [0, -14], closeButton: false, autoPanPadding: [30, 30] }).openPopup(); }
}

const dockHTML = () => {
  const i = branchIdx();
  if (i === null || i < 0 || !flat[i]) return `<div class="brdock"><span class="brdock-ic">${ic('pin')}</span><div class="brdock-t"><small>${tr('br.nol', 'No branch picked yet')}</small><b>${tr('br.nop', 'Pick the one closest to you from the list or the map below.')}</b></div><div class="brdock-a"><a class="btn btn-dark" href="#find">${tr('br.pick', 'Pick your branch')}</a></div></div>`;
  return `<div class="brdock"><span class="brdock-ic">${ic('pin')}</span><div class="brdock-t"><small>${tr('br.yl', 'Your branch')}</small><b>${nm(i)}<span>${flat[i].g === 1 ? tr('br.cg', 'Cairo & Giza') : tr('br.alx', 'Alexandria')}</span></b></div><div class="brdock-a"><a class="btn btn-dark" href="/shop/book/">${ic('cal')}${tr('br.book', 'Book here')}</a><button class="btn btn-out" type="button" data-show="${i}">${ic('pin')}${tr('br.show', 'Show it on the map')}</button></div></div>`;
};
const top = () => `<header class="mwhero brhero"><div class="mwhero-bg"><img src="/img/x/br-hero.webp" alt="${tr('br.alt', 'A NACITA AutoCare branch at dusk, a technician welcoming a customer in front of the fitting bays')}" fetchpriority="high"/></div>
<div class="wrap mwhero-crumb">${crumb([[tr('x.home', 'Home'), '/shop/'], [tr('br.crumb', 'Branches')]])}</div>
<div class="wrap mwhero-in"><h1 class="rv">${tr('br.h', '16 branches.<br>One standard.')}</h1>
<div class="mwhero-row rv"><div class="mwhero-side"><p>${tr('br.p', 'Pick the branch closest to you and we show stock and appointments for it across the shop.')}</p>
<div class="mwhero-cta"><a class="btn btn-brand" href="#find">${ic('pin')}${tr('br.go', 'Find your nearest branch')}</a><a class="btn mwhero-wa" href="/shop/book/">${ic('cal')}${tr('br.bk', 'Book a service')}</a></div>
<a class="mwhero-call" href="tel:19725">${ic('phone')}<span>${tr('br.or', 'Or call us on')} <b>19725</b></span></a></div>
<ul class="mwhero-facts">${([[16, tr('s.br', 'branches')], [14, tr('s.cg', 'in Cairo & Giza')], [2, tr('s.alx', 'in Alexandria')]] as const).map(([n, l]) => `<li><b>${n}</b><span>${l}</span></li>`).join('')}</ul></div></div></header>
<div class="wrap mwhero-dock rv" id="bdock">${dockHTML()}</div>`;

function render() {
  const rows = [[0, 'br.all', 'All', 16], [1, 'br.cg', 'Cairo & Giza', 14], [2, 'br.alx', 'Alexandria', 2]] as [number, string, string, number][];
  return top() + `<section class="xs" id="find"><div class="wrap"><div class="xs-h rv"><h2>${tr('br.find', 'Find your branch')}</h2><p>${tr('br.findp', 'Tap a pin on the map or pick from the list, then carry on shopping or booking from that branch.')}</p></div>
<div class="loc rv"><aside class="loc-p"><div class="loc-t"><div class="xchips" id="bc">${rows.map(([v, k, e, n]) => `<button type="button" data-c="${v}" class="${city === v ? 'on' : ''}">${tr(k, e)}<small>${n}</small></button>`).join('')}</div>
<label class="br-s">${ic('search')}<input id="bq" type="search" value="${q.replace(/"/g, '&quot;')}" placeholder="${tr('br.search', 'Search for a branch')}" autocomplete="off"/></label></div><div class="loc-l" id="bl">${listHTML()}</div></aside>
<div class="loc-m"><div id="bmap"></div><button class="loc-alx" id="balx" type="button">${ic('pin')}${tr('br.alxp', '2 branches in Alexandria')}${ic('arr')}</button></div></div>
<p class="br-note">${tr('br.note', 'Positions are approximate. Exact addresses are confirmed before launch.')}</p></div></section>`
    + ctaBand({ img: '/img/x/mw-van.webp', pos: '50% 55%', title: tr('br.mw.h', 'No branch nearby?<br>We come to you.'), lead: tr('br.mw.p', 'The Mobile Workshop fits tires and changes batteries and oil at your home or office.'), ctas: `<a class="btn btn-brand" href="/shop/book/?s=mobile">${tr('br.mw.b', 'Request a visit')}</a><a class="btn btn-out" href="/shop/mobile-workshop/">${tr('br.mw.c', 'Learn more')}</a>` });
}

page(render, () => {
  if (map) { map.remove(); map = null; }
  map = L.map('bmap', { zoomControl: false, scrollWheelZoom: false, attributionControl: false }).setView([30.06, 31.3], 11);
  L.control.zoom({ position: 'bottomright' }).addTo(map);
  L.control.attribution({ position: 'bottomleft', prefix: false }).addAttribution('© OpenStreetMap contributors').addTo(map);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, className: 'br-tiles' }).addTo(map);
  const sel = branchIdx();
  pins = flat.map((_, i) => L.marker(pos(i), { icon: pinIcon(i, false, sel === i), riseOnHover: true }).addTo(map!).on('click', () => select(i)));
  fit();
  const mapEl = $('#bmap')!;
  mapEl.addEventListener('click', (e) => {
    const t = e.target as Element, p = t.closest<HTMLElement>('[data-pick]'), b = t.closest<HTMLElement>('[data-book]');
    if (p) { pickBranch(Number(p.dataset.pick)); paintBranchUI(); $('#bl')!.innerHTML = listHTML(); $('#bdock')!.innerHTML = dockHTML(); paintPins(); map?.closePopup(); }
    if (b) { pickBranch(Number(b.dataset.book)); location.href = '/shop/book/'; }
  });
  const refresh = () => { $('#bl')!.innerHTML = listHTML(); $$('#bl .rv').forEach((e) => e.classList.add('in')); paintPins(); };
  $('#bc')!.addEventListener('click', (e) => { const b = (e.target as Element).closest<HTMLElement>('[data-c]'); if (!b) return; city = Number(b.dataset.c) as 0 | 1 | 2; $$('#bc button').forEach((x) => x.classList.toggle('on', x === b)); active = -1; refresh(); fit(); });
  $('#bq')!.addEventListener('input', (e) => { q = (e.target as HTMLInputElement).value; refresh(); fit(); });
  $('#balx')!.addEventListener('click', () => { city = 2; $$('#bc button').forEach((x) => x.classList.toggle('on', (x as HTMLElement).dataset.c === '2')); active = -1; refresh(); fit(); });
  $('#bdock')!.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-show]'); if (!b) return;
    const i = Number(b.dataset.show);
    if ((city !== 0 && flat[i].g !== city) || q) { city = 0; q = ''; ($('#bq') as HTMLInputElement).value = ''; $$('#bc button').forEach((x) => x.classList.toggle('on', (x as HTMLElement).dataset.c === '0')); refresh(); fit(); }
    $('#find .loc-m')!.scrollIntoView({ behavior: 'smooth', block: 'center' }); setTimeout(() => select(i), 600);
  });
  $('#bl')!.addEventListener('click', (e) => { const r = (e.target as Element).closest<HTMLElement>('.lr'); if (r) select(Number(r.dataset.i)); });
  $('#bl')!.addEventListener('mouseover', (e) => { const r = (e.target as Element).closest<HTMLElement>('.lr'); if (r && active !== Number(r.dataset.i)) { active = Number(r.dataset.i); paintPins(); } });
});
addEventListener('branchchange', () => { const d = $('#bdock'); if (d) d.innerHTML = dockHTML(); });
