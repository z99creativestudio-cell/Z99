/* Z99 homepage interactions: logo loop, hall videos, palace light-up, paint splashes, stage-light background */
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shows=[
 ['assets/moodboards/abdeen/5.webp','Cairo · projection mapping','Abdeen Palace: royal bridal entrance','Projection mapping onto the historic palace façade, in sync with a live 50-piece orchestra.','center 62%','project-abdeen'],
 ['assets/moodboards/byd/6.webp','Brand reveal','BYD: EV launch and anamorphic 3D','3D depth illusions, vehicle CGI and synchronized stage lighting for the flagship reveal.','center','project-byd'],
 ['assets/projects/concert-1/14.webp','Concert','Festival stage visual engines','Audio-reactive visual loops and projection structures for 45,000+ fans.','center','project-concert-1'],
 ['assets/projects/wedding-8/14.webp','Wedding','360° ballroom transformations','Venues turned into living dreams with synchronized floral blooms and architectural mapping.','center','project-wedding-8']];
document.getElementById('rail').innerHTML=shows.map(c=>`<a class="card" href="projects/${c[5]}.html"><img src="${c[0]}" alt="" loading="lazy" style="object-position:${c[4]}"><span class="glare"></span><div><p class="lab">${esc(c[1])}</p><h3>${esc(c[2])}</h3><p>${esc(c[3])}</p></div></a>`).join('');
const disc=[
 ['3D Projection Mapping','Historic façades, landmarks and structures, with multi-projector blending at 200,000+ lumens, synchronized with live music.','assets/moodboards/abdeen/3.webp','projection-mapping'],
 ['Brand Activations & Reveals','Anamorphic depth illusions, automotive launch reveals and photorealistic CGI for tech, automotive and corporate brands.','assets/moodboards/byd/6.webp','brand-activations'],
 ['Stadium Concerts & Live Stages','Custom stage visuals, kinetic LED walls and audio-reactive loops for festival grounds and 45,000+ arenas.','assets/moodboards/concerts/4.webp','stadium-concerts'],
 ['Luxury Weddings','360° ballroom transformations, bridal entrance visual journeys, cake mapping and floral light scapes.','assets/moodboards/weddings/4.webp','luxury-weddings']];
document.getElementById('disc').innerHTML=disc.map(d=>`<li><h3><a class="gt" href="${d[3]}.html">${esc(d[0])}</a></h3><p>${esc(d[1])}</p><img src="${d[2]}" alt="" loading="lazy"></li>`).join('');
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

/* logo video with its navy background keyed out */
const v=document.getElementById('lv'),lk=document.getElementById('lk'),lx=lk.getContext('2d',{willReadFrequently:true}),stage=document.getElementById('stage');
function keyFrame(){
 if(v.readyState>=2){const w=760,h=Math.round(w*v.videoHeight/v.videoWidth);if(lk.width!==w){lk.width=w;lk.height=h}
  lx.drawImage(v,0,0,w,h);const f=lx.getImageData(0,0,w,h),d=f.data;
  for(let i=0;i<d.length;i+=4){const m=Math.max(d[i],d[i+1],d[i+2]);
   if(m>=78)d[i+3]=255*Math.min(1,(m-78)/45);else if(m<34){d[i]=d[i+1]=d[i+2]=0;d[i+3]=Math.min(110,(34-m)*5)}else d[i+3]=0}
  lx.putImageData(f,0,0);stage.classList.add('on')}
 v.requestVideoFrameCallback?v.requestVideoFrameCallback(keyFrame):requestAnimationFrame(keyFrame)}
if(!reduce){v.addEventListener('playing',keyFrame,{once:true});v.play().catch(()=>{})}

/* background paint: click or tap any empty spot and paint splashes behind the content */
const spl=document.getElementById('spl');let sx=spl.getContext('2d');
/* each click throws one glossy paint splatter: a wobbly pool, tapered spikes, flying droplets and drips, blended from one brand colour into another */
let splats=[],splRun=false,pi=0;
const PAINT=[[255,122,61],[255,79,139],[180,78,230],[139,77,255],[79,93,255]];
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
addEventListener('click',e=>{if(e.target.closest('a,button,.card,.step,.cbox,.disc img,.screen,.cine img,.hv,.tile,.lb'))return;if(getSelection().toString())return;splash(e.clientX,e.clientY)});

/* light up the palace */
const box=document.getElementById('cb'),cv=document.getElementById('cv'),ctx=cv.getContext('2d');
const img=new Image();img.src='assets/moodboards/abdeen/3.webp';
const grey=document.createElement('canvas'),col=document.createElement('canvas'),mask=document.createElement('canvas'),tmp=document.createElement('canvas');
const COLS=['255,122,61','139,77,255','79,93,255','180,78,230'];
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

/* stage lights background */
const fx=document.getElementById('fx'),gl=fx.getContext('webgl',{antialias:false,alpha:false});
if(gl){
 const vs='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const fs=`precision mediump float;uniform vec2 R,M;uniform float T,S,MI;
 vec3 blob(vec2 p,vec2 c,float r,vec3 col){float d=length(p-c);return col*exp(-d*d/(r*r));}
 float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
 void main(){vec2 uv=gl_FragCoord.xy/R;float a=R.x/R.y;vec2 p=vec2(uv.x*a,uv.y);float t=T*.16,s=S*.0007;
  vec3 E=vec3(1.,.48,.24),V=vec3(.55,.3,1.),B=vec3(.31,.36,1.);
  vec3 c=vec3(.05,.043,.09);
  c+=blob(p,vec2(a*(.1+.08*sin(t+s)),.85-.1*sin(s*1.3)+.05*cos(t*.8)),.36,E)*.42;
  c+=blob(p,vec2(a*(.9+.06*cos(t*.9-s)),.8+.08*sin(t*.7+s)),.38,B)*.40;
  c+=blob(p,vec2(a*(.25+.14*sin(t*.6+2.+s*1.4)),.1+.08*cos(t+s)),.42,V)*.45;
  c+=blob(p,vec2(a*(.78+.12*sin(t*.5+4.-s)),.15+.06*sin(t*.9)),.38,E)*.26;
  c+=blob(p,vec2(a*(.55+.2*sin(s*.9+t*.3)),.5+.3*cos(s*.7)),.34,V)*.16;
  vec3 mc=mix(mix(E,V,.5+.5*sin(T*.4)),B,.5+.5*sin(T*.27+1.));
  vec2 mp=vec2(M.x*a,M.y);float md=length(p-mp);
  c+=mc*exp(-md*md/.055)*.55*MI+vec3(1.)*exp(-md*md/.004)*.06*MI;
  c+=(h(gl_FragCoord.xy+T)-.5)*.012;
  gl_FragColor=vec4(c,1.);}`;
 const sh=(k,src)=>{const o=gl.createShader(k);gl.shaderSource(o,src);gl.compileShader(o);return o};
 const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(pr);gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 const uR=gl.getUniformLocation(pr,'R'),uT=gl.getUniformLocation(pr,'T'),uS=gl.getUniformLocation(pr,'S'),uM=gl.getUniformLocation(pr,'M'),uMI=gl.getUniformLocation(pr,'MI');
 let sc=0,mx=.5,my=.5,gx=.5,gy=.5,mi=0,gmi=0;
 addEventListener('pointermove',e=>{gx=e.clientX/innerWidth;gy=1-e.clientY/innerHeight;gmi=reduce?0:1});
 document.addEventListener('pointerleave',()=>{gmi=0});
 const size=()=>{fx.width=Math.round(innerWidth*.5);fx.height=Math.round(innerHeight*.5);gl.viewport(0,0,fx.width,fx.height)};
 size();addEventListener('resize',size);
 const loop=t=>{sc+=(scrollY-sc)*.07;mx+=(gx-mx)*.06;my+=(gy-my)*.06;mi+=(gmi-mi)*.04;
  gl.uniform2f(uR,fx.width,fx.height);gl.uniform1f(uT,reduce?0:t/1000);gl.uniform1f(uS,sc);gl.uniform2f(uM,mx,my);gl.uniform1f(uMI,mi);gl.drawArrays(gl.TRIANGLES,0,3);requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
}
}
