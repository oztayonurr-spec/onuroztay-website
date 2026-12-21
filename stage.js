(()=>{
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(pointer:fine)')
const navBar=one('.site-nav'),burger=one('.menu-toggle'),disc=one('.brand-disc'),ring=one('.cursor-orbit'),motion=one('#motion'),figure=one('.hero-portrait'),hero=one('.hero-photo')
if(disc)disc.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 40 40"><circle cx="20" cy="20" r="19" fill="none" stroke="currentColor"/></svg>')
all('.site-nav a').forEach((a,i)=>{a.style.setProperty('--i',i);if(a.pathname===location.pathname)a.setAttribute('aria-current','page')})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&navBar?.classList.contains('open')){burger.click();burger.focus()}})
all('.project-strips small,.pd-tags span,.hero-portrait figcaption,.academic-ticker, .project-strips small').forEach(el=>el.lang='en')
let stopped=false,raf=0,mx=0,my=0,px=0,py=0
function paint(){
 raf=0;if(stopped)return
 px+=(mx-px)*.13;py+=(my-py)*.13
 if(figure&&!figure.querySelector('.split-shot')){
 figure.style.setProperty('--x',-py*4+'deg');figure.style.setProperty('--y',px*5+'deg')
 figure.style.setProperty('--shift',-Math.min(scrollY,innerHeight)*.065+'px')
 root.style.setProperty('--dx',px*9+'px');root.style.setProperty('--dy',py*8+'px')
 }
 if(Math.abs(mx-px)+Math.abs(my-py)>.003)raf=requestAnimationFrame(paint)
}
function update(){if(!raf&&!stopped)raf=requestAnimationFrame(paint)}
addEventListener('pointermove',e=>{
 if(stopped||!fine.matches)return
 mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1
 if(ring){ring.style.opacity='1';ring.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';ring.classList.toggle('over',!!e.target.closest('a,button'))}
 update()
},{passive:true})
document.addEventListener('pointerleave',()=>{if(ring)ring.style.opacity='0';mx=my=0;update()})
addEventListener('scroll',update,{passive:true})
function mode(){
 stopped=reduce.matches||localStorage.stagePaused==='yes'
 root.classList.toggle('still',stopped)
 if(motion){motion.textContent=reduce.matches?'HAREKET AZALTILDI':stopped?'▷　HAREKETİ AÇ':'Ⅱ　HAREKETİ DURDUR';motion.disabled=reduce.matches;motion.setAttribute('aria-pressed',stopped)}
 if(stopped){document.getAnimations().forEach(a=>a.cancel());root.removeAttribute('style')}else update()
}
motion?.addEventListener('click',()=>{localStorage.stagePaused=stopped?'no':'yes';mode()})
reduce.addEventListener('change',mode);mode()
const watch=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
 if(!isIntersecting)return
 watch.unobserve(target)
 if(!stopped)target.animate([{opacity:0,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],{duration:670,easing:'cubic-bezier(.18,.75,.2,1)',delay:Math.min(5,Number(target.dataset.step)||0)*75,fill:'backwards'})
}),{threshold:.06})
all('.trace-line article,.work-card,.project-strips a,.site-nav a').forEach(el=>el.dataset.step=[...el.parentElement.children].indexOf(el))
all('.vision-img,.vision-title,.section h2,.work-card,.project-strips a,.trace-line article,.statement blockquote,.project-detail-grid').forEach(el=>watch.observe(el))
})()
