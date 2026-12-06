(()=>{'use strict';
const header=document.querySelector('#site-header');
if(header){
 const bar=document.createElement('div');bar.className='reading-progress';bar.setAttribute('aria-hidden','true');bar.innerHTML='<span></span>';document.body.prepend(bar);
 const top=document.createElement('button');top.className='back-top';top.type='button';top.setAttribute('aria-label','Back to top');top.textContent='↑';document.body.append(top);
 const fill=bar.querySelector('span');
 const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;fill.style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%';top.classList.toggle('visible',scrollY>480)};
 addEventListener('scroll',update,{passive:true});addEventListener('resize',update);update();
 top.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
 const toggle=header.querySelector('.menu-toggle'),nav=header.querySelector('.nav');
 const closeMenu=()=>{nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');toggle?.setAttribute('aria-label','Open menu');if(toggle)toggle.textContent='☰'};
 toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close menu':'Open menu');toggle.textContent=open?'×':'☰'});
 nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
 document.addEventListener('click',e=>{if(nav?.classList.contains('open')&&!header.contains(e.target))closeMenu()});
 const active=header.querySelector('[data-nav="'+(document.body.dataset.page||'')+'"]');active?.classList.add('active');
}
const reveal=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');io.unobserve(entry.target)}}),{threshold:.1});reveal.forEach(el=>io.observe(el))}else reveal.forEach(el=>el.classList.add('visible'));
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{const value=btn.dataset.filter;document.querySelectorAll('[data-filter]').forEach(item=>{const active=item===btn;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active))});document.querySelectorAll('[data-category]').forEach(card=>{card.hidden=value!=='all'&&card.dataset.category!==value})}));
document.querySelectorAll('.faq-trigger').forEach(btn=>btn.addEventListener('click',()=>{const row=btn.closest('.faq-row'),open=row.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));const icon=btn.querySelector('span');if(icon)icon.textContent=open?'−':'+'}));
const newsletter=document.querySelector('.newsletter-form');
newsletter?.addEventListener('submit',e=>{e.preventDefault();const input=newsletter.querySelector('input');if(!input?.reportValidity())return;let note=newsletter.querySelector('.newsletter-confirm');if(!note){note=document.createElement('p');note.className='newsletter-confirm';note.setAttribute('role','status');newsletter.append(note)}note.textContent='Thanks for your interest. This concept signup does not store or send your email.';newsletter.reset()});
const contact=document.querySelector('.contact-form');
contact?.addEventListener('submit',e=>{e.preventDefault();if(!contact.reportValidity())return;let note=contact.querySelector('.notice');if(!note){note=document.createElement('p');note.className='notice';note.setAttribute('role','status');contact.append(note)}note.textContent='Thanks for reaching out. This concept form is not connected to an inbox.';contact.reset()});
document.querySelectorAll('.sizes button').forEach(btn=>{btn.setAttribute('aria-pressed',String(btn.classList.contains('selected')));btn.addEventListener('click',()=>{document.querySelectorAll('.sizes button').forEach(item=>{const selected=item===btn;item.classList.toggle('selected',selected);item.setAttribute('aria-pressed',String(selected))})})});
const demo=document.querySelector('[data-demo-add]');
demo?.addEventListener('click',()=>{const selected=document.querySelector('.sizes button.selected')?.textContent||'M';const note=document.querySelector('#demo-note');if(note)note.textContent='Concept demo only — size '+selected+' selected. Checkout is not enabled.'});
})();