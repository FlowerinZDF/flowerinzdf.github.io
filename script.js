// English is the default. The Chinese version has a shareable ?lang=zh URL.
const languages = document.querySelector('.languages');
const languageButtons = languages.querySelectorAll('button');
const labels = Array.from(document.querySelectorAll('[data-zh]'), element => ({
  element, en: element.textContent, zh: element.dataset.zh
}));
const attributes = [
  ['nav', 'aria-label', '主导航'],
  ['aside', 'aria-label', '个人资料'],
  ['.portrait', 'alt', '梁皓辰抱着一只猫'],
  ['.languages', 'aria-label', '切换语言'],
  ['.filters', 'aria-label', '按研究方向筛选论文'],
  ['meta[name="description"]', 'content', '梁皓辰，东京大学博士研究生，研究方向为多模态联邦学习、多模态信息取证和区块链安全。']
].map(([selector, attribute, zh]) => {
  const element = document.querySelector(selector);
  return { element, attribute, zh, en: element.getAttribute(attribute) };
});
const englishTitle = document.title;

function requestedLanguage() {
  return new URLSearchParams(location.search).get('lang') === 'zh' ? 'zh' : 'en';
}

function setLanguage(lang) {
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : 'en';
  document.title = lang === 'zh' ? '梁皓辰 Haochen LIANG | 东京大学' : englishTitle;
  for (const item of labels) item.element.textContent = item[lang];
  for (const item of attributes) item.element.setAttribute(item.attribute, item[lang]);
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === lang));
  }
}

function switchLanguage(lang) {
  if (requestedLanguage() === lang) return;
  // Keep the same item in view even when the translated introduction is shorter.
  const headerBottom = document.querySelector('header').getBoundingClientRect().bottom;
  const anchor = window.scrollY > 0 && Array.from(document.querySelectorAll(
    'main h1, main h2, .intro p, .news p, .paper:not([hidden]), details, .entry, .list li, #service p'
  )).find(item => item.getBoundingClientRect().bottom > headerBottom);
  const offset = anchor && anchor.getBoundingClientRect().top;
  const url = new URL(location.href);
  if (lang === 'zh') url.searchParams.set('lang', 'zh');
  else url.searchParams.delete('lang');
  history.replaceState(history.state, '', url);
  setLanguage(lang);
  if (anchor) window.scrollBy({top: anchor.getBoundingClientRect().top - offset, behavior: 'instant'});
}

for (const button of languageButtons) {
  button.addEventListener('click', () => switchLanguage(button.dataset.language));
}
languages.hidden = false;
if (requestedLanguage() === 'zh') setLanguage('zh');
window.addEventListener('popstate', () => {
  const lang = requestedLanguage();
  if (lang !== document.documentElement.lang.slice(0, 2)) setLanguage(lang);
});

document.querySelectorAll('[data-filter]').forEach(button=>{button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));document.querySelectorAll('.paper').forEach(p=>{p.hidden=button.dataset.filter!=='All'&&p.dataset.topic!==button.dataset.filter;});});});

function showLinkedPaper() {
  const paper = document.getElementById(location.hash.slice(1));
  if (paper?.matches('.paper[hidden]')) {
    document.querySelector('[data-filter="All"]').click();
    paper.scrollIntoView();
  }
}
window.addEventListener('hashchange', showLinkedPaper);
showLinkedPaper();
