(() => {
'use strict';
const body=document.body,reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches,queued=false;
const hero=document.querySelector('.hero'),film=document.querySelector('.hero-film');
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
const toggle=document.getElementById('motion-toggle'),intro=document.querySelector('.intro-grid');
function draw(){queued=false;const vh=innerHeight,total=document.documentElement.scrollHeight-vh;document.querySelector('.progress-line').style.transform=`scaleX(${total>0?clamp(scrollY/total):0})`;if(paused)return;const hr=hero.getBoundingClientRect();if(hr.bottom>0)film.style.transform=`translateY(${clamp(-hr.top,0,vh)*.08}px) scale(${1+clamp(-hr.top/vh)*.025})`;const ir=intro.getBoundingClientRect();if(ir.top<vh&&ir.bottom>0)intro.style.setProperty('--portrait-drift',`${(clamp((vh-ir.top)/(vh+ir.height))-.5)*32}px`);}
function schedule(){if(!queued){queued=true;requestAnimationFrame(draw);}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
if('IntersectionObserver' in window&&!paused){body.classList.add('motion-ready');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}
function updateMotion(){body.classList.toggle('motion-off',paused);toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'تشغيل الحركة':'إيقاف الحركة';if(paused){film.style.transform='none';intro.style.setProperty('--portrait-drift','0px');}schedule();}
toggle.addEventListener('click',()=>{paused=!paused;updateMotion();});reduced.addEventListener('change',event=>{paused=event.matches;updateMotion();});
const menuButton=document.querySelector('.menu-button'),menu=document.getElementById('site-menu');
function closeMenu(){body.classList.remove('menu-open');menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','فتح القائمة');menuButton.querySelector('.menu-label').textContent='القائمة';}
menuButton.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;body.classList.toggle('menu-open',open);menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة');menuButton.querySelector('.menu-label').textContent=open?'إغلاق':'القائمة';});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){closeMenu();menuButton.focus();}});document.addEventListener('click',event=>{if(!menu.hidden&&!menu.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
document.querySelectorAll('.interactive-surface').forEach(surface=>{surface.addEventListener('pointermove',event=>{if(paused||event.pointerType!=='mouse')return;const box=surface.getBoundingClientRect();const x=(event.clientX-box.left)/box.width,y=(event.clientY-box.top)/box.height;surface.style.setProperty('--pointer-x',x*100+'%');surface.style.setProperty('--pointer-y',y*100+'%');surface.style.setProperty('--tilt-x',(y-.5)*-3+'deg');surface.style.setProperty('--tilt-y',(x-.5)*3+'deg');});surface.addEventListener('pointerleave',()=>{surface.style.setProperty('--tilt-x','0deg');surface.style.setProperty('--tilt-y','0deg');});});
document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>{document.getElementById(button.dataset.dialog).showModal();}));document.querySelectorAll('.detail-dialog').forEach(dialog=>{dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});});
document.getElementById('year').textContent=new Date().getFullYear();updateMotion();draw();
})();
