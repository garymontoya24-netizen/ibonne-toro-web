document.addEventListener('click',function(e){var b=e.target.closest('.video button');if(!b)return;var c=b.parentNode,f=document.createElement('iframe');f.src=c.dataset.src;f.title='Video de la propiedad';f.allow='encrypted-media; fullscreen';f.allowFullscreen=true;c.textContent='';c.appendChild(f);});document.addEventListener('click',function(e){var b=e.target.closest('.filtros button');if(!b)return;b.parentNode.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});document.querySelectorAll('.lista .card').forEach(function(c){c.hidden=!!b.dataset.f&&c.querySelector('.eyebrow').textContent.indexOf(b.dataset.f+' ')!==0});});
(function(){var lb,g,imgs,i,x0,last,sent={};
function tr(n){if(sent[n]||!window.fbq)return;sent[n]=1;var d=document.documentElement.dataset;try{fbq('trackCustom',n,{content_ids:[d.propiedad],content_name:d.nombre,content_type:'home_listing',value:Number(d.precio),currency:'COP'})}catch(e){}}
function show(n){i=(n+imgs.length)%imgs.length;lb.querySelector('.lb-i').src=imgs[i].src;lb.querySelector('.lb-i').alt=imgs[i].alt;lb.querySelector('.lb-c').textContent=(i+1)+' / '+imgs.length;if(i===imgs.length-1)tr('FotosCompletas')}
function close(){if(!lb)return;document.removeEventListener('keydown',key);lb.remove();lb=null;document.documentElement.style.overflow='';if(last&&last.focus)last.focus()}
function key(e){if(e.key==='Escape')close();else if(e.key==='ArrowLeft')show(i-1);else if(e.key==='ArrowRight')show(i+1);else if(e.key==='Tab'){var f=lb.querySelectorAll('button,a[href]');if(!f.length)return;var a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}
function open(gal,n,trg){g=gal;last=trg;imgs=[].slice.call(gal.querySelectorAll('[data-i] img')).sort(function(a,b){return a.parentNode.dataset.i-b.parentNode.dataset.i});var d=gal.dataset;
lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label',d.dlg);
lb.innerHTML='<span class="lb-c"></span><button type="button" class="lb-x" aria-label="'+d.close+'">&times;</button><button type="button" class="lb-p" aria-label="'+d.prev+'">&#8249;</button><img class="lb-i" alt=""><button type="button" class="lb-n" aria-label="'+d.next+'">&#8250;</button><a class="btn oro lb-wa" target="_blank" rel="noopener"></a>';
var w=lb.querySelector('.lb-wa');w.href=d.wa;w.textContent=d.waLabel;
lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-x'))close();else if(e.target.closest('.lb-p'))show(i-1);else if(e.target.closest('.lb-n'))show(i+1)});
lb.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>50)show(i+(dx<0?1:-1))});
document.body.appendChild(lb);tr('VerFotos');document.documentElement.style.overflow='hidden';document.addEventListener('keydown',key);show(n);lb.querySelector('.lb-x').focus()}
document.addEventListener('click',function(e){var b=e.target.closest('.gal2 [data-i]');if(b)open(b.closest('.gal2'),+b.dataset.i,b)});})();
(function(){var s=document.querySelector('.destacadas');if(!s)return;var sl=s.querySelectorAll('.d-slide'),dots=s.querySelectorAll('.d-dots button:not(.d-pausa)'),pb=s.querySelector('.d-pausa'),i=0,timer,pausa=false,foco=false,DUR=10000;
s.style.setProperty('--d-dur',DUR+'ms');
var ims=s.querySelectorAll('img[data-pos]');for(var k=0;k<ims.length;k++)ims[k].style.objectPosition=ims[k].getAttribute('data-pos');
function bar(on){for(var k=0;k<dots.length;k++)dots[k].classList.remove('run');if(on){void dots[i].offsetWidth;dots[i].classList.add('run')}}
function show(n){if(n===i)return;sl[i].classList.remove('on');sl[i].setAttribute('inert','');i=(n+sl.length)%sl.length;sl[i].classList.add('on');sl[i].removeAttribute('inert');
for(var k=0;k<dots.length;k++)dots[k].setAttribute('aria-current',k===i?'true':'false')}
function stop(){clearTimeout(timer);bar(false)}
function play(){stop();if(pausa||foco||document.hidden||sl.length<2)return;bar(true);timer=setTimeout(function(){show((i+1)%sl.length);play()},DUR)}
s.querySelector('.d-prev').addEventListener('click',function(){show((i-1+sl.length)%sl.length);play()});
s.querySelector('.d-next').addEventListener('click',function(){show((i+1)%sl.length);play()});
for(var k=0;k<dots.length;k++)(function(k){dots[k].addEventListener('click',function(){show(k);play()})})(k);
var es=document.documentElement.lang!=='en';
pb.addEventListener('click',function(){pausa=!pausa;pb.setAttribute('aria-pressed',pausa);pb.setAttribute('aria-label',pausa?(es?'Reanudar el carrusel':'Resume the carousel'):(es?'Pausar el carrusel':'Pause the carousel'));play()});
s.addEventListener('focusin',function(e){if(e.target.matches(':focus-visible')){foco=true;stop()}});
s.addEventListener('focusout',function(){if(!s.contains(document.activeElement)||!document.activeElement.matches(':focus-visible')){foco=false;play()}});
var x0=null;s.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
s.addEventListener('touchend',function(e){if(x0===null)return;var dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>45){show((i+(dx<0?1:-1)+sl.length)%sl.length);play()}});
document.addEventListener('visibilitychange',function(){document.hidden?stop():play()});play()})();
