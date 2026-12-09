import './plp.css';
import './wishlist.css';
import { $, boot, reg, tr, esc, cardHTML, reveal, onLang, setTitle, wish, cart } from './shell';
import { byId } from './catalog';

reg({
  'wl.home': 'الرئيسية', 'wl.crumb': 'المفضلة', 'wl.h': 'المفضلة', 'wl.n': 'منتج محفوظ', 'wl.clear': 'مسح الكل', 'wl.addall': 'ضيف الكل للسلة',
  'wl.empty': 'مفيش منتجات محفوظة لسه', 'wl.emptyp': 'دوس على القلب في أي منتج وهيظهر هنا.', 'wl.shop': 'تسوّق الإطارات', 'wl.added': 'اتضافت للسلة',
});
function render() {
  $('#crumb')!.innerHTML = `<a href="/shop/">${tr('wl.home', 'Home')}</a><svg class="ic flip"><use href="#i-chevr"></use></svg><span aria-current="page">${tr('wl.crumb', 'Wishlist')}</span>`;
  setTitle('Wishlist — NACITA AutoCare', 'المفضلة — ناسيتا أوتو كير');
  const ps = wish.get().map((i) => byId(i)!).filter(Boolean);
  const root = $('#wl')!;
  if (!ps.length) {
    root.innerHTML = `<div class="empty"><svg class="ic"><use href="#i-heart"></use></svg><h1>${tr('wl.empty', 'Nothing saved yet')}</h1><p>${tr('wl.emptyp', 'Tap the heart on any product and it shows up here.')}</p><div><a class="btn btn-brand" href="/shop/products/?c=tires">${tr('wl.shop', 'Shop tires')}</a></div></div>`;
    return;
  }
  root.innerHTML = `<div class="wl-h"><div><h1 class="h2">${tr('wl.h', 'Wishlist')}</h1><span class="wl-n">${ps.length} ${tr('wl.n', 'saved items')}</span></div><div class="wl-a"><button class="btn btn-brand" type="button" data-addall>${tr('wl.addall', 'Add all to cart')}</button><button class="tlink btnl" type="button" data-clearwl>${tr('wl.clear', 'Clear all')}</button></div></div><div class="plp-grid wl-grid">${ps.map(cardHTML).join('')}</div>`;
  reveal('.pc', root);
}
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  if (t.closest('[data-clearwl]')) { wish.clear(); return; }
  if (t.closest('[data-addall]')) { wish.get().forEach((id) => cart.add(id, 1)); location.href = '/shop/cart/'; }
});
// removing a heart on this page drops the card
addEventListener('wishchange', render); onLang(render);
void esc;
boot(); render();
