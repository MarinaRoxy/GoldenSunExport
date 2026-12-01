// Замініть адресу нижче на власну перед публікацією.
const CONTACT_EMAIL = 'contact@example.com';
const menu = document.querySelector('#menu');
const nav = document.querySelector('#links');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.querySelectorAll('.email').forEach(el=>el.textContent=CONTACT_EMAIL);
const link=document.querySelector('#email-link');
if(CONTACT_EMAIL.endsWith('@example.com')){link.removeAttribute('href');link.setAttribute('aria-disabled','true');link.textContent='Адреса ще не налаштована';}else{link.href='mailto:'+CONTACT_EMAIL+'?subject='+encodeURIComponent('Golden Sun Export — запит пропозиції');document.querySelector('#email-note').hidden=true;}
