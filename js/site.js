/* healthcare-professional gate (inner pages) */
(()=>{const g=document.getElementById('gate');if(!g)return;let ok=false;
try{ok=sessionStorage.getItem('req9.hcp')==='1'}catch(e){}
if(ok){g.hidden=true;return}
document.documentElement.classList.add('gated');
document.querySelectorAll('video').forEach(v=>v.pause());
const y=document.getElementById('gYes');y.focus();
y.onclick=()=>{try{sessionStorage.setItem('req9.hcp','1')}catch(e){}g.hidden=true;document.documentElement.classList.remove('gated');dispatchEvent(new Event('scroll'))};
})();
(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const go=(t,i)=>{const k=t.children[Math.max(0,Math.min(i,t.children.length-1))];t.scrollTo({left:k.offsetLeft,behavior:'smooth'})};
const idx=t=>Math.round(t.scrollLeft/t.clientWidth);

/* syringe callouts */
const co=document.getElementById('callouts');
if(co){
const top=[["01","Wide concave plunger rest"],["02","Matte surface"],["03","High-contrast scale"],["04","Moderate extrusion force"],["05","Balance and weight of glass"],["06","Minimal residue"]];
const bot=[["07","For small and large hands"],["08","Rigid rod with no play"],["09","Wide two-finger holder"],["10","Plunger stopper"],["11","Even plunger glide force"],["12","Luer lock"]];
co.innerHTML=top.map(c=>`<div class="co"><span>${esc(c[1])}</span><i>${c[0]}</i></div>`).join('')+bot.map(c=>`<div class="co bot"><span>${esc(c[1])}</span><i>${c[0]}</i></div>`).join('');
}

/* syringe slider */
const st=document.getElementById('strack');
if(st){
const vids=[...st.children].map(c=>c.querySelector('video'));
document.querySelector('.syr .arrows')?.addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(st,idx(st)+ +b.dataset.d)});
const sync=()=>{const i=idx(st),r=st.getBoundingClientRect(),vis=r.top<innerHeight&&r.bottom>0;vids.forEach((v,j)=>{if(!v)return;if(vis&&j===i)v.play().catch(()=>{});else v.pause()})};
let snd=false;const sb=document.getElementById('snd');
if(sb)sb.onclick=()=>{snd=!snd;sb.setAttribute('aria-pressed',snd);sb.setAttribute('aria-label',snd?'Sound off':'Sound on');vids.forEach(v=>{if(v&&/syringe/.test(v.currentSrc||v.src))v.muted=!snd});sync()};
st.addEventListener('scroll',sync,{passive:true});addEventListener('scroll',sync,{passive:true});addEventListener('load',sync);sync();
document.addEventListener('keydown',e=>{if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;const r=st.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)go(st,idx(st)+(e.key==='ArrowRight'?1:-1))});
}

/* before / after sliders */
document.querySelectorAll('.ba figure').forEach(f=>{const r=f.querySelector('input');const set=()=>f.style.setProperty('--x',r.value+'%');r.addEventListener('input',set);set()});

/* fibroblast vesicles */
const fib=document.querySelector('.fib');
if(fib){const pts=[[30,38],[44,40],[47,52],[33,55],[52,47],[41,61],[56,58],[27,47]];
pts.forEach(([x,y],i)=>{const d=document.createElement('span');d.className='ves';d.style.left=x+'%';d.style.top=y+'%';d.style.setProperty('--dx',((i%3)-1)*14+'px');d.style.setProperty('--dy',(((i+1)%3)-1)*10+'px');d.style.animationDelay=(i*.7)+'s';fib.appendChild(d)});}
})();

/* dot grid — 1:1 from REQ9 Lab site hero */
(()=>{const cv=document.querySelector('.hero-grid'),hero=document.querySelector('.hero');if(!cv||!cv.getContext)return;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;const ctx=cv.getContext('2d'),S=26;
let W,H,C,R,ox,oy,v,sd,mx=-9999,my=-9999,last=-1e9,p=0,vis=true,inn=false;
const size=()=>{const r=cv.getBoundingClientRect(),dpr=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);C=Math.ceil(W/S)+1;R=Math.ceil(H/S)+1;ox=(W-(C-1)*S)/2;oy=(H-(R-1)*S)/2;v=new Float32Array(C*R);sd=new Float32Array(C*R);for(let i=0;i<sd.length;i++){const x=Math.sin(i*12.9898)*43758.5453;sd[i]=x-Math.floor(x)}};
size();addEventListener('resize',size);
addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;last=performance.now();inn=mx>=0&&my>=0&&mx<=r.width&&my<=r.height},{passive:true});
if('IntersectionObserver'in window)new IntersectionObserver(en=>{vis=en.some(x=>x.isIntersecting)},{threshold:0}).observe(hero);
const frame=t=>{requestAnimationFrame(frame);if(!vis)return;
const active=inn&&(t-last<2200);p+=((active?1:0)-p)*.06;
const per=7600,ph=(t%per)/per,dist=H+W*.3+700,wpos=-350+ph*dist,won=reduce?0:(ph<.82?1:0),base=.17*(1-.6*p);
ctx.clearRect(0,0,W,H);
for(let j=0;j<R;j++)for(let i=0;i<C;i++){const k=j*C+i,x=ox+i*S,y=oy+j*S,dx=x-mx,dy=y-my;const m=p*Math.exp(-(dx*dx+dy*dy)/(2*120*120));const u=y*.95+x*.3-wpos;const wv=won*Math.exp(-(u*u)/(2*70*70));v[k]=Math.max(m,wv*.75)}
ctx.lineWidth=.7;
for(let j=0;j<R;j++)for(let i=0;i<C;i++){const k=j*C+i,a=v[k];if(a<.08)continue;const x=ox+i*S,y=oy+j*S;
if(i+1<C){const b=Math.min(a,v[k+1]);if(b>.06){ctx.strokeStyle='rgba(247,247,247,'+(b*.42).toFixed(3)+')';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+S,y);ctx.stroke()}}
if(j+1<R){const b=Math.min(a,v[k+C]);if(b>.06){ctx.strokeStyle='rgba(247,247,247,'+(b*.42).toFixed(3)+')';ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+S);ctx.stroke()}}}
for(let j=0;j<R;j++)for(let i=0;i<C;i++){const k=j*C+i,a=v[k],x=ox+i*S,y=oy+j*S,s=sd[k];let tw=0;
if(!reduce&&s>.965){const qq=((t/1000)*(.35+s)+s*40)%6;tw=qq<.6?Math.sin(qq/.6*Math.PI):0}
if(tw>.02&&s>.985){ctx.fillStyle='rgba(230,255,107,'+(.25+.75*tw).toFixed(3)+')';ctx.beginPath();ctx.arc(x,y,1.2+1.3*tw,0,6.2832);ctx.fill();continue}
const al=Math.min(1,base+.85*a+.6*tw),rr=.85+1.25*Math.max(a,tw*.6);ctx.fillStyle='rgba(247,247,247,'+al.toFixed(3)+')';ctx.beginPath();ctx.arc(x,y,rr,0,6.2832);ctx.fill()}};
requestAnimationFrame(frame)})();
/* distributors map */
(()=>{const tr=document.querySelector('.rtrack');if(!tr)return;
const tabs=[...document.querySelectorAll('.rtabs button[data-i]')],sl=[...tr.children];
const go=i=>{i=Math.max(0,Math.min(sl.length-1,i));tr.scrollTo({left:sl[i].offsetLeft-tr.offsetLeft,behavior:'smooth'})};
const cur=()=>Math.round(tr.scrollLeft/tr.clientWidth);
tabs.forEach(b=>b.onclick=()=>go(+b.dataset.i));
document.querySelectorAll('.rtabs .arr').forEach(b=>b.onclick=()=>go(cur()+ +b.dataset.d));
tr.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){go(cur()+1);e.preventDefault()}if(e.key==='ArrowLeft'){go(cur()-1);e.preventDefault()}});
let t;tr.addEventListener('scroll',()=>{hide();clearTimeout(t);t=setTimeout(()=>{const c=cur();tabs.forEach((b,i)=>b.setAttribute('aria-current',i===c))},80)});
const tip=document.getElementById('ctip'),N=document.getElementById('ctN'),St=document.getElementById('ctS'),A=document.getElementById('ctA'),sel=document.getElementById('dk');
let hl=null,ht;
function show(p){clearTimeout(ht);if(hl)hl.classList.remove('hl');hl=p;p.classList.add('hl');
 const on=p.classList.contains('on'),n=p.dataset.n;N.textContent=n;
 St.textContent=on?'Active office':'Country open';A.textContent=on?'Contact the office →':'Open an office →';A.dataset.n=n;A.classList.toggle('ofc',on);
 const svg=p.ownerSVGElement,pt=svg.createSVGPoint();pt.x=+p.dataset.x;pt.y=+p.dataset.y;const s=pt.matrixTransform(svg.getScreenCTM());
 tip.style.left=Math.max(130,Math.min(innerWidth-130,s.x))+'px';tip.style.top=Math.max(150,s.y)+'px';tip.hidden=false}
function hide(){if(hl)hl.classList.remove('hl');hl=null;tip.hidden=true}
tr.querySelectorAll('path.c:not(.off)').forEach(p=>{p.addEventListener('mouseenter',()=>show(p));p.addEventListener('click',e=>{e.stopPropagation();show(p)});p.addEventListener('mouseleave',()=>{ht=setTimeout(hide,450)})});
tip.addEventListener('mouseenter',()=>clearTimeout(ht));tip.addEventListener('mouseleave',()=>{ht=setTimeout(hide,300)});
document.addEventListener('click',e=>{if(!tip.contains(e.target))hide()});
A.addEventListener('click',()=>{if(sel&&A.dataset.n)sel.value=A.dataset.n;hide()});
const f=document.getElementById('dform');if(f)f.addEventListener('submit',e=>{e.preventDefault();f.querySelector('.ok').hidden=false;f.querySelector('button').disabled=true});
})();
/* science page reveal: fade-up + zoom-in (Таня 2026-12-11) */
(()=>{const root=document.querySelector('.sci2');if(!root)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const sel='.s-giant,.s-intro,.s-meta,.s-h,.s-sub,.s-lead,.s-k,.sc-card,.s-rows li,.s-years li,.s-kda,.s-bh,.s-scale,.s-refs>div,.s-note';
const els=[...root.querySelectorAll(sel)];
els.forEach(e=>{e.classList.add('rv');const sib=[...e.parentElement.children].filter(x=>x.matches(sel));const i=sib.indexOf(e);e.style.setProperty('--d',(Math.min(i,5)*0.09)+'s')});
root.querySelectorAll('.sem,.s-fib').forEach(e=>e.classList.add('rvz'));
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12,rootMargin:'0px 0px -6% 0px'});
root.querySelectorAll('.rv,.rvz').forEach(e=>io.observe(e));})();
/* blueprint video: play from start each time it scrolls into view */
/* accordion */
document.querySelectorAll('.acc li>button').forEach(function(b){b.addEventListener('click',function(){var li=b.parentNode,o=!li.classList.contains('open');li.parentNode.querySelectorAll('li.open').forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false')});if(o){li.classList.add('open');b.setAttribute('aria-expanded','true')}})});
/* lab carousel: crossfade, auto 6s, swipe */
(function(){var c=document.querySelector('.lcar');if(!c)return;var s=c.querySelectorAll('.lcs'),n=s.length,k=0,t;if(matchMedia('(prefers-reduced-motion: reduce)').matches||n<2)return;
function go(i){s[k].classList.remove('on');k=(i+n)%n;s[k].classList.add('on');arm()}
function arm(){clearTimeout(t);t=setTimeout(function(){go(k+1)},6000)}
var x0=null;c.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});c.addEventListener('touchend',function(e){if(x0==null)return;var d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>40)go(k+(d<0?1:-1));x0=null});
arm()})();
/* 2026-12-16 science SEM HUD: parallax by mouse / phone tilt + live readouts */
/* SEM zoom: buttons, double-click, ctrl/trackpad pinch, touch pinch, drag to pan */
(()=>{const h=document.querySelector('.semhud');if(!h)return;const mv=h.querySelector('.sh-move');
const MIN=1,MAX=5;const Z={z:1,tx:0,ty:0,gz:1,gtx:0,gty:0};h._zm=Z;
const mag=h.querySelector('.zmag'),fov=h.querySelector('.zfov'),lvl=h.querySelector('.zlvl');
const clamp=()=>{const W=h.clientWidth,H=h.clientHeight,ml=mv.offsetLeft,mt=mv.offsetTop,mw=mv.offsetWidth,mh=mv.offsetHeight,p=mw*.035;
 if(Z.gz<=1.0001){Z.gz=1;Z.gtx=0;Z.gty=0;return}Z.gtx=Math.min(-ml-p,Math.max(W-ml-Z.gz*mw+p,Z.gtx));Z.gty=Math.min(-mt-p,Math.max(H-mt-Z.gz*mh+p,Z.gty))};
const zoomAt=(nz,sx,sy)=>{nz=Math.max(MIN,Math.min(MAX,nz));const r=h.getBoundingClientRect();const px=sx-r.left-mv.offsetLeft,py=sy-r.top-mv.offsetTop;
 Z.gtx=px-(px-Z.gtx)*nz/Z.gz;Z.gty=py-(py-Z.gty)*nz/Z.gz;Z.gz=nz;clamp();h.classList.toggle('zoomed',nz>1.01);
 if(mag)mag.textContent=Math.round(4000*nz).toLocaleString('en-US');if(fov)fov.textContent=Math.round(120/nz);if(lvl)lvl.textContent='×'+nz.toFixed(1);const zb=h.querySelector('.zbar');if(zb)zb.textContent=+(10/nz).toFixed(1)};
Z.step=()=>{Z.z+=(Z.gz-Z.z)*.16;Z.tx+=(Z.gtx-Z.tx)*.16;Z.ty+=(Z.gty-Z.ty)*.16};
const ctr=()=>{const r=h.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
h.querySelector('.zin')?.addEventListener('click',e=>{e.stopPropagation();zoomAt(Z.gz*1.5,...ctr())});
h.querySelector('.zout')?.addEventListener('click',e=>{e.stopPropagation();zoomAt(Z.gz/1.5,...ctr())});
h.querySelector('.zrst')?.addEventListener('click',e=>{e.stopPropagation();zoomAt(1,...ctr())});
h.addEventListener('dblclick',e=>{if(e.target.closest('.sh-zoom'))return;zoomAt(Z.gz>1.01?1:2.5,e.clientX,e.clientY)});
h.addEventListener('wheel',e=>{if(!e.ctrlKey&&!(Z.gz>1.01&&e.shiftKey))return;e.preventDefault();zoomAt(Z.gz*Math.exp(-e.deltaY*.01),e.clientX,e.clientY)},{passive:false});
let drag=null;h.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||Z.gz<=1.01||e.target.closest('.sh-zoom'))return;drag=[e.clientX,e.clientY,Z.gtx,Z.gty];h.classList.add('drag')});
addEventListener('pointermove',e=>{if(!drag)return;Z.gtx=drag[2]+e.clientX-drag[0];Z.gty=drag[3]+e.clientY-drag[1];clamp()});
addEventListener('pointerup',()=>{drag=null;h.classList.remove('drag')});
let pin=null;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY),mid=t=>[(t[0].clientX+t[1].clientX)/2,(t[0].clientY+t[1].clientY)/2];
h.addEventListener('touchstart',e=>{if(e.touches.length===2){pin={d:dist(e.touches),z:Z.gz,m:mid(e.touches)}}},{passive:true});
h.addEventListener('touchmove',e=>{if(!pin||e.touches.length!==2)return;e.preventDefault();const m=mid(e.touches);Z.gtx+=m[0]-pin.m[0];Z.gty+=m[1]-pin.m[1];pin.m=m;zoomAt(pin.z*dist(e.touches)/pin.d,m[0],m[1])},{passive:false});
h.addEventListener('touchend',e=>{if(e.touches.length<2)pin=null});
addEventListener('resize',()=>{clamp()});
})();
(()=>{const h=document.querySelector('.semhud');if(!h)return;
const mv=h.querySelector('.sh-move'),vx=h.querySelector('.vx'),vy=h.querySelector('.vy'),cells=[...h.querySelectorAll('.grid i')],nums=[...h.querySelectorAll('.tbl b')],si=h.querySelector('.si');
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
let tx=0,ty=0,x=0,y=0,t0=performance.now(),last=0;
const set=(a,b)=>{tx=Math.max(-1,Math.min(1,a));ty=Math.max(-1,Math.min(1,b));last=performance.now()};
h.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(h.classList.contains('drag'))return;const r=h.getBoundingClientRect();set((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1)});
h.addEventListener('pointerleave',()=>{tx=ty=0});
const ori=e=>{if(e.gamma==null)return;set(e.gamma/25,(e.beta-40)/25)};
const askOri=()=>{const D=window.DeviceOrientationEvent;if(D&&typeof D.requestPermission==='function'){D.requestPermission().then(s=>{if(s==='granted')addEventListener('deviceorientation',ori)}).catch(()=>{})}else addEventListener('deviceorientation',ori)};
if(matchMedia('(pointer:coarse)').matches){askOri();h.addEventListener('touchstart',askOri,{once:true,passive:true})}
const f=n=>(n>=0?'+':'−')+Math.abs(n).toFixed(3);
function loop(now){const idle=now-last>2500;const ix=idle?Math.sin((now-t0)/3200)*.35:tx,iy=idle?Math.cos((now-t0)/4100)*.25:ty;
x+=(ix-x)*.06;y+=(iy-y)*.06;const Z=h._zm;Z.step();const pw=mv.offsetWidth*.03/Math.max(1,Z.z*.8);mv.style.transform=`translate3d(${(Z.tx+(red?0:-x*pw)).toFixed(2)}px,${(Z.ty+(red?0:-y*pw)).toFixed(2)}px,0) scale(${Z.z.toFixed(4)})`;
vx.textContent=f(x*.12);vy.textContent=f(-y*.12);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
setInterval(()=>{nums.forEach(b=>{const base=+b.dataset.f;b.textContent=(base+(Math.random()-.5)*.08).toFixed(2)});
cells.forEach(c=>{c.className='';const r=Math.random();if(r>.93)c.className='on';else if(r>.84)c.className='mid'});si.textContent=(0.9+Math.random()*.04).toFixed(2)},1100);
})();
/* SEM callouts: show the one(s) near the cursor; on touch, near the crosshair centre */
(()=>{const h=document.querySelector('.semhud');if(!h)return;const svg=h.querySelector('.sh-call');const cos=[...h.querySelectorAll('.sh-call .co')];
let px=null,py=null;const R=()=>Math.max(90,h.clientWidth*.07);
h.addEventListener('pointermove',e=>{if(e.pointerType==='mouse'){px=e.clientX;py=e.clientY}});
h.addEventListener('pointerleave',()=>{px=py=null});
const touch=matchMedia('(pointer:coarse)').matches;
function tick(){const m=svg.getScreenCTM();if(m){let cx=px,cy=py;if(touch){const r=h.getBoundingClientRect();cx=r.left+r.width/2;cy=r.top+r.height/2}
cos.forEach(g=>{const x=+g.dataset.x,y=+g.dataset.y;const sx=m.a*x+m.c*y+m.e,sy=m.b*x+m.d*y+m.f;const on=cx!=null&&Math.hypot(sx-cx,sy-cy)<R();g.classList.toggle('on',on)})}
requestAnimationFrame(tick)}requestAnimationFrame(tick)})();
/* SEM logs: typewriter on page entry (after HCP gate) */
(()=>{const ps=[...document.querySelectorAll('.semhud .sh-logs p')];if(!ps.length)return;
const src=ps.map(p=>p.innerHTML.split(/<br\s*\/?>/i).map(s=>{const d=document.createElement('div');d.innerHTML=s;return d.textContent}));
ps.forEach(p=>{p.style.minHeight=p.offsetHeight+'px';p.textContent=''});
const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
function run(){ps.forEach((p,i)=>{const lines=src[i];if(red){p.innerHTML=lines.join('<br>');return}
let li=0,ci=0;const cur=document.createElement('span');cur.className='cur';
const step=()=>{const done=lines.slice(0,li).join('\n');const cur_line=(lines[li]||'').slice(0,ci);
p.textContent='';(done?done+'\n':'').concat(cur_line).split('\n').forEach((t,k,a)=>{p.append(t);if(k<a.length-1)p.append(document.createElement('br'))});p.append(cur);
if(li>=lines.length){setTimeout(()=>cur.remove(),1800);return}
if(ci<lines[li].length){ci++;setTimeout(step,18+Math.random()*30)}else{li++;ci=0;setTimeout(step,140)}};
setTimeout(step,300+i*700)})}
const go=()=>{if(document.documentElement.classList.contains('gated')){setTimeout(go,200);return}run()};go()})();
/* 2026-12-16 site-wide: text reveal on scroll + gentle block parallax (Таня) */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const EX='.syrmark,.ihdr,header,footer,nav,.gate,.semhud,.fib,.lcar,.dmap,.map,form,button,.fibrow,.fibl';
const ok=e=>{if(e.closest(EX)||e.closest('.mk,.wf')||(e.parentElement&&e.parentElement.closest('.rv'))||!e.textContent.trim())return false;
 if(e.querySelector('h1,h2,h3,h4,p,li,img,svg,video'))return false;const cs=getComputedStyle(e);if(cs.display==='none'||cs.position==='fixed')return false;e.classList.remove('rv','rv2','rvw');return true};
/* words → spans, each remembers its inline ancestors (so colour spans survive regrouping) */
const words=e=>{const W=[];const walk=(n,anc)=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const fr=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(t=>{if(!t)return;if(/^\s+$/.test(t)){fr.appendChild(document.createTextNode(' '));return}const w=document.createElement('span');w.className='w';w.textContent=t;w._anc=anc;W.push(w);fr.appendChild(w)});c.replaceWith(fr)}else if(c.nodeType===1&&c.tagName!=='BR')walk(c,anc.concat(c))})};walk(e,[]);return W};
/* 1) headings: mask line reveal (blumjeffrey #intro h1): each line slides up out of its own clip */
const HS=[...document.querySelectorAll('h1,h2,h3')].filter(ok);
HS.forEach(e=>{e._orig=e.innerHTML;e.classList.add('mk')});
const buildLines=e=>{const W=words(e);const L=[];let top=null;W.forEach(w=>{const t=Math.round(w.offsetTop);if(top===null||Math.abs(t-top)>4){L.push([]);top=t}L[L.length-1].push(w)});
 e.innerHTML='';L.forEach((ws,i)=>{const ln=document.createElement('span');ln.className='ln';const sp=document.createElement('span');sp.style.transitionDelay=(i*.1)+'s';
  ws.forEach((w,j)=>{let node=document.createTextNode(w.textContent);for(let k=w._anc.length-1;k>=0;k--){const c=w._anc[k].cloneNode(false);c.appendChild(node);node=c}if(j)sp.appendChild(document.createTextNode(' '));sp.appendChild(node)});
  ln.appendChild(sp);e.appendChild(ln)});return L.length};
const build=()=>HS.forEach(e=>{if(e.classList.contains('in')||e.classList.contains('done'))return;e.innerHTML=e._orig;e._n=buildLines(e);e.classList.add('mb')});
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(build);let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(build,200)});
const showH=e=>{const go=()=>{e.classList.add('in');setTimeout(()=>{e.innerHTML=e._orig;e.classList.add('done')},(e._n||1)*100+1300)};if(e.classList.contains('mb'))requestAnimationFrame(go);else setTimeout(()=>showH(e),80)};
/* 2) text: words fill from dim to full as you scroll through it (blumjeffrey #intro .state) */
/* Таня 2026-12-18: проявлення слів на описових текстах ВИМКНЕНО (лише заголовки .mk). Повернути: WF=true — слова p,li,h4,blockquote,.k2,.s-k опацитi .14→1 за скролом. Копія: site-v55-wordfill-ON.js */
const WF=false;
const PS=WF?[...document.querySelectorAll('p,li,h4,blockquote,.k2,.s-k')].filter(ok):[];
PS.forEach(e=>{e._w=words(e);e.classList.add('wf')});
const ready=()=>!document.documentElement.classList.contains('gated');
const pend=new Set();
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){io.unobserve(x.target);if(ready())showH(x.target);else pend.add(x.target)}}),{threshold:.2,rootMargin:'0px 0px -8% 0px'});
HS.forEach(e=>io.observe(e));
new MutationObserver(()=>{if(ready()&&pend.size){[...pend].forEach(showH);pend.clear()}}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
let live=PS.slice(),q=false;
const fill=()=>{q=false;if(!ready())return;const H=innerHeight;const end=scrollY+H>=document.documentElement.scrollHeight-4;live=live.filter(e=>{const r=e.getBoundingClientRect();if(r.top>H)return true;
 const p=end?1:Math.max(0,Math.min(1,(H*.9-r.top)/(H*.9-H*.45+r.height*.6)));const n=e._w.length;e._w.forEach((w,i)=>{const o=Math.max(0,Math.min(1,p*(n+3)-i));w.style.opacity=(.14+.86*o).toFixed(3)});
 if(p>=1){e._w.forEach(w=>w.style.opacity='');e.classList.add('done');return false}return true})};
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(fill)}},{passive:true});addEventListener('resize',fill);
new MutationObserver(fill).observe(document.documentElement,{attributes:true,attributeFilter:['class']});fill();
/* parallax: blocks drift at slightly different speeds */
const PX='.pkc,.faces>*,.sc-card,.s-years li,.s-kda,.mgrid>*,.labcap,.nums2>*,.codecards>*,.ccard,.card,.lpanel,[data-px]';
const bl=[...document.querySelectorAll(PX)].filter(e=>!e.closest('.hero,.syr,.ihdr,.gate,.semhud'));
bl.forEach((e,i)=>{e._k=e.dataset.px?+e.dataset.px:[.05,.09,.07][i%3];e.style.willChange='translate'});
const MQ=matchMedia('(max-width:860px)');const SW='.s-grid3,.sb-3,.wk-stage,.bams,.bpfigs,.lcar';
let tick=false;function upd(){tick=false;const H=innerHeight;bl.forEach(e=>{if(MQ.matches&&e.closest(SW)){if(e.style.translate)e.style.translate='';return}const r=e.getBoundingClientRect();if(r.bottom<-200||r.top>H+200)return;
 const c=(r.top+r.height/2-H/2);const y=Math.max(-48,Math.min(48,-c*e._k));e.style.translate='0 '+y.toFixed(1)+'px'})}
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(upd)}},{passive:true});addEventListener('resize',upd);upd();
})();
/* home hero entrance: soft diagonal fade-in sweep, driven per frame (works in Safari too) (Таня 2026-12-16) */
(()=>{const t=document.querySelector('.hero .title');if(!t||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
const set=v=>{t.style.webkitMaskImage=v;t.style.maskImage=v};
const g=p=>{const a=-45+p*175;return 'linear-gradient(120deg,#000 '+a.toFixed(1)+'%,rgba(0,0,0,0) '+(a+45).toFixed(1)+'%)'};
t.classList.add('hd');set(g(0));
const run=()=>{const D=2600,t0=performance.now();const f=n=>{let p=Math.min(1,(n-t0)/D);p=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;set(g(p));if(p<1)requestAnimationFrame(f);else{set('');t.classList.remove('hd')}};requestAnimationFrame(f)};
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(()=>setTimeout(run,500))})();
/* home .pano: the photo slides inside its window as you scroll (Таня 2026-12-16) */
(()=>{const w=document.querySelector('.pano'),im=w&&w.querySelector('img');if(!im)return;let q=false;
const f=()=>{q=false;const r=w.getBoundingClientRect(),H=innerHeight;if(r.bottom<-50||r.top>H+50)return;const d=im.offsetHeight-w.offsetHeight;if(d<=0)return;
 const p=Math.max(0,Math.min(1,(H-r.top)/(H+r.height)));const a=Math.min(im.offsetHeight*.025,innerWidth*.025);im.style.transform='translate3d(0,'+(-im.offsetHeight*.035-(p-.5)*2*a).toFixed(1)+'px,0)'};
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(f)}},{passive:true});addEventListener('resize',f);im.addEventListener('load',f);f()})();
/* science: «ФІБРОБЛАСТ» width = width of the experiment text column (left edge = text left, right edge = longest line) (Таня) */
(()=>{const h=document.querySelector('.s-fib .fhd h3'),p=h&&h.nextElementSibling;if(!h||!p)return;
const fit=()=>{if(innerWidth<761){h.style.fontSize='';return} const r=document.createRange();r.selectNodeContents(p);const rs=[...r.getClientRects()];if(!rs.length)return;const L=Math.min(...rs.map(x=>x.left)),R=Math.max(...rs.map(x=>x.right));
 h.style.fontSize='';const r2=document.createRange();r2.selectNodeContents(h);const w=r2.getBoundingClientRect().width;const fs=parseFloat(getComputedStyle(h).fontSize);h.style.fontSize=(fs*(R-L)/w).toFixed(2)+'px'};
(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fit);let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fit,150)})})();
/* blueprint labels: show when the drawing is complete; FIG photos by tap on touch */
(function(){var w=document.querySelector('.bpw');if(!w)return;
function mesh(done){var sy=w.querySelector('.bpsy'),im=w.querySelector('.bpsyr');if(!sy||!im)return done();var cv=document.createElement('canvas'),gl=cv.getContext('webgl',{alpha:false,antialias:false});if(!gl)return done();var tm=new Image();tm.src='img/bp-syringe-t.png';
Promise.all([im.decode?im.decode():Promise.resolve(),tm.decode?tm.decode():Promise.resolve()]).then(function(){cv.width=im.naturalWidth;cv.height=im.naturalHeight;cv.className='bpsyc';
function sh(t,src){var o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return o}
var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'));
gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D M;uniform sampler2D Q;uniform float t;void main(){vec3 c=texture2D(M,v).rgb;float T=texture2D(Q,v).r*3.;float a=smoothstep(T-.03,T+.24,t);float g=dot(c,vec3(.3,.59,.11));float u=clamp(dot(v-vec2(.04,.97),vec2(.94,-.87))/1.6413,0.,1.);float f=smoothstep(2.+u*.7,2.5+u*.7,t);gl_FragColor=vec4(mix(vec3(g),c,f)*a,1.);}'));
gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return done();gl.useProgram(pr);
var b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);var lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
function tx(u,img,n){var x=gl.createTexture();gl.activeTexture(gl.TEXTURE0+u);gl.bindTexture(gl.TEXTURE_2D,x);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,n?gl.NEAREST:gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,n?gl.NEAREST:gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)}
tx(0,im,0);tx(1,tm,1);gl.uniform1i(gl.getUniformLocation(pr,'M'),0);gl.uniform1i(gl.getUniformLocation(pr,'Q'),1);var ut=gl.getUniformLocation(pr,'t');
gl.viewport(0,0,cv.width,cv.height);gl.uniform1f(ut,0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);sy.insertBefore(cv,im);sy.classList.add('gl');requestAnimationFrame(function(){sy.classList.add('go')});
var t0=null,END=3.4,lab=false;function fr(ts){if(t0===null)t0=ts;var t=(ts-t0)/1000;gl.uniform1f(ut,Math.min(t,END));gl.drawArrays(gl.TRIANGLE_STRIP,0,4);if(!lab&&t>2.9){lab=true;done()}if(t<END)requestAnimationFrame(fr)}requestAnimationFrame(fr)}).catch(function(){done()})}
function go(){w.classList.add('in');mesh(function(){w.classList.add('lab')})}
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!('IntersectionObserver' in window)){w.classList.add('in','lab')}else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.disconnect();var g=function(){go()};if(document.documentElement.classList.contains('gated')){var t=setInterval(function(){if(!document.documentElement.classList.contains('gated')){clearInterval(t);g()}},200)}else g()}})},{threshold:.3});io.observe(w)}
(w.closest('.bp')||w).querySelectorAll('.bpf').forEach(function(b){b.addEventListener('click',function(){if(matchMedia('(hover: hover)').matches)return;var on=!b.classList.contains('on');w.querySelectorAll('.bpf.on').forEach(function(x){x.classList.remove('on')});if(on)b.classList.add('on')})});
document.addEventListener('click',function(e){if(!e.target.closest('.bpf'))(w.closest('.bp')||w).querySelectorAll('.bpf.on').forEach(function(x){x.classList.remove('on')})})})();



/* 2026-12-17 SOON glass cards react to mouse: tilt + moving glare */
(function(){if(!matchMedia('(hover: hover)').matches)return;document.querySelectorAll('.pk3-it:not(.on) .pk3-im').forEach(function(el){var it=el.closest('.pk3-it'),raf=0;
function set(x,y,on){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){el.style.setProperty('--rx',(0).toFixed(2)+'deg');el.style.setProperty('--ry',(0).toFixed(2)+'deg');el.style.setProperty('--mx',(x*100).toFixed(1)+'%');el.style.setProperty('--my',(y*100).toFixed(1)+'%');el.style.setProperty('--px',(0).toFixed(1)+'px');el.style.setProperty('--py',(on?(y-.5)*-16:0).toFixed(1)+'px');el.classList.toggle('tilt',on)})}
it.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();set(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)),true)});
it.addEventListener('pointerleave',function(){set(.5,.5,false)})})})();

/* amino hero photo follows mouse a little */
(function(){var h=document.querySelector('.phero2');if(!h||!matchMedia('(hover: hover)').matches)return;var im=h.querySelector('.bg');
h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;im.style.setProperty('--hx2',(x*-18).toFixed(1)+'px');im.style.setProperty('--hy2',(y*-12).toFixed(1)+'px')});
h.addEventListener('pointerleave',function(){im.style.setProperty('--hx2','0px');im.style.setProperty('--hy2','0px')})})();
;(function(){document.querySelectorAll('.rtabs .rdd span').forEach(function(s){var n=s.dataset.n;function set(on){document.querySelectorAll('.rmap .c[data-n="'+n+'"]').forEach(function(c){c.classList.toggle('hl',on)})}s.addEventListener('mouseenter',function(){set(true)});s.addEventListener('mouseleave',function(){set(false)})})})();
;(function(){document.querySelectorAll('#net .nch:not(.on)').forEach(function(a){a.addEventListener('click',function(){var s=document.querySelector('.dform select');if(!s)return;var n=a.dataset.n;for(var i=0;i<s.options.length;i++){if(s.options[i].text===n||s.options[i].value===n){s.selectedIndex=i;break}}})})})();
;(function(){var t=document.querySelector('.rtabs');if(!t||!document.querySelector('#net .nreg'))return;function sync(){var b=t.querySelector('button[aria-current="true"]');var i=b?b.dataset.i:'0';document.querySelectorAll('#net .nreg,.dside .rtx').forEach(function(n){n.classList.toggle('cur',n.dataset.i===i)})}new MutationObserver(sync).observe(t,{subtree:true,attributes:true,attributeFilter:['aria-current']});sync()})();
;(function(){var t=document.querySelector('.rtabs'),tr=document.querySelector('.rtrack');if(!t||!tr)return;var s=[].slice.call(tr.querySelectorAll('.rg'));function fit(){var b=t.querySelector('button[aria-current="true"]');var i=b?+b.dataset.i:0;if(s[i])tr.style.height=s[i].offsetHeight+'px'}new MutationObserver(fit).observe(t,{subtree:true,attributes:true,attributeFilter:['aria-current']});addEventListener('resize',fit);addEventListener('load',fit);fit()})();
;(function(){var m=document.getElementById('cmod');if(!m)return;var f=m.querySelector('form'),S=document.getElementById('cmS'),ok=f.querySelector('.ok');function open(n){S.textContent=n;ok.hidden=true;f.reset();m.hidden=false;setTimeout(function(){f.querySelector('input').focus()},50)}function close(){m.hidden=true}m.querySelectorAll('[data-x]').forEach(function(x){x.addEventListener('click',close)});addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden)close()});f.addEventListener('submit',function(e){e.preventDefault();ok.hidden=false});document.addEventListener('click',function(e){var s=e.target.closest('.rtabs .rdd span[data-n],#net .nch.on,#ctA.ofc');if(!s)return;e.preventDefault();e.stopPropagation();var t=document.getElementById('ctip');if(t)t.hidden=true;open(s.dataset.n)},true)})();
document.querySelectorAll('.batab').forEach(b=>b.addEventListener('click',()=>{const m=b.dataset.m;document.querySelectorAll('.batab').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});document.querySelectorAll('.bams .ba').forEach(g=>g.classList.toggle('on',g.dataset.m===m))}));

/* 2026-12-19 MOBILE: burger + full-screen menu (Таня, принципи «Інша Жінка») */
(()=>{const nav=document.querySelector('.ihdr .nav, .hero .nav');if(!nav)return;
const links=[...nav.querySelectorAll('.links a')].filter(a=>!a.classList.contains('hlogo'));
const L=[['index.html','About us'],['line.html','Line'],['amino.html','REQ9/AMINOCODE'],['science.html','R&D/Science'],['distributors.html','Distributors']];
const cur=(location.pathname.split('/').pop()||'index.html');
const ph=nav.querySelector('.hph'),ic=[...nav.querySelectorAll('.hct .hic')],lang=nav.querySelector('.lang1');
const m=document.createElement('div');m.className='mnav';m.id='mnav';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Menu');
m.innerHTML='<div class="mnav-top"><img src="img/req9-logo.svg" alt="REQ9"><button type="button" class="mnav-x" aria-label="Close menu"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>'
 +'<nav class="mnav-l" aria-label="Mobile menu">'+L.map((x,i)=>'<a href="'+x[0]+'"'+(x[0]===cur?' aria-current="page"':'')+'>'+x[1]+'<i>0'+(i+1)+'</i></a>').join('')+'</nav>'
 +'<div class="mnav-c">'+(ph?'<a class="ph" href="'+ph.getAttribute('href')+'">'+ph.textContent+'</a>':'')+ic.map(a=>'<a href="'+a.getAttribute('href')+'"'+(a.target?' target="_blank" rel="noopener"':'')+'>'+a.innerHTML+a.getAttribute('aria-label')+'</a>').join('')/* EN removed (Таня 2026-12-19) */+'</div>';
document.body.appendChild(m);
const b=document.createElement('button');b.type='button';b.className='burger';b.setAttribute('aria-label','Menu');b.setAttribute('aria-expanded','false');b.setAttribute('aria-controls','mnav');
b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 8h18M3 16h18"/></svg>';
nav.appendChild(b);
const set=o=>{document.documentElement.classList.toggle('menu-open',o);b.setAttribute('aria-expanded',String(o));if(o)m.querySelector('.mnav-x').focus();else b.focus({preventScroll:true})};
b.addEventListener('click',()=>set(true));m.querySelector('.mnav-x').addEventListener('click',()=>set(false));
m.addEventListener('click',e=>{if(e.target.closest('.mnav-l a,.mnav .btn'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.documentElement.classList.contains('menu-open'))set(false)});
matchMedia('(min-width:861px)').addEventListener('change',e=>{if(e.matches)set(false)});})();
/* 2026-12-19 MOBILE: vertical posters to match the vertical videos */
(()=>{if(!matchMedia('(max-width:860px) and (orientation:portrait)').matches)return;document.querySelectorAll('video[data-mposter]').forEach(v=>v.poster=v.dataset.mposter)})();

/* 2026-12-19 MOBILE line products: description opens by tap on the card (Таня) */
document.addEventListener('click',e=>{const c=e.target.closest('.pk3-card');if(!c||!matchMedia('(max-width:860px)').matches)return;e.preventDefault();const it=c.closest('.pk3-it');const o=!it.classList.contains('open');it.classList.toggle('open',o);c.setAttribute('aria-expanded',String(o))});

/* mobile: specification opens by tap */
document.querySelectorAll('.pdp-sh').forEach(h=>{h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded','false');const tg=()=>{if(!matchMedia('(max-width:860px)').matches)return;const o=!h.classList.contains('open');h.classList.toggle('open',o);h.setAttribute('aria-expanded',String(o))};h.addEventListener('click',tg);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})});

/* mobile science: research cards open by tap */
document.querySelectorAll('.sb-3 .sb-c').forEach(c=>{const h=c.querySelector('h3');if(!h)return;h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded','false');const tg=()=>{if(!matchMedia('(max-width:860px)').matches)return;const o=!c.classList.contains('open');c.classList.toggle('open',o);h.setAttribute('aria-expanded',String(o))};h.addEventListener('click',tg);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}})});
/* fibroblast dots: 7px lime + pulse like the syringe dots, small number beside */
(function(){const sv=document.querySelector('.s-fib .fibk');if(!sv)return;const fit=()=>{const b=sv.getBoundingClientRect();if(!b.width)return;const k=Math.max(b.width/2450,b.height/1254);sv.querySelectorAll('.m').forEach(c=>c.setAttribute('r',(3.5/k).toFixed(2)));sv.querySelectorAll('.r').forEach(c=>{c.setAttribute('r',(3.5/k).toFixed(2));c.style.strokeWidth=(1.5/k).toFixed(2)});sv.querySelectorAll('.n').forEach(t=>{const g=t.parentNode.querySelector('.m');t.setAttribute('x',(+g.getAttribute('cx')+9/k).toFixed(1));t.style.fontSize=(11/k).toFixed(1)+'px'})};fit();addEventListener('resize',fit)})();
/* distributors map: two-finger pinch zoom + one-finger pan when zoomed (mobile) */
(function(){const maps=document.querySelectorAll('.rmap');if(!maps.length)return;
maps.forEach(m=>{const sv=m.querySelector('svg');if(!sv)return;let z=1,tx=0,ty=0,st=null;
m.style.overflow='hidden';m.style.touchAction='pan-x pan-y';sv.style.transformOrigin='0 0';sv.style.willChange='transform';
const cl=()=>{const R=sv.getBoundingClientRect(),W=R.width/(R.width?(sv._z||1):1),H=R.height/(sv._z||1);tx=Math.min(0,Math.max(W-W*z,tx));ty=Math.min(0,Math.max(H-H*z,ty))};
const ap=()=>{sv._z=z;sv.style.transform=z>1.001?`translate(${tx}px,${ty}px) scale(${z})`:'';m.classList.toggle('zoomed',z>1.001);m.style.touchAction=z>1.001?'none':'pan-x pan-y'};
const pt=(t)=>{const r=sv.getBoundingClientRect();return [t.clientX-(r.left-tx),t.clientY-(r.top-ty)]};
m.addEventListener('touchstart',e=>{if(e.touches.length===2){const a=pt(e.touches[0]),b=pt(e.touches[1]);st={d:Math.hypot(a[0]-b[0],a[1]-b[1]),cx:(a[0]+b[0])/2,cy:(a[1]+b[1])/2,z,tx,ty}}else if(e.touches.length===1&&z>1.001){const a=pt(e.touches[0]);st={p:1,x:a[0],y:a[1],tx,ty}}},{passive:true});
m.addEventListener('touchmove',e=>{if(!st)return;if(e.touches.length===2&&st.d){e.preventDefault();e.stopPropagation();const a=pt(e.touches[0]),b=pt(e.touches[1]);const d=Math.hypot(a[0]-b[0],a[1]-b[1]);const nz=Math.min(5,Math.max(1,st.z*d/st.d));const cx=(a[0]+b[0])/2,cy=(a[1]+b[1])/2;const ux=(st.cx-st.tx)/st.z,uy=(st.cy-st.ty)/st.z;z=nz;tx=cx-ux*z;ty=cy-uy*z;cl();ap()}else if(e.touches.length===1&&st.p){e.preventDefault();e.stopPropagation();const a=pt(e.touches[0]);tx=st.tx+a[0]-st.x;ty=st.ty+a[1]-st.y;cl();ap()}},{passive:false});
m.addEventListener('touchend',e=>{if(e.touches.length===0)st=null;else if(e.touches.length===1&&z>1.001){const a=pt(e.touches[0]);st={p:1,x:a[0],y:a[1],tx,ty}}});
let lt=0,mx=0,tap=true;m.addEventListener('touchstart',e=>{if(e.touches.length>1)tap=false;else{tap=true;mx=0}},{passive:true});m.addEventListener('touchmove',()=>{mx++;if(mx>2)tap=false},{passive:true});m.addEventListener('touchend',e=>{if(e.touches.length||!tap)return;const n=Date.now();if(n-lt<300&&z>1.001){z=1;tx=ty=0;ap();lt=0;return}lt=n});
});})();
/* fibroblast callouts: plate fits its text (Таня 19.12) */
(function(){const sv=document.querySelector('.s-fib .fibk');if(!sv)return;const fitR=()=>{sv.querySelectorAll('g.fk').forEach(g=>{const r=g.querySelector('rect');if(!r||getComputedStyle(r).display==='none')return;const ts=[...g.querySelectorAll('text:not(.n)')];if(!ts.length)return;let x1=-1e9,y0=1e9,y1=-1e9;ts.forEach(t=>{const b=t.getBBox();x1=Math.max(x1,b.x+b.width);y0=Math.min(y0,b.y);y1=Math.max(y1,b.y+b.height)});const x=+r.getAttribute('x'),pad=+ts[0].getAttribute('x')-x;r.setAttribute('width',(x1-x+pad).toFixed(1));r.setAttribute('y',(y0-pad*.6).toFixed(1));r.setAttribute('height',(y1-y0+pad*1.2).toFixed(1))})};(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fitR);addEventListener('resize',fitR)})();
/* plate straddling two sections: next section starts below the plate + gap (Таня 19.12) */
(function(){const pl=document.querySelector('#code .code2');if(!pl)return;const sec=pl.closest('section'),nx=sec&&sec.nextElementSibling;if(!nx)return;const fit=()=>{const gap=Math.min(100,Math.max(40,innerWidth*.07));nx.style.paddingTop=(pl.offsetHeight/2+gap).toFixed(0)+'px'};(document.fonts&&document.fonts.ready?document.fonts.ready:Promise.resolve()).then(fit);addEventListener('resize',fit);addEventListener('load',fit)})();
/* mobile before/after: drag only near the handle, elsewhere the row swipes (Таня 19.12) */
(function(){if(!matchMedia('(max-width:860px)').matches)return;document.querySelectorAll('.bams .ba figure').forEach(f=>{const r=f.querySelector('input');if(!r)return;let drag=false;const pos=x=>{const b=f.getBoundingClientRect();const v=Math.max(0,Math.min(100,(x-b.left)/b.width*100));r.value=v;f.style.setProperty('--x',v+'%')};
f.addEventListener('touchstart',e=>{const t=e.touches[0],b=f.getBoundingClientRect();const hx=b.left+b.width*(+r.value)/100;drag=Math.abs(t.clientX-hx)<34},{passive:true});
f.addEventListener('touchmove',e=>{if(!drag)return;e.preventDefault();pos(e.touches[0].clientX)},{passive:false});
f.addEventListener('touchend',()=>{drag=false},{passive:true})})})();
/* mobile before/after: arrows + counter as a sure way to change view (Таня 19.12) */
(function(){const bm=document.querySelector('.bams');if(!bm)return;const nav=document.createElement('div');nav.className='banav';nav.innerHTML='<button type="button" class="ba-p" aria-label="Previous view">←</button><span class="bc">1 / 3</span><button type="button" class="ba-n" aria-label="Next view">→</button>';bm.after(nav);
const cur=()=>bm.querySelector('.ba.on');const figs=()=>[...cur().querySelectorAll('figure')];
const idx=()=>{const r=cur(),fs=figs();let best=0,d=1e9;fs.forEach((f,i)=>{const x=Math.abs(f.offsetLeft-r.offsetLeft-r.scrollLeft);if(x<d){d=x;best=i}});return best};
const upd=()=>{const fs=figs();nav.querySelector('.bc').textContent=(idx()+1)+' / '+fs.length};
const go=k=>{const r=cur(),fs=figs();const i=Math.max(0,Math.min(fs.length-1,idx()+k));r.scrollTo({left:fs[i].offsetLeft-r.offsetLeft,behavior:'smooth'});setTimeout(upd,450)};
nav.querySelector('.ba-p').addEventListener('click',()=>go(-1));nav.querySelector('.ba-n').addEventListener('click',()=>go(1));
bm.querySelectorAll('.ba').forEach(b=>b.addEventListener('scroll',()=>{clearTimeout(b._t);b._t=setTimeout(upd,80)},{passive:true}));
document.querySelectorAll('.batab').forEach(t=>t.addEventListener('click',()=>setTimeout(()=>{cur().scrollLeft=0;upd()},30)));upd()})();
/* amino mobile: title is the toggle for key facts + description (Таня 19.12) */
(function(){const h=document.querySelector('.pdp-h');if(!h)return;const mq=matchMedia('(max-width:900px)');const set=()=>{if(mq.matches){h.setAttribute('role','button');h.setAttribute('tabindex','0');h.setAttribute('aria-expanded',h.classList.contains('open'))}else{h.removeAttribute('role');h.removeAttribute('tabindex');h.removeAttribute('aria-expanded')}};
const tg=()=>{if(!mq.matches)return;h.classList.toggle('open');set()};h.addEventListener('click',tg);h.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tg()}});set();mq.addEventListener&&mq.addEventListener('change',set)})();
