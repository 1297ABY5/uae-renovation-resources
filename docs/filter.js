const search=document.querySelector('#find'),areas=Array.from(document.querySelectorAll('.area')),counter=document.querySelector('#match')
function update(){
 const text=search.value.trim().toLowerCase()
 for (const box of areas) {
 const items=Array.from(box.querySelectorAll('.model'))
 const full=box.querySelector('summary').textContent.toLowerCase().includes(text)
 items.forEach(s=>s.hidden=!full&&!s.textContent.toLowerCase().includes(text))
 box.hidden=!full&&items.every(s=>s.hidden)
 box.open=!box.hidden&&text.length>1
 }
 const n=areas.filter(a=>!a.hidden).length
 counter.textContent=text?n+(n===1?' matching community':' matching communities'):''
}
search.addEventListener('input',update)
function reveal(){let x=document.getElementById(location.hash.slice(1));if(x&&x.tagName==='DETAILS'){if(x.hidden){search.value='';update()}x.open=true;x.scrollIntoView()}}
addEventListener('hashchange',reveal);reveal()
