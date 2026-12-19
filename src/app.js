/* ================= helpers ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const norm=s=>String(s==null?'':s).replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٫,]/g,'.').trim();
const num=s=>{const v=parseFloat(norm(s));return isFinite(v)?v:null};
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const a=String(s||'').split('-').map(Number);return new Date(a[0]||2026,(a[1]||1)-1,a[2]||1)};
const day0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const ddiff=(a,b)=>Math.round((b-a)/864e5);
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const DN=['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'];
const DS=['حد','اتنين','تلات','أربع','خميس','جمعة','سبت'];
const MN=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const fmt=d=>DN[d.getDay()]+' '+d.getDate()+' '+MN[d.getMonth()];
const yt=n=>'https://www.youtube.com/results?search_query='+encodeURIComponent('شرح تمرين '+n);
const f1=v=>String(Math.round(v*100)/100);
let tT=0;
function toast(m,ms,html){const t=$('#toast');if(html)t.innerHTML=m;else t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms||2200)}
const vib=p=>{try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}};

/* ================= state ================= */
const KEY='barnamg12_v1';
const S={v:3,start:'2026-12-13',tab:'today',day:'A',wk:0,home:false,logs:{},meas:[],hab:{},done:{},chk:{},plan:{},dl:{},items:null,sw:{},rd:{},prl:{},ntf:{}};
const OBJ=['logs','hab','done','chk','plan','dl','sw','rd','prl','ntf'];
function fixState(){for(const k of OBJ)if(!S[k]||typeof S[k]!=='object'||Array.isArray(S[k]))S[k]={};if(!Array.isArray(S.meas))S.meas=[];if(S.items!=null&&!Array.isArray(S.items))S.items=null;
 for(const ds in S.hab){const a=S.hab[ds];if(!Array.isArray(a))continue;const o=S.dl[ds]||(S.dl[ds]={w:0,d:{}});o.d=o.d||{};if(a[0])o.d.mob=1;if(a[1]&&!(o.w>0))o.w=12;if(a[2])o.d.steps=1;if(a[3])o.d.sleep=1}
 S.hab={}}
try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);if(o&&typeof o==='object')for(const k in S)if(k in o&&k!=='v')S[k]=o[k]}}catch(e){}
fixState();
if(S.tab==='food')S.tab='today';
let sT=0,snT=0;
const save=()=>{clearTimeout(sT);sT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},120);clearTimeout(snT);snT=setTimeout(writeSnap,600)};
const weekOf=d=>{const n=ddiff(pd(S.start),d);return n<0?0:Math.floor(n/7)+1};
const curWk=()=>S.wk||Math.min(12,Math.max(1,weekOf(day0())));
const wkStart=w=>addD(pd(S.start),(w-1)*7);

/* ================= program ================= */
const PH=[
{k:'p1',n:'Foundation',a:1,b:3,d:'تتعلم الحركات وتبني أساس. سيب 2–3 Reps في الخزان (RIR 2–3).'},
{k:'dl',n:'Deload',a:4,b:4,f:'p1',d:'نفس أوزان آخر أسبوع أو أقل 10٪، وSet أقل من كل تمرين.'},
{k:'p2',n:'Strength & Hypertrophy',a:5,b:7,d:'أوزان أتقل وReps أقل في التمارين الأساسية. RIR 1–2.'},
{k:'dl',n:'Deload',a:8,b:8,f:'p2',d:'نفس أوزان آخر أسبوع أو أقل 10٪، وSet أقل من كل تمرين.'},
{k:'p3',n:'Strength & Power',a:9,b:11,d:'أتقل أوزان في البرنامج، والـ Plyo أسرع وأقوى.'},
{k:'ts',n:'Test Week',a:12,b:12,d:'اختبر أرقامك الجديدة وقيس نفسك (التفاصيل في Progress).'}];
const phase=w=>PH.find(p=>w>=p.a&&w<=p.b)||PH[0];
function rx(e,w){const p=phase(w);
 if(p.k==='dl'){const b=e.p[p.f];return{s:Math.max(2,b[0]-1),r:b[1],rest:b[2]}}
 if(p.k==='ts'){if(e.t)return{s:3,r:'5 (Test)',rest:'3 min',note:'سخّن كويس وزوّد لحد أتقل وزن تعمله 5 Reps نضيفة'};const b=e.p.p1;return{s:2,r:b[1],rest:b[2],note:'خفيف النهارده'}}
 const b=e.p[p.k];return{s:b[0],r:b[1],rest:b[2]}}
const rxTxt=(s,r,rest)=>s+' Sets × '+r+(/^[\d–\-\s]+$/.test(r)?' Reps':'')+(rest?' · Rest '+rest:'');

const WEEK={0:{a:'gym'},1:{a:'fb',tm:'8–10 PM'},2:{a:'gym'},3:{a:'gym'},4:{a:'fb',tm:'11 PM–12 AM'},5:{a:'fb',tm:'9–11 PM'},6:{a:'rest'}};
const TY={gym:'Gym',fb:'Football',padel:'Padel',rest:'Rest'};
const TYA={gym:'جيم',fb:'كورة',padel:'بادل',rest:'راحة'};
const typeOf=d=>S.plan[ymd(d)]||WEEK[d.getDay()].a;
const fbTm=d=>typeOf(d)==='fb'&&WEEK[d.getDay()].a==='fb'?WEEK[d.getDay()].tm:'';

/* exercises: English names, Arabic cues */
const EX=/*EX*/;
const ALT=/*ALT*/;
for(const k in EX){EX[k].id=k;if(ALT[k])EX[k].alt=ALT[k]}
const DAYS={
A:{n:'Day A',t:'Lower Strength + Chest & Back',ex:['bj','sq','bp','cr','rl','pal','calf','kr'],ss:[['bp','cr'],['rl','pal'],['calf','kr']]},
B:{n:'Day B',t:'Power + Hamstrings + Shoulders',ex:['brj','rdl','lpd','sp','bss','cop','lc','db'],ss:[['lpd','sp'],['bss','cop'],['lc','db']]},
C:{n:'Day C',t:'Upper Body + Athletic',ex:['lb','idp','oar','ht','lr','fp','cu','tp','tib','wc'],ss:[['idp','oar'],['lr','fp'],['cu','tp'],['tib','wc']]},
U:{n:'Upper + Core',t:'من غير رجل',ex:['bp','cr','lpd','sp','fp','cu','pal','db'],ss:[['bp','cr'],['lpd','sp'],['fp','cu'],['pal','db']]},
R:{n:'Recovery',t:'Bike + Mobility',ex:[],ss:[]}};
const dLab=k=>k==='U'?'Upper':k==='R'?'Recovery':'Day '+k;

/* warm-up + mobility moves */
const MI={
bike:{n:'Bike (Easy)',d:'5 min',c:['سرعة خفيفة لحد ما جسمك يسخن ونَفَسك يعلى سنة'],home:'jacks'},
bike2:{n:'Bike (Easy)',d:'15–20 min',c:['سرعة هادية: تقدر تتكلم وانت بتلعب','بيسرّع الاستشفاء لرجلك من غير تعب']},
jacks:{n:'Jumping Jacks',d:'2 × 30',c:['نط وافتح رجلك وإيدك مع بعض','انزل على مشط رجلك بهدوء']},
legswing:{n:'Leg Swings',d:'10/leg front-back + 10/leg side',c:['اسند إيدك على حيطة','مرجّح رجلك براحة وزوّد المدى واحدة واحدة']},
wgs:{n:"World's Greatest Stretch",d:'5/side',c:['Lunge واسع وإيدك الاتنين على الأرض','لف صدرك وارفع إيدك للسقف وعينك عليها']},
anklerock:{n:'Ankle Rocks',d:'10/leg',c:['ركبة على الأرض والرجل التانية قدامك','زق ركبتك لقدام فوق صوابعك وكعبك لازق في الأرض','ركّز على الرجل الشمال']},
hip9090:{n:'Hip 90/90 Switches',d:'10',c:['اقعد على الأرض وركبك مثنية ورجلك مفتوحة','نزّل الركبتين يمين وبعدين شمال ببطء وضهرك مفرود']},
catcow:{n:'Cat-Cow',d:'8',c:['على إيدك وركبك','قوّس ضهرك لفوق وراسك لتحت، وبعدين نزّل ضهرك وارفع راسك']},
passthrough:{n:'Shoulder Pass-Through',d:'10',c:['امسك عصاية أو فوطة أو Band بقبضة واسعة','عدّيها من قدام لورا ودراعك مفرود، ووسّع القبضة لو صعبة']},
hipflexor:{n:'Hip Flexor Stretch',d:'Hold 30s/side',t:30,c:['ركبة على الأرض والرجل التانية قدامك','زق وسطك لقدام واعصر الـ Glutes','ارفع الإيد اللي نفس ناحية الركبة اللي على الأرض']},
hamstretch:{n:'Hamstring Stretch',d:'Hold 30s/leg',t:30,c:['نام على ضهرك وارفع رجل مفرودة','اسحبها ناحيتك براحة لحد ما تحس بشد ورا الرجل']},
deepsquat:{n:'Deep Squat Hold',d:'Hold 30–45s',t:40,c:['انزل Squat عميق وكعبك على الأرض','زق ركبك لبره بكوعك، وضهرك مفرود']},
threadneedle:{n:'Thread the Needle',d:'6/side',c:['على إيدك وركبك','عدّي إيدك من تحت جسمك لآخر حاجة، وبعدين افتحها للسقف']},
childpose:{n:"Child's Pose",d:'Hold 30–45s',t:40,c:['ارجع بوسطك على كعبك','افرد دراعاتك قدامك وصدرك ناحية الأرض']},
cobra:{n:'Cobra Stretch',d:'Hold 20s × 3',t:20,c:['نايم على بطنك وإيدك تحت كتفك','ارفع صدرك ووسطك لازق في الأرض']},
doorway:{n:'Doorway Chest Stretch',d:'Hold 30s/side',t:30,c:['دراعك على حلق الباب وكوعك في مستوى كتفك','خطوة صغيرة لقدام لحد ما تحس بشد في الصدر']},
wallslide:{n:'Wall Slides',d:'10',c:['ضهرك ودراعاتك لازقين في الحيطة','زحلق دراعك لفوق ونزّله ببطء']},
armcircles:{n:'Arm Circles',d:'10 forward + 10 back',c:['دراعك مفرود','دواير كبيرة وبراحة']},
inchworm:{n:'Inchworm',d:'5',c:['من الوقفة انزل بإيدك للأرض','امشي بإيدك لحد Plank، وارجع']},
squatstand:{n:'Squat to Stand',d:'6',c:['امسك صوابع رجلك','نزّل وسطك Squat، وارفع إيدك فوق وقوم']}};
const WU=['bike','legswing','wgs','anklerock','hip9090','catcow','passthrough'];
const MOB={top:['wgs','hip9090','anklerock','catcow','doorway'],groups:[
{n:'Legs & Hips',ids:['anklerock','hip9090','hipflexor','hamstretch','deepsquat']},
{n:'Back',ids:['catcow','threadneedle','childpose','cobra']},
{n:'Chest & Shoulders',ids:['doorway','wallslide','passthrough','armcircles']},
{n:'Full Body',ids:['wgs','inchworm','legswing','squatstand']}]};
const ISO=[
{id:'ws',n:'Wall Sit',an:'wallsit',s:{p1:30,p2:45,p3:45},per:'',c:['ضهرك لازق في الحيطة','فخدك موازي للأرض وركبتك فوق كعبك']},
{id:'ch',n:'Single-Leg Calf Hold',an:'calfhold',s:{p1:20,p2:30,p3:30},per:'/leg',c:['اطلع على مشط رجل واحدة لفوق خالص واثبت','اسند إيدك على حيطة']},
{id:'pk',n:'Plank',an:'plank',s:{p1:30,p2:45,p3:60},per:'',c:['كوعك تحت كتفك','جسمك خط مستقيم والـ Core مشدود']}];
const isoRx=w=>{const k=phase(w).k;return{k:k==='p2'||k==='ts'?'p2':k==='p3'?'p3':'p1',r:k==='p3'?3:2}};

/* daily to-do */
const DI=[
{id:'mob',n:'Mobility 10 min',h:'Top 5 أو جروب واحد من صفحة Mobility',on:'all'},
{id:'steps',n:'8k Steps',h:'شوف عداد الخطوات في موبايلك',on:'all'},
{id:'sleep',n:'Sleep 7h+',h:'نمت 7 ساعات امبارح؟',on:'all'},
{id:'sweets',n:'No Sweets',h:'من غير حلويات النهارده',on:'all'},
{id:'prot',n:'Protein ×5',h:'5 حصص بروتين، كل حصة قد كف إيدك',on:'all'},
{id:'veg',n:'Veggies ×2',h:'خضار في وجبتين',on:'all'},
{id:'coffee',n:'Coffee before 5 PM',h:'آخر قهوة قبل 5 العصر عشان النوم',on:'all'},
{id:'screen',n:'Screen-off',h:'الموبايل بعيد قبل النوم بنص ساعة',on:'all'},
{id:'desk',n:'Desk Breaks',h:'قوم كل ساعتين واعمل حركتين Mobility',on:'all'},
{id:'carb',n:'Pre-match Carbs',h:'كارب قبل الماتش بساعتين أو تلاتة',on:'fb'},
{id:'salts',n:'Water + Salts',h:'مية بأملاح بعد الماتش',on:'fb'},
{id:'cycle',n:'Cycling',h:'مرة في الأسبوع: Ride هادي 30–40 دقيقة',on:'week'}];
const ONL={all:'كل يوم',gym:'أيام الجيم',fb:'أيام الكورة',rest:'أيام الراحة',week:'مرة في الأسبوع'};
const items=()=>S.items||DI;
const itemsFor=t=>items().filter(it=>!it.off&&it.on!=='week'&&(it.on==='all'||it.on===t));
const weekly=()=>items().filter(it=>!it.off&&it.on==='week');
const wtOf=t=>t==='rest'?12:14;
const dlOf=ds=>S.dl[ds]||{w:0,d:{}};
function doneOn(ds){for(const k in S.done)if(S.done[k]===ds){const p=k.split('-');return{w:+p[0],day:p[1]}}return null}
function dayScore(d){const ds=ymd(d),t=typeOf(d),o=dlOf(ds),its=itemsFor(t);let n=its.length+1,k=its.filter(it=>o.d&&o.d[it.id]).length+((o.w||0)>=wtOf(t)?1:0);if(t==='gym'){n++;if(doneOn(ds))k++}return{k,n}}
function streak(id){let n=0;const t0=day0(),it=id==='_w'?{on:'all'}:items().find(x=>x.id===id);if(!it)return 0;
 for(let i=0;i<150;i++){const d=addD(t0,-i),ds=ymd(d),t=typeOf(d);if(it.on!=='all'&&it.on!==t)continue;const o=dlOf(ds),ok=id==='_w'?(o.w||0)>=wtOf(t):!!(o.d&&o.d[id]);if(ok)n++;else if(i>0)break}
 return n}

/* week plan */
function weekPlan(w){const s=wkStart(w),t0=day0(),pend=['A','B','C'].filter(X=>!S.done[w+'-'+X]),out=[];
 for(let i=0;i<7;i++){const d=addD(s,i),ds=ymd(d),t=typeOf(d),dn=doneOn(ds),o={d,ds,t,dn,day:dn?dn.day:'',past:d<t0,today:ds===ymd(t0)};
  if(!dn&&t==='gym'){if(o.past)o.miss=1;else o.day=pend.shift()||''}
  out.push(o)}
 return out}
function shortOf(w,ds){if(w<1||w>12)return[];const t0=ymd(day0()),pend=['A','B','C'].filter(X=>!S.done[w+'-'+X]);let left=0;for(const o of weekPlan(w))if(o.t==='gym'&&!o.dn&&o.ds>ds&&o.ds>=t0)left++;return pend.slice(left)}
function todayPlan(){const d=day0(),w=weekOf(d),t=typeOf(d);if(w<1||w>12){const dn=doneOn(ymd(d));return{w,t,dn,day:''}}
 const o=weekPlan(w)[ddiff(wkStart(w),d)];let day=o.day,ww=w,next=0;
 if(t==='gym'&&!o.dn&&!day&&w<12){const n=['A','B','C'].find(X=>!S.done[(w+1)+'-'+X]);if(n){day=n;ww=w+1;next=1}}
 return Object.assign({},o,{w:ww,day,next})}
function nextGymTxt(){const t0=day0();for(let i=1;i<=8;i++){const d=addD(t0,i),w=weekOf(d);if(w<1||w>12)continue;const o=weekPlan(w)[ddiff(wkStart(w),d)];if(o.t==='gym')return DN[d.getDay()]+(o.day?' · '+dLab(o.day):'')}return''}

/* readiness */
const RQ=[{k:'s',n:'Sleep',o:['7h+','5–7h','أقل من 5h']},{k:'l',n:'Legs',o:['فريش','متكسّرة شوية','متكسّرة جداً']},{k:'e',n:'Energy',o:['عالية','عادية','واطية']},{k:'p',n:'Pain / Strain',o:['مفيش','شد خفيف','وجع واضح']}];
const MODES={n:['Normal','التمرين زي ما هو'],l:['Light','Set أقل في كل تمرين، ووزن أخف 10٪، ومن غير Plyo'],u:['Upper + Core','من غير رجل: صدر وضهر وكتف ودراع و Core'],r:['Recovery','Bike هادي و Mobility بس']};
const ctxRd=d=>({fy:typeOf(addD(d,-1))==='fb',ft:typeOf(addD(d,1))==='fb'});
const rdFull=r=>!!r&&r.s!=null&&r.l!=null&&r.e!=null&&r.p!=null;
function recMode(r,d){if(!rdFull(r))return'';const c=ctxRd(d);if(r.p===2)return'r';if(r.l===2||r.p===1)return'u';const F=r.s+r.l+r.e+(c.fy?1:0)+(c.ft?1:0);return F>=5?'u':F>=3?'l':'n'}
function modeOf(ds){const r=S.rd[ds];if(!r)return'n';return r.m||recMode(r,pd(ds))||'n'}
function dayForMode(m){if(m==='u')return'U';if(m==='r')return'R';const T=todayPlan();return T.day||(S.day==='U'||S.day==='R'?'A':S.day)}

/* variants, history, suggestions, PRs */
function vari(e){
 if(S.home)return{k:'h',sfx:'-h',n:e.h.n,an:animKey(e,true),c:e.h.c||e.c,home:1,fixed:e.h.p,id:e.id+'-h'};
 const k=S.sw[e.id]||'';
 if(k==='h')return{k:'h',sfx:'-h',n:e.h.n,an:animKey(e,true),c:e.h.c||e.c,home:1,fixed:e.h.p,id:e.id+'-h',sw:1};
 const a=k&&e.alt?e.alt.find(x=>x.k===k):null;
 if(a)return{k,sfx:'~'+k,n:a.n,an:a.an,c:a.c,src:a.p?a:e,inc:a.inc||0,inv:!!a.inv,id:a.ref||(e.id+'~'+k),sw:1};
 return{k:'',sfx:'',n:e.n,an:e.an,c:e.c,src:e,inc:e.inc||0,inv:false,id:e.id}}
function varFor(e,sfx){if(sfx==='-h')return{fixed:e.h.p,id:e.id+'-h'};if(sfx&&sfx[0]==='~'){const a=(e.alt||[]).find(x=>'~'+x.k===sfx);if(a)return{src:a.p?a:e,inc:a.inc||0,inv:!!a.inv,id:a.ref||e.id+sfx}}return{src:e,inc:e.inc||0,id:e.id}}
const rxV=(e,V,w)=>V.fixed?{s:V.fixed[0],r:V.fixed[1],rest:''}:rx(V.src,w);
function parseKey(k){const m=/^(\d+)-([A-Z])-([a-z]+)(?:(-h)|~(a\d))?$/.exec(k);return m?{w:+m[1],day:m[2],id:m[3],sfx:m[4]?'-h':m[5]?'~'+m[5]:''}:null}
function identOf(id,sfx){const e=EX[id];if(!e||!sfx)return id;if(sfx==='-h')return id+'-h';const a=(e.alt||[]).find(x=>'~'+x.k===sfx);return a&&a.ref?a.ref:id+sfx}
function identName(I){if(EX[I])return EX[I].n;const m=/^([a-z]+)(-h|~a\d)$/.exec(I);if(m&&EX[m[1]]){const e=EX[m[1]];if(m[2]==='-h')return e.h.n;const a=(e.alt||[]).find(x=>'~'+x.k===m[2]);if(a)return a.n}for(const id in EX)for(const a of EX[id].alt||[])if(a.ref===I)return a.n;return I}
const isInv=(id,sfx)=>{const e=EX[id];if(!e||!sfx||sfx[0]!=='~')return false;const a=(e.alt||[]).find(x=>'~'+x.k===sfx);return!!(a&&a.inv)};
const DOFF={A:0,B:2,C:3,U:5,R:6};
function sessions(I){const out=[];for(const k in S.logs){const p=parseKey(k);if(!p||identOf(p.id,p.sfx)!==I)continue;
  const sets=(S.logs[k]||[]).map(v=>v?[num(v[0]),num(v[1])]:null).filter(v=>v&&v[0]!=null&&v[0]>0&&v[1]);if(!sets.length)continue;
  const dt=S.done[p.w+'-'+p.day];out.push({k,w:p.w,day:p.day,id:p.id,sfx:p.sfx,sets,t:dt?pd(dt).getTime():addD(wkStart(p.w),DOFF[p.day]||0).getTime()})}
 return out.sort((a,b)=>a.t-b.t)}
function parseReps(r){r=String(r||'');if(/max/i.test(r)||/^\s*\d+(?:\s*[–-]\s*\d+)?\s*s\b/i.test(r)||/steps/i.test(r))return null;const m=/(\d+)(?:\s*[–-]\s*(\d+))?/.exec(r);return m?{lo:+m[1],hi:m[2]?+m[2]:+m[1]}:null}
const rnd=(x,s)=>Math.max(0,Math.round(x/s)*s);
function lastTxt(I,key){const H=sessions(I).filter(s=>s.k!==key);if(!H.length)return'';return H[H.length-1].sets.map(v=>f1(v[0])+'×'+v[1]).join(' · ')}
function suggest(e,V,w,r,mode,key){const T=parseReps(r.r);if(!T||V.fixed)return null;
 const H=sessions(V.id).filter(s=>s.k!==key);if(!H.length)return null;const L=H[H.length-1];
 const W=Math.max.apply(null,L.sets.map(v=>v[0])),atW=L.sets.filter(v=>v[0]===W),inc=V.inc||2.5;
 const e2=EX[L.id],V2=e2?varFor(e2,L.sfx):null,rL=V2?rxV(e2,V2,L.w):null,TL=rL?parseReps(rL.r):null,sL=rL?rL.s:atW.length;
 let kg=W,why='';
 if(phase(w).k==='dl'){kg=V.inv?W+inc:rnd(W*0.9,inc);why='Deload: أخف من آخر مرة'}
 else if(TL&&TL.lo===T.lo&&TL.hi===T.hi){
  if(atW.length>=sL&&atW.every(v=>v[1]>=T.hi)){kg=V.inv?Math.max(0,W-inc):W+inc;why=V.inv?'كمّلت كل الـ Reps: قلّل المساعدة '+f1(inc)+' kg':'كمّلت كل الـ Reps المرة اللي فاتت: زوّد '+f1(inc)+' kg'}
  else why='نفس الوزن، وحاول توصل '+T.hi+' Reps في كل Set'}
 else if(V.inv)why='نفس المساعدة بتاعة آخر مرة';
 else{const e1=Math.max.apply(null,L.sets.map(v=>v[0]*(1+v[1]/30)));kg=rnd(e1/(1+T.lo/30)*0.97,inc);why='الـ Reps اتغيّرت، وده الوزن المناسب ليها'}
 if(mode==='l'&&!V.inv){kg=rnd(kg*0.9,inc);why='Light النهارده: أخف 10٪'}
 return kg>0?{kg,lo:T.lo,hi:T.hi,why}:null}
function prCheck(key,i){const p=parseKey(key);if(!p||!EX[p.id]||isInv(p.id,p.sfx))return false;const I=identOf(p.id,p.sfx),v=(S.logs[key]||[])[i];if(!v)return false;const kg=num(v[0]),r=num(v[1]);if(!(kg>0)||!r)return false;
 let bk=0,br=0,any=0;for(const k in S.logs){const q=parseKey(k);if(!q||identOf(q.id,q.sfx)!==I)continue;(S.logs[k]||[]).forEach((u,j)=>{if(!u||(k===key&&j===i))return;const a=num(u[0]),b=num(u[1]);if(!(a>0)||!b)return;any=1;if(a>bk){bk=a;br=b}else if(a===bk&&b>br)br=b})}
 return!!any&&(kg>bk||(kg===bk&&r>br))}
function bestsAll(){const b={};for(const k in S.logs){const p=parseKey(k);if(!p||!EX[p.id]||isInv(p.id,p.sfx))continue;const I=identOf(p.id,p.sfx);for(const v of S.logs[k]||[]){if(!v)continue;const kg=num(v[0]),r=num(v[1]);if(!(kg>0)||!r)continue;const o=b[I];if(!o||kg>o.kg||(kg===o.kg&&r>o.r))b[I]={kg,r,w:p.w}}}return b}
function ssInfo(dk,id){const D=DAYS[dk];if(!D)return null;for(let g=0;g<D.ss.length;g++){const i=D.ss[g].indexOf(id);if(i>=0)return{g:g+1,pos:i,mate:D.ss[g][1-i]}}return null}
function restSec(t){t=String(t||'');let m=/(\d+)\s*[–-]\s*(\d+)\s*min/.exec(t);if(m)return Math.round((+m[1]+ +m[2])/2*60);m=/(\d+)\s*min/.exec(t);if(m)return+m[1]*60;m=/(\d+)\s*s/.exec(t);return m?+m[1]:0}
function dayList(dk,m){const D=DAYS[dk];return D?D.ex.map(id=>{const e=EX[id];let skip='';if(e.ply&&(m==='l'||m==='u'))skip=MODES[m][0];else if(e.lo&&m==='u')skip=MODES[m][0];return{id,skip}}):[]}
function swapOpts(e){const o=[{k:'',n:e.n,w:'الأصلي'}];for(const a of e.alt||[])o.push({k:a.k,n:a.n,w:a.w});if(e.h&&!o.some(x=>x.n===e.h.n))o.push({k:'h',n:e.h.n,w:'من غير أجهزة'});return o}

/*ENGINE*/

/* ================= timer + screen ================= */
let tmI=0,tmEnd=0,ac=null,tmLab='',tmTO=0;
function beep(){try{if(!ac)return;const t=ac.currentTime;[0,.35].forEach(o=>{const g=ac.createGain(),os=ac.createOscillator();os.frequency.value=880;os.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.0001,t+o);g.gain.exponentialRampToValueAtTime(.3,t+o+.02);g.gain.exponentialRampToValueAtTime(.0001,t+o+.25);os.start(t+o);os.stop(t+o+.3)})}catch(e){}}
function tick(){if(!tmEnd)return;const ms=Math.max(0,tmEnd-Date.now()),s=Math.ceil(ms/1000);$('#tmrT').textContent=Math.floor(s/60)+':'+pad(s%60);if(ms<=0)tmDone()}
function tmDone(){tmEnd=0;clearInterval(tmI);clearTimeout(tmTO);beep();vib([250,120,250]);toast('خلص الوقت');if(document.hidden)localNote('خلص الوقت',tmLab||'يلا الـ Set اللي بعده','rest');setTimeout(()=>{if(!tmEnd)$('#tmr').hidden=true},1500)}
function tmStart(sec,label){try{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C()}if(ac&&ac.state==='suspended')ac.resume()}catch(e){}
 tmEnd=Date.now()+sec*1000;tmLab=label;$('#tmrL').textContent=label;$('#tmr').hidden=false;clearInterval(tmI);clearTimeout(tmTO);tick();tmI=setInterval(tick,250);tmTO=setTimeout(tick,sec*1000+40)}
function tmStop(){tmEnd=0;clearInterval(tmI);clearTimeout(tmTO);$('#tmr').hidden=true}
function localNote(title,body,tag){try{if(!('Notification' in window)||Notification.permission!=='granted'||!navigator.serviceWorker)return;navigator.serviceWorker.ready.then(r=>r.showNotification(title,{body,tag:tag||'local',icon:'icon-192.png',badge:'badge-96.png',renotify:true,lang:'ar',dir:'rtl'})).catch(()=>{})}catch(e){}}
let wl=null;
async function wakeOn(){try{if(wl||!('wakeLock' in navigator)||document.visibilityState!=='visible')return;wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}catch(e){wl=null}}
function wakeOff(){try{if(wl)wl.release()}catch(e){}wl=null}

/* ================= storage for notifications ================= */
const KV={p:null,db(){if(!this.p)this.p=new Promise((res,rej)=>{try{const q=indexedDB.open('barnamg',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});return this.p},
 async get(k){try{const d=await this.db();return await new Promise(res=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>res(undefined)})}catch(e){return undefined}},
 async set(k,v){try{const d=await this.db();return await new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res(1);t.onerror=()=>res(0)})}catch(e){return 0}},
 async del(k){try{const d=await this.db();return await new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').delete(k);t.oncomplete=()=>res(1);t.onerror=()=>res(0)})}catch(e){return 0}}};
function snap(){const t0=day0(),days={};
 for(let i=-1;i<=7;i++){const d=addD(t0,i),ds=ymd(d),w=weekOf(d),t=typeOf(d),o=dlOf(ds),sc=dayScore(d);let day='',done=false;
  if(w>=1&&w<=12){const p=weekPlan(w)[ddiff(wkStart(w),d)];day=p.day;done=!!p.dn}else{const dn=doneOn(ds);if(dn){day=dn.day;done=true}}
  days[ds]={t,day,done,nm:day&&DAYS[day]?dLab(day):'',mob:!!(o.d&&o.d.mob),w:o.w||0,wt:wtOf(t),k:sc.k,n:sc.n,tm:fbTm(d),sh:t==='rest'?shortOf(w,ds):[]}}
 const w=weekOf(t0),ws=w>=1?wkStart(w):t0;let g=0,mob=0,wsum=0,nd=0;for(const X of['A','B','C'])if(S.done[w+'-'+X])g++;
 for(let i=0;i<7;i++){const d=addD(ws,i);if(d>t0)break;const o=dlOf(ymd(d));nd++;if(o.d&&o.d.mob)mob++;wsum+=o.w||0}
 const wm=S.meas.filter(m=>m.t==='w').sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0),a0=ymd(ws),a1=ymd(addD(ws,6)),inW=wm.filter(m=>m.d>=a0&&m.d<=a1),prev=wm.filter(m=>m.d<a0);
 return{v:1,at:Date.now(),days,week:{w,g,mob,nd,wavg:nd?Math.round(wsum/nd*10)/10:0,w0:prev.length?+prev[prev.length-1].v:(inW.length?+inW[0].v:null),w1:inW.length?+inW[inW.length-1].v:null}}}
async function writeSnap(){try{await KV.set('snap',snap())}catch(e){}}
async function mergeInbox(){const ib=await KV.get('inbox');if(!ib||typeof ib!=='object')return;let ch=0;for(const ds in ib){const n=+ib[ds]||0;if(!n)continue;const o=S.dl[ds]||(S.dl[ds]={w:0,d:{}});o.w=Math.min(40,(o.w||0)+n);ch=1}
 await KV.del('inbox');if(ch){save();if(S.tab==='daily')rDaily();else if(S.tab==='today')rToday()}}

/* ================= push notifications ================= */
const b64u=buf=>btoa(String.fromCharCode.apply(null,new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=s=>{s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
const pushOk=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&window.isSecureContext&&location.protocol!=='file:';
async function vapidKeys(){if(S.ntf.pub&&S.ntf.priv)return;const kp=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);S.ntf.pub=b64u(await crypto.subtle.exportKey('raw',kp.publicKey));S.ntf.priv=(await crypto.subtle.exportKey('jwk',kp.privateKey)).d;save()}
async function enablePush(fresh){if(!pushOk()){toast('النوتفكيشن محتاجة التطبيق يتفتح من اللينك بتاعه');return}
 const perm=await Notification.requestPermission();if(perm!=='granted'){toast('لازم تسمح بالنوتفكيشن');vMore();return}
 try{await vapidKeys();const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
  if(sub){const k=sub.options&&sub.options.applicationServerKey?b64u(sub.options.applicationServerKey):'';if(fresh||k!==S.ntf.pub){await sub.unsubscribe();sub=null}}
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:ub64(S.ntf.pub)});
  S.ntf.sub=sub.toJSON();S.ntf.at=Date.now();save();await KV.del('subChanged');writeSnap();toast('الموبايل جاهز ✓ فاضل خطوة GitHub',3000);vMore()}
 catch(e){toast('مقدرتش أشغّلها: '+(e&&e.message?e.message:'حصل خطأ'),4000)}}
const pushCode=()=>S.ntf.sub?JSON.stringify({s:S.ntf.sub,pub:S.ntf.pub,priv:S.ntf.priv}):'';
const repo=()=>{const m=/^([^.]+)\.github\.io$/i.exec(location.hostname),seg=location.pathname.split('/').filter(Boolean)[0];return m&&seg?{o:m[1],r:seg}:null};
let NCFG=null;
function loadCfg(){if(NCFG)return Promise.resolve(NCFG);return fetch('notify/config.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{NCFG=j;return j}).catch(()=>null)}
const NT={water:'Water',day:'خطة اليوم',night:'ملخص اليوم'};
const h12=h=>(h%12||12)+(h<12?' AM':' PM');
function ntfHTML(){const R=repo();let h='';
 if(!pushOk())return'<p>النوتفكيشن بتشتغل لما تفتح التطبيق من اللينك بتاعه على Chrome، أو من الأيقونة بعد ما تثبّته.</p>';
 const perm=Notification.permission;
 if(perm==='denied')return'<p>النوتفكيشن مقفولة للتطبيق ده. افتح إعدادات Chrome ← Site settings ← Notifications، واسمح للموقع، وبعدين ارجع هنا.</p>';
 if(!S.ntf.sub)return'<p>هتوصلك: تذكير بالمية بالنهار، وخطة اليوم، وملخص بالليل فيه اتمرنت ولا لأ وعملت Mobility ولا لأ، وتقرير الأسبوع يوم السبت.</p><button class="btn acc wide" id="nOn">شغّل النوتفكيشن</button><p class="mut">خطوة على الموبايل ده، وبعدها خطوة واحدة على GitHub.</p>';
 h+=`<p><b>✓ الموبايل جاهز.</b> فاضل تحط الكود ده في GitHub مرة واحدة:</p><ol><li>دوس «انسخ الكود».</li><li>افتح ${R?`<a href="https://github.com/${R.o}/${R.r}/settings/secrets/actions/new" target="_blank" rel="noopener">صفحة الـ Secrets</a>`:'GitHub ← Settings ← Secrets and variables ← Actions ← New repository secret'}.</li><li>في Name اكتب <b dir="ltr">PUSH_CONFIG</b>، وفي Secret الصق الكود، ودوس Add secret.</li><li>عشان تتأكد: افتح ${R?`<a href="https://github.com/${R.o}/${R.r}/actions/workflows/notify.yml" target="_blank" rel="noopener">صفحة notify</a>`:'صفحة Actions ← notify'} ودوس Run workflow، ونوتفكيشن تجربة هتوصلك.</li></ol>`;
 h+=`<textarea id="nCode" readonly dir="ltr" rows="3" aria-label="الكود">${esc(pushCode())}</textarea><div class="row"><button class="btn" id="nCopy">انسخ الكود</button><button class="btn alt" id="nTest">جرّب من هنا</button></div>`;
 h+=`<p class="mut">الكود ده بيخلي GitHub يبعت نوتفكيشن للموبايل ده بس. متبعتهوش لحد.</p><div id="nWarn"></div><div id="nSched"></div><div class="row"><button class="btn alt" id="nRe">اعمل كود جديد</button></div>`;
 return h}
function ntfAfter(){const box=$('#nSched');if(box)loadCfg().then(c=>{if(!c||!$('#nSched'))return;$('#nSched').innerHTML='<p><b>المواعيد</b> (ممكن تتأخر شوية):</p><ul>'+c.slots.map(s=>`<li><span dir="ltr">${h12(s.h)}</span> · ${NT[s.t]||s.t}</li>`).join('')+'<li>يوم السبت بالليل: تقرير الأسبوع</li></ul>'});
 KV.get('subChanged').then(v=>{if(v&&$('#nWarn'))$('#nWarn').innerHTML='<p class="note">الموبايل غيّر الاشتراك بتاع النوتفكيشن. دوس «اعمل كود جديد» وحدّث الـ Secret في GitHub.</p>'})}

/*INSTALL*/

/* ================= views ================= */
function vHead(){const d=day0(),w=weekOf(d);$('#sub').textContent=w===0?'البرنامج بيبدأ '+fmt(pd(S.start)):w>12?'خلّصت الـ12 أسبوع':'Week '+w+' of 12 · '+phase(w).n+' · '+fmt(d)}
let pick='';
function cellLab(o){if(o.dn)return dLab(o.dn.day).replace('Day ','Gym ')+' ✓';if(o.t==='gym')return o.miss?'Gym ✗':(o.day?'Gym '+o.day:'Gym');return o.t==='fb'?'5v5':o.t==='padel'?'Padel':'Rest'}
function typePicker(ds,t,lab){return`<div class="tp"><span>${lab}</span>${['gym','fb','padel','rest'].map(x=>`<button class="chip" data-ty="${x}" data-ds="${ds}" aria-pressed="${t===x}">${TY[x]}</button>`).join('')}</div>`}
function weekStrip(w){const wp=weekPlan(w);
 return`<div class="card"><div class="row" style="margin:0;justify-content:space-between"><h3 style="margin:0">Week ${w}</h3><span class="mut" style="flex:0 1 auto">دوس على أي يوم تغيّره</span></div><ol class="wk">${wp.map(o=>`<li><button class="wkd${o.today?' on':''}${o.dn?' ok':''}${o.miss?' miss':''}" data-wd="${o.ds}" aria-pressed="${pick===o.ds}" aria-label="${DN[o.d.getDay()]}: ${cellLab(o)}"><b>${DS[o.d.getDay()]}</b><span dir="ltr">${o.d.getDate()}</span><i dir="ltr">${cellLab(o)}</i></button></li>`).join('')}</ol>${pick&&wp.some(o=>o.ds===pick)?typePicker(pick,typeOf(pd(pick)),fmt(pd(pick))+':'):''}</div>`}
function heroHTML(T,d){const ds=ymd(d),t=typeOf(d),ng=nextGymTxt();
 const side=(k,txt)=>`<div><canvas class="anim" data-k="${k}" aria-label="رسمة متحركة"></canvas>${txt?`<p class="mut">${txt}</p>`:''}</div>`;
 if(T.dn&&T.dn.day==='R')return`<div class="hero"><div class="card" style="margin:0"><p class="kick">النهارده</p><h2>عملت <span dir="ltr">Recovery</span> ✓</h2><ul><li>اشرب مية كويس ونام بدري</li><li>لو بكرة حاسس إنك أحسن، كمّل البرنامج عادي</li></ul><button class="btn wide" data-t="daily">افتح Daily</button></div>${side('wgs',ng?'الجيم الجاي: '+ng:'')}</div>`;
 if(T.dn){const D=DAYS[T.dn.day];return`<div class="hero"><div class="card" style="margin:0"><p class="kick">النهارده</p><h2>عاش! خلصت <span dir="ltr">${D.n}</span> ✓</h2><ul><li>Sauna 10–15 دقيقة أو Steam 10 دقايق</li><li>بروتين ونص لتر مية</li><li>Mobility خفيفة قبل النوم</li></ul><button class="btn wide" data-t="daily">افتح Daily</button></div>${side('wgs',ng?'الجيم الجاي: '+ng:'')}</div>`}
 if(t==='gym'){
  if(!T.day)return`<div class="card"><p class="kick">النهارده · Gym</p><h3>خلصت أيام الجيم بتاعة الأسبوع</h3><p>تقدر تعمل يوم Extra أو Recovery:</p><div class="acts">${['A','B','C','U','R'].map(k=>`<button class="chip" data-go="${k}" data-gw="${T.w}">${dLab(k)}</button>`).join('')}</div></div>`;
  const D=DAYS[T.day],e=EX[D.ex[1]],V=vari(e),r=S.rd[ds],m=modeOf(ds);
  const rl=rdFull(r)?`Readiness: <b dir="ltr">${MODES[m][0]}</b>`:'قبل ما تبدأ: Readiness Check (10 ثواني)';
  return`<div class="hero"><canvas class="anim" data-k="${V.an}" aria-label="رسمة متحركة: ${esc(V.n)}"></canvas><div><p class="kick">النهارده · ${S.home?'Home':'Gym'}${T.next?' · من الأسبوع الجاي':''}</p><h2 dir="ltr">${D.n}: ${D.t}</h2><p class="mut">${rl}</p><button class="btn acc wide" data-go="${T.day}" data-gw="${T.w}">Start Workout</button></div></div>`}
 if(t==='fb'){const tm=fbTm(d),c=ctxRd(d);return`<div class="hero"><div class="card" style="margin:0"><p class="kick">النهارده</p><h2 dir="ltr">Football${tm?' · '+tm:''}</h2><ul><li>كُل كارب قبل الماتش بساعتين أو تلاتة، واشرب مية كويس</li><li>Warm-up 10 دقايق قبل ما تلعب (التفاصيل في More)</li><li>بعد الماتش: مية بأملاح، وبروتين مع كارب، ونوم كويس</li><li>${c.fy?'لعبت امبارح كمان: النهارده الصبح Mobility بس':'Mobility Top 5 الصبح أو قبل النوم'}</li></ul><button class="btn wide" data-t="mob">افتح الـ Mobility</button></div>${side('skater',ng?'الجيم الجاي: '+ng:'')}</div>`}
 if(t==='padel'){const tg=typeOf(addD(d,1))==='gym';return`<div class="hero"><div class="card" style="margin:0"><p class="kick">النهارده</p><h2 dir="ltr">Padel</h2><ul><li>سخّن 10 دقايق: جري خفيف وحركات للكتف والوسط</li><li>اشرب مية كويس، واعمل Mobility بعدها</li>${tg?'<li>بكرة جيم، فخلي اللعب خفيف</li>':''}</ul><button class="btn wide" data-t="mob">افتح الـ Mobility</button></div>${side('armcircles',ng?'الجيم الجاي: '+ng:'')}</div>`}
 const sh=shortOf(weekOf(d),ds);
 return`<div class="hero"><div class="card" style="margin:0"><p class="kick">النهارده</p><h2 dir="ltr">Rest</h2><ul><li>Mobility Top 5 (10 دقايق)</li><li>مشي 20–30 دقيقة، أو Bike هادي 30–40 دقيقة</li><li>نام بدري لو تقدر</li></ul>${sh.length?`<p class="note">فاتك <span dir="ltr">Day ${sh[0]}</span> الأسبوع ده، ومفيش يوم جيم فاضل ليه. لو فاضي النهارده تقدر تعمله.</p><button class="btn acc wide" data-ty="gym" data-ds="${ds}">خلي النهارده Gym</button>`:`<button class="btn wide" data-t="mob">افتح الـ Mobility</button>`}</div>${side('wgs',ng?'الجيم الجاي: '+ng:'')}</div>`}
function vToday(){const d=day0(),ds=ymd(d),w=weekOf(d),T=todayPlan();let h=installCard();
 if(w===0)h+=`<div class="card"><h3>البرنامج بيبدأ ${fmt(pd(S.start))}</h3><p class="mut">تقدر تغيّر الـ Start Date من More.</p></div>`;
 if(w>12)h+=`<div class="card"><h3>خلّصت الـ12 أسبوع</h3><p>شوف أرقامك في Progress، وكلّم كلود يعملك المرحلة الجاية لحد 70 kg.</p></div>`;
 h+=heroHTML(T,d);
 h+=typePicker(ds,typeOf(d),'النهارده إيه؟');
 if(w>=1&&w<=12)h+=weekStrip(w);
 const sc=dayScore(d),o=dlOf(ds),wt=wtOf(typeOf(d));
 h+=`<div class="card"><div class="row" style="margin:0;justify-content:space-between"><div style="flex:1 1 auto"><h3>Daily</h3><span class="mut">${sc.k}/${sc.n} خلصتهم · Water ${o.w||0}/${wt}</span></div><button class="btn alt" data-t="daily" style="flex:0 0 auto">افتح Daily</button></div><div class="bar" aria-hidden="true"><i style="width:${Math.round(sc.k/sc.n*100)}%"></i></div></div>`;
 const ws=S.meas.filter(m=>m.t==='w').sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0),last=ws.length?ws[ws.length-1].v:82,pct=Math.max(0,Math.min(100,(82-last)/12*100));
 h+=`<div class="card"><h3>Weight</h3><b class="big" dir="ltr">${esc(last)} kg</b><span class="mut">Start 82 · Week 12 ≈ 75 · Goal 70</span><div class="bar" aria-hidden="true"><i style="width:${pct}%"></i><b style="inset-inline-start:58.3%"></b></div><div class="row"><input id="qW" inputmode="decimal" placeholder="وزن النهارده (kg)" aria-label="وزن النهارده"><button class="btn" id="qWb">سجّل</button></div></div>`;
 $('#v-today').innerHTML=h}

let mng=false;
function calHTML(){const t0=day0(),start=addD(t0,-(t0.getDay()+28));let cells='';
 for(let i=0;i<35;i++){const d=addD(start,i);if(d>t0){cells+='<i class="cf"></i>';continue}const sc=dayScore(d),r=sc.n?sc.k/sc.n:0,c=r>=1?'c3':r>=.6?'c2':r>0?'c1':'c0';cells+=`<i class="${c}${ymd(d)===ymd(t0)?' now':''}"><span dir="ltr">${d.getDate()}</span></i>`}
 return`<div class="card"><h3>آخر 5 أسابيع</h3><div class="calh">${DS.map(x=>`<b>${x}</b>`).join('')}</div><div class="cal">${cells}</div><p class="mut" style="margin-top:8px"><i class="lg c1"></i>بدأت<i class="lg c2"></i>أغلبها<i class="lg c3"></i>كلها</p></div>`}
function manageHTML(){if(!mng)return'<button class="btn alt wide" id="mOpen">عدّل الليستة</button>';
 return`<div class="card"><h3>عدّل الليستة</h3><p class="mut">اقفل اللي مش عايزه، أو ضيف حاجة بتاعتك.</p><ul class="list">${items().map(it=>`<li><span><b dir="ltr">${esc(it.n)}</b><br><span class="mut">${ONL[it.on]||''}</span></span><span class="acts" style="margin:0;flex:0 0 auto"><button class="chip" data-itog="${esc(it.id)}" aria-pressed="${!it.off}">${it.off?'مقفول':'شغّال'}</button>${it.c?`<button class="x" data-idel="${esc(it.id)}" aria-label="امسح ${esc(it.n)}">×</button>`:''}</span></li>`).join('')}</ul>
 <div class="row"><input id="niN" placeholder="حاجة جديدة، مثلاً: قراية 10 صفحات" aria-label="اسم الحاجة الجديدة"><select id="niO" aria-label="إمتى">${Object.keys(ONL).map(k=>`<option value="${k}">${ONL[k]}</option>`).join('')}</select><button class="btn" id="niAdd">ضيف</button></div><button class="btn alt wide" id="mClose">خلصت</button></div>`}
function vDaily(){const d=day0(),ds=ymd(d),t=typeOf(d),o=dlOf(ds),wt=wtOf(t),its=itemsFor(t),sc=dayScore(d),w=weekOf(d),wst=streak('_w');
 let h=`<h2 class="sec">Daily</h2><p class="mut">${fmt(d)} · النهارده يوم ${TYA[t]} · ${sc.k}/${sc.n} خلصتهم</p>`;
 h+=`<div class="card"><div class="wtop"><div><h3>Water</h3><b class="big" dir="ltr">${o.w||0} / ${wt}</b><span class="mut">كوبايات، كل كوباية 250 مل · ${f1((o.w||0)*0.25)} من ${f1(wt*0.25)} لتر${wst>1?' · 🔥 '+wst+' يوم':''}</span></div><div class="wbtns"><button class="btn acc" id="wPlus" aria-label="زوّد كوباية" dir="ltr">+1</button><button class="btn alt" id="wMinus" aria-label="شيل كوباية" dir="ltr">−1</button></div></div><div class="bar" aria-hidden="true"><i style="width:${Math.min(100,Math.round((o.w||0)/wt*100))}%"></i></div>${t!=='rest'?'<p class="mut">النهارده فيه مجهود، فالهدف 3.5 لتر.</p>':''}</div>`;
 h+=`<div class="card"><h3>To-Do</h3><div class="dl">`;
 if(t==='gym'){const dn=doneOn(ds);h+=`<button class="dli${dn?' on':''}" data-t="train"><b dir="ltr">Workout</b><span>${dn?'خلصت التمرين ✓':'افتح صفحة الـ Workout'}</span></button>`}
 h+=its.map(it=>{const on=!!(o.d&&o.d[it.id]),st=streak(it.id);return`<button class="dli${on?' on':''}" data-it="${esc(it.id)}" aria-pressed="${on}"><b dir="ltr">${esc(it.n)}</b><span>${esc(it.h||'')}</span>${st>1?`<em>🔥 ${st}</em>`:''}</button>`}).join('');
 h+='</div></div>';
 const wk=weekly();if(wk.length&&w>=1){const wo=S.dl['W'+w]||{d:{}};h+=`<div class="card"><h3>This Week</h3><div class="dl">${wk.map(it=>{const on=!!(wo.d&&wo.d[it.id]);return`<button class="dli${on?' on':''}" data-iw="${esc(it.id)}" aria-pressed="${on}"><b dir="ltr">${esc(it.n)}</b><span>${esc(it.h||'')}</span></button>`}).join('')}</div></div>`}
 h+=calHTML()+manageHTML();
 $('#v-daily').innerHTML=h}

let rdOpen=false,swOpen='';
function rdCard(ds){const r=S.rd[ds]||{},full=rdFull(r),rec=full?recMode(r,pd(ds)):'',m=r.m||rec||'n',c=ctxRd(pd(ds));
 if(full&&!rdOpen)return`<div class="card"><div class="row" style="margin:0;justify-content:space-between"><span style="flex:1 1 auto"><b>Readiness:</b> <b dir="ltr">${MODES[m][0]}</b>${r.m&&r.m!==rec?' · اختيارك':''}</span><button class="chip" id="rdEdit" style="flex:0 0 auto">غيّر</button></div></div>`;
 let h=`<div class="card"><h3>Readiness Check</h3><p class="mut">جاوب بسرعة، والتطبيق يظبطلك تمرين النهارده.</p>`;
 if(c.fy||c.ft)h+=`<p class="note">${c.fy?'لعبت كورة امبارح. ':''}${c.ft?'عندك كورة بكرة.':''}</p>`;
 h+=RQ.map(q=>`<div class="rq"><span dir="ltr">${q.n}</span><div class="seg sm" role="group" aria-label="${q.n}">${q.o.map((o,i)=>`<button data-rq="${q.k}" data-rv="${i}" aria-pressed="${r[q.k]===i}" dir="auto">${o}</button>`).join('')}</div></div>`).join('');
 if(full)h+=`<p style="margin-top:12px"><b>المقترح:</b> <b dir="ltr">${MODES[rec][0]}</b> · ${MODES[rec][1]}</p><div class="seg sm" role="group" aria-label="نوع التمرين">${Object.keys(MODES).map(k=>`<button data-rm="${k}" aria-pressed="${m===k}">${MODES[k][0]}</button>`).join('')}</div>${rec==='r'||r.p>0?'<p class="mut">لو الوجع حاد أو بيزيد من يوم للتاني، وقّف التمرين اللي بيوجع وروح لدكتور علاج طبيعي.</p>':''}<button class="btn wide" id="rdOk">تمام</button>`;
 return h+'</div>'}
function swapPanel(e){return`<div class="swp"><p class="mut">اختار البديل. التطبيق هيفتكر اختيارك لحد ما ترجّع الأصلي.</p>${swapOpts(e).map(o=>`<button class="swo" data-pick="${e.id}" data-pk="${o.k}" aria-pressed="${(S.sw[e.id]||'')===o.k}"><b dir="ltr">${esc(o.n)}</b><span>${esc(o.w)}</span></button>`).join('')}</div>`}
function exHTML(id,w,m,dk){const e=EX[id],V=vari(e),r=rxV(e,V,w);let sets=r.s;const reps=r.r;if(m==='l'&&sets>2)sets--;
 const key=w+'-'+dk+'-'+id+V.sfx,lg=S.logs[key]||[],sg=suggest(e,V,w,r,m,key),T=parseReps(reps),si=ssInfo(dk,id),last=lastTxt(V.id,key);
 let rows='';for(let i=0;i<sets;i++){const v=lg[i]||[],pr=S.prl[key+'#'+i];rows+=`<div class="set${pr?' pr':''}"><span>${pr?'🏆':i+1}</span><input inputmode="decimal" data-l="${key}" data-i="${i}" data-f="0" value="${v[0]!=null?esc(v[0]):''}" placeholder="${sg?f1(sg.kg):'kg'}" aria-label="الوزن، Set ${i+1}"><input inputmode="numeric" data-l="${key}" data-i="${i}" data-f="1" value="${v[1]!=null?esc(v[1]):''}" placeholder="${T?T.lo:'Reps'}" aria-label="الـ Reps، Set ${i+1}"><button class="ck" data-l="${key}" data-i="${i}" data-ex="${id}" aria-pressed="${!!v[2]}" aria-label="خلصت Set ${i+1}">✓</button></div>`}
 const swp=!S.home&&swapOpts(e).length>1;
 return`<article class="ex" id="ex-${id}"><div class="exh"><canvas class="anim" data-k="${V.an}" aria-label="رسمة متحركة: ${esc(V.n)}"></canvas><div>${si?`<span class="tag" dir="ltr">Superset ${si.g}</span>`:''}<h3 dir="ltr">${esc(V.n)}</h3>${V.sw?`<p class="mut" style="margin:2px 0 0">بدل <span dir="ltr">${esc(e.n)}</span></p>`:''}<p class="rx" dir="ltr">${rxTxt(sets,reps,V.home?'':r.rest)}</p></div></div>${r.note&&!V.home?`<p class="note">${r.note}</p>`:''}<ul class="cues">${(V.c||e.c).map(c=>`<li>${c}</li>`).join('')}</ul>${!V.home&&!V.sw&&e.s&&w<=3?`<p class="tip">${e.s}</p>`:''}${last?`<p class="last">المرة اللي فاتت: <span dir="ltr">${esc(last)}</span></p>`:''}${sg?`<p class="sug">النهارده جرّب: <b dir="ltr">${f1(sg.kg)} kg × ${sg.lo===sg.hi?sg.lo:sg.lo+'–'+sg.hi}</b><br><span class="mut">${sg.why}</span></p>`:''}<div class="sets">${rows}</div><div class="acts">${swp?`<button class="chip" data-swap="${id}" aria-expanded="${swOpen===id}" dir="ltr">⇄ Swap</button>`:''}<a class="yt" href="${yt(V.n)}" target="_blank" rel="noopener">فيديو شرح على YouTube</a></div>${swOpen===id?swapPanel(e):''}</article>`}
function miCard(id,key){const m=MI[id];
 return`<article class="mi"><canvas class="anim" data-k="${id}" aria-label="رسمة متحركة: ${m.n}"></canvas><div><h3 dir="ltr">${m.n}</h3><p class="rx" dir="ltr">${m.d}</p><ul class="cues">${m.c.map(x=>`<li>${x}</li>`).join('')}</ul><div class="acts">${key?`<button class="chip" data-chk="${key}" aria-pressed="${!!S.chk[key]}">✓ Done</button>`:''}${m.t?`<button class="chip" data-tm="${m.t}" data-tl="${esc(m.n)}">Timer ${m.t}s</button>`:''}<a class="yt" href="${yt(m.n)}" target="_blank" rel="noopener">YouTube</a></div></div></article>`}
function isoCard(o,w,rounds){const q=isoRx(w),R=rounds||q.r,sec=o.s[q.k],base=w+'-'+S.day+'-iso-'+o.id;let r='';for(let i=1;i<=R;i++){const k=base+'-'+i;r+=`<button class="chip" data-chk="${k}" aria-pressed="${!!S.chk[k]}">Round ${i}</button>`}
 return`<article class="mi"><canvas class="anim" data-k="${o.an}" aria-label="رسمة متحركة: ${o.n}"></canvas><div><h3 dir="ltr">${o.n}</h3><p class="rx" dir="ltr">${R} Rounds × ${sec}s${o.per}</p><ul class="cues">${o.c.map(x=>`<li>${x}</li>`).join('')}</ul><div class="acts"><button class="chip" data-tm="${sec}" data-tl="${o.n}">Timer ${sec}s</button>${r}<a class="yt" href="${yt(o.n)}" target="_blank" rel="noopener">YouTube</a></div></div></article>`}
function vTrain(){const w=curWk(),ph=phase(w),dk=DAYS[S.day]?S.day:'A',D=DAYS[dk],ds=ymd(day0()),m=modeOf(ds),q=isoRx(w),fk=w+'-'+dk;
 let h=`<div class="seg days" role="group" aria-label="اليوم">${['A','B','C','U','R'].map(k=>`<button data-day="${k}" aria-pressed="${dk===k}">${k==='U'?'Upper':k==='R'?'Recovery':k}</button>`).join('')}</div>
<div class="seg" role="group" aria-label="المكان"><button data-home="0" aria-pressed="${!S.home}">Gym</button><button data-home="1" aria-pressed="${!!S.home}">Home</button></div>
<div class="row"><label for="wkSel" style="flex:0 0 auto;font-weight:700">Week</label><select id="wkSel" dir="ltr">${Array.from({length:12},(_,i)=>`<option value="${i+1}"${i+1===w?' selected':''}>Week ${i+1} · ${phase(i+1).n}</option>`).join('')}</select></div>`;
 h+=rdCard(ds);
 h+=`<div class="phase"><b dir="ltr">${ph.n}:</b> ${ph.d}</div><h2 dir="ltr">${D.n}: ${D.t}</h2>`;
 if(dk==='R'){h+=`<p class="note">Recovery: حركة خفيفة بتسرّع الاستشفاء من غير ما تتعب رجلك. لو في وجع بيزيد، روح لدكتور علاج طبيعي.</p>`;
  h+=`<div class="sech"><h2>Bike</h2><span>15–20 دقيقة</span></div>`+miCard('bike2',w+'-R-bike2');
  h+=`<div class="sech"><h2>Mobility Top 5</h2><span>10 دقايق</span></div>`+MOB.top.map(id=>miCard(id,w+'-R-'+id)).join('');
  h+=`<div class="sech"><h2>Core</h2><span>خفيف</span></div>`+isoCard(ISO[2],w,2);
  h+=`<button class="btn acc wide" id="fin">${S.done[fk]?'✓ Recovery Done':'Finish Recovery'}</button>`;
  $('#v-train').innerHTML=h;return}
 if(m!=='n'&&m!=='r')h+=`<p class="note"><b dir="ltr">${MODES[m][0]}:</b> ${MODES[m][1]}</p>`;
 if(m==='r')h+=`<p class="note">الـ Readiness بيقول Recovery النهارده. دوس <b dir="ltr">Recovery</b> فوق، أو كمّل لو متأكد إنك كويس.</p>`;
 h+=`<p class="mut">نفس التمارين طول الـ12 أسبوع عشان تحفظها. التمرينين اللي عليهم نفس رقم الـ Superset: Set من ده وSet من اللي بعده، وبعدين Rest. لما تعلّم ✓ على Set، الـ Rest Timer بيشتغل لوحده. ولو جهاز مشغول دوس Swap.</p>`;
 h+=`<div class="sech"><h2>Warm-up</h2><span>8–10 دقايق</span></div>`;
 h+=WU.map(id=>{const use=S.home&&MI[id].home?MI[id].home:id;return miCard(use,w+'-'+dk+'-wu-'+use)}).join('');
 h+=`<p class="tip"><b>Ramp-up Sets:</b> قبل أول تمرين تقيل، اعمل Set بنص الوزن × 8، وبعدين Set بتلت أرباعه × 5.</p>`;
 const L=dayList(dk,m),act=L.filter(x=>!x.skip),sk=L.filter(x=>x.skip);
 h+=`<div class="sech"><h2>Workout</h2><span>${act.length} تمارين</span></div>`;
 h+=act.map(x=>exHTML(x.id,w,m,dk)).join('');
 if(sk.length)h+=`<details class="skp"><summary>${sk.length} تمارين متشالين النهارده (${sk[0].skip})</summary><ul>${sk.map(x=>`<li dir="ltr">${EX[x.id].n}</li>`).join('')}</ul></details>`;
 const isos=m==='u'?ISO.filter(o=>o.id==='pk'):ISO,R=m==='l'?Math.max(1,q.r-1):q.r;
 h+=`<div class="sech"><h2>Isometrics</h2><span>${R} Rounds · Rest 60s</span></div><p class="mut">مسكات ثابتة في آخر التمرين: بتقوّي الأوتار والمفاصل (الركبة والكاحل) والـ Core. اعمل اللي تحت ورا بعض كـ Round، وارتاح دقيقة بين كل Round والتانية.</p>`;
 h+=isos.map(o=>isoCard(o,w,R)).join('');
 h+=`<button class="btn acc wide" id="fin">${S.done[fk]?'✓ Workout Done':'Finish Workout'}</button><p class="mut">بعده: Sauna 10–15 دقيقة أو Steam 10 دقايق، ونص لتر مية.</p>`;
 $('#v-train').innerHTML=h}
function vMob(){let h=`<h2 class="sec">Mobility</h2><div class="card"><p>الـ Mobility إنك تحرّك كل مفصل في مداه الكامل، عشان تتحرك أحسن في الكورة والجيم وتقلل الإصابات. بتعملها في 3 أماكن:</p><ol><li><b>Warm-up:</b> في أول كل تمرين جيم، وموجود في صفحة الـ Workout.</li><li><b>قبل الماتش:</b> الـ Warm-up بتاع الكورة (في More).</li><li><b>Mobility Session (10 دقايق):</b> في يوم راحة، أو بعد الكورة، أو قبل النوم. اعمل الـ Top 5، أو جروب واحد من اللي تحت.</li></ol><p class="mut">في الـ Stretch اللي فيه Hold: خد نَفَس بطيء، ومتشدّش لحد الوجع. لما تخلّص، علّم Mobility في صفحة Daily.</p></div>`;
 h+=`<div class="sech"><h2>Top 5</h2><span>10 دقايق · كل الجسم</span></div>`+MOB.top.map(id=>miCard(id)).join('');
 for(const g of MOB.groups)h+=`<div class="sech"><h2 dir="ltr">${g.n}</h2><span>${g.ids.length} تمارين</span></div>`+g.ids.map(id=>miCard(id)).join('');
 $('#v-mob').innerHTML=h}

const MT={w:['Weight','kg'],wa:['Waist','cm'],bj:['Broad Jump','cm']};
const MAIN=['sq','bp','rdl','cr','lpd','sp','idp','oar','ht','lc'];
let roC=null;
function drawChart(){const box=$('#chart');if(!box)return;const W=Math.max(260,box.clientWidth||300),H=210,l0=36,r0=12,t0=16,b0=24;
 const ws=S.meas.filter(m=>m.t==='w').sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
 const s0=pd(S.start),s1=new Date(s0);s1.setDate(s1.getDate()+84);let x0=s0.getTime(),x1=s1.getTime();
 for(const m of ws){const t=pd(m.d).getTime();if(t<x0)x0=t;if(t>x1)x1=t}
 const vals=ws.map(m=>+m.v).concat([82,70]),y0=Math.floor(Math.min.apply(null,vals))-1,y1=Math.ceil(Math.max.apply(null,vals))+1;
 const X=t=>(l0+(W-l0-r0)*(t-x0)/((x1-x0)||1)).toFixed(1),Y=v=>(t0+(H-t0-b0)*(1-(v-y0)/((y1-y0)||1))).toFixed(1);
 let g='';for(let v=Math.ceil(y0/2)*2;v<=y1;v+=2)g+=`<line class="gl" x1="${l0}" x2="${W-r0}" y1="${Y(v)}" y2="${Y(v)}"/><text class="tl" x="${l0-6}" y="${+Y(v)+4}" text-anchor="end">${v}</text>`;
 g+=`<line class="tg" x1="${X(s0.getTime())}" y1="${Y(82)}" x2="${X(s1.getTime())}" y2="${Y(75)}"/><text class="tl" x="${X(s1.getTime())}" y="${+Y(75)-8}" text-anchor="end">Week 12 ≈ 75</text>`;
 g+=`<line class="g70" x1="${l0}" x2="${W-r0}" y1="${Y(70)}" y2="${Y(70)}"/><text class="tl" x="${W-r0}" y="${+Y(70)-6}" text-anchor="end">Goal 70</text>`;
 if(ws.length)g+=`<polyline class="wl" points="${ws.map(m=>X(pd(m.d).getTime())+','+Y(+m.v)).join(' ')}"/>`+ws.map(m=>`<circle class="wd" r="4" cx="${X(pd(m.d).getTime())}" cy="${Y(+m.v)}"/>`).join('');
 else g+=`<text class="tl" x="${W/2}" y="${H/2}" text-anchor="middle">سجّل وزنك عشان يظهر هنا</text>`;
 box.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Weight chart">${g}</svg>`}
function vProg(){const d=day0();let sum=0;for(let i=0;i<7;i++){const sc=dayScore(addD(d,-i));sum+=sc.n?sc.k/sc.n:0}
 const done=Object.keys(S.done).filter(k=>/-[ABC]$/.test(k)).length,prs=Object.keys(S.prl).length,B=bestsAll(),ms=S.meas.slice().sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:0).slice(0,12);
 let h=`<h2 class="sec">Progress</h2><div class="figs"><div><b class="big" dir="ltr">${done}/36</b><span>Workouts خلّصتها</span></div><div><b class="big" dir="ltr">${Math.round(sum/7*100)}%</b><span>من الـ Daily في آخر 7 أيام</span></div><div><b class="big" dir="ltr">${prs}</b><span>PRs جديدة</span></div></div>`;
 h+=`<div class="card"><h3>Weight Chart</h3><div id="chart"></div><p class="mut">اتوزن 3 مرات في الأسبوع الصبح بعد الحمام وقبل الأكل، وبص على المتوسط مش على يوم واحد.</p></div>`;
 h+=`<div class="card"><h3>Log Measurement</h3><div class="row"><select id="mT" aria-label="نوع القياس" dir="ltr">${Object.keys(MT).map(k=>`<option value="${k}">${MT[k][0]} (${MT[k][1]})</option>`).join('')}</select><input id="mV" inputmode="decimal" placeholder="الرقم" aria-label="الرقم"><input id="mD" type="date" value="${ymd(d)}" aria-label="التاريخ"><button class="btn" id="mAdd">ضيف</button></div><ul class="list">${ms.map(m=>`<li><span dir="ltr">${MT[m.t]?MT[m.t][0]:''}: <b>${esc(m.v)}</b> ${MT[m.t]?MT[m.t][1]:''}</span><span class="mut">${esc(m.d)}</span><button class="x" data-del="${esc(m.id)}" aria-label="امسح القياس">×</button></li>`).join('')||'<li class="mut">لسه مفيش قياسات</li>'}</ul></div>`;
 const ids=Object.keys(B).sort((a,b)=>{const ia=MAIN.indexOf(a),ib=MAIN.indexOf(b);return(ia<0?99:ia)-(ib<0?99:ib)});
 const rowsB=ids.map(I=>`<tr><td dir="ltr">${esc(identName(I))}</td><td dir="ltr"><b>${f1(B[I].kg)}</b> kg × ${B[I].r}</td><td dir="ltr">Week ${B[I].w}</td></tr>`).join('');
 h+=`<div class="card"><h3>Best Lifts</h3>${rowsB?`<table><thead><tr><th>Exercise</th><th>Best</th><th>When</th></tr></thead><tbody>${rowsB}</tbody></table>`:'<p class="mut">هتظهر هنا أول ما تسجّل أوزانك في التمارين.</p>'}</div>`;
 h+=`<div class="card"><h3>12-Week Goals</h3><ul><li>Weight: من 82 لحوالي 75، وبعدها تكمل لـ 70 في حوالي 5–6 شهور</li><li>Back Squat: حوالي 70 kg × 5 (بدأت بـ 50)</li><li>Bench Press: حوالي 45–50 kg × 5 (بدأت بـ 35)</li><li>Broad Jump: أبعد من أول أسبوع</li></ul><h3>Week 12: Test</h3><ul><li>Back Squat و Bench Press و Romanian Deadlift: أتقل وزن تعمله 5 Reps نضيفة، ومعاك Spotter في البنش</li><li>Broad Jump: أحسن مسافة من 3 محاولات</li><li>Weight (متوسط 3 أيام) و Waist، وصورة من قدام ومن جنب</li></ul></div>`;
 $('#v-prog').innerHTML=h;drawChart();
 if(window.ResizeObserver){if(roC)roC.disconnect();roC=new ResizeObserver(()=>drawChart());roC.observe($('#chart'))}}
function vMore(){const w=weekOf(day0());
 $('#sched').innerHTML=[0,1,2,3,4,5,6].map(k=>{const p=WEEK[k];const t=p.a==='gym'?'Gym':p.a==='fb'?'Football · '+p.tm:'Rest / Padel';return`<li><b>${DN[k]}</b><span dir="ltr">${t}</span></li>`}).join('');
 $('#phbar').innerHTML=Array.from({length:12},(_,i)=>`<i class="${phase(i+1).k}${i+1===w?' now':''}"></i>`).join('');
 $('#phlist').innerHTML=PH.map(p=>`<li><b dir="ltr">Week ${p.a===p.b?p.a:p.a+'–'+p.b}: ${p.n}.</b> ${p.d}</li>`).join('');
 $('#ntf').innerHTML=ntfHTML();ntfAfter();
 $('#startD').value=S.start}

/* ================= actions ================= */
function addMeas(t,v,d){S.meas=S.meas.filter(m=>!(m.t===t&&m.d===d));S.meas.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t,v,d});save()}
function exportData(){try{const blob=new Blob([JSON.stringify(S)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='barnamg-backup-'+ymd(new Date())+'.json';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast('اتحمل الـ Backup')}catch(e){toast('التحميل مش شغال هنا، استخدم النسخ')}}
function copyText(s,ok){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(()=>toast(ok),()=>toast('مقدرتش أنسخ، علّم على النص وانسخه بإيدك'));else toast('النسخ مش شغال هنا، علّم على النص وانسخه بإيدك')}
function importData(inp){const f=inp.files&&inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const o=JSON.parse(rd.result);if(!o||typeof o!=='object'||!o.logs)throw 0;for(const k of['start','home','logs','meas','hab','done','chk','plan','dl','items','sw','rd','prl'])if(k in o)S[k]=o[k];fixState();save();toast('رجعت البيانات');show('today')}catch(e){toast('الملف ده مش Backup سليم')}inp.value=''};rd.readAsText(f)}
let rArm=0;
function resetData(b){if(!rArm){rArm=1;b.textContent='متأكد؟ اضغط تاني للمسح';setTimeout(()=>{rArm=0;b.textContent='امسح كل البيانات'},4000);return}rArm=0;S.logs={};S.meas=[];S.hab={};S.done={};S.chk={};S.plan={};S.dl={};S.items=null;S.sw={};S.rd={};S.prl={};save();toast('اتمسحت البيانات');show('today')}
function after(id){cleanAnims();bindAnims($('#'+id))}
function rToday(){vToday();after('v-today')}
function rDaily(){vDaily();after('v-daily')}
function rTrain(){vTrain();after('v-train')}
function rMob(){vMob();after('v-mob')}
function keep(el,fn){const y=window.scrollY;fn();window.scrollTo(0,y)}
function show(t){if(!$('#v-'+t))t='today';S.tab=t;save();
 document.querySelectorAll('.view').forEach(v=>{v.hidden=v.id!=='v-'+t});
 document.querySelectorAll('#tabs button').forEach(b=>b.setAttribute('aria-current',b.dataset.t===t?'page':'false'));
 vHead();if(t==='today')rToday();else if(t==='daily')rDaily();else if(t==='train')rTrain();else if(t==='mob')rMob();else if(t==='prog')vProg();else if(t==='more')vMore();
 if(t==='train')wakeOn();else wakeOff();
 window.scrollTo(0,0)}
function setType(ds,ty){const def=WEEK[pd(ds).getDay()].a;if(ty===def)delete S.plan[ds];else S.plan[ds]=ty;save()}
function itemsCopy(){if(!S.items)S.items=DI.map(x=>Object.assign({},x));return S.items}
function onCheck(b){const k=b.dataset.l,i=+b.dataset.i,lg=S.logs[k]||(S.logs[k]=[]),v=lg[i]||(lg[i]=[null,null,false]);v[2]=!v[2];b.setAttribute('aria-pressed',String(v[2]));
 if(!v[2]){if(S.prl[k+'#'+i]){delete S.prl[k+'#'+i];const row=b.closest('.set');row.classList.remove('pr');row.querySelector('span').textContent=i+1}save();return}
 const id=b.dataset.ex,e=EX[id],p=parseKey(k),w=p?p.w:curWk(),dk=p?p.day:S.day,V=vari(e),r=rxV(e,V,w),m=modeOf(ymd(day0())),T=parseReps(r.r),sg=suggest(e,V,w,r,m,k),row=b.closest('.set'),ins=row.querySelectorAll('input');
 const prev=i>0?lg[i-1]:null;
 if(v[0]==null||v[0]===''){const kg=prev&&prev[0]?prev[0]:(sg?f1(sg.kg):null);if(kg!=null){v[0]=String(kg);ins[0].value=v[0]}}
 if(v[1]==null||v[1]===''){const rp=prev&&prev[1]?prev[1]:(T?String(T.lo):null);if(rp!=null){v[1]=String(rp);ins[1].value=v[1]}}
 save();
 let pr='';if(prCheck(k,i)){S.prl[k+'#'+i]=1;save();row.classList.add('pr','pop');row.querySelector('span').textContent='🏆';vib([60,40,60,40,180]);pr='🏆 PR جديد! <bdi>'+esc(V.n)+'</bdi> · <bdi>'+esc(v[0])+' kg × '+esc(v[1])+'</bdi>'}
 const si=ssInfo(dk,id);
 if(si&&si.pos===0){const mv=vari(EX[si.mate]);toast((pr?pr+'<br>':'<bdi>Superset</bdi>: ')+'روح على <bdi>'+esc(mv.n)+'</bdi> على طول',pr?3600:2400,1);return}
 const sec=V.home?60:(restSec(r.rest)||60);tmStart(sec,'Rest · '+V.n);if(pr)toast(pr,3200,1)}

document.addEventListener('click',ev=>{const el=ev.target;if(!el.closest)return;
 const cv=el.closest('canvas.anim');if(cv){const s=ST.get(cv);if(s){s.on=!s.on;s.dr=0;if(s.on)s.t0=performance.now()}return}
 const b=el.closest('button');if(!b)return;
 if(b.dataset.t){show(b.dataset.t);return}
 if(b.dataset.go){S.day=b.dataset.go;const gw=+b.dataset.gw||0;S.wk=gw&&gw!==weekOf(day0())?gw:0;save();show('train');return}
 if(b.dataset.wd){pick=pick===b.dataset.wd?'':b.dataset.wd;keep(b.closest('.card'),rToday);return}
 if(b.dataset.ty){setType(b.dataset.ds,b.dataset.ty);if(S.tab==='today')rToday();return}
 if(b.dataset.day){S.day=b.dataset.day;save();rTrain();return}
 if(b.dataset.home!=null){S.home=b.dataset.home==='1';save();rTrain();return}
 if(b.dataset.rq){const ds=ymd(day0()),r=S.rd[ds]||(S.rd[ds]={});r[b.dataset.rq]=+b.dataset.rv;delete r.m;rdOpen=true;if(rdFull(r)){const rec=recMode(r,day0());S.day=dayForMode(rec)}save();rTrain();return}
 if(b.dataset.rm){const ds=ymd(day0()),r=S.rd[ds]||(S.rd[ds]={});r.m=b.dataset.rm;rdOpen=true;S.day=dayForMode(r.m);save();rTrain();return}
 if(b.id==='rdOk'){rdOpen=false;rTrain();return}
 if(b.id==='rdEdit'){rdOpen=true;rTrain();return}
 if(b.dataset.swap){const id=b.dataset.swap;swOpen=swOpen===id?'':id;keep($('#ex-'+id),rTrain);return}
 if(b.dataset.pick){const id=b.dataset.pick,k=b.dataset.pk;if(k)S.sw[id]=k;else delete S.sw[id];swOpen='';save();keep($('#ex-'+id),rTrain);toast(k?'اتبدّل التمرين':'رجع التمرين الأصلي');return}
 if(b.dataset.chk){const k=b.dataset.chk;S.chk[k]=!S.chk[k];if(!S.chk[k])delete S.chk[k];b.setAttribute('aria-pressed',String(!!S.chk[k]));save();return}
 if(b.dataset.tm){tmStart(+b.dataset.tm,b.dataset.tl||'');return}
 if(b.id==='tmrX'){tmStop();return}
 if(b.id==='tmrP'){if(tmEnd){tmEnd+=30000;clearTimeout(tmTO);tmTO=setTimeout(tick,tmEnd-Date.now()+40);tick()}return}
 if(b.classList.contains('ck')){onCheck(b);return}
 if(b.id==='wPlus'||b.id==='wMinus'){const ds=ymd(day0()),o=S.dl[ds]||(S.dl[ds]={w:0,d:{}});o.w=Math.max(0,Math.min(40,(o.w||0)+(b.id==='wPlus'?1:-1)));save();keep(b.closest('.card'),rDaily);if(b.id==='wPlus'&&o.w===wtOf(typeOf(day0()))){vib([40,30,40]);toast('عاش! خلصت مية النهارده')}return}
 if(b.dataset.it){const ds=ymd(day0()),o=S.dl[ds]||(S.dl[ds]={w:0,d:{}});o.d=o.d||{};const id=b.dataset.it;if(o.d[id])delete o.d[id];else o.d[id]=1;save();keep(b,rDaily);return}
 if(b.dataset.iw){const w=weekOf(day0()),key='W'+w,o=S.dl[key]||(S.dl[key]={d:{}});const id=b.dataset.iw;if(o.d[id])delete o.d[id];else o.d[id]=1;save();keep(b,rDaily);return}
 if(b.id==='mOpen'){mng=true;rDaily();const n=$('#mClose');if(n)n.closest('.card').scrollIntoView({block:'start'});return}
 if(b.id==='mClose'){mng=false;rDaily();return}
 if(b.dataset.itog){const L=itemsCopy(),it=L.find(x=>x.id===b.dataset.itog);if(it){it.off=!it.off;save();keep(b,rDaily)}return}
 if(b.dataset.idel){S.items=itemsCopy().filter(x=>x.id!==b.dataset.idel);save();rDaily();return}
 if(b.id==='niAdd'){const n=($('#niN').value||'').trim(),on=$('#niO').value||'all';if(!n){toast('اكتب اسم الحاجة');return}itemsCopy().push({id:'c'+Date.now().toString(36),n:n.slice(0,40),h:'',on,c:1});save();rDaily();toast('اتضافت');return}
 if(b.id==='qWb'){const v=num($('#qW').value);if(v==null||v<30||v>250){toast('اكتب وزن صحيح بالـ kg');return}addMeas('w',v,ymd(day0()));toast('اتسجل الوزن');rToday();return}
 if(b.id==='fin'){const k=curWk()+'-'+(DAYS[S.day]?S.day:'A');if(S.done[k])delete S.done[k];else S.done[k]=ymd(day0());save();
  if(S.done[k]){const n=Object.keys(S.prl).filter(x=>x.indexOf(k+'-')===0).length;toast('عاش! <bdi>'+(S.day==='R'?'Recovery':'Workout')+' ✓'+(n?' · '+n+' PR':'')+'</bdi><br><bdi>Sauna</bdi> 10 دقايق ونص لتر مية',3200,1);vib([60,40,120])}
  rTrain();return}
 if(b.id==='inst'){if(dip){dip.prompt();dip.userChoice.then(()=>{dip=null;rToday()},()=>{})}return}
 if(b.id==='mAdd'){const t=$('#mT').value,v=num($('#mV').value),dd=$('#mD').value||ymd(day0());if(v==null||v<=0){toast('اكتب رقم صحيح');return}addMeas(t,v,dd);toast('اتسجل');vProg();return}
 if(b.dataset.del){S.meas=S.meas.filter(m=>m.id!==b.dataset.del);save();vProg();return}
 if(b.id==='nOn'){enablePush(false);return}
 if(b.id==='nRe'){enablePush(true);return}
 if(b.id==='nCopy'){copyText(pushCode(),'اتنسخ الكود');return}
 if(b.id==='nTest'){localNote('النوتفكيشن شغالة ✓','كده الموبايل جاهز يستقبل النوتفكيشن','test');return}
 if(b.id==='exp'){exportData();return}
 if(b.id==='cpy'){copyText(JSON.stringify(S),'اتنسخت البيانات');return}
 if(b.id==='rst'){resetData(b);return}
});
document.addEventListener('keydown',ev=>{const t=ev.target;if(t&&t.matches&&t.matches('label.btn')&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();$('#imp').click()}});
document.addEventListener('input',ev=>{const t=ev.target;if(!t.dataset||!t.dataset.l||t.dataset.f==null)return;const k=t.dataset.l,i=+t.dataset.i,f=+t.dataset.f,lg=S.logs[k]||(S.logs[k]=[]),v=lg[i]||(lg[i]=[null,null,false]),s=norm(t.value);v[f]=s===''?null:s;save()});
document.addEventListener('change',ev=>{const t=ev.target;
 if(t.id==='wkSel'){S.wk=+t.value;save();rTrain()}
 else if(t.id==='startD'){if(t.value){S.start=t.value;S.wk=0;save();vHead();vMore();toast('اتغيّر الـ Start Date')}}
 else if(t.id==='imp')importData(t)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){mergeInbox();if(S.tab==='train')wakeOn();else if(S.tab==='today')rToday();else if(S.tab==='daily')rDaily()}});

/* ================= start ================= */
readCS();
const mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
if(mq){const f=()=>{readCS();ST.forEach(s=>{s.dr=0})};if(mq.addEventListener)mq.addEventListener('change',f);else if(mq.addListener)mq.addListener(f)}
window.addEventListener('resize',()=>ST.forEach(s=>{s.dr=0}));
if(S.wk&&S.wk<=weekOf(day0()))S.wk=0;
try{const qt=new URLSearchParams(location.search).get('tab');if(qt&&$('#v-'+qt)){S.tab=qt;history.replaceState(null,'',location.pathname)}}catch(e){}
show(S.tab||'today');
requestAnimationFrame(frame);
if('serviceWorker' in navigator&&location.protocol!=='file:'){const hadSW=!!navigator.serviceWorker.controller;let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadSW&&!rl){rl=true;location.reload()}});navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('message',ev=>{const d=ev.data;if(d==='inbox')mergeInbox();else if(d&&d.tab&&$('#v-'+d.tab))show(d.tab)})}
if(isStandalone()&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
mergeInbox();writeSnap();
