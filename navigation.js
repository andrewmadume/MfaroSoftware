(() => {
  'use strict';
  const header=document.querySelector('.header'),menu=header?.querySelector('.menu-toggle'),nav=header?.querySelector('nav');
  if(menu&&nav){
    nav.id='main-navigation';menu.setAttribute('aria-controls',nav.id);
    function close(restore=false){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰';if(restore)menu.focus();}
    menu.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰';});
    nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>close()));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))close(true);});
    document.addEventListener('click',e=>{if(!header.contains(e.target))close();});window.addEventListener('resize',()=>close());
  }
  const year=document.querySelector('#year');if(year)year.textContent=new Date().getFullYear();
})();
