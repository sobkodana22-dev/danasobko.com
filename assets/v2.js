(()=>{
const H=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches,FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const ROOT=H.dataset.root||'';
const I=ROOT+'assets/img/';
const WORK=[
 {s:'pieces',n:'PIECES',t:'Identity for a culture magazine',k:'Identity',y:'2026',c:I+'pieces-bh/15_outro.jpg',a:I+'pieces-bh/07_magazine-spread-hq.jpg',x:[I+'pieces-bh/12_a4-cover.jpg',I+'pieces-bh/13_posters.jpg',I+'pieces-bh/11_online-first.jpg',I+'pieces-bh/14_objects-merch.jpg']},
 {s:'twenzs',n:"TWEN2’S",t:'Logo redesign for a fashion brand',k:'Redesign',y:'2026',c:I+'twenzs/cover-girl.jpg',a:I+'twenzs/visualization-1.jpg',x:[I+'twenzs/visualization-2.jpg',I+'twenzs/visualization-3.jpg']},
 {s:'aura-cup',n:'AURA CUP',t:'Identity for a coffee shop',k:'Identity',y:'2026',c:I+'aura-cup/09-cup.jpg',a:I+'aura-cup/01-hero-small.jpg',x:[I+'aura-cup/11-shop2.jpg']},
 {s:'icon',n:'ICON',t:'Identity for a menswear brand',k:'Identity',y:'2024',c:I+'icon/cover-logo.jpg',a:I+'icon/07-thank-you.jpg',x:[I+'icon/04-instagram.jpg']},
 {s:'urban-kay',n:'URBAN KAY',t:'Identity for a real estate agency',k:'Identity',y:'2025',c:I+'urban-kay/10-cover.jpg',a:I+'urban-kay/00-cover-small.jpg',x:[I+'urban-kay/17-posters.jpg']},
 {s:'she-brew',n:'SHE BREW',t:'Labels for Golden Horizon Brewery',k:'Packaging',y:'2025',c:I+'she-brew/06.jpg',a:I+'she-brew/01.jpg',x:[I+'she-brew/09.jpg']},
 {s:'16-july',u:'posters',n:'POSTERS',t:'Poster pack',k:'Posters',y:'2024',c:I+'16-july/home-in-vino.jpg',a:I+'16-july/home-nobody.jpg',x:[I+'16-july/home-gallery.jpg']}
];
const caseUrl=w=>ROOT+'work/'+(w.u||w.s);
const C={mail:'sobkodana22@gmail.com',be:'https://www.behance.net/danasobko',li:'https://www.linkedin.com/in/danasobko',tg:'https://t.me/ddaannaaba'};
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* links + clock */
$$('.mailto:not(.btn)').forEach(a=>a.href='mailto:'+C.mail+'?subject='+encodeURIComponent('New project'));
/* "Start a project" buttons go to the brief form on the contact page (it sends to mail + Telegram) */
const ROOTURL=(()=>{const l=document.querySelector('link[href$="assets/v2.css"]');return l?l.href.replace(/assets\/v2\.css$/,''):'/'})();
$$('.btn.mailto').forEach(a=>{a.href=ROOTURL+'contact#brief';a.classList.remove('mailto')});
$$('.tg').forEach(a=>{a.href=C.tg;a.addEventListener('click',e=>{e.preventDefault();const w=window.open(C.tg,'_blank');if(w)w.opener=null;else setTimeout(()=>location.href=C.tg,300)})});$$('.be').forEach(a=>a.href=C.be);$$('.li').forEach(a=>a.href=C.li);
const clk=$('#clk');if(clk){const tick=()=>clk.textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Europe/Kyiv',hour:'2-digit',minute:'2-digit'});tick();setInterval(tick,15000)}

/* buttons: wrap label for the roll-up hover */
$$('.btn').forEach(b=>{const pos=e=>{const r=b.getBoundingClientRect();b.style.setProperty('--x',e.clientX-r.left+'px');b.style.setProperty('--y',e.clientY-r.top+'px')};b.addEventListener('pointerenter',pos);b.addEventListener('pointerleave',pos);});
$$('.btn').forEach(b=>{const tn=[...b.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());if(!tn)return;const t=document.createElement('span');t.className='t';const i=document.createElement('span');i.textContent=tn.textContent.trim();t.append(i);tn.replaceWith(t,' ')});

/* primary buttons: mini dot field on hover */
if(FINE&&!RM)$$('.btn:not(.inv)').forEach(b=>{b.classList.add('pri');const cv=document.createElement('canvas');cv.className='dotc';cv.setAttribute('aria-hidden','true');b.prepend(cv);
 const x=cv.getContext('2d');let dc='#ffffff2e',dh='#f3ee8c',w=0,h=0,pts=[],m={x:-999,y:-999},on=false,run=false,A=0;const G=7,R=30;
 const init=()=>{const cs=getComputedStyle(b);dc=cs.getPropertyValue('--dc').trim()||'#ffffff2e';dh=cs.getPropertyValue('--dh').trim()||'#f3ee8c';const r=b.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);w=r.width;h=r.height;cv.width=w*d;cv.height=h*d;x.setTransform(d,0,0,d,0,0);pts=[];
  for(let yy=G/2+(h%G)/2;yy<h;yy+=G)for(let xx=G/2+(w%G)/2;xx<w;xx+=G)pts.push({ox:xx,oy:yy,x:xx,y:yy,vx:0,vy:0})};
 const frame=()=>{A+=((on?1:0)-A)*.12;x.clearRect(0,0,w,h);let moving=false;const cold=[],hot=[];
  for(const p of pts){const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy)+.01;let k=0;
   if(d<R){k=1-d/R;p.vx+=dx/d*k*k*3.2;p.vy+=dy/d*k*k*3.2}
   p.vx+=(p.ox-p.x)*.08;p.vy+=(p.oy-p.y)*.08;p.vx*=.78;p.vy*=.78;p.x+=p.vx;p.y+=p.vy;
   if(Math.abs(p.vx)+Math.abs(p.vy)>.02)moving=true;
   const md=Math.hypot(p.x-m.x,p.y-m.y);(md<R*1.25?hot:cold).push(p,md)}
  x.globalAlpha=A;x.fillStyle=dc;x.beginPath();for(let i=0;i<cold.length;i+=2){const p=cold[i];x.moveTo(p.x+1.15,p.y);x.arc(p.x,p.y,1.15,0,6.2832)}x.fill();
  x.fillStyle=dh;x.beginPath();for(let i=0;i<hot.length;i+=2){const p=hot[i],r=1.2+1.3*Math.max(0,1-hot[i+1]/(R*1.25));x.moveTo(p.x+r,p.y);x.arc(p.x,p.y,r,0,6.2832)}x.fill();
  if(on||moving||A>.01)requestAnimationFrame(frame);else{run=false;x.clearRect(0,0,w,h)}};
 const pos=e=>{const r=b.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top};
 b.addEventListener('pointerenter',e=>{init();pos(e);on=true;if(!run){run=true;requestAnimationFrame(frame)}});
 b.addEventListener('pointermove',pos);
 b.addEventListener('pointerleave',()=>{on=false;m.x=m.y=-999})});

/* logo: BS crumbles into balls on hover, reassembles on leave */
const logo=$('.logo');
if(logo&&FINE&&!RM){const tn=[...logo.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());const lg=document.createElement('span');lg.className='lg';lg.textContent=tn.textContent.trim();tn.replaceWith(lg);
 const cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');logo.append(cv);const x=cv.getContext('2d');
 let pts=[],W=0,Hh=0,on=false,run=false,m={x:-999,y:-999},t0=0;const PX=50,PY=36;
 const init=()=>{const r=logo.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=Math.ceil(r.width+PX*2);Hh=Math.ceil(r.height+PY*2);cv.width=W*d;cv.height=Hh*d;x.setTransform(d,0,0,d,0,0);
  const lr=lg.getBoundingClientRect(),cs=getComputedStyle(lg),o=document.createElement('canvas');o.width=W;o.height=Hh;const ox=o.getContext('2d',{willReadFrequently:true});
  ox.font=`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;ox.textBaseline='alphabetic';ox.fillStyle='#000';
  const mt=ox.measureText(lg.textContent),bx=lr.left-r.left+PX,by=lr.top-r.top+PY+(lr.height+mt.actualBoundingBoxAscent-mt.actualBoundingBoxDescent)/2;
  ox.fillText(lg.textContent,bx,by);
  const hm=logo.querySelector('.hrt svg');if(hm){const sr=hm.getBoundingClientRect(),sc=sr.width/24;ox.save();ox.translate(sr.left-r.left+PX,sr.top-r.top+PY);ox.scale(sc,sc);   /* the heart mark flies apart with the letters */
   ox.strokeStyle='#000';ox.lineWidth=2.6;ox.beginPath();ox.arc(12,12,10.6,0,6.2832);ox.stroke();ox.fill(new Path2D(hm.querySelector('path').getAttribute('d')));ox.restore()}
  const dd=ox.getImageData(0,0,W,Hh).data,G=1.9;pts=[];
  for(let yy=0;yy<Hh;yy+=G)for(let xx=0;xx<W;xx+=G)if(dd[((yy|0)*W+(xx|0))*4+3]>140)pts.push({ox:xx,oy:yy,x:xx,y:yy,vx:0,vy:0,r:1.1})};
 const frame=()=>{x.clearRect(0,0,W,Hh);let settled=true;const cx=W/2,cy=Hh/2;
  for(const p of pts){
   if(on){const dx=p.x-m.x,dy=p.y-m.y,d=Math.hypot(dx,dy)+.01;if(d<26){const k=1-d/26;p.vx+=dx/d*k*1.6;p.vy+=dy/d*k*1.6}
    p.vy+=.06;p.vx+=(p.ox-p.x)*.004;p.vy+=(p.oy-p.y)*.004;p.vx*=.95;p.vy*=.95;
    if(p.y>Hh-3){p.y=Hh-3;p.vy*=-.55}if(p.x<2||p.x>W-2){p.vx*=-.6;p.x=Math.max(2,Math.min(W-2,p.x))}p.r+=(1.7-p.r)*.1}
   else{p.vx+=(p.ox-p.x)*.12;p.vy+=(p.oy-p.y)*.12;p.vx*=.7;p.vy*=.7;p.r+=(1.1-p.r)*.2;if(Math.abs(p.x-p.ox)+Math.abs(p.y-p.oy)>.3)settled=false}
   p.x+=p.vx;p.y+=p.vy}
  const ink=getComputedStyle(logo).color;x.fillStyle=ink;x.beginPath();const hot=[];
  for(const p of pts){if(on&&Math.hypot(p.x-m.x,p.y-m.y)<20){hot.push(p);continue}x.moveTo(p.x+p.r,p.y);x.arc(p.x,p.y,p.r,0,6.2832)}x.fill();
  x.fillStyle='#e4dc5a';x.beginPath();for(const p of hot){x.moveTo(p.x+p.r,p.y);x.arc(p.x,p.y,p.r*1.2,0,6.2832)}x.fill();
  if(on||!settled)requestAnimationFrame(frame);else{run=false;x.clearRect(0,0,W,Hh);logo.classList.remove('burst')}};
 logo.addEventListener('pointerenter',e=>{if(!run){init()}const r=logo.getBoundingClientRect();m.x=e.clientX-r.left+PX;m.y=e.clientY-r.top+PY;on=true;logo.classList.add('burst');
  for(const p of pts){const a=Math.atan2(p.y-m.y,p.x-m.x)+(Math.random()-.5),s=1.5+Math.random()*3.2;p.vx+=Math.cos(a)*s;p.vy+=Math.sin(a)*s-1.2}
  if(!run){run=true;requestAnimationFrame(frame)}});
 logo.addEventListener('pointermove',e=>{const r=logo.getBoundingClientRect();m.x=e.clientX-r.left+PX;m.y=e.clientY-r.top+PY});
 logo.addEventListener('pointerleave',()=>{on=false;m.x=m.y=-999})}

/* mail buttons: confirm the press */
$$('.btn.tg').forEach(b=>b.addEventListener('click',()=>{const sp=$('.t>span',b);if(!sp)return;const old=sp.textContent;b.classList.add('sent');sp.textContent=b.classList.contains('tg')?'Opening Telegram…':'Opening mail…';setTimeout(()=>{sp.textContent=old;b.classList.remove('sent')},1800)}));

/* nav hide on scroll down */
let ly=scrollY;const nav=$('nav');
addEventListener('scroll',()=>{const y=scrollY;nav.classList.toggle('hide',y>ly&&y>innerHeight*.6);ly=y},{passive:true});

/* split words */
const split=(el,start=0)=>{let i=start;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}const w=document.createElement('span');w.className='w';w.innerHTML='<span style="--i:'+(i++)+'"></span>';w.firstChild.textContent=t;f.append(w)});c.replaceWith(f)}else walk(c)})};walk(el);return i};

/* ---------- halftone canvas: a print-dot band sweeps up and swaps images ---------- */
const cache=new Map();
const load=src=>{if(!cache.has(src))cache.set(src,new Promise(r=>{const im=new Image();im.decoding='async';im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src}));return cache.get(src)};
/* a plain white frame: Ht.to(WHITE) dissolves the picture back into the page through the dots */
const WHITE=(()=>{const c=document.createElement('canvas');c.width=c.height=2;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,2,2);return c})();
const ease=t=>-(Math.cos(Math.PI*t)-1)/2;
class Ht{
 constructor(cv,cell){this.cv=cv;this.x=cv.getContext('2d');this.cell=cell;this.cur=null;this.next=null;this.p=0;this.lumC=new Map();this.covC=new Map();this.size();
  new ResizeObserver(()=>{this.size();this.draw()}).observe(cv)}
 size(){const r=this.cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);this.w=Math.max(1,r.width);this.h=Math.max(1,r.height);this.cv.width=Math.round(this.w*d);this.cv.height=Math.round(this.h*d);this.x.setTransform(d,0,0,d,0,0);this.lumC.clear();this.covC=new Map()}
 cover(x,im,w,h){const nw=im.naturalWidth||im.width,nh=im.naturalHeight||im.height,s=Math.max(w/nw,h/nh),iw=nw*s,ih=nh*s;x.drawImage(im,(w-iw)/2,(h-ih)/2,iw,ih)}
 lum(im){let L=this.lumC.get(im);if(L)return L;const c=this.cell,cols=Math.ceil(this.w/c),rows=Math.ceil(this.h/c),o=document.createElement('canvas');o.width=cols;o.height=rows;const ox=o.getContext('2d',{willReadFrequently:true});this.cover(ox,im,cols,rows);const d=ox.getImageData(0,0,cols,rows).data;L={cols,rows,v:new Float32Array(cols*rows)};for(let i=0;i<cols*rows;i++){const k=i*4;L.v[i]=1-(d[k]*.299+d[k+1]*.587+d[k+2]*.114)/255}this.lumC.set(im,L);return L}
 to(im,dur=1250){if(!im)return;if(RM){this.cur=im;this.next=null;this.draw();return}
  if(this.next){this.cur=this.p>.55?this.next:this.cur}this.next=im;this.p=0;const t0=performance.now(),id=this.id=Symbol();
  const f=n=>{if(this.id!==id)return;this.p=Math.min(1,(performance.now()-t0)/dur);this.draw();if(this.p<1)requestAnimationFrame(f);else{this.cur=this.next;this.next=null;this.draw()}};requestAnimationFrame(f)}
 coverC(im){let c=this.covC.get(im);if(c)return c;const d=Math.min(devicePixelRatio||1,2);c=document.createElement('canvas');c.width=Math.round(this.w*d);c.height=Math.round(this.h*d);const cx=c.getContext('2d');cx.setTransform(d,0,0,d,0,0);this.cover(cx,im,this.w,this.h);this.covC.set(im,c);return c}
 draw(){const x=this.x,w=this.w,h=this.h;x.globalAlpha=1;x.fillStyle='#fff';x.fillRect(0,0,w,h);
  if(!this.next){if(this.cur)x.drawImage(this.coverC(this.cur),0,0,w,h);return}
  /* soft print band: dots fade in over the old image, the new image fades in under the dots, then the dots dissolve */
  const B=Math.max(140,h*.75),e=ease(this.p),f=h+B-e*(h+2*B);
  if(this.cur)x.drawImage(this.coverC(this.cur),0,0,w,h);
  const nc=this.coverC(this.next),d=nc.width/w;
  if(f+B<h){const y=Math.max(0,Math.floor((f+B)/this.cell)*this.cell),sy=Math.min(nc.height-1,y*d);x.drawImage(nc,0,sy,nc.width,Math.max(1,nc.height-sy),0,y,w,h-y)}
  const y0=Math.max(0,f),y1=Math.min(h,f+B);if(y1<=y0){x.globalAlpha=1;return}
  const L=this.lum(this.next===WHITE&&this.cur?this.cur:this.next),c=this.cell,R=c*.62,sm=(a,b,v)=>{v=Math.min(1,Math.max(0,(v-a)/(b-a)));return v*v*(3-2*v)};
  const r0=Math.max(0,Math.floor(y0/c)),r1=Math.min(L.rows-1,Math.ceil(y1/c));
  for(let r=r0;r<=r1;r++){const top=r*c,cy=top+c/2,s=Math.min(1,Math.max(0,(cy-f)/B)),rh=Math.min(c,h-top);if(rh<=0)continue;
   const wA=sm(0,.3,s)*(1-sm(.55,.95,s)),nA=sm(.45,1,s),dA=sm(0,.25,s)*(1-sm(.62,1,s));
   if(wA>0){x.globalAlpha=wA*.92;x.fillStyle='#fff';x.fillRect(0,top,w,rh)}
   if(nA>0){x.globalAlpha=nA;const sy=Math.min(nc.height-1,top*d);x.drawImage(nc,0,sy,nc.width,Math.max(1,Math.min(rh*d,nc.height-sy)),0,top,w,rh)}
   if(dA>.01){x.globalAlpha=dA;x.fillStyle='#0e0e0e';x.beginPath();const g=.35+.65*Math.sin(Math.PI*Math.min(1,s*1.15));
    for(let q=0;q<L.cols;q++){const v=L.v[r*L.cols+q],rad=R*Math.sqrt(Math.max(.06,v))*g;if(rad<.35)continue;const cx=q*c+c/2;x.moveTo(cx+rad,cy);x.arc(cx,cy,rad,0,6.2832)}
    x.fill()}}
  x.globalAlpha=1}
}

/* ---------- reveal ---------- */
const onIn=new Map();
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target;el.classList.add('in');io.unobserve(el);const f=onIn.get(el);if(f){onIn.delete(el);f()}}),{rootMargin:'0px 0px -12% 0px',threshold:.01});
const watch=(el,f)=>{if(f)onIn.set(el,f);io.observe(el)};
const kick=()=>[...onIn.keys(),...$$('.rv,.sh,.gal figure,.pt,.pts')].forEach(el=>{if(el.classList.contains('in'))return;const r=el.getBoundingClientRect();if(r.top<innerHeight*.9&&r.bottom>0){el.classList.add('in');io.unobserve(el);const f=onIn.get(el);if(f){onIn.delete(el);f()}}});

/* count-up */
function count(el){const n=+el.dataset.n,sup=el.querySelector('sup'),sup2=sup?sup.outerHTML:'';if(RM||!n){el.innerHTML=n+sup2;return}
 const t0=performance.now(),d=1600;const f=()=>{const p=Math.min(1,(performance.now()-t0)/d),v=Math.round(n*(1-Math.pow(1-p,4)));el.innerHTML=v+sup2;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ================= HOME ================= */
const tilesEl=$('#tiles');let TILES=[],POOL=[],cycle=null;
if($('#h1'))split($('#h1'));   /* headline word reveal works without the tiles too */
if(tilesEl){
 WORK.forEach((w,i)=>[w.c,w.a,...w.x].forEach(src=>POOL.push({src,i})));
 [0,9,6,15].forEach((s,k)=>{const f=document.createElement('a');f.className='tile';f.style.setProperty('--d',k);
  f.innerHTML='<div class="ph"><canvas role="img"></canvas></div><div class="fc"><span class="nm"><span></span></span><span class="mut kd"></span></div>';
  tilesEl.append(f);const t={el:f,ht:new Ht($('canvas',f),6),idx:s};TILES.push(t)});
 const caption=(t,anim)=>{const w=WORK[POOL[t.idx].i],nm=$('.nm>span',t.el),kd=$('.kd',t.el);t.el.href=caseUrl(w);$('canvas',t.el).setAttribute('aria-label',w.n+' – '+w.t);
  const set=()=>{nm.textContent=w.n;kd.textContent=w.k+' – '+w.y};
  if(!anim||RM){set();return}nm.style.transform='translateY(-110%)';setTimeout(()=>{nm.style.transition='none';nm.style.transform='translateY(110%)';set();nm.offsetWidth;nm.style.transition='';nm.style.transform='none'},600)};
 TILES.forEach(t=>caption(t,false));
 let tk=0;
 cycle=async()=>{const vs=TILES.filter(t=>t.el.offsetParent!==null);if(!vs.length)return;const t=vs[tk++%vs.length];
  const used=new Set(TILES.map(o=>POOL[o.idx].i));let n=t.idx;do{n=(n+5)%POOL.length}while(used.has(POOL[n].i)&&n!==t.idx);
  const im=await load(POOL[n].src);if(!im)return;t.idx=n;caption(t,true);t.ht.to(im,2400)};
}

/* ================= WORK GRID (home + work page) ================= */
const worksEl=$('#works');
if(worksEl){
 worksEl.innerHTML=''; /* drop the plain links kept in the HTML for search engines */
 WORK.forEach((w,i)=>{const a=document.createElement('a');a.className='card c'+i;a.dataset.k=w.k;a.id='w'+i;a.href=caseUrl(w);a.dataset.cur='';a.setAttribute('aria-label',w.n+' – '+w.t);
  a.innerHTML=`<div class="ph"><img src="${w.c}" alt="" loading="lazy"><canvas aria-hidden="true"></canvas></div><div class="cap"><span><b class="up">${w.n}</b></span><span class="lbl yr">${w.k} – ${w.y}</span><em></em></div>`;
  $('em',a).textContent=w.t;worksEl.append(a);
  const c={a,w,ht:null};
  /* the picture prints in through the dots while the card is on screen and dissolves back to white once it scrolls away */
  c.vis=false;c.ht=new Ht($('canvas',a),FINE?7:5);$('img',a).style.visibility='hidden';
  const show=()=>{if(c.vis)return;c.vis=true;a.classList.add('on');if(c.cv)c.ht.to(c.hov&&c.al?c.al:c.cv,750)};
  const hide=()=>{};   /* once shown, a card stays: no fade back to white on scroll (Dana 2026-12-21) */
  /* pictures load only when the card comes near the screen; the hover picture follows once the cover is in (speed, Dana 2026-12-21) */
  const getAl=()=>load(w.a).then(al=>{c.al=al;if(c.hov&&c.vis&&al)c.ht.to(al,1700)});
  const near=new IntersectionObserver(([e])=>{if(!e.isIntersecting)return;near.disconnect();load(w.c).then(cv=>{c.cv=cv;if(c.vis&&cv)c.ht.to(c.hov&&c.al?c.al:cv,750);if(FINE)setTimeout(getAl,1200)})},{rootMargin:'1500px 0px'});near.observe(a);
  new IntersectionObserver(([e])=>{if(e.isIntersecting)show()},{threshold:0}).observe(a);
  if(FINE){a.addEventListener('mouseenter',()=>{c.hov=true;if(!c.al)getAl();c.vis&&c.al&&c.ht.to(c.al,1700)});a.addEventListener('mouseleave',()=>{c.hov=false;c.vis&&c.cv&&c.ht.to(c.cv,1700)})}});
 /* filters (work page) */
 const fl=$('#filters');
 if(fl){const ks=['All',...new Set(WORK.map(w=>w.k))];fl.innerHTML=ks.map(k=>`<button type="button" class="chip${k==='All'?' on':''}" data-k="${k}">${k} <sup>${k==='All'?WORK.length:WORK.filter(w=>w.k===k).length}</sup></button>`).join('');
  fl.addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;$$('.chip',fl).forEach(x=>x.classList.toggle('on',x===b));const k=b.dataset.k;
   $$('.card',worksEl).forEach(cd=>{const show=k==='All'||cd.dataset.k===k;cd.hidden=!show})})}
}

/* tools marquee */
if($('#track')){
 const TOOLS=['Illustrator','Photoshop','InDesign','After Effects','Figma'];
 const li=TOOLS.map(n=>`<li>${n}</li>`).join(''),ul='<ul>'+li+li.replace(/<li>/g,'<li aria-hidden="true">')+'</ul>';   /* listed twice so the line has no gap on wide screens; screen readers hear it once */
 $('#track').innerHTML=ul+ul.replace('<ul>','<ul aria-hidden="true">');
}

/* services */
if($('#svc')){
 const SV=[['Brand identity','Complete visual identities that give your brand a distinctive character and ensure consistency across every touchpoint.',['Strategy','Visual concept','Logo','Typography','Colour palette','Brand guidelines']],
  ['Logo design & redesign','Distinctive logos for new brands and thoughtful redesigns for businesses ready to evolve.',['Visual audit','Logo design','Logo system','Guidelines']],
  ['Packaging design','Packaging and labels that capture attention, communicate product value and are ready for production.',['Packaging','Labels','Materials','Print-ready files']],
  ['Print & editorial','Printed materials that communicate clearly, reflect your brand and turn information into engaging visual experiences.',['Magazines','Catalogues','Brochures','Posters','Stationery']],
  ['Social media & motion','Flexible digital design systems that keep your brand consistent, engaging and recognisable online.',['Social media design','Templates','Motion graphics']],
  ['Print production','End-to-end print management, from material selection and technical preparation to final quality control.',['Material selection','Prepress','Print management','Quality control']]];
 $('#svc').innerHTML=SV.map(([h,p,l],i)=>`<div class="svc rv"><span class="lbl mut no">0${i+1}</span><h3>${h}</h3><p>${p}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul></div>`).join('');
}

/* quotes: only real, approved client words */
 const Q=[["Bohdana created the identity for our magazine PIECES, and it turned out truly wow – I love it. She listened closely, and even the smallest fix was done the same evening. A talented designer: save her contact. I only recommend the best.",'Elisabeth Maltseva','Creator, PIECES Magazine'],
  ["It turned out really beautiful. Bohdana kept what our customers love – the familiar 2 + S – and gave the brand the bold, grown-up look we were missing. The sharp apostrophe has exactly our attitude: confident, a little cheeky, never boring.",'Founder',"TWEN2’S"],
  ["Bohdana understood our vision from the very beginning and translated it into a visual identity that truly reflects our brand. Every detail feels intentional, from the logo to the packaging. The result is distinctive, cohesive and exactly what we were looking for.",'Sofiia Koval','Founder, AURA CUP'],
  ["Bohdana perfectly captured the character we envisioned for ICON. She created a bold, confident visual identity that feels both contemporary and timeless. Her attention to detail and understanding of our vision made the entire creative process seamless.",'Kateryna Bondar','Founder, ICON'],
  ["Working with Bohdana was a great experience. She understood the direction we wanted to take with URBAN KAY and translated it into a distinctive, cohesive visual identity. The result feels authentic to our agency and reflects exactly how we want to be perceived.",'Andrii Tkachenko','Founder, URBAN KAY'],
  ["We wanted packaging that would stand out without feeling overdesigned, and Bohdana found the perfect balance. She brought a fresh perspective to She Brew, creating a design that feels expressive, authentic and full of personality. We especially appreciated her attention to the smallest details.",'Daryna Lytvyn','Founder, SHE BREW']];
 /* AURA CUP (Sofiia Koval), ICON (Kateryna Bondar), URBAN KAY (Andrii Tkachenko), SHE BREW (Daryna Lytvyn): real, approved by the clients – kept in content/testimonials-draft.md */
 const qv=$('#qv');if(qv){
 Q.forEach(([t,n,r],i)=>{const d=document.createElement('figure');d.className='q'+(i?'':' on');d.dataset.approved='testimonial';
  d.innerHTML='<blockquote></blockquote><figcaption class="lbl"><span></span><br><span class="mut"></span></figcaption>';
  $('blockquote',d).textContent='“'+t+'”';const s=$$('figcaption span',d);s[0].textContent=n;s[1].textContent=r;split($('blockquote',d));qv.append(d)});
 let qi=0;const qs=$$('.q',qv);$('#qt').textContent=String(qs.length).padStart(2,'0');
 const showQ=n=>{qs[qi].classList.remove('on');qi=(n+qs.length)%qs.length;qs[qi].classList.add('on');$('#qn').textContent=String(qi+1).padStart(2,'0')};
 $('#qp').onclick=()=>showQ(qi-1);$('#qx').onclick=()=>showQ(qi+1);}

$$('.m').forEach(m=>watch(m,()=>count($('.n',m))));

/* ================= CASE ================= */
const ch=$('.ch');
if(ch){
 const mo=$('.mo');if(mo){const io=new IntersectionObserver(es=>es.forEach(e=>mo.classList.toggle('in',e.isIntersecting)),{threshold:.35});io.observe(mo)}
 const h1=$('h1',ch);split(h1);
 const fit=()=>{h1.style.setProperty('--fit','100px');const k=(ch.clientWidth-2*parseFloat(getComputedStyle(ch).paddingLeft))/h1.scrollWidth;h1.style.setProperty('--fit',Math.min(innerWidth<760?62:108,Math.max(34,100*k*.99))+'px')};
 fit();document.fonts.ready.then(fit);let ft;addEventListener('resize',()=>{clearTimeout(ft);ft=setTimeout(fit,100)});
 const cov=$('.cover');
 if(cov){const ht=new Ht($('canvas',cov),FINE?8:6),src=$('img',cov).getAttribute('src');
  watch(cov,()=>load(src).then(im=>{if(im){ht.to(im,2600);$('img',cov).style.visibility='hidden'}}))}
 const nx=$('.nx');
 if(nx){const ph=$('.ph',nx),ht=new Ht($('canvas',ph),7),[a,b]=[nx.dataset.c,nx.dataset.a];
  watch(nx,()=>load(a).then(im=>{if(im){ht.to(im,2200);$('img',ph).style.visibility='hidden'}}));
  if(FINE){nx.addEventListener('mouseenter',()=>load(b).then(im=>ht.to(im,1700)));nx.addEventListener('mouseleave',()=>load(a).then(im=>ht.to(im,1700)))}}
}

$$('.rv,.sh,.steps,.offer,.svc,.gal figure,.pts,.pt').forEach(el=>watch(el));

/* ---------- cursor ---------- */
const cur=$('#cur');
if(FINE&&cur){let mx=-100,my=-100,cx=-100,cy=-100;addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY},{passive:true});
 document.addEventListener('pointerleave',()=>cur.style.opacity=0);
 const loop=()=>{cx+=(mx-cx)*.22;cy+=(my-cy)*.22;cur.style.transform=`translate(${cx}px,${cy}px)`;requestAnimationFrame(loop)};loop();
 document.addEventListener('pointerover',e=>{const t=e.target.closest('[data-cur],.tile,.nx');cur.classList.toggle('big',!!t);cur.style.opacity=e.target.closest('.stage,.tools')?0:1})}

/* ---------- copy email ---------- */
$$('.copy').forEach(cp=>cp.onclick=async()=>{try{await navigator.clipboard.writeText(C.mail);cp.classList.add('ok');setTimeout(()=>cp.classList.remove('ok'),1600)}catch{location.href='mailto:'+C.mail}});

/* ---------- footer: dot field ---------- */
const st=$('#stage');let resize=()=>{};
if(st){
 const cv=$('#dots'),x=cv.getContext('2d'),ring=$('#ring');
 const WORDS=[['SAY','HELLO'],['LET’S','TALK']];   /* only the two words, no logo frame (Dana 2026-12-21) */
 let W=0,Hh=0,D=1,gap=9,dots=[],wi=0,run=false,mouse={x:-1e4,y:-1e4},lastHit=0,idleT=0;
 const targets=word=>{const o=document.createElement('canvas');o.width=W;o.height=Hh;const ox=o.getContext('2d',{willReadFrequently:true});
  const lines=(W<760&&word.length>1)?word:[word.join('\u2002')];const sm=W<760,wt=sm?700:800,tr=sm?.1:0,tw=l=>ox.measureText(l).width+([...l].length-1)*tr*fs;   /* phones: lighter letters with air between them so they don't merge (Dana 2026-12-29) */
  let fs=300;ox.font=`${wt} ${fs}px 'GC Matrix', Akihiko`;
  const mw=Math.max(...lines.map(tw));fs=Math.min(fs*W*(sm?.8:.86)/mw,(Hh*.62)/(lines.length*.86));ox.font=`${wt} ${fs}px 'GC Matrix', Akihiko`;
  /* every letter is sampled on a grid centred on its own ink, so a symmetric letter gets the same rows of dots left and right (Dana 2026-12-29) */
  ox.textAlign='left';ox.textBaseline='alphabetic';ox.fillStyle='#fff';
  const snap=v=>Math.round((v-.5)/gap)*gap+.5,capH=ox.measureText('H').actualBoundingBoxAscent,lh=fs*.9,top=Hh*.52-(lines.length-1)*lh/2,pts=[];
  lines.forEach((l,k)=>{const by=snap(top+k*lh)+capH/2,x0=W/2-tw(l)/2;
   [...l].forEach((ch,i)=>{if(ch===' '||ch==='\u2002')return;const m=ox.measureText(ch),L=m.actualBoundingBoxLeft,Rt=m.actualBoundingBoxRight,xl=x0+ox.measureText(l.slice(0,i)).width+i*tr*fs,ic=xl+(Rt-L)/2,sc=snap(ic),dx=xl+sc-ic;
    ox.clearRect(0,0,W,Hh);ox.fillText(ch,dx,by);
    const xa=Math.max(0,Math.floor(dx-L-2)),xb=Math.min(W,Math.ceil(dx+Rt+2)),ya=Math.max(0,Math.floor(by-m.actualBoundingBoxAscent-2)),yb=Math.min(Hh,Math.ceil(by+m.actualBoundingBoxDescent+2));if(xb<=xa||yb<=ya)return;
    const w=xb-xa,d=ox.getImageData(xa,ya,w,yb-ya).data,cy=by-capH/2;
    for(let y=cy-Math.floor((cy-ya)/gap)*gap;y<yb;y+=gap)for(let xx=sc-Math.floor((sc-xa)/gap)*gap;xx<xb;xx+=gap){const px=(xx-.5|0)-xa,py=(y-.5|0)-ya;if(px<0||py<0||px>=w||py>=yb-ya)continue;if(d[(py*w+px)*4+3]>128)pts.push([xx,y])}})});
  return pts};
 let box=null;const inWord=(px,py)=>box&&px>box[0]-24&&px<box[2]+24&&py>box[1]-24&&py<box[3]+24;
 const setWord=(n,burst)=>{wi=n;const pts=targets(WORDS[wi]);box=pts.length?[Math.min(...pts.map(p=>p[0])),Math.min(...pts.map(p=>p[1])),Math.max(...pts.map(p=>p[0])),Math.max(...pts.map(p=>p[1]))]:null;st.classList.toggle('mail',inWord(mouse.x,mouse.y));$('#wn').textContent='0'+(wi+1)+' / 0'+WORDS.length;
  for(let i=pts.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pts[i],pts[j]]=[pts[j],pts[i]]}
  while(dots.length<pts.length)dots.push({x:Math.random()*W,y:Hh+Math.random()*80,vx:0,vy:0,tx:0,ty:0,a:0,ta:1});
  dots.forEach((p,i)=>{if(i<pts.length){p.tx=pts[i][0];p.ty=pts[i][1];p.ta=1}else{p.tx=Math.random()*W;p.ty=Hh+20+Math.random()*60;p.ta=0}});
  if(burst){dots.forEach(p=>{const dx=p.x-burst.x,dy=p.y-burst.y,d=Math.hypot(dx,dy)+1,k=Math.max(0,1-d/(W*.6))*26;p.vx+=dx/d*k+(Math.random()-.5)*6;p.vy+=dy/d*k+(Math.random()-.5)*6})}};
 resize=()=>{const r=st.getBoundingClientRect();D=Math.min(devicePixelRatio||1,2);W=Math.round(r.width);Hh=Math.round(r.height);if(!W||!Hh)return;cv.width=W*D;cv.height=Hh*D;x.setTransform(D,0,0,D,0,0);gap=W<760?4:W<1800?7:8;setWord(wi)};
 const R=()=>W<760?80:130;
 const frame=()=>{if(!run)return;const t=performance.now();x.clearRect(0,0,W,Hh);const rr=R(),rad=gap*.36;
  const wob=t*.0012;x.beginPath();const hot=[];
  for(const p of dots){const dx=p.x-mouse.x,dy=p.y-mouse.y,d2=dx*dx+dy*dy;let near=false;
   if(d2<rr*rr){const d=Math.sqrt(d2)+.01,f=(1-d/rr);p.vx+=dx/d*f*f*7;p.vy+=dy/d*f*f*7;near=f>.15}
   p.vx+=(p.tx+Math.sin(wob+p.ty*.02)*1.2-p.x)*.055;p.vy+=(p.ty+Math.cos(wob+p.tx*.02)*1.2-p.y)*.055;p.vx*=.8;p.vy*=.8;p.x+=p.vx;p.y+=p.vy;p.a+=(p.ta-p.a)*.06;
   if(p.a<.05)continue;const sp=Math.min(1.6,1+Math.hypot(p.vx,p.vy)*.05),r=rad*sp*(.4+.6*p.a);
   if(near){hot.push(p,r);continue}x.moveTo(p.x+r,p.y);x.arc(p.x,p.y,r,0,6.2832)}
  x.fillStyle='#fff';x.fill();x.beginPath();for(let i=0;i<hot.length;i+=2){const p=hot[i],r=hot[i+1]*1.35;x.moveTo(p.x+r,p.y);x.arc(p.x,p.y,r,0,6.2832)}x.fillStyle='#f3ee8c';x.fill();
  if(!RM&&t-lastHit>7000&&t-idleT>7000){idleT=t;setWord((wi+1)%WORDS.length,{x:W/2,y:Hh*1.1})}
  requestAnimationFrame(frame)};
 st.addEventListener('pointermove',e=>{const r=st.getBoundingClientRect();mouse.x=e.clientX-r.left;mouse.y=e.clientY-r.top;ring.style.transform=`translate(${mouse.x}px,${mouse.y}px)`;st.classList.toggle('mail',inWord(mouse.x,mouse.y));lastHit=performance.now()});
 st.addEventListener('pointerup',e=>{if(!st.classList.contains('press'))return;const r=st.getBoundingClientRect();
  if(inWord(e.clientX-r.left,e.clientY-r.top)){st.classList.add('sent');window.open(C.tg,'_blank','noopener');setTimeout(()=>st.classList.remove('sent'),900)}
  setTimeout(()=>st.classList.remove('press'),180)});
 st.addEventListener('pointercancel',()=>st.classList.remove('press'));
 st.addEventListener('pointerleave',()=>{st.classList.remove('press');mouse.x=mouse.y=-1e4});
 st.addEventListener('pointerdown',e=>{const r=st.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;lastHit=performance.now();
  if(inWord(px,py)){st.classList.add('press');return}
  setWord((wi+1)%WORDS.length,{x:e.clientX-r.left,y:e.clientY-r.top})});
 $('#hintTxt').innerHTML=FINE?'<span class="hm">Move the cursor – c</span><span class="hc">C</span>lick the word to text me on Telegram':'Tap the word to text me on Telegram';
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!run){run=true;requestAnimationFrame(frame)}else if(!e.isIntersecting)run=false}).observe(st);
 let rT;new ResizeObserver(()=>{clearTimeout(rT);rT=setTimeout(resize,120)}).observe(st);
}

/* ---------- page transition: halftone dot wipe (+ intro on first visit) ---------- */
const PT=(()=>{
 const covered=H.classList.contains('pt-in');
 let ready;const p=new Promise(r=>ready=r);
 /* inside an iframe (e.g. an editor preview) skip the intro: rAF can be throttled there and the cover would never lift */
 const FR=(()=>{try{return self!==top}catch(e){return true}})();
 if(RM||FR){H.classList.remove('pt-in','pt-w');ready();return{ready:p}}
 const cv=document.createElement('canvas');cv.className='ptc';cv.setAttribute('aria-hidden','true');document.documentElement.append(cv); /* outside body: the body fade must not fade the dots */
 const x=cv.getContext('2d'),INK='#0e0e0e',ACC='#f3ee8c';let W,Hh,G,R,cells=[];
 const size=()=>{const d=Math.min(devicePixelRatio||1,2);W=innerWidth;Hh=innerHeight;cv.width=W*d;cv.height=Hh*d;x.setTransform(d,0,0,d,0,0);
  G=W<760?14:18;R=G*.74;cells=[];for(let yy=G/2;yy<Hh+G;yy+=G)for(let xx=G/2;xx<W+G;xx+=G)cells.push([xx,yy,Math.random()])};
 size();addEventListener('resize',size);
 const cl=v=>v<0?0:v>1?1:v,sm=k=>k*k*(3-2*k);
 const dot=(c,cx,cy,r)=>{if(r<.3)return;x.fillStyle=c;x.beginPath();x.arc(cx,cy,r,0,6.2832);x.fill()};
 /* dir 1 = cover (dots grow), dir -1 = reveal (dots shrink); a lemon wave runs just ahead / just behind the ink */
 const holes=(ox,oy,t)=>{x.globalCompositeOperation='source-over';x.clearRect(0,0,W,Hh);x.fillStyle='#fff';x.fillRect(0,0,W,Hh);x.globalCompositeOperation='destination-out';const md=Math.hypot(Math.max(ox,W-ox),Math.max(oy,Hh-oy));
  for(const [cx,cy] of cells){const d=Math.hypot(cx-ox,cy-oy)/md*.75;const k=cl((t-d)/.4);if(k>0)dot('#000',cx,cy,R*sm(sm(k)))}x.globalCompositeOperation='source-over'};
 let KEEP=null,PC=INK; /* PC: dot colour – ink for the intro, white between pages (Dana 2026-12-23) */
 const frame=(ox,oy,t,dir)=>{x.clearRect(0,0,W,Hh);const md=Math.hypot(Math.max(ox,W-ox),Math.max(oy,Hh-oy));
  for(const [cx,cy,rn] of cells){if(KEEP&&cx>KEEP[0]&&cx<KEEP[2]&&cy>KEEP[1]&&cy<KEEP[3])continue;const d=Math.hypot(cx-ox,cy-oy)/md*.75;
   let ki=cl((t-d)/.4);if(dir<0)ki=1-ki;dot(PC,cx,cy,R*sm(sm(ki)))}};
 const run=(dir,ox,oy,dur)=>new Promise(res=>{const t0=performance.now();cv.classList.add('on');
  const step=now=>{const t=Math.min(1,(now-t0)/dur)*1.15;dir===0?holes(ox,oy,t):frame(ox,oy,t,dir);if(t<1.15)requestAnimationFrame(step);else{if(dir<=0){x.clearRect(0,0,W,Hh);cv.classList.remove('on')}res()}};requestAnimationFrame(step)});
 const full=(c=INK)=>{x.fillStyle=c;x.fillRect(0,0,W,Hh);cv.classList.add('on')};
 /* intro: the BS monogram assembles from lemon dots while a counter runs */
 const intro=async()=>{full();
  await Promise.race([document.fonts.load('800 200px "GC Matrix"'),new Promise(r=>setTimeout(r,900))]);
  const fs=Math.min(W*.42,Hh*.5),o=document.createElement('canvas'),ox=o.getContext('2d');o.width=W;o.height=Hh;
  ox.font=`800 ${fs}px "GC Matrix",sans-serif`;
  /* full mark: BS + heart in a ring. Each part is sampled on a grid centred on its own ink, so stems get equal rows of dots
     and the ring and heart come out mirror-symmetric (Dana 2026-12-29) */
  const g=W<760?4:5,pts=[],sn=v=>Math.round(v-.5)+.5;
  ox.textAlign='left';ox.textBaseline='alphabetic';ox.fillStyle='#fff';
  const cap=ox.measureText('B').actualBoundingBoxAscent,wB=ox.measureText('BS').width,R=cap*.36,gp=cap*.08,x0=W/2-(wB+gp+2*R)/2,cyc=sn(Hh/2),by=cyc+cap/2;
  const grab=(cx,cy,a0,b0,a1,b1)=>{a0=Math.max(0,Math.floor(a0));b0=Math.max(0,Math.floor(b0));a1=Math.min(W,Math.ceil(a1));b1=Math.min(Hh,Math.ceil(b1));const w=a1-a0,h=b1-b0;if(w<1||h<1)return;
   const d=ox.getImageData(a0,b0,w,h).data;for(let yy=cy-Math.floor((cy-b0)/g)*g;yy<b1;yy+=g)for(let xx=cx-Math.floor((cx-a0)/g)*g;xx<a1;xx+=g){const i=(((yy-.5|0)-b0)*w+((xx-.5|0)-a0))*4;if(i>=0&&i<d.length&&d[i+3]>128)pts.push([xx,yy,Math.random()])}};
  [['B',x0],['S',x0+wB-ox.measureText('S').width]].forEach(([ch,lx])=>{const m=ox.measureText(ch),L=m.actualBoundingBoxLeft,Rt=m.actualBoundingBoxRight,ic=lx+(Rt-L)/2,c=sn(ic),dx=lx+c-ic;
   ox.clearRect(0,0,W,Hh);ox.fillText(ch,dx,by);grab(c,cyc,dx-L-2,by-cap-fs*.05,dx+Rt+2,by+fs*.05)});
  { const cx=sn(x0+wB+gp+R),cy=cyc+Math.round((R-cap/2)/g)*g,k=2*R/24;
   ox.clearRect(0,0,W,Hh);ox.save();ox.translate(cx-12*k,cy-12*k);ox.scale(k,k);ox.lineWidth=2.6;ox.strokeStyle='#fff';ox.beginPath();ox.arc(12,12,10.6,0,6.2832);ox.stroke();
   ox.fill(new Path2D('M12 18.2l-5.4-5.5a3.2 3.2 0 1 1 5.4-3.8a3.2 3.2 0 1 1 5.4 3.8z'));ox.restore();grab(cx,cy,cx-R-2,cy-R-2,cx+R+2,cy+R+2)}
  const D=1400,t0=performance.now();
  await new Promise(res=>{const step=now=>{const t=Math.min(1,(now-t0)/D);x.fillStyle=INK;x.fillRect(0,0,W,Hh);
   x.fillStyle='#fff';x.beginPath();for(const [px2,py] of pts){const r=g*.38*sm(cl((t*1.3-(py/Hh)*.5-(px2/W)*.3)/.45));if(r<.3)continue;x.moveTo(px2+r,py);x.arc(px2,py,r,0,6.2832)}x.fill();
   x.fillStyle='#ffffff99';x.font='500 14px "GC Matrix",sans-serif';x.textBaseline='alphabetic';x.textAlign='left';
   const m=W<760?16:28;x.fillText('BOHDANA SOBKO – BRAND & GRAPHIC DESIGN',m,Hh-m);
   x.textAlign='right';x.fillText(String(Math.round(sm(t)*100)).padStart(3,'0'),W-m,Hh-m);x.textAlign='left';
   if(t<1)requestAnimationFrame(step);else res()};requestAnimationFrame(step)});
  await new Promise(r=>setTimeout(r,260))};
 const enter=async()=>{let s={};try{s=JSON.parse(sessionStorage.getItem('pt')||'{}');sessionStorage.removeItem('pt')}catch(e){}
  const first=(()=>{try{const f=!sessionStorage.getItem('seen');sessionStorage.setItem('seen','1');return f}catch(e){return false}})();
  const page=!!s.x&&!first;
  if(page){ /* arriving from another page: the ink dots that covered the old page dissolve from the click point (Dana 2026-12-23) */
   PC='#fff';full('#fff');H.classList.remove('pt-in','pt-w');ready();const bl=setTimeout(()=>{x.clearRect(0,0,W,Hh);cv.classList.remove('on')},4000);
   await run(-1,s.x*W,s.y*Hh,750);clearTimeout(bl);PC=INK;return}
  /* failsafe: whatever happens to the animation, never leave the page covered */
  const bail=setTimeout(()=>{x.clearRect(0,0,W,Hh);cv.classList.remove('on');ready()},7000);
  full();H.classList.remove('pt-in','pt-w');await intro();ready();await run(-1,W/2,Hh/2,800);clearTimeout(bail)};
 if(covered)enter();else ready();
 /* leaving: cover from the click point, then go */
 document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  if(a.target==='_blank'||a.hasAttribute('download'))return;const u=new URL(a.href,location.href);
  if(u.origin!==location.origin||!/^https?:$/.test(u.protocol))return;
  if(u.pathname===location.pathname&&u.search===location.search)return; /* same page / anchors */
  e.preventDefault();if(H.classList.contains('pt-leave'))return;const fx=e.clientX||W/2,fy=e.clientY||Hh/2;
  try{sessionStorage.setItem('pt',JSON.stringify({x:fx/W,y:fy/Hh}))}catch(_){}
  H.classList.add('pt-leave','pt-out');PC='#fff';run(1,fx,fy,620).then(()=>location.href=u.href)}); /* leaving: white dots close the page while it fades, so no dark dot pattern shows through (Dana 2026-12-23) */
 addEventListener('pageshow',e=>{if(e.persisted){x.clearRect(0,0,W,Hh);cv.classList.remove('on');H.classList.remove('pt-out','pt-w','pt-leave','pt-dots')}});
 return{ready:p};
})();

/* ---------- intro ---------- */
const go=async()=>{await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,1500))]);resize();await PT.ready;
 H.classList.add('go');
 if(TILES.length){const ims=await Promise.all(TILES.map(t=>load(POOL[t.idx].src)));
  TILES.forEach((t,k)=>setTimeout(()=>t.ht.to(ims[k],2400),RM?0:420+k*160));
  if(!RM)setInterval(cycle,3200)}};
/* keep the last two words of short texts together, so a line never ends with one lonely word */
$$('.crt p,.ov p,.pt p,.asp p,.svc p,.steps p,.lede,.side p').forEach(p=>{const n=[...p.childNodes].filter(x=>x.nodeType===3).pop();if(n)n.textContent=n.textContent.replace(/\s+(\S+)\s*$/,' $1')});
go();
setTimeout(()=>{H.classList.add('go');kick()},5000);
})();


/* AURA CUP characters: drawn like a pencil. Each *-draw.png holds, per pixel, when it is drawn (R,G = 16-bit time) and its ink (B). */
(()=>{
  const els=[...document.querySelectorAll('.bxc[data-draw]')];
  if(!els.length||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const INK=[72,20,17],DUR=3400,GAP=900;
  const prep=el=>new Promise(res=>{
    const im=new Image();im.onload=()=>{
      const w=im.naturalWidth,h=im.naturalHeight,cv=document.createElement('canvas');cv.width=w;cv.height=h;
      const cx=cv.getContext('2d',{willReadFrequently:true});cx.drawImage(im,0,0);
      const src=cx.getImageData(0,0,w,h).data;cx.clearRect(0,0,w,h);
      const cnt=new Uint32Array(65537),n=w*h;let k=0;
      for(let i=0;i<n;i++)if(src[i*4+2]){cnt[(src[i*4]<<8|src[i*4+1])+1]++;k++}
      for(let t=1;t<65537;t++)cnt[t]+=cnt[t-1];
      const ord=new Uint32Array(k),pos=cnt.slice(0,65536),tm=new Uint16Array(k);
      for(let i=0;i<n;i++)if(src[i*4+2]){const t=src[i*4]<<8|src[i*4+1];ord[pos[t]]=i;tm[pos[t]++]=t}
      const out=cx.createImageData(w,h),d=out.data;
      for(let j=0;j<k;j++){const i=ord[j]*4;d[i]=INK[0];d[i+1]=INK[1];d[i+2]=INK[2]}
      el.appendChild(cv);el.classList.add('pen');
      res({el,cx,out,d,ord,tm,src,k});
    };im.onerror=()=>res(null);im.src=el.dataset.draw;
  });
  const run=s=>{if(!s)return;let j=0,t0=0;
    const step=now=>{if(!t0)t0=now;const p=Math.min(1,(now-t0)/DUR),e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2,lim=e*65535;
      while(j<s.k&&s.tm[j]<=lim){const i=s.ord[j];s.d[i*4+3]=s.src[i*4+2];j++}
      s.cx.putImageData(s.out,0,0);
      if(p<1)requestAnimationFrame(step);else s.el.classList.add('drawn');};
    requestAnimationFrame(step);};
  const fig=els[0].closest('figure');
  const go=()=>Promise.all(els.map(prep)).then(ss=>ss.forEach((s,i)=>setTimeout(()=>run(s),i*GAP)));
  const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect();go()}},{threshold:.35});
  io.observe(fig);
})();

/* URBAN KAY live pattern: rows arrive like floors being built (middle first), then "the city never sleeps":
   windows light up in the grey rows, now and then one goes dark in the white rows; rows drift apart on scroll */
(()=>{const figs=document.querySelectorAll('.bx-pat');if(!figs.length)return;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
figs.forEach(fig=>{const rows=[...fig.querySelectorAll('.pr')];if(!rows.length)return;
 if(RM)return;
 fig.classList.add('pre');
 const order={2:0,3:0,1:1,4:1,0:2,5:2};
 rows.forEach(r=>{const pm=r.querySelector('.pm');pm.style.transitionDelay=(order[r.dataset.r]*.22)+'s'});
 let started=false,timer=null,visible=false;
 const grey=rows.filter(r=>r.getAttribute('fill')!=='#fff'),white=rows.filter(r=>r.getAttribute('fill')==='#fff');
 const blink=()=>{if(!visible)return;
  const pool=Math.random()<.8?grey:white,row=pool[Math.floor(Math.random()*pool.length)];
  const us=row.querySelectorAll('use'),u=us[Math.floor(Math.random()*us.length)],cls=pool===grey?'on':'off';
  u.classList.add(cls);setTimeout(()=>u.classList.remove(cls),900+Math.random()*1600)};
 const io=new IntersectionObserver(es=>es.forEach(e=>{visible=e.isIntersecting;
  if(visible&&!started){started=true;requestAnimationFrame(()=>fig.classList.remove('pre'));
   setTimeout(()=>{timer=setInterval(blink,320)},1900)}
 }),{threshold:.3});io.observe(fig);
 let raf=0;const drift=()=>{raf=0;const b=fig.getBoundingClientRect(),vh=innerHeight;
  const p=((b.top+b.height/2)-vh/2)/(vh/2+b.height/2);  // -1..1 while on screen
  rows.forEach((r,i)=>{r.style.transform='translateX('+(p*(i%2?-60:60)).toFixed(1)+'px)'})};
 addEventListener('scroll',()=>{if(!raf)raf=requestAnimationFrame(drift)},{passive:true});drift();
});})();

/* 16 JULY poster wall: an endless grid of cards you drag in any direction (columns offset like a gift catalogue),
   with momentum, wheel/trackpad panning, shuffle, series filters and a lightbox */
(()=>{const root=document.querySelector('.pw');if(!root)return;
const ALL=JSON.parse(root.querySelector('.pw-data').textContent);
const vp=root.querySelector('.pw-vp'),cv=root.querySelector('.pw-cv'),lb=root.querySelector('.pw-lb'),lbi=lb.querySelector('img');
let items=ALL.slice(),seed=0,CW,CH,GX,GY,cols,rows,cards=[],ox=0,oy=0,vx=0,vy=0,raf=0;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function size(){const w=innerWidth;CW=w<700?Math.round(w*.42):w<1100?230:260;CH=Math.round(CW*1.42);GX=Math.round(CW*.08)+14;GY=GX;
 root.style.setProperty('--cw',CW+'px');root.style.setProperty('--ch',CH+'px');
 cols=Math.ceil(vp.clientWidth/(CW+GX))+2;rows=Math.ceil(vp.clientHeight/(CH+GY))+3;
 cv.innerHTML='';cards=[];
 for(let i=0;i<cols*rows;i++){const el=document.createElement('div');el.className='pw-card';el.innerHTML='<div class="pi"><img alt="" draggable="false"></div><div class="pt"><small></small><b></b></div>';cv.appendChild(el);cards.push({el,key:null})}
 draw()}
const mod=(a,n)=>((a%n)+n)%n;
let MA=1,MB=2;function spread(){const n=items.length;let best=-1;   // grid mapping that keeps repeats of a card as far apart as possible
 for(let a=1;a<n;a++)for(let b=1;b<n;b++){let m=99;for(let dc=-6;dc<=6;dc++)for(let dr=-6;dr<=6;dr++){if(!dc&&!dr)continue;if(mod(a*dc+b*dr,n)===0)m=Math.min(m,Math.abs(dc)+Math.abs(dr))}
  if(m>best){best=m;MA=a;MB=b}}}
function pick(c,r){return items[mod(c*MA+r*MB+seed,items.length)]}
function draw(){raf=0;const sx=CW+GX,sy=CH+GY;
 const c0=Math.floor(-ox/sx)-1,r0=Math.floor(-oy/sy)-1;let k=0;
 for(let c=c0;c<c0+cols;c++){const stag=mod(c,2)?sy/2:0;
  for(let r=r0;r<r0+rows;r++){const card=cards[k++];if(!card)return;
   const x=c*sx+ox,y=r*sy+oy+stag;card.el.style.transform=`translate3d(${x}px,${y}px,0)`;
   const key=c+':'+r+':'+seed+':'+items.length;if(card.key!==key){card.key=key;const d=pick(c,r);
    card.el.style.setProperty('--t',d.c);card.el.classList.toggle('ph',d.k==='photo');
    const im=card.el.querySelector('img');if(im.getAttribute('src')!==d.i)im.src=d.i;im.alt=d.t+' – '+d.l;
    card.el.querySelector('small').textContent=d.l;card.el.querySelector('b').textContent=d.t;card.d=d}}}}
const req=()=>{if(!raf)raf=requestAnimationFrame(draw)};
// drag with momentum
let down=null,moved=0;
vp.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,t:performance.now()};moved=0;vx=vy=0;vp.setPointerCapture(e.pointerId);vp.classList.add('drag')});
vp.addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-down.x,dy=e.clientY-down.y,t=performance.now(),dt=Math.max(1,t-down.t);
 ox+=dx;oy+=dy;vx=dx/dt*16;vy=dy/dt*16;moved+=Math.abs(dx)+Math.abs(dy);down={x:e.clientX,y:e.clientY,t};if(moved>6)root.classList.add('moved');req()});
const up=e=>{if(!down)return;down=null;vp.classList.remove('drag');
 if(moved<6){const el=document.elementFromPoint(e.clientX,e.clientY);const card=el&&el.closest('.pw-card');const c=card&&cards.find(k=>k.el===card);if(c&&c.d)open(c.d);return}
 if(RM)return;const glide=()=>{vx*=.94;vy*=.94;ox+=vx;oy+=vy;draw();if(Math.abs(vx)+Math.abs(vy)>.3&&!down)requestAnimationFrame(glide)};requestAnimationFrame(glide)};
vp.addEventListener('pointerup',up);vp.addEventListener('pointercancel',()=>{down=null;vp.classList.remove('drag')});
vp.addEventListener('wheel',e=>{e.preventDefault();ox-=e.deltaX;oy-=e.deltaY;root.classList.add('moved');req()},{passive:false});
vp.addEventListener('keydown',e=>{const s=80,m={ArrowLeft:[s,0],ArrowRight:[-s,0],ArrowUp:[0,s],ArrowDown:[0,-s]}[e.key];if(m){e.preventDefault();ox+=m[0];oy+=m[1];req()}});
// lightbox
function open(d){lbi.src=d.i;lbi.alt=d.t;lb.hidden=false}
lb.addEventListener('click',()=>{lb.hidden=true});addEventListener('keydown',e=>{if(e.key==='Escape')lb.hidden=true});
// shuffle + filters
root.querySelector('.pw-bar').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-shuffle')){seed=Math.floor(Math.random()*997);for(let i=items.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[items[i],items[j]]=[items[j],items[i]]}}
 else{root.querySelectorAll('.pw-chip[data-f]').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;items=f?ALL.filter(d=>d.s===f):ALL.slice();spread()}
 cards.forEach(c=>c.key=null);draw()});
// gentle drift until the visitor touches it
if(!RM){let t0=performance.now();const drift=t=>{if(root.classList.contains('moved'))return;ox-=.25;oy-=.12;draw();requestAnimationFrame(drift)};requestAnimationFrame(drift)}
let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(size,150)});
ox=-(CW||260)*.3;spread();size()})();
/* About statement slide: soft halftone field behind (black translucent dots that swell around the cursor)
   and solid letters that bend away from the cursor like the footer dots – pushed, stretched and scaled, then spring back */
(()=>{const s=document.querySelector('.dslide'),t=s&&s.querySelector('.dst'),cv=s&&s.querySelector('.dsc');if(!t||!cv)return;
 const x=cv.getContext('2d'),RMq=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const wrap=n=>{[...n.childNodes].forEach(ch=>{if(ch.nodeType===3){const f=document.createDocumentFragment();
   ch.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const ws=document.createElement('span');ws.className='w';
    [...w].forEach(c=>{const cs=document.createElement('span');cs.className='c';cs.textContent=c;ws.append(cs)});f.append(ws)});ch.replaceWith(f)}else wrap(ch)})};
 if(!RMq)wrap(t);
 const L=[...t.querySelectorAll('.c')].map(el=>({el,cx:0,cy:0,x:0,y:0,sx:1,sy:1,vx:0,vy:0,vs:0,s:1}));
 let W=0,H=0,G=16,pts=[],m={x:-1e4,y:-1e4},run=false,last=0;
 const size=()=>{const r=s.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
  G=W<760?13:16;pts=[];for(let y=G/2+(H%G)/2;y<H;y+=G)for(let xx=G/2+(W%G)/2;xx<W;xx+=G)pts.push({ox:xx,oy:y,x:xx,y:y,vx:0,vy:0,h:0});
  L.forEach(c=>{const q=c.el.getBoundingClientRect();c.cx=q.left-r.left+q.width/2-c.x;c.cy=q.top-r.top+q.height/2-c.y})};
 const frame=t0=>{if(!run)return;x.clearRect(0,0,W,H);const R=W<760?110:170,idle=t0-last>2500&&!RMq,base=G*.11;
  const wx=W*(.5+.42*Math.sin(t0*.00023)),wy=H*(.5+.38*Math.cos(t0*.00031)),cold=[],hot=[];
  for(const p of pts){let tx=p.ox,ty=p.oy,hv=0;const dx=p.ox-m.x,dy=p.oy-m.y,d=Math.hypot(dx,dy);
   if(d<R){const f=1-d/R;tx+=dx/(d+.01)*f*f*G*1.4;ty+=dy/(d+.01)*f*f*G*1.4;hv=f}
   if(idle){const w=Math.hypot(p.ox-wx,p.oy-wy),f=Math.max(0,1-w/(R*1.6));hv=Math.max(hv,f*.85)}
   p.h+=(hv-p.h)*.12;p.vx+=(tx-p.x)*.08;p.vy+=(ty-p.y)*.08;p.vx*=.78;p.vy*=.78;p.x+=p.vx;p.y+=p.vy;
   const r=base+p.h*G*.27;(p.h>.18?hot:cold).push(p.x,p.y,r)}
  const draw=(a,c)=>{x.beginPath();for(let i=0;i<a.length;i+=3){x.moveTo(a[i]+a[i+2],a[i+1]);x.arc(a[i],a[i+1],a[i+2],0,6.2832)}x.fillStyle=c;x.fill()};
  draw(cold,'#0e0e0e1f');draw(hot,'#0e0e0e40');
  /* letters: pushed out of a lens around the cursor and stretched along the push */
  const LR=W<760?90:150;
  for(const c of L){const dx=c.cx-m.x,dy=c.cy-m.y,d=Math.hypot(dx,dy);let tx=0,ty=0,ts=1;
   if(d<LR){const f=1-d/LR,e=f*f*(3-2*f);tx=dx/(d+.01)*e*LR*.32;ty=dy/(d+.01)*e*LR*.32;ts=1+e*.45}
   c.vx+=(tx-c.x)*.09;c.vy+=(ty-c.y)*.09;c.vs+=(ts-c.s)*.09;c.vx*=.78;c.vy*=.78;c.vs*=.78;c.x+=c.vx;c.y+=c.vy;c.s+=c.vs;
   const mv=Math.abs(c.x)+Math.abs(c.y)+Math.abs(c.s-1)*40;
   if(mv<.05&&!c.el.style.transform)continue;
   if(mv<.05){c.el.style.transform='';continue}
   const sp=Math.min(.5,Math.hypot(c.vx,c.vy)*.04),ang=Math.atan2(c.vy,c.vx);   // stretch along the motion, like a dot in flight
   c.el.style.transform=`translate(${c.x.toFixed(1)}px,${c.y.toFixed(1)}px) rotate(${ang}rad) scale(${(c.s*(1+sp)).toFixed(3)},${(c.s/(1+sp*.6)).toFixed(3)}) rotate(${-ang}rad)`}
  requestAnimationFrame(frame)};
 s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;last=performance.now()});
 s.addEventListener('pointerleave',()=>{m.x=m.y=-1e4});
 let rT;(document.fonts?document.fonts.ready:Promise.resolve()).then(size);size();new ResizeObserver(()=>{clearTimeout(rT);rT=setTimeout(size,120)}).observe(s);
 new IntersectionObserver(([e])=>{if(e.isIntersecting&&!run){run=true;requestAnimationFrame(frame)}else if(!e.isIntersecting)run=false}).observe(s);
})();

/* contact form: posts to a Google Apps Script web app that forwards the brief to Dana's Gmail and Telegram.
   FORM_URL stays empty until the script is deployed (see tools/contact-form-apps-script.gs); until then the form opens a pre-filled email. */
const FORM_URL='https://script.google.com/macros/s/AKfycbyCfn6a353Uw9pcUu4zZqlqQmGQW0MvH2jHVzZzNfaNUOFQNYjTIC9YxiWmDnUaavs1/exec';
(()=>{const f=document.querySelector('.pf');if(!f)return;const msg=f.querySelector('.pf-msg');
 const say=(t,c)=>{msg.textContent=t;msg.className='pf-msg lbl '+(c||'')};
 f.addEventListener('submit',async e=>{e.preventDefault();
  let ok=true;['contact'].forEach(n=>{const el=f.elements[n],box=el.closest('.pf-f');const bad=!el.value.trim();box.classList.toggle('bad',bad);if(bad)ok=false});
  if(!ok){say('Leave your email or Telegram so I can reply','err');return}
  if(f.elements.website.value)return;   // bot
  const d={name:f.elements.name.value.trim()||'(no name)',contact:f.elements.contact.value.trim(),need:[...f.querySelectorAll('[name=need]:checked')].map(x=>x.value).join(', '),
   message:f.elements.message.value.trim()||'(no message)',timing:f.elements.timing.value.trim(),budget:f.elements.budget.value.trim(),page:location.href};
  if(!FORM_URL){const body=`Name: ${d.name}\nContact: ${d.contact}\nNeed: ${d.need}\nTiming: ${d.timing}\nBudget: ${d.budget}\n\n${d.message}`;
   location.href='mailto:'+C.mail+'?subject='+encodeURIComponent('New project – '+d.name)+'&body='+encodeURIComponent(body);say('Opening your mail app…');return}
  f.classList.add('sending');say('Sending…');
  try{await fetch(FORM_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)});
   f.reset();say('Thank you! Your message is with me – I’ll get back to you soon.','ok')}
  catch(err){say('Couldn’t send. Please write me on Telegram @ddaannaaba or to '+C.mail,'err')}
  f.classList.remove('sending')});
 f.addEventListener('input',e=>{const b=e.target.closest('.pf-f');if(b)b.classList.remove('bad')});
})();
/* lemon markers: draw in when visible (Dana 2026-12-23) */
(()=>{const els=document.querySelectorAll('.h1 .g,.stmt>span,.dst .mu');if(!els.length)return;
 if(!('IntersectionObserver' in window)){els.forEach(e=>e.classList.add('hl-in'));return}
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const el=e.target;setTimeout(()=>el.classList.add('hl-in'),el.closest('.h1')?900:0);io.unobserve(el)}}),{threshold:.6});els.forEach(e=>io.observe(e))})();
/* Services FAQ dot field: same behaviour as the About field (dots part and swell around the cursor, a slow wave when idle), without the letters (Dana 2026-12-23) */
document.querySelectorAll('.sec-dots').forEach(s=>{const cv=document.createElement('canvas'); /* Questions stays plain black: dots hurt reading (Dana 2026-12-23) */cv.className='fqc';cv.setAttribute('aria-hidden','true');s.prepend(cv);
 const x=cv.getContext('2d'),RMq=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let W=0,H=0,G=16,pts=[],m={x:-1e4,y:-1e4},run=false,last=-1e4;
 const size=()=>{const r=s.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0);
  G=W<760?13:16;pts=[];for(let y=G/2+(H%G)/2;y<H;y+=G)for(let xx=G/2+(W%G)/2;xx<W;xx+=G)pts.push({ox:xx,oy:y,x:xx,y:y,vx:0,vy:0,h:0})};
 const frame=t0=>{if(!run)return;x.clearRect(0,0,W,H);const R=W<760?110:170,idle=t0-last>2500&&!RMq,base=G*.11;
  const wx=W*(.5+.42*Math.sin(t0*.00023)),wy=H*(.5+.38*Math.cos(t0*.00031)),cold=[],hot=[];
  for(const p of pts){let tx=p.ox,ty=p.oy,hv=0;const dx=p.ox-m.x,dy=p.oy-m.y,d=Math.hypot(dx,dy);
   if(d<R){const f=1-d/R;tx+=dx/(d+.01)*f*f*G*1.4;ty+=dy/(d+.01)*f*f*G*1.4;hv=f}
   if(idle){const w=Math.hypot(p.ox-wx,p.oy-wy),f=Math.max(0,1-w/(R*1.6));hv=Math.max(hv,f*.85)}
   p.h+=(hv-p.h)*.12;p.vx+=(tx-p.x)*.08;p.vy+=(ty-p.y)*.08;p.vx*=.78;p.vy*=.78;p.x+=p.vx;p.y+=p.vy;
   const r=base+p.h*G*.27;(p.h>.18?hot:cold).push(p.x,p.y,r)}
  const draw=(a,c)=>{x.beginPath();for(let i=0;i<a.length;i+=3){x.moveTo(a[i]+a[i+2],a[i+1]);x.arc(a[i],a[i+1],a[i+2],0,6.2832)}x.fillStyle=c;x.fill()};
  const dk=s.classList.contains('sec-grey');draw(cold,dk?'#ffffff24':'#0e0e0e1f');draw(hot,dk?'#ffffff59':'#0e0e0e40');if(!RMq)requestAnimationFrame(frame)};
 size();addEventListener('resize',size);new ResizeObserver(size).observe(s);
 s.addEventListener('pointermove',e=>{const r=s.getBoundingClientRect();m.x=e.clientX-r.left;m.y=e.clientY-r.top;last=performance.now()});
 s.addEventListener('pointerleave',()=>{m.x=m.y=-1e4});
 new IntersectionObserver(([e])=>{const was=run;run=e.isIntersecting;if(run&&!was)requestAnimationFrame(frame)}).observe(s)});


/* ---------- mobile menu: a Menu button opens the four pages full-screen ---------- */
(()=>{const nav=document.querySelector('nav'),lk=nav&&nav.querySelector('.links');if(!lk)return;
 const b=document.createElement('button');b.type='button';b.className='mtg';b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','mnav');b.innerHTML='<span>Menu</span><i aria-hidden="true"></i>';
 const cta=nav.querySelector('.btn');nav.insertBefore(b,cta||null);
 const m=document.createElement('div');m.className='mnav';m.id='mnav';m.setAttribute('aria-label','Menu');
 m.innerHTML='<ul>'+[...lk.querySelectorAll('a')].map((a,i)=>`<li style="--i:${i}"><a href="${a.getAttribute('href')}"${a.classList.contains('on')?' class="on" aria-current="page"':''}>${a.textContent}</a></li>`).join('')+'</ul><a class="btn" href="'+(cta?cta.getAttribute('href'):'contact.html')+'">Start a project <i>→</i></a><div class="mft lbl"><a class="ul" href="mailto:sobkodana22@gmail.com">Email</a><a class="ul" href="https://t.me/ddaannaaba" target="_blank" rel="noopener">Telegram</a><a class="ul" href="https://www.behance.net/danasobko" target="_blank" rel="noopener">Behance</a><a class="ul" href="https://www.linkedin.com/in/danasobko" target="_blank" rel="noopener">LinkedIn</a></div>';
 document.body.append(m);const H=document.documentElement;
 const set=o=>{H.classList.toggle('mopen',o);b.setAttribute('aria-expanded',o);b.firstChild.textContent=o?'Close':'Menu'};
 b.onclick=()=>set(!H.classList.contains('mopen'));
 m.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
 addEventListener('keydown',e=>{if(e.key==='Escape')set(false)});
 addEventListener('pageshow',()=>set(false));})();
