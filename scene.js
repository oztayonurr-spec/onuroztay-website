(()=>{
const keys=['xlimbo','hezarfen','karagoz3005','tiyatrolab'],key=keys.find(k=>window.PROJECTS[k].title===document.title.split(' — ')[0])||keys[0],i=keys.indexOf(key),next=keys[(i+1)%keys.length]
const [title,tone,slider,modes,notes]=[
['SAHNE DÜZENİ','#b0a4ff','Bakış açısı',['Cephe','Karşılıklı','Çevre'],['Otuz seyirci aynı yöne bakıyor. Oyuncu, salonun karşı ucunda.','Oyun iki tribünün arasına taşınıyor. Seyirciler birbirini de görüyor.','Seyirci sahneyi dört yandan kuşatıyor. Oyuncunun arkası da seyir alanında.']],
['GALATA → ÜSKÜDAR','#80dcff','Uçuş',['Galata','Boğaz','Üsküdar'],['Galata Kulesi’nden karşı kıyıya uzanan hayalî uçuş rotası.','İki kıyı arasında, manzaraya yukarıdan bakıyoruz.','Üsküdar’a yaklaşırken görüş alanına yeniden çatılar giriyor.']],
['PERDE VE GÖLGE','#ffc780','Işık açısı',['Perde','Gölge','Sanal uzam'],['İki tasvir aynı perdede buluşuyor. Işığı hareket ettirerek gölgelerin yönünü değiştir.','Tasvirlerle ışık kaynağı arasındaki uzaklık değiştikçe gölgeler büyüyor.','Perde katmanlara ayrılıyor. Tasvir ve gölgesi farklı düzlemlerde hareket ediyor.']],
['PROVA ALANI','#97e8d9','Bakış açısı',['Metin','Beden','Mekân'],['İki oyuncu, metnin duraklarını aynı çizgi üzerinde deniyor.','Oyuncular replikler arasındaki mesafeyi adımlarla değiştiriyor.','Aynı karşılaşma, farklı yüksekliklerdeki iki oyun alanına taşınıyor.']],
][i]
if(i===0){modes.push('Hibrit VR');notes.push('İki yanda altışar seyirci oturuyor. Gözlüklerinde salonun boş hâlini görüyorlar. Aralarından geçen oyuncunun görüntüsü arka duvara birkaç saniye gecikmeyle yansıyor.')}
if(i===0){modes.push('Sarmalayıcı Sanat');notes.push('Koltuklar çekiliyor. Seyircilerin adımları zemine yansıtılan çizgilerin yönünü değiştiriyor. Dalgalar dört duvara yayılıyor.')}
const box=document.createElement('section')
box.className='scene';box.style.setProperty('--tone',tone);box.setAttribute('aria-label',title)
box.innerHTML='<header><span>0'+(i+1)+'　/　'+title+'</span><span>ETKİLEŞİMLİ ESKİZ</span></header><canvas width="1200" height="876" role="img"></canvas><label class="adjust">'+slider+'<input type="range" min="0" max="100" aria-label="'+slider+'"><output></output></label><footer><div class="modes">'+modes.map(m=>'<button>'+m+'</button>').join('')+'</div><button class="play"></button></footer><p aria-live="polite"></p>'
if(key==='xlimbo'&&document.querySelector('#visions')){
 document.body.classList.add('limbo')
 document.querySelector('#pd-art').replaceWith(document.querySelector('#cover').content.cloneNode(true))
 document.querySelector('.project-index-tape').after(document.querySelector('#visions').content.cloneNode(true))
 document.querySelector('#stage-slot').append(box)
 document.querySelector('#pd-team span').textContent='DANIŞMANLIK VE KATKILAR'
 if(location.hash==='#temas'||location.hash==='#sarmalanma')requestAnimationFrame(()=>document.querySelector(location.hash).scrollIntoView({behavior:'instant'}))
}else mountProjectView(box,key)
document.querySelector('main').insertAdjacentHTML('beforeend','<a class="next-scene" href="'+next+'.html"><span>SONRAKİ PROJE</span><strong>'+window.PROJECTS[next].title+' ↗</strong></a>')
const $=s=>box.querySelector(s),canvas=$('canvas'),ctx=canvas.getContext('2d'),range=$('input'),play=$('.play'),buttons=[...box.querySelectorAll('.modes button')],pi=Math.PI,{sin,cos}=Math,white='#eeeae1',dim='#ffffff32',reduce=matchMedia('(prefers-reduced-motion:reduce)')
ctx.scale(2,2)
let vr=0,mode=i===0?4:0,phase=i===0?1:0,value=i===1?.04:.5,angle=0,time=0,last=0,paused=reduce.matches||localStorage.stagePaused==='yes',visible=!box.hidden,frame=0
function path(pts,fill,stroke,w=1){
 ctx.beginPath();pts.forEach(([x,y],k)=>k?ctx.lineTo(x,y):ctx.moveTo(x,y))
 if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
 if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=w;ctx.stroke()}
}
function line(pts,c=dim,w=1){path(pts,null,c,w)}
function dot(x,y,r,f,s,ry=r){ctx.beginPath();ctx.ellipse(x,y,r,ry,0,0,pi*2);if(f){ctx.fillStyle=f;ctx.fill()}if(s){ctx.strokeStyle=s;ctx.lineWidth=1;ctx.stroke()}}
function rect(x,y,w,h,f){ctx.fillStyle=f;ctx.fillRect(x,y,w,h)}
function label(t,x,y,f=white){ctx.font='12px monospace';ctx.fillStyle=f;ctx.fillText(t,x,y)}
function halo(x,y,r,c){const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');rect(x-r,y-r,2*r,2*r,g)}
function pt(x,y,z=0){return [300+32*(x*cos(angle)-y*sin(angle)),247+17*(x*sin(angle)+y*cos(angle))-31*z]}
function plane(x,y,z,w,d,f,s){path([[x,y],[x+w,y],[x+w,y+d],[x,y+d]].map(a=>pt(...a,z)),f,s)}
function block(x,y,z,w,d,h,f){
 const corners=[[x,y],[x+w,y],[x+w,y+d],[x,y+d]]
 corners.forEach((a,k)=>{const b=corners[(k+1)%4];if([ -cos(angle),sin(angle),cos(angle),-sin(angle)][k]>0)path([pt(...a,z),pt(...b,z),pt(...b,z+h),pt(...a,z+h)],k%2?'#343345':'#232332','#ffffff36')})
 plane(x,y,z+h,w,d,f,'#ffffff55')
}
function person(x,y,z,f,t=0){
 const [a,b]=pt(x,y,z),step=sin(t)*5
 dot(a,b,12,'#0007',null,4)
 ctx.lineCap='round'
 for(let d of [-1,1]){
 line([[a+2*d,b-17],[a+d*(3+step*.5),b-9],[a+d*(4+step),b]],f,3)
 line([[a+3*d,b-32],[a+7*d,b-25],[a+d*(7-step),b-19]],f,2.6)}
 line([[a,b-31],[a,b-18]],f,8);dot(a,b-41,5,f)
}
let immersion=i===0?1:0, surfaces
function installation(opacity){
 const t=time, visitors=[
  [-2.7+1.25*sin(t*.49),1.95*cos(t*.36),t*3.2],
  [2.75+1.1*cos(t*.41),2.3*sin(t*.32+.9),t*3.8],
  [.25+.8*sin(t*.52),2.55*sin(t*.38-1),t*4.1]
 ]
 // Local coordinates on the floor and four walls, shared along each seam.
 if(!surfaces){
  const panel=(o,u,v,front)=>{
   const surface=document.createElement('canvas')
   surface.width=Math.round(18*Math.hypot(...u));surface.height=Math.round(18*Math.hypot(...v))
   const c=surface.getContext('2d'),pixels=c.createImageData(surface.width,surface.height)
   return {o,u,v,front,surface,c,pixels,stamp:-1}
  }
  const X=[10,0,0],Y=[0,8,0],Z=[0,0,3.72],O=[-5,-4,.18]
  surfaces=[panel(O,X,Z,()=>cos(angle)<0),panel(O,Y,Z,()=>sin(angle)<0),
   panel([-5,4,.18],X,Z,()=>cos(angle)>0),panel([5,-4,.18],Y,Z,()=>sin(angle)>0),panel(O,X,Y,()=>false)]
 }
 function project(panel){
  const {o,u,v,front,surface,c,pixels}=panel
  const {width:w,height:h}=surface,stamp=Math.floor(t*20)
  if(panel.stamp!==stamp){
   panel.stamp=stamp
   const data=pixels.data
   for(let row=0,k=0;row<h;row++){
    const r=row/(h-1),z=r*v[2],sy=o[1]+r*v[1]
    for(let col=0;col<w;col++){
     const x=o[0]+u[0]*col/(w-1),y=sy+u[1]*col/(w-1)
     let f=.81*sin(.88*x+.37*y+.68*t+z)+.73*cos(y*1.04-.54*t+z*.78)+.44*sin(x*.62-y*.86-.41*t-z)
     let glow=0
     for(const [a,b] of visitors){
      const d=Math.sqrt((x-a)**2+(y-b)**2+z*z)
      f+=1.22*cos(2.6*d-1.75*t)/(1+.32*d*d)
      glow+=1/(1+3*d*d)
     }
     const wave=.5+.5*cos(13*f-1.3*t),ridge=wave*wave*wave*wave*wave
     const tint=.5+.5*sin(.52*x-.41*y+.4*t+f)
     const light=(.21+.48*wave+.79*ridge)*(.55+.45*cos(2.2*f-t*.36))
     data[k++]=16+light*(138-113*tint)+156*glow+ridge*26
     data[k++]=14+light*(57+151*tint)+120*glow+ridge*31
     data[k++]=42+light*184+ridge*37+73*glow
     data[k++]=255
    }
   }
   c.putImageData(pixels,0,0)
  }
  const [x,y]=pt(...o),[a,b]=pt(...o.map((n,i)=>n+u[i])),[d,e]=pt(...o.map((n,i)=>n+v[i]))
  ctx.save()
  ctx.globalAlpha=opacity*(front() ? .16 : 1)
  ctx.transform((a-x)/w,(b-y)/w,(d-x)/h,(e-y)/h,x,y)
  ctx.drawImage(surface,0,0);ctx.restore()
 }
 surfaces.forEach(s=>{if(!s.front())project(s)})
 ctx.save();ctx.globalAlpha=opacity
 visitors.sort((a,b)=>pt(a[0],a[1])[1]-pt(b[0],b[1])[1])
 for(const [x,y,step] of visitors){
  const [a,b]=pt(x,y,.2)
  for(let j=0;j<2;j++){
   const rad=(time*.62+j*.5)%1
   ctx.globalAlpha=opacity*(1-rad)*.9
   dot(a,b,8+rad*34,null,'#a3fff5',4+rad*18)
  }
  ctx.globalAlpha=opacity
  halo(a,b-18,37,'#0b091ee0')
  person(x,y,.21,'#fff7df',step)
 }
 ctx.restore()
 surfaces.forEach(s=>{if(s.front())project(s)})
}
function stage(){
 angle=.44+(value-.5)*pi/2+.06*sin(time*.55)
 const lab=i===3
 block(-5,-4,0,10,8,.18,'#1e1e2d')
 for(let j=-5;j<=5;j++)line([pt(j,-4,.19),pt(j,4,.19)],'#ffffff21')
 for(let j=-4;j<=4;j++)line([pt(-5,j,.19),pt(5,j,.19)],'#ffffff21')
 {
 for(const x of [-5,5])for(const y of [-4,4])line([pt(x,y,.18),pt(x,y,3.9)],'#ffffff50')
 plane(-5,-4,3.9,10,8,'#aabaff04','#ffffff50')
 for(let j=-3;j<4;j+=3)line([pt(j,-4,3.9),pt(j,4,3.9)],dim)
 }
 if(i===0){
 const clear=Math.min(1,immersion*1.65), fade=1-clear*clear
 if(clear<1){
 ctx.save();ctx.globalAlpha=fade
 const mix=paused?+(mode===3):vr
 if(mix>.001){
 ctx.save();ctx.globalAlpha=fade*mix
 const wall=(x,z)=>pt(x,-3.97,z)
 path([wall(-4.7,.37),wall(4.7,.37),wall(4.7,3.76),wall(-4.7,3.76)],'#191943',tone)
 for(let j=0;j<33;j++){
 const wave=[]
 for(let k=0;k<=72;k++){
 const x=k/72*9.3-4.65
 wave.push(wall(x,2.03+(j-16)*.056+.43*sin(x*1.25+j*.1-time)+.22*cos(2*x-time*.6+j*.23)))
 }
 line(wave,j<17?'#8982ffad':'#68efeb9e',1.35)
 }
 for(let j=3;j>=0;j--){
 const t=time-2-j*.18
 ctx.globalAlpha=fade*mix*(j?.18:.95)
 person(2*sin(t*.8),-3.97,1.12,'#f5e9ca',t*3)
 }
 ctx.restore()
 }
 let seats=[]
 for(let n=0;n<30;n++){
 let p=[(n%10-4.5)*.87,1+Math.floor(n/10)*.96],q=[(n%5-2)*1.36,(n<15?-1:1)*(1.58+Math.floor(n%15/5)*.91)],r=n<16?[(n%8-3.5)*.95,n<8?-3.15:3.15]:[n<23?-4.36:4.36,(n-16)%7*.8-2.4]
 const a=p.map((v,k)=>phase<=1?v+(q[k]-v)*phase:q[k]+(r[k]-q[k])*(phase-1))
 const slot=n%15,dir=n<15?-1:1
 if(slot>=6&&mix>.999)continue
 seats.push([a[0]*(1-mix)+(slot%6-2.5)*1.42*mix,a[1]*(1-mix)+dir*2.52*mix,slot<6?1:1-mix,dir])}
 const yy=Math.min(phase-1,0)*1.8
 block(-2.9,yy-1.04,.18,5.8,2.08,.11,'#514780')
 seats.sort((a,b)=>pt(...a)[1]-pt(...b)[1]).forEach(([x,y,alpha,dir])=>{
 ctx.save();ctx.globalAlpha=fade*alpha
 x+=(Math.sign(x)||dir)*(4.7-Math.abs(x))*clear
 block(x-.28,y-.27,.18,.56,.54,.32,'#9996b8')
 const side=phase>1.5&&Math.abs(x)>4
 block(x+(side?(x>0?.21:-.28):-.28),y+(side?-.27:(y>0?.20:-.27)),.5,side?.07:.56,side?.54:.07,.46,'#e1dcff')
 if(mix>.01&&alpha===1){
 ctx.globalAlpha=fade*mix
 const [a,b]=pt(x,y,.54)
 line([[a,b-17],[a,b-3]],'#655da7',11)
 for(const d of [-1,1]){
 line([[a+5*d,b-14],[a+7*d,b-6],[a+3*d,b-3]],'#b4adce',3)
 line([[a+3*d,b],[a+4*d-6*dir,b+6*dir],[a+4*d-6*dir,b+6*dir+9]],'#797698',4)
 }
 dot(a,b-23,6,'#b19e91')
 line([[a-6,b-24],[a+6,b-24]],white,2)
 const u=a-dir*4,v=b-24+dir*1.7
 rect(u-6,v-3,12,7,white);rect(u-4,v-2,8,4,'#202140')
 }
 ctx.restore()
 })
 for(const x of [-2.6,2.6]){
 const A=pt(x,-1,3.9),B=pt(x*.32,yy,.32)
 dot(...A,5,white);path([A,[B[0]-44,B[1]],[B[0]+44,B[1]]],tone+'22')
 dot(...B,44,tone+'25',tone+'55',14);halo(...B,88,tone+'38')}
 person(.5*sin(time)*(1-mix)+2*sin(time*.8)*mix,yy,.3,white,time*(2+mix))
 ctx.restore()
 }
 if(immersion>.28)installation(Math.min(1,(immersion-.28)/.72))
 label(mode===4?'360° / ZEMİN + DÖRT DUVAR':mode===3?'12 / VR   +   1 / OYUNCU':'30 / SEYİRCİ',26,414,tone)
 }else if(lab){
 for(let n=-3;n<=3;n++)line([pt(n,-.32,.22),pt(n,.32,.22)],tone,2)
 const h=Math.max(0,phase-1)
 for(let d of [-1,1]){
 let x=d*(2.45+Math.min(phase,1)*sin(time+d)),y=d*Math.min(1,phase)*1.3
 if(h>0)block(d*2.42-1.6,y-1,.19,3.2,2,h*(d>0?1.2:.4),'#387a78')
 const z=.22+h*(d>0?1.2:.4)
 person(x,y,z,d>0?tone:white,time*3)
 line([pt(x,y,z+1.62),pt(x,y,3.9)],tone+'66')
 dot(...pt(x,y,3.9),4,tone)}
 }
}
function flight(){
 const u=value
 halo(425,140,220,'#4ca3e838');dot(421,128,46,'#99d7ff22','#99d7ff55')
 for(let n=0;n<3;n++){
 const ridge=[]
 for(let x=-10;x<=620;x+=5)ridge.push([x,205+20*n+16*sin(x*.018+n)+5*cos(x*.05+n)])
 path([...ridge,[610,296],[-10,296]],['#20293a','#243451','#304361'][n])}
 rect(0,280,600,158,'#142139')
 for(let n=0;n<125;n++){
 let x=(n*71+time*9)%640-40,y=285+n*41%152
 line([[x,y],[x+7+n%36,y]],n%4?'#9bd0ff35':'#79c7ff80')}
 for(let d of [1,-1]){
 ctx.save();if(d<0){ctx.translate(600,0);ctx.scale(-1,1)}
 path([[0,272],[116,287],[d>0?212:162,342],[0,342]],'#1e2230',tone+'77')
 for(let j=0;j<10;j++){let x=17*j,y=299+j*4,h=24+(j*17)%39
 rect(x,y-h,17,h,'#151823');path([[x,y-h],[x+8,y-h-8],[x+17,y-h]],'#676881')
 for(let k=0;k<3;k++)rect(x+4+k*5,y-16,2,4,'#ffda89')}
 ctx.restore()}
 rect(62,199,42,101,'#36374f');rect(60,177,46,32,'#686479')
 for(let x=64;x<=100;x+=7)rect(x,183,4,17,'#202433')
 path([[54,177],[83,111],[112,177]],'#ada8a3',white);line([[83,111],[83,96]],white)
 for(let y=211;y<286;y+=23)for(let x=67;x<102;x+=10)rect(x,y,4,10,'#111119')
 for(let x of [465,553]){rect(x,190,5,95,'#65687a');path([[x-2,190],[x+2,155],[x+7,190]],'#b6b5ba')}
 dot(511,257,34,'#707286');rect(473,257,76,33,'#383e5a')
 const route=t=>[83+428*t,112+108*t-99*sin(pi*t)]
 ctx.setLineDash([4,6]);line(Array.from({length:101},(_,n)=>route(n/100)),tone,1.4);ctx.setLineDash([])
 line(Array.from({length:101},(_,n)=>route(u*n/100)),tone,2.5)
 const [x,y]=route(u)
 halo(x,y,44,'#98e6ff80');ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(108-99*pi*cos(pi*u),428))
 path([[-16,-18],[18,0],[-16,18],[-6,0]],white);ctx.restore()
 label('GALATA',40,382);label('ÜSKÜDAR',482,382);label('BOĞAZ',278,345,tone)
}
function shadow(){
 const a=value*2-1,spread=Math.max(phase-1,0),zoom=1+.29*Math.min(1,phase)
 halo(300+a*150,240,315,'#e6a14f6b')
 for(let j=0;j<3;j++){
 const sx=spread*j*28
 path([[48+sx,54-j*5],[530+sx,54+j*9],[530+sx,375-j*8],[48+sx,375+j*6]],'#ffdba211','#ffd1974a')}
 function puppet(x,d,scale,ghost){
 ctx.save();ctx.translate(x,341);ctx.scale(scale*d,scale)
 const ink=ghost?'#130e18':'#281b24',trim=ghost?ink:'#ffd095',coat=ghost?ink:d>0?'#b84b38':'#31706a'
 const limb=(pts,w)=>{line(pts,ink,w+4);line(pts,coat,w)}
 ctx.lineCap='round';ctx.lineJoin='round'
 for(const side of [-1,1])limb([[side*9,-58],[side*21,-27],[side*24,-6],[side*24+14,-5]],12)
 path([[-25,-122],[15,-124],[29,-85],[40,-46],[-40,-46],[-25,-84]],coat,ink,3)
 for(let k=0;k<6;k++)line([[-29+k*11,-50],[-21+k*8,-78]],trim,1.8)
 line([[-27,-81],[27,-81]],trim,6)
 dot(0,-144,27,ink);path([[12,-163],[41,-145],[23,-142],[18,-127],[4,-136]],coat,ink,2)
 dot(14,-151,6,trim);dot(16,-151,2,ink)
 if(d>0){dot(-3,-171,30,coat,ink,18);line([[-27,-165],[24,-176]],trim,5);dot(-14,-188,7,trim)}
 else{path([[-28,-165],[-15,-214],[7,-196],[26,-168]],coat,ink,2);line([[-22,-171],[16,-181]],trim,5);path([[4,-134],[25,-132],[14,-110]],ink)}
 const t=time*1.8+d
 limb([[-13,-113],[-42,-83],[-23,-67]],11)
 limb([[12,-110],[46,-92],[72+9*cos(t),-111+23*sin(t)]],11)
 dot(46,-92,4,trim);dot(74+9*cos(t),-112+23*sin(t),8,trim)
 if(!ghost){line([[-9,-108],[-85,53]],'#231616aa',2);line([[72+9*cos(t),-111+23*sin(t)],[3,58]],'#231616aa',2)}
 ctx.restore()}
 for(const d of [1,-1]){
 const x=300-d*103
 ctx.globalAlpha=.58;puppet(x-a*54+d*spread*28,d,zoom,true);ctx.globalAlpha=1}
 for(const d of [1,-1])puppet(300-d*(103+spread*48),d,1,false)
 line([[32,344],[568,344]],tone,2)
 dot(300+a*210,405,5,tone);halo(300+a*210,405,38,'#ffb33866')
}
function draw(){
 if(paused&&i===0){immersion=+(mode===4);vr=+(mode===3);phase=mode>=3?1:mode}
 ctx.clearRect(0,0,600,438)
 for(let x=12;x<600;x+=32)line([[x,20],[x,423]],'#ffffff0b')
 for(let y=24;y<428;y+=32)line([[12,y],[588,y]],'#ffffff0b')
 if(i===1)flight();else if(i===2)shadow();else stage()
 $('output').textContent=i===1?Math.round(value*100)+'%':Math.round((value-.5)*90)+'°'
}
function controls(){
 buttons.forEach((b,k)=>b.setAttribute('aria-pressed',k===mode))
 $('p').textContent=notes[mode];canvas.setAttribute('aria-label',title+' — '+notes[mode])
 play.textContent=paused?'▷':'Ⅱ';play.setAttribute('aria-label',paused?'Animasyonu oynat':'Animasyonu durdur')
}
function loop(now){
 frame=0;if(!visible||paused||document.hidden)return
 const dt=Math.min((now-last)/1000,.06);last=now
 time+=dt;if(i===0)immersion=Math.max(0,Math.min(1,immersion+(mode===4?1:-1)*dt*.88))
 const target=i===0&&mode>=3?1:mode
 phase+=(target-phase)*Math.min(1,dt*5)
 vr+=((mode===3?1:0)-vr)*Math.min(1,dt*4)
 if(i===1){
 value+=dt/19
 if(value>=1){value=1;paused=true;controls()}
 range.value=Math.round(value*100)
 const k=value<.22?0:value<.8?1:2
 if(k!==mode){mode=k;controls()}
 }
 draw();schedule()
}
function schedule(){if(!frame&&visible&&!document.hidden&&!paused)frame=requestAnimationFrame(loop)}
function seek(v){
 value=Math.max(0,Math.min(1,v));range.value=Math.round(value*100)
 if(i===1){paused=true;mode=value<.22?0:value<.8?1:2}
 controls();draw()
}
buttons.forEach((b,k)=>b.onclick=()=>{
 mode=k;if(i===1)seek([0,.5,1][k]);else{if(paused)phase=k;controls();draw()}
})
play.onclick=()=>{paused=!paused;if(i===1&&value>=1&&!paused)value=0;if(paused)phase=mode;controls();draw();schedule()}
range.oninput=()=>seek(range.value/100)
let pointer
canvas.onpointerdown=e=>{pointer=[e.clientX,value];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(pointer&&canvas.hasPointerCapture(e.pointerId))seek(pointer[1]+(e.clientX-pointer[0])/canvas.clientWidth)}
canvas.onlostpointercapture=()=>pointer=null
new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()}).observe(box)
document.addEventListener('visibilitychange',schedule)
reduce.addEventListener('change',()=>{if(reduce.matches){paused=true;phase=mode;controls();draw()}})
if(i===0){
 const intro=document.querySelector('.plan h3 + p')
 if(intro)intro.textContent='Beş düzeni deneyin. Seyircinin sahneyi karşıdan izlediği bir salondan, içinde dolaştığı bir yerleştirmeye geçin. Bakış açısını değiştirmek için çizimi sürükleyin.'
 const activate=()=>{
 const art=location.hash==='#immersive-art'||location.hash==='#sarmalayici-sanat'
 if(art||location.hash==='#hibrit-vr'){
 buttons[art?4:3].click()
 requestAnimationFrame(()=>document.querySelector('#stage-slot')?.scrollIntoView({block:'center',behavior:'instant'}))
 }}
 addEventListener('hashchange',activate);activate()
}
range.value=value*100;controls();draw();schedule()
})()
