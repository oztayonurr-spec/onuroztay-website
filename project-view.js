function mountProjectView(sketch,key){
 const en=document.documentElement.lang==='en'
 const tr=(a,b)=>en?b:a
 const asset=en?'../':''
 const concept=tr('Yapay zekâ ile konsept görselleştirmesi','AI concept visualisation')
 const data={
 hezarfen:[tr('Uçuşu dene','Explore flight'),['hezarfen.webp',tr('Galata’dan Üsküdar’a','Galata to Üsküdar'),tr('Galata Kulesi önünde VR uçuş deneyimi','VR flight experience overlooking Galata Tower')]],
 karagoz3005:[tr('Işığı değiştir','Move the light'),['karagoz.webp',tr('Gölge perdesi ve VR','Shadow theatre and VR'),tr('Karagöz ve Hacivat perdesinin önünde VR gözlüklü seyirci','Spectator in a headset facing the Karagöz and Hacivat screen')]],
 tiyatrolab:[tr('Provayı dene','Explore rehearsal'),
 ['29a7a9ceaa61.jpeg','Vur / Yağmala / Yeniden · 2023',tr('Süpervizör','Supervisor')],
 ['photos/e2ba9a9e12ed.webp','Sarı Ay / Yellow Moon · 2024',tr('Yönetmen','Director')],
 ['5c76b2b0c94d.jpeg','Böcek · 2022',tr('Süpervizör','Supervisor')],
 ['0dfa170a3201.jpeg','Antigone · 2019',tr('Yönetmen','Director')]]
 }
 if(!data[key])return document.querySelector('#pd-art').replaceWith(sketch)
 const [action,...photos]=data[key],lab=photos.length>1
 const container=document.createElement('div')
 container.className='project-view'
 container.innerHTML='<div class="view-switch" role="group"><button type="button"></button><button type="button"></button></div><figure><div class="view-still"><img fetchpriority="high"></div><figcaption><div aria-live="polite"><strong></strong><small></small></div></figcaption></figure>'
 const q=s=>container.querySelector(s)
 const [still,explore]=container.querySelectorAll('button'),figure=q('figure'),image=q('img')
 q('.view-switch').setAttribute('aria-label',tr('Proje görünümü','Project view'))
 still.textContent=lab?tr('Sahne fotoğrafları','Stage photos'):tr('Konsept görseli','Concept image')
 explore.textContent=action+' ↗'
 let index=0
 function photo(n){
  index=(n+photos.length)%photos.length
  const [name,caption,detail]=photos[index]
  image.src=asset+name
  image.alt=lab?caption:detail
  q('strong').textContent=caption
  q('small').textContent=lab?'0'+(index+1)+' / 04　'+detail:concept
 }
 if(lab){
  for(const dir of [-1,1]){
   const b=document.createElement('button')
   b.type='button';b.textContent=dir<0?'←':'→'
   b.setAttribute('aria-label',dir<0?tr('Önceki yapım','Previous production'):tr('Sonraki yapım','Next production'))
   b.onclick=()=>photo(index+dir)
   q('figcaption').append(b)
  }
  let start
  image.ontouchstart=e=>start=e.touches[0]
  image.ontouchend=e=>{
   if(!start)return
   const end=e.changedTouches[0],x=start.clientX-end.clientX
   if(Math.abs(x)>Math.max(50,Math.abs(end.clientY-start.clientY)))photo(index+Math.sign(x))
   start=null
  }
 }
 function view(active){
  still.setAttribute('aria-pressed',!active)
  explore.setAttribute('aria-pressed',active)
  figure.hidden=active
  sketch.hidden=!active
 }
 const hash=en?'#sketch':'#eskiz'
 container.id=hash.slice(1)
 container.append(sketch)
 document.querySelector('#pd-art').replaceWith(container)
 photo(0)
 view(location.hash===hash)
 function select(active){
  view(active)
  history.replaceState(null,'',location.pathname+location.search+(active?hash:''))
  if(container.getBoundingClientRect().top<0)container.scrollIntoView({block:'start',behavior:'instant'})
 }
 still.onclick=()=>select(false)
 explore.onclick=()=>select(true)
 addEventListener('hashchange',()=>view(location.hash===hash))
 if(location.hash===hash)requestAnimationFrame(()=>container.scrollIntoView({behavior:'instant'}))
}
