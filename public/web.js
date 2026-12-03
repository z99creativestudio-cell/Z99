/* Z99 interactive web background for inner pages (same as the homepage): a net of blue points that bends toward the cursor or finger; a click pulls it into a knot and sends a ring of light through it */
{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!document.getElementById('web')){const c=document.createElement('canvas');c.id='web';c.setAttribute('aria-hidden','true');document.body.prepend(c)}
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
addEventListener('click',e=>{if(e.target.closest('a,button,input,select,textarea,label,img,video,iframe,form,[role=button],.btn,.project-card,.bento-card,.modal,.filter-btn,.case-cat-pill,.country-pill'))return;if(getSelection().toString())return;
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
