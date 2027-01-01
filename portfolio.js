'use strict';
const $ = selector => document.querySelector(selector);
const $$ = selector => [...document.querySelectorAll(selector)];
const reel = ['showreel','01:45','Khalid Afifi — Showreel','خالد عفيفي — شوريل','2024','٢٠٢٤',
  'From a racing circuit to a quiet moment on camera.|A selection of my commercial, broadcast and motion work.',
  'من سرعة السباق للحظات الهادية قدام الكاميرا.|مختارات من شغلي في الإعلانات والتلفزيون والموشن جرافيك.'];
const labels = [['English','الإنجليزية'],['Arabic','العربية']];
const bilingual = (key) => [[key,...labels[0]],[key+'-ar',...labels[1]]];
const cuts = {
  meeting:[
    ['meeting','Odion Ighalo','أوديون إيغالو','A striker’s journey to Al Shabab.|From the training ground to the trophy cabinet.','رحلة أوديون إيغالو مع الكورة ووصوله لنادي الشباب.|من لقطات التدريب لأرشيف الملاعب والكؤوس.'],
    ['enzo','Enzo Fontana','إنزو فونتانا','Enzo takes us inside equine therapy.|We follow a young rider through a session.','إنزو فونتانا بيحكي عن التأهيل بمساعدة الخيل.|بنتابع تفاصيل جلسة من جوّه ساحة التدريب.'],
    ['jaap','Jan Jaap Schmaal','جاب تشيمال','A football coach on developing young players.|His story takes us to the Mahd Sports Academy.','مدير قطاع كرة القدم في أكاديمية مهد الرياضية.|حكايته مع التدريب واكتشاف المواهب الصغيرة.'],
    ['jamie','Jaime Stansbury','جايمي ستانزبري','Life in Saudi Arabia beyond the office.|Jaime takes her family into the dunes.','جايمي ستانزبري من غرفة التجارة الأميركية.|بتحكي عن حياتها مع العيلة ورحلاتها للصحراء.'],
    ['susanne','Dr Susann Rossbach','د. سوزان روزباخ','A marine scientist on her work in the Red Sea.|Her research takes us from the coast to the lab.','د. سوزان روزباخ بتحكي عن أبحاثها في البحر الأحمر.|بنشوف شغلها بين الساحل والمعمل.'],
    ['nada','Dr Nada Abushraie','د. ندى أبو شريع','A clinical pharmacist with a passion for riding.|Nada takes us from her work to the stables.','د. ندى أبو شريع بين الصيدلة الإكلينيكية والفروسية.|من يومها في الشغل لوقتها مع الخيل.'],
    ['radwan','Radwan Abdul Karim','رضوان عبد الكريم','An English teacher makes a home in Qassim.|The story moves from teaching to martial arts.','رضوان بيدرّس إنجليزي بمعهد الخطوط الحديدية بالقصيم.|وبعد التدريس بنشوف شغفه بالفنون القتالية.'],
    ['iwai','Fumio Iwai','فوميو إيواي','Japan’s ambassador on life in Saudi Arabia.|Old photos and notes in Arabic tell his story.','سفير اليابان بيحكي عن تجربته في السعودية.|بنرجع معاه لصور قديمة وملاحظات بخط إيده.'],
    ['corrado','Corrado Mulfari','كورادو ملفاري','An Italian executive at home in Saudi Arabia.|Work, buildings and food tell his story.','كورادو ملفاري بين إيطاليا والسعودية.|التفاصيل في العمارة والشغل والأكل بتحكي تجربته.'],
    ['laura','Laura Alho','لورا ألهوا','Laura tells her story from AlUla.|From palm groves to sandstone monuments.','لورا بتحكي عن تجربتها في الهيئة الملكية بالعلا.|رحلة بين مزارع النخيل ومعالم العلا الصخرية.'],
    ['mark','Mark Thompson','مارك ثومبسون','A researcher recalls his first days in Jeddah.|We follow him through its streets and shops.','مارك ثومبسون بيفتكر أول أيامه في جدة.|بنتابع حكايته وهو بيتمشّى في الشوارع والأسواق.'],
    ['wayne','Wayne Borg','واين بيرغ','Wayne tells us how he got from Sydney to NEOM.|We follow him from the coast to the hills.','واين بيرغ بيحكي عن رحلته من سيدني لنيوم.|من شاطئ البحر للمشي بين الجبال.']
  ],
  elsewedy:[['elsewedy','Landscape · 16:9','أفقي · 16:9'],['elsewedy-v','Vertical · 9:16','رأسي · 9:16']],
  carbony:[['carbony','Edit 01','مونتاج ١'],['carbony-two','Edit 02','مونتاج ٢'],['carbony-vertical','Vertical reel','شوريل رأسي']],
  jetour:[['jetour','Power the Play','قوة اللعب'],['jetour-game','Drive the Game','قُد اللعبة'],['jetour-street','Street football','كرة الشارع']],
  bikerz:[['bikerz','The rider','قصة الدرّاج'],['bikerz-offer','The offer','العرض']],
  cotton:bilingual('cotton'),eve:bilingual('eve'),home:bilingual('home'),
  lbc:[['lbc','Shabab Emraa','شباب امرأة'],['lbc-two','Al Sabea','السبع']],
  drama:[['drama','Nasamat Ayloul','نسمات أيلول'],['drama-two','Athena','أثينا'],['drama-three','Sadaf','سدف']],
  connect:[['connect','Main film','الفيلم الرئيسي'],['community','Community','المجتمع'],['nature','Nature','الطبيعة'],['future','Future','المستقبل'],['yourself','Yourself','الذات']]
    .flatMap(([key,en,ar])=>[[key,en+' · EN',ar+' · إنجليزي'],[key+'-ar',en+' · AR',ar+' · عربي']])
};
const jobs = [
 ['Legends','Digital Solutions Officer · Current','مسؤول الحلول الرقمية · حاليًا',
  'I spent my first two years editing campaigns and event films. I then helped production teams move to shared cloud workspaces and now manage Microsoft 365, access permissions and technical support.',
  'بدأت بمونتاج الحملات وتغطيات الفعاليات لمدة سنتين، وبعدها طوّرت طريقة مشاركة الملفات بين فرق الإنتاج. حاليًا بتولّى إدارة Microsoft 365 والصلاحيات والدعم التقني.'],
 ['Bayer Pharma','Digital Transformation Officer & Senior Video Editor · 2022–2024','مسؤول التحول الرقمي ومونتير أول · ٢٠٢٢–٢٠٢٤',
  'I produced corporate films and medical awareness campaigns under pharmaceutical review standards and helped teams organise their digital assets and production workflows.',
  'أنتجت أفلامًا مؤسسية وحملات توعية طبية تراعي معايير قطاع الأدوية، وطوّرت طرق إدارة الملفات الرقمية وإنتاج المحتوى.'],
 [rotanaGroup[1],'Senior Video Editor · Broadcast & podcasts','مونتير أول · برامج وبودكاست',
  'I edited two- and three-camera shows and podcasts, including Yalla Nehki and Brnamg 3adi. I also created Ramadan promos for LBC and Rotana Khalejia, pairing each cast reveal with the show’s airtime.',
  'تولّيت مونتاج برامج وبودكاست بكاميرتين وثلاث كاميرات، منها «يلا نحكي» و«برنامج عادي». وفي تنويهات رمضان على LBC وروتانا خليجية، صمّمت حركة ظهور أبطال كل مسلسل مع موعد عرضه.'],
 ['Asharq News','Video Editor · News & documentaries','مونتير · أخبار ووثائقيات',
  'Over two years at Asharq News, I edited news packages, documentaries and 12 episodes of Nuqtat Liqaa, a series about people who made Saudi Arabia their home.',
  'على مدار عامين في الشرق للأخبار، توليت مونتاج تقارير وأفلام وثائقية و١٢ حلقة من «نقطة لقاء» عن تجارب أشخاص من بلدان مختلفة في السعودية.'],
 ['Talabat UAE','2D Animator & Commercial Video Editor','محرّك رسوم ثنائية الأبعاد ومونتير إعلانات',
  'I created animated commercials and social videos for campaigns in the UAE, including short spots for the Expo 2020 collection.',
  'أنتجت إعلانات متحركة وفيديوهات لمنصات التواصل في الإمارات، منها إعلانات قصيرة لمجموعة إكسبو ٢٠٢٠.'],
 ['Al Arabiya TV','Video Editor · Television','مونتير تلفزيوني',
  'During a year in the newsroom, I edited news segments, promos and short features for television.',
  'عملت لمدة عام في غرفة الأخبار على مونتاج الفقرات الإخبارية والإعلانات الترويجية والتقارير التلفزيونية.']
];
let arabic = false;
try { arabic = localStorage.getItem('afifi-language') === 'ar'; } catch {}
let featured = 0, expanded = false, isList = false, category = 'all', client = '';
const firstPage=12;
const number = n => n.toLocaleString(arabic?'ar-EG':'en-GB');
const lines = (en,ar) => t(en,ar).split('|').map(line=>'<span>'+line+'</span>').join('');
const brief = p => lines(p[6],p[7]);
const playableFilms = projects.filter(f=>!links[f[0]]);
const inView = film => client ? film[9].split(' ').includes(client) :
  category==='channel' ? channelKeys.has(film[0]) : category==='all'||film[8]===category;
const t = (en,ar) => arabic ? ar : en;
const clientById = new Map([rotanaGroup,...clients].map(c=>[c[0],c]));
const clientName = id => clientById.get(id)[arabic ? 2 : 1];
const groupName = () => clientName(rotanaGroup[0]);
function clientLink(id,label=clientName(id)){
  return '<button type="button" data-client-link="'+id+'" aria-controls="gallery">'+label+'</button>';
}
const title = film => film[arabic ? 3 : 2];
const role = film => film[arabic ? 5 : 4];
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const features = ['carbony','elsewedy','meeting','cinema','jetour','colours'].map(id=>projects.find(p=>p[0]===id));
function feature(index){
  featured = (index + features.length) % features.length;
  const film = features[featured];
  const card = $('.feature-card');
  card.querySelector('img').src='stills/'+film[0]+'.webp';
  card.querySelector('.featured-name').textContent=title(film);
  card.dataset.film=film[0];
  $$('.steps button').forEach((b,i)=>{
    b.setAttribute('aria-pressed',String(i===featured));
    b.setAttribute('aria-label', title(features[i]));
  });
}
features.forEach((_,i)=>{
  const button = document.createElement('button');
  button.onclick=()=>feature(i);
  $('.steps').append(button);
});
$('.slider .prev').onclick=()=>feature(featured-1);
$('.slider .next').onclick=()=>feature(featured+1);

const motionSetting=matchMedia('(prefers-reduced-motion: reduce)');
const logoPause=$('.logo-pause'), bands=$('.clients-grid');
function syncLogoState(){
  const paused=logoPause.getAttribute('aria-pressed')==='true';
  bands.classList.toggle('stopped',paused);
  const text=paused?t('Play logos','تشغيل حركة الشعارات'):t('Pause logos','إيقاف حركة الشعارات مؤقتًا');
  logoPause.setAttribute('aria-label',text);
  logoPause.title=text;
}
logoPause.onclick=()=>{
  logoPause.setAttribute('aria-pressed',String(logoPause.getAttribute('aria-pressed')!=='true'));
  syncLogoState();
};
function renderClients(){
  function mark([id,en,ar,w,h,asset=id],copy){
    const label=rotanaChannels.includes(id)?groupName()+' · '+t(en,ar):t(en,ar);
    const attrs=copy?'class="logo-copy" tabindex="-1" aria-hidden="true"':'class="client" aria-controls="gallery"';
    return '<button type="button" '+attrs+' title="'+label+'" data-client="'+id+'" style="--mark-width:'+w+'px;--mark-height:'+h+'px">'+
      '<img decoding="async" loading="lazy" alt="'+(copy?'':label)+'" src="logos/'+asset+'.webp"></button>';
  }
  bands.innerHTML=[0,6,12].map(start=>{
    const row=clients.slice(start,start+6);
    return '<div class="logo-row"><div class="logo-track">'+row.map(c=>mark(c,false)).join('')+
      (motionSetting.matches?'':row.map(c=>mark(c,true)).join(''))+'</div></div>';
  }).join('');
  syncLogoState();
}
function filters(){
  renderClients();
  $('.channel-links').innerHTML=rotanaChannels.map(id=>clientLink(id)).join('');
  $('.filters').innerHTML=Object.entries(categories).map(([key,copy])=>
    '<button type="button" data-category="'+key+'" aria-controls="gallery">'+t(...copy)+'</button>'
  ).join('');
}
function showProjects(){
  stopPreview();
  const selection=projects.filter(inView);
  const customer=clientById.get(client);
  const all=expanded||isList||category!=='all'||!!client;
  $('#gallery').classList.toggle('list',isList);
  $('.grid-view').setAttribute('aria-pressed',String(!isList));
  $('.list-view').setAttribute('aria-pressed',String(isList));
  $$('.project').forEach((card,i)=>card.hidden=!inView(projects[i]) || (!all && i>=firstPage));
  $$('.filters button').forEach(b=>b.setAttribute('aria-pressed',String(!client && b.dataset.category===category)));
  $$('.clients-grid [data-client]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.client===client)));
  $('.client-filter').hidden=!customer;
  $('.parent-company').hidden=!rotanaChannels.includes(client);
  $('.channel-links').hidden=client!==rotanaGroup[0];
  if(customer) $('.reset-client span').textContent=clientName(client);
  $('#work-title sup').textContent='('+number(selection.length)+')';
  $('.more').hidden=isList||category!=='all'||!!client||selection.length<=firstPage;
  $('.more').setAttribute('aria-expanded',String(all));
  queueMicrotask(refreshScenes);
  $('.more span').textContent=expanded?t('Show fewer projects','عرض أعمال أقل'):t('View all '+projects.length+' projects','عرض كل الأعمال ('+number(projects.length)+')');
}
function choose(categoryId='all',clientId=''){
  category=categoryId;
  client=clientId;
  expanded=false;
  showProjects();
}
document.addEventListener('click',e=>{
  const link=e.target.closest('[data-client],[data-client-link]');
  if(!link)return;
  choose('all',link.dataset.client||link.dataset.clientLink);
  $('#work-title').focus({preventScroll:true});
  $('#work').scrollIntoView({block:'start'});
});
$('.filters').onclick=e=>{
  const b=e.target.closest('button');
  if(b)choose(b.dataset.category);
};
$('.reset-client').onclick=()=>{choose();$('.filters button').focus({preventScroll:true})};
$$('nav a[href="#work"]').forEach(link=>link.addEventListener('click',()=>{if(client||category!=='all')choose()}));
function projectCard(p){
  const key=p[0],url=links[key],versions=cuts[key]?.length;
  const youtube=!!onChannel[key];
  const opening=url?'<a class="project published x-card" data-source="'+key+'" href="'+url+'" target="_blank" rel="noopener noreferrer">':
    '<button type="button" class="project'+(youtube?' yt-card':'')+'" aria-haspopup="dialog" data-film="'+key+'">';
  const count=key==='meeting'?t('12 episodes','١٢ حلقة'):t(versions+' versions',versions===2?'نسختان':number(versions||0)+' نسخ');
  const poster='stills/'+key+(youtube&&key!=='ustathi'?'.jpg':'.webp');
  const narrow=youtube&&!['tahakom-dubai','dermactive','ustathi'].includes(key);
  const cover=key==='talal'?'<span class="tribute" aria-hidden="true"><span class="record"></span><span class="tribute-type" lang="ar" dir="rtl"><span>صوت الأرض</span><strong>طلال مداح</strong><span dir="ltr">03 · 02 · 2023</span></span></span>':
    (narrow?'<span class="ambient" aria-hidden="true"><img loading="lazy" alt="" src="'+poster+'"></span>':'')+
    '<img alt="" loading="lazy" decoding="async" src="'+poster+'">';
  const action=url?icon('arrow')+t('Watch on X','شاهد على X'):
    icon('play')+'<span class="play-label">'+(youtube?'YouTube':t('Play full video','شاهد كاملًا'))+'</span>';
  return opening+'<span class="frame'+(narrow?' narrow':'')+'">'+cover+(versions?'<span class="count">'+count+'</span>':'')+
    '<span class="duration">'+action+(p[1]?'<bdi dir="ltr">'+p[1]+'</bdi>':'')+'</span></span>'+
    '<span class="project-meta"><strong>'+title(p)+'</strong><small>'+role(p)+'</small>'+icon('arrow')+'</span>'+
    '<span class="summary">'+brief(p)+'</span>'+(url?'</a>':'</button>');
}
function render(){
  document.documentElement.lang=t('en','ar');
  document.documentElement.dir=t('ltr','rtl');
  const lang=$('.language');
  lang.textContent=t('العربية','English');
  lang.lang=t('ar','en');
  document.title=t('Khalid Mohamed Afifi — Senior Multimedia Designer & Video Lead','خالد محمد عفيفي — مصمم وسائط متعددة أول وقائد فريق إنتاج الفيديو');
  $$('[data-ar]').forEach(node=>{
    node.dataset.en ??= node.textContent;
    node.textContent=t(node.dataset.en,node.dataset.ar);
  });
  $$('[data-label]').forEach(node=>{
    node.dataset.labelEn ??= node.getAttribute('aria-label');
    node.setAttribute('aria-label',t(node.dataset.labelEn,node.dataset.label));
  });
  filters();
  $('#gallery').innerHTML=projects.map(projectCard).join('');
  $$('.project[data-film]:not(.yt-card)').forEach(card=>{
    card.addEventListener('pointerenter', ev=>startPreview(card,ev));
    card.addEventListener('pointerleave',stopPreview);
  });
  const opened=$$('.jobs details').map(d=>d.open);
  $('.jobs').innerHTML=jobs.map((j,i)=>{
    const group=j[0]===rotanaGroup[1];
    const employer=group ? groupName()+'<small>'+rotanaChannels.map(id=>'<bdi>'+clientName(id)+'</bdi>').join(' · ')+'</small>' : j[0];
    const work=group ? '<br>'+clientLink(rotanaGroup[0],t('Explore Rotana projects','شوف أعمال روتانا')+icon('arrow')) : '';
    return '<details'+(opened[i]?' open':'')+'><summary><span class="num" dir="ltr">(0'+(i+1)+')</span><strong dir="auto">'+employer+'</strong><span class="role">'+t(j[1],j[2])+'</span><span class="plus"></span></summary>'+
      '<p>'+t(j[3],j[4])+work+'</p></details>';
  }).join('');
  feature(featured);
  showProjects();
}
$('.language').onclick=()=>{
  arabic=!arabic;
  try{ localStorage.setItem('afifi-language',arabic?'ar':'en'); } catch {}
  render();
};
$('.grid-view').onclick=()=>{isList=false;showProjects()};
$('.list-view').onclick=()=>{isList=true;showProjects()};
$('.more').onclick=()=>{
  expanded=!expanded;
  showProjects();
  const target=expanded?$$('.project')[firstPage]:$('#work');
  if(expanded) target.focus({preventScroll:true});
  else $('.grid-view').focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
};
const nav=$('#nav-dialog'), player=$('#player'), video=$('#player video');
$('.menu-toggle').onclick=()=>nav.showModal();
nav.addEventListener('click',e=>{if(e.target.closest('a,.close'))nav.close()});
let films=[reel,...playableFilms];
let current=0;
let previewTimer, preview;
function stopPreview(){
  clearTimeout(previewTimer);
  if(!preview)return;
  preview.pause();
  preview.remove();
  preview.removeAttribute('src');
  preview.load();
  preview=null;
}
function startPreview(card,event){
  stopPreview();
  if(event.pointerType!=='mouse'||navigator.connection?.saveData||
    matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  previewTimer=setTimeout(()=>{
    if(!card.matches(':hover') || player.open || nav.open)return;
    const el=document.createElement('video');
    preview=el;
    el.muted=true;
    el.loop=false;
    el.addEventListener('ended',()=>{if(preview===el)stopPreview()},{once:true});
    el.playsInline=true;
    el.setAttribute('aria-hidden','true');
    el.src='previews/'+card.dataset.film+'.mp4';
    el.style.objectPosition=getComputedStyle(card.querySelector('img')).objectPosition;
    card.querySelector('.frame').prepend(el);
    el.play().then(()=>el.classList.add('playing')).catch(()=>el.remove());
  },220);
}
document.addEventListener('visibilitychange',stopPreview);
const stage=$('.youtube-stage'), previewHelp=$('.preview-help'), fullVideo=$('.fallback');
let previewEvents;
function stopFilm(){
  previewEvents?.abort();
  previewEvents=undefined;
  stage.replaceChildren();
  stage.hidden=true;
  previewHelp.hidden=true;
  fullVideo.hidden=true;
  fullVideo.removeAttribute('href');
  if(video.hasAttribute('src')){
    video.pause();
    video.removeAttribute('src');
    video.removeAttribute('poster');
    video.load();
  }
}
function showYouTube(film){
  const id=onChannel[film[0]];
  const frame=document.createElement('iframe');
  frame.title=title(film)+' — YouTube';
  frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.allowFullscreen=true;
  frame.referrerPolicy='strict-origin-when-cross-origin';
  const fromFile=location.protocol==='file:';
  const path=fromFile?'http://127.0.0.1:45731/youtube/':'https://www.youtube-nocookie.com/embed/';
  const url=new URL(path+id);
  url.search=new URLSearchParams({autoplay:1,playsinline:1,rel:0,hl:t('en','ar')});
  frame.src=url.href;
  video.hidden=true;
  stage.hidden=false;
  stage.replaceChildren(frame);
  if(fromFile){
    previewEvents=new AbortController();
    const hint=setTimeout(()=>{if(stage.contains(frame))previewHelp.hidden=false},4500);
    previewEvents.signal.addEventListener('abort',()=>clearTimeout(hint),{once:true});
    const ready=event=>{
      if(event.source!==frame.contentWindow||event.origin!==url.origin||event.data!=='preview-ready')return;
      clearTimeout(hint);
      previewHelp.hidden=true;
    };
    window.addEventListener('message',ready,{signal:previewEvents.signal});
  }
}
function loadCut(id){
  stopFilm();
  const film=films[current];
  if(film[0]==='meeting'){
    const item=cuts.meeting.find(c=>c[0]===id);
    $('.film-info').innerHTML=lines(item[3],item[4]);
    $('.film-role').textContent=role(film)+' · '+t('12 episodes','١٢ حلقة');
  }
  player.classList.toggle('portrait-video',[
    'jetour','jetour-game','jetour-street','teamlab','rotana','bikerz','bikerz-offer','talabat','elsewedy-v','carbony-vertical',
    'drape','katara','doha','wifaq','c-express','lbc','lbc-two','drama','drama-two','drama-three','khalijia','eve','eve-ar','forum',
    'national-day','electric','lucid','coral','sadu','tmart','cancelled','buffalo'
  ].includes(id));
  if(onChannel[id]){showYouTube(film);return}
  video.hidden=false;
  fullVideo.hidden=false;
  video.poster='stills/'+film[0]+'.webp';
  video.src='films/'+id+'.mp4';
  fullVideo.href=video.src;
  video.play().catch(()=>{if(video.error) fullVideo.focus({preventScroll:true})});
}
$('#cut').onchange=e=>loadCut(e.target.value);
function play(index){
  stopPreview();
  current=(index+films.length)%films.length;
  const film=films[current],options=cuts[film[0]]||[];
  $('#film-title').textContent=title(film);
  $('.film-role').textContent=film[9]?.split(' ').includes(rotanaGroup[0])?groupName()+' · '+role(film):role(film);
  $('.film-info').innerHTML=brief(film);
  $('.versions').hidden=!options.length;
  $('.versions span').textContent=film[0]==='meeting'?t('Episode','الحلقة'):t('Version','النسخة');
  $('#cut').replaceChildren(...options.map(([id,en,ar])=>new Option(t(en,ar),id)));
  if(arabic && options.some(([id])=>id===film[0]+'-ar'))$('#cut').value=film[0]+'-ar';
  $('.adjacent').hidden=films.length<2;
  if(!player.open)player.showModal();
  player.scrollTop=0;
  loadCut($('#cut').value||film[0]);
}
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-film]');
  if(!button)return;
  films=button.matches('.project')&&(client||category!=='all') ? playableFilms.filter(inView) : [reel,...playableFilms];
  play(films.findIndex(f=>f[0]===button.dataset.film));
});
$('#player .next').onclick=()=>play(current+1);
$('#player .prev').onclick=()=>play(current-1);
$('#player .close').onclick=()=>player.close();
player.addEventListener('click',e=>{ if(e.target===player) player.close() });
player.addEventListener('close',()=>{if(!player.open)stopFilm()});
// Let the browser handle scrolling. Only the framing follows the scroll position.
const hero=$('.hero'), sequence=$('#showreel'), reelStage=$('.reel-stage');
const loop=$('.reel-centre video'), wall=$('.film-wall');
const clamp01=n=>Math.max(0,Math.min(n,1));
let raf=0, lastTick=0, currentScroll=scrollY, heroHeight, reelStart, journey;
const lite=!!navigator.connection?.saveData;
let onScreen=false;
function syncLoop(){
  const show=onScreen&&!motionSetting.matches&&!lite&&!document.hidden&&!player.open&&!nav.open;
  if(!show){loop.pause();return}
  if(!loop.hasAttribute('src'))loop.src=loop.dataset.loop;
  loop.muted=true;
  loop.play().catch(()=>{});
}
loop.addEventListener('playing',()=>loop.classList.add('ready'));
loop.addEventListener('error',()=>loop.classList.remove('ready'));
const loopObserver=new IntersectionObserver(([entry])=>{
  onScreen=entry.isIntersecting;
  syncLoop();
},{threshold:0.02});
loopObserver.observe(reelStage);
document.addEventListener('visibilitychange',syncLoop);
const modalObserver=new MutationObserver(syncLoop);
for(const modal of [player,nav])modalObserver.observe(modal,{attributes:true,attributeFilter:['open']});
function paintFrame(){
  const progress=clamp01(currentScroll/heroHeight);
  hero.style.setProperty('--exit',progress.toFixed(4));
  const p=clamp01((currentScroll-reelStart)/journey);
  const ease=p*p*(3-2*p);
  wall.style.setProperty('--zoom',(3.08-2.08*ease).toFixed(4));
  wall.style.setProperty('--title-scale',(1-.67*ease).toFixed(4));
  wall.style.setProperty('--veil',(.46-.34*ease).toFixed(3));
}
function animateScroll(now){
  const dt=Math.min(64,now-lastTick||16);
  lastTick=now;
  const distance=scrollY-currentScroll;
  const settled=Math.abs(distance)<.45;
  currentScroll=settled?scrollY:currentScroll+distance*(1-Math.exp(-dt/85));
  paintFrame();
  raf=settled?0:requestAnimationFrame(animateScroll);
}
function scrollUpdate(){
  if(motionSetting.matches||raf||(scrollY>reelStart+journey&&currentScroll>=reelStart+journey))return;
  lastTick=performance.now();
  raf=requestAnimationFrame(animateScroll);
}
function measureScenes(){
  cancelAnimationFrame(raf);raf=0;
  heroHeight=hero.offsetHeight;
  reelStart=sequence.getBoundingClientRect().top+scrollY;
  journey=Math.max(1,sequence.offsetHeight-reelStage.offsetHeight);
  currentScroll=scrollY;
  paintFrame();
}
const enterObserver=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(!entry.isIntersecting)continue;
    entry.target.classList.remove('waiting');
    enterObserver.unobserve(entry.target);
  }
},{rootMargin:'0px 0px -4% 0px',threshold:0});
function refreshScenes(){
  const targets=$$('.logo-head, .section-top, .project, .about-grid > div, #exp-title, .jobs details, .toolkit > div, #contact h2');
  for(const el of targets){
    if(el.hidden||motionSetting.matches||el.closest('.list')){
      el.classList.remove('waiting');
      enterObserver.unobserve(el);
      continue;
    }
    if(el.hasAttribute('data-reveal'))continue;
    el.dataset.reveal='';
    if(el.getBoundingClientRect().top<=innerHeight*.95)continue;
    el.classList.add('waiting');
    enterObserver.observe(el);
  }
}
addEventListener('scroll',scrollUpdate,{passive:true});
addEventListener('resize',measureScenes,{passive:true});
addEventListener('pageshow',measureScenes);
motionSetting.addEventListener('change',()=>{
  renderClients();showProjects();measureScenes();syncLoop();
});
document.addEventListener('focusin',e=>e.target.closest('.waiting')?.classList.remove('waiting'));
measureScenes();

$('#year').textContent=new Date().getFullYear();
render();
const initialView=new URLSearchParams(location.search).get('view');
if(initialView==='youtube')choose('channel');
else if(clientById.has(initialView))choose('all',initialView);

