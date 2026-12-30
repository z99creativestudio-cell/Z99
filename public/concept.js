/* Concept videos: load and play only while they are on screen; a tap always plays or pauses */
{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const vids=document.querySelectorAll('video[data-loop]');
const go=v=>{v.muted=true;const p=v.play();if(p)p.catch(()=>{if(!v.closest('a'))v.controls=true})};
const io=new IntersectionObserver(es=>{for(const e of es){const v=e.target;
 if(e.isIntersecting){v.dataset.on='1';if(still){if(!v.closest('a'))v.controls=true}else go(v)}else{delete v.dataset.on;v.pause()}}},{threshold:.15});
vids.forEach(v=>{io.observe(v);
 if(!v.closest('a'))v.addEventListener('click',()=>{if(!v.controls)v.paused?go(v):v.pause()})});
/* phones in low power mode refuse autoplay until the first touch */
addEventListener('touchend',()=>{if(!still)vids.forEach(v=>{if(v.dataset.on&&v.paused&&!v.dataset.kick){v.dataset.kick='1';go(v)}})},{passive:true});
}
