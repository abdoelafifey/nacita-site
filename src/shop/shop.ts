const ar: Record<string, string> = {
  'u.track': 'تتبّع طلبك', 'u.biz': 'للشركات', 'u.deliv': 'توصيل وتركيب في القاهرة الكبرى', 'u.wa': 'واتساب',
  's.ph': 'ابحث بمقاس الإطار أو اسم العربية أو المنتج', 's.phm': 'ابحث بالمقاس أو العربية',
  't.branch': 'الفرع', 't.branchv': 'التجمع الخامس', 't.mycar': 'عربيتي', 't.mycarv': 'أضف عربيتك',
  'n.tires': 'الإطارات', 'n.parts': 'البطاريات والزيوت', 'n.svc': 'الخدمات', 'n.mw': 'الورشة المتنقلة', 'n.br': 'الفروع', 'n.off': 'العروض',
  'n.grp': 'مجموعة ناسيتا', 'n.book': 'احجز خدمة',
  'm.promo': 'عروض الإطارات', 'm.promop': 'خصومات وتقسيط على ماركات مختارة.', 'm.seeoffers': 'شوف العروض',
  'm.brand': 'حسب الماركة', 'm.type': 'حسب النوع', 'm.t1': 'ملاكي', 'm.t3': 'نقل خفيف', 'm.t6': 'نقل ثقيل (TBR)', 'm.all': 'كل الإطارات',
  'm.bycar': 'دوّر بالعربية', 'm.bysize': 'دوّر بالمقاس', 'm.showfit': 'اعرض المناسب', 'm.showtires': 'اعرض الإطارات', 'm.howsize': 'إزاي أقرا المقاس؟',
  'm.promo2': 'طاقة وحماية', 'm.promop2': 'بطاريات وزيوت محرك، وتركيب مجاني في فروعنا.',
  'm.batt': 'البطاريات', 'm.oil': 'زيوت المحرك', 'm.care': 'العناية والإكسسوارات', 'm.allb': 'كل البطاريات', 'm.allo': 'كل الزيوت',
  'm.c1': 'مساحات وفلاتر', 'm.c2': 'العناية بالعربية', 'm.c3': 'إكسسوارات',
  'm.promo3': 'تركيب مظبوط', 'm.promop3': 'كل إطار بيتركّب على إيد فنيين مدرّبين، مع فحص للعربية.', 'm.book': 'احجز خدمة',
  'm.stires': 'خدمات الإطارات', 'm.scar': 'صيانة العربية', 'm.more': 'المزيد',
  's1': 'تركيب إطارات', 's2': 'ترصيص الكفرات', 's3': 'ضبط زوايا', 's4': 'إصلاح إطارات', 's5': 'نفخ نيتروجين',
  's6': 'فحص وتغيير البطارية', 's7': 'تغيير الزيت والصيانة الدورية', 's8': 'إصلاحات ميكانيكية', 's9': 'شحن تكييف', 's10': 'فحص العربيات المستعملة',
  'h.eye': 'إطارات · بطاريات · زيوت · خدمة', 'h.h1': 'إطارات جديدة، نركّبها لك أينما كنت.',
  'h.p': 'اشترِ أونلاين، وركّب في أي فرع من فروع ناسيتا أوتوكير أو عند بابك مع الورشة المتنقلة.',
  'c.tires': 'الإطارات', 'c.bat': 'البطاريات', 'c.oil': 'الزيوت', 'c.svc': 'الخدمات', 'c.bycar': 'بالعربية', 'c.bysize': 'بالمقاس',
  'f.make': 'الماركة', 'f.model': 'الموديل', 'f.year': 'السنة', 'f.fit': 'مكان التركيب', 'f.fit1': 'فرع التجمع الخامس', 'f.fit2': 'الورشة المتنقلة، عندي',
  'f.fit3': 'من غير تركيب', 'f.width': 'العرض', 'f.ratio': 'النسبة', 'f.rim': 'القطر', 'f.service': 'الخدمة', 'f.where': 'فين', 'f.when': 'إمتى', 'f.today': 'النهارده', 'f.tmr': 'بكرة',
  'c.find': 'دوّر على إطارات', 'c.findb': 'دوّر على بطاريات', 'c.findo': 'دوّر على زيوت', 'c.pop': 'مقاسات شائعة', 'c.save': 'احفظ العربية في عربيتي',
  'mw.eye': 'الورشة المتنقلة', 'mw.h': 'إحنا بنجيلك.', 'mw.p': 'إطارات وبطاريات وزيوت وفحص سريع، في بيتك أو مكتبك على إيد عربيتنا المجهّزة.',
  'mw.l1': 'تركيب الإطارات والبطاريات في مكانك', 'mw.l2': 'القاهرة الكبرى، 7 أيام في الأسبوع', 'mw.l3': 'نفس أسعار الفرع، مع رسوم زيارة',
  'mw.cta': 'اطلب زيارة', 'mw.stuck': 'واقف دلوقتي؟ كاوتش مفرّغ أو بطارية فاضية؟', 'mw.stuckp': 'قولنا إنت فين، وهنبعتلك أقرب عربية.', 'mw.stuckc': 'ابعت موقعي',
  'i1.t': 'اطلب زيارة', 'i1.p': 'احجز في دقيقة، أونلاين أو على واتساب.', 'i2.t': 'بنأكد معاك الميعاد', 'i2.p': 'فريقنا بيكلمك عشان نثبّت الوقت والمكان.',
  'i3.t': 'بنجيلك', 'i3.p': 'في البيت أو المكتب، أو في أقرب فرع.', 'i4.t': 'بتشتري أونلاين؟', 'i4.p': 'اختار "ركّبه لي" في السلة، وإحنا نكمّل، في نفس اليوم.',
  'cat.h': 'عربيتك محتاجة إيه؟', 'cat.p': 'كل اللي الطريق يحتاجه، بيتفحص ويتركّب على إيد فنيينا.', 'cat.t': 'ملاكي وSUV ونقل خفيف وغيرهم',
  'cat.b': 'Hugel وDurana وYuasa وTudor', 'cat.oil': 'الزيوت والسوائل', 'cat.o': 'Castrol وMobil وShell وNACITA', 'cat.care': 'العناية بالعربية', 'cat.c': 'مساحات وفلاتر وإكسسوارات', 'cat.s': 'تركيب وترصيص وضبط زوايا',
  'bs.h': 'الأكثر مبيعًا', 'bs.all': 'الكل', 'bs.best': 'الأكثر مبيعًا', 'bs.fits': 'مناسب لعربيتك', 'bs.stock': 'متاح · التجمع الخامس',
  'bs.cmp': 'قارن', 'bs.buy': 'اشترِ الآن', 'bs.add': 'أضف', 'bs.pay': 'قسّط عن طريق', 'bs.cash': 'أو ادفع كاش عند التركيب',
  'rv.p': '"اتركّبت في أقل من ساعة، والفني شرحلي كل حاجة."', 'fp.eye': 'ليه ناسيتا', 'fp.h': 'اشتريه أونلاين، وركّبه صح.',
  'fp.1t': 'اختار إطارك', 'fp.1p': 'دوّر بالمقاس أو بالعربية، وهنعرضلك المناسب بس.', 'fp.2t': 'اطلب أونلاين', 'fp.2p': 'ادفع بالكارت أو بالتقسيط أو عند التركيب.',
  'fp.3t': 'ركّبه', 'fp.3p': 'في الفرع، أو عند بابك مع الورشة المتنقلة.',
  'sv.h': 'خدمات بسعر واضح من الأول.', 'sv.all': 'كل الخدمات', 'sv.1': 'مشي ناعم، وتآكل متساوي للإطار.', 'sv.2': 'بالكمبيوتر، مع تقرير مطبوع.', 'sv.3': 'ضغط ثابت لمدة أطول.', 'sv.4': 'فحص الخرم وجنب الإطار.',
  'sv.n1': 'فحص مجاني للعربية مع كل خدمة', 'sv.n2': 'فحص تكييف مجاني، والشحن من 500 جنيه',
  'b.eye': 'فروعنا', 'b.h': '16 فرعًا في القاهرة والجيزة والإسكندرية.', 'b.n1': 'القاهرة والجيزة', 'b.n2': 'الإسكندرية', 'b.pick': 'اختار الفرع الأنسب ليك', 'b.cta': 'اختار الفرع ده',
  'b.o1': 'التجمع الخامس', 'b.o2': 'الشيخ زايد', 'b.o3': 'العبور', 'b.o4': 'مدينتي', 'b.o5': 'القرية الذكية', 'b.h1': 'مفتوح النهارده لحد 10 بالليل', 'b.tag': 'إطارات · بطارية · زيت',
  'z.h': 'عندك أسطول أو ورشة؟', 'z.p': 'أسعار تجارية وتوريد بالجملة مباشرة من ناسيتا. اختار اللي يناسبك.',
  'z.e': 'للأعمال', 'z.t1': 'للأساطيل', 'z.f1': 'عروض أسعار للإطارات والبطاريات والصيانة', 'z.f2': 'تركيب في الفرع أو مع الورشة المتنقلة', 'z.f3': 'مكتب واحد لكل مركبة في شركتك', 'z.c1': 'اطلب عرض سعر للأسطول',
   'z.t2': 'للورش ومحلات الزيوت', 'z.w1': 'أسعار الجملة الرسمية لكاسترول', 'z.w2': 'توريد بالجملة، عبوات 5 و20 لتر، بنزين وديزل', 'z.w3': 'توصيل لحد ورشتك', 'z.c2': 'اطلب أسعار الجملة',
  'bd.h': 'الماركات اللي بنركّبها.', 'bd.o': 'الموزّع الرسمي لكاسترول',
  'ft.p': 'إطارات وبطاريات وزيوت وصيانة، في الفرع أو عندك.', 'ft.shop': 'تسوّق', 'ft.about': 'عن ناسيتا', 'ft.brands': 'علاماتنا', 'ft.faq': 'الأسئلة الشائعة',
  'ft.help': 'المساعدة', 'ft.contact': 'تواصل معنا', 'ft.ship': 'الشحن', 'ft.ret': 'الاسترجاع', 'ft.terms': 'الشروط', 'ft.priv': 'الخصوصية', 'ft.pay': 'فيزا · ماستركارد · valU · كاش عند التركيب',
  'tb.home': 'الرئيسية', 'tb.book': 'احجز', 'tb.cart': 'السلة',
};

type Lang = 'en' | 'ar';
const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));

// English is read from the HTML itself so the two languages never drift apart.
const en = new Map<Element, string>();
const enPh = new Map<Element, string>();
$$('[data-i18n]').forEach((e) => en.set(e, e.innerHTML));
$$('[data-i18n-ph]').forEach((e) => enPh.set(e, (e as HTMLInputElement).placeholder));

let lang: Lang = 'en';
function setLang(next: Lang) {
  lang = next;
  document.documentElement.lang = next;
  document.documentElement.dir = next === 'ar' ? 'rtl' : 'ltr';
  document.title = next === 'ar' ? 'متجر ناسيتا أوتوكير — إطارات وبطاريات وزيوت وصيانة' : 'NACITA AutoCare Shop — tires, batteries, oil and service';
  $$('[data-i18n]').forEach((e) => { const k = e.getAttribute('data-i18n')!; e.innerHTML = next === 'ar' && ar[k] ? ar[k] : en.get(e)!; });
  $$('[data-i18n-ph]').forEach((e) => { const k = e.getAttribute('data-i18n-ph')!; (e as HTMLInputElement).placeholder = next === 'ar' && ar[k] ? ar[k] : enPh.get(e)!; });
  $$('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === next));
  try { localStorage.setItem('nacita-lang', next); } catch { /* ignore */ }
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => setLang(b.dataset.lang as Lang)));
let saved: string | null = null;
try { saved = localStorage.getItem('nacita-lang'); } catch { /* ignore */ }
if (saved === 'ar' || new URLSearchParams(location.search).get('lang') === 'ar') setLang('ar');

// header: utility bar collapses on scroll
const hd = $('#hd')!;
const onScroll = () => hd.classList.toggle('min', scrollY > 80);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// mega menus: hover (desktop) + click/keyboard
const items = $$('#nav > li[data-mega]');
let closeT: number | undefined;
const closeAll = () => items.forEach((li) => { li.classList.remove('open'); li.querySelector('button')?.setAttribute('aria-expanded', 'false'); });
const openMega = (li: HTMLElement) => { clearTimeout(closeT); closeAll(); li.classList.add('open'); li.querySelector('button')?.setAttribute('aria-expanded', 'true'); };
items.forEach((li) => {
  li.addEventListener('mouseenter', () => { if (matchMedia('(hover:hover)').matches) openMega(li); });
  li.addEventListener('mouseleave', () => { closeT = window.setTimeout(closeAll, 120); });
  li.querySelector('button')!.addEventListener('click', () => (li.classList.contains('open') ? closeAll() : openMega(li)));
});
addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeAll(); closeDrawer(); } });
document.addEventListener('click', (e) => { if (!(e.target as Element).closest('#nav')) closeAll(); });

// mobile drawer
const drawer = $('#drawer')!;
function closeDrawer() { drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
$('#burger')!.addEventListener('click', () => { drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; });
$('#dclose')!.addEventListener('click', closeDrawer);
$('#dbd')!.addEventListener('click', closeDrawer);
$$('#drawer a').forEach((a) => a.addEventListener('click', closeDrawer));

// hero console: category tabs + by car / by size
$$('.tabs [data-tab]').forEach((b) => b.addEventListener('click', () => {
  $$('.tabs [data-tab]').forEach((x) => x.classList.toggle('on', x === b));
  $$('.pane').forEach((p) => p.classList.toggle('on', p.dataset.pane === b.dataset.tab));
}));
$$('.modes [data-mode]').forEach((b) => b.addEventListener('click', () => {
  $$('.modes [data-mode]').forEach((x) => x.classList.toggle('on', x === b));
  $$('[data-mode-pane]').forEach((p) => ((p as HTMLElement).hidden = p.dataset.modePane !== b.dataset.mode));
}));
$$('.ptabs button').forEach((b) => b.addEventListener('click', () => $$('.ptabs button').forEach((x) => x.classList.toggle('on', x === b))));
