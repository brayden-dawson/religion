document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
const page=document.body.dataset.page; document.querySelectorAll('.nav-links a').forEach(a=>{if(a.dataset.page===page)a.classList.add('active')});
