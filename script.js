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
