{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,EASE='cubic-bezier(.2,.75,.15,1)',LANGS=['ar','en','sl'],LN=['العربية','English','Slovenščina'],LS=['ع','EN','SL'];
let L=0;const T=a=>a[L],w=k=>W[k][L],say=t=>{$('#live').textContent=t};
let dark=false;
try{dark=localStorage.getItem('gm_theme')==='dark'}catch{}
const applyTheme=()=>{document.documentElement.dataset.theme=dark?'dark':'light';for(const b of $$('[data-theme]')){b.setAttribute('aria-pressed',dark);b.setAttribute('aria-label',w(dark?'toLight':'toDark'));b.title=w(dark?'toLight':'toDark')}};

/* ---------- materials ---------- */
const FOAM={havan:['هافان','Havana','Havana','#a5713f'],lbrown:['بني محروق فاتح','Light burnt brown','Svetlo žgano rjava','#875236'],dbrown:['بني محروق غامق','Dark burnt brown','Temno žgano rjava','#4a2d1f'],sand:['رملي','Sand','Peščena','#cdb48f'],greige:['جريج','Greige','Greige','#a99c8c'],lgray:['جراي فاتح','Light grey','Svetlo siva','#a4acb1'],dgray:['جراي غامق','Dark grey','Temno siva','#474d53'],white:['أبيض','White','Bela','#eeeeea'],navy:['أزرق بحري','Navy','Mornarsko modra','#1d3f5f'],red:['أحمر راقي','Deep red','Temno rdeča','#8f2329'],yellow:['أصفر سبورت','Sport yellow','Športno rumena','#d09a22'],black:['أسود','Black','Črna','#1b1a1b']};
const SKIN={cream:['أوف وايت','Off-white','Umazano bela','#e9e4da'],cognac:['كونياك','Cognac','Konjak','#9a5f3a'],havan:['هافان','Havana','Havana','#a8713f'],caramel:['كراميل','Caramel','Karamela','#c49465'],brown:['بني محروق','Burnt brown','Žgano rjava','#573526'],lgray:['جراي فاتح','Light grey','Svetlo siva','#b1b6b9'],dgray:['جراي غامق','Dark grey','Temno siva','#53585d'],navy:['أزرق بحري','Navy','Mornarsko modra','#223c58'],red:['أحمر','Red','Rdeča','#8a2229'],black:['أسود','Black','Črna','#222224']};
const PAINT={white:['أبيض لؤلؤي','Pearl white','Biserno bela','#f4f4f1'],ivory:['عاجي','Ivory','Slonokoščena','#e8dfcc'],lgray:['جراي فاتح','Light grey','Svetlo siva','#b9c0c4'],graph:['جرافيت','Graphite','Grafitna','#3c4247'],navy:['أزرق بحري','Navy','Mornarsko modra','#1a3550'],sea:['أخضر بحري','Sea green','Morsko zelena','#1f4f4c'],red:['أحمر نبيتي','Burgundy','Bordo','#6d1f28'],black:['أسود','Black','Črna','#17191b']};
const LINE={sea:['أزرق غويط','Deep sea','Globoko morje','#0f3d4c'],none:['من غير استيكر','No graphics','Brez nalepk',null],black:['أسود','Black','Črna','#17191b'],graph:['جرافيت','Graphite','Grafitna','#3c4247'],gold:['دهبي مطفي','Matt gold','Mat zlata','#a98645'],red:['أحمر','Red','Rdeča','#9d2830'],sky:['أزرق سما','Sky blue','Nebesno modra','#5c93ab'],white:['أبيض','White','Bela','#f2f2ef']};
const DASH={carbon:['كربون','Carbon','Karbon','#26343a'],black:['أسود مطفي','Matt black','Mat črna','#161719'],wood:['خشبي','Wood tone','Lesni ton','#74462a'],cream:['أوف وايت','Off-white','Umazano bela','#e4dfd4'],silver:['فضي','Silver','Srebrna','#a9afb3'],navy:['أزرق بحري','Navy','Mornarsko modra','#1d3650']};
const CLOTH={sea:['أزرق غويط','Deep sea','Globoko morje','#123a47'],black:['أسود','Black','Črna','#1b1d1f'],navy:['أزرق بحري','Navy','Mornarsko modra','#1c3149'],sand:['رملي','Sand','Peščena','#c9b592'],dgray:['جراي غامق','Dark grey','Temno siva','#4b5055'],white:['أوف وايت','Off-white','Umazano bela','#e9e6de'],red:['نبيتي','Burgundy','Bordo','#6a2029']};
const lin=h=>[1,3,5].map(i=>{const c=parseInt(h.slice(i,i+2),16)/255;return c>.04045?((c+.055)/1.055)**2.4:c/12.92});
const OLD={foam:lin('#b9b4a2'),line:lin('#b9b4a2'),mid:lin('#b9b4a2'),u1:lin('#cfc4a4'),u2:lin('#47736b'),paint:lin('#d3cfbf'),stripe:lin('#d3cfbf'),canopy:lin('#7d8f94'),dash:lin('#8c8678'),pat:[0,0,0],k:[0,0,0],st:[0,0]};
const PAT={long:[1,0,0],geo:[0,1,0],alt:[0,0,1]};
/* choices -> what the picture needs; a part that wasn't chosen keeps its old look */
const PARS=(s,all)=>{const o=structuredClone(OLD),on=p=>all||s.work.includes(p)&&Object.keys(s[p]||{}).length;
 if(on('foam')){const f=s.foam;o.foam=lin(FOAM[f.top||'havan'][3]);o.line=lin(FOAM[f.line||'black'][3]);o.mid=lin(FOAM[f.mid||f.top||'havan'][3]);o.pat=PAT[f.plan||'long'];o.k=[f.logo==='brand'?1:0,f.lay==='3'?1:0,1]}
 if(on('uph')){const u=s.uph;o.u1=lin(SKIN[u.main||'cream'][3]);o.u2=lin(SKIN[u.trim||'cognac'][3]);o.st=[u.stitch==='diamond'?1:0,u.stitch==='lines'?1:0]}
 if(on('paint'))o.paint=o.stripe=lin(PAINT[s.paint.c][3]);
 if(on('stripe')&&s.stripe.c!=='none')o.stripe=lin(LINE[s.stripe.c][3]);
 if(on('dash'))o.dash=lin(DASH[s.dash.c][3]);if(on('canopy'))o.canopy=lin(CLOTH[s.canopy.c][3]);return o};
const DEF={work:Object.keys(PARTS),foam:{plan:'long',lay:'2',top:'havan',line:'black',logo:'none'},uph:{stitch:'plain',main:'cream',trim:'cognac'},paint:{c:'white'},stripe:{c:'sea'},dash:{c:'carbon'},canopy:{c:'sea'}};
const PACKS=[
 {n:['المرسى','Harbour','Pristan'],d:['هافان دافي وأزرق غويط','Warm Havana and deep sea blue','Topla Havana in globoko morje'],s:DEF},
 {n:['الرمل','Sand','Pesek'],d:['رملي وكراميل على عاجي','Sand and caramel on ivory','Pesek in karamela na slonokoščeni'],s:{...DEF,foam:{plan:'geo',lay:'2',top:'sand',line:'dbrown',logo:'none'},uph:{stitch:'diamond',main:'cream',trim:'caramel'},paint:{c:'ivory'},stripe:{c:'gold'},dash:{c:'wood'},canopy:{c:'sand'}}},
 {n:['الليل','Night','Noč'],d:['أزرق بحري وجراي وأبيض','Navy, grey and white','Mornarsko modra, siva in bela'],s:{...DEF,foam:{plan:'alt',lay:'2',top:'dgray',line:'white',logo:'none'},uph:{stitch:'lines',main:'lgray',trim:'navy'},paint:{c:'navy'},stripe:{c:'white'},dash:{c:'black'},canopy:{c:'black'}}},
 {n:['العقيق','Garnet','Granat'],d:['أبيض صافي وأحمر نبيتي','Clean white and burgundy','Čista bela in bordo'],s:{...DEF,foam:{plan:'long',lay:'2',top:'greige',line:'white',logo:'none'},uph:{stitch:'diamond',main:'cream',trim:'red'},paint:{c:'white'},stripe:{c:'red'},dash:{c:'cream'},canopy:{c:'red'}}}];

/* ---------- small drawings ---------- */
const svg=b=>`<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${b}</svg>`,rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const PLAN={long:[['خطوط طولية','Straight planks','Ravne deske'],()=>rep(11,i=>`<path d="M${5+i*15} -2V102"/>`)],geo:[['هندسي بمسافات واسعة','Wide geometric','Široka geometrija'],()=>rep(4,i=>`<path d="M-30 ${i*38-6}L25 ${i*38+30}L80 ${i*38-6}L135 ${i*38+30}L190 ${i*38-6}"/>`)],alt:[['ألواح متبادلة','Staggered planks','Zamaknjene deske'],()=>rep(5,r=>`<path d="M-2 ${r*24+4}H162"/>`+rep(4,c=>`<path d="M${c*60+(r%2?6:36)} ${r*24+4}v24"/>`))]};
const tc=()=>FOAM[S.foam.top||'havan'][3],lc=()=>FOAM[S.foam.line||'black'][3],hc=()=>SKIN[S.uph.main||'cream'][3];
const planPic=k=>svg(`<rect width="160" height="100" fill="${tc()}"/><g fill="none" stroke="${lc()}" stroke-width="2.6">${PLAN[k][1]()}</g>`);
const layPic=n=>svg('<rect width="160" height="100" fill="#e7ecea"/>'+(n===2?`<path d="M14 58h132v16H14z" fill="${lc()}"/><path d="M14 32h36v26H14zM56 32h48v26H56zM110 32h36v26h-36z" fill="${tc()}"/>`:`<path d="M14 68h132v12H14z" fill="${lc()}"/><path d="M14 48h40v20H14zM62 48h36v20H62zM106 48h40v20h-40z" fill="${FOAM[S.foam.mid||'red'][3]}"/><path d="M14 26h36v22H14zM66 26h28v22H66zM110 26h36v22h-36z" fill="${tc()}"/>`));
const logoPic=k=>svg(`<rect width="160" height="100" fill="${tc()}"/><g fill="none" stroke="${lc()}" stroke-width="2.6">${k?'<rect x="10" y="10" width="140" height="80" rx="9"/>':PLAN.long[1]()}</g>`+(k?`<text x="80" y="57" text-anchor="middle" font-family="Alexandria" font-weight="500" font-size="17" fill="${lc()}">GAWDAT</text>`:''));
const dm=rep(16,i=>`<path d="M${i*22-96} 0l100 100M${i*22-20} 0l-100 100"/>`),ch=rep(9,i=>`<path d="M${i*20} 0V100"/>`);
const stPic=k=>svg(`<rect width="160" height="100" fill="${hc()}"/>`+(k==='plain'?'<path d="M0 78H160" stroke="#000" stroke-opacity=".28" stroke-width="4"/><path d="M0 85H160" stroke="#fff" stroke-opacity=".7" stroke-width="1.6" stroke-dasharray="7 5"/>':`<g stroke="#000" stroke-opacity=".24" stroke-width="3.4">${k==='diamond'?dm:ch}</g><g stroke="#fff" stroke-opacity=".55" stroke-width="1" stroke-dasharray="4 3" transform="translate(1.5 1.5)">${k==='diamond'?dm:ch}</g>`));
const chip=c=>c?`<i class="chip" style="background:${c}"></i>`:'<i class="chip none"></i>';
const cols=set=>Object.entries(set).map(([k,c])=>[k,c,chip(c[3]),1]);
const tick='<svg class="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5 9-11"/></svg>';

/* ---------- questions ---------- */
const Q={
 foam:()=>[
  {k:'plan',n:['الخطوط','Pattern','Vzorec'],q:['اختار شكل الخطوط','Choose the pattern','Izberite vzorec'],o:Object.entries(PLAN).map(([k,v])=>[k,v[0],planPic(k)])},
  {k:'top',n:['لون الوش','Face colour','Barva površine'],q:['اختار لون الأرضية','Choose the floor colour','Izberite barvo tal'],o:cols(FOAM)},
  {k:'lay',n:['الطبقات','Layers','Sloji'],q:['طبقتين ولا تلاتة؟','Two layers or three?','Dva sloja ali trije?'],o:[['2',['طبقتين','Two layers','Dva sloja'],layPic(2)],['3',['3 طبقات بلون زيادة','Three, with an extra colour','Trije, z dodatno barvo'],layPic(3)]]},
  ...(S.foam.lay==='3'?[{k:'mid',n:['اللون التالت','Third colour','Tretja barva'],q:['لون الطبقة اللي في النص','The middle layer colour','Barva srednjega sloja'],o:cols(FOAM)}]:[]),
  {k:'line',n:['لون الخطوط','Line colour','Barva črt'],q:['اختار لون الخطوط','Choose the line colour','Izberite barvo črt'],o:cols(FOAM)},
  {k:'logo',n:['اللوجو','Logo','Logotip'],q:['عايز اسم على البلاتفورم؟','A name on the platform?','Ime na ploščadi?'],o:[['none',['من غير لوجو','No logo','Brez logotipa'],logoPic(0)],['brand',['لوجو الماركة أو اسم المركب','Boat brand or name','Znamka ali ime čolna'],logoPic(1)]]}],
 uph:()=>[
  {k:'stitch',n:['الخياطة','Stitching','Šivanje'],q:['اختار شكل الخياطة','Choose the stitching','Izberite šivanje'],o:[['plain',['سادة','Plain','Gladko'],stPic('plain')],['diamond',['كابوتنيه دايموند','Diamond quilt','Diamantno prešito'],stPic('diamond')],['lines',['قنوات طولية','Channels','Vzdolžni kanali'],stPic('lines')]]},
  {k:'main',n:['اللون الأساسي','Main colour','Glavna barva'],q:['اختار لون الكنب','Choose the seat colour','Izberite barvo sedežev'],o:cols(SKIN)},
  {k:'trim',n:['لون الأطراف','Trim colour','Barva robov'],q:['اختار لون الأطراف','Choose the trim colour','Izberite barvo robov'],o:cols(SKIN)}],
 paint:()=>[{k:'c',n:PARTS.paint.n,q:['اختار لون الجسم','Choose the hull colour','Izberite barvo trupa'],o:cols(PAINT)}],
 stripe:()=>[{k:'c',n:PARTS.stripe.n,q:['اختار لون الاستيكر','Choose the graphics colour','Izberite barvo nalepk'],o:cols(LINE)}],
 dash:()=>[{k:'c',n:PARTS.dash.n,q:['اختار تشطيب التابلوه','Choose the dashboard finish','Izberite obdelavo plošče'],o:cols(DASH)}],
 canopy:()=>[{k:'c',n:PARTS.canopy.n,q:['اختار لون التندة','Choose the canopy colour','Izberite barvo tende'],o:cols(CLOTH)}]};
const S0={mode:'step',i:0,photos:['out','in',null,null],work:[],foam:{},uph:{},paint:{},stripe:{},dash:{},canopy:{},pack:null,n:0,f:{}};
let S=structuredClone(S0),urls=[],page='home',shot=0,photo='stern',cutV=0,tour='foam',tab='t1',busy=false,moving=false;
const chosen=()=>Object.keys(PARTS).filter(p=>S.work.includes(p));
const flow=()=>S.mode==='pack'?[{v:'photos',s:0},{v:'pack',s:1},{v:'review',s:3},{v:'result',s:4}]:[{v:'photos',s:0},{v:'work',s:1},...chosen().flatMap(p=>Q[p]().map(g=>({v:'pick',s:2,p,g}))),{v:'review',s:3},{v:'result',s:4}];
const MIX=[['lgray','navy','cream','navy','white','sea','navy','black'],['sand','dbrown','caramel','brown','ivory','gold','sand','wood'],['dgray','white','lgray','black','graph','white','black','black'],['greige','black','cream','red','white','red','dgray','cream']];
const shots=()=>{const out=[S];for(const m of MIX){if(out.length>=S.n)break;const v={work:S.work,foam:{...S.foam,top:m[0],line:m[1]},uph:{...S.uph,main:m[2],trim:m[3]},paint:{c:m[4]},stripe:{c:S.stripe.c==='none'?'none':m[5]},canopy:{c:m[6]},dash:{c:m[7]}};const key=x=>JSON.stringify(PARS(x));if(!out.some(o=>key(o)===key(v)))out.push(v)}return out.slice(0,S.n)};

/* ---------- live picture ---------- */
let cur=null,run=0;
const boat=n=>Boat.get(n).catch(()=>null);
function paintTo(b,to,ms=750){const id=++run;if(!cur||calm||!ms){cur=to;b.draw(to);return}const from=cur,t0=performance.now();const f=n=>{if(id!==run)return;const p=Math.min((n-t0)/ms,1),e=1-(1-p)**3;cur=Boat.mix(from,to,e);b.draw(cur);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}

/* ---------- shell ---------- */
const langs=()=>`<div class="langs" role="group" aria-label="${w('menu')}">${LANGS.map((l,i)=>`<button data-lang="${i}" lang="${l}" aria-label="${LN[i]}" aria-pressed="${i===L}">${LS[i]}</button>`).join('')}</div>`;
const themeBtn=()=>`<button type="button" class="theme-toggle" data-theme aria-pressed="${dark}" aria-label="${w(dark?'toLight':'toDark')}" title="${w(dark?'toLight':'toDark')}"><span class="sun" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg></span><span class="moon" aria-hidden="true"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg></span></button>`;
const mark='<span class="mark" dir="ltr">Gawdat Marine</span>';
const pad=(t,c='',a='')=>`<button class="pad ${c}" ${a}><span>${t}</span></button>`;

/* ---------- home ---------- */
const home=()=>`
<header class="top"><a href="#" data-go="home" aria-label="${w('brand')}">${mark}</a><nav><button data-to="tour">${w('navItems')}</button><button data-to="how">${w('navHow')}</button></nav>${langs()}${themeBtn()}<button class="team" data-go="team">${w('navTeam')}</button></header>
<main>
<section class="hero"><picture><source media="(max-aspect-ratio:17/20)" srcset="herop.jpg"><img src="hero.jpg" alt=""></picture><div class="water"></div>
 <div class="say"><h1><span><b>${w('heroA')}</b></span><span><b>${w('heroB')}</b></span></h1><p>${w('heroP')}</p></div>
 <div class="foot"><div class="lead"><p>${w('heroP')}</p>${pad(w('enter'),'light','data-to="invite"')}</div>
 <div class="dip" role="group" aria-label="${w('tryFloor')}"><span>${w('tryFloor')}</span><div>${['havan','sand','greige','dgray','navy','red'].map((k,i)=>`<button data-floor="${k}" aria-pressed="${!i}" aria-label="${T(FOAM[k])}"><i style="background:${FOAM[k][3]}"></i></button>`).join('')}</div></div></div></section>
<section class="tour" id="tour"><div class="views">${Object.entries(PARTS).map(([k,p])=>`<img src="${p.pic}.jpg" alt="" loading="lazy" data-v="${k}" class="${k===tour?'on':''}">`).join('')}</div>
 <div class="list"><h2>${w('tourH')}</h2>${Object.entries(PARTS).map(([k,p])=>`<div class="it ${k===tour?'on':''}"><h3><button data-tour="${k}" aria-expanded="${k===tour}">${T(p.n)}</button></h3><div class="ex"><p>${T(p.d)}</p></div></div>`).join('')}</div></section>
<section class="cmp" id="how"><div class="head"><h2>${w('cmpH')}</h2><p>${w('cmpP')}</p></div>
 <div class="wipe" style="--cut:50%"><img src="stern.jpg" alt="" loading="lazy"><img class="old" src="before.jpg" alt="" loading="lazy"><b class="tag l">${w('before')}</b><b class="tag r">${w('after')}</b><i class="grip"></i><input type="range" dir="ltr" min="0" max="100" value="50" aria-label="${w('cmpL')}"></div>
 <ol class="steps">${[['s1','s1p'],['s2','s2p'],['s3','s3p'],['s5','s5p']].map(([a,b])=>`<li><h3>${w(a)}</h3><p>${w(b)}</p></li>`).join('')}</ol></section>
<section class="modes">${[['A','step','helm'],['B','pack','pk1']].map(([m,k,p])=>`<article><img src="${p}.jpg" alt="" loading="lazy"><div><h2>${w('mode'+m)}</h2><p>${w('mode'+m+'p')}</p>${pad(w('start'+m),'light',`data-mode="${k}"`)}</div></article>`).join('')}</section>
<section class="invite" id="invite"><div class="deck"><h2>${w('invH')}</h2><p>${w('invP')}</p><form novalidate><label for="code">${w('code')}</label><div><input id="code" dir="ltr" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="GM-0000" aria-describedby="codeE">${pad(w('open'),'light','type="submit"')}</div><p class="err" id="codeE" role="alert"></p><button type="button" class="link" id="try">${w('codeTry')}</button></form></div></section>
</main><footer>${mark}<p>${w('proto')}</p></footer>`;

let heroB=null,heroOn=true,heroRaf=0,floor='havan';
async function heroStart(){
 const name=innerWidth/innerHeight<.85?'herop':'hero',b=await boat(name);if(!b||page!=='home')return;heroB=b;b.name=name;const box=$('.water');if(!box)return;
 cur=PARS({...DEF,foam:{...DEF.foam,top:floor}},1);b.draw(cur,0,0);box.replaceChildren(b.cv);box.classList.add('on');
 const io=new IntersectionObserver(e=>{heroOn=e[0].isIntersecting;loop()});io.observe($('.hero'));let last=0;
 const step=n=>{if(page!=='home'||heroB!==b||!heroOn||document.hidden||!b.cv.isConnected){heroRaf=0;return}if(n-last>32){last=n;b.draw(cur,n/1000,name==='hero'?.0017:.0024)}heroRaf=requestAnimationFrame(step)};
 const loop=()=>{if(!calm&&heroOn&&!heroRaf&&page==='home')heroRaf=requestAnimationFrame(step)};document.addEventListener('visibilitychange',loop);loop()}
function heroFloor(k){floor=k;for(const b of $$('[data-floor]'))b.setAttribute('aria-pressed',b.dataset.floor===k);if(!heroB)return;const to=PARS({...DEF,foam:{...DEF.foam,top:k,line:['dgray','navy','red'].includes(k)?'white':'black'}},1);
 if(calm){cur=to;heroB.draw(cur);return}const from=cur,t0=performance.now(),id=++run;const f=n=>{if(id!==run)return;const p=Math.min((n-t0)/900,1);cur=Boat.mix(from,to,1-(1-p)**3);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
function showPart(k){if(k===tour)return;tour=k;for(const i of $$('.views img')){i.classList.remove('was');if(i.classList.contains('on')&&i.dataset.v!==k)i.classList.add('was');i.classList.toggle('on',i.dataset.v===k)}
 for(const d of $$('.it')){const b=$('button',d),on=b.dataset.tour===k;d.classList.toggle('on',on);b.setAttribute('aria-expanded',on)}
 if(!calm)$(`.views [data-v=${k}]`).animate([{clipPath:'inset(0 0 100% 0)',transform:'scale(1.12)'},{clipPath:'inset(0)',transform:'none'}],{duration:1100,easing:'cubic-bezier(.6,0,.1,1)'})}

/* ---------- studio ---------- */
const STEP=['s1','s2','s3','s4','s5'];
const studio=()=>`<header class="top solid"><a href="#" data-go="home" aria-label="${w('brand')}">${mark}</a><ol class="prog">${STEP.map(s=>`<li><span>${w(s)}</span></li>`).join('')}</ol>${langs()}${themeBtn()}<button class="team" data-go="home">${w('close')}</button></header>
<main class="studio"><div class="stage"><div class="cam"><img class="base" src="before.jpg" alt=""><div class="new"></div><div class="oldv"><img src="before.jpg" alt=""></div></div><i class="grip"></i><b class="tag l">${w('before')}</b><b class="tag r">${w('after')}</b><input class="rng" type="range" dir="ltr" min="0" max="100" value="0" aria-label="${w('cmpL')}"><div class="busy" hidden><p></p><i></i></div></div>
<div class="tray"><div class="ask"><h1 tabindex="-1"></h1><p class="sub"></p></div><div class="body"></div></div>
<div class="bar"><button class="link back">${w('back')}</button><p class="why"></p>${pad('','dark go')}</div></main>`;
const VIEW={wide:[1010,720,1500,1360],foam:[800,960,920,760],uph:[900,760,800,620],paint:[1230,900,1050,800],stripe:[930,1080,820,560],dash:[1230,540,520,380],canopy:[1150,330,820,560],heroW:[930,740,1300,820]};
const SIDE=matchMedia('(min-width:900px),(min-width:600px) and (orientation:landscape)');
let look='wide',IW=2100,IH=1400;
function camera(){const st=$('.stage');if(!st)return;const W_=st.clientWidth,wide=W_>899,v=flow()[S.i]?.v,res=v==='result',side=!res&&SIDE.matches,live=v==='pick'||v==='pack',H=res?Math.min(W_*IH/IW,innerHeight*(wide?.76:.6)):side?Math.max(200,innerHeight-72-$('.bar').offsetHeight):Math.min(W_*.62,innerHeight*(live?.27:.34));st.style.height=H+'px';
 const[x,y,a,b]=VIEW[look],s=res?Math.max(W_/IW,H/IH):Math.max(Math.min(W_/a,H/b),W_/IW,H/IH),tx=Math.min(0,Math.max(W_-IW*s,W_/2-x*s)),ty=Math.min(0,Math.max(H-IH*s,H/2-y*s));const c=$('.cam');c.style.width=IW+'px';c.style.height=IH+'px';c.style.transform=`translate(${tx}px,${ty}px) scale(${s})`}
addEventListener('resize',()=>{camera();if(page==='home'&&heroB&&(innerWidth/innerHeight<.85?'herop':'hero')!==heroB.name)heroStart()});
const setCut=v=>{cutV=v;const s=$('.stage');if(!s)return;s.style.setProperty('--cut',v+'%');$('.rng').value=v;s.classList.toggle('a0',v<8);s.classList.toggle('a1',v>92)};
let sw=0;function sweep(pts){const id=++sw;if(calm){setCut(pts.at(-1)[0]);return}let i=0,a=cutV,t0=performance.now();const f=n=>{if(id!==sw)return;const[to,ms]=pts[i],p=Math.min((n-t0)/ms,1),e=p<.5?4*p**3:1-((-2*p+2)**3)/2;setCut(a+(to-a)*e);if(p===1){i++;a=to;t0=n;if(i===pts.length)return}requestAnimationFrame(f)};requestAnimationFrame(f)}
const now=()=>{const p=flow()[S.i];return p.v==='result'?shots()[shot]:p.v==='pack'||S.mode==='pack'?(S.pack===null?{work:[]}:PACKS[S.pack].s):S};
async function picture(ms){const st=$('.stage');if(!st)return;const p=flow()[S.i],set=p.v==='result'?photo:'stern',b=await boat(set);if(page!=='studio'||!$('.stage'))return;
 const v=now(),on=Object.keys(PARTS).some(k=>v.work.includes(k)&&Object.keys(v[k]||{}).length);st.classList.toggle('live',on);st.classList.toggle('result',p.v==='result');
 if(!b){if(on)$('.new').innerHTML='<img src="stern.jpg" alt="">';return}
 const box=$('.new'),swapSet=box.firstChild!==b.cv;if(swapSet){IW=b.w;IH=b.h;const old=$('.oldv');if(set==='stern')old.innerHTML='<img src="before.jpg" alt="">';else{const c=document.createElement('canvas');c.width=b.w;c.height=b.h;b.draw(OLD);c.getContext('2d').drawImage(b.cv,0,0);old.replaceChildren(c)}box.replaceChildren(b.cv);cur=null;camera()}
 paintTo(b,PARS(v),ms)}
async function thumbs(){const c=$$('canvas[data-shot]');if(!c.length)return;const b=await boat('stern');if(!b)return;const a=shots(),keep=cur;for(const x of c){if(!a[x.dataset.shot])continue;b.draw(PARS(a[x.dataset.shot]));x.getContext('2d').drawImage(b.cv,0,0,x.width,x.height)}if(keep&&photo==='stern')b.draw(keep)}
const opt=(o,on,d)=>`<button class="opt ${o[3]?'c':''}" ${d} aria-pressed="${!!on}">${o[2]}${tick}<b>${esc(T(o[1]))}</b></button>`;
const lab=(s,p,g)=>{const o=g.o.find(x=>x[0]===s[p]?.[g.k]);return o?T(o[1]):''};
const colour=(s,p,g)=>{const set={foam:FOAM,uph:SKIN,paint:PAINT,stripe:LINE,dash:DASH,canopy:CLOTH}[p],c=['plan','lay','logo','stitch'].includes(g.k)?null:set[s[p]?.[g.k]];return c&&c[3]?`<i class="dot" style="background:${c[3]}"></i>`:''};
const list=(s,ed)=>`<ul class="rows">${Object.keys(PARTS).filter(p=>s.work.includes(p)).map(p=>`<li><b>${T(PARTS[p].n)}</b><div>${Q[p]().filter(g=>!(g.k==='logo'&&s[p].logo==='none')&&s[p][g.k]!==undefined).map(g=>`<span>${colour(s,p,g)}${esc(lab(s,p,g))}</span>`).join('')}</div>${ed?`<button class="link" data-edit="${p}" aria-label="${w('edit')} ${T(PARTS[p].n)}">${w('edit')}</button>`:''}</li>`).join('')}</ul>`;
const SLOT=['phOut','phIn','phOut2','phIn2'];
const field=(k,l,a='',wide)=>`<label class="${wide?'w':''}">${w(l)}<input data-k="${k}" value="${esc(S.f[k]||'')}" ${a}></label>`;
const V={
 photos:()=>[w('phH'),w('phP'),`<div class="slots">${SLOT.map((n,i)=>{const p=S.photos[i];return p?`<div class="slot"><img src="${p==='out'?'hero.jpg':p==='in'?'before.jpg':urls[i]}" alt=""><span>${p==='own'?w(n):w(p==='out'?'phOut':'phIn')+' ('+w('sample')+')'}</span><button data-x="${i}" aria-label="${w('remove')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>`:`<label class="slot add"><input type="file" accept="image/*" multiple data-file="${i}"><b>${w('phAdd')}</b><small>${w(n)}</small></label>`}).join('')}</div><p class="tiny">${w('phNote')}</p>`],
 work:()=>[w('wkH'),w('wkP'),`<div class="parts">${Object.entries(PARTS).map(([k,p])=>`<button class="part" data-part="${k}" aria-pressed="${S.work.includes(k)}"><img src="${p.pic}.jpg" alt="">${tick}<b>${T(p.n)}</b></button>`).join('')}</div>`],
 pack:()=>[w('pkH'),w('pkP'),`<div class="packs">${PACKS.map((p,i)=>`<button class="part" data-pack="${i}" aria-pressed="${S.pack===i}"><img src="pk${i}.jpg" alt="">${tick}<b>${T(p.n)}<small>${T(p.d)}</small></b></button>`).join('')}</div>`],
 pick:p=>{const g=p.g,gs=Q[p.p]();return[T(g.q),T(PARTS[p.p].n),`${gs.length>1?`<div class="tabs">${gs.map(x=>`<button data-q="${x.k}" aria-current="${x.k===g.k}" class="${S[p.p][x.k]?'ok':''}">${T(x.n)}</button>`).join('')}</div>`:''}<div class="opts ${g.o[0][3]?'cs':''}">${g.o.map(o=>opt(o,S[p.p][g.k]===o[0],`data-o="${o[0]}"`)).join('')}</div>`]},
 review:()=>[w('rvH'),w('rvP'),`<div class="rev"><div>${S.mode==='pack'?`<h2>${T(PACKS[S.pack].n)}</h2>`:''}${list(now(),S.mode!=='pack')}${S.mode==='pack'?`<button class="link" id="repack">${w('edit')}</button>`:''}</div><div class="fields"><fieldset class="w"><legend>${w('how')}</legend><div class="seg">${[1,2,3,4].map(n=>`<button data-n="${n}" aria-pressed="${S.n===n}">${n}</button>`).join('')}</div></fieldset>${field('name','name','autocomplete="name"')}${field('wa','wa','type="tel" dir="ltr" inputmode="tel" autocomplete="tel"')}<p class="warn w" ${S.f.wa?'hidden':''}>${w('waWarn')}</p>${field('bt','bt')}${field('len','len','inputmode="numeric" dir="ltr"')}<fieldset class="w"><legend>${w('kind')}</legend><div class="seg two">${['kO','kC'].map(k=>`<button data-kind="${k}" aria-pressed="${S.f.kind===k}">${w(k)}</button>`).join('')}</div></fieldset><label class="w">${w('note')}<textarea data-k="note">${esc(S.f.note||'')}</textarea></label></div></div>`],
 result:()=>{const a=shots();return[w('rsH'),w('ready')(a.length),`<div class="res"><div><div class="thumbs">${a.map((_,i)=>`<button data-shot="${i}" aria-pressed="${i===shot}"><canvas width="360" height="240" data-shot="${i}"></canvas><b>${w('vis')} ${i+1}</b></button>`).join('')}</div><div class="seg two ph">${[['stern','pA'],['hero','pB']].map(([k,l])=>`<button data-photo="${k}" aria-pressed="${photo===k}">${w(l)}</button>`).join('')}</div></div><div><h2>${w(shot?'other':'exact')}</h2>${list(a[shot])}<div class="acts">${pad(w('send'),'dark','id="send"')}<button class="link" id="redo">${w('redo')}</button><button class="link" id="again">${w('again')}</button></div><p class="ok" role="status" hidden>${w('sent')}</p></div></div>`]}};
const can=p=>({photos:()=>S.photos.some((x,i)=>x==='out'||x==='own'&&(i===0||i===2)),work:()=>S.work.length,pack:()=>S.pack!==null,pick:()=>S[p.p][p.g.k],review:()=>S.n&&!flow().some(x=>x.v==='pick'&&!S[x.p][x.g.k])}[p.v]||(()=>1))();
const why=p=>w({photos:'needOut',work:'needWork',pack:'needPick',pick:'needPick',review:S.n?'needMore':'needN'}[p.v]);
function bar(){const p=flow()[S.i],ok=!!can(p);$('.go').disabled=!ok;$('.go span').textContent=w(p.v==='review'?'make':'next');$('.why').textContent=ok?'':why(p);$('.back').style.visibility=S.i?'':'hidden';$('.bar').hidden=p.v==='result'}
function draw(){const f=flow();S.i=Math.min(S.i,f.length-1);const p=f[S.i],[q,s,h]=V[p.v](p);$('.studio').dataset.v=p.v;$('.ask h1').textContent=q;$('.sub').textContent=s;$('.body').innerHTML=h;$$('.prog li').forEach((l,i)=>{l.className=i<p.s?'past':i===p.s?'on':'';i===p.s?l.setAttribute('aria-current','step'):l.removeAttribute('aria-current')});
 look=p.v==='pick'?p.p:p.v==='result'&&photo==='hero'?'heroW':'wide';bar();thumbs();$('.tabs [aria-current=true]')?.scrollIntoView({block:'nearest',inline:'center'})}
const kids=()=>[$('.ask h1'),$('.sub'),...$$('.body .slot,.body .part,.body .opt,.body .rows li,.fields>*,.thumbs button,.tabs')];
async function go(i){if(moving)return;moving=true;const dir=(i<S.i?-1:1)*(L?1:-1);
 if(!calm)await $('.tray').animate([{opacity:1,transform:'none'},{opacity:0,transform:`translateX(${-28*dir}px)`}],{duration:200,easing:'ease-in',fill:'forwards'}).finished.catch(()=>{});
 S.i=i;draw();camera();picture(900);scrollTo({top:0,behavior:'instant'});$('.tray').getAnimations().forEach(a=>a.cancel());
 if(!calm)kids().forEach((e,n)=>e.animate([{opacity:0,transform:`translateX(${36*dir}px)`},{opacity:1,transform:'none'}],{duration:620,delay:Math.min(n*32,420),easing:EASE,fill:'backwards'}));
 $('.ask h1').focus({preventScroll:true});moving=false}
function make(){const b=$('.busy'),L3=['w1','w2','w3'];$('.go').disabled=true;$('.back').style.visibility='hidden';look='wide';camera();scrollTo({top:0,behavior:calm?'instant':'smooth'});b.hidden=false;busy=true;let n=0;
 const t=()=>{if(page!=='studio'){busy=false;return}if(n<3){$('p',b).textContent=w(L3[n]);say(w(L3[n]));b.style.setProperty('--p',n/3);requestAnimationFrame(()=>requestAnimationFrame(()=>b.style.setProperty('--p',(n)/3)));n++;setTimeout(t,1050)}else{b.hidden=true;busy=false;shot=0;photo='stern';setCut(100);go(S.i+1).then(()=>sweep([[100,300],[0,1700],[50,1000]]))}};t()}

/* ---------- team ---------- */
const team=()=>`<main class="gate"><img src="side.jpg" alt=""><div class="panel"><header>${`<a href="#" data-go="home">${mark}</a>`}<div class="hdr-tools">${langs()}${themeBtn()}</div></header><div><h1 tabindex="-1">${w('tmH')}</h1><p>${w('tmP')}</p><label>${w('mail')}<input dir="ltr" readonly placeholder="name@company.com"></label><label>${w('pass')}<input dir="ltr" readonly placeholder="••••••••"></label>${pad(w('signin'),'dark','id="signin"')}<p class="tiny">${w('tmNote')}</p></div></div></main>`;
const inv=[{c:'GM-2417',m:'modeA',a:2,b:4,l:'cust',n:1},{c:'GM-1986',m:'modeB',a:1,b:1,l:'cust',n:2},{c:'GM-3052',m:'modeA',a:0,b:4,l:'cust',n:3}];
const mem=[['r1',40],['r2',15],['r2',15],['r3',25]],cfg={bn:'Gawdat Marine',wa:'',wm:'Gawdat Marine Studio',acc:'a2'};let nMode='modeA',nUse=4;
const REC=[[0,24,'stSent'],[2,31,'stSeen'],[1,27,'stNew'],[3,22,'stSeen']];
const office=()=>`<header class="top solid"><a href="#" data-go="home" aria-label="${w('brand')}">${mark}</a><nav class="otabs">${['t1','t2','t3','t4'].map(t=>`<button data-tab="${t}" aria-current="${t===tab}">${w(t)}</button>`).join('')}</nav>${langs()}${themeBtn()}<button class="team" data-go="home">${w('close')}</button></header><main class="office">${O[tab]()}</main>`;
const O={
 t1:()=>`<h1 tabindex="-1">${w('t1')}</h1><p class="sub">${w('t1p')}</p><div class="gal">${REC.map(([p,f,s],i)=>`<figure class="${i?'':'big'}"><img src="pk${p}.jpg" alt=""><figcaption><b>${w('feet')(f)}</b><span>${T(PACKS[p].n)}، ${w('nParts')(6)}</span><em class="${s}">${w(s)}</em></figcaption></figure>`).join('')}</div>`.replaceAll('،',L?',':'،'),
 t2:()=>`<h1 tabindex="-1">${w('t2')}</h1><p class="sub">${w('t2p')}</p><div class="cols"><form class="mk"><h2>${w('nInv')}</h2><label>${w('lab')}<input id="il" autocomplete="off"></label><fieldset><legend>${w('way')}</legend><div class="seg two">${['modeA','modeB'].map(m=>`<button type="button" data-im="${m}" aria-pressed="${m===nMode}">${w(m)}</button>`).join('')}</div></fieldset><fieldset><legend>${w('uses')}</legend><div class="seg">${[1,2,4,8].map(n=>`<button type="button" data-iu="${n}" aria-pressed="${n===nUse}">${n}</button>`).join('')}</div></fieldset>${pad(w('mk'),'dark','type="submit"')}</form><ul class="invs">${inv.map((v,i)=>`<li><div><b dir="ltr">${v.c}</b><span>${esc(v.t||w(v.l)+' '+v.n)}</span></div><div><span>${w(v.m)}</span><span>${w('used')(v.a,v.b)}</span></div><button class="link" data-copy="${i}">${w('copy')}</button></li>`).join('')}</ul></div>`,
 t3:()=>`<h1 tabindex="-1">${w('t3')}</h1><p class="sub">${w('t3p')}</p><ul class="mems">${mem.map(([r,n],i)=>`<li><b>${w('mem')} ${i+1}</b><span>${w(r)}</span><div class="num"><button data-d="${i},-5" aria-label="${w('less')}">−</button><output>${n}</output><button data-d="${i},5" aria-label="${w('more')}">+</button><span>${w('perDay')}</span></div></li>`).join('')}</ul>`,
 t4:()=>`<h1 tabindex="-1">${w('t4')}</h1><p class="sub">${w('t4p')}</p><div class="cols"><div class="mk"><label>${w('bn')}<input data-cfg="bn" value="${esc(cfg.bn)}"></label><label>${w('wa')}<input data-cfg="wa" type="tel" dir="ltr" value="${esc(cfg.wa)}"></label><label>${w('wm')}<input data-cfg="wm" value="${esc(cfg.wm)}"></label><fieldset><legend>${w('acc')}</legend><div class="seg three">${['a1','a2','a3'].map(a=>`<button data-acc="${a}" aria-pressed="${cfg.acc===a}">${w(a)}</button>`).join('')}</div></fieldset></div><figure class="wmk"><img src="stern.jpg" alt=""><span>${esc(cfg.wm)}</span></figure></div>`};

/* ---------- moving between pages ---------- */
const PG={home,studio,team,office};
function lang(){document.documentElement.lang=LANGS[L];document.documentElement.dir=L?'ltr':'rtl'}
function mount(){lang();applyTheme();$('#app').innerHTML=PG[page]();document.body.className='p-'+page;heroB=null;cur=null;run++;
 if(page==='home'){heroStart();watch()}if(page==='studio'){IW=2100;IH=1400;draw();setCut(flow()[S.i].v==='result'?50:0);camera();picture(0);requestAnimationFrame(()=>requestAnimationFrame(()=>$('.stage')?.classList.add('move')))}}
async function swap(f){if(moving)return;const run_=()=>{f();mount();scrollTo({top:0,behavior:'instant'})};if(!calm&&document.startViewTransition){moving=true;const v=document.startViewTransition(run_);await v.finished.catch(()=>{});moving=false}else run_();$('h1[tabindex]')?.focus({preventScroll:true})}
const to=(p,f)=>swap(()=>{f?.();page=p});
function watch(){const h=$('.top');const io=new IntersectionObserver(e=>h.classList.toggle('stuck',!e[0].isIntersecting),{rootMargin:'-72px 0px 0px'});io.observe($('.hero'))}
const enter=m=>to('studio',()=>{S={...structuredClone(S0),mode:m};shot=0;photo='stern'});
const keep=()=>{const y=scrollY,x=$('.tabs')?.scrollLeft;draw();scrollTo({top:y,behavior:'instant'});if(x!=null&&$('.tabs'))$('.tabs').scrollLeft=x};
const press=(a,b)=>{for(const x of $$(a))x.setAttribute('aria-pressed',x===b)};
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;if(b.tagName==='A')e.preventDefault();if(busy&&d.go!=='home')return;
 if(d.lang){if(+d.lang===L)return;const y=scrollY;swap(()=>{L=+d.lang}).then(()=>{});requestAnimationFrame(()=>scrollTo({top:page==='home'?y:0,behavior:'instant'}))}
 else if(d.theme!==undefined){dark=!dark;try{localStorage.setItem('gm_theme',dark?'dark':'light')}catch{}applyTheme();say(w(dark?'toDark':'toLight'))}
 else if(d.go)to(d.go)
 else if(d.to)$('#'+d.to).scrollIntoView({behavior:calm?'instant':'smooth'})
 else if(d.floor)heroFloor(d.floor)
 else if(d.tour)showPart(d.tour)
 else if(d.mode)enter(d.mode)
 else if(b.id==='try'){$('#code').value='GM-2417';$('#codeE').textContent='';enter('step')}
 else if(b.classList.contains('back')){sw++;setCut(0);go(S.i-1)}
 else if(b.classList.contains('go')){const p=flow()[S.i];if(!can(p))return;p.v==='review'?make():go(S.i+1)}
 else if(d.x){S.photos[d.x]=null;keep()}
 else if(d.part){const k=d.part;S.work=S.work.includes(k)?S.work.filter(x=>x!==k):[...S.work,k];b.setAttribute('aria-pressed',S.work.includes(k));bar();picture()}
 else if(d.pack){S.pack=+d.pack;press('[data-pack]',b);bar();picture()}
 else if(d.o){const p=flow()[S.i];S[p.p][p.g.k]=d.o;if(p.g.k==='lay'&&d.o==='2')delete S.foam.mid;press('.opt',b);$('.tabs [aria-current=true]')?.classList.add('ok');if(p.g.k==='lay')keep();bar();picture();say(T(p.g.o.find(o=>o[0]===d.o)[1]))}
 else if(d.q){const p=flow()[S.i];go(flow().findIndex(x=>x.p===p.p&&x.g?.k===d.q))}
 else if(d.edit)go(flow().findIndex(x=>x.p===d.edit))
 else if(b.id==='repack')go(1)
 else if(d.n){S.n=+d.n;press('[data-n]',b);bar()}
 else if(d.kind){S.f.kind=d.kind;press('[data-kind]',b)}
 else if(d.shot){shot=+d.shot;keep();picture()}
 else if(d.photo){photo=d.photo;press('[data-photo]',b);look=photo==='hero'?'heroW':'wide';picture(0).then(()=>{camera();sweep([[100,10],[50,1200]])})}
 else if(b.id==='send'){const o=$('.ok');o.hidden=false;o.scrollIntoView({block:'nearest',behavior:'smooth'})}
 else if(b.id==='redo'){sw++;setCut(0);photo='stern';go(1)}
 else if(b.id==='again')enter(S.mode)
 else if(b.id==='signin')to('office')
 else if(d.tab)swap(()=>{tab=d.tab})
 else if(d.im){nMode=d.im;press('[data-im]',b)}
 else if(d.iu){nUse=+d.iu;press('[data-iu]',b)}
 else if(d.copy){const done=()=>{b.textContent=w('copied');say(w('copied'));setTimeout(()=>b.textContent=w('copy'),1600)};navigator.clipboard?.writeText(inv[d.copy].c).then(done,done)}
 else if(d.d){const[i,x]=d.d.split(',').map(Number);mem[i][1]=Math.max(0,mem[i][1]+x);b.parentNode.querySelector('output').textContent=mem[i][1]}
 else if(d.acc){cfg.acc=d.acc;press('[data-acc]',b)}});
document.addEventListener('submit',e=>{e.preventDefault();if($('#code')&&e.target.contains($('#code'))){if(!$('#code').value.trim()){$('#codeE').textContent=w('codeBad');$('#code').focus();return}enter('step')}
 else{let c;do c='GM-'+(1000+Math.floor(Math.random()*9000));while(inv.some(v=>v.c===c));inv.unshift({c,m:nMode,a:0,b:nUse,l:'cust',n:inv.length+1,t:$('#il').value.trim()});$('.office').innerHTML=O.t2();say(c);if(!calm)$('.invs li').animate([{opacity:0,transform:'translateY(-18px)'},{opacity:1,transform:'none'}],{duration:600,easing:EASE})}});
document.addEventListener('input',e=>{const t=e.target;if(t.matches('.wipe input'))t.parentNode.style.setProperty('--cut',t.value+'%');else if(t.matches('.rng')){sw++;setCut(+t.value)}else if(t.dataset.k){S.f[t.dataset.k]=t.value;if(t.dataset.k==='wa')$('.warn').hidden=!!t.value}else if(t.dataset.cfg){cfg[t.dataset.cfg]=t.value;if(t.dataset.cfg==='wm')$('.wmk span').textContent=t.value}});
document.addEventListener('change',e=>{let i=e.target.dataset.file;if(i===undefined)return;i=+i;for(const f of e.target.files){while(i<4&&S.photos[i])i++;if(i>3)break;urls[i]=URL.createObjectURL(f);S.photos[i]='own'}keep()});
/* a new version of the page keeps what the person had typed and chosen */
const hot=window.claude?.hot;hot?.snapshot?.(()=>({S:{...S,photos:S.photos.map(x=>x==='own'?null:x)},L,page,tab,shot,floor}));
const start=d=>{if(d?.S?.work){S={...structuredClone(S0),...d.S};L=d.L||0;page=PG[d.page]?d.page:'home';tab=d.tab||'t1';shot=d.shot||0;floor=d.floor||floor}mount()};
hot?.ready?hot.ready(start):start(hot?.data);
}
