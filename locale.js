(()=>{
const link=document.querySelector('.locale')
const path=link.getAttribute('href')
function sync(){link.href=path+location.search+({'#eskiz':'#sketch','#sketch':'#eskiz'}[location.hash]||location.hash)}
sync()
addEventListener('hashchange',sync)
link.addEventListener('click',sync)
link.addEventListener('focus',sync)
link.addEventListener('pointerenter',sync)
})()

;(()=>{
 const header=document.querySelector('.site-header'),menu=header.querySelector('.site-nav'),toggle=header.querySelector('.menu-toggle')
 const mobile=matchMedia('(max-width:900px)')
 const english=document.documentElement.lang==='en'
 const home=document.createElement('button')
 home.type='button'
 home.className='page-start'
 home.textContent=english?'Back to top ↑':'Başa dön ↑'
 menu.append(home)
 menu.id='page-menu'
 toggle.setAttribute('aria-controls',menu.id)
 const close=()=>{
  menu.classList.remove('open')
  toggle.setAttribute('aria-expanded','false')
 }
 home.onclick=()=>{
  close()
  toggle.focus({preventScroll:true})
  window.scrollTo({top:0})
 }
 document.addEventListener('pointerdown',e=>{if(!header.contains(e.target))close()})
 header.addEventListener('focusout',e=>{if(e.relatedTarget&&!header.contains(e.relatedTarget))close()})
 header.addEventListener('focusin',()=>header.classList.remove('away'))
 menu.addEventListener('click',e=>{if(e.target.closest('a'))close()})
 let base=0,queued=false
 function update(){
  queued=false
  const limit=Math.max(0,document.documentElement.scrollHeight-innerHeight)
  const pos=Math.max(0,Math.min(scrollY,limit))
  if(!mobile.matches)return
  header.style.setProperty('--progress',limit?pos/limit:0)
  if(pos<90||pos>=limit-1||menu.classList.contains('open')||header.querySelector(':focus-visible')){
   header.classList.remove('away')
   base=pos
  }else if(Math.abs(pos-base)>18){
   header.classList.toggle('away',pos>base)
   base=pos
  }
 }
 function queue(){if(mobile.matches&&!queued){queued=true;requestAnimationFrame(update)}}
 addEventListener('scroll',queue,{passive:true})
 addEventListener('resize',queue)
 addEventListener('pageshow',()=>{close();update()})
 mobile.addEventListener('change',()=>{close();header.classList.remove('away');update()})
 new ResizeObserver(queue).observe(document.body)
 update()
})()
