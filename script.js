(() => {
'use strict';
const body=document.body,reduced=matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches,queued=false;
const hero=document.querySelector('.hero'),film=document.querySelector('.hero-film'),interlude=document.querySelector('.photo-interlude'),interludeImage=document.querySelector('.interlude-image');
const clamp=(n,min=0,max=1)=>Math.max(min,Math.min(max,n));
const toggle=document.getElementById('motion-toggle');
function draw(){queued=false;const vh=innerHeight,total=document.documentElement.scrollHeight-vh;document.querySelector('.progress-line').style.transform=`scaleX(${total>0?clamp(scrollY/total):0})`;if(paused)return;const hr=hero.getBoundingClientRect();if(hr.bottom>0)film.style.transform=`translateY(${clamp(-hr.top,0,vh)*.16}px) scale(${1+clamp(-hr.top/vh)*.05})`;const ir=interlude.getBoundingClientRect();if(ir.top<vh&&ir.bottom>0)interludeImage.style.transform=`translateY(${clamp((vh-ir.top)/(vh+ir.height)) *90-45}px)`;}
function schedule(){if(!queued){queued=true;requestAnimationFrame(draw);}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);
if('IntersectionObserver' in window&&!paused){body.classList.add('motion-ready');const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));}
function updateMotion(){body.classList.toggle('motion-off',paused);toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'تشغيل الحركة':'إيقاف الحركة';if(paused){film.style.transform='none';interludeImage.style.transform='none';}schedule();}
toggle.addEventListener('click',()=>{paused=!paused;updateMotion();});reduced.addEventListener('change',event=>{paused=event.matches;updateMotion();});
const menuButton=document.querySelector('.menu-button'),menu=document.getElementById('site-menu');
function closeMenu(){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','فتح القائمة');menuButton.querySelector('.menu-label').textContent='القائمة';}
menuButton.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة');menuButton.querySelector('.menu-label').textContent=open?'إغلاق':'القائمة';});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){closeMenu();menuButton.focus();}});document.addEventListener('click',event=>{if(!menu.hidden&&!menu.contains(event.target)&&!menuButton.contains(event.target))closeMenu();});
const rail=document.querySelector('.project-rail'),slides=[...rail.querySelectorAll('.project-slide')];
function activeSlide(){const right=rail.getBoundingClientRect().right-parseFloat(getComputedStyle(rail).paddingRight);return slides.reduce((best,slide,i)=>Math.abs(slide.getBoundingClientRect().right-right)<Math.abs(slides[best].getBoundingClientRect().right-right)?i:best,0);}
function goToSlide(index){index=clamp(index,0,slides.length-1);const right=rail.getBoundingClientRect().right-parseFloat(getComputedStyle(rail).paddingRight);const dx=slides[index].getBoundingClientRect().right-right;rail.scrollBy({left:dx,behavior:paused?'instant':'smooth'});}
document.getElementById('next-work').addEventListener('click',()=>goToSlide((activeSlide()+1)%slides.length));document.getElementById('previous-work').addEventListener('click',()=>goToSlide((activeSlide()+slides.length-1)%slides.length));rail.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();goToSlide(activeSlide()+(event.key==='ArrowLeft'?1:-1));}});rail.addEventListener('scroll',()=>{document.querySelector('.rail-status').textContent=activeSlide()===0?'تجربة من باذل':'مساحة للتأمل';},{passive:true});
document.querySelectorAll('[data-dialog]').forEach(button=>button.addEventListener('click',()=>{document.getElementById(button.dataset.dialog).showModal();}));document.querySelectorAll('.detail-dialog').forEach(dialog=>{dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});});
document.getElementById('year').textContent=new Date().getFullYear();updateMotion();draw();
})();
