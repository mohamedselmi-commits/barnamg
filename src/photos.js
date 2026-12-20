/* ================= progress photos (kept on this phone only) ================= */
const PHO={p:null,urls:[],
 db(){if(!this.p)this.p=new Promise((res,rej)=>{try{const q=indexedDB.open('aicoach-photos',1);q.onupgradeneeded=()=>{const s=q.result.createObjectStore('p',{keyPath:'id'});s.createIndex('d','d')};q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});return this.p},
 async tx(mode,fn){const d=await this.db();return new Promise((res,rej)=>{const t=d.transaction('p',mode),st=t.objectStore('p');let out;const r=fn(st);if(r)r.onsuccess=()=>{out=r.result};t.oncomplete=()=>res(out);t.onerror=()=>rej(t.error)})},
 all(){return this.tx('readonly',s=>s.getAll()).then(a=>(a||[]).sort((x,y)=>x.at-y.at)).catch(()=>[])},
 get(id){return this.tx('readonly',s=>s.get(id)).catch(()=>null)},
 put(o){return this.tx('readwrite',s=>s.put(o))},
 del(id){return this.tx('readwrite',s=>s.delete(id))},
 url(b){const u=URL.createObjectURL(b);this.urls.push(u);return u},
 free(){for(const u of this.urls)URL.revokeObjectURL(u);this.urls=[]}};
const phLast=()=>S.ph.last||'';
function phDue(){const l=phLast();if(!l)return true;return ddiff(pd(l),day0())>=3}
function phNext(){const l=phLast();return l?addD(pd(l),3):day0()}
function scaleTo(src,w,h,max,q){const k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.round(w*k);c.height=Math.round(h*k);c.getContext('2d').drawImage(src,0,0,c.width,c.height);return new Promise(res=>c.toBlob(b=>res(b),'image/jpeg',q))}
async function phSave(blob,pose,w,h,srcEl){const th=await scaleTo(srcEl,w,h,300,.72);const d=ymd(day0()),id=d+'-'+pose+'-'+Date.now().toString(36);
 await PHO.put({id,d,pose,at:Date.now(),blob,th,w,h});S.ph.last=d;S.ph.n=(S.ph.n||0)+1;save();
 if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});toast(L('اتحفظت الصورة ✓','Photo saved ✓'));checkBadges()}

/* camera */
const CAM={st:null,fm:'user',pose:'front',tm:10,busy:false};
async function camOpen(pose){CAM.pose=pose||CAM.pose;if(!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia)){phPick();return}
 openLayer(`<div class="lh"><h3>${L('صورة جديدة','New photo')}</h3><button class="ib" id="camX" aria-label="${L('اقفل','Close')}">${ic('x')}</button></div>
 <div class="seg" role="group" aria-label="${L('الوضع','Pose')}"><button data-cpose="front" aria-pressed="${CAM.pose==='front'}">${L('من قدام','Front')}</button><button data-cpose="side" aria-pressed="${CAM.pose==='side'}">${L('من جنب','Side')}</button></div>
 <div class="cam" id="camBox"><video id="camV" playsinline muted autoplay></video><img class="ghost" id="camG" alt="" hidden><div class="cd" id="camCd" hidden></div></div>
 <p class="sm mut" style="margin:0 0 8px">${L('سند الموبايل، واقف في نفس المكان كل مرة. الصورة اللي فاتت باينة شفافة عشان تقف نفس الوقفة.','Prop the phone up and stand in the same spot each time. The last photo shows faintly so you can match the pose.')}</p>
 <div class="row" style="margin-top:0"><button class="btn sec smb" id="camFlip">${ic('refresh')}${L('غيّر الكاميرا','Flip camera')}</button><button class="btn sec smb" id="camTm">${ic('timer')}<span id="camTmL">${CAM.tm?CAM.tm+'s':L('من غير تايمر','No timer')}</span></button></div>
 <div class="row"><button class="btn wide" id="camShot">${ic('camera')}${L('صوّر','Take photo')}</button></div>
 <button class="lnk" id="camPick" style="margin-top:6px">${L('أو اختار صورة من الجاليري','Or pick a photo from the gallery')}</button>`);
 await camStart();camGhost()}
async function camStart(){camStop();try{CAM.st=await navigator.mediaDevices.getUserMedia({video:{facingMode:CAM.fm,width:{ideal:1280},height:{ideal:1920}},audio:false});const v=$('#camV');if(!v)return camStop();v.srcObject=CAM.st;v.classList.toggle('mir',CAM.fm==='user');const g=$('#camG');if(g)g.classList.toggle('mir',CAM.fm==='user');await v.play().catch(()=>{})}
 catch(e){toast(L('مقدرتش أفتح الكاميرا. اسمح بالكاميرا أو اختار من الجاليري','Could not open the camera. Allow it or pick from the gallery'),3500)}}
function camStop(){if(CAM.st){CAM.st.getTracks().forEach(t=>t.stop());CAM.st=null}}
async function camGhost(){const all=await PHO.all(),last=all.filter(p=>p.pose===CAM.pose).pop(),g=$('#camG');if(!g)return;if(last){g.src=PHO.url(last.blob);g.hidden=false}else g.hidden=true}
function camBeep(f){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const a=camBeep.ac||(camBeep.ac=new C()),t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.frequency.value=f||660;o.connect(g);g.connect(a.destination);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.start(t);o.stop(t+.2)}catch(e){}}
async function camShot(){if(CAM.busy)return;const v=$('#camV');if(!v||!v.videoWidth){toast(L('الكاميرا لسه مفتحتش','Camera is not ready yet'));return}CAM.busy=true;const cd=$('#camCd');
 for(let n=CAM.tm;n>0;n--){if(!$('#camV')){CAM.busy=false;return}cd.hidden=false;cd.textContent=n;camBeep(n<=3?880:660);await new Promise(r=>setTimeout(r,1000))}
 if(cd)cd.hidden=true;const w=v.videoWidth,h=v.videoHeight,c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(v,0,0,w,h);camBeep(1200);
 const big=await scaleTo(c,w,h,1280,.86);CAM.busy=false;camStop();
 const u=URL.createObjectURL(big);
 openLayer(`<div class="lh"><h3>${L('الصورة','Photo')}</h3><button class="ib" id="camX" aria-label="${L('اقفل','Close')}">${ic('x')}</button></div><div class="cam" style="background:var(--sunken)"><img src="${u}" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain"></div><div class="row"><button class="btn sec" id="camRe">${L('صوّر تاني','Retake')}</button><button class="btn" id="camOk">${L('احفظ','Save')}</button></div>`);
 CAM.pending={blob:big,c,w,h,u}}
function phPick(){let inp=$('#phFile');if(!inp){inp=document.createElement('input');inp.type='file';inp.accept='image/*';inp.id='phFile';inp.hidden=true;document.body.appendChild(inp);
  inp.addEventListener('change',()=>{const f=inp.files&&inp.files[0];inp.value='';if(!f)return;const img=new Image();img.onload=async()=>{const w=img.naturalWidth,h=img.naturalHeight,big=await scaleTo(img,w,h,1280,.86);await phSave(big,CAM.pose,w,h,img);URL.revokeObjectURL(img.src);closeLayer();if(S.tab==='prog')rProg()};img.src=URL.createObjectURL(f)})}
 inp.click()}

/* gallery + compare */
async function phGallery(){const all=await PHO.all();PHO.free();
 if(!all.length){openSheet(L('صوري','My photos'),`<p class="mut">${L('لسه مفيش صور. صوّر أول صورة من قدام ومن جنب.','No photos yet. Take your first front and side photos.')}</p><button class="btn wide" data-cam="front">${ic('camera')}${L('صوّر دلوقتي','Take a photo')}</button>`);return}
 const by=p=>p.slice().reverse();
 let h=`<div class="seg" role="group"><button data-phv="grid" aria-pressed="true">${L('كل الصور','All photos')}</button><button data-phv="cmp" aria-pressed="false">${L('قارن','Compare')}</button></div><div id="phBody"></div>`;
 openSheet(L('صوري','My photos'),h);phGrid(by(all))}
function phGrid(list){const b=$('#phBody');if(!b)return;b.innerHTML=`<div class="pgrid">${list.map(p=>`<button data-phid="${esc(p.id)}" aria-label="${esc(p.d)}"><img src="${PHO.url(p.th||p.blob)}" alt=""><span>${esc(fmtS(pd(p.d)))} · ${p.pose==='side'?L('جنب','Side'):L('قدام','Front')}</span></button>`).join('')}</div><div class="acts"><button class="btn sec smb" data-cam="front">${ic('camera')}${L('صورة جديدة','New photo')}</button><button class="btn ghost smb" id="phZip">${ic('download')}${L('احفظ كل الصور','Save all photos')}</button></div>`}
async function phCompare(pose){const all=(await PHO.all()).filter(p=>p.pose===pose);const b=$('#phBody');if(!b)return;
 const seg=`<div class="seg sm" role="group"><button data-cmpp="front" aria-pressed="${pose==='front'}">${L('من قدام','Front')}</button><button data-cmpp="side" aria-pressed="${pose==='side'}">${L('من جنب','Side')}</button></div>`;
 if(all.length<2){b.innerHTML=seg+`<p class="mut">${L('محتاج صورتين على الأقل بنفس الوضع.','You need at least two photos in the same pose.')}</p>`;return}
 const last=all[all.length-1],target=addD(pd(last.d),-30);let old=all[0];for(const p of all){if(pd(p.d)<=target)old=p}if(old===last)old=all[0];
 b.innerHTML=seg+`<div class="cmp"><figure><img src="${PHO.url(old.blob)}" alt=""><figcaption>${esc(fmtS(pd(old.d)))}</figcaption></figure><figure><img src="${PHO.url(last.blob)}" alt=""><figcaption>${esc(fmtS(pd(last.d)))}</figcaption></figure></div><p class="sm mut">${L('بيقارن آخر صورة بصورة من حوالي شهر، لأن الفرق في 3 أيام صغير.','Compares the latest photo with one from about a month earlier, since 3 days show little change.')} ${ddiff(pd(old.d),pd(last.d))} ${L('يوم بينهم','days apart')}.</p>`}
async function phView(id){const p=await PHO.get(id);if(!p)return;openSheet(fmt(pd(p.d)),`<img src="${PHO.url(p.blob)}" alt="" style="width:100%;border-radius:14px;display:block"><div class="row"><button class="btn sec" data-phshare="${esc(id)}">${ic('download')}${L('احفظ في الجاليري','Save to gallery')}</button><button class="btn ghost" data-phdel="${esc(id)}">${L('امسح','Delete')}</button></div>`)}
async function phZip(){const all=await PHO.all();if(!all.length)return;toast(L('بجهّز الملف…','Preparing the file…'));const files=[];for(const p of all)files.push({name:p.id+'.jpg',data:new Uint8Array(await p.blob.arrayBuffer())});giveFile(zipBlob(files),'ai-coach-photos-'+ymd(new Date())+'.zip',L('اتحفظت الصور','Photos saved'))}
