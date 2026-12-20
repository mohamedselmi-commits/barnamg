/* ================= voice coach ================= */
const VO={ok:'speechSynthesis' in window,vs:[],warned:0};
function voLoad(){if(!VO.ok)return;try{VO.vs=speechSynthesis.getVoices()||[]}catch(e){VO.vs=[]}}
if(VO.ok){voLoad();try{speechSynthesis.onvoiceschanged=voLoad}catch(e){}}
function say(parts,force){if(!VO.ok||!(S.voice||force))return;try{
 const list=(Array.isArray(parts)?parts:[parts]).map(p=>Array.isArray(p)?p:[p,S.lang]);speechSynthesis.cancel();
 for(const [t,l] of list){if(!t)continue;const u=new SpeechSynthesisUtterance(String(t)),lc=l==='en'?'en':'ar';u.lang=lc==='en'?'en-US':'ar-EG';
  const v=VO.vs.find(x=>x.lang&&x.lang.toLowerCase().indexOf(lc)===0&&/google/i.test(x.name))||VO.vs.find(x=>x.lang&&x.lang.toLowerCase().indexOf(lc)===0);if(v)u.voice=v;u.rate=1;speechSynthesis.speak(u)}}catch(e){}}
const sayN=(ar,en)=>S.lang==='en'?[en,'en']:[ar,'ar'];

/* ================= gym view: one big screen per set ================= */
let GV=null;
function gvQueue(){const P=sessionPlan();if(!P||!P.ex.length)return{P,q:[]};const q=[],done=new Set();
 for(const x of P.ex){if(done.has(x.id))continue;const si=ssInfo(P.dk,x.id),mate=si?P.ex.find(y=>y.id===si.mate):null;
  if(si&&mate&&!done.has(mate.id)){const a=si.pos===0?x:mate,b=si.pos===0?mate:x,n=Math.max(a.sets,b.sets);for(let i=0;i<n;i++){if(i<a.sets)q.push({x:a,i,ss:b.id});if(i<b.sets)q.push({x:b,i,ss:''})}done.add(a.id);done.add(b.id)}
  else{for(let i=0;i<x.sets;i++)q.push({x,i,ss:''});done.add(x.id)}}
 return{P,q}}
const gvDone=it=>{const v=(S.logs[it.x.key]||[])[it.i];return!!(v&&v[2])};
function gvTarget(it){const x=it.x,lg=S.logs[x.key]||[],v=lg[it.i]||[],prev=it.i>0?lg[it.i-1]:null,T=parseReps(x.reps);
 let kg=v[0]!=null&&v[0]!==''?num(v[0]):(prev&&prev[0]?num(prev[0]):(x.sg?x.sg.kg:null)),rp=v[1]!=null&&v[1]!==''?num(v[1]):(prev&&prev[1]?num(prev[1]):(T?T.lo:null));
 return{kg,rp,T}}
function gvOpen(){const Q=gvQueue();if(!Q.q.length){toast(L('مفيش تمارين في الجلسة دي','No exercises in this session'));return}GV={adj:{}};wakeOn();gvRender(true)}
function gvRender(speak){if(!GV)return;const Q=gvQueue(),q=Q.q,idx=q.findIndex(it=>!gvDone(it)),it=idx>=0?q[idx]:null,resting=tmEnd>Date.now();
 const head=`<div class="lh"><button class="ib" id="gvX" aria-label="${L('اقفل','Close')}">${ic('x')}</button><h3>${L('شاشة التمرين','Gym View')}</h3><span class="cap num">${q.filter(gvDone).length}/${q.length}</span><button class="ib${S.voice?' on':''}" id="gvVo" aria-pressed="${!!S.voice}" aria-label="Voice Coach">${ic('speaker')}</button>${S.music?`<button class="ib" id="gvMu" aria-label="${L('المزيكا','Music')}">${musicIcon()}</button>`:''}</div>`;
 if(!it){openLayer(head+`<div class="gv"><div class="gname">${L('خلصت كل المجموعات','All sets done')} ✓</div><p class="gnext">${L('دوس Finish عشان يتسجل التمرين.','Tap Finish to log the workout.')}</p><button class="btn wide gdone" id="gvFin">${L('Finish Workout','Finish workout')}</button></div>`);GV.cur=null;if(speak)say(sayN('عاش! خلصت كل المجموعات','Great job, all sets done'));return}
 const x=it.x,t=gvTarget(it),a=GV.adj[x.key+'#'+it.i]||{},kg=a.kg!=null?a.kg:t.kg,rp=a.rp!=null?a.rp:t.rp,nx=q.slice(idx+1).find(y=>!gvDone(y));GV.cur={it,kg,rp};
 const setTxt=L(`المجموعة ${it.i+1} من ${x.sets}`,`Set ${it.i+1} of ${x.sets}`),nxTxt=nx?`${L('اللي بعده','Next')}: <bdi>${esc(nx.x.V.n)}</bdi> · ${L('مجموعة','set')} ${nx.i+1}`:'';
 let body;
 if(resting)body=`<div class="gv"><div class="gset">${L('راحة','Rest')}</div><div class="gtm" id="gvT">${tmTxt()}</div><div class="gname" style="font-size:22px"><bdi>${esc(x.V.n)}</bdi></div><div class="gset">${setTxt}</div><div class="acts" style="justify-content:center"><button class="btn sec" id="gvP30">+30s</button><button class="btn sec" id="gvSkipR">${L('كفاية راحة','Skip rest')}</button></div></div>`;
 else body=`<div class="gv">${it.ss?`<div class="cap">Superset · ${L('بعده على طول','then straight to')} <bdi>${esc(vari(EX[it.ss]).n)}</bdi></div>`:''}<div class="gname"><bdi>${esc(x.V.n)}</bdi></div><div class="gset">${setTxt}</div>
  <div class="gadj"><div><button data-gva="kg" data-gvd="-1" aria-label="${L('قلّل الوزن','Less weight')}">−</button><span><b class="num">${kg!=null?f1(kg):'—'}</b><small>kg</small></span><button data-gva="kg" data-gvd="1" aria-label="${L('زوّد الوزن','More weight')}">+</button></div><div><button data-gva="rp" data-gvd="-1" aria-label="${L('قلّل العدّات','Fewer reps')}">−</button><span><b class="num">${rp!=null?rp:'—'}</b><small>Reps</small></span><button data-gva="rp" data-gvd="1" aria-label="${L('زوّد العدّات','More reps')}">+</button></div></div>
  ${x.last?`<p class="gnext">${L('المرة اللي فاتت','Last time')}: <bdi>${esc(x.last)}</bdi></p>`:''}<button class="btn okb wide gdone" id="gvDone">${L('خلصت','Done')} ✓</button><div class="acts" style="justify-content:center"><button class="lnk" id="gvSkip">${L('فوّت المجموعة دي','Skip this set')}</button></div></div>`;
 openLayer(head+body+(nxTxt?`<p class="gnext" style="text-align:center;margin:0">${nxTxt}</p>`:''));
 if(speak&&!resting)say([sayN(`${setTxt}`,`${setTxt}`),[x.V.n,'en'],rp?sayN(`${rp} عدّات`,`${rp} reps`):''])}
function gvStep(kind,d){if(!GV||!GV.cur)return;const it=GV.cur.it,k=it.x.key+'#'+it.i,a=GV.adj[k]||(GV.adj[k]={});
 if(kind==='kg'){const inc=it.x.V.inc||2.5;a.kg=Math.max(0,(GV.cur.kg||0)+d*inc)}else a.rp=Math.max(1,(GV.cur.rp||0)+d);gvRender()}
function gvComplete(skip){if(!GV||!GV.cur)return;const {it,kg,rp}=GV.cur,lg=S.logs[it.x.key]||(S.logs[it.x.key]=[]),v=lg[it.i]||(lg[it.i]=[null,null,false]);
 if(skip){v[2]=true;v.skip=1;save();gvRender(true);return}
 if(kg!=null)v[0]=String(f1(kg));if(rp!=null)v[1]=String(rp);v[2]=false;save();
 const r=completeSet(it.x.key,it.i,it.x.id,true);gvRender(!r||!r.rest)}
function gvClose(){GV=null;closeLayer();if(S.tab==='train')rTrain()}
function musicIcon(){return/youtu\.?be/i.test(S.music||'')?'<img src="img/youtube.png" alt="YouTube" style="height:16px;width:auto">':ic('music')}
function openMusic(){if(!S.music){openSettings('music');return}try{window.open(S.music,'_blank','noopener')}catch(e){location.href=S.music}}
