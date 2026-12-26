'use strict';
const nav=document.querySelector('#navigation'),menu=document.querySelector('.menu-toggle');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));menu.setAttribute('aria-label',open?'Abrir menú':'Cerrar menú');nav.classList.toggle('open',!open)});
function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menú');nav.classList.remove('open')}
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const filters=[...document.querySelectorAll('.filter')],services=[...document.querySelectorAll('.service')];
filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(b=>{const active=b===btn;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});services.forEach(card=>{card.hidden=btn.dataset.filter!=='all'&&card.dataset.category!==btn.dataset.filter})}));
const form=document.querySelector('#quote-form'),select=document.querySelector('#service'),note=document.querySelector('#form-note');
document.querySelectorAll('.quote-button').forEach(button=>button.addEventListener('click',()=>{select.value=button.dataset.service;document.querySelector('#contacto').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});document.querySelector('#name').focus({preventScroll:true})}));
function details(){const data=new FormData(form);return {subject:'Solicitud de cotización — '+data.get('service'),body:'Hola Francisco,\n\nMe gustaría solicitar una cotización.\n\nNombre o empresa: '+data.get('name')+'\nCorreo: '+data.get('email')+'\nServicio: '+data.get('service')+'\n\nDescripción:\n'+data.get('message')+'\n\nSaludos.'}}
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=details();note.textContent='Se intentará abrir tu aplicación de correo. Revisa el mensaje y envíalo manualmente. Si no abre, usa el botón Copiar solicitud.';window.location.href='mailto:contacto@neotechedulab.cl?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(d.body)});
document.querySelector('#copy').addEventListener('click',async()=>{if(!form.reportValidity())return;const d=details();const text='Para: contacto@neotechedulab.cl\nAsunto: '+d.subject+'\n\n'+d.body;try{if(!navigator.clipboard)throw Error('Clipboard no disponible');await navigator.clipboard.writeText(text);note.textContent='Solicitud copiada. Pégala en tu aplicación de correo y envíala manualmente.'}catch{const temp=document.createElement('textarea');temp.value=text;temp.setAttribute('aria-label','Solicitud para copiar');temp.readOnly=true;form.append(temp);temp.focus();temp.select();note.textContent='Selecciona y copia el texto de la solicitud que aparece debajo.'}});
document.querySelector('#year').textContent=new Date().getFullYear();

// Galería de evidencias: la imagen original sigue siendo un enlace si no hay soporte de dialog.
const imageDialog=document.getElementById('image-dialog');
if(imageDialog && typeof imageDialog.showModal==='function'){
  const modalImage=document.getElementById('image-dialog-img'),caption=document.getElementById('image-dialog-caption'),position=document.getElementById('image-position'),prev=document.getElementById('image-prev'),next=document.getElementById('image-next');
  let gallery=[],index=0,origin=null;
  function showEvidence(){
    const link=gallery[index];
    modalImage.src=link.href;
    modalImage.alt=link.dataset.alt;
    caption.textContent=link.dataset.caption;
    position.textContent=(index+1)+' / '+gallery.length;
    prev.disabled=index===0;
    next.disabled=index===gallery.length-1;
  }
  document.querySelectorAll('[data-gallery-image]').forEach(link=>link.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    origin=link;
    gallery=[...link.closest('.project-evidence').querySelectorAll('[data-gallery-image]')];
    index=gallery.indexOf(link);
    showEvidence();
    imageDialog.showModal();
    imageDialog.querySelector('.image-dialog-close').focus();
  }));
  function move(delta){if(index+delta>=0&&index+delta<gallery.length){index+=delta;showEvidence()}}
  prev.addEventListener('click',()=>move(-1));
  next.addEventListener('click',()=>move(1));
  imageDialog.querySelector('.image-dialog-close').addEventListener('click',()=>imageDialog.close());
  imageDialog.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();move(-1)}else if(event.key==='ArrowRight'){event.preventDefault();move(1)}});
  imageDialog.addEventListener('click',event=>{if(event.target===imageDialog)imageDialog.close()});
  imageDialog.addEventListener('close',()=>{if(origin)origin.focus()});
}
