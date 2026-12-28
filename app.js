
async function loadSite(){
  try { const r=await fetch(new URL('../data/site.json',document.currentScript.src)); if(!r.ok) throw new Error(); return await r.json(); }
  catch(e){ return JSON.parse(localStorage.getItem('masemba_site')||'{}'); }
}
function saveSite(data){localStorage.setItem('masemba_site',JSON.stringify(data))}
function renderSite(data){
 document.querySelectorAll('[data-class]').forEach(x=>x.textContent=data.className||'7C MASEMBA');
 document.querySelectorAll('[data-school]').forEach(x=>x.textContent=data.school||'MTsN 9 Bantul');
 document.querySelectorAll('[data-teacher]').forEach(x=>x.textContent=data.homeroomTeacher||'Tyan Kurniansyah');
 document.querySelectorAll('[data-count]').forEach(x=>x.textContent=data.studentCount||32);
 document.querySelectorAll('[data-finance]').forEach(x=>x.href=data.financeUrl||'#');
 document.querySelectorAll('[data-wa]').forEach(x=>x.href=data.whatsappUrl||'#');
 const holder=document.querySelector('#announcement-list');
 if(holder){holder.innerHTML='';(data.announcements||[]).forEach(a=>{const el=document.createElement('article');el.className='card reveal visible';el.innerHTML=`<span class="tag">${escapeHtml(a.date||'Info kelas')}</span><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.body)}</p>`;holder.appendChild(el)})}
 const social=document.querySelector('#social-list');
 if(social&&data.social){social.innerHTML='';data.social.forEach(s=>{const a=document.createElement('a');a.className='card';a.href=s.url;a.target='_blank';a.rel='noopener';a.innerHTML=`<div class="symbol">↗</div><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.handle)}</p>`;social.appendChild(a)})}
}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
document.addEventListener('DOMContentLoaded',async()=>{
 const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
 if(menu&&nav)menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.textContent=nav.classList.contains('open')?'✕':'☰'});
 const data=await loadSite();renderSite(data);
 document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());
 const items=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.1});items.forEach(x=>io.observe(x))}else items.forEach(x=>x.classList.add('visible'));
});
