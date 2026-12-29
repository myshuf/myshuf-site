(()=>{
const D=window.D,LINE=window.LINE,$=s=>document.querySelector(s),by=Object.fromEntries(D.map(p=>[p.i,p]));
const store={get(k,d){try{return JSON.parse(localStorage.getItem('mo_'+k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem('mo_'+k,JSON.stringify(v))}catch(e){}}};
let L=store.get('lang','en')==='ar'?1:0,saved=store.get('saved',[]).filter(i=>by[i]),raf=0;
const C={
furniture:['Furniture','الأثاث','Curved sofas, bouclé chairs and the beds people keep saving.','كنب منحنٍ وكراسٍ من البوكليه والأسرّة التي يحفظها الجميع.'],
tables:['Tables & stone','الطاولات والحجر','Travertine, veined marble and tables built around one strong base.','ترافرتين ورخام معرّق وطاولات على قاعدة واحدة قوية.'],
wellness:['Wellness','العافية','Saunas, ice baths, jacuzzis, bicycles and recovery at home.','ساونا وحمامات ثلج وجاكوزي ودراجات واستشفاء في المنزل.'],
robotics:['Robotics','الروبوتات','Robots that clean, mow, keep watch and keep company.','روبوتات تنظّف وتقص العشب وتراقب المنزل وترافقك.'],
outdoor:['Outdoor','الخارج','For the months when everyone in the UAE moves outside.','لأشهر السنة التي ينتقل فيها الجميع في الإمارات إلى الخارج.'],
office:['Home office','المكتب المنزلي','Desks and chairs for people who work where they live.','مكاتب وكراسٍ لمن يعمل حيث يعيش.']};
const S={1:['Proven seller','مبيعات مثبتة','The style or product type is already selling at volume in shops today.','طراز أو نوع يُباع اليوم بكميات كبيرة في المتاجر.'],
2:['Rising demand','طلب متزايد','Searches, orders or market size are climbing.','عمليات البحث أو الطلبات أو حجم السوق في ارتفاع.'],
3:['Early trend','اتجاه مبكر','People are talking about it now. Sales are still small.','الناس يتحدثون عنه الآن، والمبيعات لا تزال محدودة.']};
const R={UAE:['UAE','الإمارات'],US:['US','أمريكا'],EU:['Europe','أوروبا']};
const n=x=>String(x),T=(a,b)=>L?b:a,cnt=c=>D.filter(p=>p.c===c).length;
const gem=l=>`<span class="gem" aria-hidden="true">${[1,2,3].map(k=>`<b class="${k<=4-l?'on':''}"></b>`).join('')}</span>`;
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12v17l-6-4.6-6 4.6z"/></svg>';
const sv=p=>`<button class="sv" data-save="${p.i}" aria-pressed="${saved.includes(p.i)}" aria-label="${T('Save','حفظ')} ${p.n[L]}">${heart}</button>`;
const card=(p,big)=>`<article class="card"><a href="#/p/${p.i}"><div class="im"><img src="${big?p.g[0]:p.g[0].replace('.webp','-s.webp')}" alt="${p.n[L]}, ${p.t[L]}" loading="lazy" width="560" height="560"></div><h3>${p.n[L]}</h3><p class="ty">${p.t[L]}</p><p class="wh">${p.w[L]}</p><p class="sg">${gem(p.l)}${S[p.l][L]}</p></a>${sv(p)}</article>`;
const sorted=a=>[...a].sort((x,y)=>x.p-y.p);
const FEAT={furniture:['q004','c1380','c182','c757','c778'],tables:['c71','k045','c1090','k044','c1440'],wellness:['hs18x364','roadbike','hc26','hottub5','reformerA'],robotics:['robodog','vacdock','fluffy','poolbot','winbot'],outdoor:['k180','k146','k188','pizza','k194'],office:['q173','c15x592','standdesk','k060','c73x1914']};

function chrome(cur){
 document.documentElement.lang=T('en','ar');document.documentElement.dir=T('ltr','rtl');
 $('.skip').textContent=T('Skip to content','انتقل إلى المحتوى');
 $('#top').innerHTML=`<a class="logo" href="#/"><img src="../img/myshuf-wordmark-dark.png" alt="${T('Myshuf Original, home','ميشوف أوريجينال، الرئيسية')}" width="110" height="44"></a><div class="tools"><a href="#/saved">${T('Saved','المحفوظات')}<span id="sc">${saved.length||''}</span></a><div class="lang" role="group" aria-label="${T('Language','اللغة')}"><button data-lang="0" lang="en" aria-pressed="${!L}">EN</button><button data-lang="1" lang="ar" aria-pressed="${!!L}">عربي</button></div></div>`;
 $('#cats').setAttribute('aria-label',T('Categories','الفئات'));
 $('#cats').innerHTML=`<a href="#/all" ${cur==='all'?'aria-current="page"':''}>${T('Everything','الكل')}<i>${D.length}</i></a>`+Object.keys(C).map(k=>`<a href="#/c/${k}" ${cur===k?'aria-current="page"':''}>${C[k][L]}<i>${cnt(k)}</i></a>`).join('');
 $('#foot').innerHTML=`<img src="../img/myshuf-wordmark-gold.png" alt="Myshuf" width="130" height="52" style="width:max-content"><p class="tag">${T('Your environment should inspire you.','بيئتك يجب أن تُلهمك.')}</p><nav aria-label="${T('Footer','التذييل')}">${Object.keys(C).map(k=>`<a href="#/c/${k}">${C[k][L]}</a>`).join('')}</nav><small>${T('Trend notes describe the style or product type, not sales of the exact piece shown. Sizes and finishes are confirmed before any order.','تصف ملاحظات الاتجاهات الطراز أو نوع المنتج، وليس مبيعات القطعة المعروضة نفسها. تُؤكَّد المقاسات والتشطيبات قبل أي طلب.')}</small>`;
 const a=$('#cats [aria-current]');if(a){const c=$('#cats'),r=a.getBoundingClientRect(),q=c.getBoundingClientRect();c.scrollLeft+=r.left-q.left-(q.width-r.width)/2}
}
function home(){
 const line=LINE.map(([i,w,h,b])=>`<a href="#/p/${i}" style="--w:${w};--h:${h};--b:${b}"><img src="img/line-${i}.webp" alt="${by[i].t[L]}" draggable="false"><span dir="${T('ltr','rtl')}">${by[i].n[L]}</span></a>`).join('');
 $('#main').innerHTML=`<section class="hero"><div class="say"><h1>${T('Only the pieces people are asking for.','فقط القطع التي يطلبها الناس.')}</h1><div><p>${T(`${D.length} pieces in six collections. Each one is here because it is selling or rising in the UAE, the US or Europe.`,`${D.length} قطعة في ست مجموعات. كل واحدة هنا لأنها تُباع أو يزداد الطلب عليها في الإمارات أو أمريكا أو أوروبا.`)}</p><div class="go"><a class="btn" href="#/all">${T('See everything','شاهد الكل')}</a><a class="btn o" href="#/l/1">${T('Proven sellers','مبيعات مثبتة')}</a></div></div></div>
 <div class="stage"><div class="floor"></div><div class="run" tabindex="0" role="region" aria-label="${T('Selected pieces at relative size','قطع مختارة بأحجامها النسبية')}">${line}${line.replace(/<a /g,'<a aria-hidden="true" tabindex="-1" ')}</div></div>
 <div class="cap"><span>${T('Shown at roughly true scale to each other.','معروضة بأحجام متناسبة تقريباً.')}</span><button id="pz"></button></div></section>
 <section class="key" aria-label="${T('Why a piece is here','لماذا القطعة هنا')}">${[1,2,3].map(l=>`<a href="#/l/${l}">${gem(l)}<strong>${S[l][L]} (${D.filter(p=>p.l===l).length})</strong><p>${S[l][L+2]}</p></a>`).join('')}</section>
 ${Object.keys(C).map(k=>`<section class="sec"><div class="sh"><div><h2>${C[k][L]}</h2><p>${C[k][L+2]}</p></div><a class="all" href="#/c/${k}">${T(`See all ${cnt(k)}`,`شاهد الكل (${cnt(k)})`)}</a></div><div class="grid feat">${FEAT[k].map((i,x)=>card(by[i],!x)).join('')}</div></section>`).join('')}`;
 drift();
}
function drift(){
 const r=$('.run'),b=$('#pz');let on=!matchMedia('(prefers-reduced-motion:reduce)').matches,hold=false,x=0,last=0,tm;
 const lab=()=>b.textContent=on?T('Pause','إيقاف الحركة'):T('Play','تشغيل');lab();
 b.onclick=()=>{on=!on;hold=false;lab()};
 r.onpointerenter=r.onfocusin=()=>hold=true;r.onpointerleave=r.onfocusout=()=>{clearTimeout(tm);tm=setTimeout(()=>{hold=false},1200)};
 const wrap=()=>{const h=r.children[LINE.length].offsetLeft-r.children[0].offsetLeft;if(r.scrollLeft>=h)r.scrollLeft-=h};
 const step=t=>{if(!r.isConnected)return;const dt=Math.min(50,t-last);last=t;if(on&&!hold){if(Math.abs(x-r.scrollLeft)>2)x=r.scrollLeft;x+=dt*.028;r.scrollLeft=x;}wrap();raf=requestAnimationFrame(step)};
 cancelAnimationFrame(raf);raf=requestAnimationFrame(step);
}
let F={l:0,r:''};
function list(cat){
 const head=cat==='all'?[T('Everything','كل القطع'),T('All six collections in one list.','المجموعات الست في قائمة واحدة.')]:[C[cat][L],C[cat][L+2]];
 const base=cat==='all'?D:D.filter(p=>p.c===cat),q=base.filter(p=>(!F.l||p.l===F.l)&&(!F.r||p.r.includes(F.r)));
 const f=(k,v,h)=>`<button data-f="${k}" data-v="${v}" aria-pressed="${F[k]===v}">${h}</button>`;
 $('#main').innerHTML=`<div class="ph"><h1>${head[0]}</h1><p>${head[1]}</p></div><div class="fl" role="group" aria-label="${T('Filter','تصفية')}">${[1,2,3].map(l=>f('l',l,gem(l)+S[l][L])).join('')}<hr>${Object.keys(R).map(k=>f('r',k,T('Trending in ','رائج في ')+(k==='UAE'?T('the UAE','الإمارات'):k==='US'?T('the US','أمريكا'):R[k][L]))).join('')}</div>${q.length?`<div class="gw"><div class="grid">${(cat==='all'?q:sorted(q)).map(p=>card(p)).join('')}</div></div>`:`<p class="none">${T('Nothing matches both filters. Turn one off to see more.','لا توجد قطع تطابق الاختيارين. ألغِ أحدهما لرؤية المزيد.')}</p>`}`;
}
function product(p){
 const rel=sorted(D.filter(q=>q.c===p.c&&q.i!==p.i)),at=D.filter(q=>q.c===p.c).indexOf(p),pick=[0,1,2,3].map(k=>rel[(at+k)%rel.length]);
 $('#main').innerHTML=`<p class="crumb"><a href="#/c/${p.c}">${C[p.c][L]}</a></p><article class="pd"><div class="shot"><img id="big" src="${p.g[0]}" alt="${p.n[L]}, ${p.t[L]}">${p.x?`<span class="ill">${T('Illustration. The final product may look slightly different.','صورة توضيحية. قد يختلف المنتج النهائي قليلاً.')}</span>`:''}${p.g.length>1?`<div class="th">${p.g.map((g,k)=>`<button data-g="${g}" aria-pressed="${!k}" aria-label="${T('Photo','صورة')} ${k+1}"><img src="${g}" alt=""></button>`).join('')}</div>`:''}</div>
 <div class="info"><h1>${p.n[L]}</h1><p class="ty">${p.t[L]}</p><p class="de">${p.d[L]}</p><div class="why"><span class="sg">${gem(p.l)}${S[p.l][L]}</span><p>${p.w[L]}</p></div>
 <dl><dt>${T('Trending in','رائج في')}</dt><dd>${p.r.map(k=>R[k][L]).join(T(', ','، '))}</dd>${p.s?`<dt>${T('Size','المقاس')}</dt><dd><bdi dir="ltr">${T(p.s,p.s.replace('One size, adjustable','مقاس واحد قابل للتعديل'))}</bdi></dd>`:''}<dt>${T('Price','السعر')}</dt><dd>${T('Coming soon','قريباً')}</dd></dl>
 <div class="act"><button class="btn" data-save="${p.i}" data-l aria-pressed="${saved.includes(p.i)}">${heart}<span>${saved.includes(p.i)?T('Saved','محفوظة'):T('Save this piece','احفظ القطعة')}</span></button><button class="btn o" data-share>${T('Share','مشاركة')}</button></div></div></article>
 <section class="sec"><div class="sh"><h2>${T('More in ','المزيد من ')}${C[p.c][L]}</h2></div><div class="grid">${pick.map(q=>card(q)).join('')}</div></section>`;
}
function savedPage(){
 $('#main').innerHTML=`<div class="ph"><h1>${T('Saved','المحفوظات')}</h1><p>${saved.length?T('Kept on this device only.','محفوظة على هذا الجهاز فقط.'):T('Nothing saved yet. Tap the bookmark on any piece to keep it here.','لا توجد قطع محفوظة. اضغط علامة الحفظ على أي قطعة لتبقى هنا.')}</p>${saved.length?'':`<p><a class="btn" href="#/all">${T('See everything','شاهد الكل')}</a></p>`}</div><div class="gw"><div class="grid">${saved.map(i=>card(by[i])).join('')}</div></div>`;
}
let prev=null;
function go(fresh){
 const h=location.hash.replace(/^#\/?/,'').split('/'),key=location.hash,moved=key!==prev;let cur='',t='';
 if(fresh&&(h[0]==='all'||h[0]==='c'))F={l:0,r:''};
 if(h[0]==='l'&&S[h[1]]){F={l:+h[1],r:''};history.replaceState(null,'','#/all');list(cur='all');t=S[F.l][L]}
 else if(h[0]==='all'){list(cur='all');t=T('Everything','الكل')}
 else if(h[0]==='c'&&C[h[1]]){list(cur=h[1]);t=C[cur][L]}
 else if(h[0]==='p'&&by[h[1]]){const p=by[h[1]];cur=p.c;product(p);t=p.n[L]+', '+p.t[L]}
 else if(h[0]==='saved'){savedPage();t=T('Saved','المحفوظات')}
 else home();
 chrome(cur);document.title=(t?t+' | ':'')+'Myshuf Original';
 if(moved){if(prev!==null)$('#main').focus({preventScroll:true});scrollTo(0,back?.[key]||0)}
 prev=location.hash;
}
const back={};let nav=0;
addEventListener('click',e=>{
 const s=e.target.closest('[data-save]'),l=e.target.closest('[data-lang]'),f=e.target.closest('[data-f]'),g=e.target.closest('[data-g]');
 if(e.target.closest('.skip')){e.preventDefault();$('#main').focus();return}
 if(s){const i=s.dataset.save;saved=saved.includes(i)?saved.filter(x=>x!==i):[...saved,i];store.set('saved',saved);const y=saved.includes(i);
  document.querySelectorAll(`[data-save="${i}"]`).forEach(b=>{b.setAttribute('aria-pressed',y);if('l'in b.dataset)b.querySelector('span').textContent=y?T('Saved','محفوظة'):T('Save this piece','احفظ القطعة')});
  $('#sc').textContent=saved.length||'';if(location.hash==='#/saved')savedPage()}
 if(l){L=+l.dataset.lang;store.set('lang',L?'ar':'en');go()}
 if(f){const k=f.dataset.f,v=k==='l'?+f.dataset.v:f.dataset.v;F[k]=F[k]===v?(k==='l'?0:''):v;const c=location.hash.split('/');list(c[1]==='c'?c[2]:'all');$(`[data-f="${k}"][data-v="${v}"]`).focus({preventScroll:true})}
 if(g){$('#big').src=g.dataset.g;document.querySelectorAll('[data-g]').forEach(b=>b.setAttribute('aria-pressed',b===g))}
 const sh=e.target.closest('[data-share]');
 if(sh){const u=location.href;if(navigator.share)navigator.share({title:document.title,url:u}).catch(()=>{});else navigator.clipboard?.writeText(u).then(()=>sh.textContent=T('Link copied','تم نسخ الرابط'),()=>prompt('',u))}
 const a=e.target.closest('a[href^="#/"]');if(a){back[location.hash]=scrollY;nav=1}
});
history.scrollRestoration='manual';
addEventListener('hashchange',()=>{const k=location.hash;const fresh=nav;if(nav){delete back[k];nav=0}go(fresh)});
go();
})();
