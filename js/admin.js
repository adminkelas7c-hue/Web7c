
let siteData={};
const configPath='../data/admin-config.json';
async function initAdmin(){
 try{const c=await (await fetch(configPath)).json();window.ADMIN_CONFIG=c}catch(e){window.ADMIN_CONFIG={adminEmail:'admincentral@cssupport.my.id',demoPassword:'masemba7c'}}
 const stored=localStorage.getItem('masemba_site');
 try{siteData=stored?JSON.parse(stored):await (await fetch('../data/site.json')).json()}catch(e){siteData={announcements:[],social:[]}}
 const loginForm=document.querySelector('#login-form');
 if(loginForm)loginForm.addEventListener('submit',e=>{e.preventDefault();const email=document.querySelector('#email').value.trim();const pass=document.querySelector('#password').value;if(email===window.ADMIN_CONFIG.adminEmail&&pass===window.ADMIN_CONFIG.demoPassword){sessionStorage.setItem('masemba_admin','yes');location.href='dashboard.html'}else document.querySelector('#login-error').textContent='Email atau password tidak sesuai.'});
 if(document.body.dataset.protected==='true'&&sessionStorage.getItem('masemba_admin')!=='yes')location.href='login.html';
 if(document.querySelector('#admin-app'))renderAdmin();
}
function renderAdmin(){
 const title=document.querySelector('#admin-title');if(title)title.textContent=siteData.className||'7C MASEMBA';
 const list=document.querySelector('#admin-announcements');if(!list)return;
 list.innerHTML='';
 (siteData.announcements||[]).forEach((a,i)=>{const tr=document.createElement('tr');tr.innerHTML=`<td>${safe(a.title)}</td><td>${safe(a.date)}</td><td><button class="btn danger" data-del="${i}">Hapus</button></td>`;list.appendChild(tr)});
 list.querySelectorAll('[data-del]').forEach(b=>b.onclick=()=>{siteData.announcements.splice(Number(b.dataset.del),1);persist();renderAdmin()});
}
function safe(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function persist(){localStorage.setItem('masemba_site',JSON.stringify(siteData));const s=document.querySelector('#save-status');if(s)s.textContent='Perubahan tersimpan pada browser ini.'}
document.addEventListener('DOMContentLoaded',()=>{
 initAdmin();
 const f=document.querySelector('#announcement-form');if(f)f.onsubmit=e=>{e.preventDefault();siteData.announcements=siteData.announcements||[];siteData.announcements.unshift({title:document.querySelector('#a-title').value,body:document.querySelector('#a-body').value,date:new Date().toISOString().slice(0,10)});persist();f.reset();renderAdmin()};
 const logout=document.querySelector('#logout');if(logout)logout.onclick=()=>{sessionStorage.removeItem('masemba_admin');location.href='login.html'};
 const exportBtn=document.querySelector('#export-json');if(exportBtn)exportBtn.onclick=()=>{const blob=new Blob([JSON.stringify(siteData,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='7c-masemba-site.json';a.click();URL.revokeObjectURL(a.href)};
 const importInput=document.querySelector('#import-json');if(importInput)importInput.onchange=async()=>{const file=importInput.files[0];if(!file)return;try{siteData=JSON.parse(await file.text());persist();renderAdmin()}catch(e){alert('File JSON tidak valid.')}};
});
