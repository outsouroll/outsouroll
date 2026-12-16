'use strict';
const data={
 motor:{title:'Luxury motor yachts',description:'Motor yachts offer powered cruising and layouts ranging from compact cabins to extensive indoor and outdoor living spaces.',traits:['Engine-powered','Usually monohull','Cruising and onboard living','Cabins, decks and lounge areas'],items:['Explore cabin and deck layouts','Consider intended cruising areas','Review individual vessel propulsion and amenities']},
 sailing:{title:'Sailing yachts',description:'Sailing yachts prioritize the experience of sailing, with a range of rig designs and onboard arrangements.',traits:['Sails, often auxiliary engine','Often monohull','Sailing and passages','Sail rig, cockpit and cabin'],items:['Explore sail configuration','Consider sailing experience','Review onboard living arrangements']},
 sport:{title:'Sport yachts',description:'Sport yachts feature performance-inspired profiles, with a variety of cockpit and leisure layouts.',traits:['Engine-powered','Usually monohull','Active coastal cruising','Open or enclosed cockpit'],items:['Explore cockpit layout','Consider deck and lounge areas','Review individual vessel handling and specifications']},
 catamaran:{title:'Catamarans',description:'Catamarans feature two hulls, offering distinctive arrangements for deck space and onboard accommodation.',traits:['Sail or motor','Twin hulls','Cruising and onboard living','Wide deck and separated hulls'],items:['Explore sailing and motor designs','Consider accommodation configurations','Review berth requirements']},
 recreation:{title:'Recreational boats',description:'Day boats and recreational vessels come in many shapes and sizes for shorter outings and coastal activities.',traits:['Commonly motor-powered','Varies by vessel','Day trips and leisure','Open decks and seating'],items:['Explore deck and seating options','Consider intended activities','Review capacity and operating requirements']},
 super:{title:'Superyachts',description:'Superyachts offer extensive onboard spaces and can have highly individualized designs.',traits:['Motor or sail','Varies by vessel','Extended luxury cruising','Multiple decks and living areas'],items:['Explore accommodation layouts','Consider professional crew and operational needs','Review individual vessel condition and documentation']}
};
const products=[...document.querySelectorAll('.vessel')],filters=[...document.querySelectorAll('.filter')],checks=[...document.querySelectorAll('.compare-check')],search=document.getElementById('search'),compareButton=document.getElementById('compare-button');
let filter='all',selected=new Set();
function update(){
 const query=search.value.trim().toLowerCase();let count=0;
 products.forEach(p=>{const visible=(filter==='all'||p.dataset.key===filter)&&p.dataset.search.includes(query);p.hidden=!visible;if(visible)count++;});
 filters.forEach(b=>{const active=b.dataset.filter===filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));});
 document.getElementById('results').textContent=count+' vessel '+(count===1?'category':'categories');
 document.getElementById('empty').hidden=count!==0;
 checks.forEach(c=>{c.checked=selected.has(c.value);c.disabled=selected.size>=3&&!c.checked;});
 document.getElementById('compare-count').textContent=selected.size;
 compareButton.disabled=selected.size<2;
}
filters.forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;update();}));
search.addEventListener('input',update);
document.getElementById('reset').addEventListener('click',()=>{filter='all';search.value='';update();filters[0].focus();});
checks.forEach(c=>c.addEventListener('change',()=>{if(c.checked&&selected.size<3)selected.add(c.value);else if(!c.checked)selected.delete(c.value);update();}));
const detailDialog=document.getElementById('detail-dialog'),compareDialog=document.getElementById('compare-dialog');
let lastTrigger=null;
document.querySelectorAll('.detail').forEach(b=>b.addEventListener('click',()=>{
 const key=b.dataset.detail;lastTrigger=b;
 document.getElementById('detail-title').textContent=data[key].title;
 document.getElementById('detail-description').textContent=data[key].description;
 const img=document.getElementById('detail-image');img.src='assets/'+key+'.webp';img.alt=b.closest('.vessel').querySelector('img').alt;
 document.getElementById('detail-list').replaceChildren(...data[key].items.map(text=>{const li=document.createElement('li');li.textContent=text;return li;}));
 detailDialog.showModal();detailDialog.querySelector('.close').focus();
}));
function cell(tag,text,scope){const el=document.createElement(tag);el.textContent=text;if(scope)el.setAttribute('scope',scope);return el;}
compareButton.addEventListener('click',()=>{
 if(selected.size<2)return;
 const keys=[...selected];const table=document.getElementById('compare-table');
 const header=document.createElement('tr');header.append(cell('th','Characteristic','col'),...keys.map(k=>cell('th',data[k].title,'col')));
 table.querySelector('thead').replaceChildren(header);
 const rows=['Propulsion','Hull design','Typical use','Layout focus'].map((label,i)=>{const row=document.createElement('tr');row.append(cell('th',label,'row'),...keys.map(k=>cell('td',data[k].traits[i])));return row;});
 table.querySelector('tbody').replaceChildren(...rows);
 lastTrigger=compareButton;compareDialog.showModal();compareDialog.querySelector('.close').focus();
});
[detailDialog,compareDialog].forEach(dialog=>{
 dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>lastTrigger?.focus());
});
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.querySelector('span').textContent='+';}
menu.addEventListener('click',()=>{if(nav.classList.toggle('open')){menu.setAttribute('aria-expanded','true');menu.querySelector('span').textContent='−';}else closeMenu();});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
document.getElementById('year').textContent=new Date().getFullYear();
update();
