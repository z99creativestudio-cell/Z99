/* Concept pages: videos load and play only while they are on screen */
{
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const io=new IntersectionObserver(es=>{for(const e of es){const v=e.target;
 if(e.isIntersecting){if(still){v.controls=true}else{v.play().catch(()=>{v.controls=true})}}else v.pause()}},{threshold:.2});
document.querySelectorAll('.cp video[data-loop]').forEach(v=>io.observe(v));
}
