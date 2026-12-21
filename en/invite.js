(()=>{
const root=document.querySelector('.invite'),q=s=>root.querySelector(s)
const choices={
 sahne:['Performance or workshop invitation',q('.proposal').textContent,'../cb96a9470b5e.jpeg','Yüksek / Theatre archive','theatre'],
 akademik:['Academic collaboration','Get in touch about joint research, seminars or speaking invitations on live performance, VR and audience experience.','../photos/b8367ae0bdba.webp','VR / Doctoral research','academic'],
 basin:['Press and interview enquiry','For interviews and filming, please include the publication, topic and preferred date.','../ef4a95b62ff8.jpeg','Empatopya / Press','press'],
 projeler:['Project collaboration','Tell me about an idea we might develop together, or select a project above.','../immersive.webp','Projects / AI visualisation','projects'],
 xlimbo:['X:Limbo — Collaboration','I welcome performance proposals, digital art, technical partnerships and sponsorship enquiries for X:Limbo in Kadıköy.','../circle.webp','X:Limbo / AI visualisation','xlimbo'],
 hezarfen:['Hezarfen Digital Experience','Let’s discuss exhibitions, design and technology partnerships for a virtual flight from Galata to Üsküdar.','../hezarfen.webp','Hezarfen / AI visualisation','hezarfen'],
 karagoz3005:['Karagöz–Hacivat VR','Get in touch about the research proposal bringing together shadow theatre and virtual reality.','../karagoz.webp','Karagöz–Hacivat VR / AI visualisation','karagoz3005'],
 tiyatrolab:['Tiyatro Lab','Contact me about rehearsals, student productions and workshops at Tiyatro Lab.','../29a7a9ceaa61.jpeg','Vur / Yağmala / Yeniden · Tiyatro Lab','tiyatrolab']
}
const select=q('select'),address=q('.address span'),status=q('.address small'),tabs=root.querySelectorAll('.topics button')
const focusPick=q('.focus-pick select')
const prompts={"sanat": "Send a short outline, a link to a recording if available, and what you need from the space.", "teknik": "Tell me about your expertise, equipment you can offer and the scene you want to test together.", "sponsor": "Let me know which phase you would like to support, what you could offer and when you might be available to meet."}
focusPick.value=new URLSearchParams(location.search).get('alan')||''
if(!focusPick.value)focusPick.selectedIndex=0
focusPick.onchange=()=>show('xlimbo',true)
function show(key,save){
 if(!Object.hasOwn(choices,key))key='sahne'
 let [subject,description,url,caption,page]=choices[key]
 const area=key==='xlimbo'?focusPick.value:''
 q('.focus-pick').hidden=key!=='xlimbo'
 if(area){
  subject='X:Limbo — '+focusPick.selectedOptions[0].textContent
  description=prompts[area]
 }
 const project=[...select.options].some(o=>o.value===key)
 if(project)select.value=key
 q('.pick').hidden=!project
 tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.key===(project?'projeler':key))))
 q('.proposal').textContent=description
 q('.delivery a').href='mailto:'+address.textContent+'?subject='+encodeURIComponent(subject)
 document.querySelector('.footer-social a').href=q('.delivery a').href
 q('figure a').href=page+'.html'+(area?'#ortak':'')
 q('figcaption span').textContent=caption
 const img=q('img')
 if(img.getAttribute('src')!==url){
  img.src=url;img.alt=caption
  if(save&&!document.documentElement.classList.contains('still')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
    img.animate([{clipPath:'inset(0 0 0 22%)',opacity:.35},{clipPath:'inset(0)',opacity:1}],{duration:480,easing:'ease-out'})
 }
 status.textContent=''
 if(save)history.replaceState(null,'','?konu='+key+(area?'&alan='+area:''))
}
tabs.forEach(b=>b.onclick=()=>show(b.dataset.key==='projeler'?select.value:b.dataset.key,true))
select.onchange=()=>show(select.value,true)
show(new URLSearchParams(location.search).get('konu'))
q('.delivery button').onclick=async()=>{
 try{await navigator.clipboard.writeText(address.textContent);status.textContent='Copied ✓'}
 catch{
 const range=document.createRange();range.selectNodeContents(address)
 const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range)
 status.textContent='Address selected. Use Copy.'
 }
}
})()
