/* Z99 top bar: phone menu */
(()=>{const n=document.querySelector('.zn');if(!n)return;const t=n.querySelector('.zn-t'),set=o=>{n.classList.toggle('open',o);t.setAttribute('aria-expanded',o)};
t.addEventListener('click',()=>set(!n.classList.contains('open')));
n.querySelectorAll('.zn-m a').forEach(a=>a.addEventListener('click',()=>set(false)));
document.addEventListener('click',e=>{if(!n.contains(e.target))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n.classList.contains('open')){set(false);t.focus()}})})();
