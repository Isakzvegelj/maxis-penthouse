(()=>{
'use strict';
function localLink(url,t,cls){return `<a class="${cls}" href="${url}">${t} ${ico('arrow')}</a>`}
'use strict';
const urls={"adora": "https://www.adorabled.com/", "pomona": "https://villa-pomona-bled.com/", "isak": "https://isakzvegelj.com/", "gallery": "https://gallerybled.com/", "maxis": "https://maxisbled.com/", "breakfast": "https://adorabreakfast.com/", "zakistar": "https://try.zakistar.com/"};
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)],stage=$('#stage'),urlFor=name=>'/design26/photos/'+(name.includes('.')?name:name+'.webp'),num=n=>String(n).padStart(2,'0');
const titles={adora:'Villa Adora',pomona:'Villa Pomona',isak:'Isak Žvegelj',gallery:'Galerija Omerzel',maxis:'Maxis Penthouse'};
const key='maxis',live=urls[key],siteName=titles[key];
const routes={
 adora:{hotel:'The hotel',rooms:'Rooms & suites',dining:'Dining',events:'Private stays',contact:'Contact'},
 pomona:{bedrooms:'Stays',garden:'Pool & sauna',gallery:'Gallery',visit:'Location',contact:'Contact'},
 isak:{about:'About',results:'Results',media:'Media',projects:'Websites',creator:'Creator',contact:'Work with me'},
 gallery:{collection:'Collection',about:'About',visit:'Plan a visit',contact:'Contact'},
 maxis:{'stay-info':'Apartment',gallery:'Gallery',reviews:'Reviews',visit:'Bled guide',book:'Check dates'}
}[key];
const purposes={adora:'Plan a stay',pomona:'Plan a stay',isak:'Work with me',gallery:'Collection',maxis:'Check dates'};
const addresses={adora:['Cesta svobode 35','evita.vilebled@gmail.com','+386 51 603 858'],pomona:['Črtomirova ulica 2','info@villa-pomona-bled.com'],gallery:['Cesta svobode 19','info@gallerybled.com','+386 40 855 755'],maxis:['Prešernova cesta 15','info@maxisbled.com']};
document.body.dataset.site=key;
stage.classList.add(key);

const paths={
 arrow:'M3 12h18m-7-7 7 7-7 7',north:'M5 19 19 5M6 5h13v13',left:'M21 12H3m7-7-7 7 7 7',
 down:'M12 3v18m-7-7 7 7 7-7',plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 sun:'M12 2v3m0 14v3M2 12h3m14 0h3M5 5l2 2m10 10 2 2M5 19l2-2M17 7l2-2M12 8a4 4 0 1 1 0 8 4 4 0 1 1 0-8',
 zoom:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 waves:'M2 11Q4 8 7 11T12 11T17 11T22 11 M2 16Q4 13 7 16T12 16T17 16T22 16',
 tick:'M4 12l5 5L20 6',
 pin:'M19 10c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 14 0ZM12 7a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5',
 bed:'M2 20V6m0 11h20v3m0-4v-3a3 3 0 0 0-3-3H11v7M6.5 9a2 2 0 1 0 0 4 2 2 0 1 0 0-4',
 car:'M3 18v2m18-2v2M2 17v-6l3-6h14l3 6v6H2Zm0-6h20M6 14h2m8 0h2',
 guests:'M9 4a3 3 0 1 1 0 6 3 3 0 1 1 0-6M2 20c0-9 14-9 14 0m0-16c4 0 4 6 0 6m2 4q4 1 4 6',
 clock:'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20m0 4v6l4 2'
};
function ico(name){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[name]+'"/></svg>'}
function link(url,label,cls=''){if(url.startsWith(live)&&url!==live&&['cta','under','inline'].includes(cls)) return heroLink(url,label,cls);return '<a target="_blank" rel="noopener noreferrer" href="'+url+'" class="'+cls+'">'+label+'</a>'}
const el=(tag,cls,contents)=>'<'+tag+' class="'+cls+'">'+contents+'</'+tag+'>';
const div=(cls,c)=>el('div',cls,c), pic=(src,alt,cls='')=>'<img src="'+urlFor(src)+'" alt="'+alt+'" class="'+cls+'">';
const label=s=>el('p','eyebrow',s), title=s=>el('h1','title',s), body=s=>el('p','body',s);
const cta=(href,txt)=>link(href,txt+ico('arrow'),'cta');
function masthead(brand,nav){return el('header','mast',div('brand',brand)+el('nav','',nav.map(([text,href])=>link(href,text)).join('')))}
function controls(len){return div('arrows','<button data-dir="-1" aria-label="Previous view">'+ico('left')+'</button><span><b data-index>01</b> / '+num(len)+'</span><button data-dir="1" aria-label="Next view">'+ico('arrow')+'</button>')}
function pick(opts,cls='tabs'){return div(cls,opts.map((t,i)=>'<button data-idx="'+i+'" aria-pressed="'+(i===0)+'" '+(i===1?'':'')+'>'+t+'</button>').join(''))}
function status(cls=''){return '<div class="status '+cls+'" aria-live="polite" aria-atomic="true"></div>'}
function visual(cls=''){return div('visual '+cls,'')}
function appear(elem,html){
 elem.innerHTML=div('fresh',html)
}
function changeImage(src,alt){
 const frame=stage.querySelector('.visual');
 if(!frame||frame.dataset.last===src)return;
 const image=new Image();image.alt=alt;image.src=urlFor(src);frame.dataset.last=src;
 const old=frame.querySelector('img:last-of-type');
 if(!old){frame.append(image);return}
 image.decode().catch(()=>{}).then(()=>{
  if(!frame.isConnected||frame.dataset.last!==src)return;
  frame.replaceChildren(old,image);
  old.alt='';image.className='incoming';
  setTimeout(()=>{if(image===frame.lastElementChild)old.remove()},850);
 });
}
function sequence(rows,update){
 let active=0;
 const draw=next=>{
  const n=rows.length;active=(next+n)%n;
  stage.querySelectorAll('[data-idx]').forEach(x=>x.setAttribute('aria-pressed',String(+x.dataset.idx===active)));
  stage.querySelectorAll('[data-index]').forEach(x=>x.textContent=num(active+1));
  stage.style.setProperty('--pos',active);
  stage.style.setProperty('--progress',((active+1)/n*100)+'%');
  stage.dataset.slide=active;update(rows[active],active)
 };
 stage.querySelectorAll('[data-dir],[data-idx]').forEach(x=>x.onclick=()=>draw(x.dataset.dir?active+Number(x.dataset.dir):Number(x.dataset.idx)));
 let touch;
 const frame=stage.querySelector('.visual');
 if(frame){
  frame.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
  frame.addEventListener('touchend',e=>{if(!touch)return;let dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)draw(active+(dx<0?1:-1));touch=null},{passive:true});
 }
 draw(0);return draw
}
const logoA='Villa Adora';
const templates={};
function build(id){stage.replaceChildren();stage.removeAttribute('style');templates[id](urls[id])}
templates.maxis=u=>{
 const photos=[['maxis0','Living room'],['maxis6','Bedroom'],['maxis-balcony','Balcony']];
 stage.innerHTML=masthead('Maxis<span>Penthouse</span>',[['Gallery',u+'#gallery'],['Pricing',u+'#book'],['Contact',u+'#contact']])+div('split',div('copyblock',label(ico('pin')+'Lake Bled, Slovenia')+title('Above the rooftops <i>of Bled.</i>')+body('A top-floor apartment for two, a short walk from the lake.')+div('facts',[['bed','One bedroom'],['sun','Private balcony'],['car','Two parking spaces']].map(([i,t])=>el('span','',ico(i)+t)).join(''))+div('actions',cta(u+'#book','Check dates')+link(u+'#stay-info','Stay details','under'))+el('p','note','Free parking · No kitchen'))+div('tour',visual()+div('tourfoot',status()+pick(photos.map(([img,n])=>pic(img,n)),'thumbs'))));
 sequence(photos,([img,name],i)=>{changeImage(img,'Maxis Penthouse · '+name);appear($('.status'),'<small>'+num(i+1)+' / 03</small>'+name)})
};

paths.close='M5 5l14 14M19 5 5 19';paths.menu='M2 8h20M2 16h20';paths.up='M12 21V3m-7 7 7-7 7 7';paths.save='M5 21V3h14v18l-7-5Z';
const pages={},collections={},modal=$('#modal'),panel=$('#panel');
const local=(id,t,c='')=>`<a href="#${id}" class="${c}">${t}</a>`;
const ext=(url,t,c='line')=>link(url,t+ico('north'),c);
const action=(cmd,t,c='line',icon='arrow',extra='')=>`<button class="${c}" data-act="${cmd}" ${extra}>${t}${icon?ico(icon):''}</button>`;
const img=(name,alt='',cls='')=>`<img loading="lazy" decoding="async" class="${cls}" src="${urlFor(name)}" alt="${alt}">`;
const kicker=t=>el('p','kicker',t),copy=t=>el('p','prose',t),intro=(sub,t,s='')=>div('intro',kicker(sub)+el('h2','display',t)+(s?copy(s):''));
const section=(id,c,s)=>`<section class="${c}" id="${id}">${s}</section>`;
const tabs=(id,opts)=>`<div class="filter" id="${id}" role="group" aria-label="Filter by ${id}">${opts.map((t,i)=>`<button aria-pressed="${i===0}" data-filter="${id}" data-i="${i}">${t}</button>`).join('')}</div>`;
const row=(a,b)=>`<div class="item"><dt>${a}</dt><dd>${b}</dd></div>`;
const list=pairs=>el('dl','detailList',pairs.map(v=>row(...v)).join(''));
const faq=items=>section('faq','wrap faq',intro('Before you arrive','Good to <i>know.</i>')+div('answers',items.map(([q,a])=>`<details><summary>${q}${ico('plus')}</summary>${copy(a)}</details>`).join('')));
const note=t=>el('p','small',t);
const menus=()=>Object.entries(routes).map(([k,t])=>local(k,t)).join('');
const menuToggle=action('menu',ico('menu'),'menuToggle','', 'aria-label="Open menu"');
const findUs=()=>ext('https://maps.google.com/?q='+encodeURIComponent(addresses[key][0]+', Bled, Slovenia'),'Directions');
const inquire=(subject,t='Enquire',c='line')=>action('draft',t,c,'arrow','data-subject="'+subject+'"');
const strip=(id,photos,limit=photos.length)=>{collections[id]=photos;return div('strip',photos.slice(0,limit).map(([file,t],i)=>action('photos',img(file,t)+`<span>${i===limit-1&&photos.length>limit?'View all '+photos.length+' photos':t}${ico('zoom')}</span>`,'shot','','data-set="'+id+'" data-at="'+i+'"')).join(''))};
const contact=(heading,subject,desc='')=>{
 let [street,mail,tel]=addresses[key];
 return section('contact','wrap contact',div('reach',intro('Contact',heading,desc)+inquire(subject,'Prepare an enquiry','solid'))+div('address',kicker('Bled · Slovenia')+el('h3','',street+'<br>4260 Bled')+findUs()+div('ways',`<a href="mailto:${mail}">${mail}</a>`+(tel?`<a href="tel:${tel.replaceAll(' ','')}">${tel}</a>`:''))))};
const modalTitle=t=>`<h2 class="display" id="modalHeading">${t}</h2>`;
function show(html,type=''){
 modal.className=type;panel.innerHTML=html;modal.scrollTop=0;
 if(!modal.open)modal.showModal();else $('#close').focus({preventScroll:true})
}
function openMenu(){
 show(modalTitle(siteName)+`<nav class="menuList">${menus()}</nav>`+"<a href=\"/sl.html\" hreflang=\"sl\" class=\"line\">Sloven\u0161\u010dina</a>",'side')
}
function draft(subject){
 const sport=key==='isak',hotel=key==='adora'||key==='pomona'||key==='maxis',visit=key==='gallery'&&!subject.startsWith('GO-');
 const prompt=sport?(subject==='Sponsorship'?'My brand, partnership goals and timing':'My current website, goals, budget and launch date'):hotel?'My dates, number of guests and any questions':visit?'Preferred day and time':'Questions about the work or a viewing';
 const base=sport?'Hello Isak,':key==='gallery'?'Hello Anton,':'Hello '+siteName+',';
 const ask=sport?(subject==='Sponsorship'?'I’d like to discuss a sponsorship and see your partnership deck.':'I’d like to discuss a website project.'):(key==='gallery'&&!visit?'Could you share the price, dimensions and availability for '+subject+'?':'I’d like to ask about '+subject+'.');
 const recipient=sport?(subject==='Sponsorship'?'sponsor@isakzvegelj.com':'inquire@isakzvegelj.com'):addresses[key][1];
  show(kicker(siteName)+modalTitle('Your enquiry')+copy(subject)+`<label class="msg">${prompt}<textarea id="msg" rows="7"></textarea></label>`+div('actions',action('copy','Copy message','solid','')+`<a class="line" id="compose">Open email app ${ico('north')}</a>`)+note('Review and send the draft in your email app.')+'<div role="status" id="copied"></div>','side');
 const msg=$('#msg');
 const fields=sport?(subject==='Sponsorship'?['Brand','Partnership goals','Timing']:['Business and current website','Main goal','Budget range','Ideal launch date']):hotel?['Preferred arrival','Departure','Guests'+(subject.includes('entire Villa Pomona')?' (up to 8)':key==='maxis'?' (up to 2)':''),'Questions or requests']:visit?['Preferred day','Time']:['Further questions'];
 msg.value=base+'\n\n'+ask+'\n\n'+fields.map(f=>f+' — ').join('\n');
 function sync(){$('#compose').href='mailto:'+recipient+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg.value);$('#copied').textContent=''}
 sync();msg.oninput=sync;
}
async function copyMsg(){
 let ok=false;
 try{await navigator.clipboard.writeText($('#msg').value);ok=true}catch{if($('#msg')){$('#msg').select();try{ok=document.execCommand('copy')}catch{}}}
 if($('#copied'))$('#copied').textContent=ok?'Copied to clipboard.':'The draft is selected. Use Copy on your device.'
}
const pager=(i,n,caption='')=>div('pager',action('prev','','circle','left','aria-label="Previous"')+`<span aria-live="polite">${num(i+1)} &nbsp;/&nbsp; ${num(n)}${caption?' &nbsp; '+caption:''}</span>`+action('next','','circle','arrow','aria-label="Next"'));
let step=null;
function viewer(id,i=0){
 const items=collections[id],n=items.length;
 const update=d=>{i=(i+d+n)%n;const [src,t]=items[i];
 panel.innerHTML=`<h2 class="sr" id="modalHeading">${t}</h2>`+img(src,t,'fullImg')+pager(i,n,t)};
 show('','lightbox');step=update;update(0)
}
function bottom(){
 const extra=[["#availability", "Calendar"], ["#pricing", "Rates"], ["weather.html", "Weather"], ["bled-planner.html", "Day planner"], ["sl.html", "Slovenščina"]];
 return div('wrap footer',div('footerTop',local('top',siteName,'sig')+local('top','Back to top '+ico('up'),'line'))+div('sitemap',`<nav>${menus()}</nav>`+el('nav','',extra.map(([a,t])=>`<a href="${a}">${t}</a>`).join('')))+div('fine',`<span>© 2026 ${siteName}</span><a href="/design26/credits.html">Font licences</a>`))
}
let stays=[];
function openBook(selection=-1){
 const opt=stays[selection],isA=key==='adora',allRooms=key!=='maxis';
 const line=opt?opt.name+(opt.ref?' · '+opt.ref:''):siteName;
 const image=opt?opt.image:({adora:'afternoon',pomona:'pomona6',maxis:'maxis7'})[key];
 const dest=opt?'/?room='+encodeURIComponent(opt.slug)+'#book':'#book';
 show(kicker('Direct booking')+modalTitle(line)+img(image,line,'leadPhoto')+
 (allRooms?`<label class="msg">Accommodation<select id="choose"><option value="-1">All rooms</option>${stays.map((s,i)=>`<option value="${i}" ${i===selection?'selected':''}>${s.name}${s.ref?' · '+s.ref:''}</option>`).join('')}</select></label>`:list([['Sleeps','2 guests'],['Included','2 parking spaces'],['Kitchen','Coffee facilities only']]))+
 copy('Choose dates and guests in the booking form. You’ll see the price and conditions there before confirming.')+
 div('actions',localLink(dest,'Continue to booking','solid')+inquire(line,'Ask a question')),'side');
 if($('#choose'))$('#choose').onchange=e=>{openBook(+e.target.value);$('#choose').focus()}
}
const maxPhotos=[['maxis3','The living space'],['maxis6','The bedroom'],['maxis8','The bathroom'],['maxis-balcony','Private balcony'],['maxis10','The view'],['maxis4','The house'],['maxis7','Skylights'],['maxis9','Natural light'],['maxis11','Dining area'],['maxis2','Balcony doors'],['maxis0','The lounge']];
const reviews=[['Very comfortable place that was close to downtown.','United States'],['Modern furnishings, quiet place to rest.','Czech Republic'],['Wonderfully designed and very clean.','Turkey']];
let review=0;
function quote(d){
 review=(review+d+reviews.length)%reviews.length;
 const [q,n]=reviews[review];$('#review').innerHTML=`<blockquote class="fade">“${q}”</blockquote><p>Guest from ${n} · Booking.com</p>`;
 $('#reviewNo').textContent=num(review+1)+' / 03'
}
const tourURL='https://momento360.com/e/uc/481cbc3a7614411aabf48dd145ebda7f';
const guide=[
 ['By the lake','Walk down to Grajsko beach for a swim, then head up towards Bled Castle. Stop at a bakery on your way back.','bled-guide.html','Read the Bled guide'],
 ['Check the weather','See the latest conditions before choosing between the lake, a hillside walk and a long café lunch.','weather.html','See Bled weather'],
 ['Plan a day out','Choose what to do around Bled and put together an itinerary for your stay.','bled-planner.html','Open the day planner']
];
function renderGuide(i){const [n,t,url,a]=guide[i];$('#day').innerHTML=div('fade',el('h3','',n)+copy(t)+ext(live+url,a))}
pages.maxis=()=>section('stay-info','wrap pair stayInfo',img('maxis7','Daylight streaming through the roof windows')+div('text',intro('The apartment','Your place <i>for two.</i>','Open the balcony door for a view over the gardens. Inside, skylights bring light onto the wooden floors and a separate bedroom gives you space to sleep in.')+list([['Sleep','One double bedroom'],['Bathroom','One, with shower'],['Comfort','Air conditioning and Wi-Fi'],['Parking','Two free spaces'],['Food & drink','Coffee facilities, no kitchen']])+action('reserve','Check dates','line')))+
 section('gallery','wrap photoGrid',div('align',intro('In pictures','Take a <i>look around.</i>')+action('photos','All photos','line','zoom','data-set="max"'))+strip('max',maxPhotos,5)+ext(tourURL,'Open the 360° tour','solid'))+
 section('dates','wrap reservation',intro('Pricing & availability','Check your <i>dates.</i>','See open dates on the calendar. The direct booking page shows the total price, applicable charges and cancellation terms for your stay.')+div('bookActions',action('reserve','Dates and pricing','solid')+local('availability','Live calendar','line')))+
 section('reviews','wrap reviews',kicker('Guest reviews')+'<div id="review" aria-live="polite"></div>'+div('pager',action('review','','circle','left','data-at="-1" aria-label="Previous review"')+'<span id="reviewNo"></span>'+action('review','','circle','arrow','data-at="1" aria-label="Next review"'))+ext('https://www.booking.com/hotel/si/maxis-penthouse-with-castle-view.sl.html','More on Booking.com'))+
 section('visit','wrap pair bled',div('text',intro('Bled guide','Out <i>on foot.</i>')+tabs('plan',['Explore','Weather','Planner'])+'<div id="day" aria-live="polite"></div>')+img('maxis10','The green hills around Bled'))+
 faq([['When can I check in?','Arrive from 15:00 and check out by 10:00. Contact us to ask about earlier arrival or a later departure.'],['Is there a kitchen?','There are coffee-making facilities, but no kitchen. Bakeries, cafés and restaurants are a short walk away.'],['Can I park on site?','Your stay includes two free private parking spaces.'],['Can I bring my pet?','Pets and smoking are not permitted in the penthouse.'],['How far is the lake?','Grajsko beach is a few minutes away on foot.'],['What is the cancellation policy?','The policy depends on the terms you choose at booking. Check the full price, tourist tax and cleaning fee before confirming.']])+
 contact('Ask <i>the host.</i>','a stay at Maxis Penthouse','Get in touch about dates, parking or finding the apartment.');

function wireHero(){
 const bar=$('.mast'),logo=$('.mast .brand'),brand=logo.innerHTML;
 bar.innerHTML=local('top',brand,'brand')+el('nav','',menus())+menuToggle;
 const primary=key==='isak'?'contact':key==='gallery'?'collection':'book';
 const dock=$('#dock');
 dock.innerHTML=local('top',siteName,'dockName')+el('nav','',menus())+local(primary,purposes[key],'jump')+menuToggle+'<div class="scrollTrack"></div>';
 for(const menu of [bar,dock]){
  menu.querySelector('.menuToggle').insertAdjacentHTML('beforebegin','<a class="langLink" hreflang="sl" href="/sl.html">SL</a>');
 }
 const scrolled=()=>{
  const past=stage.getBoundingClientRect().bottom<60;dock.classList.toggle('on',past);dock.inert=!past;
  dock.style.setProperty('--reading',Math.min(1,Math.max(0,scrollY/(document.documentElement.scrollHeight-innerHeight))));
 };window.addEventListener('scroll',scrolled,{passive:true});window.addEventListener('resize',scrolled);scrolled();
 if(key==='maxis')$('.tour .visual').insertAdjacentHTML('afterend',action('heroZoom','','heroZoom','zoom','aria-label="Open full-size photo"'));
 if(key==='gallery')$('.wall .actions').insertAdjacentHTML('afterbegin',action('featured','View work','solid'));
}
function heroLink(url,t,c){
 const part=url.slice(live.length),id=part.replace(/^#/,'');
 if(part.endsWith('.html'))return action('heroDetail',t,c,'');
 if(id==='book')return action('heroBook',t,c,'');
 return local(id==='gallery/'?'collection':id==='contact/'?'visit':id,t,c)
}
function bootstrap(){
 build(key);const sections=pages[key]();if(!$('#content').children.length)$('#content').innerHTML=sections;if(!$('footer').children.length)$('footer').innerHTML=bottom();$('#close').innerHTML=ico('close');
 wireHero();
 quote(0);renderGuide(0);
 const motion=window.matchMedia('(prefers-reduced-motion:no-preference)');
 if(motion.matches&&'IntersectionObserver' in window){
  let io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('revealed');io.unobserve(e.target)}}),{rootMargin:'0px 0px -3% 0px'});
  all('#content .intro,.roomCard,.strip .shot,.storyPictures,.edgePic,.projectBio,.partner .partGrid section,.raceZone .race,.stayInfo>img,.arch,.bio>img').forEach(n=>{n.classList.add('reveal');io.observe(n)})
 }
 if(location.hash){let dest=document.getElementById(location.hash.slice(1));if(dest)requestAnimationFrame(()=>dest.scrollIntoView({behavior:'instant'}))}
}
const filterFns={plan:renderGuide};
const act={menu:openMenu,draft:b=>draft(b.dataset.subject),copy:copyMsg,photos:(b,i)=>viewer(b.dataset.set,i),next:()=>step?.(1),prev:()=>step?.(-1),heroBook:()=>openBook(key==='adora'?+stage.dataset.slide-1:key==='pomona'&&stage.dataset.slide==='1'?3:-1),reserve:(b,i)=>openBook(b.dataset.at===undefined?-1:i),review:(b,i)=>quote(i),heroZoom:()=>viewer('max',[10,1,3][+stage.dataset.slide])};
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return;
 if(b.id==='close'){modal.close();return}
 if(b.hasAttribute('data-filter')){
  b.parentElement.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',n===b));filterFns[b.dataset.filter](+b.dataset.i);
 }
 if(Object.hasOwn(act,b.dataset.act))act[b.dataset.act](b,Number(b.dataset.at||0));
 if(b.matches('a')&&modal.open)modal.close()
});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close()}});
modal.addEventListener('close',()=>{step=null;panel.replaceChildren()});
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||!['ArrowRight','ArrowLeft'].includes(e.key)||e.target.matches('input,textarea,select'))return;
 const d=e.key==='ArrowRight'?1:-1;
 if(modal.open){if(modal.matches('.lightbox,.wide')&&step){e.preventDefault();step(d)}return}
 if(stage.contains(e.target)&&e.target.closest('.thumbs,.tabs,.arrows')){
  const btn=$('#stage [data-dir="'+d+'"]');if(btn)btn.click();else{let buttons=all('#stage [data-idx]');let target=buttons[(+stage.dataset.slide+d+buttons.length)%buttons.length];target?.click();target?.focus()}
 }
});
let firstTouch=null;
modal.addEventListener('touchstart',e=>firstTouch=e.touches.length===1&&e.target.closest('.roomPhoto,.fullImg')?e.touches[0]:null,{passive:true});
modal.addEventListener('touchend',e=>{if(!firstTouch)return;const dx=e.changedTouches[0].clientX-firstTouch.clientX,dy=e.changedTouches[0].clientY-firstTouch.clientY;firstTouch=null;if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)step?.(dx<0?1:-1)},{passive:true});
bootstrap();

})();

document.querySelectorAll('.reservationLive iframe,.calendarLive iframe').forEach(el=>{if(!el.title)el.title=el.closest('.reservationLive')?'Book your stay':'Dates and prices'});

(()=>{const links={"about": "stay-info", "amenities": "stay-info", "location": "visit", "tour": "gallery"};function follow(){const id=location.hash.slice(1);if(Object.hasOwn(links,id))document.getElementById(links[id])?.scrollIntoView()}follow();addEventListener('hashchange',follow)})();

// Keep the provider frames mounted so changing views preserves entered dates.
(() => {
 const views = document.querySelector('.dateViews');
 if (!views) return;
 const links = [...views.querySelectorAll('a')];
 function selectView() {
  const match = links.find(link => link.hash === location.hash);
  if (!match && views.querySelector('[aria-current]')) return;
  const active = match || links[0];
  for (const link of links) {
   const panel = document.getElementById(link.hash.slice(1));
   panel.hidden = link !== active;
   if (link === active) link.setAttribute('aria-current','location');
   else link.removeAttribute('aria-current');
  }
  document.querySelector('.reservationLive').hidden = active !== links[0];
  document.querySelector('.calendarLive').hidden = active === links[0];
  if (match) requestAnimationFrame(() => views.scrollIntoView({block:'start',behavior:'instant'}));
 }
 selectView();
 window.addEventListener('hashchange',selectView);
})();
