(()=>{
const header=document.querySelector('.study'),images=header.querySelectorAll('img'),buttons=header.querySelectorAll('button'),question=header.querySelector('p')
const questions=['Oyuncu elini size uzatıyor. Yanınızdaki seyircinin de aynı anda öne eğildiğini fark ediyorsunuz. Onun tepkisi sizin deneyiminizi değiştirir mi?',question.textContent]
buttons.forEach((button,i)=>button.onclick=()=>{
 if(button.getAttribute('aria-pressed')==='true')return
 buttons.forEach((item,j)=>item.setAttribute('aria-pressed',String(i===j)))
 images.forEach((item,j)=>item.hidden=i===j)
 header.classList.toggle('live',i===0)
 question.textContent=questions[i]
})
const groups=document.querySelector('.groups')
document.querySelectorAll('.choices button').forEach((button,i)=>button.addEventListener('click',()=>groups.classList.toggle('testing',i===0||i===2)))
})()
