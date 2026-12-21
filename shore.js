(()=>{
const room=document.getElementById('kiyi')
if(!room)return
const canvas=room.querySelector('canvas'),ctx=canvas.getContext('2d'),slider=room.querySelector('input'),button=room.querySelector('button')
let active=!document.documentElement.classList.contains('still'),visible=false,frame=0,last=0,time=0,focus=.52
function render(){
 const w=canvas.width,h=canvas.height,c=ctx
 if(!w||!h)return
 c.save()
 c.scale(w,h)
 const g=c.createRadialGradient(focus,.45,.01,focus,.45,.76)
 g.addColorStop(0,'#432460');g.addColorStop(.46,'#191438');g.addColorStop(1,'#050514')
 c.fillStyle=g;c.fillRect(0,0,1,1)
 c.lineWidth=.001
 for(const x of [.21,.79]){
 c.fillStyle='#02001f66';c.fillRect(x<.5?0:x,0,.21,1)
 c.fillStyle='#aba4fb44';c.fillRect(x,0,.001,.68)
 }
 c.restore()
 const floor=x=>.68+Math.max(0,Math.abs(x-.5)-.29)*.95
 c.beginPath();c.moveTo(0,h);for(const x of [0,.21,.79,1])c.lineTo(x*w,h*floor(x))
 c.lineTo(w,h);c.fillStyle='#090919';c.fill()
 c.save();c.globalCompositeOperation='lighter'
 const path=new Path2D(),reflection=new Path2D()
 for(let k=0;k<56;k++){
 const q=k/55
 const line=new Path2D(),mirror=new Path2D()
 for(let j=0;j<=250;j++){
 const x=j/250,b=floor(x),depth=(b-.45)/.23
 const u=x<.21?-.29+(.21-x)*-1.6:x>.79?.29+(x-.79)*1.6:x-.5
 const dist=x-focus
 const wave=.094*Math.sin(10*u+q*4-time)+.039*Math.sin(22*u-time*1.3+q*3)
 const rise=Math.exp(-dist*dist*34)*(.18+.052*Math.sin(time+q*4))
 const y=.45+depth*(.04+.13*q+wave-rise)
 line.lineTo(w*x,h*y)
 mirror.lineTo(w*x,h*(b+(b-y)*.65))
 }
 c.strokeStyle=k<40?'rgba(103,109,255,.6)':'rgba(255,113,47,.82)'
 c.lineWidth=w/1300*(k%9===0?2.2:1)
 c.stroke(line);path.addPath(line)
 c.globalAlpha=.32;c.stroke(mirror);c.globalAlpha=1;reflection.addPath(mirror)
 }
 c.filter='blur(7px)';c.strokeStyle='rgba(91,67,255,.21)';c.lineWidth=3;c.stroke(path);c.stroke(reflection)
 c.restore()
}
function loop(now){
 if(now-last>32){time+=Math.min(now-last,60)*.00064;last=now;render()}
 frame=requestAnimationFrame(loop)
}
function update(){
 cancelAnimationFrame(frame)
 button.textContent=active?'Durdur':'Oynat'
 if(visible){render();if(active)frame=requestAnimationFrame(loop)}
}
new ResizeObserver(()=>{
 canvas.width=Math.min(1500,canvas.clientWidth*devicePixelRatio)
 canvas.height=Math.round(canvas.width*canvas.clientHeight/canvas.clientWidth)
 update()
}).observe(canvas)
new IntersectionObserver(([e])=>{visible=e.isIntersecting;update()}).observe(canvas)
button.onclick=()=>{active=!active;update()}
slider.oninput=()=>{focus=slider.value/100;if(!active)render()}
function move(e){
 const r=canvas.getBoundingClientRect()
 slider.value=100*(e.clientX-r.left)/r.width;slider.oninput()
}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);move(e)}
canvas.onpointermove=e=>{if(e.buttons||e.pointerType==='mouse')move(e)}
if(['#kiyi','#oturma'].includes(location.hash))requestAnimationFrame(()=>document.querySelector(location.hash).scrollIntoView({behavior:'instant'}))
})()
