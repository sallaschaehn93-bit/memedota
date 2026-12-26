const wave=document.querySelector('#wave')
for(let i=0;i<83;i++){
 const bar=document.createElement('i')
 const h=Math.sin(i*12.32)**2*Math.sin(i/82*Math.PI)**1.5
 bar.style.height= (5+145*h)+'%'
 wave.append(bar)
}
const choices=[...document.querySelectorAll('.examples button')]
choices.forEach((b,i)=>b.onclick=()=>{
 choices.forEach(x=>x.setAttribute('aria-pressed',x===b))
 document.querySelector('#letter').textContent=document.querySelector('#result').textContent=b.textContent
 document.querySelector('#word').textContent=['огонь','буря','щит','взрыв'][i]
})
const tabs=[...document.querySelectorAll('[data-img]')]
tabs.forEach(b=>b.onclick=()=>{
 tabs.forEach(x=>x.setAttribute('aria-pressed',x===b))
 const shot=document.querySelector('#shot')
 shot.src=b.dataset.img+'.png'
 shot.alt=b.querySelector('b').textContent
})
