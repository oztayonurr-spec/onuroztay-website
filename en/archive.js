(()=>{
const q=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const controls=q('.choices'),btns=all('.choices button')
controls.hidden=false
function active(n){btns.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))}
if(q('.groups')){
 function select(n){
  active(n)
  for(const group of all('.groups article > div')){
   ;[...group.children].forEach((p,k)=>p.hidden=n!==3&&n!==k)
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.documentElement.classList.contains('still'))group.animate([{opacity:.2,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:330})
  }
 }
 btns.forEach((b,n)=>b.onclick=()=>select(n));select(1);return
}
const rows=all('#yapimlar article'),search=q('.tools input'),clear=q('.clear')
const normalize=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i').replace(/[^a-z0-9]+/g,' ').trim()
const names=['','actor','director','dramaturgy','supervisor','playwright','assistant director']
let filter=0
q('.tools').hidden=false
const records=rows.map(row=>({row,role:normalize(row.querySelector('p').textContent.split('·')[0]),text:normalize([...row.querySelectorAll('time,h3,p')].map(el=>el.textContent).join(' '))}))
function update(){
 const terms=normalize(search.value).split(' ')
 let total=0
 for(const {row,role,text} of records){
  row.hidden=!role.includes(names[filter])||(filter===2&&role.includes("assistant"))||!terms.every(term=>text.includes(term))
  if(!row.hidden)total++
 }
 q('.tools output').textContent=total?total+' / '+rows.length+' records':'No matching productions.'
 clear.hidden=!filter&&!search.value;active(filter)
}
function reset(){filter=0;search.value='';update()}
btns.forEach((b,n)=>b.onclick=()=>{filter=n;update()})
search.oninput=update
clear.onclick=()=>{reset();search.focus()}
addEventListener('hashchange',()=>{const el=document.getElementById(location.hash.slice(1));if(el?.closest('.credit-list')){reset();el.scrollIntoView()}})
update()
const viewer=q('#viewer'),photo=q('#viewer img'),pics=all('main img'),[prev,next]=all('#viewer .bar button')
let pos=0,swipe
function show(n){
 pos=(n+pics.length)%pics.length
 const source=pics[pos],cap=source.closest('figure')?.querySelector('figcaption')
 photo.src=source.dataset.original||source.src;photo.alt=source.alt
 q('#viewer small').textContent=String(pos+1).padStart(2,'0')+' / '+pics.length
 q('#viewer p').textContent=cap?[...cap.childNodes].map(item=>item.textContent.trim()).filter(Boolean).join(' · '):source.alt
}
pics.forEach((img,i)=>{
 const button=document.createElement('button')
 button.className='enlarge'
 button.setAttribute('aria-label',img.alt+' — enlarge')
 img.before(button);button.append(img)
 button.onclick=()=>{show(i);viewer.showModal()}
})
q('.close').onclick=()=>viewer.close()
prev.onclick=()=>show(pos-1);next.onclick=()=>show(pos+1)
viewer.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();show(pos+(e.key==='ArrowLeft'?-1:1))}}
photo.ontouchstart=e=>swipe=e.touches[0].clientX
photo.ontouchend=e=>{const d=e.changedTouches[0].clientX-swipe;if(Math.abs(d)>48)show(pos+(d>0?-1:1))}
})()
