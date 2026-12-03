/* Z99 homepage interactions: hall videos, palace light-up, paint splashes */
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shows=[
 ['assets/projects/abdeen/z-1-sm.webp','Cairo · projection mapping','Abdeen Palace: royal bridal entrance','Projection mapping onto the historic palace façade, in sync with a live 50-piece orchestra.','center 62%','project-abdeen'],
 ['assets/projects/byd/z-1-sm.webp','Brand reveal','BYD: EV launch and anamorphic 3D','A giant LED wall with an anamorphic retro sunrise behind the car, in a converted industrial hangar.','center','project-byd'],
 ['assets/projects/concert-1/z-1-sm.webp','Concert','The jazz cat stadium show','One giant screen and illustrated characters timed to the music, for tens of thousands of fans.','center','project-concert-1'],
 ['assets/projects/wedding-1/z-1-sm.webp','Wedding','Retro disco night','A whole ballroom turned into a 1970s disco, walls and ceiling, from the bridal entrance to the last dance.','center','project-wedding-1']];
document.getElementById('rail').innerHTML=shows.map(c=>`<a class="card" href="projects/${c[5]}.html"><img src="${c[0]}" alt="" loading="lazy" style="object-position:${c[4]}"><span class="glare"></span><div><p class="lab">${esc(c[1])}</p><h3>${esc(c[2])}</h3><p>${esc(c[3])}</p></div></a>`).join('');
const disc=[
 ['Weddings','Bridal and groom entrance shows, full-venue visuals on walls and ceilings, projection mapping and LED screens for the whole night.','assets/projects/wedding-2/z-1-sm.webp','luxury-weddings.html'],
 ['Events','Openings, galas and corporate nights: projection mapping, LED screen content and immersive rooms built around your event.','assets/projects/fossil/z-1-sm.webp','projects/index.html#events'],
 ['Concerts','Stage visuals, kinetic LED walls and audio-reactive loops for festival grounds and 45,000+ arenas.','assets/projects/concert-2/z-1-sm.webp','stadium-concerts.html'],
 ['Brand Activations','Product reveals, anamorphic 3D depth illusions and photorealistic CGI for automotive, tech and corporate launches.','assets/projects/byd/z-2-sm.webp','brand-activations.html']];
document.getElementById('disc').innerHTML=disc.map(d=>`<li><h3><a class="gt" href="${d[3]}">${esc(d[0])}</a></h3><p>${esc(d[1])}</p><img src="${d[2]}" alt="" loading="lazy"></li>`).join('');
const steps=[
 ['Concept & vision','The idea','We start with your building and your story: sketches, references and a creative direction that fits the architecture.'],
 ['On-site laser scan','Reading the building','We visit at night and measure everything: surface, light, distances, angles. Nothing is guessed.'],
 ['Computational 3D model','Rebuilding it in 3D','The façade becomes an exact digital model, so every window, arch and column is a canvas.'],
 ['Motion & soundtrack','Creating the show','Animation, effects and an original soundtrack, designed to move across the real geometry.'],
 ['Hardware deployment','Building the setup','Projectors, towers, cables and power go in, then hours of aligning until the image locks onto the walls.'],
 ['Live momentum','Showtime','The building disappears and the story takes over.']];
/* pipeline storyboard: the step in view drives the big screen and the progress line */
const stepsEl=document.getElementById('steps'),screen=document.getElementById('screen'),cap=document.getElementById('cap'),bar=document.getElementById('bar');
stepsEl.insertAdjacentHTML('beforeend',steps.map((s,i)=>`<li class="step" data-i="${i}" tabindex="0"><img src="assets/pipeline/step${i+1}.webp" alt="" loading="lazy"><span class="lab">Step ${i+1} · ${esc(s[0])}</span><h3>${esc(s[1])}</h3><p>${esc(s[2])}</p></li>`).join(''));
screen.insertAdjacentHTML('afterbegin',steps.map((s,i)=>`<img src="assets/pipeline/step${i+1}.webp" alt="${esc(s[1])}">`).join(''));
const stepEls=[...stepsEl.querySelectorAll('.step')],shots=[...screen.querySelectorAll('img')];
let cur=-1;
function setStep(i){if(i===cur)return;cur=i;stepEls.forEach((e,k)=>e.classList.toggle('on',k===i));shots.forEach((e,k)=>e.classList.toggle('on',k===i));
 cap.textContent=`Step ${i+1} of 6 · ${steps[i][1]}`;const a=stepEls[0].offsetTop,b=stepEls[i].offsetTop;bar.style.height=(b-a+14)+'px'}
setStep(0);
const io=new IntersectionObserver(es=>{es.forEach(e=>{if(e.isIntersecting)setStep(+e.target.dataset.i)})},{rootMargin:'-45% 0px -45% 0px'});
stepEls.forEach(e=>{io.observe(e);const go=()=>{setStep(+e.dataset.i);e.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'})};e.addEventListener('click',go);e.addEventListener('keydown',k=>{if(k.key==='Enter'||k.key===' '){k.preventDefault();go()}})});
addEventListener('resize',()=>{const i=cur;cur=-1;setStep(i)});
const hubs=[
 ['Primary studio · Egypt','Cairo & historic venues','Palace mappings like Abdeen, luxury weddings and automotive reveals.'],
 ['Active · Saudi Arabia','Riyadh & Jeddah','Anamorphic LED screens, conference keynotes and festival stage visuals.'],
 ['Active · UAE','Dubai & Abu Dhabi','Private gala transformations, media façades and immersive activations.'],
 ['On demand · Global','International','Mobile logistics, hardware integration and on-site calibration worldwide.']];
/* showcase cards: tilt and a coloured glare that follows the cursor */
document.querySelectorAll('.card').forEach(c=>{
 c.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
  if(!reduce)c.style.transform=`perspective(900px) rotateY(${(x-.5)*9}deg) rotateX(${(.5-y)*9}deg)`});
 c.addEventListener('pointerleave',()=>{c.style.transform=''})});
document.getElementById('hubgrid').innerHTML=hubs.map(h=>`<div class="hub"><p class="lab">${esc(h[0])}</p><h3>${esc(h[1])}</h3><p>${esc(h[2])}</p></div>`).join('');


/* hall videos load and play only while on screen; tap a clip to watch it big */
const vio=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){if(!v.src)v.src=v.dataset.src;if(!reduce)v.play().catch(()=>{})}else if(v.src)v.pause()}),{rootMargin:'200px 0px'});
document.querySelectorAll('video[data-src]').forEach(v=>vio.observe(v));
const lb=document.getElementById('lb'),lbv=document.getElementById('lbv');
document.querySelectorAll('.tile').forEach(t=>t.addEventListener('click',()=>{lbv.src=t.dataset.full;lb.hidden=false;lbv.play().catch(()=>{})}));
const closeLb=()=>{lb.hidden=true;lbv.pause();lbv.removeAttribute('src');lbv.load()};
document.getElementById('lbx').addEventListener('click',closeLb);
lb.addEventListener('click',e=>{if(e.target===lb)closeLb()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)closeLb()});

/* background paint: click or tap any empty spot and paint splashes behind the content */
const spl=document.getElementById('spl');let sx=spl.getContext('2d');
/* each click throws one glossy paint splatter: a wobbly pool, tapered spikes, flying droplets and drips, blended from one brand colour into another */
let splats=[],splRun=false,pi=0;
const PAINT=[[255,196,140],[255,142,114],[229,72,127],[155,61,214],[90,63,217]];
const rgb=(c,a=1)=>`rgba(${c.map(Math.round).join(',')},${a})`;
const mixc=(c,w,k)=>c.map(v=>v+(w-v)*k);
function splash(x,y){
 const dpr=Math.min(devicePixelRatio||1,2);if(spl.width!==Math.round(innerWidth*dpr)||spl.height!==Math.round(innerHeight*dpr)){spl.width=Math.round(innerWidth*dpr);spl.height=Math.round(innerHeight*dpr)}
 const R=(30+Math.random()*24)*dpr,c=PAINT[pi%5],c2=PAINT[(pi+2)%5];pi++;
 const N=48,raw=[...Array(N)].map(()=>.8+Math.random()*.36),pts=raw.map((v,i)=>(v*2+raw[(i+1)%N]+raw[(i+N-1)%N])/4);
 const spikes=[...Array(11+Math.floor(Math.random()*6))].map(()=>{const long=Math.random()<.5;return{a:Math.random()*6.283,len:R*(long?1.45+Math.random()*.9:1.08+Math.random()*.3),w:R*(long?.15+Math.random()*.1:.11+Math.random()*.07),
  drop:long&&Math.random()<.8?{d:1.12+Math.random()*.3,r:.5+Math.random()*.4}:null,drop2:long&&Math.random()<.35?{d:1.5+Math.random()*.4,r:.25+Math.random()*.2}:null}});
 const drips=[...Array(2+Math.floor(Math.random()*3))].map(()=>({dx:(Math.random()-.5)*R*1.1,w:R*(.16+Math.random()*.1),len:R*(.7+Math.random()*1.5),sp:.6+Math.random()*.8}));
 const fly=[...Array(8)].map(()=>{const a=Math.random()*6.283,sp=(4+Math.random()*7)*dpr;return{x:x*dpr,y:y*dpr,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-3*dpr,r:(1.5+Math.random()*3)*dpr}});
 splats.push({x:x*dpr,y:y*dpr,R,c,c2,pts,spikes,drips,fly,t0:performance.now(),ga:Math.random()*6.283});
 if(splats.length>8)splats.shift();
 if(!splRun){splRun=true;requestAnimationFrame(splLoop)}}
function back(t){const s=1.6;t-=1;return Math.max(0,t*t*((s+1)*t+s)+1)}
function blobPath(S,g){const N=S.pts.length;
 for(let i=0;i<=N;i++){const a=i/N*6.283,r=S.R*S.pts[i%N]*g,a2=(i+.5)/N*6.283,r2=S.R*(S.pts[i%N]+S.pts[(i+1)%N])/2*g;
  const px=S.x+Math.cos(a)*r,py=S.y+Math.sin(a)*r;if(!i)sx.moveTo(px,py);else sx.quadraticCurveTo(px,py,S.x+Math.cos(a2)*r2,S.y+Math.sin(a2)*r2)}sx.closePath()}
const off=document.createElement('canvas');
function drawSplat(S,now){
 const age=Math.max(0,(now-S.t0)/1000),g=back(Math.min(1,age/.22)),fade=age<1.8?1:Math.max(0,1-(age-1.8)/1.1);if(fade<=0)return false;
 if(off.width!==spl.width||off.height!==spl.height){off.width=spl.width;off.height=spl.height}
 const main=sx;sx=off.getContext('2d');const pad=S.R*4.5;sx.clearRect(S.x-pad,S.y-pad,pad*2,pad*2+S.R*3);
 sx.save();
 /* one silhouette: pool + spikes + droplets + drips */
 sx.fillStyle='#fff';sx.beginPath();blobPath(S,g);sx.fill();
 S.spikes.forEach(P=>{sx.beginPath();const ca=Math.cos(P.a),sa=Math.sin(P.a),nx=-sa,ny=ca,b=S.R*.72*g,L=P.len*g,bx=S.x+ca*b,by=S.y+sa*b,tx=S.x+ca*L,ty=S.y+sa*L,m=b+(L-b)*.55;
  sx.moveTo(bx+nx*P.w,by+ny*P.w);sx.quadraticCurveTo(S.x+ca*m+nx*P.w*.3,S.y+sa*m+ny*P.w*.3,tx+nx*P.w*.12,ty+ny*P.w*.12);
  sx.quadraticCurveTo(tx+ca*P.w*.45,ty+sa*P.w*.45,tx-nx*P.w*.12,ty-ny*P.w*.12);sx.quadraticCurveTo(S.x+ca*m-nx*P.w*.3,S.y+sa*m-ny*P.w*.3,bx-nx*P.w,by-ny*P.w);sx.closePath();sx.fill();
  if(g>.85){[P.drop,P.drop2].forEach(D=>{if(!D)return;const dx=S.x+ca*P.len*D.d,dy=S.y+sa*P.len*D.d,r=P.w*D.r*Math.min(1,(g-.85)/.15);sx.beginPath();sx.arc(dx,dy,r,0,6.283);sx.fill()})}});
 const dg=Math.min(1,Math.max(0,(age-.22)/1.7));
 S.drips.forEach(D=>{const L=D.len*Math.min(1,dg*D.sp*1.3),x0=S.x+D.dx,y0=S.y+S.R*.55*g;if(L<2)return;
  sx.beginPath();sx.moveTo(x0-D.w/2,y0);sx.lineTo(x0-D.w*.42,y0+L);sx.arc(x0,y0+L,D.w*.58,3.1416,0,true);sx.lineTo(x0+D.w/2,y0);sx.closePath();sx.fill()});
 const lg=sx.createLinearGradient(S.x+Math.cos(S.ga)*S.R*2,S.y+Math.sin(S.ga)*S.R*2,S.x-Math.cos(S.ga)*S.R*2,S.y-Math.sin(S.ga)*S.R*2);
 lg.addColorStop(0,rgb(S.c));lg.addColorStop(.5,rgb(mixc(S.c,0,0).map((v,i)=>(v+S.c2[i])/2)));lg.addColorStop(1,rgb(S.c2));
 sx.globalCompositeOperation='source-in';sx.fillStyle=lg;sx.fillRect(S.x-pad,S.y-pad,pad*2,pad*2+S.R*3);
 /* gloss and depth, only on the paint */
 sx.globalCompositeOperation='source-atop';
 const gl1=sx.createRadialGradient(S.x-S.R*.4,S.y-S.R*.45,0,S.x-S.R*.2,S.y-S.R*.2,S.R*1.4);gl1.addColorStop(0,'rgba(255,255,255,.42)');gl1.addColorStop(.5,'rgba(255,255,255,.08)');gl1.addColorStop(1,'rgba(255,255,255,0)');
 sx.fillStyle=gl1;sx.fillRect(S.x-pad,S.y-pad,pad*2,pad*2);
 const gl2=sx.createRadialGradient(S.x,S.y,S.R*.6,S.x,S.y,S.R*2.6);gl2.addColorStop(0,'rgba(10,6,30,0)');gl2.addColorStop(1,'rgba(10,6,30,.35)');
 sx.fillStyle=gl2;sx.fillRect(S.x-pad,S.y-pad,pad*2,pad*2+S.R*3);
 sx.globalCompositeOperation='source-over';
 sx.fillStyle='rgba(255,255,255,.55)';sx.beginPath();sx.ellipse(S.x-S.R*.32,S.y-S.R*.4,S.R*.2*g,S.R*.07*g,-.55,0,6.283);sx.fill();
 sx.restore();
 sx=main;sx.save();sx.globalAlpha=.82*fade;sx.shadowColor=rgb(S.c,.45);sx.shadowBlur=S.R*.55;sx.drawImage(off,S.x-pad,S.y-pad,pad*2,pad*2+S.R*3,S.x-pad,S.y-pad,pad*2,pad*2+S.R*3);sx.restore();
 sx.save();sx.globalAlpha=.8*fade;sx.fillStyle=rgb(mixc(S.c,255,.15));
 S.fly.forEach(F=>{F.vy+=.35;F.vx*=.98;F.x+=F.vx;F.y+=F.vy;const sp=Math.hypot(F.vx,F.vy);sx.save();sx.translate(F.x,F.y);sx.rotate(Math.atan2(F.vy,F.vx));sx.beginPath();sx.ellipse(0,0,F.r+sp*.45,F.r,0,0,6.283);sx.fill();sx.restore()});
 sx.restore();return true}
function splLoop(now){sx.clearRect(0,0,spl.width,spl.height);
 splats=splats.filter(S=>drawSplat(S,now));
 if(splats.length)requestAnimationFrame(splLoop);else{splRun=false;sx.clearRect(0,0,spl.width,spl.height)}}
/* click now drives the web pulse + knot below instead of the paint splash */

/* light up the palace */
const box=document.getElementById('cb'),cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const img=new Image();img.src='assets/moodboards/abdeen/3.webp';
const grey=document.createElement('canvas'),col=document.createElement('canvas'),mask=document.createElement('canvas'),tmp=document.createElement('canvas');
const COLS=['255,142,114','155,61,214','90,63,217','229,72,127'];
let W=0,H=0,last=performance.now()-5000,auto=0,ready=false,ci=0,px=null,py=null;
function cover(c){const g=c.getContext('2d');const s=Math.max(W/img.width,H/img.height),w=img.width*s,h=img.height*s;g.drawImage(img,(W-w)/2,(H-h)*.62,w,h);return g}
function build(){
 const dpr=Math.min(devicePixelRatio||1,2);W=Math.round(box.clientWidth*dpr);H=Math.round(box.clientHeight*dpr);
 [cv,grey,col,mask,tmp].forEach(c=>{c.width=W;c.height=H});
 if(!img.naturalWidth)return;
 const g=cover(grey),d=g.getImageData(0,0,W,H),p=d.data;
 for(let i=0;i<p.length;i+=4){const l=(p[i]*.3+p[i+1]*.59+p[i+2]*.11)*.26;p[i]=l*.9;p[i+1]=l*.88;p[i+2]=l*1.2}
 g.putImageData(d,0,0);
 const c2=cover(col),e=c2.getImageData(0,0,W,H),q=e.data;
 for(let i=0;i<q.length;i+=4){for(let k=0;k<3;k++)q[i+k]=Math.min(255,q[i+k]*1.3+10)}
 c2.putImageData(e,0,0);ready=true}
function dab(x,y,r){const m=mask.getContext('2d'),c=COLS[ci=(ci+1)%COLS.length],gr=m.createRadialGradient(x,y,0,x,y,r);
 gr.addColorStop(0,`rgba(${c},.9)`);gr.addColorStop(.55,`rgba(${c},.5)`);gr.addColorStop(1,`rgba(${c},0)`);m.fillStyle=gr;m.beginPath();m.arc(x,y,r,0,7);m.fill()}
function paintAt(x,y){const r=Math.max(W,H)*.075;if(px!==null){const dx=x-px,dy=y-py,n=Math.ceil(Math.hypot(dx,dy)/(r*.35));for(let i=1;i<=n;i++)dab(px+dx*i/n,py+dy*i/n,r)}else dab(x,y,r);px=x;py=y}
box.addEventListener('pointermove',e=>{const b=box.getBoundingClientRect(),k=W/b.width;paintAt((e.clientX-b.left)*k,(e.clientY-b.top)*k);last=performance.now();document.getElementById('hint').style.opacity=0});
box.addEventListener('pointerleave',()=>{px=py=null});
box.addEventListener('pointerdown',e=>{box.setPointerCapture?.(e.pointerId)});
document.getElementById('clr').addEventListener('click',e=>{e.stopPropagation();mask.getContext('2d').clearRect(0,0,W,H);px=py=null;last=performance.now()});
function frame(t){
 if(ready){
  if(t-last>2400&&!reduce){auto+=.011;paintAt(W*(.5+.42*Math.sin(auto*1.3)),H*(.42+.3*Math.sin(auto*2.1+1)))}
  const m=mask.getContext('2d');m.globalCompositeOperation='destination-out';m.fillStyle='rgba(0,0,0,.006)';m.fillRect(0,0,W,H);m.globalCompositeOperation='source-over';
  ctx.drawImage(grey,0,0);
  const tc=tmp.getContext('2d');tc.globalCompositeOperation='source-over';tc.clearRect(0,0,W,H);tc.drawImage(col,0,0);tc.globalCompositeOperation='destination-in';tc.drawImage(mask,0,0);
  ctx.drawImage(tmp,0,0);ctx.globalCompositeOperation='screen';ctx.globalAlpha=.28;ctx.drawImage(mask,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
 requestAnimationFrame(frame)}
img.onload=()=>{build();if(reduce)for(let i=0;i<40;i++)dab(W*(.1+.8*i/40),H*(.45+.25*Math.sin(i)),Math.max(W,H)*.08)};
const ro=new ResizeObserver(()=>{px=py=null;build()});ro.observe(box);
requestAnimationFrame(frame);


/* interactive web + backlight: a moving net of points in the brand colours that bends toward the cursor, with a soft light following it */
{
const cv=document.getElementById('web');
if(cv){
const cx=cv.getContext('2d');
const COLS=[[175,195,255],[125,155,255],[85,115,245],[90,63,217],[118,72,232]];
let W=0,H=0,dpr=1,pts=[],mx=-9999,my=-9999,lx=-9999,ly=-9999,active=false,last=0,I=0,tgt=0,touching=false;
const touch=matchMedia('(hover: none)').matches;
/* phones change height while the address bar hides on scroll: keep the same web then, only rebuild it when the width really changes */
function size(){const nw=innerWidth,nh=innerHeight,keep=pts.length&&nw===W;
 if(keep){const sy=nh/H;for(const p of pts)p.y*=sy}
 dpr=Math.min(devicePixelRatio||1,2);W=nw;H=nh;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);cx.setTransform(dpr,0,0,dpr,0,0);
 if(keep)return;
 const n=Math.round(Math.min(130,Math.max(45,W*H/14000)));pts=[];
 for(let i=0;i<n;i++){const c=COLS[i%COLS.length];pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,c})}}
size();addEventListener('resize',size);
/* mouse: hover drives it. finger: touching or scrolling drives it, so the web follows the thumb like it follows the cursor */
addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;mx=e.clientX;my=e.clientY;tgt=1;last=performance.now();wake()},{passive:true});
document.documentElement.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')tgt=0});
const onT=e=>{const t=e.touches[0];if(!t)return;mx=t.clientX;my=t.clientY;touching=true;tgt=1;last=performance.now();wake()};
addEventListener('touchstart',onT,{passive:true});addEventListener('touchmove',onT,{passive:true});
const offT=e=>{if(!e.touches.length){touching=false;tgt=0;last=performance.now()}};
addEventListener('touchend',offT,{passive:true});addEventListener('touchcancel',offT,{passive:true});
let running=false;function wake(){if(!running){running=true;requestAnimationFrame(draw)}}
const LINK=150,PULL=220,KNOT=280;
/* click: the nearby web snaps tight into a knot and springs back, while a ring of light runs out through the lines (peach near, indigo far) */
let hits=[];
function mix(t){t=Math.max(0,Math.min(1,t))*(COLS.length-1);const i=Math.min(COLS.length-2,Math.floor(t)),f=t-i,a=COLS[i],b=COLS[i+1];return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,a[2]+(b[2]-a[2])*f]}
addEventListener('click',e=>{if(e.target.closest('a,button,.card,.step,.cbox,.disc img,.screen,.cine img,.hv,.tile,.lb'))return;if(getSelection().toString())return;
 hits.push({x:e.clientX,y:e.clientY,t0:performance.now(),R:Math.hypot(Math.max(e.clientX,W-e.clientX),Math.max(e.clientY,H-e.clientY))});if(hits.length>4)hits.shift();
 wake()});
function knotAmt(t){if(t<110)return t/110;t-=110;return Math.exp(-t/320)*Math.cos(t/105)}
function draw(now){
 cx.clearRect(0,0,W,H);
 hits=hits.filter(h=>now-h.t0<Math.max(1500,h.R/0.85+400));
 if(!touch&&tgt>0&&now-last>4000)tgt=0;
 // phones at rest: a faint light drifts slowly across the web by itself (starts ~1.2s after the finger lifts)
 const amb=touch&&!touching&&!reduce&&now-last>1200;
 let tx=mx,ty=my,T=tgt;if(amb){const k=now/1000;tx=W*(.5+.38*Math.sin(k*.23));ty=H*(.5+.36*Math.sin(k*.31+1.7));T=.55}
 if(lx<-999){lx=tx;ly=ty}else{const e=amb?.02:.12;lx+=(tx-lx)*e;ly+=(ty-ly)*e}
 I+=(T-I)*(T>I?.12:.05);if(I<.003&&T===0)I=0;
 active=I>0;
 // backlight that follows the cursor / finger, fading in and out
 if(active){const g=cx.createRadialGradient(lx,ly,0,lx,ly,360);g.addColorStop(0,`rgba(90,120,255,${.17*I})`);g.addColorStop(.45,`rgba(90,63,217,${.10*I})`);g.addColorStop(1,'rgba(60,50,200,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
 for(const p of pts){
  if(!reduce){p.x+=p.vx;p.y+=p.vy;if(p.x<-20)p.x=W+20;if(p.x>W+20)p.x=-20;if(p.y<-20)p.y=H+20;if(p.y>H+20)p.y=-20}
  p.dx=p.x;p.dy=p.y;
  if(active){const ddx=lx-p.x,ddy=ly-p.y,d=Math.hypot(ddx,ddy);if(d<PULL){const f=(1-d/PULL)*.35*I;p.dx=p.x+ddx*f;p.dy=p.y+ddy*f}}
  for(const h of hits){const t=now-h.t0;if(t>1500)continue;const ddx=h.x-p.dx,ddy=h.y-p.dy,d=Math.hypot(ddx,ddy);if(d<KNOT){const f=(1-d/KNOT)*.82*knotAmt(t);p.dx+=ddx*f;p.dy+=ddy*f}}
 }
 // the light ring travelling out from each click
 const rings=hits.map(h=>{const r=(now-h.t0)*0.85;return{h,r,k:r/h.R,fade:Math.max(0,1-r/h.R)}}).filter(o=>o.fade>0);
 cx.lineWidth=1;
 for(let i=0;i<pts.length;i++){const a=pts[i];
  for(let j=i+1;j<pts.length;j++){const b=pts[j];const d=Math.hypot(a.dx-b.dx,a.dy-b.dy);if(d>LINK)continue;
   let al=(1-d/LINK)*.22;
   if(active){const m=Math.hypot((a.dx+b.dx)/2-lx,(a.dy+b.dy)/2-ly);if(m<PULL)al+= (1-m/PULL)*.45*I}
   let c=a.c,lw=1;
   for(const o of rings){const m=Math.hypot((a.dx+b.dx)/2-o.h.x,(a.dy+b.dy)/2-o.h.y),band=Math.abs(m-o.r);if(band<70){const g=(1-band/70)*o.fade;if(g>.05){al+=g*.9;lw=1+g*1.4;c=mix(o.k)}}}
   cx.lineWidth=lw;cx.strokeStyle=`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${Math.min(1,al)})`;cx.beginPath();cx.moveTo(a.dx,a.dy);cx.lineTo(b.dx,b.dy);cx.stroke()}
 }
 for(const p of pts){let r=1.6,al=.55;if(active){const m=Math.hypot(p.dx-lx,p.dy-ly);if(m<PULL){r+=(1-m/PULL)*2.2*I;al=.55+(1-m/PULL)*.45*I}}
  let c=p.c;for(const o of rings){const band=Math.abs(Math.hypot(p.dx-o.h.x,p.dy-o.h.y)-o.r);if(band<60){const g=(1-band/60)*o.fade;r+=g*2.6;al=Math.min(1,al+g);if(g>.1)c=mix(o.k)}}
  cx.fillStyle=`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${al})`;cx.beginPath();cx.arc(p.dx,p.dy,r,0,6.283);cx.fill()}
 if(!reduce||active||tgt>0||hits.length)requestAnimationFrame(draw);else running=false;
}
wake();
}
}

}
