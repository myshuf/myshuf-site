(()=>{
const D=window.D,G=window.G,CAR=window.CAR,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],by=Object.fromEntries(D.map(p=>[p.i,p]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem('mo_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('mo_'+k,JSON.stringify(v))}catch(e){}}};
const LN={en:'English',ar:'العربية',ru:'Русский',de:'Deutsch',fr:'Français',it:'Italiano',zh:'中文',hi:'हिन्दी',fa:'فارسی'};
let lang=store.get('lang','en');if(!LN[lang])lang='en';
let X={},saved=store.get('saved',[]).filter(i=>by[i]),want=Object.fromEntries(Object.entries(store.get('want',{})).filter(([i,q])=>by[i]&&q>0)),seen=store.get('seen',[]).filter(i=>by[i]),raf=0;
const rtl=()=>lang==='ar'||lang==='fa',T=(a,b)=>{if(lang==='ar')return b;if(lang==='en')return a;if(X[a])return X[a];const n=/No\. (\d+)/.exec(a),k=n&&a.replace(n[1],'{n}');return k&&X[k]?X[k].replace('{n}',n[1]):a},tr=(v,i=0)=>T(v[i],v[i+1]),name=p=>lang==='ar'||lang==='fa'&&p.m?p.n[1]:p.n[0],esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* id: EN, AR, short EN, short AR, line EN, line AR, cover item */
const C={
watches:['Watches & Jewelry','الساعات والمجوهرات','Watches & Jewelry','ساعات ومجوهرات','Swiss, German and Japanese watches, diamonds and gold.','ساعات سويسرية وألمانية ويابانية وألماس وذهب.','chaumet'],
apparel:['Apparel','الأزياء والحقائب','Apparel','أزياء وحقائب','Bags, luggage and sunglasses.','حقائب يد وحقائب سفر ونظارات شمسية.','dolce-and-gabbana'],
beauty:['Perfume & Beauty','العطور والجمال','Perfume & Beauty','عطور وجمال','Oud, eau de parfum, skincare and make-up.','عود وعطور وعناية بالبشرة ومكياج.','afnan'],
furniture:['Furniture & Home','الأثاث والمنزل','Furniture & Home','أثاث ومنزل','Curved sofas, tables, beds and chairs.','كنب منحنٍ وطاولات وأسرّة وكراسي.','q004'],
stone:['Stone Furniture','الأثاث الحجري','Stone Furniture','أثاث حجري','Marble and travertine tables, consoles and side tables.','طاولات وكونسولات من الرخام والترافرتين.','stone-hasa'],
rugs:['Rugs','السجاد','Rugs','سجاد','Persian, Moroccan, natural and sculpted, from brands and by Myshuf.','سجاد فارسي ومغربي وطبيعي ومنحوت، من علامات عالمية ومن ميشوف.','rug-shiraz'],
kitchen:['Kitchen & Home Appliances','المطبخ والأجهزة المنزلية','Kitchen','مطبخ وأجهزة','Fridges, cookers, ice makers and tableware.','ثلاجات وطباخات وصانعات ثلج وأطقم مائدة.','bompani'],
outdoors:['Outdoors','الخارج والمناخ والمسابح','Outdoors','خارجي ومسابح','Climate, water, pools and garden living.','التكييف والمياه والمسابح وجلسات الحديقة.','k180'],
grills:['Outdoor Grills & Power','الشواء والطاقة','Grills & Power','شواء وطاقة','Grills, pizza ovens, power stations and solar.','شوايات وأفران بيتزا ومحطات طاقة وألواح شمسية.','fornetto'],
marine:['Marine & Water Sports','البحر والرياضات المائية','Marine & Water','بحر ورياضات','Yachts, inflatables, boards and underwater scooters.','يخوت وقوارب وألواح وسكوترات بحرية.','azimut'],
emobility:['E-Mobility & Bikes','التنقل الكهربائي والدراجات','E-Mobility & Bikes','تنقل ودراجات','E-bikes, road bikes, scooters and electric motorcycles.','دراجات كهربائية ودراجات طريق وسكوترات ودراجات نارية.','ultraviolette'],
fitness:['Fitness & Recovery','اللياقة والاستشفاء','Fitness & Recovery','لياقة واستشفاء','Saunas, cold plunges, reformers and home gyms.','ساونا وأحواض باردة وريفورمر وأندية منزلية.','jaquar'],
av:['Audio, Video & Gaming','الصوت والصورة والألعاب','Audio & Gaming','صوت وألعاب','Speakers, projectors, gaming PCs and racing rigs.','سماعات وأجهزة عرض وحواسيب ألعاب ومنصات سباق.','infiniarc'],
gadgets:['Wearables & Gadgets','الأجهزة القابلة للارتداء','Wearables & Gadgets','أجهزة ذكية','Smart rings, health bands and satellite phones.','خواتم ذكية وأساور صحية وهواتف فضائية.','oura'],
smarthome:['Cleaning & Smart Home','التنظيف والمنزل الذكي','Smart Home','تنظيف ومنزل ذكي','Robot vacuums, smart locks, cameras and laundry.','مكانس روبوتية وأقفال ذكية وكاميرات وغسالات.','u-tec'],
robotics:['Robotics','الروبوتات','Robotics','روبوتات','Robots that clean, mow, keep watch and keep company.','روبوتات تنظّف وتقص العشب وتراقب المنزل وترافقك.','robodog'],
offgrid:['Off-Grid Living','حياة مكتفية','Off-Grid Living','حياة مكتفية','Your own sunshine, fresh water and cool air, whatever the day brings.','شمسك وماؤك العذب وهواؤك البارد، مهما حمل اليوم.','jackery-gazebo'],
print3d:['3D Printing','الطباعة ثلاثية الأبعاد','3D Printing','طباعة ثلاثية الأبعاد','Multi-color, large and child-friendly printers.','طابعات متعددة الألوان وكبيرة وأخرى مناسبة للأطفال.','bambu-a2l'],
toys:['Heirloom Toys','ألعاب تُورَّث','Heirloom Toys','ألعاب تُورَّث','Wooden, painted and built to be handed down.','ألعاب خشبية وملوّنة صُنعت لتُورَّث.','toy-car'],
gifts:['The Gifting Suite','جناح الهدايا','The Gifting Suite','جناح الهدايا','Presents people remember, chosen from every collection.','هدايا لا تُنسى، مختارة من كل المجموعات.','hermes']};
const OR={'United States':'الولايات المتحدة',China:'الصين',India:'الهند',Italy:'إيطاليا',UAE:'الإمارات','Saudi Arabia':'السعودية',France:'فرنسا',Switzerland:'سويسرا','United Kingdom':'المملكة المتحدة',Japan:'اليابان',Germany:'ألمانيا',Australia:'أستراليا',Spain:'إسبانيا','South Korea':'كوريا الجنوبية',Denmark:'الدنمارك',Taiwan:'تايوان',Sweden:'السويد',Poland:'بولندا',Kuwait:'الكويت','Hong Kong':'هونغ كونغ',Ukraine:'أوكرانيا',Turkey:'تركيا',Thailand:'تايلاند','Sri Lanka':'سريلانكا','South Africa':'جنوب أفريقيا',Singapore:'سنغافورة',Qatar:'قطر',Philippines:'الفلبين',Pakistan:'باكستان',Oman:'عُمان',Norway:'النرويج',Netherlands:'هولندا',Malaysia:'ماليزيا',Lebanon:'لبنان',Israel:'إسرائيل',Indonesia:'إندونيسيا',Ghana:'غانا',Finland:'فنلندا',Canada:'كندا',Belgium:'بلجيكا',Bahrain:'البحرين',Austria:'النمسا'};
const CC={"United States":"US","China":"CN","India":"IN","Italy":"IT","UAE":"AE","Saudi Arabia":"SA","France":"FR","Switzerland":"CH","United Kingdom":"GB","Japan":"JP","Germany":"DE","Australia":"AU","Spain":"ES","South Korea":"KR","Denmark":"DK","Taiwan":"TW","Sweden":"SE","Poland":"PL","Kuwait":"KW","Hong Kong":"HK","Ukraine":"UA","Turkey":"TR","Thailand":"TH","Sri Lanka":"LK","South Africa":"ZA","Singapore":"SG","Qatar":"QA","Philippines":"PH","Pakistan":"PK","Oman":"OM","Norway":"NO","Netherlands":"NL","Malaysia":"MY","Lebanon":"LB","Israel":"IL","Indonesia":"ID","Ghana":"GH","Finland":"FI","Canada":"CA","Belgium":"BE","Bahrain":"BH","Austria":"AT"},land=o=>{if(lang==='en')return o;if(lang==='ar')return OR[o];try{return new Intl.DisplayNames([lang],{type:'region',style:'short'}).of(CC[o])}catch(e){return o}};
const S={1:['Proven seller: this style already sells at volume in shops today.','مبيعات مثبتة: يُباع هذا الطراز اليوم بكميات كبيرة.'],2:['Rising demand: searches, orders or market size are climbing.','طلب متزايد: البحث أو الطلبات أو حجم السوق في ارتفاع.'],3:['Early trend: people are talking about it, sales are still small.','اتجاه مبكر: الناس يتحدثون عنه والمبيعات لا تزال محدودة.']};
const I={globe:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c5 5.5 5 12.500 0 18M12 3c-5 5.500-5 12.500 0 18',mark:'M6 3.5h12v17l-6-4.6-6 4.6z',find:'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM20 20l-4.8-4.8',list:'M5 8h14l-1 12H6zM9 8V6.5a3 3 0 0 1 6 0V8',home:'M4 11l8-7 8 7v9h-5.5v-6h-5v6H4z',grid:'M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z',x:'M5 5l14 14M19 5L5 19',l:'M15 5l-7 7 7 7',r:'M9 5l7 7-7 7',pause:'M9 5v14M15 5v14',play:'M7 4.5v15l12-7.5z',sort:'M4 7h16M7 12h10M10 17h4'};
const ic=k=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[k]}"/></svg>`;
const nm=p=>esc(name(p)),ty=p=>esc(p.t?tr(p.t):tr(G[p.g])),sub=p=>esc(p.t?tr(p.t):tr(p.k)),im=(p,b)=>p.im[0]+(b?'.webp':'-s.webp');
const inC=c=>D.filter(p=>p.c.includes(c));
const sv=p=>`<button class="sv" data-save="${p.i}" aria-pressed="${saved.includes(p.i)}" aria-label="${T('Save','حفظ')} ${nm(p)}">${ic('mark')}</button>`;
const card=p=>`<article class="card"><a href="#/p/${p.i}"><div class="im"><img src="${im(p)}" alt="${ty(p)}" loading="lazy" width="560" height="560"></div><h3>${nm(p)}</h3><p>${sub(p)}</p></a>${sv(p)}</article>`;
const rail=a=>`<div class="rail" tabindex="0">${a.map(card).join('')}</div>`;
/* what each category opens with */
const DEP={style:['Style','أناقة',['watches','apparel','beauty','gifts']],home:['Home','المنزل',['furniture','stone','rugs','kitchen','smarthome','offgrid']],active:['Active Life','حياة نشطة',['outdoors','grills','marine','emobility','fitness']],play:['Tech & Play','تقنية ولعب',['av','gadgets','robotics','print3d','toys']]};
let dep='active';
const LEAD=Object.fromEntries(Object.entries({
watches:'chaumet hublot cartier graff audemars-piguet mouawad jaeger-lecoultre al-fardan',
apparel:'hermes rimowa jacques-marie-mage bottega-veneta tumi goyard fendi gentle-monster',
beauty:'amouage al-majed-oud omnilux afnan al-qurashi dermapen lattafa bogenia',
furniture:'q004 c182 c1353 minotti k002 k060 q034 c778 k044 kettal',
stone:'stone-hasa stone-sadaf k204 stone-wahat k045 stone-athafi c1105 stone-sakhra k044 c1440 stone-amood c1094 k019',
rugs:'rug-shiraz rug-kathban the-rug-company rug-saaf rug-ghuroob rug-atlas cc-tapis rug-neel jaipur-rugs rug-naseej missoni-home rug-amwaj',
kitchen:'antarctic-star bompani national-luna villeroy-and-boch nutricook elica hitachi zojirushi',
outdoors:'k188 hottub5 k180 smartpool k215 hc20 k158 k185 coverstar iqair',
grills:'pizza ecoflow k192 fornetto firetable biolite k194 waaree green-mountain-grills firman',
marine:'azimut waydoo seabob highfield starboard sbt airis mercury-marine',
emobility:'stark-future roadbike ultraviolette super-soco cybervelo niu colnago blix kaabo gravelbike',
fitness:'hs18x364 lumi hottub5 health-mate osim redlight merrithew golfzon hc20 hyper hs17x358 bullpadel',
av:'infiniarc rega xgimi omp gleim valve devialet insta360 pxn trak-racer',
gadgets:'oura whoop inmarsat remarkable fossil beurer blackview',
smarthome:'ecovacs vacdock u-tec shark hikvision comac zkteco fmart',
robotics:'robodog humanoid vacdock deskbot smartpool patrol mower fluffy ecovacs litter',
offgrid:'jackery-gazebo ma-hawa ecoflow-ultra-x vital-lyfe-access gardyn-home ecoflow-wave-3 starlink aquaria-hydropack gosun-sport anker-solix-e10 luci-charge-360 goal-zero-nomad-20',
print3d:'bambu-a2l snapmaker-u1 creality-k2-plus anycubic-kobra-x aoseed-x-maker-joy',
toys:'toy-car toy-horse toy-kitchen toy-railway toy-piano toy-rainbow toy-house toy-tent toy-bike',
gifts:'cartier rega amouage oura montblanc hermes toy-horse mouawad rimowa remarkable'}).map(([k,v])=>[k,v.split(' ').filter(i=>by[i]&&by[i].c.includes(k))]));
const DULL=new Set(['officechair','desk','storage','mattress']);
/* own and brand pieces alternate, types spread, so a page never opens with ten of the same thing */
const mix=a=>{const q={};a.forEach(p=>(q[p.g]??=[]).push(p));const k=Object.values(q),o=[];for(let n=0;o.length<a.length;n++)k.forEach(v=>v[n]&&o.push(v[n]));return o};
Object.keys(LEAD).forEach(k=>{const L=LEAD[k],have=new Set(L.map(i=>by[i].g));for(const pass of[1,0])for(const p of mix(inC(k)))if(L.length<12&&!L.includes(p.i)&&!DULL.has(p.g)&&(!pass||!have.has(p.g))){L.push(p.i);have.add(p.g)}});
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2200)};
const nWant=()=>Object.values(want).reduce((a,b)=>a+b,0);

function chrome(cur,tab){
 document.documentElement.lang=lang;document.documentElement.dir=(rtl()?'rtl':'ltr');
 $('.skip').textContent=T('Skip to Content','انتقل إلى المحتوى');
 $('#top').innerHTML=`<a class="logo" href="#/"><img src="../img/myshuf-wordmark-dark.png" alt="${T('Myshuf Original, Home','ميشوف أوريجينال، الرئيسية')}" width="110" height="44"></a><button class="sb" data-open="find">${ic('find')}${T('Search Brands and Products','ابحث عن علامة أو منتج')}</button><div class="tools"><a class="hs" href="#/brands">${T('Brands','العلامات')}</a><a class="hs" href="#/saved">${ic('mark')}${T('Saved','المحفوظات')}<span class="n" data-n="s"></span></a><a class="hs" href="#/list">${ic('list')}${T('My List','قائمتي')}<span class="n" data-n="w"></span></a><button class="lg" data-open="lang" aria-label="${T('Language','اللغة')}: ${LN[lang]}">${ic('globe')}<span>${LN[lang]}</span></button></div>`;
 $('#cats').setAttribute('aria-label',T('Categories','الفئات'));
 if(cur)dep=Object.keys(DEP).find(d=>DEP[d][2].includes(cur));bar(cur);
 const t=(k,h,i,x,n)=>`<${h?'a href="'+h+'"':'button data-open="'+k+'"'} ${tab===k?'aria-current="page"':''}>${ic(i)}<span>${x}</span>${n?`<span class="n" data-n="${n}"></span>`:''}</${h?'a':'button'}>`;
 $('#tabs').setAttribute('aria-label',T('Shortcuts','اختصارات'));
 $('#tabs').innerHTML=t('home','#/','home',T('Home','الرئيسية'))+t('menu','','grid',T('Categories','الفئات'))+t('find','','find',T('Search','بحث'))+t('saved','#/saved','mark',T('Saved','المحفوظات'),'s')+t('list','#/list','list',T('My List','قائمتي'),'w');
 $('#menu').setAttribute('aria-label',T('Categories','الفئات'));
 $('#menu').innerHTML=`<div class="dh"><h2>${T('Categories','الفئات')}</h2><button class="x" data-close aria-label="${T('Close','إغلاق')}">${ic('x')}</button></div><div class="ml">${Object.keys(C).map(k=>`<a class="tile" href="#/c/${k}"><div class="im"><img src="${im(by[C[k][6]])}" alt="" loading="lazy"></div><h3>${tr(C[k])}</h3></a>`).join('')}<a class="all" href="#/brands">${T('Brands A to Z','العلامات من A إلى Z')}</a></div>`;
 $('#foot').innerHTML=`<img src="../img/myshuf-wordmark-gold.png" alt="Myshuf" width="130" height="52" style="width:max-content"><p class="tag">${T('Your environment should inspire you.','بيئتك يجب أن تُلهمك.')}</p><nav aria-label="${T('Footer','التذييل')}">${Object.keys(C).map(k=>`<a href="#/c/${k}">${tr(C[k])}</a>`).join('')}<a href="#/brands">${T('Brands A to Z','العلامات من A إلى Z')}</a><a href="#/credits">${T('Picture Credits','مصادر الصور')}</a></nav><small>${T('This is a preview of the range we plan to carry. Nothing is on sale yet. Brand names belong to their owners. Myshuf is not affiliated with them and is not presented as their authorised seller. Pictures marked as samples show the type of product, not the exact item.','هذا عرض أولي للمجموعة التي نخطط لتقديمها، ولا شيء معروض للبيع بعد. أسماء العلامات ملك لأصحابها، وميشوف غير مرتبطة بهم ولا تقدم نفسها كبائع معتمد لهم. الصور الموضحة كنماذج تُظهر نوع المنتج وليس القطعة نفسها.')}</small>`;
 counts();const a=LOOK===3&&$('#cats [aria-current]');if(a){const c=$('#dp'),r=a.getBoundingClientRect(),q=c.getBoundingClientRect();c.scrollLeft+=r.left-q.left-(q.width-r.width)/2}
}
const pn=d=>d==='home'&&X['#home']||tr(DEP[d]);
/* preview only: three menu looks */
const LOOK=Math.min(3,Math.max(1,+new URLSearchParams(location.search).get('look')||1));document.documentElement.dataset.look=LOOK;
let open=0,curC='';
const pic=k=>`<img src="${im(by[C[k][6]])}" alt="" width="560" height="560">`,own=()=>Object.keys(DEP).find(d=>DEP[d][2].includes(curC));
const kid=(k,i)=>`<a href="#/c/${k}" ${curC===k?'aria-current="page"':''}>${pic(k)}<span>${tr(C[k],i)}</span></a>`;
const chev='<svg class="i ch" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9.500l6 6 6-6"/></svg>';
function bar(cur){
 if(cur!==undefined)curC=cur||'';const K=Object.keys(DEP),n=$('#cats');
 if(LOOK===1)n.innerHTML=`<div class="a-row">${K.map(d=>`<button id="d-${d}" data-dep="${d}" aria-expanded="${!!open&&d===dep}" aria-controls="dp" ${own()===d?'data-here':''}>${pn(d)}${chev}</button>`).join('')}</div>${open?`<div class="a-pan" id="dp" role="group" aria-labelledby="d-${dep}" style="--n:${DEP[dep][2].length}">${DEP[dep][2].map(k=>kid(k,0)).join('')}</div>`:''}`;
 if(LOOK===2){n.innerHTML=`<div class="b-row">${K.map(d=>d===dep?`<div class="b-on"><button id="d-${d}" data-dep="${d}" aria-expanded="true">${pn(d)}</button><div id="dp" class="b-kids" role="group" aria-labelledby="d-${d}">${DEP[d][2].map(k=>kid(k,2)).join('')}</div></div>`:`<button id="d-${d}" data-dep="${d}" aria-expanded="false">${pn(d)}</button>`).join('')}</div>`;
  const r=$('.b-row');r.classList.toggle('stk',innerWidth<1000||r.scrollWidth>r.clientWidth+1);const o=$('.b-on').getBoundingClientRect(),q=r.getBoundingClientRect();if(0)r.scrollLeft+=rtl()?o.right-q.right+16:o.left-q.left-16}
 if(LOOK===3){const h=$('.c-row')?.scrollLeft;n.innerHTML=`<div class="c-row" id="dp">${K.map(d=>`<section class="c-g" style="--n:${DEP[d][2].length}" ${own()===d?'data-here':''}><h2 id="d-${d}">${pn(d)}</h2><div role="group" aria-labelledby="d-${d}">${DEP[d][2].map(k=>kid(k,2)).join('')}</div></section>`).join('')}</div>`;if(h)$('.c-row').scrollLeft=h}
 if(!$('#sw')){document.body.insertAdjacentHTML('beforeend','<nav id="sw" aria-label="Menu looks"></nav>')}
 $('#sw').innerHTML=[1,2,3].map(i=>`<a href="?look=${i}${location.hash}" ${i===LOOK?'aria-current="true"':''}>Look ${i}</a>`).join('');
}
const shut=()=>{if(LOOK===1&&open){open=0;bar()}};
const pick=(d,tog)=>{if(LOOK===3)return;const f=document.activeElement?.dataset?.dep;if(LOOK===1){if(open&&d===dep){if(!tog)return;open=0}else open=1}else if(d===dep)return;dep=d;bar();if(f)$('#d-'+d).focus({preventScroll:true})};
let ht,lt,ho=0;$('#cats').addEventListener('pointerover',e=>{if(e.pointerType!=='mouse'||LOOK===2)return;clearTimeout(ht);clearTimeout(lt);const b=e.target.closest('[data-dep]');if(b)ht=setTimeout(()=>{ho=Date.now();pick(b.dataset.dep)},LOOK===1?130:220)});
$('#cats').addEventListener('pointerleave',e=>{if(e.pointerType!=='mouse')return;clearTimeout(ht);lt=setTimeout(shut,280)});
addEventListener('click',e=>{if(!e.target.closest('#cats'))shut()});addEventListener('hashchange',()=>{open=0});
$('#cats').addEventListener('keydown',e=>{if(e.key==='Escape'){const d=dep;shut();$('#d-'+d)?.focus();return}const k=Object.keys(DEP),b=e.target.closest('[data-dep]');if(!b||!/^Arrow(Left|Right)$/.test(e.key))return;const n=k[(k.indexOf(b.dataset.dep)+((e.key==='ArrowRight')!==rtl()?1:3))%4];if(LOOK===1&&!open)$('#d-'+n).focus();else pick(n)});
function counts(){$$('[data-n=s]').forEach(e=>e.textContent=saved.length||'');$$('[data-n=w]').forEach(e=>e.textContent=nWant()||'')}
const lead=k=>LEAD[k].map(i=>by[i]);
const card1=(k,p,x,n)=>`<article class="card"${x?' aria-hidden="true"':''}><a href="#/p/${p.i}"${x?' tabindex="-1"':''} draggable="false"><div class="im"><img src="${im(p)}" alt="${x?'':ty(p)}" ${n?'loading="lazy"':''} width="560" height="560" draggable="false"></div><h3>${nm(p)}</h3><p>${ty(p)}</p></a>${x?sv(p).replace('<button','<button tabindex="-1"'):sv(p)}</article>`;
function home(){
 let n=-1;const row=k=>{n++;const a=lead(k),one=p=>card1(k,p,0,n);
  return `<section class="sec${n?'':' first'}"><div class="sh"><div><h2>${tr(C[k])}</h2><p>${tr(C[k],4)}</p></div><a class="all" href="#/c/${k}">${T('See the Collection','شاهد المجموعة')}</a></div><div class="run" data-len="${a.length}" tabindex="0" role="region" data-k="${k}" aria-label="${tr(C[k])}">${a.map(p=>one(p)).join('')}</div><div class="cap">${n?'':`<span>${T('Some pictures are samples or our own illustrations.','بعض الصور نماذج أو رسومات من إعدادنا.')}</span>`}<button data-step="-1" aria-label="${T('Previous','السابق')}">${ic(rtl()?'r':'l')}</button><button class="pz"></button><button data-step="1" aria-label="${T('Next','التالي')}">${ic(rtl()?'l':'r')}</button></div></section>`};
 $('#main').innerHTML=`<h1 class="vh">${T('Only the pieces people are asking for.','فقط القطع التي يطلبها الناس.')}</h1>${ROWS.map(([d,ks])=>`<div class="grp"><p class="gl"><span>${pn(d)}</span></p>${ks.map(row).join('')}</div>`).join('')}
 ${seen.length>1?`<section class="sec"><div class="sh"><h2>${T('Recently Viewed','شاهدتها مؤخراً')}</h2></div>${rail(seen.slice(0,10).map(i=>by[i]))}</section>`:''}`;
 const twin=r=>{if(r.children.length>+r.dataset.len)return;r.insertAdjacentHTML('beforeend',lead(r.dataset.k).map(p=>card1(r.dataset.k,p,1)).join('').repeat(Math.max(1,Math.ceil(r.clientWidth*1.3/(r.scrollWidth||1)))))};
 const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){twin(x.target);io.unobserve(x.target)}}),{rootMargin:'900px 0px'});$$('.run').forEach(r=>io.observe(r));
 drift();
}
/* every home row loops; only the row nearest the middle of the screen moves by itself */
function drift(){
 const still=matchMedia('(prefers-reduced-motion:reduce)').matches,g=rtl()?-1:1;let on=!still,last=0;
 const R=$$('.run').map(r=>{const o={r,x:0,hold:true},n=+r.dataset.len,sec=r.parentNode;o.tm=setTimeout(()=>o.hold=false,2500);
  o.span=()=>r.children[n]?Math.abs(r.children[n].offsetLeft-r.children[0].offsetLeft):1e9;
  const free=()=>{clearTimeout(o.tm);o.tm=setTimeout(()=>o.hold=false,1400)},stop=()=>{clearTimeout(o.tm);o.hold=true};
  r.onpointerenter=r.onfocusin=r.ontouchstart=stop;r.onpointerleave=r.onfocusout=r.ontouchend=r.ontouchcancel=free;
  sec.querySelectorAll('[data-step]').forEach(e=>e.onclick=()=>{stop();const w=Math.abs(r.children[1].offsetLeft-r.children[0].offsetLeft),d=+e.dataset.step*w*Math.max(1,Math.floor(r.clientWidth/w)-1),p=r.scrollLeft*g,h=o.span();if(d<0&&p+d<0)r.scrollLeft=(p+h)*g;else if(d>0&&p>=h)r.scrollLeft=(p-h)*g;r.scrollBy({left:d*g,behavior:still?'auto':'smooth'});free()});
  return o});
 const lab=()=>$$('.pz').forEach(b=>{b.innerHTML=ic(on?'pause':'play');b.setAttribute('aria-label',on?T('Pause','إيقاف الحركة'):T('Play','تشغيل'))});lab();
 $$('.pz').forEach(b=>b.onclick=()=>{on=!on;lab()});
 let cur=R[0],t0=0;
 const step=t=>{if(!R[0].r.isConnected)return;const dt=Math.min(50,t-last);last=t;
  if(on){if(t-t0>250){t0=t;let m=1e9;R.forEach(o=>{const q=o.r.getBoundingClientRect(),d=Math.abs(q.top+q.height/2-innerHeight/2);if(d<m){m=d;cur=o}})}
   if(!cur.hold&&cur.r.children[+cur.r.dataset.len]){const r=cur.r;if(Math.abs(cur.x-r.scrollLeft*g)>2)cur.x=r.scrollLeft*g;cur.x+=dt*.03;const h=cur.span();if(cur.x>=h)cur.x-=h;r.scrollLeft=cur.x*g}}
  raf=requestAnimationFrame(step)};
 cancelAnimationFrame(raf);raf=requestAnimationFrame(step);
}
/* home page rows, in order */
const ROWS=[['active',['fitness','emobility','outdoors','marine','grills']],['play',['robotics','print3d','av','gadgets','toys']],['home',['offgrid','furniture','stone','rugs','kitchen','smarthome']],['style',['watches','apparel','beauty','gifts']]];
let F={},page=1,cat='';const PER=24,F0=()=>({g:'',o:'',m:'',s:'f'});F=F0();
function rows(){
 let q=inC(cat).filter(p=>(!F.g||p.g===F.g)&&(!F.o||p.o===F.o)&&(!F.m||(F.m==='m')===!!p.m));
 const at=p=>{const n=LEAD[cat].indexOf(p.i);return n<0?99:n};return F.s==='f'?mix(q).sort((a,b)=>at(a)-at(b)):q.sort((a,b)=>name(a).localeCompare(name(b),lang)*(F.s==='z'?-1:1));
}
function list(){
 const base=inC(cat),gs=[...new Set(base.map(p=>p.g))],q=rows(),act=(F.o?1:0)+(F.m?1:0)+(F.s!=='f'?1:0);
 $('#main').innerHTML=`<div class="ph"><h1>${tr(C[cat])}</h1><p>${tr(C[cat],4)}</p></div>${gs.length>1?`<div class="types" role="group" aria-label="${T('Product Type','نوع المنتج')}">${gs.map(g=>`<button data-g="${g}" aria-pressed="${F.g===g}">${tr(G[g])}</button>`).join('')}</div>`:''}<div class="bar"><span>${base.some(p=>p.v)?T('Some pictures are samples or our own illustrations.','بعض الصور نماذج أو رسوم من إعدادنا.'):''}</span><button data-open="sort">${ic('sort')}${T('Filter and Sort','تصفية وترتيب')}${act?`<span class="n">${act}</span>`:''}</button></div>${q.length?`<div class="gw"><div class="grid wide">${q.slice(0,page*PER).map(card).join('')}</div>${q.length>page*PER?`<button class="btn o more" data-more>${T('Show More','عرض المزيد')}</button>`:''}</div>`:`<div class="none"><p>${T('Nothing here matches those filters together.','لا توجد منتجات تطابق هذه الخيارات معاً.')}</p><button class="btn" data-clear>${T('Clear Filters','مسح التصفية')}</button></div>`}`;
}
function sortBox(){
 const b=inC(cat),os=[...new Set(b.map(p=>p.o).filter(Boolean))].sort(),o=(k,v,x)=>`<button data-f="${k}" data-v="${v}" aria-pressed="${F[k]===v}">${x}</button>`;
 $('#sort').innerHTML=`<div class="dh"><h2>${T('Filter and Sort','تصفية وترتيب')}</h2><button class="x" data-close aria-label="${T('Close','إغلاق')}">${ic('x')}</button></div>
 <div class="opt"><h3>${T('Sort','الترتيب')}</h3><div>${o('s','f',T('Featured','مختارات'))+o('s','a',T('Name, A to Z','الاسم تصاعدياً'))+o('s','z',T('Name, Z to A','الاسم تنازلياً'))}</div></div>
 ${b.some(p=>p.m)&&b.some(p=>!p.m)?`<div class="opt"><h3>${T('Collection','المجموعة')}</h3><div>${o('m','b',T('Brands','علامات'))+o('m','m',T('Myshuf Pieces','قطع ميشوف'))}</div></div>`:''}
 ${os.length>1?`<div class="opt"><h3>${T('Brand From','بلد العلامة')}</h3><div>${os.map(x=>o('o',x,land(x))).join('')}</div></div>`:''}
 <div class="df"><button class="btn o" data-clear>${T('Clear','مسح')}</button><button class="btn" data-close>${T('Show Results','عرض النتائج')}</button></div>`;
}
function product(p){
 const c=p.c[0],same=D.filter(q=>q.g===p.g&&q.i!==p.i),rest=mix(inC(c)).filter(q=>q.g!==p.g).slice(0,10),d=p.d||[G[p.g][2],G[p.g][3]];
 const note=p.v==='s'?T('Sample picture of the product type, not the actual item.','صورة نموذجية لنوع المنتج، وليست للقطعة نفسها.'):p.v==='i'?T('Our own illustration, not the actual item.','رسم توضيحي من إعدادنا، وليس صورة للقطعة نفسها.'):'';
 const add=`<button class="btn" data-want="${p.i}">${ic('list')}<span>${want[p.i]?T('In My List','في قائمتي'):T('Add to My List','أضف إلى قائمتي')}</span></button>`;
 $('#main').innerHTML=`<nav class="crumb" aria-label="${T('Breadcrumb','مسار التنقل')}"><a href="#/">${T('Home','الرئيسية')}</a>/<a href="#/c/${c}">${tr(C[c])}</a>/<span>${nm(p)}</span></nav><article class="pd"><div class="shot"><button class="big" data-zoom aria-label="${T('Enlarge Picture','تكبير الصورة')}"><img id="big" src="${im(p,1)}" alt="${ty(p)}"></button>${p.im.length>1?`<div class="th">${p.im.map((g,k)=>`<button data-pic="${g}.webp" aria-pressed="${!k}" aria-label="${T('Picture','صورة')} ${k+1}"><img src="${g}.webp" alt=""></button>`).join('')}</div>`:''}${note?`<p class="note">${note}</p>`:''}</div>
 <div class="info"><h1>${nm(p)}</h1><p class="ty">${ty(p)}</p>${p.k?`<p class="kn">${esc(tr(p.k))}</p>`:''}<p class="de">${esc(tr(d))}</p>
 <dl><dt>${T('Price','السعر')}</dt><dd>${T('Coming Soon','قريباً')}</dd><dt>${T('Availability','التوفر')}</dt><dd>${T('Not on Sale Yet','غير معروض للبيع بعد')}</dd>${p.o?`<dt>${T('Brand From','بلد العلامة')}</dt><dd>${land(p.o)}</dd>`:''}${p.s?`<dt>${T('Size','المقاس')}</dt><dd><bdi dir="ltr">${p.s==='One size, adjustable'?T('One Size, Adjustable','مقاس واحد قابل للتعديل'):p.s}</bdi></dd>`:''}</dl>
 <div class="act">${add}<button class="btn o" data-save="${p.i}" data-l aria-pressed="${saved.includes(p.i)}">${ic('mark')}<span>${saved.includes(p.i)?T('Saved','محفوظة'):T('Save','حفظ')}</span></button><button class="btn o" data-share>${T('Share','مشاركة')}</button></div>
 ${p.w?`<details open><summary>${T('Why It Is Here','لماذا هو هنا')}</summary><p>${esc(tr(p.w))} ${p.l?tr(S[p.l]):''}</p></details>`:''}
 <details><summary>${T('Delivery and Installation','التوصيل والتركيب')}</summary><p>${T('Delivery times and installation will be confirmed for each product before it goes on sale. Large pieces such as saunas, ovens and sofas need a site check first.','سيتم تأكيد مواعيد التوصيل والتركيب لكل منتج قبل طرحه للبيع. تحتاج القطع الكبيرة مثل الساونا والأفران والكنب إلى معاينة الموقع أولاً.')}</p></details>
 <details><summary>${T('Returns and Warranty','الإرجاع والضمان')}</summary><p>${T('Return and warranty terms will be published here before anything can be ordered.','ستُنشر شروط الإرجاع والضمان هنا قبل إتاحة أي طلب.')}</p></details>
 ${p.m?'':`<details><summary>${T('About the Brand','عن العلامة')}</summary><p>${T('{0} is a trademark of its owner. Myshuf is not affiliated with the brand and is not currently an authorised seller. We show it because it is on our planned range.','{0} علامة تجارية لمالكها. ميشوف غير مرتبطة بالعلامة وليست حالياً بائعاً معتمداً لها. نعرضها لأنها ضمن المجموعة التي نخطط لها.').replace('{0}',nm(p))}</p></details>`}</div></article>
 <div class="buy"><span>${nm(p)}</span>${add}</div>
 ${same.length?`<section class="sec"><div class="sh"><h2>${T('Similar','منتجات مشابهة')}</h2></div>${rail(same.slice(0,12))}</section>`:''}
 ${rest.length?`<section class="sec"><div class="sh"><h2>${T('More in ','المزيد من ')}${tr(C[c])}</h2><a class="all" href="#/c/${c}">${T('See the Collection','شاهد المجموعة')}</a></div>${rail(rest)}</section>`:''}
 ${seen.filter(i=>i!==p.i).length?`<section class="sec"><div class="sh"><h2>${T('Recently Viewed','شاهدتها مؤخراً')}</h2></div>${rail(seen.filter(i=>i!==p.i).slice(0,10).map(i=>by[i]))}</section>`:''}`;
 seen=[p.i,...seen.filter(i=>i!==p.i)].slice(0,12);store.set('seen',seen);
 new IntersectionObserver(e=>$('.buy')?.classList.toggle('on',!e[0].isIntersecting&&e[0].boundingClientRect.top<0)).observe($('.act'));
}
function savedPage(){
 $('#main').innerHTML=`<div class="ph"><h1>${T('Saved','المحفوظات')}</h1><p>${saved.length?T('Kept on this device only.','محفوظة على هذا الجهاز فقط.'):T('Nothing saved yet. Tap the bookmark on any product to keep it here.','لا توجد منتجات محفوظة. اضغط علامة الحفظ على أي منتج ليبقى هنا.')}</p>${saved.length?'':`<p style="margin-top:18px"><a class="btn" href="#/">${T('Back to the Home Page','العودة إلى الرئيسية')}</a></p>`}</div><div class="gw"><div class="grid wide">${saved.map(i=>card(by[i])).join('')}</div></div>`;
}
function wantPage(){
 const k=Object.keys(want);
 $('#main').innerHTML=`<div class="ph"><h1>${T('My List','قائمتي')}</h1><p>${k.length?T('Ordering is not open yet. Keep the list here, or share it with someone.','الطلب غير متاح بعد. احتفظ بالقائمة هنا أو شاركها مع من تريد.'):T('Your list is empty. Add anything you would like us to price first.','قائمتك فارغة. أضف ما تود أن نسعّره أولاً.')}</p>${k.length?'':`<p style="margin-top:18px"><a class="btn" href="#/">${T('Back to the Home Page','العودة إلى الرئيسية')}</a></p>`}</div><ul class="want">${k.map(i=>by[i]).map(p=>`<li><a href="#/p/${p.i}" tabindex="-1"><img src="${im(p)}" alt=""></a><div><a href="#/p/${p.i}"><strong>${nm(p)}</strong></a><p>${ty(p)}</p></div><div class="qty"><button data-q="-1" data-i="${p.i}" aria-label="${T('One Less','أقل')} ${nm(p)}">−</button><b>${want[p.i]}</b><button data-q="1" data-i="${p.i}" aria-label="${T('One More','أكثر')} ${nm(p)}">+</button></div></li>`).join('')}</ul>${k.length?`<div class="wa"><button class="btn" data-sharelist>${T('Share This List','شارك القائمة')}</button><button class="btn o" data-empty>${T('Empty List','إفراغ القائمة')}</button></div>`:''}`;
}
function brands(){
 const q={};D.filter(p=>!p.m).forEach(p=>{const k=/^[A-Z]/i.test(p.n[0])?p.n[0][0].toUpperCase():'0-9';(q[k]??=[]).push(p)});const k=Object.keys(q).sort();
 $('#main').innerHTML=`<div class="ph"><h1>${T('Brands A to Z','العلامات من A إلى Z')}</h1><p>${T('Every brand on our planned range.','كل العلامات ضمن المجموعة التي نخطط لها.')}</p></div><div class="az">${k.map(x=>`<button data-az="${x}">${x}</button>`).join('')}</div>${k.map(x=>`<section class="br" id="az-${x}"><h2>${x}</h2><ul>${q[x].map(p=>`<li><a href="#/p/${p.i}">${esc(p.n[0])}</a></li>`).join('')}</ul></section>`).join('')}`;
}
function credits(){
 $('#main').innerHTML=`<div class="ph"><h1>${T('Picture Credits','مصادر الصور')}</h1></div><div class="txt"><p>${T('Until each brand supplies its own photography, most pictures here are samples that show the type of product.','إلى أن توفر كل علامة صورها الخاصة، معظم الصور هنا نماذج توضح نوع المنتج.')}</p><p dir="ltr">Product cut-outs: Amazon Berkeley Objects dataset, credit Amazon.com, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>. Backgrounds were tinted, and pictures were cropped and resized.</p><p dir="ltr">Photographs from Pexels: ${window.CREDITS.map(i=>`<a href="https://www.pexels.com/photo/${i}/" rel="noopener nofollow">${i}</a>`).join(', ')}.</p><p>${T('Everything else was made by or for Myshuf.','ما عدا ذلك من إعداد ميشوف أو لصالحها.')}</p></div>`;
}
/* search */
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[^\p{L}\p{M}\p{N}]+/gu,' ');
const SYN={cartier:'',jacuzzi:'hottub',plunge:'icebath','ice bath':'icebath',scooter:'kickscooter',tv:'tv',luggage:'suitcase',oud:'oud',jewellery:'ring',jewelry:'ring',couch:'sofa',ac:'aircon'};
let IDX,idxL;const CJK=/[\u3400-\u9fff]/;
const index=()=>{if(idxL===lang)return;idxL=lang;IDX=D.map(p=>({p,n:norm(p.n.join(' ')),a:' '+norm([...p.n,...(p.t||[]),...(p.k||[]),p.t?tr(p.t):'',p.k?tr(p.k):'',...G[p.g].slice(0,2),tr(G[p.g]),...p.c.flatMap(c=>[...C[c].slice(0,2),tr(C[c])]),p.o||'',p.o?OR[p.o]:'',p.o?land(p.o):'',...(p.m?['myshuf']:[])].join(' '))}))};
function langBox(){$('#lang').setAttribute('aria-label',T('Language','اللغة'));$('#lang').innerHTML=`<div class="dh"><h2>${T('Language','اللغة')}</h2><button class="x" data-close aria-label="${T('Close','إغلاق')}">${ic('x')}</button></div><div class="ll">${Object.keys(LN).map(k=>`<button data-lang="${k}" lang="${k}" aria-pressed="${k===lang}">${LN[k]}</button>`).join('')}</div>`}
const FONT={hi:'Noto+Sans+Devanagari',zh:'Noto+Sans+SC'},got={};
async function setLang(l){
 if(l!=='en'&&l!=='ar'&&!got[l]){try{const r=await fetch('lang/'+l+'.json?v=10');if(!r.ok)throw 0;got[l]=await r.json()}catch(e){toast(T('Could not load this language. Check your connection.','تعذر تحميل اللغة. تحقق من الاتصال.'));return}}
 if(FONT[l]&&!$('#f-'+l))document.head.insertAdjacentHTML('beforeend',`<link id="f-${l}" rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${FONT[l]}:wght@400;500;600&display=swap">`);
 X=got[l]||{};lang=l;store.set('lang',l);
}
function results(v){
 index();const q=norm(v).trim();if(!q)return `<p>${T('Try a brand, a product or a country: sauna, perfume, Rimowa, Japan.','جرّب علامة أو منتجاً أو بلداً: ساونا، عطر، اليابان.')}</p>`;
 const w=q.split(' '),cs=Object.keys(C).filter(c=>w.every(x=>norm(C[c].slice(0,6).join(' ')+' '+tr(C[c])+' '+tr(C[c],4)).includes(x))),
 r=IDX.map(e=>{let s=e.n.startsWith(q)?9:e.n.includes(q)?6:w.every(x=>e.a.includes(' '+x))?4:w.every(x=>(x.length>2||CJK.test(x))&&e.a.includes(x))?2:0;if(SYN[q]&&e.p.g===SYN[q])s=Math.max(s,5);return[s,e.p]}).filter(e=>e[0]).sort((a,b)=>b[0]-a[0]).slice(0,40);
 return cs.slice(0,3).map(c=>`<a class="cl" href="#/c/${c}">${tr(C[c])}</a>`).join('')+r.map(([,p])=>`<a href="#/p/${p.i}"><img src="${im(p)}" alt="" loading="lazy"><div><strong>${nm(p)}</strong><span>${ty(p)}</span></div></a>`).join('')||`<p>${T('No match. Check the spelling or try a product type.','لا نتائج. تحقق من الإملاء أو جرّب نوع المنتج.')}</p>`;
}
function findBox(){
 $('#find').setAttribute('aria-label',T('Search','بحث'));
 $('#find').innerHTML=`<form class="dh" method="dialog">${ic('find')}<input type="search" enterkeyhint="search" autocomplete="off" placeholder="${T('Search Brands and Products','ابحث عن علامة أو منتج')}" aria-label="${T('Search','بحث')}"><button type="button" class="x" data-close aria-label="${T('Close','إغلاق')}">${ic('x')}</button></form><div class="res" aria-live="polite">${results('')}</div>`;
 $('#find input').oninput=e=>$('#find .res').innerHTML=results(e.target.value);
 $('#find form').onsubmit=e=>{e.preventDefault();$('#find .res a')?.focus()};
}
let prev=null;const back={};let nav=0;
function go(fresh){
 const h=location.hash.replace(/^#\/?/,'').split('/'),key=location.hash,moved=key!==prev;let cur='',t='',tab='';
 $$('dialog[open]').forEach(d=>d.close());
 if(h[0]==='c'&&C[h[1]]){if(fresh||cat!==h[1]){F=F0();page=1}cat=cur=h[1];list();t=tr(C[cur])}
 else if(h[0]==='p'&&by[h[1]]){const p=by[h[1]];cur=p.c[0];product(p);t=name(p)+', '+(p.t?tr(p.t):tr(G[p.g]))}
 else if(h[0]==='saved'){savedPage();t=T('Saved','المحفوظات');tab='saved'}
 else if(h[0]==='list'){wantPage();t=T('My List','قائمتي');tab='list'}
 else if(h[0]==='brands'){brands();t=T('Brands A to Z','العلامات من A إلى Z')}
 else if(h[0]==='credits'){credits();t=T('Picture Credits','مصادر الصور')}
 else{home();tab='home'}
 chrome(cur,tab);document.title=(t?t+' | ':'')+'Myshuf Original';
 if(moved){if(prev!==null)$('#main').focus({preventScroll:true});scrollTo(0,back[key]||0)}
 prev=location.hash;
}
const share=(title,text,url)=>{const s=[text,url].filter(Boolean).join('\n');if(navigator.share)navigator.share({title,text:text||undefined,url}).catch(()=>{});else navigator.clipboard?.writeText(s).then(()=>toast(T('Copied','تم النسخ')),()=>prompt('',s))};
addEventListener('click',e=>{
 const q=s=>e.target.closest(s);let b;
 if(q('.skip')){e.preventDefault();$('#main').focus();return}
 if(e.target.tagName==='DIALOG'&&e.target.id!=='zoom'){e.target.close();return}
 if(q('[data-close]')){q('dialog').close();return}
 if(b=q('[data-open]')){const k=b.dataset.open;if(k==='find')findBox();if(k==='lang')langBox();if(k==='sort')sortBox();$('#'+k).showModal();if(k==='find')$('#find input').focus();return}
 if(b=q('[data-save]')){const i=b.dataset.save,y=!saved.includes(i);saved=y?[i,...saved]:saved.filter(x=>x!==i);store.set('saved',saved);
  $$(`[data-save="${i}"]`).forEach(x=>{x.setAttribute('aria-pressed',y);if('l'in x.dataset)x.querySelector('span').textContent=y?T('Saved','محفوظة'):T('Save','حفظ')});counts();toast(y?T('Saved','تم الحفظ'):T('Removed from Saved','أزيل من المحفوظات'));if(location.hash==='#/saved')savedPage();return}
 if(b=q('[data-want]')){const i=b.dataset.want;if(want[i]){location.hash='#/list';return}want[i]=1;store.set('want',want);$$(`[data-want="${i}"] span`).forEach(x=>x.textContent=T('In My List','في قائمتي'));counts();toast(T('Added to My List','أضيف إلى قائمتي'));return}
 if(b=q('[data-q]')){const i=b.dataset.i;want[i]+=+b.dataset.q;if(want[i]<1)delete want[i];store.set('want',want);wantPage();counts();$(`[data-i="${i}"][data-q="${b.dataset.q}"]`)?.focus();return}
 if(q('[data-empty]')){want={};store.set('want',want);wantPage();counts();return}
 if(q('[data-sharelist]')){share(T('My Myshuf List','قائمتي من ميشوف'),Object.entries(want).map(([i,n])=>`${n} x ${name(by[i])}, ${by[i].t?tr(by[i].t):tr(G[by[i].g])}`).join('\n'),location.href.split('#')[0]);return}
 if(b=q('[data-dep]')){clearTimeout(ht);pick(b.dataset.dep,Date.now()-ho>700);$('#d-'+dep).focus({preventScroll:true});return}
 if(b=q('[data-lang]')){setLang(b.dataset.lang).then(()=>go());return}
 if(b=q('[data-g]')){const g=b.dataset.g,x=$('.types').scrollLeft;F.g=F.g===g?'':g;page=1;list();$('.types').scrollLeft=x;$(`[data-g="${g}"]`).focus({preventScroll:true});return}
 if(b=q('[data-f]')){const k=b.dataset.f,v=b.dataset.v;F[k]=F[k]===v&&k!=='s'?'':v;page=1;list();sortBox();$(`#sort [data-f="${k}"][data-v="${v}"]`).focus();return}
 if(q('[data-clear]')){F=F0();page=1;list();$('#sort').open&&$('#sort').close();return}
 if(q('[data-more]')){const n=page*PER;page++;list();$$('.grid .card a')[n]?.focus({preventScroll:true});return}
 if(b=q('[data-pic]')){$('#big').src=b.dataset.pic;$$('[data-pic]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}
 if(q('[data-zoom]')){$('#zoom').setAttribute('aria-label',T('Picture','صورة'));$('#zoom').innerHTML=`<button class="x" data-close aria-label="${T('Close','إغلاق')}">${ic('x')}</button><div class="zw"><img src="${$('#big').src}" alt="${esc($('#big').alt)}"></div>`;$('#zoom').showModal();return}
 if(e.target.matches('#zoom img')){e.target.classList.toggle('in');const w=$('.zw');w.scrollTo((w.scrollWidth-w.clientWidth)/2,(w.scrollHeight-w.clientHeight)/2);return}
 if(b=q('[data-az]')){document.getElementById('az-'+b.dataset.az).scrollIntoView();return}
 if(q('[data-share]')){share(document.title,'',location.href);return}
 const a=q('a[href^="#/"]');if(a){back[location.hash]=scrollY;nav=1;if(a.getAttribute('href')===location.hash){$$('dialog[open]').forEach(d=>d.close());scrollTo(0,0);nav=0}}
});
history.scrollRestoration='manual';
addEventListener('hashchange',()=>{const f=nav;if(nav){delete back[location.hash];nav=0}go(f)});
const want0=lang;lang='en';(want0==='en'?Promise.resolve():setLang(want0)).then(()=>go());
})();
