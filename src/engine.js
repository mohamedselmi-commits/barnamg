/* ================= animation engine ================= */
const G=158,R=Math.PI/180,LN={t:38,n:5,r:8,ua:23,fa:21,th:33,sh:33,ft:10};
const ld=(a,l)=>[Math.sin(a*R)*l,Math.cos(a*R)*l];
const td=(a,l)=>[Math.sin(a*R)*l,-Math.cos(a*R)*l];
const ad=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const NUM=['t','th','sh','th2','sh2','ua','fa','ua2','fa2','ft','ft2','hd','cv'];
function full(k){const p=Object.assign({t:0,th:0,sh:0,ua:0,fa:0,ft:90,cv:0},k);
 if(p.th2==null)p.th2=p.th;if(p.sh2==null)p.sh2=p.sh;if(p.ft2==null)p.ft2=p.ft;if(p.ua2==null)p.ua2=p.ua;if(p.fa2==null)p.fa2=p.fa;
 if(p.ar){p.ua-=p.t;p.fa-=p.t;p.ua2-=p.t;p.fa2-=p.t}
 if(p.hd==null)p.hd=p.t;return p}
function rel(p){const o={h:[0,0]};o.s=td(p.t,LN.t);o.n=ad(o.s,td(p.hd,LN.n));o.hd=ad(o.s,td(p.hd,LN.n+LN.r));
 o.k1=ld(p.th,LN.th);o.a1=ad(o.k1,ld(p.sh,LN.sh));o.t1=ad(o.a1,ld(p.ft,LN.ft));
 o.k2=ld(p.th2,LN.th);o.a2=ad(o.k2,ld(p.sh2,LN.sh));o.t2=ad(o.a2,ld(p.ft2,LN.ft));
 o.e1=ad(o.s,ld(p.ua,LN.ua));o.w1=ad(o.e1,ld(p.fa,LN.fa));o.e2=ad(o.s,ld(p.ua2,LN.ua));o.w2=ad(o.e2,ld(p.fa2,LN.fa));return o}
const JM={hip:'h',ankle:'a1',ankle2:'a2',toe:'t1',toe2:'t2',knee:'k1',knee2:'k2',wrist:'w1',wrist2:'w2',shoulder:'s'};
const hipAt=(o,an)=>{const j=o[JM[an[0]]];return[an[1]-j[0],an[2]-j[1]]};

const AN={
/*AN*/
};
for(const k in AN){const a=AN[k];if(a.like){const b=AN[a.like];const o=Object.assign({},b,a);delete o.like;AN[k]=o}}

function prep(A){if(A._p)return;
 A._p=A.fv?A.k.map(k=>Object.assign({ab:0,fb:0,hx:0,hy:0,ox:0,oy:0,lk:0,sp:0,kw:0,ks:0},k)):A.k.map(k=>{const f=full(k);f.an=k.an||A.an||['hip',120,110];return f});
 A._T=A.k.reduce((s,k)=>s+(k.h||0)+(k.d==null?800:k.d),0)}
const ease=x=>.5-.5*Math.cos(Math.PI*x);
function tl(A,ms){let t=((ms%A._T)+A._T)%A._T;const K=A.k;
 for(let i=0;i<K.length;i++){const h=K[i].h||0,d=K[i].d==null?800:K[i].d;if(t<h)return[i,i,0];t-=h;if(t<d)return[i,(i+1)%K.length,ease(t/d)];t-=d}
 return[0,0,0]}
function mixS(a,b,x){const p={};for(const n of NUM)p[n]=a[n]+(b[n]-a[n])*x;const o=rel(p),Ha=hipAt(o,a.an),Hb=hipAt(o,b.an);return{o,cv:p.cv,H:[Ha[0]+(Hb[0]-Ha[0])*x,Ha[1]+(Hb[1]-Ha[1])*x]}}
function mixF(a,b,x){const p={};for(const n of['ab','fb','hx','hy','ox','oy','lk','sp','kw','ks'])p[n]=a[n]+(b[n]-a[n])*x;return p}

const CS={};
function readCS(){const g=getComputedStyle(document.documentElement);const v=(n,d)=>(g.getPropertyValue(n)||'').trim()||d;CS.fig=v('--fig','#10223a');CS.prop=v('--prop','#8a9db2');CS.bg=v('--card','#f2f6fa');CS.acc=v('--acc','#ff7a1a')}
function ln(c,x1,y1,x2,y2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
function pl(c,a){c.beginPath();c.moveTo(a[0][0],a[0][1]);for(let i=1;i<a.length;i++)c.lineTo(a[i][0],a[i][1]);c.stroke()}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath()}
function plate(c,p){c.beginPath();c.arc(p[0],p[1],10.5,0,7);c.fillStyle=CS.bg;c.fill();c.strokeStyle=CS.acc;c.lineWidth=3;c.stroke();c.fillStyle=CS.acc;c.beginPath();c.arc(p[0],p[1],2.3,0,7);c.fill()}
function dumb(c,p){c.fillStyle=CS.acc;rr(c,p[0]-5,p[1]-4,10,8,2.5);c.fill()}
function pack(c,p,dx,dy,w,h){c.fillStyle=CS.acc;rr(c,p[0]+dx-w/2,p[1]+dy-h/2,w,h,4);c.fill()}
const PR={
bench:[0,(c,q)=>{c.fillStyle=CS.prop;c.fillRect(q[1],q[3],q[2]-q[1],6);c.strokeStyle=CS.prop;c.lineWidth=3;ln(c,q[1]+6,q[3]+6,q[1]+6,G);ln(c,q[2]-6,q[3]+6,q[2]-6,G)}],
box:[0,(c,q)=>{c.fillStyle=CS.prop;c.globalAlpha=.3;c.fillRect(q[1],q[3],q[2]-q[1],G-q[3]);c.globalAlpha=1;c.strokeStyle=CS.prop;c.lineWidth=2.5;c.strokeRect(q[1],q[3],q[2]-q[1],G-q[3])}],
wall:[0,(c,q)=>{c.fillStyle=CS.prop;c.globalAlpha=.5;c.fillRect(q[1]-7,6,7,G-6);c.globalAlpha=1}],
chair:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=4;ln(c,q[1],q[3],q[2],q[3]);ln(c,q[1]+2,q[3],q[1]-3,q[3]-42);c.lineWidth=3;ln(c,q[1]+3,q[3],q[1]+3,G);ln(c,q[2]-3,q[3],q[2]-3,G)}],
sofa:[0,(c,q)=>{c.fillStyle=CS.prop;c.globalAlpha=.35;rr(c,q[1],q[3],q[2]-q[1],G-q[3]-4,7);c.fill();c.globalAlpha=1;c.strokeStyle=CS.prop;c.lineWidth=2;rr(c,q[1],q[3],q[2]-q[1],G-q[3]-4,7);c.stroke()}],
tower:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=4;ln(c,q[1],q[2],q[1],G)}],
cable:[0,(c,q,P)=>{const w=P('w1');c.strokeStyle=CS.prop;c.lineWidth=1.6;ln(c,w[0],w[1],q[1],q[2]);c.lineWidth=2.5;c.beginPath();c.arc(q[1],q[2],4,0,7);c.stroke()}],
incl:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=6;ln(c,q[1],q[2],q[3],q[4]);ln(c,q[3],q[4],q[5],q[4]);c.lineWidth=3;ln(c,q[3]+4,q[4],q[3]+4,G);ln(c,q[5]-5,q[4],q[5]-5,G)}],
back:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=6;ln(c,q[1],q[2],q[3],q[4])}],
mat:[0,(c,q)=>{c.fillStyle=CS.prop;c.globalAlpha=.4;c.fillRect(q[1],G-2,q[2]-q[1],4);c.globalAlpha=1}],
foot:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=4;ln(c,q[1],q[2],q[1],q[3])}],
pullbar:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=4;ln(c,q[1]-58,q[2],q[1]+8,q[2]);ln(c,q[1]-58,q[2],q[1]-58,G)}],
bike:[0,c=>{c.strokeStyle=CS.prop;c.lineWidth=4;ln(c,78,G,170,G);ln(c,96,G,112,128);ln(c,112,128,103,101);ln(c,112,128,124,140);ln(c,124,140,150,G);ln(c,150,G,152,76);c.lineWidth=6;ln(c,90,99,112,99);ln(c,146,73,160,73);c.lineWidth=2;c.beginPath();c.arc(124,140,13,0,7);c.stroke()}],
plate:[1,(c,q,P)=>plate(c,P('w1'))],
plateback:[1,(c,q,P)=>{const s=P('s');plate(c,[s[0]-5,s[1]-1])}],
platehip:[1,(c,q,P)=>{const h=P('h');plate(c,[h[0],h[1]-9])}],
db:[1,(c,q,P)=>{c.globalAlpha=.45;dumb(c,P('w2'));c.globalAlpha=1;dumb(c,P('w1'))}],
db1:[1,(c,q,P)=>dumb(c,P('w1'))],
pack:[1,(c,q,P)=>pack(c,P('w1'),0,8,12,15)],
packc:[1,(c,q,P)=>pack(c,P('w1'),3,1,14,16)],
packh:[1,(c,q,P)=>pack(c,P('w1'),0,-5,20,12)],
pad:[1,(c,q,P)=>{const a=P('a1');c.fillStyle=CS.prop;rr(c,a[0]-7,a[1]-12,14,8,3);c.fill()}],
kneepad:[1,(c,q)=>{c.fillStyle=CS.prop;rr(c,q[1],q[3],q[2]-q[1],6,3);c.fill()}],
towel:[1,(c,q,P)=>{const a=P('a1');c.fillStyle=CS.acc;rr(c,a[0]-10,G-4,20,5,2);c.fill()}],
dot:[1,(c,q,P)=>{const w=P('w1');c.fillStyle=CS.acc;c.beginPath();c.arc(w[0],w[1],3.6,0,7);c.fill()}],
lpress:[0,(c,q,P)=>{c.strokeStyle=CS.prop;c.lineWidth=6;ln(c,q[1],q[2],q[3],q[4]);ln(c,q[5],q[7],q[6],q[7]);c.lineWidth=3;ln(c,q[5]+4,q[7],q[5]+4,G);ln(c,q[6]-4,q[7],q[6]-4,G);c.globalAlpha=.45;ln(c,q[8],q[9],q[10],q[11]);ln(c,q[10],q[11],q[10],G);c.globalAlpha=1;
 const t=P('t1'),o=[t[0]+.707*4,t[1]-.707*4];c.strokeStyle=CS.acc;c.lineWidth=5;ln(c,o[0]+.707*13,o[1]+.707*13,o[0]-.707*6,o[1]-.707*6)}],
handle:[1,(c,q,P)=>{const w=P('w1');c.strokeStyle=CS.acc;c.lineWidth=4;ln(c,w[0],w[1]-6,w[0],w[1]+6)}],
chestpad:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=7;ln(c,q[1],q[2],q[1],q[3]);c.lineWidth=3;ln(c,q[1],q[3],q[1],G)}],
band:[1,(c,q,P)=>{const w=P('w1');c.strokeStyle=CS.acc;c.lineWidth=2;ln(c,w[0],w[1],q[1],q[2])}],
ball:[0,(c,q,P)=>{const a=P('a1');c.fillStyle=CS.prop;c.globalAlpha=.35;c.beginPath();c.arc(a[0]-1,146,12,0,7);c.fill();c.globalAlpha=1;c.strokeStyle=CS.prop;c.lineWidth=2;c.beginPath();c.arc(a[0]-1,146,12,0,7);c.stroke()}],
dbc:[1,(c,q,P)=>{const w=P('w1');c.fillStyle=CS.acc;rr(c,w[0]-4,w[1]-8,8,15,3);c.fill()}],
kpad:[1,(c,q,P)=>{const k=P('k1');c.fillStyle=CS.prop;rr(c,k[0]-14,k[1]-11,17,6,3);c.fill();c.fillStyle=CS.acc;rr(c,k[0]-9,k[1]-19,8,8,2);c.fill()}],
captain:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=6;ln(c,q[1],q[2],q[1],q[3]);c.lineWidth=5;ln(c,q[1]-2,q[4],q[5],q[4]);c.lineWidth=3;ln(c,q[1]-2,q[4],q[1]-2,G);ln(c,q[5],q[4],q[5],G)}],
hyper:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=7;ln(c,q[1],q[2],q[3],q[4]);c.lineWidth=5;ln(c,q[5],q[6],q[7],q[8]);c.lineWidth=3;const mx=(q[1]+q[3])/2,my=(q[2]+q[4])/2,fx=(q[5]+q[7])/2,fy=(q[6]+q[8])/2;ln(c,mx,my,mx,G);ln(c,fx,fy,fx,G);ln(c,fx,G-1,mx,G-1)}],
shinpad:[0,(c,q,P)=>{const k=P('k1');c.fillStyle=CS.prop;rr(c,k[0]-34,k[1]+3,38,6,3);c.fill();c.strokeStyle=CS.prop;c.lineWidth=3;ln(c,k[0]-15,k[1]+9,k[0]-15,G)}],
apad:[1,(c,q,P)=>{const k=P('k1'),a=P('a1'),dx=a[0]-k[0],dy=a[1]-k[1],l=Math.hypot(dx,dy)||1,u=[dx/l,dy/l],po=[-u[1],u[0]],m=[a[0]-u[0]*5+po[0]*6,a[1]-u[1]*5+po[1]*6];c.strokeStyle=CS.prop;c.lineWidth=8;ln(c,m[0]-u[0]*6,m[1]-u[1]*6,m[0]+u[0]*5,m[1]+u[1]*5)}],
ipad:[0,(c,q)=>{c.strokeStyle=CS.prop;c.lineWidth=6;ln(c,q[1],q[2],q[3],q[4]);c.lineWidth=3;const mx=(q[1]+q[3])/2,my=(q[2]+q[4])/2;ln(c,mx,my,mx,G);ln(c,mx-16,G-1,mx+16,G-1)}],
dbtoe:[1,(c,q,P)=>{const t=P('t1'),a=P('a1');dumb(c,[(t[0]+a[0])/2+1,(t[1]+a[1])/2-5])}],
kband:[1,(c,q,P)=>{const k=P('k1');c.strokeStyle=CS.acc;c.lineWidth=2.5;ln(c,k[0]-2,k[1]+1,q[1],q[2])}]
};
function props(c,list,P,fg){if(!list)return;for(const q of list){const f=PR[q[0]];if(f&&f[0]===fg)f[1](c,q,P)}}
function drawSide(c,A,X){const P=n=>[X.H[0]+X.o[n][0],X.H[1]+X.o[n][1]];
 props(c,A.pr,P,0);
 c.strokeStyle=CS.fig;c.lineWidth=4.4;c.globalAlpha=.38;
 pl(c,[P('h'),P('k2'),P('a2'),P('t2')]);pl(c,[P('s'),P('e2'),P('w2')]);
 c.globalAlpha=1;
 if(X.cv){const H=P('h'),Sh=P('s'),dx=Sh[0]-H[0],dy=Sh[1]-H[1],l=Math.hypot(dx,dy)||1;c.beginPath();c.moveTo(H[0],H[1]);c.quadraticCurveTo((H[0]+Sh[0])/2+dy/l*X.cv*2,(H[1]+Sh[1])/2-dx/l*X.cv*2,Sh[0],Sh[1]);c.stroke();pl(c,[P('s'),P('n')])}
 else pl(c,[P('h'),P('s'),P('n')]);
 const hd=P('hd');c.beginPath();c.arc(hd[0],hd[1],LN.r,0,7);c.fillStyle=CS.bg;c.fill();c.lineWidth=3.6;c.stroke();
 c.lineWidth=4.4;pl(c,[P('h'),P('k1'),P('a1'),P('t1')]);pl(c,[P('s'),P('e1'),P('w1')]);
 props(c,A.pr,P,1)}
function drawFront(c,A,p){const sit=!!A.sit,seat=!!A.seat,cx=120+p.ox,oy=p.oy,hipY=(sit?128:seat?114:92)+oy,shY=(sit?96:seat?78:58)+oy,hdY=(sit?80:seat?62:42)+oy,pr=A.pr||[];
 if(pr.indexOf('linef')>=0){c.fillStyle=CS.acc;rr(c,118,G-1,4,5,1);c.fill()}
 if(pr.indexOf('seatf')>=0){c.fillStyle=CS.prop;c.globalAlpha=.6;rr(c,cx-26,hipY+6,52,6,3);c.fill();c.globalAlpha=1;c.strokeStyle=CS.prop;c.lineWidth=3;ln(c,cx,hipY+12,cx,G)}
 if(pr.indexOf('cablelow')>=0){c.strokeStyle=CS.prop;c.lineWidth=4;ln(c,64,122,64,G)}
 if(pr.indexOf('wallbg')>=0){c.fillStyle=CS.prop;c.globalAlpha=.2;c.fillRect(64,6,112,G-6);c.globalAlpha=1}
 c.strokeStyle=CS.fig;c.lineWidth=4.4;
 for(const s of[-1,1]){
  if(sit){pl(c,[[cx+6*s,hipY],[cx+15*s+p.kw*14,hipY-17+Math.abs(p.kw)*8],[cx+22*s,G-3]]);continue}
  if(seat){const K=[cx+(12+p.ks)*s,hipY+5];pl(c,[[cx+6*s,hipY],K,[cx+(14+p.ks*.75)*s,G-3]]);if(pr.indexOf('adpad')>=0){c.fillStyle=CS.acc;rr(c,K[0]-s*7-3,K[1]-9,6,18,2);c.fill()}continue}
  const lift=Math.max(0,s*p.lk),fx=cx+(15+p.sp)*s-24*s*lift,fy=G-2+Math.min(0,oy)-24*lift,hx=cx+7*s;
  const kx=(hx+fx)/2+s*(1.5+0.8*Math.max(0,oy))+4*s*lift,ky=(hipY+fy)/2-6*lift;
  pl(c,[[hx,hipY],[kx,ky],[fx,fy]])}
 pl(c,[[cx-8,hipY],[cx+8,hipY]]);pl(c,[[cx,hipY],[cx,shY-4]]);pl(c,[[cx-14,shY],[cx+14,shY]]);
 c.beginPath();c.arc(cx,hdY,9,0,7);c.fillStyle=CS.bg;c.fill();c.lineWidth=3.6;c.stroke();c.lineWidth=4.4;
 if(A.k[0].ab!=null){const useF=A.k[0].fb!=null;for(const s of[-1,1]){const ab=A.one&&s<0?10:p.ab,S0=[cx+14*s,shY],a=ab*R,b=(useF?p.fb:ab+10)*R,E=[S0[0]+s*Math.sin(a)*23,S0[1]+Math.cos(a)*23],W=[E[0]+s*Math.sin(b)*21,E[1]+Math.cos(b)*21];
   c.strokeStyle=CS.fig;c.lineWidth=4.4;pl(c,[S0,E,W]);
   if(pr.indexOf('cablelow')>=0&&s>0){c.strokeStyle=CS.prop;c.lineWidth=1.6;ln(c,W[0],W[1],68,150);c.lineWidth=2.5;c.beginPath();c.arc(68,150,4,0,7);c.stroke();dumb(c,W)}
   if(pr.indexOf('db')>=0)dumb(c,W);
   if(pr.indexOf('bottle')>=0){c.fillStyle=CS.acc;rr(c,W[0]-3,W[1]-7,6,14,2);c.fill()}}}
 else{const H=[cx+p.hx,(sit?104:66)+oy+p.hy];
   if(pr.indexOf('cable')>=0){c.strokeStyle=CS.prop;c.lineWidth=4;ln(c,224,14,224,G);c.lineWidth=1.6;ln(c,H[0],H[1],216,18);c.lineWidth=2.5;c.beginPath();c.arc(216,18,4,0,7);c.stroke()}
   c.strokeStyle=CS.fig;c.lineWidth=4.4;
   for(const s of[-1,1]){const S0=[cx+14*s,shY],M=[(S0[0]+H[0])/2+5*s,(S0[1]+H[1])/2+3];pl(c,[S0,M,H])}
   c.fillStyle=CS.acc;c.beginPath();c.arc(H[0],H[1],4.5,0,7);c.fill()}}

const REG={};
function animKey(e,home){if(!home)return e.an;const k='h-'+e.id;if(!REG[k]){const b=AN[e.h.an];REG[k]=e.h.pr?Object.assign({},b,{pr:e.h.pr,_p:null}):b}return k}
const getA=k=>REG[k]||AN[k];
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const ST=new Map(),VIS=new Set();
const io='IntersectionObserver' in window?new IntersectionObserver(es=>{for(const x of es){if(x.isIntersecting)VIS.add(x.target);else VIS.delete(x.target)}},{rootMargin:'150px'}):null;
function bindAnims(root){if(!root)return;root.querySelectorAll('canvas.anim').forEach(cv=>{if(ST.has(cv))return;const A=getA(cv.dataset.k);if(!A)return;prep(A);ST.set(cv,{A,t0:performance.now()-Math.random()*900,on:!RM,dr:0});if(io)io.observe(cv);else VIS.add(cv)})}
function cleanAnims(){for(const cv of Array.from(ST.keys()))if(!cv.isConnected){if(io)io.unobserve(cv);ST.delete(cv);VIS.delete(cv)}}
function drawCv(cv,A,ms){const r=cv.getBoundingClientRect();if(!r.width||!r.height)return;const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.round(r.width*dpr),H=Math.round(r.height*dpr);
 if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
 const c=cv.getContext('2d');c.setTransform(W/240,0,0,H/170,0,0);c.clearRect(0,0,240,170);c.lineCap='round';c.lineJoin='round';
 c.strokeStyle=CS.prop;c.globalAlpha=.6;c.lineWidth=2;ln(c,6,G+1.5,234,G+1.5);c.globalAlpha=1;
 const q=tl(A,ms);if(A.fv)drawFront(c,A,mixF(A._p[q[0]],A._p[q[1]],q[2]));else drawSide(c,A,mixS(A._p[q[0]],A._p[q[1]],q[2]))}
function frame(t){VIS.forEach(cv=>{const s=ST.get(cv);if(!s||(!s.on&&s.dr))return;try{drawCv(cv,s.A,s.on?t-s.t0:0)}catch(e){}s.dr=1});requestAnimationFrame(frame)}
