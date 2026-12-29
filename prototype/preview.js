// Click-through design sample only. All selections reset on reload.
const $ = s => document.querySelector(s);
const icon = (name, size=19) => `<svg class="i-${name}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const chapters=[
  ['Histology','microscope',16,'Epithelium','Connective tissue','Muscle','CNS'],
  ['Bones','bone',12,'Upper limb','Lower limb','Axial skeleton'],
  ['Muscles','biceps-flexed',12,'Upper limb','Lower limb','Head & neck or abdomen'],
  ['Nerves','waypoints',12,'Upper limb','Lower limb','Head & neck'],
  ['CNS','brain',8,'Brain','Spinal cord or meninges'],
  ['Joints','link-2',4,'Joint identification'],
  ['Embryology','baby',4,'Embryology chart'],
  ['Genetics','dna',4,'Genetics station'],
  ['Special senses','eye',4,'Special sense station']
];
const groups=['Epithelium','Connective tissue','Muscle','CNS'];
const colors=['#f3a0c3','#b7a1fb','#fdac81','#83b8ff'];
const slides=[
  ['Simple cuboidal','1-04-66',45,1.03,'Simple cuboidal epithelium','Single layer of cells','Cube-shaped cells','Round, central nuclei','Cells line thyroid follicles'],
  ['Hyaline cartilage','1-17-151',45,1.29,'Hyaline cartilage','Smooth, glassy matrix','Chondrocytes sit in lacunae','Cells form small groups (nests)'],
  ['Skeletal muscle','1-20-167',47,1.05,'Skeletal muscle','Long, unbranched fibres','Fibres grouped in bundles','Nuclei at the edge of fibres','Perimysium surrounds each bundle'],
  ['Cerebellum','2-06-67',35,1.3,'Cerebellum','Leaf-like folds called folia','Three layers of grey matter','Flask-shaped Purkinje cells','Branching core of white matter'],
  ['Simple squamous','1-03-56',47,1.05,'Simple squamous epithelium','Single layer of flat cells','Flattened nuclei','Cells rest on a basement membrane','Open alveolar spaces'],
  ['Elastic cartilage','1-16-144',34,1.32,'Elastic cartilage','Elastic fibres in the matrix','Chondrocytes in lacunae','Perichondrium present'],
  ['Cardiac muscle','2-01-37',43,1.31,'Cardiac muscle','Branching fibres','Central oval nuclei','Pale area around the nucleus','Intercalated discs between cells'],
  ['Spinal cord','2-05-62',31,1.29,'Spinal cord','Butterfly-shaped grey matter','White matter on the outside','Central canal','Anterior median fissure']
];
const tabs=[['Atlas','layers-3'],['Compare','columns-2'],['Practice','scan-line'],['Viva','mic'],['Progress','chart-no-axes-column']];
let active=0,filter=0,namesOff=false,chosen=0,pair=[0,4],review=new Set(),saved=new Set([1,6]),seen=new Set();
const main=$('main'),modal=$('dialog');
const btn=(label,action,symbol,primary=false)=>`<button class="btn ${primary?'primary':''}" onclick="${action}">${symbol?icon(symbol,17):''}${label}</button>`;
const smallBtn=(symbol,label,action,on=false)=>`<button class="icon ${on?'on':''}" aria-label="${label}" title="${label}" onclick="${action}">${icon(symbol,18)}</button>`;
const bookmark=i=>smallBtn('bookmark',saved.has(i)?'Remove bookmark':'Bookmark slide',`saveSlide(${i},this)`,saved.has(i));
const photo=i=>`<span class="photo" style="--y:${slides[i][2]}%;--scale:${slides[i][3]}"><img src="media/${slides[i][1]}.jpeg" alt="Microscope field"></span>`;
const group=i=>`<small class="group" style="--color:${colors[i%4]}">${groups[i%4]}</small>`;
const source=i=>`<div class="source">${icon('file-text',15)} Anatomy OSPE compiled-${slides[i][1][0]} · p. ${+slides[i][1].slice(2,4)}</div>`;
const points=i=>`<ul>${slides[i].slice(5).map(s=>`<li>${s}</li>`).join('')}</ul>`;
const buttonRow=i=>`<div class="tools">${btn('Practice',`practice(${i})`,'play',true)}${btn('Compare',`compare(${i},${(i+4)%8})`,'columns-2')}</div>`;
$('#mark').innerHTML=Array.from({length:9},(_,i)=>`<ellipse rx="9.3" ry="20" transform="rotate(${i*20})" stroke="currentColor" stroke-width="1.28" fill="none"/>`).join('');
$('.search').insertAdjacentHTML('afterbegin',icon('search',17));
$('#saved').innerHTML=icon('bookmark',21);
$('#menu').innerHTML=icon('menu',22);
function rail(){
  return `<div class="rail"><div class="split kicker"><span>Chapters</span><span>Marks</span></div>
    ${chapters.map(([title,symbol,n],i)=>`<button class="chapter ${!i?'active':''}" onclick="chapter(${i})">${icon(symbol)}${title}<b>${n}</b></button>`).join('')}
    <div class="exam"><button onclick="breakdown()">
    <span class="split"><strong>Exam breakdown</strong>${icon('arrow-up-right',16)}</span>
    <span class="line"><i style="flex:76;--c:var(--accent)"></i><i style="flex:20;--c:#b09af5"></i><i style="flex:4;--c:#f7bc74"></i></span>
    ${[['OSPE',76,'var(--accent)'],['Viva',20,'#b09af5'],['Record',4,'#f7bc74']].map(([name,n,color])=>`<span class="legend"><i style="--c:${color}"></i>${name}<b>${n}</b></span>`).join('')}</button></div></div>`;
}
function setView(tab,body){
  modal.close();
  active=tab;
  $('nav').innerHTML=tabs.map(([name,symbol],i)=>`<button onclick="navigate(${i})" class="${tab===i?'active':''}">${icon(symbol)}${name}</button>`).join('');
  $('aside').innerHTML=rail();
  main.innerHTML=body;
  scrollTo(0,0);
}
function navigate(i){[home,()=>compare(...pair),()=>practice(chosen),viva,progress][i]()}
function home(){filter=0;namesOff=false;atlas()}
function atlas(){
  setView(0,`<section class="hero">
    <div class="blueprint"><svg viewBox="0 0 640 240" fill="none" stroke="currentColor" stroke-width=".8" opacity=".42">
    <circle cx="372" cy="120" r="208" opacity=".55"/><circle cx="372" cy="120" r="217" stroke-dasharray="1 5" stroke-width="4"/>
    <path d="M30 167H152L214 105M489 139L554 82H611M112 45h12m-6-6v12m430 144h12m-6-6v12M60 87h10m-5-5v10"/>
    <circle cx="30" cy="167" r="3" fill="currentColor"/><circle cx="611" cy="82" r="3" fill="currentColor"/>
    </svg></div><div class="scope"></div>
    <div><div class="row kicker">Chapter 01</div><h1>Histology</h1>
    <div class="facts">${icon('layers-2',17)}4 stations<i></i>${icon('chart-pie',17)}16 marks</div>
    <div class="tools">${btn('Practice set','practice(0)','play',true)}${btn('Compare','compare(...pair)','columns-2')}</div></div>
  </section>
  <div class="filters"><div class="chips">${['All<span class="wide"> slides</span>', 'Epithelium','Connective<span class="wide"> tissue</span>','Muscle','CNS'].map((t,i)=>`<button onclick="filter=${i};drawGrid()">${t}</button>`).join('')}</div>
    <button class="toggle" aria-pressed="false" onclick="namesOff=!namesOff;drawGrid()">Hide names<i></i></button>
  </div>
  <div class="grid"></div>`);
  drawGrid();
}
function drawGrid(){
  document.querySelectorAll('.chips button').forEach((b,i)=>b.classList.toggle('active',i===filter));
  $('.toggle').setAttribute('aria-pressed',namesOff);
  $('.grid').innerHTML=slides.map((s,i)=>filter&&i%4!==filter-1?'':`
    <article class="tile">
      <button onclick="inspectSlide(${i})">${photo(i)}
      <span class="caption"><strong>${namesOff?'Slide 0'+(i+1):s[0]}</strong>${namesOff?'<small>Tap to reveal</small>':group(i)}</span></button>
      ${bookmark(i)}
    </article>`).join('');
}

function popup(title,content,mode=''){
  modal.className=mode;
  modal.innerHTML=`<div class="split dialogHead"><h3>${title}</h3>${smallBtn('x','Close','modal.close()')}</div>${content}`;
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;
}
modal.addEventListener('click',e=>{
  const b=modal.getBoundingClientRect();
  if(e.target===modal&&(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom))modal.close();
});
function drawer(){popup('Anatomy',rail())}
function chapter(i){
  if(i===0)return home();
  const [title,symbol,n,...items]=chapters[i];
  popup(title,`<div class="pad"><div class="row accent">${icon(symbol)}${n/4} station${n===4?'':'s'} · ${n} marks</div>
    ${items.map(s=>`<div class="split record">${s}<small>4 marks</small></div>`).join('')}
    <div class="rule"></div><p class="muted">Chapter outline only. Try Histology in this preview.</p>
    <div class="tools">${btn('Open Histology','home()','microscope',true)}</div></div>`);
}
function breakdown(){
  popup('Exam breakdown',`<div class="pad"><div class="kicker">100 marks ÷ 4</div><h2>25 final marks</h2>
    <div class="split record">OSPE · 19 stations × 4 <b>76</b></div><div class="split record">Viva <b>20</b></div>
    <div class="split record">Histology record <b>4</b></div>
    <div class="rule"></div><h3>Start with 52 of 76 OSPE marks</h3>
    <ul><li>Histology · one slide from each of four groups.</li><li>Bones, muscles and nerves · three stations each.</li></ul>
    ${sourceSheet()}</div>`);
}
function sourceSheet(){return `<div class="source">${icon('file-text',15)} Anatomy OSPE compiled-1 · pp. 1–2</div>`}
function saveSlide(i,el){
  saved.has(i)?saved.delete(i):saved.add(i);
  el.outerHTML=bookmark(i);
  if(active===0)drawGrid();
  if(active===4)$('#savedCount').textContent=saved.size;
}
function miniList(items,action='inspectSlide'){
  return items.map(i=>`<button class="mini" onclick="${action}(${i})">${photo(i)}${slides[i][0]}<span>${icon('chevron-right',16)}</span></button>`).join('')||'<p class="record">No slides here yet.</p>';
}
function savedSlides(){popup('Saved slides',`<div class="pad">${miniList([...saved])}</div>`)}
function searchSlides(){
  popup('Search slides',`<div class="pad"><input type="search" placeholder="Search histology…" aria-label="Search by group or name" autocomplete="off"><div id="results"></div></div>`);
  const input=$('dialog input');
  input.oninput=()=>{$('#results').innerHTML=miniList(slides.map((_,i)=>i).filter(i=>(slides[i][4]+' '+groups[i%4]).toLowerCase().includes(input.value.trim().toLowerCase())))};
  input.oninput();input.focus();
}
function inspectSlide(i){
  chosen=i;
  const ids=slides.map((_,j)=>j).filter(j=>!filter||j%4===filter-1||j===i);
  const at=ids.indexOf(i);
  popup(`<span class="row">${smallBtn('chevron-left','Previous slide','inspectSlide('+ids.at(at-1)+')')}<small>${at+1} / ${ids.length}</small>${smallBtn('chevron-right','Next slide','inspectSlide('+ids[(at+1)%ids.length]+')')}</span>`,
    `<div class="station">${photo(i)}
    <div class="pad"><div class="split">${group(i)}${bookmark(i)}</div>
    <h2>${slides[i][4]}</h2><div class="kicker">Microscopic findings</div>${points(i)}
    ${buttonRow(i)}${source(i)}</div></div>`,'viewer');
}
function title(eyebrow,text,right=''){
  return `<div class="screenTitle split wrap"><div><div class="kicker">${eyebrow}</div><h1>${text}</h1></div>${right}</div>`;
}
function compare(a,b){
  pair=[a,b];
  setView(1,title('Histology','Compare slides',btn('Swap','compare(...pair.reverse())','arrow-left-right'))+
  `<div class="pair compare">${pair.map((i,k)=>`<section class="sheet">${photo(i)}<div class="pad">
    <select aria-label="Slide ${k+1}" onchange="pair[${k}]=+this.value;compare(...pair)">
      ${slides.map((s,j)=>`<option value="${j}" ${j===i?'selected':''} ${j===pair[1-k]?'disabled':''}>${s[0]}</option>`).join('')}
    </select>
    ${group(i)}${points(i)}${source(i)}
  </div></section>`).join('')}</div>`);
}
function practice(i){
  chosen=i;
  setView(2,title('Histology · College slides','OSPE practice','<span class="flag">4 marks</span>')+
    `<div class="station">
      <div class="sheet">${photo(i)}<div class="source">${icon('microscope',16)} College slide · 0${i+1}</div></div>
      <form class="box">
        <div class="kicker">Station 0${i%4+1} of 4</div>
        <label for="answer">Identify this slide.</label>
        <input id="answer" placeholder="Your identification" autocomplete="off">
        <div class="prompt">Write 3 microscopic findings.</div>
        ${[1,2,3].map(n=>`<input aria-label="Finding ${n}" placeholder="Finding ${n}" autocomplete="off">`).join('')}
        <div class="tools"><button class="btn primary" type="submit">${icon('scan-eye',18)}Show model answer</button></div>
      </form>
    </div>`);
  $('form').onsubmit=e=>{
    e.preventDefault();
    const responses=Array.from(document.querySelectorAll('form input'),el=>el.value.trim()||'—');
    $('form').innerHTML=`<div class="kicker">Model answer</div><h2>${slides[i][4]}</h2>
      <small>Write any 3 findings</small>${points(i)}
      <details class="response" open><summary>Your answer</summary><ol></ol></details>
      <div class="tools">${btn('Review again',`rate(${i},true)`,'rotate-ccw')}${btn('Got it',`rate(${i},false)`,'check',true)}</div>
      ${source(i)}`;
    responses.forEach(s=>{const li=document.createElement('li');li.textContent=s;$('.response ol').append(li)});
    if(innerWidth<981)$('form').scrollIntoView({block:'start'});
  };
}
function rate(i,again){
  seen.add(i);
  if(again)review.add(i);else review.delete(i);
  if(i%4===3)progress();else practice(i+1);
}
function viva(){
  setView(3,title('Histology · Likely question','Viva')+
    `<div class="station"><div class="sheet">${photo(3)}${source(3)}</div>
    <div class="box"><div class="kicker">Cerebellum</div><h2>Name the layers of the cerebellar cortex.</h2>
    <button class="btn primary" onclick="this.hidden=true;$('#vivaAnswer').hidden=false">${icon('mic',17)}Reveal answer</button>
    <div id="vivaAnswer" hidden><small>Outer to inner</small><ul><li>Molecular layer</li><li>Purkinje cell layer</li><li>Granular layer</li></ul>
    ${btn('Try again','viva()','rotate-ccw')}</div></div></div>`);
}
function progress(){
  setView(4,title('Current session','Progress',btn('Practice','practice(0)','play',true))+
    `<div class="pair"><section class="box"><div class="kicker">Slides reviewed</div>
    <div class="count">${seen.size} <small>of 8 samples</small></div>
    <div class="barline"><div style="width:${100*seen.size/8}%"></div></div>
    <button class="split record" style="width:100%" onclick="savedSlides()"><span class="row">${icon('bookmark',16)}Saved</span><b id="savedCount">${saved.size}</b></button>
    <div class="split record"><span class="row">${icon('rotate-ccw',16)}Review again</span><b>${review.size}</b></div>
    ${review.size?miniList([...review],'practice'):''}
    <div class="rule"></div><small>Prototype · Resets on reload</small></section>
    <section class="box"><div class="kicker">Study priority</div><h2>52 of 76 OSPE marks</h2>
    <p class="muted">Histology, bones, muscles and nerves cover 13 stations. Start with one slide per histology group.</p>
    <div class="tools">${btn('Exam breakdown','breakdown()','chart-pie')}</div>
    <div class="rule"></div><div class="kicker">Project progress</div>
    <div class="record row">${icon('circle-check',16)}UI prototype · 8 college slides</div>
    <div class="record row">${icon('clock-3',16)}Full app · Awaiting approval</div>
    </section></div>`);
}
document.addEventListener('keydown',e=>{
  if(e.target.matches('input,select')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==='/'&&!modal.open){e.preventDefault();searchSlides()}
  if(modal.open&&modal.classList.contains('viewer')){
    if(e.key==='ArrowLeft')$('dialog [aria-label="Previous slide"]').click();
    if(e.key==='ArrowRight')$('dialog [aria-label="Next slide"]').click();
  }
});
home();
