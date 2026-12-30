(() => {
  'use strict';
  const search=document.querySelector('#template-search'),category=document.querySelector('#template-category');
  const cards=Array.from(document.querySelectorAll('.template-card'));
  const count=document.querySelector('#template-count'),empty=document.querySelector('#template-empty');
  if(!search||!category)return;
  function filter(){const query=search.value.trim().toLocaleLowerCase(),selected=category.value;let visible=0;
    for(const card of cards){const matches=(!selected||card.dataset.category===selected)&&(!query||card.dataset.search.toLocaleLowerCase().includes(query));card.hidden=!matches;if(matches)visible++;}
    count.textContent=visible+' '+(visible===1?'template':'templates')+(visible===cards.length?'':' of '+cards.length);empty.hidden=visible!==0;
  }
  search.addEventListener('input',filter);category.addEventListener('change',filter);
  document.querySelector('#template-reset').addEventListener('click',()=>{search.value='';category.value='';filter();search.focus();});
  filter();
})();
