/* ================= install ================= */
let dip=null;
const isStandalone=()=>!!((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true);
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function installCard(){if(isStandalone()||location.protocol==='file:')return'';
 if(dip)return`<div class="card warn"><b>ثبّت التطبيق على موبايلك</b><p>عشان يبقى أيقونة على الشاشة ويشتغل من غير نت.</p><button class="btn" id="inst">Install</button></div>`;
 if(isIOS)return`<div class="card warn"><b>ثبّت التطبيق على موبايلك</b><p>من Safari: دوس على زرار المشاركة، وبعدين «إضافة إلى الشاشة الرئيسية». بعدها افتحه من الأيقونة.</p></div>`;
 return''}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;if(S.tab==='today')rToday()});
window.addEventListener('appinstalled',()=>{dip=null;toast('اتثبت التطبيق');if(S.tab==='today')rToday()});
