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
/* PREVIEW CHECK, removed before going live */
if(location.hostname.endsWith('vercel.app'))addEventListener('load',()=>setTimeout(async()=>{
const b=document.createElement('pre');b.style.cssText='position:fixed;left:12px;bottom:12px;z-index:99999;background:#fff;color:#000;font:15px/1.4 monospace;padding:12px;max-width:92vw;white-space:pre-wrap';document.body.append(b);
const v=document.querySelector('video[data-loop]');const L=['CHECK 5'];
try{const r=await fetch(v.currentSrc||v.src,{headers:{Range:'bytes=0-99'}});L.push('file '+r.status+' '+r.headers.get('content-type')+' '+r.headers.get('content-range')+' redirected='+r.redirected)}catch(e){L.push('fetch '+e)}
try{v.muted=true;await v.play();L.push('play ok')}catch(e){L.push('play '+e.name+' '+e.message)}
L.push('err '+(v.error?v.error.code+' '+v.error.message:'none')+' net='+v.networkState+' ready='+v.readyState+' t='+v.currentTime.toFixed(1)+' can='+v.canPlayType('video/mp4; codecs="avc1.64001f"'));L.push((v.currentSrc||v.src).split('/').slice(-2).join('/'));if(v.currentTime>0){b.remove();return}b.textContent=L.join('\n')},2500));
