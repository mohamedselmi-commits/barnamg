const C='aicoach-v7';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png','./icon-maskable-512.png','./badge-96.png',
 './img/youtube.png','./img/github.png','./img/claude.png','./fonts/plex-arabic-400.woff2','./fonts/plex-arabic-600.woff2','./fonts/plex-arabic-700.woff2','./fonts/plex-latin-400.woff2','./fonts/plex-latin-600.woff2','./fonts/plex-latin-700.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(ASSETS.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);if(u.origin!==location.origin)return;
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{
    const net=fetch(r).then(res=>{if(res&&res.ok&&!u.search){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp))}return res})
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
let LANG='ar';const L=(a,b)=>LANG==='en'?b:a;

async function compose(t){
  const snap=(await kget('snap'))||{},ib=(await kget('inbox'))||{},now=new Date(),d=new Date(now);LANG=snap.lang==='en'?'en':'ar';
  if(t==='night'&&now.getHours()<5)d.setDate(d.getDate()-1);
  const ds=ymd(d),D=(snap.days||{})[ds],W=snap.week||{};
  const o={tag:t,renotify:true,data:{tab:'today'}};
  if(t==='test')return Object.assign(o,{title:L('النوتفكيشن شغالة ✓','Notifications work ✓'),body:L('كده هتوصلك في مواعيدها','You will get them on schedule')});
  if(!D)return Object.assign(o,{title:'AI Coach',body:L('افتح التطبيق مرة عشان النوتفكيشن تعرف خطتك','Open the app once so notifications know your plan')});
  const w=(D.w||0)+(+ib[ds]||0),wt=D.wt||12,wl='Water '+w+'/'+wt,need=w<wt,A=need?[{action:'w1',title:L('+1 كوباية','+1 glass')}]:[];
  const mobDone=D.mob||!!ib['mob:'+ds];
  if(t==='water'){o.data.tab='daily';const ph=now.getHours()<13&&D.ph?L(' · النهارده يوم الصورة 📸',' · Photo day today 📸'):'';
    if(!need)return Object.assign(o,{title:'Water ✓ '+w+'/'+wt,body:L('خلصت مية النهارده، عاش','Water goal done, nice')+ph,silent:!ph,renotify:!!ph});
    return Object.assign(o,{title:wl,body:L('اشرب كوباية دلوقتي · فاضل ','Drink a glass now · ')+(wt-w)+L(' كوبايات',' left')+ph,actions:A})}
  if(t==='day'){let ti,b;
    if(D.t==='gym'){
      if(D.done){ti=L('عاش! خلصت ','Great! Done: ')+(D.nm||'Workout')+' ✓';b=L('متنساش البروتين','Do not forget protein')}
      else if(D.day){ti=(D.nm||'Day '+D.day)+L(' مستنيك',' is waiting');b=L('لسه متمرنتش النهارده · اعمل Readiness Check قبل ما تبدأ','Not trained yet today · do the Readiness check first')}
      else{ti=L('خلصت أيام الجيم بتاعة الأسبوع','This week’s gym days are done');b=L('النهارده Extra أو Recovery لو حابب','Extra or recovery today if you like')}}
    else if(D.t==='fb'){ti=L('النهارده كورة','Football today')+(D.tm?' · '+D.tm:'');b=L('Warm-up الكورة 12–15 دقيقة قبل الماتش','Do the 12–15 minute football warm-up')}
    else if(D.t==='padel'){ti=L('النهارده Padel','Padel today');b=L('سخّن 10 دقايق قبل ما تلعب','Warm up 10 minutes before you play')}
    else if(D.sh&&D.sh.length){ti=L('فاتك Day ','You missed Day ')+D.sh[0]+L(' الأسبوع ده',' this week');b=L('لو فاضي النهارده، خليه يوم جيم','If you are free today, make it a gym day')}
    else{ti=L('يوم راحة','Rest day');b=L('Prehab أو Mobility 10 دقايق ومشي خفيف','Prehab or mobility for 10 minutes and an easy walk')}
    return Object.assign(o,{title:ti,body:b+' · '+wl,actions:A})}
  /* night */
  const parts=[];if(D.t==='gym')parts.push('Workout '+(D.done?'✓':'✗'));parts.push('Mobility '+(mobDone?'✓':'✗'));parts.push(wl);parts.push('Daily '+D.k+'/'+D.n);
  let ti=L('ملخص النهارده','Today’s summary'),b=parts.join(' · ');
  const miss=[];if(!mobDone)miss.push(L('Mobility 10 دقايق','10 min mobility'));if(need)miss.push(L('كوباية أو اتنين مية','a glass or two of water'));
  if(D.t==='gym'&&!D.done)b+=L('\nلو اتمرنت، دوس Finish Workout في التطبيق','\nIf you trained, tap Finish workout in the app');
  if(miss.length)b+=L('\nقبل النوم: ','\nBefore bed: ')+miss.join(L(' و',' and '));
  if(d.getDay()===6&&W.w){ti=L('ملخص الأسبوع','Weekly summary');const dw=W.w0!=null&&W.w1!=null?Math.round((W.w1-W.w0)*10)/10:null;
    b=L('الأسبوع: ','Week: ')+'Workouts '+W.g+'/3 · Mobility '+W.mob+'/'+(W.nd||7)+' · Water '+W.wavg+(dw!=null?' · '+L('الوزن ','Weight ')+(dw>0?'+':'')+dw+' kg':'')+(snap.bk?L('\nمتنساش الـ Backup من الإعدادات','\nRemember to back up in Settings'):'')+L('\nالنهارده: ','\nToday: ')+b}
  const acts=[];if(!mobDone)acts.push({action:'mob',title:L('✓ عملت Mobility','✓ Did mobility')});if(need)acts.push(A[0]);
  return Object.assign(o,{title:ti,body:b,actions:acts.slice(0,2)})}
async function notify(t,extra){const m=Object.assign(await compose(t),extra||{}),title=m.title;delete m.title;m.icon='icon-192.png';m.badge='badge-96.png';m.lang=LANG;m.dir=LANG==='en'?'ltr':'rtl';return self.registration.showNotification(title,m)}

self.addEventListener('push',e=>{let t='night';try{const j=e.data?e.data.json():null;if(j&&j.t)t=j.t}catch(x){}e.waitUntil(notify(t))});
self.addEventListener('notificationclick',e=>{const n=e.notification;n.close();
  if(e.action==='w1'||e.action==='mob'){const tag=n.tag||'water';e.waitUntil((async()=>{const now=new Date();if(tag==='night'&&now.getHours()<5)now.setDate(now.getDate()-1);const ds=ymd(now),ib=(await kget('inbox'))||{};
    if(e.action==='w1')ib[ds]=(+ib[ds]||0)+1;else ib['mob:'+ds]=1;await kset('inbox',ib);
    const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});cs.forEach(c=>c.postMessage('inbox'));
    const m=await compose(tag==='night'?'night':'water');return notify(tag==='night'?'night':'water',{body:L('اتسجلت ✓ · ','Logged ✓ · ')+m.body,silent:true,renotify:false})})());return}
  const tab=(n.data&&n.data.tab)||'today';
  e.waitUntil((async()=>{const cs=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of cs){if('focus' in c){await c.focus();c.postMessage({tab});return}}return self.clients.openWindow('./?tab='+tab)})())});
self.addEventListener('pushsubscriptionchange',e=>{e.waitUntil((async()=>{try{const o=e.oldSubscription&&e.oldSubscription.options;if(o&&o.applicationServerKey){const s=await self.registration.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:o.applicationServerKey});await kset('subChanged',s.toJSON());return}}catch(x){}await kset('subChanged',1)})())});
