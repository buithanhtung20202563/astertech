{
document.documentElement.classList.add('js');
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---- Language ---- */
let lang = 'vi';
try { if (localStorage.getItem('astertech-lang') === 'en') lang = 'en'; } catch (e) {}
const en = () => lang === 'en';

const viText = new Map(), viAria = new Map();
$$('[data-i18n]').forEach(el => viText.set(el, el.innerHTML));
$$('[data-aria-en]').forEach(el => viAria.set(el, el.getAttribute('aria-label')));

const metaTags = {
  desc: document.querySelector('meta[name="description"]'),
  ogTitle: document.querySelector('meta[property="og:title"]'),
  ogDesc: document.querySelector('meta[property="og:description"]'),
  twTitle: document.querySelector('meta[name="twitter:title"]'),
  twDesc: document.querySelector('meta[name="twitter:description"]')
};

/* ---- Nav: scrolled state ---- */
const nav = $('#nav');
const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 12);
addEventListener('scroll', onScroll, {passive:true}); onScroll();

/* ---- Mobile sheet ---- */
const burger = $('#burger'), sheet = $('#sheet');
const setSheet = open => {
  sheet.classList.toggle('is-open', open);
  sheet.setAttribute('aria-hidden', String(!open));
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', en() ? (open ? 'Close menu' : 'Open menu') : (open ? 'Đóng menu' : 'Mở menu'));
};
burger.addEventListener('click', () => setSheet(!sheet.classList.contains('is-open')));
sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('a')) setSheet(false); });
addEventListener('keydown', e => { if (e.key === 'Escape') setSheet(false); });

/* ---- Reveal on scroll ---- */
const rv = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); rv.unobserve(en.target); } }), {threshold:.08, rootMargin:'0px 0px -4% 0px'});
$$('.reveal').forEach(el => rv.observe(el));

/* ---- Contents strip: highlight current section ---- */
const tocLinks = $$('.doc-toc a');
const tocMap = new Map(tocLinks.map(a => [a.getAttribute('href').slice(1), a]));
const tocSpy = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) {
    const active = tocMap.get(en.target.id);
    if (active) tocLinks.forEach(a => a.classList.toggle('is-active', a === active));
  }
}), {rootMargin:'-42% 0px -52% 0px'});
tocMap.forEach((_, id) => { const s = document.getElementById(id); if (s) tocSpy.observe(s); });

/* ---- Apply language ---- */
const applyLang = l => {
  lang = l;
  const E = l === 'en';
  const dict = E ? {...I18N_EN, ...PP_EN} : null;
  document.documentElement.lang = l;
  viText.forEach((vi, el) => {
    if (!E) { el.innerHTML = vi; return; }
    const v = dict[el.dataset.i18n] ?? PP_EN[el.dataset.i18n] ?? I18N_EN[el.dataset.i18n];
    if (v != null) el.innerHTML = v;
  });
  viAria.forEach((vi, el) => el.setAttribute('aria-label', E ? el.dataset.ariaEn : vi));
  const m = (E ? PP_META.en : PP_META.vi);
  document.title = m.title;
  if (metaTags.desc) metaTags.desc.content = m.desc;
  if (metaTags.ogTitle) metaTags.ogTitle.content = m.title;
  if (metaTags.ogDesc) metaTags.ogDesc.content = m.desc;
  if (metaTags.twTitle) metaTags.twTitle.content = m.title;
  if (metaTags.twDesc) metaTags.twDesc.content = m.desc;
  $$('.lang').forEach(g => g.dataset.lang = l);
  $$('button[data-lang]').forEach(b => {
    const on = b.dataset.lang === l;
    b.classList.toggle('is-active', on);
    if (b.hasAttribute('aria-pressed')) b.setAttribute('aria-pressed', String(on));
  });
  setSheet(sheet.classList.contains('is-open'));
  try { localStorage.setItem('astertech-lang', l); } catch (e) {}
};

$$('button[data-lang]').forEach(b => b.addEventListener('click', () => {
  const l = b.dataset.lang;
  if (l === lang) return;
  const root = document.documentElement;
  root.classList.add('is-switching');
  setTimeout(() => { applyLang(l); root.classList.remove('is-switching'); }, 160);
}));

if (lang === 'en') applyLang('en');
}
