const $=s=>document.querySelector(s), app=$('#app'), dialog=$('dialog'), q=$('#q'), brand=document.title
const pages={
 about:['Über uns','Wohnzimmer Deko Ideen sammelt Ideen für Räume, in denen man gerne bleibt. Wir schauen genau hin. Welche Farbe aus einem Bild passt aufs Sofa? Wo steht der Lesesessel am besten? Jeder Beitrag beginnt mit einem Detail und zeigt, wie du es zu Hause ausprobieren kannst. Die Bilder sind digital erzeugte Gestaltungsideen.'],
 privacy:['Datenschutz','Die Merkliste speichert die Kennungen deiner ausgewählten Beiträge lokal in diesem Browser. Du kannst sie einzeln entfernen oder die Websitedaten löschen. Die Suche läuft auf deinem Gerät. Die Seite bindet keine externen Schriften oder Analysedienste ein. Beim Onlineabruf kann der jeweilige Hostinganbieter technische Verbindungsdaten verarbeiten.'],
 terms:['Nutzungsbedingungen','Die Beiträge dienen als Anregung für private Wohnprojekte. Prüfe vor der Umsetzung, ob Materialien und Produkte für deinen Zweck geeignet sind. Beachte die jeweiligen Herstellerangaben.'],
 contact:['Kontakt','Hast du eine Frage zu einer Anleitung oder eine Idee für das nächste Thema? Schreib uns gerne an <a href="mailto:contact@carolynadamsulo-creator.github.io"><u>contact@carolynadamsulo-creator.github.io</u></a>.']
}
let saved=new Set(),slide=0,filter='Alle'
try{saved=new Set(JSON.parse(localStorage.getItem('wohnideen')||'[]'))}catch{}
const arrow=(back=false)=>`<svg aria-hidden="true" viewBox="0 0 24 24" style="transform:rotate(${back?180:0}deg)"><path d="M3 12h18m-7-7 7 7-7 7"/></svg>`
const mark=p=>`<button class="save" data-save="${p.id}" aria-label="Merken – ${p.title}" aria-pressed="${saved.has(p.id)}">${$('.tools a svg').outerHTML}</button>`
const back='<a class="back" href="#home">← Zur Startseite</a>'
const meta=p=>`<span class="meta">${p.category} · ${p.date.replace(/(\S+) (\d+), /,'$2. $1 ')}</span>`

function showCover(){
 const p=posts[slide]
 $('#feature').innerHTML='<img src="'+p.image+'" alt="'+p.alt+'" fetchpriority="high"><div class="copy"><div class="kicker"><i></i>Im Fokus</div><h1>'+p.top+'<br><em>'+p.bottom+'</em></h1><p>'+p.description+'</p><a class="pill" href="#'+p.id+'">Idee entdecken'+arrow()+'</a></div>'
 $('#count').innerHTML='0'+(slide+1)+'<span class="track"><span style="width:'+((slide+1)*100/posts.length)+'%"></span></span>06'
 $('.palette').innerHTML='<span>Farbpalette</span>'+p.palette.map(c=>'<i style="background:'+c+'"></i>').join('')+'<svg viewBox="0 0 24 24"><path d="M6 18 18 6M6 6h12v12"/></svg>'
}
function grid(list){
 $('#grid').innerHTML=list.map(p=>`<div class="card"><a href="#${p.id}"><span class="frame"><img loading="lazy" src="${p.image}" alt="${p.alt}"></span>${meta(p)}<h3>${p.title}</h3><p>${p.description}</p></a>${mark(p)}</div>`).join('')||'<p>Hier ist noch Platz für deine Lieblingsideen. Mit dem Lesezeichen am Bild merkst du dir einen Beitrag.</p>'
}
function filterGrid(){
 document.querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.cat===filter))
 grid([posts[1],posts[2],posts[3],posts[4],posts[5],posts[0]].filter(p=>filter==='Alle'||p.category===filter))
}
function render(){
 const key=location.hash==='#wohnen'?'wohnideen':location.hash.slice(1)||'home',p=posts.find(x=>x.id===key),cat=['Wohnideen','Deko','Farben'].find(c=>c.toLowerCase()===key)
 document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+(p?p.category.toLowerCase():key)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 document.title=key==='home'?brand:(p?.title||cat||pages[key]?.[0]||(key==='liste'?'Merkliste':'Seite nicht gefunden'))+' | Wohnzimmer Deko Ideen'
 if(key==='home'){
 app.innerHTML=`<section class="cover"><div id="feature" aria-live="polite"></div><div class="arrows"><span id="count"></span><button data-dir="-1" aria-label="Vorherige Idee">${arrow(true)}</button><button data-dir="1" aria-label="Nächste Idee">${arrow()}</button></div><button class="palette" aria-label="Farbpalette anzeigen"></button></section><div class="row"><h2>Neue Ideen</h2><div class="cats">${['Alle','Wohnideen','Deko','Farben'].map(c=>`<button data-cat="${c}">${c}</button>`).join('')}</div></div><div class="grid" id="grid"></div>`
 showCover();filterGrid()
 }else if(cat||key==='liste'){
 app.innerHTML=back+`<div class="row"><h1>${cat||'Merkliste'}</h1></div><div class="grid" id="grid"></div>`
 grid(posts.filter(p=>cat?p.category===cat:saved.has(p.id)))
 }else if(p){
 const next=posts[(posts.indexOf(p)+1)%posts.length]
 app.innerHTML=`<article>${back}<div class="row">${meta(p)}<button class="pill" data-save="${p.id}">${saved.has(p.id)?'Gemerkt ✓':'Merken'}</button></div><h1>${p.title}</h1><img src="${p.image}" alt="${p.alt}">${p.content}<hr><a href="#${next.id}">Weiterlesen → ${next.title}</a></article>`
 }else{
 let [title,body]=Object.hasOwn(pages,key)?pages[key]:['Seite nicht gefunden','Hier gibt es leider keinen Beitrag.']
 app.innerHTML=`<article>${back}<h1>${title}</h1><p>${body}</p></article>`
 }
 updateCount()
}
function updateCount(){$('.tools b').textContent=saved.size||''}
app.onclick=e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.matches('.palette')){
 const p=posts[slide]
 $('#colors').innerHTML='<h2>Farbpalette</h2><p>'+p.title+'</p>'+p.palette.map((c,i)=>'<div class="tone"><i style="background:'+c+'"></i>'+p.names[i]+' · '+c+'</div>').join('')
 $('#colors').parentElement.showModal()
 }
 const {dir,cat,save}=b.dataset
 if(dir){slide=(slide+Number(dir)+posts.length)%posts.length;showCover()}
 if(cat){filter=cat;filterGrid()}
 if(save){
 saved.has(save)?saved.delete(save):saved.add(save)
 try{localStorage.setItem('wohnideen',JSON.stringify([...saved]))}catch{}
 if(location.hash==='#liste')render()
 else if(b.classList.contains('save'))b.setAttribute('aria-pressed',saved.has(save))
 else b.textContent=saved.has(save)?'Gemerkt ✓':'Merken'
 updateCount()
 }
}
q.oninput=()=>$('#results').innerHTML=posts.filter(p=>[p.title,p.category,p.description,p.alt,...p.tags].join(' ').toLowerCase().includes(q.value.trim().toLowerCase())).map(p=>`<a href="#${p.id}"><img alt="" src="${p.image}">${p.title}</a>`).join('')||'Keine passende Idee gefunden.'
$('#search').onclick=()=>{q.value='';q.oninput();dialog.showModal();q.focus()}
dialog.onclick=e=>{if(e.target.closest('a,button'))dialog.close()}
document.querySelectorAll('a[href="#home"]').forEach(a=>a.onclick=()=>{slide=0;filter='Alle';if(document.querySelector('#feature')){showCover();filterGrid();scrollTo(0,0)}})
window.onhashchange=()=>{dialog.close();render();app.focus();scrollTo(0,0)}
render()

