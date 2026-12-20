/* ================= muscle map ================= */
const BODY={
 base:[['c',50,15,10],['r',46,23,8,9,2],['p',[[37,31],[63,31],[67,40],[62,58],[60,91],[40,91],[38,58],[33,40]]],['e',23,93,4,5],['e',77,93,4,5],['p',[[41,88],[59,88],[59,98],[50,105],[41,98]]],['e',41,146,5,4],['e',59,146,5,4],['e',41,166,6,14],['e',59,166,6,14],['e',40,186,6,3.5],['e',60,186,6,3.5]],
 front:[['delt','e',31,42,7,8,1],['chest','p',[[49,36],[37,38],[34,46],[37,54],[44,57],[49,55]],1],['bi','e',27,58,5,10,1],['fore','e',24,79,4.5,11,1],['abs','r',43,58,14,31,4,0],
  ['obl','p',[[41,58],[36.5,64],[36.5,80],[39,88],[42,88]],1],['quad','p',[[42,96],[34,101],[33,118],[36,136],[42,142],[47,138],[48,106]],1],['add','p',[[48,104],[49.5,103],[49.5,124],[46,128]],1],['tib','e',40,166,3.6,12,1]],
 back:[['traps','p',[[50,25],[40,33],[37,40],[50,63],[63,40],[60,33]],0],['rdelt','e',31,42,7,8,1],['lats','p',[[42,44],[34,50],[35,64],[40,76],[47,80],[48,62]],1],['tri','e',27,58,5,10,1],['fore','e',24,79,4.5,11,1],
  ['lowb','r',44,68,12,21,3,0],['glute','e',43,99,7.5,8.5,1],['ham','p',[[36,108],[34,124],[37,138],[42,143],[47,139],[48,110]],1],['calf','e',41,164,5.5,12,1]]};
function shp(s,cls,mir){const m=x=>mir?100-x:x;
 if(s[0]==='c')return`<circle class="${cls}" cx="${s[1]}" cy="${s[2]}" r="${s[3]}"/>`;
 if(s[0]==='e')return`<ellipse class="${cls}" cx="${m(s[1])}" cy="${s[2]}" rx="${s[3]}" ry="${s[4]}"/>`;
 if(s[0]==='r')return`<rect class="${cls}" x="${s[1]}" y="${s[2]}" width="${s[3]}" height="${s[4]}" rx="${s[5]||0}"/>`;
 return`<polygon class="${cls}" points="${s[1].map(p=>m(p[0])+','+p[1]).join(' ')}"/>`}
function bodySVG(P,Sx,heat,lab){P=P||[];Sx=Sx||[];
 const cl=id=>{if(heat){const v=heat[id]||0;return'm'+(v>=10?' h3':v>=5?' h2':v>0?' h1':'')}return'm'+(P.indexOf(id)>=0?' p':Sx.indexOf(id)>=0?' s':'')};
 const side=(list,dx)=>{let g=`<g transform="translate(${dx} 0)">`;for(const b of BODY.base)g+=shp(b,b[0]==='c'?'hd':'bs',false);
  for(const it of list){const s=[it[1]].concat(it.slice(2,-1));g+=shp(s,cl(it[0]),false);if(it[it.length-1])g+=shp(s,cl(it[0]),true)}return g+'</g>'};
 return`<svg class="body" viewBox="0 0 220 194" role="img" aria-label="${esc(lab||'')}">${side(BODY.front,0)}${side(BODY.back,120)}</svg>`}
function musOf(id,sfx){const k=sfx?id+sfx:id;return MUSV[k]||MUS[id]||[[],[]]}
const mName=id=>MUSN[id]?L(MUSN[id][0],MUSN[id][1]):id;
function musText(M){const p=M[0].map(mName).join('، '),s=M[1].map(mName).join('، ');return{p,s}}
