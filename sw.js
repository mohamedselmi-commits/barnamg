const C='barnamg-v5';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','./badge-96.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
      .catch(()=>hit||(r.mode==='navigate'?caches.match('./index.html'):Response.error()));
    return hit||net;
  }));
});

/* ===== notifications: the text is written here, on the phone, from what the app saved ===== */
const pad=n=>String(n).padStart(2,'0'),ymd=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
let dbp=null;
const db=()=>dbp||(dbp=new Promise((res,rej)=>{const q=indexedDB.open('barnamg',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}));
async function kget(k){try{const d=await db();return await new Promise(res=>{const q=d.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result);q.onerror=()=>res(undefined)})}catch(e){return undefined}}
async function kset(k,v){try{const d=await db();return await new Promise(res=>{const t=d.transaction('kv','readwrite');t.objectStore('kv').put(v,k);t.oncomplete=()=>res(1);t.onerror=()=>res(0)})}catch(e){return 0}}

async function compose(t){
  const snap=(await kget('snap'))||{},ib=(await kget('inbox'))||{},now=new Date(),d=new Date(now);
  if(t==='night'&&now.getHours()<5)d.setDate(d.getDate()-1);
  const ds=ymd(d),D=(snap.days||{})[ds],W=snap.week||{};
  const o={tag:t,renotify:true,data:{tab:'today'}};
  if(t==='test')return Object.assign(o,{title:'النوتفكيشن شغالة ✓',body:'كده هتوصلك في المواعيد اللي في صفحة More'});
  if(!D)return Object.assign(o,{title:'برنامجي',body:'افتح التطبيق مرة عشان النوتفكيشن تعرف خطتك'});
  const w=(D.w||0)+(+ib[ds]||0),wt=D.wt||12,wl='Water '+w+'/'+wt,need=w<wt,A=need?[{action:'w1',title:'+1 كوباية'}]:[];
  if(t==='water'){o.data.tab='daily';
    if(!need)return Object.assign(o,{title:'Water ✓ '+w+'/'+wt,body:'خلصت مية النهارده، عاش',silent:true,renotify:false});
    return Object.assign(o,{title:wl,body:'اشرب كوباية دلوقتي · فاضل '+(wt-w)+' كوبايات',actions:A})}
  if(t==='day'){let ti,b;
    if(D.t==='gym'){
      if(D.done){ti='عاش! خلصت '+(D.nm||'التمرين')+' ✓';b='متنساش البروتين'}
      else if(D.day){ti=(D.nm||'Day '+D.day)+' مستنيك';b='لسه متمرنتش النهارده · اعمل Readiness Check قبل ما تبدأ'}
      else{ti='خلصت أيام الجيم بتاعة الأسبوع';b='النهارده Extra أو Recovery لو حابب'}}
    else if(D.t==='fb'){ti='النهارده كورة'+(D.tm?' · '+D.tm:'');b='كُل كارب قبل الماتش بساعتين أو تلاتة، وسخّن كويس'}
    else if(D.t==='padel'){ti='النهارده Padel';b='سخّن 10 دقايق قبل ما تلعب'}
    else if(D.sh&&D.sh.length){ti='فاتك Day '+D.sh[0]+' الأسبوع ده';b='لو فاضي النهارده، خليه يوم جيم من صفحة Today'}
    else{ti='يوم راحة';b='Mobility Top 5 ومشي 20–30 دقيقة'}
    return Object.assign(o,{title:ti,body:b+' · '+wl,actions:A})}
  /* night */
  const parts=[];if(D.t==='gym')parts.push('Workout '+(D.done?'✓':'✗'));parts.push('Mobility '+(D.mob?'✓':'✗'));parts.push(wl);parts.push('Daily '+D.k+'/'+D.n);
  let ti='ملخص النهارده',b=parts.join(' · ');
  const miss=[];if(!D.mob)miss.push('Mobility 10 دقايق');if(need)miss.push('كوباية أو اتنين مية');
  if(D.t==='gym'&&!D.done)b+='\nلو اتمرنت، دوس Finish Workout في التطبيق';
  if(miss.length)b+='\nقبل النوم: '+miss.join(' و');
  if(d.getDay()===6&&W.w){ti='ملخص الأسبوع';const dw=W.w0!=null&&W.w1!=null?Math.round((W.w1-W.w0)*10)/10:null;
    b='الأسبوع: Workouts '+W.g+'/3 · Mobility '+W.mob+'/'+(W.nd||7)+' يوم · Water '+W.wavg+' كوباية في اليوم'+(dw!=null?' · الوزن '+(dw>0?'+':'')+dw+' kg':'')+'\nالنهارده: '+b}
  return Object.assign(o,{title:ti,body:b,actions:A})}
async function notify(t,extra){const m=Object.assign(await compose(t),extra||{}),title=m.title;delete m.title;m.icon='icon-192.png';m.badge='badge-96.png';m.lang='ar';m.dir='rtl';return self.registration.showNotification(title,m)}

self.addEventListener('push',e=>{let t='night';try{const j=e.data?e.data.json():null;if(j&&j.t)t=j.t}catch(x){}e.waitUntil(notify(t))});
self.addEventListener('notificationclick',e=>{const n=e.notification;n.close();
  if(e.action==='w1'){e.waitUntil((async()=>{const ds=ymd(new Date()),ib=(await kget('inbox'))||{};ib[ds]=(+ib[ds]||0)+1;await kset('inbox',ib);
    const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});cs.forEach(c=>c.postMessage('inbox'));
    const m=await compose('water');return notify('water',{body:'اتسجلت ✓ · '+m.body,silent:true,renotify:false})})());return}
  const tab=(n.data&&n.data.tab)||'today';
  e.waitUntil((async()=>{const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of cs){if('focus' in c){await c.focus();c.postMessage({tab});return}}return self.clients.openWindow('./?tab='+tab)})())});
self.addEventListener('pushsubscriptionchange',e=>{e.waitUntil((async()=>{try{const o=e.oldSubscription&&e.oldSubscription.options;if(o&&o.applicationServerKey){const s=await self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:o.applicationServerKey});await kset('subChanged',s.toJSON());return}}catch(x){}await kset('subChanged',1)})())});
