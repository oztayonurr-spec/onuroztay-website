(()=>{
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const still=()=>document.documentElement.classList.contains('still')||matchMedia('(prefers-reduced-motion:reduce)').matches
const tabs=all('.folio-tabs button'),panels=all('.folio .panel')
function select(index){
 tabs.forEach((t,i)=>{t.setAttribute('aria-pressed',i===index);panels[i].hidden=i!==index})
 if(!still())panels[index].animate([{opacity:.2,clipPath:'inset(0 12% 0 0)'},{opacity:1,clipPath:'inset(0)'}],{duration:480,easing:'cubic-bezier(.16,.7,.2,1)'})
}
tabs.forEach((t,i)=>{
 t.onclick=()=>select(i)
 t.onkeydown=e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return
  e.preventDefault();const next=(i+(/Left|Up/.test(e.key)?-1:1)+tabs.length)%tabs.length
  tabs[next].focus();select(next)
 }
})
const split=one('.split-shot')
if(!split)return
const range=one('.split-shot input'),pic=one('.frame>img'),back=one('.split-shot img'),caption=one('.hero-portrait figcaption span'),replay=one('#replay')
const images=[pic,...all('.work-card img')].map(el=>[el.src,el.alt])
const labels=['STAGE ↔ VR · AI INTERPRETATION','YÜKSEK / OVERSPILL','EMPATOPYA','VUR / YAĞMALA / YENİDEN']
let index=0,raf=0,touched=false
function set(v){
 range.value=v;split.style.setProperty('--pos',v+'%')
 range.setAttribute('aria-valuetext','Stage %'+Math.round(v)+', VR %'+Math.round(100-v))
}
function stop(){touched=true;cancelAnimationFrame(raf)}
function run(points,duration){
 stop()
 if(still()){set(points.at(-1));return}
 const start=performance.now()
 function tick(now){
  const t=Math.min(1,Math.max(0,(now-start)/duration))*(points.length-1),k=Math.min(points.length-2,Math.floor(t))
  set(points[k]+(points[k+1]-points[k])*(1-Math.cos(Math.PI*(t-k)))/2)
  if(t<points.length-1&&!still())raf=requestAnimationFrame(tick)
 }
 raf=requestAnimationFrame(tick)
}
function intro(){run([100,100,0,0,46],4400)}
range.onpointerdown=stop;range.oninput=()=>{stop();set(+range.value)}
all('[data-at]').forEach(b=>b.onclick=()=>run([+range.value,+b.dataset.at],630))
function slide(i){
 stop();index=(i+images.length)%images.length
 split.hidden=index!==0
 ;[pic.src,pic.alt]=images[index]
 caption.textContent='0'+(index+1)+' / 04　'+labels[index]
 if(!still())pic.animate([{opacity:.25},{opacity:1}],{duration:380})
}
replay.onclick=()=>{slide(0);intro();if(innerWidth<901)one('.frame').scrollIntoView({block:'center',behavior:'instant'})}
all('.hero-portrait figcaption button').forEach((b,i)=>b.onclick=()=>slide(index+(i?1:-1)))
one('.hero-portrait').onkeydown=e=>{if(e.target===range)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();slide(index+(e.key==='ArrowLeft'?-1:1))}}
let x
pic.ontouchstart=e=>x=e.touches[0].clientX
pic.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>45)slide(index+(dx<0?1:-1))}
function sync(){replay.hidden=still();if(still()){stop();set(46)}}
new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['class']})
sync()
Promise.all([pic.decode(),back.decode()]).then(()=>{if(!touched&&!still()&&scrollY<80)intro()}).catch(()=>set(46))
})()
