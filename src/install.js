/* ================= install ================= */
let dip=null;
const isStandalone=()=>!!((window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true);
const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
function installCard(){if(isStandalone()||location.protocol==='file:')return'';
 if(dip)return`<div class="card hl"><div class="ch"><div><h3>${L('ثبّت التطبيق','Install the app')}</h3><p class="sm mut" style="margin:0">${L('أيقونة على الشاشة ويشتغل من غير نت.','An icon on your home screen that works offline.')}</p></div><button class="btn smb" id="inst">Install</button></div></div>`;
 if(isIOS)return`<div class="card hl"><h3>${L('ثبّت التطبيق','Install the app')}</h3><p class="sm">${L('من Safari: زرار المشاركة، وبعدين «إضافة إلى الشاشة الرئيسية».','In Safari: tap Share, then “Add to Home Screen”.')}</p></div>`;
 return''}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();dip=e;if(S.tab==='today')rToday()});
window.addEventListener('appinstalled',()=>{dip=null;toast(L('اتثبت التطبيق','App installed'));if(S.tab==='today')rToday()});
