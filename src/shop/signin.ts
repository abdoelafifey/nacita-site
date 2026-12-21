import './cart.css';
import './account.css';
import './signin.css';
import { $, boot, reg, tr, esc, onLang, setTitle, say, user } from './shell';

reg({
  'sg.in': 'تسجيل الدخول', 'sg.up': 'حساب جديد',
  'sg.h.in': 'أهلًا بيك تاني', 'sg.p.in': 'اكتب إيميلك وهنبعتلك كود تدخل بيه. من غير باسورد.',
  'sg.h.up': 'اعمل حسابك في ناسيتا', 'sg.p.up': 'من غير ما تشتري حاجة. حسابك بيحفظ عربيتك وطلباتك ومواعيدك في مكان واحد.',
  'sg.name': 'الاسم', 'sg.phone': 'رقم الموبايل', 'sg.opt': 'اختياري', 'sg.email': 'الإيميل',
  'sg.phonep': 'بنستخدمه عشان نأكدلك المواعيد برسالة وواتساب.',
  'sg.consent': 'بالمتابعة، إنت موافق إننا نعمل لك حساب بالبيانات دي ونبعتلك تأكيدات الطلبات والمواعيد.',
  'sg.send': 'ابعتلي الكود', 'sg.err.em': 'اكتب إيميل صحيح', 'sg.err.ph': 'اكتب رقم موبايل مصري صحيح، زي 01012345678',
  'sg.ch': 'اكتب الكود اللي وصلك', 'sg.cp': 'بعتنا كود من 6 أرقام على', 'sg.code': 'الكود', 'sg.conf': 'أكّد وادخل',
  'sg.cerr': 'الكود 6 أرقام', 'sg.chg': 'غيّر الإيميل', 'sg.rs': 'ابعت الكود تاني', 'sg.rsin': 'تقدر تطلب كود تاني بعد', 'sg.sec': 'ثانية',
  'sg.sent': 'بعتنالك كود جديد', 'sg.spam': 'مش لاقيه؟ بص في الرسايل المزعجة (Spam).', 'sg.demo': 'نسخة تجريبية: أي 6 أرقام هتشتغل.',
  'sg.hello': 'أهلًا', 'sg.done': 'دخلت حسابك', 'sg.created': 'حسابك جاهز', 'sg.home': 'الرئيسية', 'sg.crumb': 'تسجيل الدخول',
  'sg.alt.up': 'مفيش عندك حساب؟', 'sg.alt.in': 'عندك حساب؟',
});

const q = new URLSearchParams(location.search);
const nxt = (() => { const n = q.get('next') ?? ''; return /^\/shop\/[\w\-/.?=&%]*$/.test(n) && !n.startsWith('//') ? n : '/shop/account/'; })();
let mode: 'in' | 'up' = q.get('m') === 'up' ? 'up' : 'in', step: 'form' | 'code' = 'form';
let email = '', name = '', phone = '', err: Record<string, string> = {}, wait = 0, timer = 0;
const phoneOk = (v: string) => /^(\+?20|0)?1[0125]\d{8}$/.test(v.replace(/\s|-/g, ''));
const ic = (n: string) => `<svg class="ic"><use href="#i-${n}"></use></svg>`;
const fd = (k: string, label: string, v: string, o: { type?: string; ac?: string; ph?: string; opt?: boolean; hint?: string; ltr?: boolean } = {}) =>
  `<label class="fd${err[k] ? ' bad' : ''}"><span>${label}${o.opt ? ` <small class="opt">${tr('sg.opt', 'optional')}</small>` : ''}</span><input${o.ltr ? ' class="ltr"' : ''} name="${k}" type="${o.type ?? 'text'}" autocomplete="${o.ac ?? 'off'}" value="${esc(v)}"${o.ph ? ` placeholder="${o.ph}"` : ''}${o.type === 'email' ? ' inputmode="email"' : o.type === 'tel' ? ' inputmode="tel"' : ''}/>${o.hint && !err[k] ? `<small class="hint">${o.hint}</small>` : ''}${err[k] ? `<em>${err[k]}</em>` : ''}</label>`;

function tick() {
  clearInterval(timer); wait = 30;
  timer = window.setInterval(() => { wait--; const w = $('[data-wait]'); if (wait <= 0) { clearInterval(timer); if (step === 'code') { const v = $<HTMLInputElement>('.otp')?.value ?? ''; render(); const o = $<HTMLInputElement>('.otp'); if (o) o.value = v; } } else if (w) w.textContent = String(wait); }, 1000);
}
function render() {
  setTitle('Sign in — NACITA AutoCare', 'تسجيل الدخول — ناسيتا أوتو كير');
  const up = mode === 'up';
  const head = step === 'form'
    ? `<h1 class="h3">${up ? tr('sg.h.up', 'Create your NACITA account') : tr('sg.h.in', 'Welcome back')}</h1><p>${up ? tr('sg.p.up', 'No purchase needed. Your account keeps your car, orders and bookings in one place.') : tr('sg.p.in', 'Enter your email and we send you a code. No password.')}</p>`
    : `<h1 class="h3">${tr('sg.ch', 'Enter the code we sent you')}</h1><p>${tr('sg.cp', 'We sent a 6-digit code to')} <b class="ltr">${esc(email)}</b></p>`;
  const tabs = step === 'form' ? `<div class="sg-tabs" role="tablist"><button type="button" role="tab" aria-selected="${!up}" class="${up ? '' : 'on'}" data-mode="in">${tr('sg.in', 'Sign in')}</button><button type="button" role="tab" aria-selected="${up}" class="${up ? 'on' : ''}" data-mode="up">${tr('sg.up', 'Create account')}</button></div>` : '';
  const form = step === 'form'
    ? `<form class="accf" data-sg="form" novalidate>${up ? `<div class="two">${fd('name', tr('sg.name', 'Name'), name, { ac: 'name', opt: true })}${fd('phone', tr('sg.phone', 'Mobile number'), phone, { type: 'tel', ac: 'tel', ph: '01XXXXXXXXX', opt: true, ltr: true })}</div>` : ''}${fd('email', tr('sg.email', 'Email'), email, { type: 'email', ac: 'email', ph: 'name@email.com', ltr: true })}${up ? `<p class="sg-consent">${tr('sg.consent', 'By continuing, you agree that we create an account with these details and send you order and booking confirmations.')}</p>` : ''}<button class="btn btn-brand" type="submit">${tr('sg.send', 'Send me the code')}</button></form>`
    : `<form class="accf" data-sg="code" novalidate><label class="fd${err.code ? ' bad' : ''}"><span>${tr('sg.code', 'Code')}</span><input class="otp ltr" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••"/>${err.code ? `<em>${err.code}</em>` : ''}</label><button class="btn btn-brand" type="submit">${tr('sg.conf', 'Confirm and sign in')}</button></form>
<p class="accmeta">${wait > 0 ? `<span>${tr('sg.rsin', 'You can ask for a new code in')} <b data-wait>${wait}</b> ${tr('sg.sec', 'seconds')}</span>` : `<button class="tlink" type="button" data-do="resend">${tr('sg.rs', 'Send the code again')}</button>`}<button class="tlink" type="button" data-do="change">${tr('sg.chg', 'Change email')}</button></p><p class="cknote">${tr('sg.spam', "Can't find it? Check your spam folder.")} ${tr('sg.demo', 'Prototype: any 6 digits work.')}</p>`;
  $('#sg')!.innerHTML = `<div class="sg-card card"><span class="sg-i">${ic(step === 'form' ? 'user' : 'lock')}</span><div class="sg-h">${head}</div>${tabs}${form}</div>`;
}
document.addEventListener('submit', (e) => {
  const fm = (e.target as Element).closest<HTMLFormElement>('[data-sg]'); if (!fm) return; e.preventDefault();
  const val = (n: string) => (fm.elements.namedItem(n) as HTMLInputElement | null)?.value.trim() ?? '';
  if (fm.dataset.sg === 'form') {
    email = val('email'); if (mode === 'up') { name = val('name'); phone = val('phone'); }
    err = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) err.email = tr('sg.err.em', 'Enter a valid email');
    if (mode === 'up' && phone && !phoneOk(phone)) err.phone = tr('sg.err.ph', 'Enter a valid mobile number');
    if (Object.keys(err).length) { render(); $<HTMLInputElement>('.fd.bad input')?.focus(); return; }
    step = 'code'; tick(); render(); $<HTMLInputElement>('.otp')?.focus();
  } else {
    const v = val('code').replace(/\D/g, '');
    if (v.length !== 6) { err = { code: tr('sg.cerr', 'The code is 6 digits') }; render(); const o = $<HTMLInputElement>('.otp'); if (o) { o.value = v; o.focus(); } return; }
    clearInterval(timer);
    let n = name, p = phone;
    try { const s = JSON.parse(localStorage.getItem('nacita-checkout') ?? '{}'); n = n || s.name || ''; p = p || s.phone || ''; } catch { /* ignore */ }
    user.set({ email, name: n, phone: p });
    say(mode === 'up' ? tr('sg.created', 'Your account is ready') : tr('sg.done', 'You are signed in'));
    setTimeout(() => { location.href = nxt; }, 450);
  }
});
document.addEventListener('click', (e) => {
  const t = e.target as Element;
  const m = t.closest<HTMLElement>('[data-mode]'); if (m) { mode = m.dataset.mode as 'in' | 'up'; err = {}; render(); return; }
  const d = t.closest<HTMLElement>('[data-do]'); if (d) { err = {}; if (d.dataset.do === 'change') { step = 'form'; clearInterval(timer); render(); $<HTMLInputElement>('input[name=email]')?.focus(); } else { tick(); render(); say(tr('sg.sent', 'We sent you a new code')); $<HTMLInputElement>('.otp')?.focus(); } }
});
document.addEventListener('input', (e) => {
  const i = e.target as HTMLInputElement; if (i.matches?.('.otp')) i.value = i.value.replace(/\D/g, '').slice(0, 6);
  if (i.name && err[i.name]) { delete err[i.name]; i.closest('.fd')?.classList.remove('bad'); i.closest('.fd')?.querySelector('em')?.remove(); }
});
onLang(render);
if (user.in()) location.replace(nxt);
boot();
render();
