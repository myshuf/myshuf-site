/* Myshuf "Design your own" configurator: sofas and stone tables, live estimate, quote request.
   Framework stage: prices are illustrative and requests are kept on the device (no backend yet). */
(function(){
const I=window.CFG_I18N, Q=new URLSearchParams(location.search);
let lang=I[Q.get('l')]?Q.get('l'):'en';
const T=(k,...a)=>{let s=(I[lang]&&I[lang][k])||I.en[k]||k;a.forEach((v,i)=>{s=s.replace('{'+i+'}',v)});return s;};
const PRICED=false; // no prices yet: shows a dash (Peter, 24 Dec 2026)
const fmt=n=>PRICED?Math.round(n).toLocaleString('en-US'):'—';
const $=id=>document.getElementById(id);

/* ---------- options ---------- */
const STONES=[['white','Bianco Carrara',4400],['calac','Calacatta Gold',7200],['black','Nero Marquina',5600],['trav','Travertine',3600],['terr','Terrazzo',3200],['verde','Verde Guatemala',6600],['rosso','Rosso Levanto',7200],['emper','Emperador Dark',5000]];
const FAB={classic:[['Oat','#d9cfbf'],['Sand','#c8b79c'],['Stone','#a9a39a'],['Fog','#c9ccc9'],['Charcoal','#4a4b4d'],['Navy','#27344a'],['Olive','#6f6d4c'],['Sage','#9aa58e'],['Terracotta','#b26a4a'],['Rust','#8f4a32'],['Blush','#d8b4a6'],['Ivory','#ece6da']],
 linen:[['White','#f1eee7'],['Off-white','#e8e0d1'],['Natural','#cbbfa8'],['Flax','#b9a888']],
 perf:[['Ivory boucle','#efe9de'],['Mushroom','#a8998a'],['Taupe','#8a7d70'],['Slate','#5d636b'],['Forest','#2f4a3c'],['Ink','#1f2b3d'],['Camel','#a9794a'],['Bordeaux','#6a2a33']]};
const LEGC={hidden:'#2a2622',black:'#1d1d1f',oak:'#b98a56',brass:'#b8964f'};
const BASEC={bSteel:'#1d1d1f',bBrass:'#b8964f',bOak:'#b98a56',bStone:null};
const TT={ // table types: shapes, ranges [min,max,default], height
 coffee:{sh:['rect','round','oval','square'],L:[90,180,120],W:[50,100,70],D:[70,130,100],S:[70,120,90],h:40,base:900,lead:'10–14'},
 dining:{sh:['rect','round','oval','square'],L:[140,320,220],W:[80,120,100],D:[100,180,130],S:[100,160,130],h:75,base:1900,lead:'21–28'},
 side:{sh:['round','square','rect','oval'],L:[40,80,60],W:[35,60,45],D:[40,70,55],S:[40,70,50],h:55,base:450,lead:'10–14'},
 console:{sh:['rect','oval'],L:[100,220,150],W:[30,50,40],D:[0,0,0],S:[0,0,0],h:80,base:1100,lead:'14–21'}};

const S={kind:Q.get('t')==='table'?'table':'sofa',shape:'straight',A:240,B:220,C:220,depth:'std',comfort:'fs',fabric:'classic',col:0,legs:'oak',
 ttype:TT[Q.get('tt')]?Q.get('tt'):'coffee',tshape:'rect',L:120,W:70,D:100,stone:STONES.some(s=>s[0]===Q.get('stone'))?Q.get('stone'):'white',edge:'eStraight',base:'bBrass'};
function fitTable(){const t=TT[S.ttype];if(!t.sh.includes(S.tshape))S.tshape=t.sh[0];
 S.L=t[S.tshape==='square'?'S':'L'][2];S.W=t.W[2];S.D=t.D[2];if(S.tshape==='square')S.L=t.S[2];}
fitTable();

/* ---------- pricing (illustrative AED) ---------- */
function sofaPrice(){const run=S.A+(S.shape!=='straight'?S.B:0)+(S.shape==='ucorner'?S.C:0);
 let p=run/100*2600+(S.shape==='lcorner'?900:S.shape==='ucorner'?1800:0);
 p*={oc:1.04,os:1,fc:1.2,fs:1.12}[S.comfort];p*={classic:1,linen:1.18,perf:1.25}[S.fabric];if(S.depth==='deep')p*=1.08;
 p+={hidden:0,black:250,oak:350,brass:550}[S.legs];return Math.round(p/10)*10;}
function dims(){const sh=S.tshape;if(sh==='round')return{a:Math.PI*(S.D/200)**2,per:Math.PI*S.D/100};
 if(sh==='square')return{a:(S.L/100)**2,per:4*S.L/100};
 if(sh==='oval'){const a=S.L/200,b=S.W/200;return{a:Math.PI*a*b,per:Math.PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b)))}}
 return{a:S.L*S.W/1e4,per:2*(S.L+S.W)/100};}
function tablePrice(){const t=TT[S.ttype],st=STONES.find(s=>s[0]===S.stone),d=dims(),big=S.ttype==='dining'?2:1;
 let p=d.a*st[2]+t.base+d.per*{eStraight:0,eBevel:180,eBull:320}[S.edge]+{bSteel:0,bBrass:600,bOak:400,bStone:900}[S.base]*big;
 return Math.max(1200,Math.round(p/10)*10);}
const price=()=>S.kind==='sofa'?sofaPrice():tablePrice();
const seats=()=>Math.max(2,Math.round((S.A+(S.shape!=='straight'?S.B-95:0)+(S.shape==='ucorner'?S.C-95:0))/75));

/* ---------- small svg icons ---------- */
const shapeIco=k=>({straight:'<rect x="10" y="16" width="80" height="22" rx="4"/>',lcorner:'<path d="M10 16h80v38h-22V38H10z"/>',ucorner:'<path d="M10 16h80v38H68V38H32v16H10z"/>',
 rect:'<rect x="14" y="14" width="72" height="30" rx="2"/>',round:'<circle cx="50" cy="29" r="20"/>',oval:'<ellipse cx="50" cy="29" rx="36" ry="17"/>',square:'<rect x="30" y="9" width="40" height="40" rx="2"/>'}[k]);
const svgIco=k=>`<svg viewBox="0 0 100 58" fill="#efe9de" stroke="#8a6630" stroke-width="1.6">${shapeIco(k)}</svg>`;
const texUrl=s=>`/design/tex/${s}.jpg`;

/* ---------- steps ---------- */
function opt(group,key,label,sub,extra,on){return `<button class="opt${on?' on':''}" data-g="${group}" data-k="${key}">${extra||''}<b>${label}</b>${sub?`<small>${sub}</small>`:''}</button>`;}
function rng(key,lbl,min,max){return `<div class="rng"><label for="r_${key}">${lbl}</label><input type="range" id="r_${key}" data-r="${key}" min="${min}" max="${max}" step="5" value="${S[key]}"><div class="num"><input inputmode="numeric" data-n="${key}" value="${S[key]}" aria-label="${lbl}"><span>${T('cm')}</span></div></div>`;}
function step(n,title,val,body){return `<div class="st"><h3><span class="n">${n}</span>${title}<span class="v">${val||''}</span></h3>${body}</div>`;}
function renderSteps(){let h='';
 if(S.kind==='sofa'){
  h+=step(1,T('sShape'),T(S.shape),`<div class="opts c3">${['straight','lcorner','ucorner'].map(k=>opt('shape',k,T(k),'',svgIco(k),S.shape===k)).join('')}</div>`);
  let sz=rng('A',T('lenA'),160,400);if(S.shape!=='straight')sz+=rng('B',T('lenB'),160,360);if(S.shape==='ucorner')sz+=rng('C',T('lenC'),160,360);
  sz+=`<div class="opts" style="margin-top:8px">${opt('depth','std',T('dStd'),'','',S.depth==='std')}${opt('depth','deep',T('dDeep'),'','',S.depth==='deep')}</div><div class="seats" id="seats">${T('seats',seats())}</div>`;
  h+=step(2,T('sSize'),'',sz);
  h+=step(3,T('sComfort'),T(S.comfort),`<div class="opts c2">${['fc','fs','oc','os'].map(k=>opt('comfort',k,T(k),T(k+'D'),'',S.comfort===k)).join('')}</div>`);
  const cl=FAB[S.fabric];
  h+=step(4,T('sFabric'),cl[S.col][0],`<div class="opts">${['classic','linen','perf'].map(k=>opt('fabric',k,T(k),T(k+'D'),'',S.fabric===k)).join('')}</div>
   <div class="sws" style="margin-top:14px">${cl.map((c,i)=>`<button class="sw2${i===S.col?' on':''}" data-col="${i}" title="${c[0]}" aria-label="${c[0]}" style="background:${c[1]}"></button>`).join('')}</div>`);
  h+=step(5,T('sLegs'),T(S.legs),`<div class="opts c4">${['hidden','black','oak','brass'].map(k=>opt('legs',k,T(k),'',`<i style="display:block;width:26px;height:26px;border-radius:50%;background:${LEGC[k]};margin-bottom:4px"></i>`,S.legs===k)).join('')}</div>`);
 } else {
  const t=TT[S.ttype];
  h+=step(1,T('sType'),T(S.ttype),`<div class="opts c4">${['coffee','dining','side','console'].map(k=>opt('ttype',k,T(k),'','',S.ttype===k)).join('')}</div>`);
  h+=step(2,T('sTShape'),T(S.tshape),`<div class="opts c${t.sh.length===4?4:2}">${t.sh.map(k=>opt('tshape',k,T(k),'',svgIco(k),S.tshape===k)).join('')}</div>`);
  let sz='';if(S.tshape==='round')sz=rng('D',T('diam'),t.D[0],t.D[1]);else if(S.tshape==='square')sz=rng('L',T('length'),t.S[0],t.S[1]);else sz=rng('L',T('length'),t.L[0],t.L[1])+rng('W',T('width'),t.W[0],t.W[1]);
  h+=step(3,T('sSize'),'',sz);
  h+=step(4,T('sStone'),STONES.find(s=>s[0]===S.stone)[1],`<div class="stones">${STONES.map(s=>`<button class="stn${S.stone===s[0]?' on':''}" data-stone="${s[0]}"><i style="background-image:url(${texUrl(s[0])})"></i>${s[1]}</button>`).join('')}</div>`);
  h+=step(5,T('sEdge'),T(S.edge),`<div class="opts c3">${['eStraight','eBevel','eBull'].map(k=>opt('edge',k,T(k),'',edgeIco(k),S.edge===k)).join('')}</div>`);
  h+=step(6,T('sBase'),T(S.base),`<div class="opts c4">${['bSteel','bBrass','bOak','bStone'].map(k=>opt('base',k,T(k),'',`<i class="sw" style="${k==='bStone'?`background-image:url(${texUrl(S.stone)})`:`background:${BASEC[k]}`};height:26px"></i>`,S.base===k)).join('')}</div>`);
 }
 $('steps').innerHTML=h;}
function edgeIco(k){const p={eStraight:'M10 20h80v14H10z',eBevel:'M16 20h68l6 6v2l-6 6H16l-6-6v-2z',eBull:'M17 20h66a7 7 0 0 1 0 14H17a7 7 0 0 1 0-14z'}[k];return `<svg viewBox="0 0 100 54" style="height:40px" fill="#e8e2d6" stroke="#8a6630" stroke-width="1.4"><path d="${p}"/></svg>`;}

/* ---------- preview ---------- */
function sofaSVG(){const d=S.depth==='deep'?110:95,bk=22,ar=18,A=S.A,B=S.B,C=S.C,col=FAB[S.fabric][S.col][1];
 const sh=S.shape;let frame=[],back=[],arms=[],seats=[];
 if(sh==='straight'){frame=[[0,0,A,d]];back=[[0,0,A,bk]];arms=[[0,0,ar,d],[A-ar,0,ar,d]];seats=[[ar,bk,A-2*ar,d-bk,'h']];}
 if(sh==='lcorner'){frame=[[0,0,A,d],[A-d,0,d,B]];back=[[0,0,A,bk],[A-bk,0,bk,B]];arms=[[0,0,ar,d],[A-d,B-ar,d,ar]];seats=[[ar,bk,A-bk-ar,d-bk,'h'],[A-d,d,d-bk,B-ar-d,'v']];}
 if(sh==='ucorner'){frame=[[0,0,A,d],[0,0,d,B],[A-d,0,d,C]];back=[[0,0,A,bk],[0,0,bk,B],[A-bk,0,bk,C]];arms=[[0,B-ar,d,ar],[A-d,C-ar,d,ar]];seats=[[bk,bk,A-2*bk,d-bk,'h'],[bk,d,d-bk,B-ar-d,'v'],[A-d,d,d-bk,C-ar-d,'v']];}
 const H=Math.max(d,sh==='straight'?d:Math.max(B,sh==='ucorner'?C:0));const pad=34,eh=70,gap=40;
 const vw=A+pad*2+24,vh=H+pad*2+gap+eh;FS=Math.max(9,vw/34);
 const sh2=c=>shade(col,c);
 let g=`<defs><filter id="sd" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-opacity=".18"/></filter></defs>`;
 g+=`<g transform="translate(${pad+(sh==='ucorner'?12:0)},${pad})"><g filter="url(#sd)">${frame.map(r=>R(r,sh2(-.18),4)).join('')}</g>${back.map(r=>R(r,sh2(-.08),3)).join('')}${arms.map(r=>R(r,sh2(-.12),6)).join('')}`;
 seats.forEach(s=>{const [x,y,w,h,o]=s,len=o==='h'?w:h,n=Math.max(1,Math.round(len/80)),u=len/n;for(let i=0;i<n;i++){const r=o==='h'?[x+i*u+1.5,y+1.5,u-3,h-3]:[x+1.5,y+i*u+1.5,w-3,u-3];g+=R(r,sh2(.06),7)+`<rect x="${r[0]+4}" y="${r[1]+4}" width="${r[2]-8}" height="${r[3]-8}" rx="6" fill="none" stroke="${sh2(.16)}" stroke-width="1"/>`;}});
 // dims
 g+=dim(0,-16,A,-16,`A · ${A} ${T('cm')}`);if(sh==='lcorner')g+=dim(A+16,0,A+16,B,`B · ${B}`,1);if(sh==='ucorner'){g+=dim(-16,0,-16,B,`B · ${B}`,1,1);g+=dim(A+16,0,A+16,C,`C · ${C}`,1);}
 g+='</g>';
 // front elevation
 const ey=pad+H+gap,lg=S.legs==='hidden'?0:14,body=eh-lg-6;
 g+=`<g transform="translate(${pad+(sh==='ucorner'?12:0)},${ey})">${R([0,0,A,body],sh2(-.14),6)}${R([ar,body*.42,A-2*ar,body*.3],sh2(.04),4)}${R([0,6,ar,body-6],sh2(-.2),5)}${R([A-ar,6,ar,body-6],sh2(-.2),5)}`;
 if(lg)[8,A-14].forEach(x=>g+=`<rect x="${x}" y="${body}" width="6" height="${lg}" rx="1.5" fill="${LEGC[S.legs]}"/>`);else g+=`<rect x="10" y="${body}" width="${A-20}" height="5" fill="${LEGC.hidden}" opacity=".6"/>`;
 g+=`<line x1="-20" x2="${A+20}" y1="${eh-6}" y2="${eh-6}" stroke="#d8d1c3"/></g>`;
 return `<svg viewBox="0 0 ${vw} ${vh}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;}
function R(r,f,rx){return `<rect x="${r[0]}" y="${r[1]}" width="${Math.max(0,r[2])}" height="${Math.max(0,r[3])}" rx="${rx||0}" fill="${f}"/>`;}
function dim(x1,y1,x2,y2,t,vert,left){const mx=(x1+x2)/2,my=(y1+y2)/2;const tx=vert?`<text x="${mx+(left?-6:6)}" y="${my}" font-size="${FS}" fill="#8a6630" text-anchor="middle" transform="rotate(${left?-90:90} ${mx+(left?-6:6)} ${my})" font-family="Lato">${t}</text>`:`<text x="${mx}" y="${my-6}" font-size="${FS}" fill="#8a6630" text-anchor="middle" font-family="Lato">${t}</text>`;
 return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#b8a37f" stroke-width="1"/>${tx}`;}
function shade(hex,k){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=c=>Math.round(k<0?c*(1+k):c+(255-c)*k);return `rgb(${f(r)},${f(g)},${f(b)})`;}
function tableSVG(){const t=TT[S.ttype],sh=S.tshape,L=sh==='round'?S.D:S.L,W=sh==='round'?S.D:sh==='square'?S.L:S.W;
 const pad=30,gap=46,eh=t.h*0.9+10,vw=Math.max(L,140)+pad*2+20,ox=(vw-L)/2,vh=W+pad*2+gap+eh;FS=Math.max(7,vw/30);
 const rx=S.edge==='eBull'?Math.min(14,W/6):S.edge==='eBevel'?3:1;
 let g=`<defs><pattern id="tx" patternUnits="userSpaceOnUse" width="${Math.max(L,W)}" height="${Math.max(L,W)}"><image href="${texUrl(S.stone)}" width="${Math.max(L,W)}" height="${Math.max(L,W)}" preserveAspectRatio="xMidYMid slice"/></pattern>
  <filter id="sd" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="5" stdDeviation="6" flood-opacity=".2"/></filter>
  <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><g transform="translate(${ox},${pad})">`;
 const top=(fill,extra)=>sh==='round'?`<circle cx="${L/2}" cy="${W/2}" r="${L/2}" fill="${fill}" ${extra||''}/>`:sh==='oval'?`<ellipse cx="${L/2}" cy="${W/2}" rx="${L/2}" ry="${W/2}" fill="${fill}" ${extra||''}/>`:`<rect width="${L}" height="${W}" rx="${rx}" fill="${fill}" ${extra||''}/>`;
 g+=`<g filter="url(#sd)">${top('url(#tx)')}</g>${top('url(#gl)')}`;
 if(S.edge==='eBevel')g+=sh==='round'||sh==='oval'?`<ellipse cx="${L/2}" cy="${W/2}" rx="${L/2-4}" ry="${W/2-4}" fill="none" stroke="rgba(255,255,255,.55)"/>`:`<rect x="4" y="4" width="${L-8}" height="${W-8}" rx="1" fill="none" stroke="rgba(255,255,255,.55)"/>`;
 if(S.edge==='eBull')g+=top('none','stroke="rgba(0,0,0,.18)" stroke-width="3"');
 g+=dim(0,-14,L,-14,sh==='round'?`Ø ${L} ${T('cm')}`:`${L} ${T('cm')}`);if(sh==='rect'||sh==='oval')g+=dim(L+14,0,L+14,W,`${W}`,1);
 g+='</g>';
 // elevation
 const ey=pad+W+gap,th=S.edge==='eBull'?5:4,hh=t.h*0.9,bc=BASEC[S.base]||'url(#tx)';
 g+=`<g transform="translate(${ox},${ey})"><rect y="0" width="${L}" height="${th}" rx="${S.edge==='eBull'?2.5:S.edge==='eBevel'?1:0}" fill="url(#tx)" stroke="rgba(0,0,0,.15)" stroke-width=".6"/>`;
 if(S.base==='bStone'){const bw=Math.min(L*.4,60);g+=`<path d="M${L/2-bw/2} ${th}h${bw}l-4 ${hh-th}h${-(bw-8)}z" fill="url(#tx)" stroke="rgba(0,0,0,.15)" stroke-width=".6"/>`;}
 else if(sh==='round'&&S.ttype!=='console'){g+=`<rect x="${L/2-3}" y="${th}" width="6" height="${hh-th-3}" fill="${bc}"/><rect x="${L/2-L*.22}" y="${hh-4}" width="${L*.44}" height="4" rx="2" fill="${bc}"/>`;}
 else{const w=S.base==='bOak'?6:3.2,ins=Math.min(10,L*.06);[ins,L-ins-w].forEach(x=>g+=`<rect x="${x}" y="${th}" width="${w}" height="${hh-th}" fill="${bc}"/>`);if(S.base!=='bOak')g+=`<rect x="${ins}" y="${th+3}" width="${L-2*ins}" height="2" fill="${bc}"/>`;}
 g+=`<line x1="-20" x2="${L+20}" y1="${hh}" y2="${hh}" stroke="#d8d1c3"/></g>`;
 return `<svg viewBox="0 0 ${vw} ${vh}" xmlns="http://www.w3.org/2000/svg">${g}</svg>`;}

/* ---------- summary ---------- */
function rows(){if(S.kind==='sofa'){const c=FAB[S.fabric][S.col];return [[T('sShape'),T(S.shape)],[T('sSize'),`A ${S.A}${S.shape!=='straight'?` · B ${S.B}`:''}${S.shape==='ucorner'?` · C ${S.C}`:''} ${T('cm')} · ${T(S.depth==='deep'?'dDeep':'dStd')}`],[T('sComfort'),T(S.comfort)],[T('sFabric'),`${T(S.fabric)} · ${c[0]}`],[T('sLegs'),T(S.legs)]];}
 const sz=S.tshape==='round'?`Ø ${S.D}`:S.tshape==='square'?`${S.L} × ${S.L}`:`${S.L} × ${S.W}`;
 return [[T('sType'),T(S.ttype)],[T('sTShape'),T(S.tshape)],[T('sSize'),`${sz} ${T('cm')}`],[T('sStone'),STONES.find(s=>s[0]===S.stone)[1]],[T('sEdge'),T(S.edge)],[T('sBase'),T(S.base)]];}
let lastP=0;var FS=12;
function update(){const p=price();
 $('pv').innerHTML=S.kind==='sofa'?sofaSVG():tableSVG();
 $('cap').textContent=S.kind==='sofa'?T('tSofa'):T(S.ttype);
 const pt=`${T('aed')} ${fmt(p)}`;$('price').textContent=pt;$('bprice').textContent=pt;
 if(p!==lastP){$('price').classList.add('bump');setTimeout(()=>$('price').classList.remove('bump'),220);lastP=p;}
 $('mo').textContent=!PRICED?'':T('mo',`${T('aed')} ${fmt(p/4)}`);$('bmo').textContent=!PRICED?'':T('mo',`${T('aed')} ${fmt(p/4)}`);
 $('lead').textContent=T('lead',S.kind==='sofa'?'14–21':TT[S.ttype].lead);
 $('sum').innerHTML=rows().map(r=>`<li><span>${r[0]}</span><span>${r[1]}</span></li>`).join('');
 const se=$('seats');if(se)se.textContent=T('seats',seats());}
function full(){renderSteps();update();}

/* ---------- events ---------- */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.g){const g=b.dataset.g,k=b.dataset.k;S[g]=k;if(g==='fabric')S.col=0;if(g==='ttype'){fitTable();}if(g==='tshape'){const t=TT[S.ttype];if(k==='square')S.L=t.S[2];else{S.L=t.L[2];S.W=t.W[2];S.D=t.D[2];}}full();return;}
 if(b.dataset.col){S.col=+b.dataset.col;full();return;}
 if(b.dataset.stone){S.stone=b.dataset.stone;full();return;}
 if(b.hasAttribute('data-q')){openQ('quote');return;}
 if(b.hasAttribute('data-r3')){b.classList.add('busy');import('./render3d.js?v=7ee258ba').then(m=>m.openRender()).catch(err=>{console.error(err);}).finally(()=>b.classList.remove('busy'));return;}
 if(b.id==='samp'){openQ('samples');return;}
});
document.addEventListener('input',e=>{const r=e.target.dataset.r,n=e.target.dataset.n;
 if(r){S[r]=+e.target.value;const ni=document.querySelector(`[data-n="${r}"]`);if(ni)ni.value=S[r];update();}
 if(n){const v=parseInt(e.target.value,10);const ri=document.querySelector(`[data-r="${n}"]`);if(!isNaN(v)&&ri){const c=Math.max(+ri.min,Math.min(+ri.max,v));if(c===v){S[n]=v;ri.value=v;update();}}}});
document.addEventListener('change',e=>{const n=e.target.dataset.n;if(n){const ri=document.querySelector(`[data-r="${n}"]`);const v=Math.max(+ri.min,Math.min(+ri.max,parseInt(e.target.value,10)||+ri.value));S[n]=v;e.target.value=v;ri.value=v;update();}});
$('kSofa').onclick=()=>{S.kind='sofa';setKind();};$('kTable').onclick=()=>{S.kind='table';setKind();};
function setKind(){$('kSofa').classList.toggle('on',S.kind==='sofa');$('kTable').classList.toggle('on',S.kind==='table');syncUrl();full();}

/* ---------- quote sheet ---------- */
const EM=['Dubai','Abu Dhabi','Sharjah','Ajman','Ras Al Khaimah','Fujairah','Umm Al Quwain'];
let mode='quote';
function openQ(m){mode=m;const p=price();
 $('sheet').innerHTML=`<button class="x" id="qx" aria-label="Close">×</button><h2>${m==='samples'?T('samples'):T('quote')}</h2>
 <div class="mini">${rows().map(r=>`${r[0]}: <b>${r[1]}</b>`).join(' · ')}<br>${T('est')}: <b>${T('aed')} ${fmt(p)}</b></div>
 <form class="fm" id="qf" novalidate>
  <label>${T('fName')}<input name="n" autocomplete="name" required></label>
  <label>${T('fPhone')}<input name="p" type="tel" autocomplete="tel" inputmode="tel" required></label>
  <label>${T('fEmail')}<input name="e" type="email" autocomplete="email"></label>
  <label>${T('fEmirate')}<select name="em">${EM.map(x=>`<option>${x}</option>`).join('')}</select></label>
  <label>${T('fNotes')}<textarea name="m"></textarea></label>
  <div class="err" id="qe"></div>
  <button class="btn gold" type="submit" style="flex:none">${T('send')}</button>
  <div class="note">${T('note')}</div>
 </form>`;
 $('ov').classList.add('on');setTimeout(()=>{const i=document.querySelector('#qf input');if(i&&matchMedia('(min-width:901px)').matches)i.focus();},60);
 $('qx').onclick=closeQ;$('qf').onsubmit=send;}
function closeQ(){$('ov').classList.remove('on');}
$('ov').addEventListener('click',e=>{if(e.target.id==='ov')closeQ();});
addEventListener('keydown',e=>{if(e.key==='Escape')closeQ();});
function send(e){e.preventDefault();const f=new FormData(e.target);if(!String(f.get('n')||'').trim()||String(f.get('p')||'').replace(/\D/g,'').length<7){$('qe').textContent=T('req');return;}
 const ref='MY-'+Date.now().toString(36).toUpperCase().slice(-6),p=price();
 const rec={ref,mode,date:new Date().toISOString(),kind:S.kind,design:Object.fromEntries(rows()),estimate:p,name:f.get('n'),phone:f.get('p'),email:f.get('e'),emirate:f.get('em'),notes:f.get('m'),lang};
 try{const k='myshuf_quotes';const a=JSON.parse(localStorage.getItem(k)||'[]');a.push(rec);localStorage.setItem(k,JSON.stringify(a));}catch(_){}
 const txt=`${T('waTxt',ref)}\n${rows().map(r=>`${r[0]}: ${r[1]}`).join('\n')}\n${T('est')}: ${T('aed')} ${fmt(p)}`;
 $('sheet').innerHTML=`<button class="x" id="qx" aria-label="Close">×</button><div class="ok"><div class="tick">✓</div><h2>${T('done')}</h2><p>${T('doneD',`<b>${ref}</b>`)}</p>
  <a class="wa" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(txt)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 14.1c-.2.6-1.3 1.2-1.8 1.2s-1 .2-3.3-.7c-2.8-1.1-4.5-4-4.7-4.2s-1.1-1.5-1.1-2.9 .7-2 1-2.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.2-.3.3-.1.6a8 8 0 0 0 1.5 1.9 7 7 0 0 0 2.1 1.3c.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3s.1.7-.1 1.2z"/></svg>${T('wa')}</a>
  <button class="lnk" id="again">${T('again')}</button><a class="lnk" href="${backUrl()}">${T('back')}</a></div>`;
 $('qx').onclick=closeQ;$('again').onclick=closeQ;}

/* ---------- language ---------- */
function backUrl(){return '../'+(lang!=='en'?'?l='+lang:'');}
function syncUrl(){const u=new URL(location.href);u.searchParams.set('l',lang);u.searchParams.set('t',S.kind);history.replaceState(null,'',u);}
function applyLang(){document.documentElement.lang=lang;document.documentElement.dir=(lang==='ar'||lang==='fa')?'rtl':'ltr';
 document.querySelectorAll('[data-t]').forEach(el=>el.textContent=T(el.dataset.t));$('lang').value=lang;document.title='Myshuf · '+T('title');
 $('back').href=backUrl();$('logo').href=backUrl();syncUrl();full();}
$('lang').onchange=e=>{lang=e.target.value;applyLang();};
$('kSofa').classList.toggle('on',S.kind==='sofa');$('kTable').classList.toggle('on',S.kind==='table');
applyLang();
window.CFG={S,T:(k,...x)=>T(k,...x),lang:()=>lang,FAB,LEGC,BASEC,TT,STONES,texUrl,rows,price,fmt,openQ};
})();
