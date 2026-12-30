
(function(){
 const wish=()=>{try{return JSON.parse(localStorage.getItem('riike-wishlist')||'[]')}catch{return[]}};
 const save=w=>localStorage.setItem('riike-wishlist',JSON.stringify(w));
 function paint(){const w=wish();document.querySelectorAll('[data-wish]').forEach(b=>{const on=w.includes(b.dataset.wish);b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);b.textContent=on?'♥':'♡'});
  const c=document.getElementById('wishCount');if(c)c.textContent=w.length;
  const box=document.getElementById('wishlistItems');if(box){const ps=(window.RIIKE_PRODUCTS||[]).filter(p=>w.includes(p.id));
   box.innerHTML=ps.length?ps.map(p=>`<article class="card"><a class="card-art" href="products/${p.id}.html"><img src="https://riikeallure.com/${p.img}" alt="${p.name}">${p.next?`<img class="card-img-next" src="https://riikeallure.com/${p.next}" alt="" aria-hidden="true" loading="lazy">`:''}</a><div class="card-body"><h3><a href="products/${p.id}.html">${p.name}</a></h3><div class="card-row"><span class="price">₦${p.price.toLocaleString()}</span><span><button class="add" data-add="${p.id}">Quick add</button> <button class="add" data-wish="${p.id}">Remove</button></span></div></div></article>`).join(''):'<div class="wishlist-empty"><span class="wish-heart" aria-hidden="true">♡</span><h2>Your wishlist is empty</h2><p>Tap the heart on any piece to save it here.</p><a class="btn btn-gold" href="shop.html">Continue shopping</a></div>';const sg=document.getElementById('wishlistSuggest');if(sg)sg.style.display=ps.length?'none':'';const ct=document.getElementById('wishlistContinue');if(ct)ct.style.display=ps.length?'':'none';}}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-wish]');if(!b)return;let w=wish();const id=b.dataset.wish;w=w.includes(id)?w.filter(x=>x!==id):[...w,id];save(w);paint();});
 // shop filter views: ?filter=under5000|5000to7000|above7000|bestseller|new
 const f=new URLSearchParams(location.search).get('filter'); if(f)window.__riikeView=f; if(f)window.__riikeView=f; if(f)window.__riikeView=f;
 if(f){document.querySelectorAll('.card[data-budget]').forEach(c=>{const show=c.dataset.budget===f||(c.dataset.tags||'').split(' ').includes(f);c.style.display=show?'':'none'});
  const h=document.querySelector('.page-hero h1');if(h)h.textContent={under5000:'Gifts under ₦5,000', '5000to7000':'Gifts ₦5,000 to ₦7,000',above7000:'Gifts above ₦7,000',bestseller:'Bestsellers',new:'New in'}[f]||h.textContent;}
 // recently viewed
 const m=location.pathname.match(/products\/([a-z-]+)\.html/);
 if(m){let r=[];try{r=JSON.parse(localStorage.getItem('riike-recent')||'[]')}catch{} r=[m[1],...r.filter(x=>x!==m[1])].slice(0,5);localStorage.setItem('riike-recent',JSON.stringify(r));}
 const rb=document.getElementById('recentItems');
 if(rb){let r=[];try{r=JSON.parse(localStorage.getItem('riike-recent')||'[]')}catch{} const cur=(location.pathname.match(/products\/([a-z-]+)\.html/)||[])[1];const ps=(window.RIIKE_PRODUCTS||[]).filter(p=>r.includes(p.id)&&p.id!==cur);
  if(!ps.length){const s=rb.closest('section');if(s)s.style.display='none';}
  rb.innerHTML=ps.length?ps.map(p=>`<article class="card"><a class="card-art" href="${location.pathname.includes('/products/')?'':'products/'}${p.id}.html"><img src="https://riikeallure.com/${p.img}" alt="${p.name}">${p.next?`<img class="card-img-next" src="https://riikeallure.com/${p.next}" alt="" aria-hidden="true" loading="lazy">`:''}</a><div class="card-body"><h3>${p.name}</h3><span class="price">₦${p.price.toLocaleString()}</span></div></article>`).join(''):'<p>Pieces you view will appear here.</p>';}

 // product sharing: native sheet on mobile, copy link, WhatsApp fallback for card icon
 async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand('copy')}catch{} ta.remove();return ok}}
 document.addEventListener('click',async e=>{
  const cp=e.target.closest('[data-share-copy]');
  if(cp){const ok=await copyText(cp.dataset.shareCopy);const st=cp.closest('.share-row')?.querySelector('.share-status');if(st)st.textContent=ok?'Link copied.':'Copy this link: '+cp.dataset.shareCopy;return;}
  const nb=e.target.closest('[data-share-native]');if(!nb)return;
  const data={title:nb.dataset.shareTitle,text:nb.dataset.shareText,url:nb.dataset.shareUrl};
  if(navigator.share){try{await navigator.share(data)}catch{}}
  else if(nb.dataset.shareWa){window.open(nb.dataset.shareWa,'_blank','noopener')}
  else{const ok=await copyText(data.url);const st=nb.closest('.share-row')?.querySelector('.share-status');if(st)st.textContent=ok?'Link copied.':'Copy this link: '+data.url;}
 });

 // Buy with: suggested products that complete the look, inside the drawer.
 // WhatsApp stays the only order button in the drawer.
 function renderBuyWith(){
   const box=document.getElementById('buyWithItems'); if(!box) return;
   const all=window.RIIKE_PRODUCTS||[];
   let cartIds=[]; try{cartIds=(JSON.parse(localStorage.getItem('riike-cart')||'[]')||[]).map(x=>Array.isArray(x)?x[0]:(x[1]?.id||x.id)).filter(Boolean)}catch{}
   const inCart=all.filter(p=>cartIds.includes(p.id));
   const cats=[...new Set(inCart.map(p=>p.cat))];
   const best=['cairo-bloom','clover-bangle','charm-heart-necklace','tropical','pearl-heart-necklace','wave-bangle'];
   const scored=all.filter(p=>!cartIds.includes(p.id)).map(p=>({p,s:(cats.length&&!cats.includes(p.cat)?2:0)+(best.includes(p.id)?1:0)})).sort((a,b)=>b.s-a.s);
   const picks=scored.slice(0,4).map(x=>x.p);
   const root=(window.RIIKE_ROOT||'');
   box.innerHTML=picks.map(p=>`<article class="buy-with-card"><a href="${root}products/${p.id}.html"><img src="https://riikeallure.com/${p.img}" alt="${p.name}" loading="lazy"></a><div class="bw-body"><strong>${p.name}</strong><span>\u20a6${p.price.toLocaleString()}</span><button type="button" data-add="${p.id}">Add to selection</button></div></article>`).join('');
   const wrap=document.getElementById('buyWith'); if(wrap) wrap.style.display=picks.length?'':'none';
 }
 renderBuyWith();
 const cartBox=document.getElementById('cartItems');
 if(cartBox) new MutationObserver(()=>renderBuyWith()).observe(cartBox,{childList:true,subtree:true});
 paint();
 // sticky buy follows chosen variant + photo
 const sb=document.querySelector('.sticky-buy a');
 if(sb){document.body.classList.add('has-sticky');const upd=()=>{const chip=document.querySelector('.variant-chip.active');const name=document.querySelector('h1')?.textContent.trim()||'';const img=chip?.dataset.img||document.querySelector('.gallery-main img')?.getAttribute('src')||'';const photo=img.startsWith('http')?img:'https://riikeallure.com/'+img.replace(/^\.\//,'');sb.href='https://wa.me/2348132075402?text='+encodeURIComponent('Hello Riike Allure! I would love to order the '+name+(chip?' - Type: '+chip.dataset.variant:'')+'. Photo: '+photo);};upd();document.addEventListener('click',e=>{if(e.target.closest('.variant-chip'))setTimeout(upd,50)});}
 // mega menu tap/keyboard toggle on mobile
 document.querySelectorAll('.mega > a,.help-menu > a').forEach(a=>{
  const cls=a.parentElement.classList.contains('help-menu')?'help-open':'mega-open';
  a.setAttribute('aria-haspopup','true');a.setAttribute('aria-expanded','false');
  a.addEventListener('click',e=>{if(innerWidth<=900){e.preventDefault();const was=document.body.classList.contains(cls);document.body.classList.remove('mega-open','help-open');if(!was)document.body.classList.add(cls);document.querySelectorAll('.mega > a,.help-menu > a').forEach(x=>x.setAttribute('aria-expanded',x===a&&!was));}});});
})();
// owner 30 Dec
document.querySelectorAll('a').forEach(a=>{if(a.textContent.trim()==='Shop all 15 pieces')a.textContent='Shop all';});
(function(){const sec=[...document.querySelectorAll('section')].find(s=>s.querySelector('h2')?.textContent.includes('Complete the'));if(!sec)return;const cur=(location.pathname.match(/products\/([a-z-]+)\.html/)||[])[1];const all=window.RIIKE_PRODUCTS||[];const me=all.find(p=>p.id===cur);if(!me)return;const others=all.filter(p=>p.id!==cur&&p.cat!==me.cat);const picks=[];const cats=[...new Set(others.map(p=>p.cat))];let i=0;while(picks.length<4&&others.length){const c=cats[i%cats.length];const p=others.find(x=>x.cat===c&&!picks.includes(x));if(p)picks.push(p);i++;if(i>20)break;}const grid=sec.querySelector('.grid');if(grid)grid.innerHTML=picks.map(p=>`<article class="card"><a class="card-art" href="${p.id}.html"><img src="https://riikeallure.com/${p.img}" alt="${p.name}" loading="lazy">${p.next?`<img class="card-img-next" src="https://riikeallure.com/${p.next}" alt="" aria-hidden="true" loading="lazy">`:''}</a><div class="card-body"><h3><a href="${p.id}.html">${p.name}</a></h3><div class="card-row"><span class="price">₦${p.price.toLocaleString()}</span><button class="add" data-add="${p.id}">Quick add</button></div></div></article>`).join('');})();
