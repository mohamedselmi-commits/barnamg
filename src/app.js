/* ================= helpers ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const norm=s=>String(s==null?'':s).replace(/[٠-٩]/g,d=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))).replace(/[۰-۹]/g,d=>String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d))).replace(/[٫,]/g,'.').trim();
const num=s=>{const v=parseFloat(norm(s));return isFinite(v)?v:null};
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const a=String(s||'').split('-').map(Number);return new Date(a[0]||2026,(a[1]||1)-1,a[2]||1)};
const day0=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const ddiff=(a,b)=>Math.round((b-a)/864e5);
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const f1=v=>String(Math.round(v*100)/100);
let tT=0;
function toast(m,ms,html){const t=$('#toast');if(html)t.innerHTML=m;else t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),ms||2400)}
const vib=p=>{try{if(navigator.vibrate)navigator.vibrate(p)}catch(e){}};

/* ================= state ================= */
const KEY='barnamg12_v1';
const S={v:4,start:'2026-12-13',tab:'today',day:'A',wk:0,home:false,logs:{},meas:[],hab:{},done:{},chk:{},plan:{},dl:{},items:null,sw:{},rd:{},prl:{},ntf:{},
 lang:'ar',theme:'auto',voice:false,music:'',short:false,ns:false,bd:{},ph:{},vid:{},bk:'',rt:'mob',itAdd:[]};
const OBJ=['logs','hab','done','chk','plan','dl','sw','rd','prl','ntf','bd','ph','vid'];
function fixState(){for(const k of OBJ)if(!S[k]||typeof S[k]!=='object'||Array.isArray(S[k]))S[k]={};if(!Array.isArray(S.meas))S.meas=[];if(S.items!=null&&!Array.isArray(S.items))S.items=null;if(!Array.isArray(S.itAdd))S.itAdd=[];
 for(const ds in S.hab){const a=S.hab[ds];if(!Array.isArray(a))continue;const o=S.dl[ds]||(S.dl[ds]={w:0,d:{}});o.d=o.d||{};if(a[0])o.d.mob=1;if(a[1]&&!(o.w>0))o.w=12;if(a[2])o.d.steps=1;if(a[3])o.d.sleep=1}
 S.hab={};if(S.lang!=='en')S.lang='ar';if(['auto','light','dark'].indexOf(S.theme)<0)S.theme='auto';if(['mob','fw','pre','lib'].indexOf(S.rt)<0)S.rt='mob'}
try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);if(o&&typeof o==='object')for(const k in S)if(k in o&&k!=='v')S[k]=o[k]}}catch(e){}
fixState();
if(S.tab==='food')S.tab='today';if(S.tab==='mob'){S.tab='rout';S.rt='mob'}
const fixAr=s=>typeof s==='string'?s.replace(/(\d+(?:\.\d+)?\s?[–-]\s?\d+(?:\.\d+)?)/g,'\u2066$1\u2069'):s;
const L=(ar,en)=>S.lang==='en'?en:(Array.isArray(ar)?ar.map(fixAr):fixAr(ar));
let sT=0,snT=0;
const save=()=>{clearTimeout(sT);sT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}},120);clearTimeout(snT);snT=setTimeout(writeSnap,600)};
const DNA=['الأحد','الاتنين','التلات','الأربع','الخميس','الجمعة','السبت'],DNE=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const DSA=['حد','اتنين','تلات','أربع','خميس','جمعة','سبت'],DSE=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MNA=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'],MNE=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DN=()=>L(DNA,DNE),DS=()=>L(DSA,DSE),MN=()=>L(MNA,MNE);
const fmt=d=>S.lang==='en'?DNE[d.getDay()].slice(0,3)+' '+d.getDate()+' '+MNE[d.getMonth()]:DNA[d.getDay()]+' '+d.getDate()+' '+MNA[d.getMonth()];
const fmtS=d=>S.lang==='en'?MNE[d.getMonth()]+' '+d.getDate():d.getDate()+' '+MNA[d.getMonth()];
const yt=n=>'https://www.youtube.com/results?search_query='+encodeURIComponent((S.lang==='en'?'how to ':'شرح تمرين ')+n);
const YTI='<img src="img/youtube.png" alt="YouTube" width="22" height="16">',CLI='<img src="img/claude.png" alt="Claude" width="20" height="20" style="vertical-align:-4px">';
const weekOf=d=>{const n=ddiff(pd(S.start),d);return n<0?0:Math.floor(n/7)+1};
const curWk=()=>S.wk||Math.max(1,weekOf(day0()));
const wkStart=w=>addD(pd(S.start),(w-1)*7);
const wcOf=w=>((Math.max(1,w)-1)%12)+1,cycOf=w=>Math.floor((Math.max(1,w)-1)/12)+1;

/* ================= icons ================= */
const ICP={home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',dumbbell:'<path d="M6.5 7v10M3.5 9.5v5M17.5 7v10M20.5 9.5v5M6.5 12h11"/>',check:'<path d="M8 11.5l3 3 7-7"/><path d="M20 13v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9"/>',
stretch:'<circle cx="12" cy="4.5" r="2"/><path d="M12 7.5v6M12 13.5l-4.5 7M12 13.5l4.5 7M4.5 10l7.5-1.5 7.5 1.5"/>',chart:'<path d="M4 20V11M10 20V5M16 20v-6M2 20.5h20"/>',set:'<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
chat:'<path d="M20.5 12a8.5 8.5 0 0 1-12.4 7.5L3.5 20.5l1-4.4A8.5 8.5 0 1 1 20.5 12z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',camera:'<path d="M4 8h3.2L9 5h6l1.8 3H20v11H4z"/><circle cx="12" cy="13" r="3.5"/>',download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
upload:'<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',speaker:'<path d="M4 9.5v5h4l5 4v-13l-5 4z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',music:'<path d="M9 18V5.5l11-2v12.5"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
timer:'<circle cx="12" cy="13.5" r="7.5"/><path d="M12 10v3.5l2.5 2M9.5 2.5h5"/>',expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',refresh:'<path d="M20 11.5a8 8 0 1 0-2.3 5.6"/><path d="M20 4.5v7h-7"/>',bolt:'<path d="M13 2.5L4.5 14H11l-1 7.5 8.5-11.5H12z"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8.2-8 9-4.5-.8-8-4-8-9V6z"/>',ball:'<circle cx="12" cy="12" r="9"/><path d="M12 7.5l3.8 2.8-1.5 4.4H9.7l-1.5-4.4z"/>',book:'<path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19"/>',
image:'<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.8"/><path d="M21 16l-5-5-8.5 8"/>',trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 21h7M9.5 17h5"/>',drop:'<path d="M12 3.5s6 6.3 6 10.8a6 6 0 0 1-12 0C6 9.8 12 3.5 12 3.5z"/>',
calendar:'<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',star:'<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z"/>',flame:'<path d="M12 3c1 4 5 5.5 5 10.2a5 5 0 0 1-10 0c0-2.5 1.4-4 2.4-5 .4 2 1.4 3 2.5 3-1-3 0-6 .1-8.2z"/>',
plus:'<path d="M12 5v14M5 12h14"/>',chev:'<path d="M9 6l6 6-6 6"/>',play:'<path d="M8 5.5l11 6.5-11 6.5z"/>',lib:'<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',scale:'<path d="M4.5 20h15l-2-11h-11z"/><path d="M12 9V6M9.5 6h5"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICP[n]||''}</svg>`;

/* ================= program ================= */
const PH=[
{k:'p1',n:'Foundation',a:1,b:3,d:'تتعلم الحركات وتبني أساس. سيب 2–3 Reps في الخزان (RIR 2–3).'},
{k:'dl',n:'Deload',a:4,b:4,f:'p1',d:'نفس أوزان آخر أسبوع أو أقل 10٪، وSet أقل من كل تمرين.'},
{k:'p2',n:'Strength & Hypertrophy',a:5,b:7,d:'أوزان أتقل وReps أقل في التمارين الأساسية. RIR 1–2.'},
{k:'dl',n:'Deload',a:8,b:8,f:'p2',d:'نفس أوزان آخر أسبوع أو أقل 10٪، وSet أقل من كل تمرين.'},
{k:'p3',n:'Strength & Power',a:9,b:11,d:'أتقل أوزان في البرنامج، والـ Plyo أسرع وأقوى.'},
{k:'ts',n:'Test Week',a:12,b:12,d:'اختبر أرقامك الجديدة وقيس نفسك (التفاصيل في Progress).'}];
const phase=w=>{const c=wcOf(w);return PH.find(p=>c>=p.a&&c<=p.b)||PH[0]};
const phD=p=>L(p.d,PH_EN[p.k]);
function rx(e,w){const p=phase(w);
 if(p.k==='dl'){const b=e.p[p.f];return{s:Math.max(2,b[0]-1),r:b[1],rest:b[2]}}
 if(p.k==='ts'){if(e.t)return{s:3,r:'5 (Test)',rest:'3 min',note:L('سخّن كويس وزوّد لحد أتقل وزن تعمله 5 Reps نضيفة','Warm up well and build to the heaviest clean 5 reps')};const b=e.p.p1;return{s:2,r:b[1],rest:b[2],note:L('خفيف النهارده','Light today')}}
 const b=e.p[p.k];return{s:b[0],r:b[1],rest:b[2]}}
const rxTxt=(s,r,rest)=>s+' Sets × '+r+(/^[\d–\-\s]+$/.test(r)?' Reps':'')+(rest?' · Rest '+rest:'');
const WEEK={0:{a:'gym'},1:{a:'fb',tm:'8–10 PM'},2:{a:'gym'},3:{a:'gym'},4:{a:'fb',tm:'11 PM–12 AM'},5:{a:'fb',tm:'9–11 PM'},6:{a:'rest'}};
const TY={gym:'Gym',fb:'Football',padel:'Padel',rest:'Rest'};
const TYA={gym:'جيم',fb:'كورة',padel:'بادل',rest:'راحة'};
const tyL=t=>L(TYA[t],TY[t]);
const typeOf=d=>S.plan[ymd(d)]||WEEK[d.getDay()].a;
const fbTm=d=>typeOf(d)==='fb'&&WEEK[d.getDay()].a==='fb'?WEEK[d.getDay()].tm:'';

const EX=/*EX*/;
const ALT=/*ALT*/;
for(const k in EX){EX[k].id=k;if(ALT[k])EX[k].alt=ALT[k]}
const DAYS={
A:{n:'Day A',t:'Lower Strength + Chest & Back',ex:['bj','sq','bp','cr','rl','pal','calf','kr'],ss:[['bp','cr'],['rl','pal'],['calf','kr']]},
B:{n:'Day B',t:'Power + Hamstrings + Shoulders',ex:['brj','rdl','lpd','sp','bss','cop','lc','db'],ss:[['lpd','sp'],['bss','cop'],['lc','db']]},
C:{n:'Day C',t:'Upper Body + Athletic',ex:['lb','idp','oar','ht','lr','fp','cu','tp','tib','wc'],ss:[['idp','oar'],['lr','fp'],['cu','tp'],['tib','wc']]},
U:{n:'Upper + Core',t:'No legs',ex:['bp','cr','lpd','sp','fp','cu','pal','db'],ss:[['bp','cr'],['lpd','sp'],['fp','cu'],['pal','db']]},
R:{n:'Recovery',t:'Bike + Mobility',ex:[],ss:[]}};
const dLab=k=>k==='U'?'Upper':k==='R'?'Recovery':'Day '+k;
const dSub=k=>k==='U'?L('من غير رجل','No legs'):DAYS[k].t;
const cueOf=(e,sfx)=>{if(S.lang!=='en'){let c=e.c;if(sfx==='-h')c=e.h.c&&e.h.c.length?e.h.c:e.c;else if(sfx){const a=(e.alt||[]).find(x=>'~'+x.k===sfx);if(a)c=a.c}return c.map(fixAr)}
 const E=EN_EX[e.id]||{};if(sfx==='-h')return E.h&&E.h.length?E.h:(E.c||e.c);if(sfx){const A=EN_ALT[e.id+sfx];if(A)return A.c}return E.c||e.c};
const whyOf=(e,a)=>L(a.w,(EN_ALT[e.id+'~'+a.k]||{}).w||a.w);
const setupOf=e=>L(e.s,(EN_EX[e.id]||{}).s||e.s);

const MI={
bike:{n:'Bike (Easy)',d:'5 min',c:['سرعة خفيفة لحد ما جسمك يسخن ونَفَسك يعلى سنة'],home:'jacks'},
bike2:{n:'Bike (Easy)',d:'15–20 min',c:['سرعة هادية: تقدر تتكلم وانت بتلعب','بيسرّع الاستشفاء لرجلك من غير تعب'],an:'bike'},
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
for(const k in MI){if(EN_MI[k])MI[k].e=EN_MI[k];if(!MI[k].an)MI[k].an=k}
Object.assign(MI,MI2);
const miCues=m=>L(m.c,m.e||m.c);
const WU=['bike','legswing','wgs','anklerock','hip9090','catcow','passthrough'],WUS=['bike','legswing','wgs'];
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
{id:'pre',n:'Prehab',h:'الكاحل والركبة، 10 دقايق',on:'rest'},
{id:'carb',n:'Pre-match Carbs',h:'كارب قبل الماتش بساعتين أو تلاتة',on:'fb'},
{id:'salts',n:'Water + Salts',h:'مية بأملاح بعد الماتش',on:'fb'},
{id:'cycle',n:'Cycling',h:'مرة في الأسبوع: Ride هادي 30–40 دقيقة',on:'week'}];
const ONL={all:['كل يوم','Every day'],gym:['أيام الجيم','Gym days'],fb:['أيام الكورة','Football days'],rest:['أيام الراحة','Rest days'],week:['مرة في الأسبوع','Once a week']};
const itH=it=>it.c?(it.h||''):L(it.h||'',EN_DI[it.id]||it.h||'');
function mergeItems(){if(!S.items)return;for(const id of['pre'])if(S.itAdd.indexOf(id)<0){if(!S.items.some(x=>x.id===id)){const d=DI.find(x=>x.id===id);if(d)S.items.push(Object.assign({},d))}S.itAdd.push(id)}}
mergeItems();
const items=()=>S.items||DI;
const itemsFor=t=>items().filter(it=>!it.off&&it.on!=='week'&&(it.on==='all'||it.on===t));
const weekly=()=>items().filter(it=>!it.off&&it.on==='week');
const wtOf=t=>t==='rest'?12:14;
const dlOf=ds=>S.dl[ds]||{w:0,d:{}};
function doneOn(ds){for(const k in S.done)if(S.done[k]===ds){const p=k.split('-');return{w:+p[0],day:p[1]}}return null}
function dayScore(d){const ds=ymd(d),t=typeOf(d),o=dlOf(ds),its=itemsFor(t);let n=its.length+1,k=its.filter(it=>o.d&&o.d[it.id]).length+((o.w||0)>=wtOf(t)?1:0);if(t==='gym'){n++;if(doneOn(ds))k++}return{k,n}}
function streak(id){let n=0;const t0=day0(),it=id==='_w'?{on:'all'}:items().find(x=>x.id===id);if(!it)return 0;
 for(let i=0;i<400;i++){const d=addD(t0,-i),ds=ymd(d),t=typeOf(d);if(it.on!=='all'&&it.on!==t)continue;const o=dlOf(ds),ok=id==='_w'?(o.w||0)>=wtOf(t):!!(o.d&&o.d[id]);if(ok)n++;else if(i>0)break}
 return n}

/* week plan */
function weekPlan(w){const s=wkStart(w),t0=day0(),pend=['A','B','C'].filter(X=>!S.done[w+'-'+X]),out=[];
 for(let i=0;i<7;i++){const d=addD(s,i),ds=ymd(d),t=typeOf(d),dn=doneOn(ds),o={d,ds,t,dn,day:dn?dn.day:'',past:d<t0,today:ds===ymd(t0)};
  if(!dn&&t==='gym'){if(o.past)o.miss=1;else o.day=pend.shift()||''}
  out.push(o)}
 return out}
function shortOf(w,ds){if(w<1)return[];const t0=ymd(day0()),pend=['A','B','C'].filter(X=>!S.done[w+'-'+X]);let left=0;for(const o of weekPlan(w))if(o.t==='gym'&&!o.dn&&o.ds>ds&&o.ds>=t0)left++;return pend.slice(left)}
function todayPlan(){const d=day0(),w=weekOf(d),t=typeOf(d);if(w<1){const dn=doneOn(ymd(d));return{w,t,dn,day:''}}
 const o=weekPlan(w)[ddiff(wkStart(w),d)];let day=o.day,ww=w,next=0;
 if(t==='gym'&&!o.dn&&!day){const n=['A','B','C'].find(X=>!S.done[(w+1)+'-'+X]);if(n){day=n;ww=w+1;next=1}}
 return Object.assign({},o,{w:ww,day,next})}
function nextGymTxt(){const t0=day0();for(let i=1;i<=8;i++){const d=addD(t0,i),w=weekOf(d);if(w<1)continue;const o=weekPlan(w)[ddiff(wkStart(w),d)];if(o.t==='gym')return DN()[d.getDay()]+(o.day?' · '+dLab(o.day):'')}return''}

/* readiness */
const RQ=[{k:'s',n:'Sleep',o:[['7h+','7h+'],['5–7h','5–7h'],['أقل من 5h','Under 5h']]},{k:'l',n:'Legs',o:[['فريش','Fresh'],['متكسّرة شوية','A bit sore'],['متكسّرة جداً','Very sore']]},{k:'e',n:'Energy',o:[['عالية','High'],['عادية','Normal'],['واطية','Low']]},{k:'p',n:'Pain / Strain',o:[['مفيش','None'],['شد خفيف','Mild tightness'],['وجع واضح','Clear pain']]}];
const MODES={n:['Normal','التمرين زي ما هو','Workout as planned'],l:['Light','Set أقل في كل تمرين، ووزن أخف 10٪، ومن غير Plyo','One set fewer, 10% lighter, no plyos'],u:['Upper + Core','من غير رجل: صدر وضهر وكتف ودراع و Core','No legs: chest, back, shoulders, arms and core'],r:['Recovery','Bike هادي و Mobility بس','Easy bike and mobility only']};
const mDesc=k=>L(MODES[k][1],MODES[k][2]);
const ctxRd=d=>({fy:typeOf(addD(d,-1))==='fb',ft:typeOf(addD(d,1))==='fb'});
const rdFull=r=>!!r&&r.s!=null&&r.l!=null&&r.e!=null&&r.p!=null;
function recMode(r,d){if(!rdFull(r))return'';const c=ctxRd(d);if(r.p===2)return'r';if(r.l===2||r.p===1)return'u';const F=r.s+r.l+r.e+(c.fy?1:0)+(c.ft?1:0);return F>=5?'u':F>=3?'l':'n'}
function modeOf(ds){const r=S.rd[ds];if(!r)return'n';return r.m||recMode(r,pd(ds))||'n'}
function dayForMode(m){if(m==='u')return'U';if(m==='r')return'R';const T=todayPlan();return T.day||(S.day==='U'||S.day==='R'?'A':S.day)}

/* variants, history, suggestions, PRs */
function vari(e){
 if(S.home)return{k:'h',sfx:'-h',n:e.h.n,an:animKey(e,true),c:cueOf(e,'-h'),home:1,fixed:e.h.p,id:e.id+'-h',inc:0};
 const k=S.sw[e.id]||'';
 if(k==='h')return{k:'h',sfx:'-h',n:e.h.n,an:animKey(e,true),c:cueOf(e,'-h'),home:1,fixed:e.h.p,id:e.id+'-h',sw:1,inc:0};
 const a=k&&e.alt?e.alt.find(x=>x.k===k):null;
 if(a)return{k,sfx:'~'+k,n:a.n,an:a.an,c:cueOf(e,'~'+k),src:a.p?a:e,inc:a.inc||0,inv:!!a.inv,id:a.ref||(e.id+'~'+k),sw:1};
 return{k:'',sfx:'',n:e.n,an:e.an,c:cueOf(e,''),src:e,inc:e.inc||0,inv:false,id:e.id}}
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
const e1rm=(kg,r)=>r<=1?kg:kg*(1+r/30);
function lastTxt(I,key){const H=sessions(I).filter(s=>s.k!==key);if(!H.length)return'';return H[H.length-1].sets.map(v=>f1(v[0])+'×'+v[1]).join(' · ')}
function suggest(e,V,w,r,mode,key){const T=parseReps(r.r);if(!T||V.fixed)return null;
 const H=sessions(V.id).filter(s=>s.k!==key);if(!H.length)return null;const Lx=H[H.length-1];
 const W=Math.max.apply(null,Lx.sets.map(v=>v[0])),atW=Lx.sets.filter(v=>v[0]===W),inc=V.inc||2.5;
 const e2=EX[Lx.id],V2=e2?varFor(e2,Lx.sfx):null,rL=V2?rxV(e2,V2,Lx.w):null,TL=rL?parseReps(rL.r):null,sL=rL?rL.s:atW.length;
 let kg=W,why='';
 if(phase(w).k==='dl'){kg=V.inv?W+inc:rnd(W*0.9,inc);why=L('Deload: أخف من آخر مرة','Deload: lighter than last time')}
 else if(TL&&TL.lo===T.lo&&TL.hi===T.hi){
  if(atW.length>=sL&&atW.every(v=>v[1]>=T.hi)){kg=V.inv?Math.max(0,W-inc):W+inc;why=V.inv?L('كمّلت كل الـ Reps: قلّل المساعدة '+f1(inc)+' kg','All reps done: reduce assistance by '+f1(inc)+' kg'):L('كمّلت كل الـ Reps المرة اللي فاتت: زوّد '+f1(inc)+' kg','You hit all reps last time: add '+f1(inc)+' kg')}
  else why=L('نفس الوزن، وحاول توصل '+T.hi+' Reps في كل Set','Same weight; aim for '+T.hi+' reps on every set')}
 else if(V.inv)why=L('نفس المساعدة بتاعة آخر مرة','Same assistance as last time');
 else{const e1=Math.max.apply(null,Lx.sets.map(v=>v[0]*(1+v[1]/30)));kg=rnd(e1/(1+T.lo/30)*0.97,inc);why=L('الـ Reps اتغيّرت، وده الوزن المناسب ليها','The reps changed; this weight fits them')}
 if(mode==='l'&&!V.inv){kg=rnd(kg*0.9,inc);why=L('Light النهارده: أخف 10٪','Light today: 10% lighter')}
 return kg>0?{kg,lo:T.lo,hi:T.hi,why}:null}
function prCheck(key,i){const p=parseKey(key);if(!p||!EX[p.id]||isInv(p.id,p.sfx))return false;const I=identOf(p.id,p.sfx),v=(S.logs[key]||[])[i];if(!v)return false;const kg=num(v[0]),r=num(v[1]);if(!(kg>0)||!r)return false;
 let bk=0,br=0,any=0;for(const k in S.logs){const q=parseKey(k);if(!q||identOf(q.id,q.sfx)!==I)continue;(S.logs[k]||[]).forEach((u,j)=>{if(!u||(k===key&&j===i))return;const a=num(u[0]),b=num(u[1]);if(!(a>0)||!b)return;any=1;if(a>bk){bk=a;br=b}else if(a===bk&&b>br)br=b})}
 return!!any&&(kg>bk||(kg===bk&&r>br))}
function bestsAll(){const b={};for(const k in S.logs){const p=parseKey(k);if(!p||!EX[p.id]||isInv(p.id,p.sfx))continue;const I=identOf(p.id,p.sfx);for(const v of S.logs[k]||[]){if(!v)continue;const kg=num(v[0]),r=num(v[1]);if(!(kg>0)||!r)continue;const o=b[I]||(b[I]={kg:0,r:0,w:p.w,e:0});if(kg>o.kg||(kg===o.kg&&r>o.r)){o.kg=kg;o.r=r;o.w=p.w}const e=e1rm(kg,r);if(e>o.e)o.e=e}}return b}
function ssInfo(dk,id){const D=DAYS[dk];if(!D)return null;for(let g=0;g<D.ss.length;g++){const i=D.ss[g].indexOf(id);if(i>=0)return{g:g+1,pos:i,mate:D.ss[g][1-i]}}return null}
function restSec(t){t=String(t||'');let m=/(\d+)\s*[–-]\s*(\d+)\s*min/.exec(t);if(m)return Math.round((+m[1]+ +m[2])/2*60);m=/(\d+)\s*min/.exec(t);if(m)return+m[1]*60;m=/(\d+)\s*s/.exec(t);return m?+m[1]:0}
function dayList(dk,m){const D=DAYS[dk];return D?D.ex.map(id=>{const e=EX[id];let skip='';if(e.ply&&(m==='l'||m==='u'))skip=MODES[m][0];else if(e.lo&&m==='u')skip=MODES[m][0];return{id,skip}}):[]}
function shortPick(dk,act){const D=DAYS[dk],ids=act.map(x=>x.id),inSS=id=>D.ss.some(g=>g.indexOf(id)>=0),keep=new Set();
 const ply=ids.find(id=>EX[id].ply);if(ply)keep.add(ply);const mains=ids.filter(id=>EX[id].t&&!inSS(id));mains.forEach(id=>keep.add(id));
 if(!mains.length){const o=ids.find(id=>!EX[id].ply&&!inSS(id));if(o)keep.add(o)}
 const gs=D.ss.filter(g=>g.every(id=>ids.indexOf(id)>=0));gs.slice(0,!ply&&!mains.length?2:1).forEach(g=>g.forEach(id=>keep.add(id)));
 return act.filter(x=>keep.has(x.id))}
function swapOpts(e){const o=[{k:'',n:e.n,w:L('الأصلي','Original')}];for(const a of e.alt||[])o.push({k:a.k,n:a.n,w:whyOf(e,a)});if(e.h&&!o.some(x=>x.n===e.h.n))o.push({k:'h',n:e.h.n,w:L('من غير أجهزة','No equipment')});return o}
function sessionPlan(){const w=curWk(),dk=DAYS[S.day]?S.day:'A',ds=ymd(day0()),m=modeOf(ds),sh=!!S.short&&dk!=='R';
 if(dk==='R')return{w,dk,m,sh:false,ex:[],skip:[],cut:[]};
 const all=dayList(dk,m),act=all.filter(x=>!x.skip),skip=all.filter(x=>x.skip),use=sh?shortPick(dk,act):act,cut=sh?act.filter(x=>use.indexOf(x)<0):[];
 const ex=use.map(x=>{const e=EX[x.id],V=vari(e),r=rxV(e,V,w);let sets=r.s;if(m==='l'&&sets>2)sets--;if(sh)sets=e.ply?Math.min(sets,2):Math.min(sets,3);
  const key=w+'-'+dk+'-'+x.id+V.sfx;return{id:x.id,e,V,r,sets,reps:r.r,rest:V.home?'':r.rest,key,sg:suggest(e,V,w,r,m,key),last:lastTxt(V.id,key)}});
 return{w,dk,m,sh,ex,skip,cut}}

/* stats + badges */
function stats(){const o={wo:0,fw:0,pr:Object.keys(S.prl).length,ws:streak('_w'),mob:0,d100:0,spd:0,ph:S.ph.n||0,cy:weekOf(day0())>12?1:0};
 const weeks={};for(const k in S.done){const m=/^(\d+)-([A-Z])$/.exec(k);if(!m||m[2]==='R')continue;o.wo++;if('ABC'.indexOf(m[2])>=0)(weeks[m[1]]=weeks[m[1]]||new Set()).add(m[2])}
 for(const w in weeks)if(weeks[w].size===3)o.fw++;
 for(const ds in S.dl){if(!/^\d{4}-\d\d-\d\d$/.test(ds))continue;const x=S.dl[ds];if(x.d&&x.d.mob)o.mob++;const sc=dayScore(pd(ds));if(sc.n&&sc.k>=sc.n)o.d100++}
 for(const k in S.chk)if(/-spd$/.test(k))o.spd++;return o}
function checkBadges(quiet){const st=stats(),t=ymd(day0()),nw=[];for(const b of BADGES)if(!S.bd[b.id]&&(st[b.m]||0)>=b.g){S.bd[b.id]=t;nw.push(b)}
 if(nw.length){save();if(!quiet){const b=nw[nw.length-1];setTimeout(()=>{toast(`${L('Badge جديد','New badge')}: <bdi>${esc(L(b.n[0],b.n[1]))}</bdi> 🏅`,3200,1);vib([40,30,40,30,120])},700)}}}

/*ENGINE*/

/* ================= timer + screen ================= */
let tmI=0,tmEnd=0,ac=null,tmLab='',tmTO=0;
function beep(){try{if(!ac)return;const t=ac.currentTime;[0,.35].forEach(o=>{const g=ac.createGain(),os=ac.createOscillator();os.frequency.value=880;os.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(.0001,t+o);g.gain.exponentialRampToValueAtTime(.3,t+o+.02);g.gain.exponentialRampToValueAtTime(.0001,t+o+.25);os.start(t+o);os.stop(t+o+.3)})}catch(e){}}
const tmTxt=()=>{const s=Math.max(0,Math.ceil((tmEnd-Date.now())/1000));return Math.floor(s/60)+':'+pad(s%60)};
function tick(){if(!tmEnd)return;const ms=Math.max(0,tmEnd-Date.now()),s=Math.ceil(ms/1000),tx=tmTxt();$('#tmrT').textContent=tx;const g=$('#gvT');if(g)g.textContent=tx;
 if(s<=10&&s>0&&!VO.warned){VO.warned=1;say(sayN('10 ثواني','10 seconds'))}if(ms<=0)tmDone()}
function tmDone(){tmEnd=0;clearInterval(tmI);clearTimeout(tmTO);beep();vib([250,120,250]);if(document.hidden)localNote(L('خلص الوقت','Time is up'),tmLab||L('يلا الـ Set اللي بعده','Next set'),'rest');
 if(GV){gvRender(true);$('#tmr').hidden=true;return}toast(L('خلص الوقت','Time is up'));say(sayN('يلا','Go'));setTimeout(()=>{if(!tmEnd)$('#tmr').hidden=true},1500)}
function tmStart(sec,label){try{if(!ac){const C=window.AudioContext||window.webkitAudioContext;if(C)ac=new C()}if(ac&&ac.state==='suspended')ac.resume()}catch(e){}
 tmEnd=Date.now()+sec*1000;tmLab=label;VO.warned=sec<=10?1:0;$('#tmrL').textContent=label;$('#tmr').hidden=!!GV;clearInterval(tmI);clearTimeout(tmTO);tick();tmI=setInterval(tick,250);tmTO=setTimeout(tick,sec*1000+40);
 say(sayN(`راحة ${sec} ثانية`,`Rest ${sec} seconds`))}
function tmStop(){tmEnd=0;clearInterval(tmI);clearTimeout(tmTO);$('#tmr').hidden=true}
function localNote(title,body,tag){try{if(!('Notification' in window)||Notification.permission!=='granted'||!navigator.serviceWorker)return;navigator.serviceWorker.ready.then(r=>r.showNotification(title,{body,tag:tag||'local',icon:'icon-192.png',badge:'badge-96.png',renotify:true,lang:S.lang,dir:S.lang==='en'?'ltr':'rtl'})).catch(()=>{})}catch(e){}}
let wl=null;
async function wakeOn(){try{if(wl||!('wakeLock' in navigator)||document.visibilityState!=='visible')return;wl=await navigator.wakeLock.request('screen');wl.addEventListener('release',()=>{wl=null})}catch(e){wl=null}}
function wakeOff(){try{if(wl)wl.release()}catch(e){}wl=null}

/* ================= storage for notifications ================= */
const KV={p:null,db(){if(!this.p)this.p=new Promise((res,rej)=>{try{const q=indexedDB.open('barnamg',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});return this.p},
 async get(k){try{const d=await this.db();return await new Promise(res=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>res(undefined)})}catch(e){return undefined}},
 async set(k,v){try{const d=await this.db();return await new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res(1);t.onerror=()=>res(0)})}catch(e){return 0}},
 async del(k){try{const d=await this.db();return await new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').delete(k);t.oncomplete=()=>res(1);t.onerror=()=>res(0)})}catch(e){return 0}}};
const bkDue=()=>!S.bk||ddiff(pd(S.bk),day0())>=7;
function snap(){const t0=day0(),days={};
 for(let i=-1;i<=7;i++){const d=addD(t0,i),ds=ymd(d),w=weekOf(d),t=typeOf(d),o=dlOf(ds),sc=dayScore(d);let day='',done=false;
  if(w>=1){const p=weekPlan(w)[ddiff(wkStart(w),d)];day=p.day;done=!!p.dn}else{const dn=doneOn(ds);if(dn){day=dn.day;done=true}}
  days[ds]={t,day,done,nm:day&&DAYS[day]?dLab(day):'',mob:!!(o.d&&o.d.mob),w:o.w||0,wt:wtOf(t),k:sc.k,n:sc.n,tm:fbTm(d),sh:t==='rest'?shortOf(w,ds):[],ph:!S.ph.last||ddiff(pd(S.ph.last),d)>=3}}
 const w=weekOf(t0),ws=w>=1?wkStart(w):t0;let g=0,mob=0,wsum=0,nd=0;for(const X of['A','B','C'])if(S.done[w+'-'+X])g++;
 for(let i=0;i<7;i++){const d=addD(ws,i);if(d>t0)break;const o=dlOf(ymd(d));nd++;if(o.d&&o.d.mob)mob++;wsum+=o.w||0}
 const wm=S.meas.filter(m=>m.t==='w').sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0),a0=ymd(ws),a1=ymd(addD(ws,6)),inW=wm.filter(m=>m.d>=a0&&m.d<=a1),prev=wm.filter(m=>m.d<a0);
 return{v:2,at:Date.now(),lang:S.lang,bk:bkDue(),days,week:{w,g,mob,nd,wavg:nd?Math.round(wsum/nd*10)/10:0,w0:prev.length?+prev[prev.length-1].v:(inW.length?+inW[0].v:null),w1:inW.length?+inW[inW.length-1].v:null}}}
async function writeSnap(){try{await KV.set('snap',snap())}catch(e){}}
async function mergeInbox(){const ib=await KV.get('inbox');if(!ib||typeof ib!=='object')return;let ch=0;
 for(const k in ib){if(k.indexOf('mob:')===0){const ds=k.slice(4),o=S.dl[ds]||(S.dl[ds]={w:0,d:{}});o.d=o.d||{};o.d.mob=1;ch=1;continue}const n=+ib[k]||0;if(!n)continue;const o=S.dl[k]||(S.dl[k]={w:0,d:{}});o.w=Math.min(40,(o.w||0)+n);ch=1}
 await KV.del('inbox');if(ch){save();checkBadges(true);if(S.tab==='daily')rDaily();else if(S.tab==='today')rToday()}}

/* ================= push notifications ================= */
const b64u=buf=>btoa(String.fromCharCode.apply(null,new Uint8Array(buf))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const ub64=s=>{s=String(s).replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};
const pushOk=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&window.isSecureContext&&location.protocol!=='file:';
async function vapidKeys(){if(S.ntf.pub&&S.ntf.priv)return;const kp=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);S.ntf.pub=b64u(await crypto.subtle.exportKey('raw',kp.publicKey));S.ntf.priv=(await crypto.subtle.exportKey('jwk',kp.privateKey)).d;save()}
async function enablePush(fresh){if(!pushOk()){toast(L('النوتفكيشن محتاجة التطبيق يتفتح من اللينك بتاعه','Notifications need the app opened from its link'));return}
 const perm=await Notification.requestPermission();if(perm!=='granted'){toast(L('لازم تسمح بالنوتفكيشن','Allow notifications first'));rMore();return}
 try{await vapidKeys();const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
  if(sub){const k=sub.options&&sub.options.applicationServerKey?b64u(sub.options.applicationServerKey):'';if(fresh||k!==S.ntf.pub){await sub.unsubscribe();sub=null}}
  if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:ub64(S.ntf.pub)});
  S.ntf.sub=sub.toJSON();S.ntf.at=Date.now();save();await KV.del('subChanged');writeSnap();toast(L('الموبايل جاهز ✓ فاضل خطوة GitHub','Phone ready ✓ one GitHub step left'),3000);rMore()}
 catch(e){toast(L('مقدرتش أشغّلها: ','Could not turn it on: ')+(e&&e.message?e.message:'error'),4000)}}
const pushCode=()=>S.ntf.sub?JSON.stringify({s:S.ntf.sub,pub:S.ntf.pub,priv:S.ntf.priv}):'';
const repo=()=>{const m=/^([^.]+)\.github\.io$/i.exec(location.hostname),seg=location.pathname.split('/').filter(Boolean)[0];return m&&seg?{o:m[1],r:seg}:null};
let NCFG=null;
function loadCfg(){if(NCFG)return Promise.resolve(NCFG);return fetch('notify/config.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{NCFG=j;return j}).catch(()=>null)}
const NT={water:['Water','Water'],day:['خطة اليوم','Day plan'],night:['ملخص اليوم','Day summary']};
const h12=h=>(h%12||12)+(h<12?' AM':' PM');
const GH='<img class="inv" src="img/github.png" alt="GitHub" width="18" height="18" style="vertical-align:-3px">';
function ntfHTML(){const R=repo();let h='';
 if(!pushOk())return`<p class="sm">${L('النوتفكيشن بتشتغل لما تفتح التطبيق من اللينك بتاعه على Chrome، أو من الأيقونة بعد ما تثبّته.','Notifications work when you open the app from its link in Chrome, or from the installed icon.')}</p>`;
 if(Notification.permission==='denied')return`<p class="sm">${L('النوتفكيشن مقفولة للتطبيق ده. افتح إعدادات Chrome ← Site settings ← Notifications، واسمح للموقع.','Notifications are blocked. Open Chrome settings → Site settings → Notifications and allow this site.')}</p>`;
 if(!S.ntf.sub)return`<p class="sm">${L('تذكير بالمية، وخطة اليوم، وملخص بالليل، وتقرير الأسبوع يوم السبت.','Water reminders, the day plan, a night summary and a Saturday weekly report.')}</p><button class="btn wide" id="nOn">${L('شغّل النوتفكيشن','Turn on notifications')}</button>`;
 h+=`<p class="sm"><b>✓ ${L('الموبايل جاهز','Phone ready')}.</b> ${L('فاضل تحط الكود ده في','Put this code in')} ${GH} ${L('مرة واحدة','once')}:</p>`;
 h+=`<details class="more"><summary>${L('الخطوات','Steps')}</summary><div class="body"><ol><li>${L('دوس «انسخ الكود».','Tap “Copy code”.')}</li><li>${L('افتح','Open')} ${R?`<a href="https://github.com/${R.o}/${R.r}/settings/secrets/actions/new" target="_blank" rel="noopener">${GH} Secrets</a>`:`${GH} Settings ← Secrets and variables ← Actions ← New repository secret`}.</li><li>${L('في Name اكتب','For Name write')} <b class="ltr">PUSH_CONFIG</b>${L('، وفي Secret الصق الكود، ودوس Add secret.',', paste the code as the Secret, and tap Add secret.')}</li><li>${L('للتجربة: افتح','To test: open')} ${R?`<a href="https://github.com/${R.o}/${R.r}/actions/workflows/notify.yml" target="_blank" rel="noopener">${GH} notify</a>`:'Actions ← notify'} ${L('ودوس Run workflow.','and tap Run workflow.')}</li></ol></div></details>`;
 h+=`<textarea id="nCode" readonly dir="ltr" rows="3" aria-label="code">${esc(pushCode())}</textarea><div class="row"><button class="btn sec smb" id="nCopy">${L('انسخ الكود','Copy code')}</button><button class="btn ghost smb" id="nTest">${L('جرّب من هنا','Test here')}</button></div>`;
 h+=`<p class="cap" style="margin-top:8px">${L('الكود ده بيخلي GitHub يبعت نوتفكيشن للموبايل ده بس. متبعتهوش لحد.','This code only lets GitHub notify this phone. Do not share it.')}</p><div id="nWarn"></div><div id="nSched"></div><button class="lnk" id="nRe">${L('اعمل كود جديد','Make a new code')}</button>`;
 return h}
function ntfAfter(){const box=$('#nSched');if(box)loadCfg().then(c=>{if(!c||!$('#nSched'))return;$('#nSched').innerHTML=`<details class="more"><summary>${L('المواعيد','Times')}</summary><div class="body"><ul>`+c.slots.map(s=>`<li><span class="ltr">${h12(s.h)}</span> · ${L(NT[s.t][0],NT[s.t][1])}</li>`).join('')+`<li>${L('السبت بالليل: تقرير الأسبوع','Saturday night: weekly report')}</li></ul></div></details>`});
 KV.get('subChanged').then(v=>{if(v&&$('#nWarn'))$('#nWarn').innerHTML=`<p class="note">${L('الموبايل غيّر اشتراك النوتفكيشن. دوس «اعمل كود جديد» وحدّث الـ Secret في GitHub.','The phone changed its notification subscription. Tap “Make a new code” and update the GitHub secret.')}</p>`})}

/*INSTALL*/
/*MUSCLE*/
/*XLSX*/
/*PHOTOS*/
/*GYM*/

/* ================= chrome: header, tabs, sheet, layer ================= */
const COACH_URL='/*COACH*/';
const TABS=[['today','home',['النهارده','Today']],['train','dumbbell',['التمرين','Workout']],['daily','check',['Daily','Daily']],['rout','stretch',['روتينات','Routines']],['prog','chart',['التقدّم','Progress']]];
function applyTheme(){const r=document.documentElement;if(S.theme==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',S.theme);
 const dark=S.theme==='dark'||(S.theme==='auto'&&window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);document.querySelectorAll('meta[name=theme-color]').forEach(m=>m.setAttribute('content',dark?'#121110':'#FAF8F6'));
 r.classList.toggle('dk',dark);setTimeout(()=>{readCS();ST.forEach(s=>{s.dr=0})},30)}
function applyLang(){const r=document.documentElement;r.lang=S.lang;r.dir=S.lang==='en'?'ltr':'rtl';document.title='AI Coach'}
function renderTabs(){$('#tabs').innerHTML='<div class="wrap">'+TABS.map(t=>`<button data-t="${t[0]}" aria-current="${S.tab===t[0]?'page':'false'}">${ic(t[1])}<span>${L(t[2][0],t[2][1])}</span></button>`).join('')+'</div>';
 $('#coachBtn').setAttribute('aria-label',L('اسأل الكوتش','Ask the coach'));$('#setBtn').setAttribute('aria-label',L('الإعدادات','Settings'));$('#setBtn').classList.toggle('on',S.tab==='more')}
function vHead(){const d=day0(),w=weekOf(d);$('#sub').innerHTML=w===0?esc(L('البرنامج بيبدأ ','Starts ')+fmt(pd(S.start))):`<bdi>${cycOf(w)>1?'Cycle '+cycOf(w)+' · ':''}Week ${wcOf(w)} · ${esc(phase(w).n)}</bdi>`}
let mDepth=0;
function pushM(){try{history.pushState({m:1},'');mDepth++}catch(e){}}
function openSheet(title,html){let s=$('#sheet');if(!s){s=document.createElement('div');s.id='sheet';s.setAttribute('role','dialog');s.setAttribute('aria-modal','true');document.body.appendChild(s);pushM()}
 s.innerHTML=`<div class="sh"><div class="grab"><h3>${esc(title)}</h3><button class="ib" id="shX" aria-label="${L('اقفل','Close')}">${ic('x')}</button></div><div id="shB">${html}</div></div>`;document.body.classList.add('lock');bindAnims(s);const b=$('#shX');if(b)b.focus({preventScroll:true})}
function closeSheet(fromPop){const s=$('#sheet');if(!s)return;s.remove();PHO.free();cleanAnims();if(!$('#layer'))document.body.classList.remove('lock');if(!fromPop&&mDepth>0){mDepth--;try{history.back()}catch(e){}}}
function openLayer(html){let l=$('#layer');if(!l){l=document.createElement('div');l.id='layer';l.className='layer';l.setAttribute('role','dialog');l.setAttribute('aria-modal','true');document.body.appendChild(l);pushM()}l.innerHTML=html;document.body.classList.add('lock');bindAnims(l)}
function closeLayer(fromPop){const l=$('#layer');if(!l)return;camStop();l.remove();GV=null;cleanAnims();if(!$('#sheet'))document.body.classList.remove('lock');if(!fromPop&&mDepth>0){mDepth--;try{history.back()}catch(e){}}}
window.addEventListener('popstate',()=>{if(mDepth>0)mDepth--;if($('#layer')){closeLayer(true);if(S.tab==='train')rTrain();return}if($('#sheet'))closeSheet(true)});
const det=(sum,body,open)=>`<details class="more"${open?' open':''}><summary>${sum||L('التفاصيل','Details')}</summary><div class="body">${body}</div></details>`;
const cv=(k,lab)=>`<canvas class="anim" data-k="${esc(k)}" aria-label="${esc(lab||'')}"></canvas>`;

/* ================= Today ================= */
let pick='';
function cellLab(o){if(o.dn)return dLab(o.dn.day).replace('Day ','Gym ')+' ✓';if(o.t==='gym')return o.miss?'Gym ✗':(o.day?'Gym '+o.day:'Gym');return o.t==='fb'?'5v5':o.t==='padel'?'Padel':'Rest'}
function typePicker(ds,t){return`<div class="tp"><span>${fmt(pd(ds))}:</span>${['gym','fb','padel','rest'].map(x=>`<button class="chip brand" data-ty="${x}" data-ds="${ds}" aria-pressed="${t===x}">${TY[x]}</button>`).join('')}</div>`}
function weekStrip(w){const wp=weekPlan(w);
 return`<div class="card"><div class="ch"><div><p class="kick">${cycOf(w)>1?'Cycle '+cycOf(w)+' · ':''}Week ${wcOf(w)}</p><h3>${L('الأسبوع','This week')}</h3></div><span class="cap">${L('دوس على يوم تغيّره','Tap a day to change it')}</span></div><ol class="wk">${wp.map(o=>`<li><button class="wkd${o.today?' on':''}${o.dn?' ok':''}${o.miss?' miss':''}" data-wd="${o.ds}" aria-pressed="${pick===o.ds}" aria-label="${DN()[o.d.getDay()]}: ${cellLab(o)}"><b>${DS()[o.d.getDay()]}</b><span class="ltr">${o.d.getDate()}</span><i class="ltr">${cellLab(o)}</i></button></li>`).join('')}</ol>${pick&&wp.some(o=>o.ds===pick)?typePicker(pick,typeOf(pd(pick))):''}</div>`}
function heroHTML(T,d){const ds=ymd(d),t=typeOf(d),ng=nextGymTxt(),ngL=ng?`<p class="cap" style="margin-top:8px">${L('الجيم الجاي','Next gym')}: ${esc(ng)}</p>`:'';
 const card=(kick,title,sub,btn,more,anim)=>`<div class="card"><div class="hero${anim?' two':''}">${anim?cv(anim,title):''}<div><p class="kick">${kick}</p><h2>${title}</h2>${sub?`<p class="mut sm">${sub}</p>`:''}${btn||''}${more||''}${ngL}</div></div></div>`;
 const kick=L('النهارده','Today')+' · '+fmt(d);
 if(T.dn&&T.dn.day==='R')return card(kick,`${L('عملت','Done')} <span class="ltr">Recovery</span> ✓`,L('مية كويس ونوم بدري.','Plenty of water and an early night.'),`<button class="btn sec wide" data-t="daily" style="margin-top:12px">Daily</button>`);
 if(T.dn)return card(kick,`${L('عاش! خلصت','Great! Done:')} <span class="ltr">${dLab(T.dn.day)}</span> ✓`,'',`<button class="btn sec wide" data-t="daily" style="margin-top:12px">Daily</button>`,det(L('بعد التمرين','After the workout'),`<ul><li>${L('Sauna 10–15 دقيقة أو Steam 10 دقايق','Sauna 10–15 min or steam 10 min')}</li><li>${L('بروتين ونص لتر مية','Protein and half a liter of water')}</li><li>${L('Mobility خفيفة قبل النوم','Light mobility before bed')}</li></ul>`));
 if(t==='gym'){
  if(!T.day)return`<div class="card"><p class="kick">${kick}</p><h3>${L('خلصت أيام الجيم بتاعة الأسبوع','This week’s gym days are done')}</h3><p class="sm mut">${L('تقدر تعمل يوم Extra أو Recovery:','You can do an extra day or recovery:')}</p><div class="acts">${['A','B','C','U','R'].map(k=>`<button class="chip" data-go="${k}" data-gw="${T.w}">${dLab(k)}</button>`).join('')}</div></div>`;
  const D=DAYS[T.day],e=EX[D.ex[1]],V=vari(e),r=S.rd[ds],m=modeOf(ds);
  const rl=rdFull(r)?`Readiness: <b class="ltr">${MODES[m][0]}</b>`:L('قبل ما تبدأ: Readiness Check (10 ثواني)','Before you start: Readiness Check (10 seconds)');
  return card(kick+' · '+(S.home?'Home':'Gym')+(T.next?' · '+L('من الأسبوع الجاي','from next week'):''),`<span class="ltr">${dLab(T.day)}</span>`,`<span class="ltr">${esc(dSub(T.day))}</span><br>${rl}`,`<button class="btn wide" data-go="${T.day}" data-gw="${T.w}" style="margin-top:12px">${ic('play')}${L('ابدأ التمرين','Start workout')}</button>`,'',V.an)}
 if(t==='fb'){const tm=fbTm(d),c=ctxRd(d);return card(kick,`<span class="ltr">Football${tm?' · '+tm:''}</span>`,L('سخّن 12–15 دقيقة قبل الماتش.','Warm up 12–15 minutes before the match.'),`<button class="btn wide" data-rt="fw" style="margin-top:12px">${ic('ball')}${L('Warm-up الكورة','Football warm-up')}</button>`,det('',`<ul><li>${L('كُل كارب قبل الماتش بساعتين أو تلاتة، واشرب مية كويس','Eat carbs 2–3 hours before and drink well')}</li><li>${L('بعد الماتش: مية بأملاح، وبروتين مع كارب، ونوم كويس','After: water with electrolytes, protein with carbs, good sleep')}</li><li>${c.fy?L('لعبت امبارح كمان: النهارده الصبح Mobility بس','You played yesterday too: just mobility this morning'):L('Mobility Top 5 الصبح أو قبل النوم','Mobility Top 5 in the morning or before bed')}</li></ul>`),'skater')}
 if(t==='padel'){const tg=typeOf(addD(d,1))==='gym';return card(kick,'<span class="ltr">Padel</span>',L('سخّن 10 دقايق قبل ما تلعب.','Warm up 10 minutes before playing.'),`<button class="btn wide" data-rt="fw" style="margin-top:12px">${ic('ball')}Warm-up</button>`,det('',`<ul><li>${L('ركّز على الكتف والكوع والسمانة','Focus on shoulders, elbows and calves')}</li><li>${L('اشرب مية كويس، واعمل Mobility بعدها','Drink well and do mobility after')}</li>${tg?`<li>${L('بكرة جيم، فخلي اللعب خفيف','Gym tomorrow, so keep it light')}</li>`:''}</ul>`),'armcircles')}
 const sh=shortOf(weekOf(d),ds);
 return card(kick,`<span class="ltr">Rest</span>`,L('Prehab أو Mobility 10 دقايق، ومشي خفيف.','Prehab or mobility for 10 minutes, and an easy walk.'),sh.length?`<p class="note">${L('فاتك','You missed')} <span class="ltr">Day ${sh[0]}</span> ${L('الأسبوع ده. لو فاضي، تقدر تعمله النهارده.','this week. If you are free, do it today.')}</p><button class="btn wide" data-ty="gym" data-ds="${ds}" style="margin-top:12px">${L('خلي النهارده Gym','Make today a gym day')}</button>`:`<div class="row"><button class="btn" data-rt="pre">${ic('shield')}Prehab</button><button class="btn sec" data-rt="mob">Mobility</button></div>`,'','wgs')}
function vToday(){const d=day0(),ds=ymd(d),w=weekOf(d),T=todayPlan();let h=installCard();
 if(w===0)h+=`<div class="card"><h3>${L('البرنامج بيبدأ','The program starts')} ${fmt(pd(S.start))}</h3><p class="mut sm">${L('تقدر تغيّر الـ Start Date من الإعدادات.','You can change the start date in Settings.')}</p></div>`;
 if(w>12&&wcOf(w)===1&&cycOf(w)>1)h+=`<div class="card hl"><h3>${L('بدأت','Started')} Cycle ${cycOf(w)}</h3><p class="sm">${L('نفس البرنامج بأوزانك الجديدة. لما هدفك يتغيّر، قول لكلود يظبطه.','Same program with your new weights. When your goal changes, ask Claude to adjust it.')}</p></div>`;
 h+=heroHTML(T,d);
 if(phDue())h+=`<div class="card"><div class="ch"><div><p class="kick">${L('صور التقدّم','Progress photos')}</p><h3>${L('النهارده يوم الصورة','Photo day today')}</h3></div><button class="btn sec smb" data-cam="front">${ic('camera')}${L('صوّر','Photo')}</button></div></div>`;
 if(d.getDay()===6&&bkDue())h+=`<div class="card"><div class="ch"><div><p class="kick">Backup</p><h3>${L('احفظ نسخة من بياناتك','Save a copy of your data')}</h3></div><button class="btn sec smb" id="exp">${ic('download')}Backup</button></div></div>`;
 if(w>=1)h+=weekStrip(w);
 const sc=dayScore(d),o=dlOf(ds),wt=wtOf(typeOf(d));
 h+=`<div class="card"><div class="ch"><div><p class="kick">Daily</p><h3><bdi class="num">${sc.k}/${sc.n}</bdi> ${L('خلصتهم','done')}</h3><p class="cap" style="margin:0">Water ${o.w||0}/${wt}</p></div><button class="btn sec smb" data-t="daily">${L('افتح','Open')}</button></div><div class="bar ok" aria-hidden="true"><i style="width:${Math.round(sc.k/sc.n*100)}%"></i></div></div>`;
 const ws=S.meas.filter(m=>m.t==='w').sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0),last=ws.length?ws[ws.length-1].v:82,pct=Math.max(0,Math.min(100,(82-last)/12*100));
 h+=`<div class="card"><div class="ch"><div><p class="kick">Weight</p><b class="big num ltr">${esc(last)} kg</b></div><span class="cap ltr">82 → 75 → 70</span></div><div class="bar" aria-hidden="true"><i style="width:${pct}%"></i><b style="inset-inline-start:58.3%"></b></div><div class="row"><input id="qW" inputmode="decimal" placeholder="${L('وزن النهارده (kg)','Today’s weight (kg)')}" aria-label="${L('وزن النهارده','Today’s weight')}"><button class="btn sec" id="qWb" style="flex:0 0 auto">${L('سجّل','Log')}</button></div></div>`;
 const tip=TIPS[(Math.floor(d/864e5))%TIPS.length];
 h+=`<div class="card flat"><p class="kick">${L('نصيحة اليوم','Tip of the day')}</p><p style="margin:4px 0 0">${esc(L(tip[0],tip[1]))}</p></div>`;
 $('#v-today').innerHTML=h}

/* ================= Daily ================= */
let mng=false;
function calHTML(){const t0=day0(),start=addD(t0,-(t0.getDay()+28));let cells='';
 for(let i=0;i<35;i++){const d=addD(start,i);if(d>t0){cells+='<i class="cf"></i>';continue}const sc=dayScore(d),r=sc.n?sc.k/sc.n:0,c=r>=1?'c3':r>=.6?'c2':r>0?'c1':'c0';cells+=`<i class="${c}${ymd(d)===ymd(t0)?' now':''}"><span class="ltr">${d.getDate()}</span></i>`}
 return`<div class="card"><h3>${L('آخر 5 أسابيع','Last 5 weeks')}</h3><div class="calh">${DS().map(x=>`<b>${x}</b>`).join('')}</div><div class="cal">${cells}</div><p class="cap" style="margin-top:8px"><i class="lg c1"></i>${L('بدأت','Started')}<i class="lg c2"></i>${L('أغلبها','Most')}<i class="lg c3"></i>${L('كلها','All')}</p></div>`}
function manageHTML(){if(!mng)return`<button class="btn ghost wide" id="mOpen">${L('عدّل الليستة','Edit the list')}</button>`;
 return`<div class="card"><h3>${L('عدّل الليستة','Edit the list')}</h3><ul class="list">${items().map(it=>`<li><span><b class="ltr">${esc(it.n)}</b><br><span class="cap">${L(ONL[it.on][0],ONL[it.on][1])}</span></span><span class="acts" style="margin:0;flex:0 0 auto"><button class="chip" data-itog="${esc(it.id)}" aria-pressed="${!it.off}">${it.off?L('مقفول','Off'):L('شغّال','On')}</button>${it.c?`<button class="x" data-idel="${esc(it.id)}" aria-label="${L('امسح','Delete')} ${esc(it.n)}">×</button>`:''}</span></li>`).join('')}</ul>
 <div class="row"><input id="niN" placeholder="${L('حاجة جديدة، مثلاً: قراية 10 صفحات','Something new, e.g. read 10 pages')}" aria-label="${L('اسم الحاجة الجديدة','New item name')}"><select id="niO" aria-label="${L('إمتى','When')}">${Object.keys(ONL).map(k=>`<option value="${k}">${L(ONL[k][0],ONL[k][1])}</option>`).join('')}</select><button class="btn sec" id="niAdd">${L('ضيف','Add')}</button></div><button class="btn wide" id="mClose" style="margin-top:12px">${L('خلصت','Done')}</button></div>`}
function vDaily(){const d=day0(),ds=ymd(d),t=typeOf(d),o=dlOf(ds),wt=wtOf(t),its=itemsFor(t),sc=dayScore(d),w=weekOf(d),wst=streak('_w');
 let h=`<div class="sect" style="margin-top:12px"><h2>Daily</h2><span>${fmt(d)} · ${tyL(t)} · ${sc.k}/${sc.n}</span></div>`;
 h+=`<div class="card"><div class="water"><div><p class="kick">Water${wst>1?' · 🔥 '+wst:''}</p><b class="big num ltr">${o.w||0} / ${wt}</b><span class="cap">${L('كوبايات (250 مل)','glasses (250 ml)')} · ${f1((o.w||0)*0.25)}/${f1(wt*0.25)} L</span></div><div class="wbtns"><button class="btn sec" id="wMinus" aria-label="${L('شيل كوباية','Remove a glass')}">−</button><button class="btn" id="wPlus" aria-label="${L('زوّد كوباية','Add a glass')}">+</button></div></div><div class="bar" aria-hidden="true"><i style="width:${Math.min(100,Math.round((o.w||0)/wt*100))}%"></i></div></div>`;
 h+=`<div class="card"><h3>To-Do</h3><div class="dl">`;
 if(t==='gym'){const dn=doneOn(ds);h+=`<button class="dli${dn?' on':''}" data-t="train"><b class="ltr">Workout</b><span>${dn?L('خلصت التمرين','Workout done'):L('افتح صفحة التمرين','Open the workout')}</span></button>`}
 h+=its.map(it=>{const on=!!(o.d&&o.d[it.id]),st=streak(it.id);return`<button class="dli${on?' on':''}" data-it="${esc(it.id)}" aria-pressed="${on}"><b class="ltr">${esc(it.n)}</b><span>${esc(itH(it))}</span>${st>1?`<em>🔥 ${st}</em>`:''}</button>`}).join('');
 h+='</div></div>';
 const wk=weekly();if(wk.length&&w>=1){const wo=S.dl['W'+w]||{d:{}};h+=`<div class="card"><h3>${L('الأسبوع ده','This week')}</h3><div class="dl">${wk.map(it=>{const on=!!(wo.d&&wo.d[it.id]);return`<button class="dli${on?' on':''}" data-iw="${esc(it.id)}" aria-pressed="${on}"><b class="ltr">${esc(it.n)}</b><span>${esc(itH(it))}</span></button>`}).join('')}</div></div>`}
 h+=calHTML()+manageHTML();
 $('#v-daily').innerHTML=h}

/* ================= Workout ================= */
let rdOpen=false,swOpen='';
function rdCard(ds){const r=S.rd[ds]||{},full=rdFull(r),rec=full?recMode(r,pd(ds)):'',m=r.m||rec||'n',c=ctxRd(pd(ds));
 if(full&&!rdOpen)return`<div class="card"><div class="ch"><div><p class="kick">Readiness</p><h4 class="ltr">${MODES[m][0]}${r.m&&r.m!==rec?' · '+L('اختيارك','your choice'):''}</h4></div><button class="chip" id="rdEdit">${L('غيّر','Change')}</button></div></div>`;
 let h=`<div class="card"><h3>Readiness Check</h3><p class="sm mut">${L('جاوب بسرعة، والتطبيق يظبط تمرين النهارده.','Answer quickly and the app adjusts today’s workout.')}</p>`;
 if(c.fy||c.ft)h+=`<p class="note">${c.fy?L('لعبت كورة امبارح. ','You played football yesterday. '):''}${c.ft?L('عندك كورة بكرة.','Football tomorrow.'):''}</p>`;
 h+=RQ.map(q=>`<div class="rq"><span class="ltr">${q.n}</span><div class="seg sm" role="group" aria-label="${q.n}">${q.o.map((o,i)=>`<button data-rq="${q.k}" data-rv="${i}" aria-pressed="${r[q.k]===i}" dir="auto">${L(o[0],o[1])}</button>`).join('')}</div></div>`).join('');
 if(full)h+=`<p style="margin-top:12px" class="sm"><b>${L('المقترح','Suggested')}:</b> <b class="ltr">${MODES[rec][0]}</b> · ${mDesc(rec)}</p><div class="seg sm" role="group">${Object.keys(MODES).map(k=>`<button data-rm="${k}" aria-pressed="${m===k}">${MODES[k][0]}</button>`).join('')}</div>${rec==='r'||r.p>0?`<p class="cap" style="margin-top:8px">${L('لو الوجع حاد أو بيزيد، وقّف التمرين اللي بيوجع وروح لدكتور علاج طبيعي.','If pain is sharp or getting worse, stop that exercise and see a physiotherapist.')}</p>`:''}<button class="btn wide" id="rdOk" style="margin-top:12px">${L('تمام','OK')}</button>`;
 return h+'</div>'}
function swapPanel(e){return`<div class="swp"><p class="cap">${L('اختار البديل. التطبيق هيفتكر اختيارك لحد ما ترجّع الأصلي.','Pick an alternative. The app remembers it until you switch back.')}</p>${swapOpts(e).map(o=>`<button class="swo" data-pick="${e.id}" data-pk="${o.k}" aria-pressed="${(S.sw[e.id]||'')===o.k}"><b class="ltr">${esc(o.n)}</b><span>${esc(o.w)}</span></button>`).join('')}</div>`}
function vidLinks(key){const v=S.vid[key]||[];return v.map((x,i)=>`<a class="chip" href="${esc(x.u)}" target="_blank" rel="noopener">${YTI}<span>${esc((x.t||L('فيديو','Video')).slice(0,28))}</span></a>`).join('')}
function exHTML(x,w,dk){const e=x.e,V=x.V,r=x.r,lg=S.logs[x.key]||[],sg=x.sg,T=parseReps(x.reps),si=ssInfo(dk,x.id),M=musOf(x.id,V.sfx),mt=musText(M);
 let rows='';for(let i=0;i<x.sets;i++){const v=lg[i]||[],pr=S.prl[x.key+'#'+i];rows+=`<div class="set${pr?' pr':''}"><span>${pr?'🏆':i+1}</span><input inputmode="decimal" data-l="${x.key}" data-i="${i}" data-f="0" value="${v[0]!=null?esc(v[0]):''}" placeholder="${sg?f1(sg.kg):'kg'}" aria-label="kg, Set ${i+1}"><input inputmode="numeric" data-l="${x.key}" data-i="${i}" data-f="1" value="${v[1]!=null?esc(v[1]):''}" placeholder="${T?T.lo:'Reps'}" aria-label="Reps, Set ${i+1}"><button class="ck" data-l="${x.key}" data-i="${i}" data-ex="${x.id}" aria-pressed="${!!v[2]}" aria-label="${L('خلصت','Done')} Set ${i+1}">✓</button></div>`}
 const swp=!S.home&&swapOpts(e).length>1,I=identOf(x.id,V.sfx);
 const more=`<ul class="cues">${(V.c||e.c).map(c=>`<li>${esc(c)}</li>`).join('')}</ul>${!V.home&&!V.sw&&e.s&&w<=3?`<p class="note">${esc(setupOf(e))}</p>`:''}${r.note&&!V.home?`<p class="note">${esc(r.note)}</p>`:''}${x.last?`<p class="last">${L('المرة اللي فاتت','Last time')}: <span class="ltr">${esc(x.last)}</span></p>`:''}${sg?`<p class="cap">${esc(sg.why)}</p>`:''}`;
 return`<article class="ex" id="ex-${x.id}"><div class="exh">${cv(V.an,V.n)}<div>${si?`<span class="tag ltr">Superset ${si.g}</span>`:''}<h3 class="ltr">${esc(V.n)}</h3>${V.sw?`<p class="cap" style="margin:0">${L('بدل','Instead of')} <span class="ltr">${esc(e.n)}</span></p>`:''}<p class="rx ltr">${rxTxt(x.sets,x.reps,x.rest)}</p></div></div>
 <button class="mm" data-mus="${x.id}" data-sfx="${V.sfx}" aria-label="${L('خريطة العضلات','Muscle map')}">${bodySVG(M[0],M[1],null,mt.p)}<span><b>${esc(mt.p)}</b>${mt.s?`<br><span class="mut">${esc(mt.s)}</span>`:''}</span></button>
 ${sg?`<p class="sug">${L('النهارده جرّب','Try today')}: <b class="ltr">${f1(sg.kg)} kg × ${sg.lo===sg.hi?sg.lo:sg.lo+'–'+sg.hi}</b></p>`:''}<div class="sets">${rows}</div>
 <div class="acts">${swp?`<button class="chip" data-swap="${x.id}" aria-expanded="${swOpen===x.id}">⇄ Swap</button>`:''}<a class="chip" href="${yt(V.n)}" target="_blank" rel="noopener">${YTI}<span>${L('شرح','Video')}</span></a>${vidLinks(I)}</div>${det('',more)}${swOpen===x.id?swapPanel(e):''}</article>`}
function miCard(id,key){const m=MI[id];if(!m)return'';const vk='mi:'+id;
 return`<article class="mi">${cv(m.an||id,m.n)}<div><h3 class="ltr">${esc(m.n)}</h3><p class="rx ltr">${esc(m.d)}</p><div class="acts">${key?`<button class="chip" data-chk="${key}" aria-pressed="${!!S.chk[key]}">✓</button>`:''}${m.t?`<button class="chip" data-tm="${m.t}" data-tl="${esc(m.n)}">${ic('timer')}${m.t}s</button>`:''}<a class="chip" href="${yt(m.n)}" target="_blank" rel="noopener" aria-label="YouTube">${YTI}</a>${vidLinks(vk)}</div>${det('',`<ul class="cues">${miCues(m).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`)}</div></article>`}
function isoCard(o,w,rounds,dk){const q=isoRx(w),R=rounds||q.r,sec=o.s[q.k],base=w+'-'+dk+'-iso-'+o.id;let r='';for(let i=1;i<=R;i++){const k=base+'-'+i;r+=`<button class="chip" data-chk="${k}" aria-pressed="${!!S.chk[k]}">R${i}</button>`}
 return`<article class="mi">${cv(o.an,o.n)}<div><h3 class="ltr">${o.n}</h3><p class="rx ltr">${R} Rounds × ${sec}s${o.per}</p><div class="acts"><button class="chip" data-tm="${sec}" data-tl="${o.n}">${ic('timer')}${sec}s</button>${r}</div>${det('',`<ul class="cues">${L(o.c,EN_ISO[o.id]).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`)}</div></article>`}
function speedHTML(P,w){const dk=P.dk;if(dk!=='A'&&dk!=='C')return'';const ds=ymd(day0()),r=S.rd[ds],k=w+'-'+dk+'-spd';let why='';
 if(P.sh)why=L('متشال في وضع 30 دقيقة','Skipped in 30-minute mode');else if(P.m==='l'||P.m==='u'||P.m==='r')why=L('متشال النهارده','Skipped today')+' ('+MODES[P.m][0]+')';else if(r&&r.p>0)why=L('متشال عشان الشد. يرجع لما يروح.','Skipped because of the strain. It comes back once it is gone.');
 const n=Object.keys(S.chk).filter(x=>/-spd$/.test(x)).length,list=S.ns?SPD.small:SPD.space;
 let h=`<div class="sect"><h2>Speed & Agility</h2><span>${why?'—':'10–12 min'}</span></div>`;
 if(why)return h+`<div class="card flat speed"><p class="sm" style="margin:0">${why}</p></div>`;
 h+=`<div class="card speed"><p class="sm" style="margin:0">${n<4?L('أول أسبوعين: 80٪ من سرعتك. ركّز على الفورمة.','First two weeks: 80% of your speed. Focus on form.'):L('90٪ من سرعتك، وارجع مشي بين كل واحدة.','90% of your speed, walk back between reps.')}</p>${!rdFull(r)?`<p class="cap" style="margin-top:6px">${L('لو لسه في شد في الخلفية، اعمل الـ Readiness الأول.','If your hamstring is still tight, do the Readiness check first.')}</p>`:''}
 <div class="acts"><button class="chip" id="nsTog" aria-pressed="${!!S.ns}">${L('مفيش مساحة','No space')}</button><button class="chip" data-chk="${k}" aria-pressed="${!!S.chk[k]}">✓ ${L('خلصت','Done')}</button></div>${det(L('الحركات','The drills')+' ('+list.length+')',list.map(id=>miCard(id)).join(''))}</div>`;
 return h}
function vTrain(){const P=sessionPlan(),w=P.w,ph=phase(w),dk=P.dk,D=DAYS[dk],ds=ymd(day0()),m=P.m,q=isoRx(w),fk=w+'-'+dk,cy=cycOf(w);
 let h=`<div class="seg" role="group" aria-label="${L('اليوم','Day')}">${['A','B','C','U','R'].map(k=>`<button data-day="${k}" aria-pressed="${dk===k}">${k==='U'?'Upper':k==='R'?'Recovery':k}</button>`).join('')}</div>`;
 h+=`<div class="toolbar"><button class="chip brand" data-home="${S.home?0:1}" aria-pressed="${!!S.home}">${ic('home')}Home</button><button class="chip brand" id="shTog" aria-pressed="${!!S.short}">${ic('timer')}${L('30 دقيقة','30 min')}</button><button class="chip" id="gvOpen">${ic('expand')}${L('شاشة التمرين','Gym View')}</button><button class="chip brand" id="voTog" aria-pressed="${!!S.voice}">${ic('speaker')}Voice</button><button class="chip" id="muBtn">${musicIcon()}<span>${L('مزيكا','Music')}</span></button></div>`;
 h+=`<div class="row" style="margin-top:8px"><select id="wkSel" dir="ltr" aria-label="Week">${Array.from({length:12},(_,i)=>{const ww=(cy-1)*12+i+1;return`<option value="${ww}"${ww===w?' selected':''}>${cy>1?'C'+cy+' · ':''}Week ${i+1} · ${phase(ww).n}</option>`}).join('')}</select></div>`;
 h+=rdCard(ds);
 h+=`<div class="card"><p class="kick ltr">${ph.n}</p><h2 class="ltr">${dLab(dk)}</h2><p class="mut sm ltr" style="text-align:start;margin:0">${esc(dSub(dk))}</p>${det(L('عن المرحلة دي','About this phase'),`<p>${esc(phD(ph))}</p><p class="mut">${L('التمرينين اللي عليهم نفس رقم الـ Superset: Set من ده وSet من اللي بعده، وبعدين Rest. لما تعلّم ✓، الـ Rest Timer بيشتغل لوحده.','Exercises with the same Superset number: one set of each, then rest. Ticking ✓ starts the rest timer.')}</p>`)}</div>`;
 if(dk==='R'){h+=`<p class="note">${L('Recovery: حركة خفيفة بتسرّع الاستشفاء. لو في وجع بيزيد، روح لدكتور علاج طبيعي.','Recovery: light movement speeds recovery. If pain is growing, see a physiotherapist.')}</p>`;
  h+=`<div class="sect"><h2>Bike</h2><span>15–20 min</span></div>`+miCard('bike2',w+'-R-bike2');
  h+=`<div class="sect"><h2>Mobility Top 5</h2><span>10 min</span></div>`+MOB.top.map(id=>miCard(id,w+'-R-'+id)).join('');
  h+=`<div class="sect"><h2>Core</h2></div>`+isoCard(ISO[2],w,2,dk);
  h+=`<button class="btn${S.done[fk]?' okb':''} wide" id="fin" style="margin-top:16px">${S.done[fk]?'✓ Recovery Done':'Finish Recovery'}</button>`;
  $('#v-train').innerHTML=h;return}
 if(m!=='n'&&m!=='r')h+=`<p class="note brand"><b class="ltr">${MODES[m][0]}:</b> ${mDesc(m)}</p>`;
 if(m==='r')h+=`<p class="note brand">${L('الـ Readiness بيقول Recovery النهارده. دوس Recovery فوق، أو كمّل لو متأكد إنك كويس.','Readiness says Recovery today. Tap Recovery above, or continue if you feel fine.')}</p>`;
 if(P.sh)h+=`<p class="note brand"><b>${L('وضع 30 دقيقة','30-minute mode')}:</b> ${L('Warm-up أقصر، والتمارين الأساسية بس، وSets أقل.','Shorter warm-up, main lifts only, fewer sets.')}</p>`;
 const wu=P.sh?WUS:WU;
 h+=`<div class="sect"><h2>Warm-up</h2><span>${P.sh?'4–5':'8–10'} min</span></div><div class="card">${det(wu.length+' '+L('حركات','moves'),wu.map(id=>{const use=S.home&&MI[id].home?MI[id].home:id;return miCard(use,w+'-'+dk+'-wu-'+use)}).join('')+`<p class="note"><b>Ramp-up Sets:</b> ${L('قبل أول تمرين تقيل: Set بنص الوزن × 8، وبعدين Set بتلت أرباعه × 5.','Before the first heavy lift: one set at half weight × 8, then three quarters × 5.')}</p>`)}</div>`;
 h+=speedHTML(P,w);
 h+=`<div class="sect"><h2>Workout</h2><span>${P.ex.length} ${L('تمارين','exercises')}</span></div>`;
 h+=P.ex.map(x=>exHTML(x,w,dk)).join('');
 const gone=P.skip.concat(P.cut);if(gone.length)h+=`<div class="skp">${det(gone.length+' '+L('تمارين متشالين النهارده','exercises skipped today'),`<ul>${gone.map(x=>`<li class="ltr">${EX[x.id].n}</li>`).join('')}</ul>`)}</div>`;
 if(!P.sh){const isos=m==='u'?ISO.filter(o=>o.id==='pk'):ISO,R=m==='l'?Math.max(1,q.r-1):q.r;
  h+=`<div class="sect"><h2>Isometrics</h2><span>${R} Rounds · Rest 60s</span></div><div class="card">${det(isos.length+' '+L('مسكات','holds'),`<p class="sm mut">${L('مسكات ثابتة بتقوّي الأوتار والركبة والكاحل والـ Core. اعملهم ورا بعض كـ Round، وارتاح دقيقة بين كل Round.','Static holds that strengthen tendons, knees, ankles and core. Do them back to back as one round, resting a minute between rounds.')}</p>`+isos.map(o=>isoCard(o,w,R,dk)).join(''))}</div>`}
 h+=`<button class="btn${S.done[fk]?' okb':''} wide" id="fin" style="margin-top:20px">${S.done[fk]?'✓ Workout Done':'Finish Workout'}</button><p class="cap" style="text-align:center">${L('بعده: Sauna 10–15 دقيقة أو Steam 10 دقايق، ونص لتر مية.','After: sauna 10–15 min or steam 10 min, and half a liter of water.')}</p>`;
 $('#v-train').innerHTML=h}

/* ================= Routines ================= */
const LIBG=[['all',['الكل','All'],null],['chest',['صدر','Chest'],['chest']],['back',['ضهر','Back'],['lats','traps','rdelt','lowb']],['sh',['كتف','Shoulders'],['delt','rdelt']],['arms',['دراع','Arms'],['bi','tri','fore']],['legs',['رجل','Legs'],['quad','ham','glute','calf','add','tib']],['core',['Core','Core'],['abs','obl']]];
let libQ='',libG='all';
function libItems(){const out=[];for(const id in EX){const e=EX[id];out.push({id,sfx:'',n:e.n,M:musOf(id,'')});for(const a of e.alt||[])if(!a.ref)out.push({id,sfx:'~'+a.k,n:a.n,M:musOf(id,'~'+a.k),alt:e.n});if(e.h&&!out.some(x=>x.n===e.h.n))out.push({id,sfx:'-h',n:e.h.n,M:musOf(id,'-h'),alt:e.n,home:1})}return out}
const daysOf=id=>['A','B','C'].filter(k=>DAYS[k].ex.indexOf(id)>=0).map(k=>'Day '+k).join(' · ');
function libList(){const G=LIBG.find(g=>g[0]===libG)||LIBG[0],q=libQ.trim().toLowerCase();
 const list=libItems().filter(x=>(!G[2]||x.M[0].concat(x.M[1]).some(m=>G[2].indexOf(m)>=0))&&(!q||x.n.toLowerCase().indexOf(q)>=0||(x.alt||'').toLowerCase().indexOf(q)>=0||x.M[0].some(m=>mName(m).toLowerCase().indexOf(q)>=0)));
 return list.length?list.map(x=>`<button class="libi" data-lib="${x.id}" data-sfx="${x.sfx}">${bodySVG(x.M[0],x.M[1])}<span><b class="ltr">${esc(x.n)}</b><span>${esc(musText(x.M).p)}${x.sfx?' · '+(x.home?'Home · ':'')+L('بديل','Alt')+' <bdi>'+esc(x.alt)+'</bdi>':' · '+daysOf(x.id)}</span></span></button>`).join(''):`<p class="mut sm">${L('مفيش نتايج','No results')}</p>`}
function vRout(){const rt=S.rt;let h=`<div class="seg" role="group">${[['mob','Mobility'],['fw',L('الكورة','Football')],['pre','Prehab'],['lib',L('المكتبة','Library')]].map(x=>`<button data-rt="${x[0]}" aria-pressed="${rt===x[0]}">${x[1]}</button>`).join('')}</div>`;
 if(rt==='mob'){h+=`<div class="card flat"><p class="sm" style="margin:0">${L('10 دقايق في يوم راحة، أو بعد الكورة، أو قبل النوم. اعمل الـ Top 5 أو جروب واحد.','Ten minutes on a rest day, after football or before bed. Do the Top 5 or one group.')}</p>${det('',`<p>${L('الـ Mobility إنك تحرّك كل مفصل في مداه الكامل، عشان تتحرك أحسن في الكورة والجيم وتقلل الإصابات. في الـ Stretch اللي فيه Hold خد نَفَس بطيء ومتشدّش لحد الوجع. لما تخلّص، علّم Mobility في Daily.','Mobility means moving each joint through its full range so you move better in football and the gym and get injured less. On holds, breathe slowly and never stretch into pain. When done, tick Mobility in Daily.')}</p>`)}</div>`;
  h+=`<div class="sect"><h2>Top 5</h2><span>10 min</span></div>`+MOB.top.map(id=>miCard(id)).join('');
  for(const g of MOB.groups)h+=`<div class="sect"><h2 class="ltr">${g.n}</h2><span>${g.ids.length}</span></div>`+g.ids.map(id=>miCard(id)).join('');
  h+=`<button class="btn wide" data-it="mob" data-flash="1" style="margin-top:16px">✓ ${L('علّم Mobility في Daily','Tick Mobility in Daily')}</button>`}
 else if(rt==='fw'){const k='fw-'+ymd(day0());h+=`<div class="card"><p class="kick">${L('قبل الماتش','Before the match')}</p><h3>${L('Warm-up الكورة · 12–15 دقيقة','Football warm-up · 12–15 min')}</h3>${det('',`<p>${L('مبني على نفس فكرة برنامج FIFA 11+: جري خفيف، وحركات للحوض، وتوازن وقوة، وفي الآخر Sprints سرعتها بتزيد. بيقلل إصابات الركبة والكاحل والخلفية.','Built on the same idea as FIFA 11+: easy running, hip moves, balance and strength, then sprints that build up. It reduces knee, ankle and hamstring injuries.')}</p>`)}<div class="acts"><button class="chip" data-chk="${k}" aria-pressed="${!!S.chk[k]}">✓ ${L('عملته النهارده','Done today')}</button></div></div>`+FW.map(id=>miCard(id)).join('')}
 else if(rt==='pre'){h+=`<div class="card"><p class="kick">${L('الكاحل والركبة','Ankles and knees')}</p><h3>Prehab · 10 min</h3><p class="sm mut" style="margin:0">${L('2–3 مرات في الأسبوع: يوم راحة أو بعد الجيم.','2–3 times a week: on a rest day or after the gym.')}</p>${det('',`<p>${L('بيقوّي التوازن والأوتار حوالين الكاحل والركبة، وده مهم بعد تمزق الأربطة اللي كان عندك وعشان الكورة والبادل. لو في وجع حاد وقّف.','Builds balance and tendon strength around the ankles and knees, important after your ligament tear and for football and padel. Stop if pain is sharp.')}</p>`)}</div>`+PRE.map(id=>miCard(id)).join('')+`<button class="btn wide" data-it="pre" data-flash="1" style="margin-top:16px">✓ ${L('علّم Prehab في Daily','Tick Prehab in Daily')}</button>`}
 else{h+=`<div class="row"><input id="libQ" type="search" placeholder="${L('دوّر على تمرين أو عضلة','Search an exercise or muscle')}" value="${esc(libQ)}" aria-label="${L('دوّر','Search')}"></div><div class="toolbar">${LIBG.map(g=>`<button class="chip brand" data-libg="${g[0]}" aria-pressed="${libG===g[0]}">${L(g[1][0],g[1][1])}</button>`).join('')}</div><div class="card" id="libL">${libList()}</div>`}
 $('#v-rout').innerHTML=h}
function exSheet(id,sfx){const e=EX[id];if(!e)return;const a=sfx&&sfx[0]==='~'?(e.alt||[]).find(x=>'~'+x.k===sfx):null,home=sfx==='-h';
 const n=home?e.h.n:a?a.n:e.n,an=home?animKey(e,true):a?a.an:e.an,M=musOf(id,sfx),mt=musText(M),I=identOf(id,sfx),B=bestsAll()[I],cues=cueOf(e,sfx);
 let h=cv(an,n)+`<div class="card"><h4>${L('العضلات','Muscles')}</h4>${bodySVG(M[0],M[1],null,mt.p)}<div class="mlg"><span><i style="background:var(--brand)"></i>${esc(mt.p)}</span>${mt.s?`<span><i style="background:var(--h2)"></i>${esc(mt.s)}</span>`:''}</div></div>`;
 h+=`<div class="card"><h4>${L('إزاي','How')}</h4><ul class="cues">${cues.map(c=>`<li>${esc(c)}</li>`).join('')}</ul>${!sfx&&e.s?`<p class="note">${esc(setupOf(e))}</p>`:''}${a?`<p class="cap">${esc(whyOf(e,a))}</p>`:''}<p class="cap">${a||home?L('بديل','Alternative')+' <bdi>'+esc(e.n)+'</bdi> · ':''}${daysOf(id)}</p></div>`;
 if(B)h+=`<div class="card"><h4>${L('أحسن رقم','Best lift')}</h4><p class="ltr"><b>${f1(B.kg)} kg × ${B.r}</b> · e1RM ≈ <b>${f1(Math.round(B.e*2)/2)} kg</b></p></div>`;
 const alts=[{k:'',n:e.n}].concat((e.alt||[]).map(x=>({k:'~'+x.k,n:x.n})),e.h?[{k:'-h',n:e.h.n}]:[]).filter(x=>x.k!==(sfx||''));
 h+=`<div class="card"><h4>${sfx?L('التمرين والبدايل','Exercise and alternatives'):L('البدايل','Alternatives')}</h4>${alts.map(x=>`<button class="libi" data-lib="${id}" data-sfx="${x.k}">${bodySVG(musOf(id,x.k)[0],musOf(id,x.k)[1])}<span><b class="ltr">${esc(x.n)}</b><span>${x.k==='-h'?'Home':x.k?L('بديل','Alternative'):L('الأصلي','Original')}</span></span></button>`).join('')}</div>`;
 h+=`<div class="card"><h4>${L('فيديوهات','Videos')}</h4><div class="acts" style="margin-top:6px"><a class="chip" href="${yt(n)}" target="_blank" rel="noopener">${YTI}<span>${L('دوّر على يوتيوب','Search YouTube')}</span></a>${(S.vid[I]||[]).map((v,i)=>`<span class="chip"><a class="lnk" href="${esc(v.u)}" target="_blank" rel="noopener">${YTI}${esc((v.t||L('فيديو','Video')).slice(0,26))}</a><button class="x" style="min-height:28px;min-width:28px;border:0" data-vdel="${esc(I)}" data-vi="${i}" aria-label="${L('امسح','Remove')}">×</button></span>`).join('')}</div><p class="cap" style="margin-top:8px">${L('من يوتيوب: دوس Share واختار AI Coach، والفيديو يتحفظ هنا.','From YouTube: tap Share and choose AI Coach to save a video here.')}</p></div>`;
 openSheet(n,h)}
function musSheet(id,sfx){const M=musOf(id,sfx),mt=musText(M),e=EX[id],n=sfx==='-h'?e.h.n:sfx?((e.alt||[]).find(x=>'~'+x.k===sfx)||e).n:e.n;
 openSheet(n,`${bodySVG(M[0],M[1],null,mt.p)}<div class="mlg"><span><i style="background:var(--brand)"></i>Primary: ${esc(mt.p)}</span>${mt.s?`<span><i style="background:var(--h2)"></i>Secondary: ${esc(mt.s)}</span>`:''}</div><button class="btn sec wide" data-lib="${id}" data-sfx="${sfx||''}" style="margin-top:16px">${ic('book')}${L('افتحه في المكتبة','Open in the library')}</button>`)}

/* ================= Progress ================= */
const MT={w:['Weight','kg'],wa:['Waist','cm'],bj:['Broad Jump','cm']};
const MAIN=['sq','bp','rdl','cr','lpd','sp','idp','oar','ht','lc'];
let roC=null;
function drawChart(){const box=$('#chart');if(!box)return;const W=Math.max(260,box.clientWidth||300),H=200,l0=34,r0=10,t0=14,b0=22;
 const ws=S.meas.filter(m=>m.t==='w').sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
 const s0=pd(S.start),s1=new Date(s0);s1.setDate(s1.getDate()+84);let x0=s0.getTime(),x1=s1.getTime();
 for(const m of ws){const t=pd(m.d).getTime();if(t<x0)x0=t;if(t>x1)x1=t}
 const vals=ws.map(m=>+m.v).concat([82,70]),y0=Math.floor(Math.min.apply(null,vals))-1,y1=Math.ceil(Math.max.apply(null,vals))+1;
 const X=t=>(l0+(W-l0-r0)*(t-x0)/((x1-x0)||1)).toFixed(1),Y=v=>(t0+(H-t0-b0)*(1-(v-y0)/((y1-y0)||1))).toFixed(1);
 let g='';for(let v=Math.ceil(y0/2)*2;v<=y1;v+=2)g+=`<line class="gl" x1="${l0}" x2="${W-r0}" y1="${Y(v)}" y2="${Y(v)}"/><text class="tl" x="${l0-6}" y="${+Y(v)+4}" text-anchor="end">${v}</text>`;
 g+=`<line class="tgl" x1="${X(s0.getTime())}" y1="${Y(82)}" x2="${X(s1.getTime())}" y2="${Y(75)}"/><text class="tl" x="${X(s1.getTime())}" y="${+Y(75)-8}" text-anchor="end">Week 12 ≈ 75</text>`;
 g+=`<line class="g70" x1="${l0}" x2="${W-r0}" y1="${Y(70)}" y2="${Y(70)}"/><text class="tl" x="${W-r0}" y="${+Y(70)-6}" text-anchor="end">Goal 70</text>`;
 if(ws.length)g+=`<polyline class="wl" points="${ws.map(m=>X(pd(m.d).getTime())+','+Y(+m.v)).join(' ')}"/>`+ws.map(m=>`<circle class="wd" r="4" cx="${X(pd(m.d).getTime())}" cy="${Y(+m.v)}"/>`).join('');
 else g+=`<text class="tl" x="${W/2}" y="${H/2}" text-anchor="middle">${L('سجّل وزنك عشان يظهر هنا','Log your weight to see it here')}</text>`;
 box.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Weight chart">${g}</svg>`}
function weekHeat(){const w=weekOf(day0()),heat={};for(const k in S.logs){const p=parseKey(k);if(!p||p.w!==w)continue;const n=(S.logs[k]||[]).filter(v=>v&&v[2]&&!v.skip).length;if(!n)continue;const M=musOf(p.id,p.sfx);M[0].forEach(m=>heat[m]=(heat[m]||0)+n);M[1].forEach(m=>heat[m]=(heat[m]||0)+n*.5)}return heat}
function vProg(){const d=day0();let sum=0;for(let i=0;i<7;i++){const sc=dayScore(addD(d,-i));sum+=sc.n?sc.k/sc.n:0}
 const st=stats(),B=bestsAll(),ms=S.meas.slice().sort((a,b)=>a.d<b.d?1:a.d>b.d?-1:0).slice(0,10),heat=weekHeat(),hk=Object.keys(heat);
 let h=`<div class="stat"><div><b class="num">${st.wo}</b><span>Workouts</span></div><div><b class="num">${Math.round(sum/7*100)}%</b><span>Daily · 7 ${L('أيام','days')}</span></div><div><b class="num">${st.pr}</b><span>PRs</span></div></div>`;
 h+=`<div class="card"><div class="ch"><div><p class="kick">${L('عضلاتك الأسبوع ده','Your muscles this week')}</p><h3>${hk.length?hk.length+' '+L('عضلة اشتغلت','muscles trained'):L('لسه مفيش','Nothing yet')}</h3></div></div>${bodySVG(null,null,heat,L('عضلات الأسبوع','Muscles this week'))}<div class="mlg"><span><i style="background:var(--h1)"></i>1–4 Sets</span><span><i style="background:var(--h2)"></i>5–9</span><span><i style="background:var(--brand)"></i>10+</span></div></div>`;
 const nx=phNext();h+=`<div class="card"><div class="ch"><div><p class="kick">${L('صور التقدّم','Progress photos')}</p><h3>${S.ph.last?(phDue()?L('النهارده يوم الصورة','Photo day today'):L('الصورة الجاية','Next photo')+': '+fmtS(nx)):L('ابدأ أول صورة','Take your first photo')}</h3></div></div><div class="row"><button class="btn" data-cam="front">${ic('camera')}${L('صوّر','Take photo')}</button><button class="btn sec" id="phOpen">${ic('image')}${L('صوري','My photos')}</button></div><p class="cap" style="margin-top:8px">${L('كل 3 أيام · الصور بتفضل على موبايلك بس.','Every 3 days · photos stay on your phone only.')}</p></div>`;
 h+=`<div class="card"><p class="kick">Weight</p><div id="chart"></div>${det(L('سجّل قياس','Log a measurement'),`<div class="row"><select id="mT" aria-label="${L('النوع','Type')}" dir="ltr">${Object.keys(MT).map(k=>`<option value="${k}">${MT[k][0]} (${MT[k][1]})</option>`).join('')}</select><input id="mV" inputmode="decimal" placeholder="${L('الرقم','Value')}" aria-label="${L('الرقم','Value')}"><input id="mD" type="date" value="${ymd(d)}" aria-label="${L('التاريخ','Date')}"><button class="btn sec" id="mAdd">${L('ضيف','Add')}</button></div><ul class="list">${ms.map(m=>`<li><span class="ltr">${MT[m.t]?MT[m.t][0]:''}: <b>${esc(m.v)}</b> ${MT[m.t]?MT[m.t][1]:''}</span><span class="cap">${esc(m.d)}</span><button class="x" data-del="${esc(m.id)}" aria-label="${L('امسح','Delete')}">×</button></li>`).join('')||`<li class="cap">${L('لسه مفيش قياسات','No measurements yet')}</li>`}</ul><p class="cap">${L('اتوزن 3 مرات في الأسبوع الصبح بعد الحمام وقبل الأكل، وبص على المتوسط.','Weigh in 3 times a week in the morning before eating, and look at the average.')}</p>`)}</div>`;
 const ids=Object.keys(B).sort((a,b)=>{const ia=MAIN.indexOf(a),ib=MAIN.indexOf(b);return(ia<0?99:ia)-(ib<0?99:ib)});
 const rowsB=ids.map(I=>`<tr><td class="ltr">${esc(identName(I))}</td><td class="ltr"><b>${f1(B[I].kg)}</b>×${B[I].r}</td><td class="ltr">${f1(Math.round(B[I].e*2)/2)}</td></tr>`).join('');
 h+=`<div class="card"><div class="ch"><div><p class="kick">${L('أحسن أرقامك','Best lifts')}</p><h3>1RM</h3></div><button class="btn sec smb" id="rmOpen">${L('احسب','Calculate')}</button></div>${rowsB?`<table><thead><tr><th>Exercise</th><th>Best</th><th>e1RM</th></tr></thead><tbody>${rowsB}</tbody></table>`:`<p class="mut sm">${L('هتظهر هنا أول ما تسجّل أوزانك.','They appear once you log your weights.')}</p>`}${det(L('يعني إيه e1RM؟','What is e1RM?'),`<p>${L('أقصى وزن تقدر تشيله مرة واحدة، محسوب من أحسن Set عندك (معادلة Epley). مش لازم تجرّبه.','The most you could lift once, estimated from your best set (Epley formula). No need to test it.')}</p>`)}</div>`;
 const earned=BADGES.filter(b=>S.bd[b.id]).length;
 h+=`<div class="card"><div class="ch"><div><p class="kick">Badges</p><h3 class="num">${earned}/${BADGES.length}</h3></div></div><div class="bdg">${BADGES.map(b=>{const on=!!S.bd[b.id],cur=Math.min(st[b.m]||0,b.g);return`<div class="bd ${on?'on':'off'}"><i>${ic(b.i)}</i><b>${esc(L(b.n[0],b.n[1]))}</b><span class="num">${on?fmtS(pd(S.bd[b.id])):cur+'/'+b.g}</span></div>`}).join('')}</div></div>`;
 h+=`<div class="card"><p class="kick">${L('صدّر بياناتك','Export your data')}</p><h3>Excel</h3><p class="sm mut">${L('كل الأوزان والـ Sets والـ Daily والقياسات في ملف واحد، تفتحه على Excel أو Google Sheets.','All your weights, sets, Daily and measurements in one file for Excel or Google Sheets.')}</p><div class="row"><button class="btn sec" id="xlsx">${ic('download')}Excel (.xlsx)</button><button class="btn ghost" id="csv">CSV</button></div></div>`;
 h+=`<div class="card">${cycOf(weekOf(d))>1?`<h3>${L('أهداف الدورة دي','This cycle’s goals')}</h3><p class="sm">${L('كمّل زوّد أرقامك بنفس القواعد. لما هدفك يتغيّر، قول لكلود يظبط البرنامج.','Keep adding to your numbers with the same rules. When your goal changes, ask Claude to adjust the program.')}</p>`:`<h3>${L('أهداف الـ 12 أسبوع','12-week goals')}</h3><ul class="sm"><li>Weight: 82 → ~75, ${L('وبعدها 70','then 70')}</li><li>Back Squat ≈ 70 kg × 5</li><li>Bench Press ≈ 45–50 kg × 5</li><li>Broad Jump: ${L('أبعد من أول أسبوع','farther than week 1')}</li></ul>`}${det('Week 12: Test',`<ul><li>${L('Back Squat و Bench Press و Romanian Deadlift: أتقل وزن تعمله 5 Reps نضيفة، ومعاك Spotter في البنش','Back squat, bench press and Romanian deadlift: heaviest clean 5 reps, with a spotter on bench')}</li><li>Broad Jump: ${L('أحسن مسافة من 3 محاولات','best of 3 attempts')}</li><li>${L('Weight (متوسط 3 أيام) و Waist وصورة','Weight (3-day average), waist and a photo')}</li></ul>`)}</div>`;
 $('#v-prog').innerHTML=h;drawChart();
 if(window.ResizeObserver){if(roC)roC.disconnect();roC=new ResizeObserver(()=>drawChart());roC.observe($('#chart'))}}
function rmSheet(){openSheet('1RM Calculator',`<div class="row"><input id="rmW" inputmode="decimal" placeholder="kg" aria-label="kg"><input id="rmR" inputmode="numeric" placeholder="Reps" aria-label="Reps"></div><div id="rmOut" class="card flat" style="margin-top:12px"><p class="mut sm" style="margin:0">${L('اكتب الوزن والـ Reps اللي عملتهم.','Enter the weight and reps you did.')}</p></div>`)}
function rmCalc(){const w=num(($('#rmW')||{}).value),r=num(($('#rmR')||{}).value),o=$('#rmOut');if(!o)return;if(!(w>0)||!(r>0)||r>20){o.innerHTML=`<p class="mut sm" style="margin:0">${L('اكتب الوزن والـ Reps (لحد 20).','Enter weight and reps (up to 20).')}</p>`;return}
 const one=e1rm(w,r);o.innerHTML=`<p class="kick">e1RM</p><b class="big num ltr">${f1(Math.round(one*2)/2)} kg</b><table style="margin-top:8px"><tbody>${[[95,2],[90,3],[85,5],[80,8],[75,10],[70,12]].map(x=>`<tr><td class="ltr">${x[0]}%</td><td class="ltr"><b>${f1(Math.round(one*x[0]/100/2.5)*2.5)} kg</b></td><td class="ltr">≈ ${x[1]} Reps</td></tr>`).join('')}</tbody></table>`}

/* ================= Settings & info ================= */
function vMore(){const R=repo();
 let h=`<div class="sect" style="margin-top:12px"><h2>${L('الإعدادات','Settings')}</h2></div><div class="card">
 <label class="f">${L('اللغة','Language')}</label><div class="seg" role="group" style="margin-top:0"><button data-lang="ar" aria-pressed="${S.lang==='ar'}">عربي</button><button data-lang="en" aria-pressed="${S.lang==='en'}">English</button></div>
 <label class="f">${L('الشكل','Theme')}</label><div class="seg" role="group" style="margin-top:0">${[['auto',L('تلقائي','Auto')],['light','Light'],['dark','Dark']].map(x=>`<button data-theme="${x[0]}" aria-pressed="${S.theme===x[0]}">${x[1]}</button>`).join('')}</div>
 <div class="sw" style="margin-top:12px"><span>Voice Coach<small>${L('بيقولك الراحة والمجموعة الجاية بالصوت. مقفول لحد ما تشغّله.','Speaks rest times and the next set. Off until you turn it on.')}</small></span><button class="tg" id="voSw" role="switch" aria-checked="${!!S.voice}" aria-label="Voice Coach"></button></div>
 <label class="f" for="muIn">${L('لينك المزيكا','Music link')} ${YTI}</label><div class="row" style="margin-top:0"><input id="muIn" type="url" dir="ltr" placeholder="https://youtube.com/playlist?list=…" value="${esc(S.music)}"><button class="btn sec" id="muSave" style="flex:0 0 auto">${L('احفظ','Save')}</button></div><p class="cap">${L('حط لينك البلاي ليست، وزرار المزيكا في صفحة التمرين يفتحها.','Paste your playlist link; the music button on the workout page opens it.')}</p>
 <label class="f" for="startD">Start Date</label><input id="startD" type="date" value="${esc(S.start)}"></div>`;
 h+=`<div class="card"><div class="ch"><div><p class="kick">${L('الكوتش','Coach')}</p><h3>${L('اسأل الكوتش','Ask the coach')}</h3></div><button class="btn smb" id="coach2">${CLI}${L('اسأل','Ask')}</button></div><p class="sm mut">${L('بينسخ ملخص يومك ويفتح صفحة الكوتش (بتشتغل بـ ','Copies a summary of your day and opens the coach page (powered by ')}${CLI}${L('). الصق الملخص واكتب سؤالك.','). Paste it and ask your question.')}</p></div>`;
 h+=`<div class="sect"><h2>${L('النوتفكيشن','Notifications')}</h2></div><div class="card" id="ntf">${ntfHTML()}</div>`;
 h+=`<div class="sect"><h2>Backup</h2></div><div class="card"><p class="sm">${L('بياناتك على الموبايل ده بس. التطبيق هيفكرك كل سبت تعمل Backup.','Your data lives only on this phone. The app reminds you every Saturday to back up.')}${S.bk?` <span class="cap">(${L('آخر Backup','Last backup')}: ${fmtS(pd(S.bk))})</span>`:''}</p><div class="row"><button class="btn sec" id="exp">${ic('download')}${L('نزّل Backup','Download backup')}</button><label class="btn ghost" for="imp" tabindex="0">${ic('upload')}${L('رجّع من Backup','Restore')}</label><input id="imp" type="file" accept="application/json,.json" hidden></div><p class="cap" style="margin-top:8px">${L('الصور مش جوه الـ Backup. احفظها من «صوري».','Photos are not in the backup. Save them from “My photos”.')}</p>${det(L('أكتر','More'),`<div class="row"><button class="btn ghost" id="cpy">${L('انسخ البيانات','Copy data')}</button><button class="btn ghost" id="rst" style="color:var(--bad)">${L('امسح كل البيانات','Erase all data')}</button></div>`)}</div>`;
 h+=`<div class="sect"><h2>${L('عن البرنامج','About the program')}</h2></div><div class="card">`;
 h+=det(L('الجدول الأساسي','Weekly schedule'),`<ul class="list">${[0,1,2,3,4,5,6].map(k=>{const p=WEEK[k];return`<li><b>${DN()[k]}</b><span class="ltr">${p.a==='gym'?'Gym':p.a==='fb'?'Football · '+p.tm:'Rest / Padel'}</span></li>`}).join('')}</ul><p>${L('تقدر تغيّر أي يوم من الأسبوع في صفحة النهارده. لو فاتك يوم جيم، بيتأجّل لأقرب يوم جيم في نفس الأسبوع.','Change any day from the week strip on Today. A missed gym day moves to the next gym day that week.')}</p>`);
 h+=det(L('المراحل','Phases'),`<ul>${PH.map(p=>`<li><b class="ltr">Week ${p.a===p.b?p.a:p.a+'–'+p.b}: ${p.n}.</b> ${esc(phD(p))}</li>`).join('')}</ul><p>${L('بعد أسبوع 12 البرنامج بيكمل في دورة جديدة بنفس الترتيب، لأنه أسلوب حياة. لما هدفك يتغيّر، قول لكلود يظبطه.','After week 12 the program continues in a new cycle with the same order, because it is a lifestyle. When your goal changes, ask Claude to adjust it.')}</p>`);
 h+=det(L('قواعد الزيادة','Progression rules'),`<ul><li>${L('لو كمّلت كل الـ Sets لأعلى عدد Reps بفورمة نضيفة، زوّد المرة الجاية: 2.5 kg للجزء العلوي، و5 kg للرجل.','If you complete every set at the top of the rep range with clean form, add weight next time: 2.5 kg upper body, 5 kg legs.')}</li><li>${L('سيب 2–3 Reps في الخزان في الـ Foundation، و1–2 بعد كده. متوصلش للـ Failure.','Leave 2–3 reps in reserve in Foundation, 1–2 after. Do not train to failure.')}</li><li>${L('لو نمت أقل من 6 ساعات أو رجلك تقيلة من الكورة: Set أقل، ومن غير زيادة وزن.','If you slept under 6 hours or your legs are heavy from football: one set fewer, no added weight.')}</li><li>${L('أي ألم حاد (مش تعب عضلات) وقّف التمرين ده.','Any sharp pain (not muscle fatigue): stop that exercise.')}</li><li>${L('التمارين اللي برجل واحدة: ابدأ بالشمال، ونفس الـ Reps لليمين.','Single-leg moves: start with the left, match the reps on the right.')}</li></ul>`);
 h+=det(L('النوم','Sleep'),`<ul><li>${L('الهدف 7–8 ساعات. النوم القليل بيزوّد الجوع ويبطّأ نزول الدهون وبناء العضل.','Aim for 7–8 hours. Short sleep raises hunger and slows fat loss and muscle gain.')}</li><li>${L('ثبّت ميعاد الصحيان، وقدّم النوم ربع ساعة كل أسبوع.','Fix your wake time and move bedtime 15 minutes earlier each week.')}</li><li>${L('آخر قهوة قبل 5 العصر.','Last coffee before 5 PM.')}</li><li>${L('ساعة قبل النوم: شاور دافي، والموبايل بعيد، والأوضة ضلمة وباردة.','An hour before bed: warm shower, phone away, dark and cool room.')}</li></ul>`);
 h+=det('Sauna & Steam',`<ul><li>${L('بعد الجيم مش قبله: Sauna 10–15 دقيقة أو Steam 10 دقايق، 2–3 مرات في الأسبوع.','After the gym, not before: sauna 10–15 min or steam 10 min, 2–3 times a week.')}</li><li>${L('اشرب نص لتر مية بعدها، ومتدخلش قبل الكورة في نفس اليوم.','Drink half a liter after, and skip it before football on the same day.')}</li><li>${L('لو دُخت أو صدّعت اخرج على طول.','If you feel dizzy or get a headache, get out right away.')}</li></ul>`);
 h+=det(L('يوم الكورة','Football day'),`<ul><li>${L('Warm-up الكورة في صفحة الروتينات (12–15 دقيقة).','The football warm-up is on the Routines page (12–15 min).')}</li><li>${L('بعده: 5 دقايق مشي و Stretch خفيف، ومية بأملاح، ونوم.','After: 5 minutes of walking and light stretching, water with electrolytes, and sleep.')}</li><li>${L('الخميس والجمعة ورا بعض: الجمعة الصبح Mobility بس.','Thursday and Friday back to back: Friday morning mobility only.')}</li></ul>`);
 h+=`</div><p class="cap" style="text-align:center;margin:20px 0 8px">AI Coach · v7</p>`;
 $('#v-more').innerHTML=h;ntfAfter()}
function openSettings(focus){show('more');setTimeout(()=>{const el=focus==='music'?$('#muIn'):null;if(el){el.scrollIntoView({block:'center'});el.focus({preventScroll:true})}},60)}

/* ================= share from YouTube ================= */
function shareIn(){let p;try{p=new URLSearchParams(location.search)}catch(e){return}const st=p.get('st')||'',sx=p.get('sx')||'',su=p.get('su')||'';if(!st&&!sx&&!su)return;
 try{history.replaceState(null,'',location.pathname)}catch(e){}const m=/(https?:\/\/[^\s]+)/.exec(su+' '+sx);if(!m){toast(L('مفيش لينك في اللي اتبعت','No link in what was shared'));return}
 const url=m[1],title=(st||sx.replace(url,'')).trim().slice(0,80);shareSheet(url,title)}
let shQ='';
function shareList(url){const q=shQ.trim().toLowerCase(),rows=[];for(const id in EX)rows.push([identOf(id,''),EX[id].n,daysOf(id)]);for(const id in MI)rows.push(['mi:'+id,MI[id].n,'Routine']);
 const f=rows.filter(r=>!q||r[1].toLowerCase().indexOf(q)>=0).slice(0,60);return f.map(r=>`<button class="libi" data-vsave="${esc(r[0])}"><span><b class="ltr">${esc(r[1])}</b><span>${esc(r[2])}</span></span></button>`).join('')||`<p class="mut sm">${L('مفيش نتايج','No results')}</p>`}
let SHV=null;
function shareSheet(url,title){SHV={u:url,t:title};openSheet(L('احفظ الفيديو','Save the video'),`<p class="sm">${YTI} <b>${esc(title||url)}</b></p><p class="cap">${L('اختار التمرين اللي الفيديو ده بيشرحه:','Choose the exercise this video explains:')}</p><input id="shQ" type="search" placeholder="${L('دوّر','Search')}" aria-label="${L('دوّر','Search')}" style="margin-top:8px"><div id="shL" class="card" style="padding:4px 12px">${shareList(url)}</div>`)}

/* ================= coach ================= */
function lastSession(){let best=null;for(const k in S.done){const m=/^(\d+)-([A-Z])$/.exec(k);if(!m||m[2]==='R')continue;if(!best||S.done[k]>best.d)best={w:+m[1],day:m[2],d:S.done[k]}}
 if(!best)return null;const pre=best.w+'-'+best.day+'-',ex=[];for(const k in S.logs){if(k.indexOf(pre)!==0)continue;const p=parseKey(k);if(!p)continue;const sets=(S.logs[k]||[]).filter(v=>v&&v[2]&&!v.skip).map(v=>(v[0]||'?')+'×'+(v[1]||'?'));if(sets.length)ex.push(identName(identOf(p.id,p.sfx))+': '+sets.join(', '))}
 return{day:best.day,d:best.d,ex}}
function coachSummary(){const d=day0(),ds=ymd(d),w=weekOf(d),T=todayPlan(),t=typeOf(d),r=S.rd[ds],o=dlOf(ds),Ls=[];
 Ls.push('AI Coach · '+fmt(d));if(w>=1)Ls.push((cycOf(w)>1?'Cycle '+cycOf(w)+' · ':'')+'Week '+wcOf(w)+' · '+phase(w).n);
 Ls.push(L('النهارده: ','Today: ')+TY[t]+(T.day?' · '+dLab(T.day):'')+(T.dn?' ✓':''));
 if(rdFull(r))Ls.push('Readiness: '+RQ.map(q=>q.n+' = '+q.o[r[q.k]][1]).join(', ')+' → '+MODES[modeOf(ds)][0]);
 const ls=lastSession();if(ls){Ls.push(L('آخر تمرين: ','Last workout: ')+dLab(ls.day)+' ('+ls.d+')');ls.ex.forEach(x=>Ls.push('- '+x))}
 const wk=[];for(let i=0;i<7;i++){const dd=addD(d,i-6);wk.push(DSE[dd.getDay()]+' '+TY[typeOf(dd)]+(doneOn(ymd(dd))?' ✓':''))}Ls.push(L('آخر 7 أيام: ','Last 7 days: ')+wk.join(', '));
 const ws=S.meas.filter(m=>m.t==='w').sort((a,b)=>a.d<b.d?-1:1);if(ws.length)Ls.push(L('الوزن: ','Weight: ')+ws.slice(-3).map(m=>m.v+' kg ('+m.d+')').join(', '));
 Ls.push('Water '+(o.w||0)+'/'+wtOf(t)+' · Mobility '+(o.d&&o.d.mob?'✓':'✗'));
 return Ls.join('\n')+'\n\n'+L('سؤالي: ','My question: ')}
function coachAsk(){const s=coachSummary();const go=()=>{if(COACH_URL.indexOf('http')===0)window.open(COACH_URL,'_blank','noopener');else toast(L('صفحة الكوتش لسه مش جاهزة','The coach page is not ready yet'))};
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(()=>{toast(L('اتنسخ ملخص يومك. الصقه في صفحة الكوتش','Your day summary is copied. Paste it on the coach page'),3200);setTimeout(go,500)},()=>{openSheet(L('اسأل الكوتش','Ask the coach'),`<textarea rows="10" readonly>${esc(s)}</textarea><button class="btn wide" id="coachGo" style="margin-top:12px">${L('افتح صفحة الكوتش','Open the coach page')}</button>`)});
 else{openSheet(L('اسأل الكوتش','Ask the coach'),`<textarea rows="10" readonly>${esc(s)}</textarea><button class="btn wide" id="coachGo" style="margin-top:12px">${L('افتح صفحة الكوتش','Open the coach page')}</button>`)}}

/* ================= actions ================= */
function addMeas(t,v,d){S.meas=S.meas.filter(m=>!(m.t===t&&m.d===d));S.meas.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t,v,d});save()}
function exportData(){const blob=new Blob([JSON.stringify(Object.assign({},S,{_app:'ai-coach',_at:new Date().toISOString()}))],{type:'application/json'});S.bk=ymd(day0());save();giveFile(blob,'ai-coach-backup-'+ymd(new Date())+'.json',L('اتحمل الـ Backup','Backup downloaded'));if(S.tab==='today')setTimeout(rToday,300)}
function copyText(s,ok){if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(s).then(()=>toast(ok),()=>toast(L('مقدرتش أنسخ','Could not copy')));else toast(L('النسخ مش شغال هنا','Copy is not available here'))}
function importData(inp){const f=inp.files&&inp.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const o=JSON.parse(rd.result);if(!o||typeof o!=='object'||!o.logs)throw 0;for(const k of['start','home','logs','meas','hab','done','chk','plan','dl','items','sw','rd','prl','bd','ph','vid','bk','lang','theme','voice','music','itAdd'])if(k in o)S[k]=o[k];fixState();save();applyTheme();applyLang();toast(L('رجعت البيانات','Data restored'));show('today')}catch(e){toast(L('الملف ده مش Backup سليم','This file is not a valid backup'))}inp.value=''};rd.readAsText(f)}
let rArm=0;
function resetData(b){if(!rArm){rArm=1;b.textContent=L('متأكد؟ دوس تاني للمسح','Sure? Tap again to erase');setTimeout(()=>{rArm=0;b.textContent=L('امسح كل البيانات','Erase all data')},4000);return}rArm=0;for(const k of['logs','hab','done','chk','plan','dl','sw','rd','prl','bd','vid'])S[k]={};S.meas=[];S.items=null;S.ph={};save();toast(L('اتمسحت البيانات','Data erased'));show('today')}
function exportX(kind){const rows=[['Date','Week','Day','Exercise','Set','Weight (kg)','Reps','Done','e1RM']],keys=Object.keys(S.logs).map(k=>({k,p:parseKey(k)})).filter(x=>x.p).sort((a,b)=>a.p.w-b.p.w||(DOFF[a.p.day]||0)-(DOFF[b.p.day]||0));
 for(const x of keys){const p=x.p,dt=S.done[p.w+'-'+p.day]||ymd(addD(wkStart(p.w),DOFF[p.day]||0)),nm=identName(identOf(p.id,p.sfx));(S.logs[x.k]||[]).forEach((v,i)=>{if(!v)return;const kg=num(v[0]),r=num(v[1]);if(kg==null&&r==null)return;rows.push([dt,p.w,dLab(p.day),nm,i+1,kg,r,v[2]?'✓':'',kg>0&&r?Math.round(e1rm(kg,r)*10)/10:null])})}
 if(kind==='csv'){giveFile(csvBlob(rows),'ai-coach-workouts-'+ymd(new Date())+'.csv',L('اتحمل الملف','File downloaded'));return}
 const its=DI.concat((S.items||[]).filter(x=>!DI.some(y=>y.id===x.id))),dr=[['Date','Type','Water','Water goal','Workout'].concat(its.map(i=>i.n),['Daily %'])];
 Object.keys(S.dl).filter(ds=>/^\d{4}-\d\d-\d\d$/.test(ds)).sort().forEach(ds=>{const d=pd(ds),o=S.dl[ds],t=typeOf(d),sc=dayScore(d);dr.push([ds,TY[t],o.w||0,wtOf(t),doneOn(ds)?'✓':''].concat(its.map(i=>o.d&&o.d[i.id]?'✓':''),[sc.n?Math.round(sc.k/sc.n*100):0]))});
 const mr=[['Date','Measurement','Value','Unit']].concat(S.meas.slice().sort((a,b)=>a.d<b.d?-1:1).map(m=>[m.d,MT[m.t]?MT[m.t][0]:m.t,num(m.v),MT[m.t]?MT[m.t][1]:'']));
 const B=bestsAll(),br=[['Exercise','Best (kg)','Reps','e1RM (kg)','Week']].concat(Object.keys(B).map(I=>[identName(I),B[I].kg,B[I].r,Math.round(B[I].e*10)/10,B[I].w]));
 giveFile(xlsxBlob([{name:'Workouts',rows,w:[12,7,10,26,6,11,7,7,9]},{name:'Daily',rows:dr},{name:'Measurements',rows:mr,w:[12,14,9,7]},{name:'Best lifts',rows:br,w:[26,10,7,10,7]}],S.lang==='ar'),'ai-coach-'+ymd(new Date())+'.xlsx',L('اتحمل ملف Excel','Excel file downloaded'))}
function completeSet(key,i,id){const lg=S.logs[key]||(S.logs[key]=[]),v=lg[i]||(lg[i]=[null,null,false]);v[2]=true;delete v.skip;
 const e=EX[id],p=parseKey(key),w=p?p.w:curWk(),dk=p?p.day:S.day,V=vari(e),r=rxV(e,V,w),m=modeOf(ymd(day0())),T=parseReps(r.r),sg=suggest(e,V,w,r,m,key),prev=i>0?lg[i-1]:null;
 if(v[0]==null||v[0]===''){const kg=prev&&prev[0]?prev[0]:(sg?f1(sg.kg):null);if(kg!=null)v[0]=String(kg)}
 if(v[1]==null||v[1]===''){const rp=prev&&prev[1]?prev[1]:(T?String(T.lo):null);if(rp!=null)v[1]=String(rp)}
 save();let pr='';if(prCheck(key,i)){S.prl[key+'#'+i]=1;save();vib([60,40,60,40,180]);pr='🏆 PR! <bdi>'+esc(V.n)+'</bdi> · <bdi>'+esc(v[0])+' kg × '+esc(v[1])+'</bdi>';say(sayN('رقم جديد! PR','New PR!'))}
 const si=ssInfo(dk,id);let rest=0;
 if(si&&si.pos===0&&!GV){const mv=vari(EX[si.mate]);toast((pr?pr+'<br>':'<bdi>Superset</bdi>: ')+L('روح على ','Go to ')+'<bdi>'+esc(mv.n)+'</bdi>',pr?3600:2400,1)}
 else if(!(si&&si.pos===0)){rest=V.home?60:(restSec(r.rest)||60);if(S.short)rest=Math.round(rest*.8);tmStart(rest,'Rest · '+V.n);if(pr)toast(pr,3200,1)}
 else if(pr)toast(pr,3200,1);
 checkBadges();return{pr:!!pr,rest}}

/* ================= render + navigation ================= */
function after(id){cleanAnims();bindAnims($('#'+id))}
function rToday(){vToday();after('v-today')}
function rDaily(){vDaily();after('v-daily')}
function rTrain(){vTrain();after('v-train')}
function rRout(){vRout();after('v-rout')}
function rProg(){vProg();after('v-prog')}
function rMore(){vMore();after('v-more')}
function keep(fn){const y=window.scrollY;fn();window.scrollTo(0,y)}
function show(t){if(!$('#v-'+t))t='today';S.tab=t;save();
 document.querySelectorAll('.view').forEach(v=>{v.hidden=v.id!=='v-'+t});renderTabs();
 vHead();({today:rToday,daily:rDaily,train:rTrain,rout:rRout,prog:rProg,more:rMore})[t]();
 if(t==='train')wakeOn();else wakeOff();window.scrollTo(0,0)}
function rerender(){applyLang();renderTabs();vHead();show(S.tab)}
function setType(ds,ty){const def=WEEK[pd(ds).getDay()].a;if(ty===def)delete S.plan[ds];else S.plan[ds]=ty;save()}
function itemsCopy(){if(!S.items)S.items=DI.map(x=>Object.assign({},x));return S.items}
function toggleItem(id){const ds=ymd(day0()),o=S.dl[ds]||(S.dl[ds]={w:0,d:{}});o.d=o.d||{};if(o.d[id])delete o.d[id];else o.d[id]=1;save();return!!o.d[id]}

document.addEventListener('click',ev=>{const el=ev.target;if(!el.closest)return;
 const c=el.closest('canvas.anim');if(c){const s=ST.get(c);if(s){s.on=!s.on;s.dr=0;if(s.on)s.t0=performance.now()}return}
 if(el.id==='sheet'){closeSheet();return}
 const b=el.closest('button,label.btn');if(!b)return;const D=b.dataset;
 if(b.id==='shX'){closeSheet();return}
 if(D.t){closeSheet();show(D.t);return}
 if(D.rt){S.rt=D.rt;save();closeSheet();if(S.tab!=='rout')show('rout');else keep(rRout);return}
 if(D.go){S.day=D.go;const gw=+D.gw||0;S.wk=gw&&gw!==weekOf(day0())?gw:0;save();show('train');return}
 if(D.wd){pick=pick===D.wd?'':D.wd;keep(rToday);return}
 if(D.ty){setType(D.ds,D.ty);if(S.tab==='today')keep(rToday);return}
 if(D.day){S.day=D.day;save();rTrain();return}
 if(D.home!=null){S.home=D.home==='1';save();keep(rTrain);return}
 if(D.rq){const ds=ymd(day0()),r=S.rd[ds]||(S.rd[ds]={});r[D.rq]=+D.rv;delete r.m;rdOpen=true;if(rdFull(r)){const rec=recMode(r,day0());S.day=dayForMode(rec)}save();keep(rTrain);return}
 if(D.rm){const ds=ymd(day0()),r=S.rd[ds]||(S.rd[ds]={});r.m=D.rm;rdOpen=true;S.day=dayForMode(r.m);save();keep(rTrain);return}
 if(b.id==='rdOk'){rdOpen=false;rTrain();return}
 if(b.id==='rdEdit'){rdOpen=true;keep(rTrain);return}
 if(D.swap){swOpen=swOpen===D.swap?'':D.swap;keep(rTrain);return}
 if(D.pick){const id=D.pick,k=D.pk;if(k)S.sw[id]=k;else delete S.sw[id];swOpen='';save();keep(rTrain);toast(k?L('اتبدّل التمرين','Exercise swapped'):L('رجع التمرين الأصلي','Back to the original'));return}
 if(D.chk){const k=D.chk;S.chk[k]=!S.chk[k];if(!S.chk[k])delete S.chk[k];b.setAttribute('aria-pressed',String(!!S.chk[k]));save();if(/-spd$/.test(k))checkBadges();return}
 if(D.tm){tmStart(+D.tm,D.tl||'');return}
 if(b.id==='tmrX'){tmStop();return}
 if(b.id==='tmrP'){if(tmEnd){tmEnd+=30000;clearTimeout(tmTO);tmTO=setTimeout(tick,tmEnd-Date.now()+40);tick()}return}
 if(b.classList.contains('ck')){const k=D.l,i=+D.i;if(b.getAttribute('aria-pressed')==='true'){const v=(S.logs[k]||[])[i];if(v)v[2]=false;delete S.prl[k+'#'+i];save();keep(rTrain);return}completeSet(k,i,D.ex);keep(rTrain);return}
 if(D.mus){musSheet(D.mus,D.sfx||'');return}
 if(D.lib){exSheet(D.lib,D.sfx||'');return}
 if(D.libg){libG=D.libg;document.querySelectorAll('[data-libg]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.libg===libG)));$('#libL').innerHTML=libList();return}
 if(b.id==='wPlus'||b.id==='wMinus'){const ds=ymd(day0()),o=S.dl[ds]||(S.dl[ds]={w:0,d:{}});o.w=Math.max(0,Math.min(40,(o.w||0)+(b.id==='wPlus'?1:-1)));save();keep(rDaily);if(b.id==='wPlus'&&o.w===wtOf(typeOf(day0()))){vib([40,30,40]);toast(L('عاش! خلصت مية النهارده','Nice! Water goal done'));checkBadges()}return}
 if(D.it){const on=toggleItem(D.it);if(D.flash){toast(on?L('اتعلّمت في Daily ✓','Ticked in Daily ✓'):L('اتشالت العلامة','Unticked'));checkBadges();return}keep(rDaily);checkBadges();return}
 if(D.iw){const w=weekOf(day0()),key='W'+w,o=S.dl[key]||(S.dl[key]={d:{}});const id=D.iw;if(o.d[id])delete o.d[id];else o.d[id]=1;save();keep(rDaily);return}
 if(b.id==='mOpen'){mng=true;rDaily();const n=$('#mClose');if(n)n.closest('.card').scrollIntoView({block:'start'});return}
 if(b.id==='mClose'){mng=false;rDaily();return}
 if(D.itog){const it=itemsCopy().find(x=>x.id===D.itog);if(it){it.off=!it.off;save();keep(rDaily)}return}
 if(D.idel){S.items=itemsCopy().filter(x=>x.id!==D.idel);save();rDaily();return}
 if(b.id==='niAdd'){const n=($('#niN').value||'').trim(),on=$('#niO').value||'all';if(!n){toast(L('اكتب اسم الحاجة','Type a name'));return}itemsCopy().push({id:'c'+Date.now().toString(36),n:n.slice(0,40),h:'',on,c:1});save();rDaily();toast(L('اتضافت','Added'));return}
 if(b.id==='qWb'){const v=num($('#qW').value);if(v==null||v<30||v>250){toast(L('اكتب وزن صحيح بالـ kg','Enter a valid weight in kg'));return}addMeas('w',v,ymd(day0()));toast(L('اتسجل الوزن','Weight logged'));rToday();return}
 if(b.id==='fin'||b.id==='gvFin'){const k=curWk()+'-'+(DAYS[S.day]?S.day:'A');if(S.done[k])delete S.done[k];else S.done[k]=ymd(day0());save();
  if(S.done[k]){const n=Object.keys(S.prl).filter(x=>x.indexOf(k+'-')===0).length;toast(L('عاش!','Great!')+' <bdi>'+(S.day==='R'?'Recovery':'Workout')+' ✓'+(n?' · '+n+' PR':'')+'</bdi>',3200,1);vib([60,40,120]);say(sayN('عاش! التمرين اتسجل','Great job, workout logged'));checkBadges()}
  if(b.id==='gvFin')gvClose();else rTrain();return}
 if(b.id==='inst'){if(dip){dip.prompt();dip.userChoice.then(()=>{dip=null;rToday()},()=>{})}return}
 if(b.id==='mAdd'){const t=$('#mT').value,v=num($('#mV').value),dd=$('#mD').value||ymd(day0());if(v==null||v<=0){toast(L('اكتب رقم صحيح','Enter a valid number'));return}addMeas(t,v,dd);toast(L('اتسجل','Logged'));rProg();return}
 if(D.del){S.meas=S.meas.filter(m=>m.id!==D.del);save();rProg();return}
 if(b.id==='nOn'){enablePush(false);return}
 if(b.id==='nRe'){enablePush(true);return}
 if(b.id==='nCopy'){copyText(pushCode(),L('اتنسخ الكود','Code copied'));return}
 if(b.id==='nTest'){localNote(L('النوتفكيشن شغالة ✓','Notifications work ✓'),L('كده الموبايل جاهز','This phone is ready'),'test');return}
 if(b.id==='exp'){exportData();return}
 if(b.id==='cpy'){copyText(JSON.stringify(S),L('اتنسخت البيانات','Data copied'));return}
 if(b.id==='rst'){resetData(b);return}
 if(b.id==='xlsx'){exportX('xlsx');return}
 if(b.id==='csv'){exportX('csv');return}
 if(D.lang){S.lang=D.lang;save();writeSnap();rerender();return}
 if(D.theme){S.theme=D.theme;save();applyTheme();keep(rMore);return}
 if(b.id==='voSw'||b.id==='voTog'||b.id==='gvVo'){S.voice=!S.voice;save();if(S.voice)say(sayN('Voice Coach شغّال','Voice coach on'),true);if(b.id==='voSw')keep(rMore);else if(b.id==='gvVo')gvRender();else keep(rTrain);return}
 if(b.id==='muSave'){const u=($('#muIn').value||'').trim();if(u&&!/^https:\/\//i.test(u)){toast(L('اللينك لازم يبدأ بـ https://','The link must start with https://'));return}S.music=u;save();toast(u?L('اتحفظ اللينك','Link saved'):L('اتشال اللينك','Link removed'));keep(rMore);return}
 if(b.id==='muBtn'||b.id==='gvMu'){openMusic();return}
 if(b.id==='shTog'){S.short=!S.short;save();keep(rTrain);toast(S.short?L('وضع 30 دقيقة','30-minute mode'):L('التمرين كامل','Full workout'));return}
 if(b.id==='nsTog'){S.ns=!S.ns;save();keep(rTrain);return}
 if(b.id==='gvOpen'){gvOpen();return}
 if(b.id==='gvX'){gvClose();return}
 if(D.gva){gvStep(D.gva,+D.gvd);return}
 if(b.id==='gvDone'){gvComplete(false);return}
 if(b.id==='gvSkip'){gvComplete(true);return}
 if(b.id==='gvP30'){if(tmEnd){tmEnd+=30000;clearTimeout(tmTO);tmTO=setTimeout(tick,tmEnd-Date.now()+40);tick()}return}
 if(b.id==='gvSkipR'){tmStop();gvRender(true);return}
 if(b.id==='coachBtn'||b.id==='coach2'){coachAsk();return}
 if(b.id==='coachGo'){if(COACH_URL.indexOf('http')===0)window.open(COACH_URL,'_blank','noopener');return}
 if(b.id==='setBtn'){closeSheet();show(S.tab==='more'?'today':'more');return}
 if(b.id==='rmOpen'){rmSheet();return}
 if(D.cam){closeSheet();camOpen(D.cam);return}
 if(D.cpose){CAM.pose=D.cpose;document.querySelectorAll('[data-cpose]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.cpose===CAM.pose)));camGhost();return}
 if(b.id==='camX'){CAM.busy=false;closeLayer();return}
 if(b.id==='camFlip'){CAM.fm=CAM.fm==='user'?'environment':'user';camStart();return}
 if(b.id==='camTm'){CAM.tm=CAM.tm===10?3:CAM.tm===3?0:10;$('#camTmL').textContent=CAM.tm?CAM.tm+'s':L('من غير تايمر','No timer');return}
 if(b.id==='camShot'){camShot();return}
 if(b.id==='camPick'){phPick();return}
 if(b.id==='camRe'){if(CAM.pending)URL.revokeObjectURL(CAM.pending.u);CAM.pending=null;closeLayer();camOpen(CAM.pose);return}
 if(b.id==='camOk'){const P=CAM.pending;if(!P)return;CAM.pending=null;phSave(P.blob,CAM.pose,P.w,P.h,P.c).then(()=>{URL.revokeObjectURL(P.u);closeLayer();if(S.tab==='prog')rProg();else if(S.tab==='today')rToday()});return}
 if(b.id==='phOpen'){phGallery();return}
 if(D.phv){document.querySelectorAll('[data-phv]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));if(D.phv==='cmp')phCompare('front');else PHO.all().then(a=>phGrid(a.slice().reverse()));return}
 if(D.cmpp){phCompare(D.cmpp);return}
 if(D.phid){phView(D.phid);return}
 if(D.phdel){if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent=L('متأكد؟ دوس تاني','Sure? Tap again');return}PHO.del(D.phdel).then(()=>{toast(L('اتمسحت الصورة','Photo deleted'));phGallery()});return}
 if(D.phshare){PHO.get(D.phshare).then(p=>{if(p)giveFile(p.blob,p.id+'.jpg',L('اتحفظت','Saved'))});return}
 if(b.id==='phZip'){phZip();return}
 if(D.vsave){const sh=SHV;if(!sh)return;const a=S.vid[D.vsave]||(S.vid[D.vsave]=[]);if(!a.some(x=>x.u===sh.u))a.push({u:sh.u,t:sh.t,d:ymd(day0())});SHV=null;save();closeSheet();toast(L('اتحفظ الفيديو ✓','Video saved ✓'));return}
 if(D.vdel){const a=S.vid[D.vdel]||[];a.splice(+D.vi,1);if(!a.length)delete S.vid[D.vdel];save();const sh=$('#sheet');if(sh)closeSheet();toast(L('اتشال الفيديو','Video removed'));return}
});
document.addEventListener('keydown',ev=>{const t=ev.target;if(ev.key==='Escape'){if($('#layer')){if(GV)gvClose();else closeLayer();return}if($('#sheet')){closeSheet();return}}if(t&&t.matches&&t.matches('label.btn')&&(ev.key==='Enter'||ev.key===' ')){ev.preventDefault();$('#imp').click()}});
document.addEventListener('input',ev=>{const t=ev.target;
 if(t.id==='libQ'){libQ=t.value;const l=$('#libL');if(l)l.innerHTML=libList();return}
 if(t.id==='shQ'){shQ=t.value;const l=$('#shL');if(l)l.innerHTML=shareList();return}
 if(t.id==='rmW'||t.id==='rmR'){rmCalc();return}
 if(!t.dataset||!t.dataset.l||t.dataset.f==null)return;const k=t.dataset.l,i=+t.dataset.i,f=+t.dataset.f,lg=S.logs[k]||(S.logs[k]=[]),v=lg[i]||(lg[i]=[null,null,false]),s=norm(t.value);v[f]=s===''?null:s;save()});
document.addEventListener('change',ev=>{const t=ev.target;
 if(t.id==='wkSel'){S.wk=+t.value;if(S.wk===weekOf(day0()))S.wk=0;save();rTrain()}
 else if(t.id==='startD'){if(t.value){S.start=t.value;S.wk=0;save();vHead();toast(L('اتغيّر الـ Start Date','Start date changed'))}}
 else if(t.id==='imp')importData(t)});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){mergeInbox();if(S.tab==='train'||GV)wakeOn();else if(S.tab==='today'&&!$('#sheet')&&!$('#layer'))rToday();else if(S.tab==='daily'&&!$('#sheet'))rDaily()}});

/* ================= start ================= */
applyLang();applyTheme();readCS();
const mq=window.matchMedia?matchMedia('(prefers-color-scheme: dark)'):null;
if(mq){const f=()=>applyTheme();if(mq.addEventListener)mq.addEventListener('change',f);else if(mq.addListener)mq.addListener(f)}
window.addEventListener('resize',()=>ST.forEach(s=>{s.dr=0}));
if(S.wk&&S.wk<=weekOf(day0()))S.wk=0;
try{const qt=new URLSearchParams(location.search).get('tab');if(qt){if(qt==='mob'){S.tab='rout';S.rt='mob'}else if($('#v-'+qt))S.tab=qt;history.replaceState(null,'',location.pathname)}}catch(e){}
show(S.tab||'today');
shareIn();
requestAnimationFrame(frame);
if('serviceWorker' in navigator&&location.protocol!=='file:'){const hadSW=!!navigator.serviceWorker.controller;let rl=false;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadSW&&!rl&&!GV&&!$('#layer')){rl=true;location.reload()}});navigator.serviceWorker.register('sw.js').catch(()=>{});navigator.serviceWorker.addEventListener('message',ev=>{const d=ev.data;if(d==='inbox')mergeInbox();else if(d&&d.tab){if(d.tab==='mob'){S.rt='mob';show('rout')}else if($('#v-'+d.tab))show(d.tab)}})}
if(isStandalone()&&navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});
checkBadges(true);mergeInbox();writeSnap();
