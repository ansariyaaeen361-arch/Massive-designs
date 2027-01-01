/* The scroll trip shared by the website story pages: grow the client's object until its opening (#hole) fills the screen, with the real website inside.
   In the page: <svg class="guy"> holds the object. #hole is the opening; data-fill="x,y,w,h" is a rectangle fully inside it (svg units, x,y = its middle).
   data-fit = how much bigger than the opening the website starts (1.3 for odd shapes, about 1 for a plain screen).
   .story data-pre = share of the scroll kept for the object's own scene before the trip starts. window.scene(q) draws that scene, q = 0 to 1. */
const $=s=>document.querySelector(s), clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), seg=(p,a,b)=>clamp((p-a)/(b-a)), mix=(a,b,t)=>a+(b-a)*t, io=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
$('.menu').append($('#links').cloneNode(true));$('.menu nav').removeAttribute('id');

const guys=document.querySelectorAll('.guy'),layers=document.querySelectorAll('.scene'),guy=guys[0],hole=$('#hole'),story=$('#story'),pre=+story.dataset.pre||0,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const vb=guy.viewBox.baseVal,at=q=>[(q.x-vb.x)/vb.width,(q.y-vb.y)/vb.height];
const SHAPE=hole.points?[...hole.points].map(at):Array.from({length:90},(_,i)=>at(hole.getPointAtLength(i/90*hole.getTotalLength())));
const [fx,fy,fw,fh]=hole.dataset.fill.split(',').map(Number),HEART=at({x:fx,y:fy}),IN=[fw/vb.width,fh/vb.height],box=hole.getBBox(),OUT=[box.width/vb.width,box.height/vb.height];
/* pictures cut in the shape of the opening */
document.querySelectorAll('.shape').forEach(e=>{const [bx,by]=at({x:box.x,y:box.y});e.style.setProperty('--r',box.width/box.height);e.style.clipPath=`polygon(${SHAPE.map(([a,b])=>`${(a-bx)/OUT[0]*100}% ${(b-by)/OUT[1]*100}%`).join()})`});
const views=[...document.querySelectorAll('.view')].map(el=>({el,pic:el.querySelector('picture'),img:el.querySelector('img'),
  d:el.dataset.d.split(' ').map(s=>s.split(',').map(Number)),m:el.dataset.m.split(' ').map(s=>s.split(',').map(Number))}));
if(!still)story.classList.add('live');

let vw,vh,vH,bar,g,cur=-1,want=0,raf=0;
const read=()=>clamp(-story.getBoundingClientRect().top/(story.offsetHeight-innerHeight));
function size(){if(still)return;vw=document.documentElement.clientWidth;vh=$('#first').clientHeight;bar=$('.bar').offsetHeight;vH=$('.stage').clientHeight-bar;
  const s=$('#scene'),old=s.style.transform;s.style.transform='none';const r=guy.getBoundingClientRect(),o=s.getBoundingClientRect();g={x:r.left-o.left,y:r.top-o.top,w:r.width,h:r.height};s.style.transform=old;want=read();draw()}
/* the opening, drawn k times its size on the page, with its heart at x,y (view coordinates) */
const opening=(x,y,k)=>`polygon(${SHAPE.map(([a,b])=>`${x+(a-HEART[0])*g.w*k}px ${y+(b-HEART[1])*g.h*k}px`).join()})`;
/* size at which the inside of the opening covers the whole screen */
const full=()=>Math.max(vw/(IN[0]*g.w),vH/(IN[1]*g.h))*1.12;
function look(v,t,fit=1,ox=vw/2,oy=vH/2){ // camera on a site picture; fit<1 shrinks the whole view around ox,oy
  const nat=v.img.naturalWidth?v.img.naturalHeight/v.img.naturalWidth:.625,W=Math.max(vw,vH/nat),H=W*nat,[a,b]=vw/vh<.8?v.m:v.d,z=Math.exp(mix(Math.log(a[2]),Math.log(b[2]),t));
  const x=clamp(vw/2-mix(a[0],b[0],t)*W*z,vw-W*z,0),y=clamp(vH/2-mix(a[1],b[1],t)*H*z,vH-H*z,0);
  v.pic.style.width=W+'px';v.pic.style.transform=`translate(${ox+(x-vw/2)*fit}px,${oy+(y-vH/2)*fit}px) scale(${z*fit})`}
function draw(){
  const raw=cur<0?(cur=want):cur,p=pre?seg(raw,pre,1):raw,K=full();
  window.scene?.(pre?seg(raw,0,pre):seg(p,0,.15));
  { /* into the object: it grows around its opening while the opening drifts to the middle */
    const t=seg(p,.015,.25),k=Math.exp(Math.log(K)*io(t)),m=io(seg(p,.015,.17)),hx=g.x+HEART[0]*g.w,hy=g.y+HEART[1]*g.h,x=mix(hx,vw/2,m),y=mix(hy,bar+vH/2,m);
    for(const s of layers){s.style.transformOrigin='0 0';s.style.transform=`translate(${x-hx*k}px,${y-hy*k}px) scale(${k})`;s.style.visibility=t<1?'':'hidden'}
    const f=1-seg(p,.02,.06);$('#intro').style.opacity=f;$('#intro').style.visibility=f?'':'hidden';
    guys.forEach(e=>e.style.opacity=1-seg(p,.15,.21));
    const v=views[0],fit=clamp((+hole.dataset.fit||1.3)*Math.max(OUT[0]*g.w*k/vw,OUT[1]*g.h*k/vH));
    v.el.style.visibility=p>.02?'visible':'hidden';v.el.style.opacity=seg(p,.02,.055);v.el.style.clipPath=t<1?opening(x,y-bar,k):'none';
    look(v,io(seg(p,.30,.38)),fit,x,y-bar);v.el.classList.toggle('told',p>.33) }
  views.slice(1).forEach((v,i)=>{ /* each next page opens through the same shape */
    const a=[.46,.74][i],t=seg(p,a+.02,a+.1),q=io(t);if(p>.3)views[i].el.style.opacity=1-seg(p,a,a+.03); // the page before gives way to the client's colour
    v.el.style.visibility=t>0?'visible':'hidden';
    v.el.style.clipPath=t<1?opening(vw/2,vH/2,K*Math.max(q,.0001)):'none';look(v,io(seg(p,a+.08,[.70,.95][i])));v.el.classList.toggle('told',p>a+.09)});
}
const tick=()=>{cur+=(want-cur)*.16;const rest=Math.abs(want-cur)<.0002;if(rest)cur=want;draw();raf=rest?0:requestAnimationFrame(tick)};
if(!still){addEventListener('scroll',()=>{const w=read();if(w!==want){want=w;raf=raf||requestAnimationFrame(tick)}},{passive:true});
  addEventListener('resize',size);views.forEach(v=>v.img.onload=size);document.fonts.ready.then(size);size()}
