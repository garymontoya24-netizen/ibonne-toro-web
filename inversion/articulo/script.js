document.addEventListener('DOMContentLoaded',()=>{
 const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
 if(menu&&nav){menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open?'true':'false');menu.textContent=open?'×':'☰'});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}))}
 const progress=document.getElementById('readingProgress');
 const update=()=>{if(!progress)return;const d=document.documentElement;const max=d.scrollHeight-d.clientHeight;progress.style.width=(max>0?(d.scrollTop/max)*100:0)+'%'};window.addEventListener('scroll',update,{passive:true});update();
 document.querySelectorAll('.accordion-trigger').forEach(btn=>btn.addEventListener('click',()=>{const item=btn.closest('.accordion-item');const open=item.classList.toggle('open');btn.setAttribute('aria-expanded',open?'true':'false');btn.querySelector('span:last-child').textContent=open?'−':'＋'}));
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});document.querySelectorAll('.card,.kpi,.step,.photo-frame').forEach(el=>{el.classList.add('reveal');observer.observe(el)});
});