(() => {
'use strict';
const body=document.body, reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches, scheduled=false;
const hero=document.querySelector('.hero'), heroImage=document.querySelector('.hero-image');
const stories=[...document.querySelectorAll('.story')];
const reveals=[...document.querySelectorAll('.reveal')];
const focus=document.querySelector('[data-focus]');
const original=focus.textContent.trim();
focus.textContent='';
original.split(/\s+/).forEach((word,i)=>{const span=document.createElement('span');span.className='focus-word';span.textContent=word;focus.append(span,document.createTextNode(' '));});
const words=[...focus.querySelectorAll('span')];
if ('IntersectionObserver' in window && !paused) {
 body.classList.add('motion-ready');
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.1});
 reveals.forEach(el=>observer.observe(el));
}
const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
function render(){
 scheduled=false;
 const vh=window.innerHeight;
 const max=document.documentElement.scrollHeight-vh;
 document.querySelector('.reading-progress').style.transform=`scaleX(${max>0?clamp(window.scrollY/max):0})`;
 if(paused)return;
 const hr=hero.getBoundingClientRect();
 if(hr.bottom>0)heroImage.style.transform=`translateY(${clamp(-hr.top,0,900)*.18}px) scale(${1+clamp(-hr.top/vh)*.04})`;
 const fr=focus.getBoundingClientRect();
 const lit=Math.ceil(clamp((vh*.92-fr.top)/(vh*.55))*words.length);
 words.forEach((word,i)=>word.classList.toggle('lit',i<lit));
 stories.forEach(story=>{const r=story.getBoundingClientRect();if(r.top<vh&&r.bottom>0){const p=clamp(-r.top/Math.max(1,r.height-vh));story.querySelector('img').style.transform=`translateY(${(p-.5)*65}px) scale(${1.03+p*.025})`;}});
}
function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(render);}}
window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue);
const toggle=document.getElementById('motion-toggle');
function updateMotion(){body.classList.toggle('motion-off',paused);toggle.setAttribute('aria-pressed',String(paused));toggle.textContent=paused?'تشغيل الحركة':'إيقاف الحركة';if(paused){heroImage.style.transform='none';stories.forEach(s=>s.querySelector('img').style.transform='none');}queue();}
toggle.addEventListener('click',()=>{paused=!paused;updateMotion();});
reduced.addEventListener('change',event=>{paused=event.matches;updateMotion();});
const menuButton=document.querySelector('.menu-toggle'),menu=document.getElementById('mobile-menu');
function closeMenu(){menu.hidden=true;menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','فتح القائمة');}
menuButton.addEventListener('click',()=>{const open=menu.hidden;menu.hidden=!open;menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'إغلاق القائمة':'فتح القائمة');});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeMenu();menuButton.focus();}});
document.querySelectorAll('.journey-row').forEach(row=>row.addEventListener('toggle',()=>{if(row.open)document.querySelectorAll('.journey-row').forEach(other=>{if(other!==row)other.open=false;});}));
const lightbox=document.getElementById('lightbox'),lightImage=document.getElementById('lightbox-image'),caption=document.getElementById('lightbox-caption');
document.querySelectorAll('.photo-card').forEach(card=>card.addEventListener('click',()=>{lightImage.src=card.dataset.photo;lightImage.alt=card.querySelector('img').alt;caption.textContent=card.dataset.caption;lightbox.showModal();}));
document.querySelector('.lightbox-close').addEventListener('click',()=>lightbox.close());
lightbox.addEventListener('click',e=>{if(e.target===lightbox){const r=lightbox.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lightbox.close();}});
lightbox.addEventListener('close',()=>{lightImage.removeAttribute('src');});
document.getElementById('year').textContent=new Date().getFullYear();
updateMotion();render();
})();
