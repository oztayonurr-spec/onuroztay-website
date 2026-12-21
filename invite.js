(()=>{
const root=document.querySelector('.invite'),q=s=>root.querySelector(s)
const choices={
 sahne:['Sahne ve atölye daveti',q('.proposal').textContent,'cb96a9470b5e.jpeg','Yüksek　/　Tiyatro arşivi','theatre'],
 akademik:['Akademik iş birliği','Canlı performans, VR ve seyirci deneyimi üzerine ortak araştırmalar, seminerler ve konuşma davetleri için yazabilirsiniz.','photos/b8367ae0bdba.webp','VR　/　Doktora araştırması','academic'],
 basin:['Söyleşi ve basın talebi','Söyleşi ya da çekim için yayın adını, konuyu ve düşündüğünüz tarihi paylaşabilirsiniz.','ef4a95b62ff8.jpeg','Empatopya　/　Basında','press'],
 projeler:['Proje iş birliği','Birlikte geliştirebileceğimiz bir fikriniz varsa anlatın. Belirli bir çalışma için yukarıdan proje adını seçebilirsiniz.','immersive.webp','Proje arşivi　/　Yapay zekâ görseli','projects'],
 xlimbo:['X:Limbo — İş birliği','Kadıköy’de geliştirdiğim X:Limbo için performans, dijital sanat, teknik ortaklık ve sponsorluk önerilerinizi bekliyorum.','circle.webp','X:Limbo　/　Yapay zekâ görseli','xlimbo'],
 hezarfen:['Hezarfen Dijital Deneyim','Galata’dan Üsküdar’a uzanan sanal uçuş deneyimi için sergileme, tasarım ve teknoloji ortaklıklarını konuşabiliriz.','hezarfen.webp','Hezarfen　/　Yapay zekâ görseli','hezarfen'],
 karagoz3005:['Karagöz–Hacivat VR','Gölge oyunu ve sanal gerçekliği bir araya getiren araştırma önerisiyle ilgili bana yazabilirsiniz.','karagoz.webp','Karagöz–Hacivat VR　/　Yapay zekâ görseli','karagoz3005'],
 tiyatrolab:['Tiyatro Lab','Tiyatro Lab’in prova süreci, öğrenci yapımları ve atölyeler hakkında bana yazabilirsiniz.','29a7a9ceaa61.jpeg','Vur / Yağmala / Yeniden　·　Tiyatro Lab','tiyatrolab']
}
const select=q('select'),address=q('.address span'),status=q('.address small'),tabs=root.querySelectorAll('.topics button')
const focusPick=q('.focus-pick select')
const prompts={"sanat": "İşinin kısa bir özetini, varsa bir kayıt bağlantısını ve mekândan beklentilerini paylaşabilirsin.", "teknik": "Uzmanlık alanını, önerebileceğin ekipmanı ve birlikte denemek istediğin sahneyi yazabilirsin.", "sponsor": "Hangi aşamaya, nasıl bir destekle katılmak istediğini paylaşabilirsin. Bir görüşme için uygun olduğun tarihleri de ekleyebilirsin."}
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
 try{await navigator.clipboard.writeText(address.textContent);status.textContent='Kopyalandı ✓'}
 catch{
 const range=document.createRange();range.selectNodeContents(address)
 const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range)
 status.textContent='Adres seçildi. Kopyala komutunu kullanın.'
 }
}
})()
