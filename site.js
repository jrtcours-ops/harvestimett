(function(){
'use strict';
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var LANG=document.documentElement.lang==='en'?'en':'fr',EN=LANG==='en',ROOT=document.body.getAttribute('data-root')||'';
var NB='\u00a0';
function fr(t){return EN?String(t):String(t).replace(/« /g,'«'+NB).replace(/ »/g,NB+'»').replace(/ ([:;?!])/g,NB+'$1')}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function pick(o,k){return EN&&o[k+'_en']!=null&&o[k+'_en']!==''?o[k+'_en']:o[k]}
function T(a,b){return EN?b:a}
document.body.classList.remove('noscript');
/* menu */
var bg=$('.burger'),nv=$('#nav');
if(bg&&nv){bg.addEventListener('click',function(){var o=nv.classList.toggle('open');bg.classList.toggle('open',o);bg.setAttribute('aria-expanded',o)});
$$('a',nv).forEach(function(a){a.addEventListener('click',function(){nv.classList.remove('open');bg.classList.remove('open');bg.setAttribute('aria-expanded','false')})});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nv.classList.contains('open')){bg.click();bg.focus()}})}
var y=$('#yr');if(y)y.textContent=new Date().getFullYear();
/* promo B-Zachs */
var now=new Date(),promo=now<=new Date('2027-02-28T23:59:59');
var pb=$('#promo');if(pb)pb.hidden=!promo;
$$('[data-price]').forEach(function(box){$$('[data-p]',box).forEach(function(b){b.textContent=promo?b.dataset.p:b.dataset.n});if(!promo)$$('small',box).forEach(function(s){s.textContent=T('tarif normal','regular price')})});
var pt=$('[data-promo-txt]');if(pt&&!promo)pt.textContent=T('La promotion de janvier et février 2027 est terminée.','The January–February 2027 promotion has ended.');
/* apparition */
var rv=$$('.rv');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.1,rootMargin:'0px 0px -30px 0px'});rv.forEach(function(el){io.observe(el)});window.__rvObs=io}
else rv.forEach(function(el){el.classList.add('on')});
function reveal(root){$$('.rv:not(.on)',root).forEach(function(el){if(window.__rvObs)window.__rvObs.observe(el);else el.classList.add('on')})}
/* onglets */
$$('[data-tabs]').forEach(function(wrap){
 var tabs=$$('[role=tab]',wrap),panels=$$('[role=tabpanel]');
 function select(id,push){var ok=false;tabs.forEach(function(t){var on=t.dataset.t===id;if(on)ok=true})
  if(!ok)id=tabs[0].dataset.t;
  tabs.forEach(function(t){var on=t.dataset.t===id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;t.classList.toggle('on',on)});
  panels.forEach(function(p){var on=p.id===id;p.hidden=!on;if(on)reveal(p)});
  if(push&&history.replaceState)history.replaceState(null,'','#'+id)}
 tabs.forEach(function(t,i){t.addEventListener('click',function(){select(t.dataset.t,true);var top=wrap.getBoundingClientRect().top+window.scrollY-70;if(window.scrollY>top+40)window.scrollTo({top:top,behavior:'smooth'})});
  t.addEventListener('keydown',function(e){var k=e.key,n=k==='ArrowRight'?i+1:k==='ArrowLeft'?i-1:k==='Home'?0:k==='End'?tabs.length-1:-1;if(n<0)return;e.preventDefault();n=(n+tabs.length)%tabs.length;tabs[n].focus();select(tabs[n].dataset.t,true)})});
 function fromHash(){var h=decodeURIComponent((location.hash||'').slice(1));if(h&&$('#'+h)&&!$('#'+h).matches('[role=tabpanel]')){var p=$('#'+h).closest('[role=tabpanel]');if(p){select(p.id,false);setTimeout(function(){$('#'+h).scrollIntoView()},50);return}}select(h||tabs[0].dataset.t,false)}
 window.addEventListener('hashchange',fromHash);fromHash()});
/* données */
function load(u){return fetch(ROOT+u,{cache:'no-cache'}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function check(u){return fetch(ROOT+u,{method:'HEAD',cache:'no-cache'}).then(function(r){return r.ok}).catch(function(){return location.protocol==='file:'})}
function fmtDate(d,opt){try{return new Date(d+'T12:00:00').toLocaleDateString(EN?'en-GB':'fr-FR',opt||{day:'numeric',month:'long',year:'numeric'})}catch(e){return d}}
/* textes / pièces */
var TX=$$('[data-pieces]');
if(TX.length)load('data/textes.json').then(function(list){
 return Promise.all(list.map(function(t){return t.pdf?check(t.pdf):Promise.resolve(false)})).then(function(ok){
  TX.forEach(function(box){box.innerHTML=fr(list.map(function(t,i){
   var act=ok[i]?'<a class="btn gold" href="'+ROOT+esc(t.pdf)+'" download>'+T('Télécharger le texte','Download the text')+'</a>':'<span class="soon">'+(t.statut==='en-cours'?T('En cours d’écriture','Being written'):T('Texte bientôt disponible','Text coming soon'))+'</span>';
   return '<article class="card play rv"><span class="tag">'+esc(pick(t,'categorie')||T('Pièce de théâtre','Stage play'))+'</span><h3>'+esc(t.titre)+'</h3><p>'+esc(pick(t,'resume')||'')+'</p><div class="act">'+act+'</div></article>'}).join(''));reveal(box)})})
}).catch(function(){TX.forEach(function(b){b.innerHTML='<p>'+T('La liste n’est pas disponible pour le moment.','The list is not available right now.')+'</p>'})});
/* blog */
var BL=$$('[data-blog]');
if(BL.length)load('data/blog.json').then(function(list){
 list.sort(function(a,b){return b.date<a.date?-1:1});
 BL.forEach(function(box){var types=(box.dataset.blog||'actu').split(','),n=parseInt(box.dataset.n||'99',10);
  var rows=list.filter(function(p){return types.indexOf(p.type)>-1}).slice(0,n);
  if(!rows.length){box.innerHTML='<p class="muted">'+T('Rien à afficher pour le moment : revenez bientôt.','Nothing to show yet: please come back soon.')+'</p>';return}
  box.innerHTML=fr(rows.map(function(p){return '<article class="card post rv"><span class="tagx">'+esc(pick(p,'etiquette')||'')+'</span><time datetime="'+esc(p.date)+'">'+fmtDate(p.date)+'</time><h3><a href="'+(box.dataset.link||'blog.html')+'#p-'+esc(p.id)+'">'+esc(pick(p,'titre'))+'</a></h3><p>'+esc(pick(p,'resume')||'')+'</p></article>'}).join(''));reveal(box)});
 function show(){var h=decodeURIComponent((location.hash||'').slice(1)),art=$('[data-post]'),W=$('[data-panels]'),TB=$('[data-tabs]');if(!art)return;
  var p=h.indexOf('p-')===0?list.filter(function(x){return 'p-'+x.id===h})[0]:null;
  if(!p){art.hidden=true;art.innerHTML='';if(W)W.hidden=false;if(TB)TB.hidden=false;return}
  var back=p.type==='reflexion'?'reflexions':'actualites';
  art.innerHTML=fr('<p><a href="#'+back+'">← '+T('Retour','Back')+'</a></p><span class="tagx">'+esc(pick(p,'etiquette')||'')+'</span><h2>'+esc(pick(p,'titre'))+'</h2><p class="dt">'+fmtDate(p.date)+'</p>'+(pick(p,'corps')||[]).map(function(c){return '<p>'+esc(c)+'</p>'}).join(''));
  art.hidden=false;if(W)W.hidden=true;if(TB)TB.hidden=true;window.scrollTo({top:0,behavior:'smooth'})}
 window.addEventListener('hashchange',show);setTimeout(show,80)}).catch(function(){BL.forEach(function(b){b.innerHTML='<p>'+T('Indisponible pour le moment.','Not available right now.')+'</p>'})});
/* albums */
var GA=$('[data-albums]');
if(GA)load('data/galerie.json').then(function(l){
 var by={},order=[];l.forEach(function(x){var a=x.album||'';if(!by[a]){by[a]=[];order.push(a)}by[a].push(x)});
 GA.innerHTML=fr(order.map(function(a){var first=by[a][0];return '<section class="album rv"><h3>'+esc(pick(first,'albumTitre')||a)+'</h3><div class="gal">'+by[a].map(function(x,i){return '<figure><a href="'+ROOT+esc(x.src)+'" data-lb="'+esc(pick(x,'legende')||'')+'"><img src="'+ROOT+esc(x.src)+'" alt="'+esc(pick(x,'legende')||'')+'" loading="lazy"></a><figcaption>'+esc(pick(x,'legende')||'')+'</figcaption></figure>'}).join('')+'</div></section>'}).join(''));reveal(GA);
 GA.addEventListener('click',function(e){var a=e.target.closest('[data-lb]');if(!a)return;e.preventDefault();var d=document.createElement('div');d.className='lb';d.innerHTML='<img src="'+a.href+'" alt=""><p>'+esc(a.dataset.lb)+'</p><button aria-label="'+T('Fermer','Close')+'">×</button>';d.onclick=function(){d.remove()};document.body.appendChild(d);d.querySelector('button').focus();document.addEventListener('keydown',function k(ev){if(ev.key==='Escape'){d.remove();document.removeEventListener('keydown',k)}})})
}).catch(function(){});
/* pionniers et mémoire */
var PI=$('[data-pionniers]');
if(PI)load('data/pionniers.json').then(function(l){PI.innerHTML=l.map(function(x){return '<li'+(x.rip?' class="rip"':'')+'>'+esc(x.nom)+'</li>'}).join('');reveal(PI.parentNode)}).catch(function(){});
var ME=$('[data-memoire]');
if(ME)load('data/memoire.json').then(function(l){ME.innerHTML=fr(l.map(function(x){return '<div class="memorial rv">'+(x.photo?'<img src="'+ROOT+esc(x.photo)+'" alt="'+esc(x.nom)+'" loading="lazy">':'<div class="cross" aria-hidden="true">✝</div>')+'<div><span class="eyebrow">'+T('En mémoire','In memory')+'</span><h2>'+esc(x.nom)+'</h2>'+(pick(x,'role')?'<p class="role">'+esc(pick(x,'role'))+'</p>':'')+(pick(x,'texte')||[]).map(function(t){return '<p>'+esc(t)+'</p>'}).join('')+'</div></div>'}).join(''));reveal(ME)}).catch(function(){});
/* calendrier */
function ics(ev){var d=function(s){return s.replace(/-/g,'')};var end=ev.fin||ev.date;var e2=new Date(end+'T12:00:00');e2.setDate(e2.getDate()+1);var e=e2.toISOString().slice(0,10);
 var t=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//HTMP//FR','BEGIN:VEVENT','UID:'+ev.date+'-'+(ev.titre||'').length+'@htmp','DTSTAMP:'+new Date().toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART;VALUE=DATE:'+d(ev.date),'DTEND;VALUE=DATE:'+d(e),'SUMMARY:'+pick(ev,'titre').replace(/[,;]/g,' '),'LOCATION:'+(pick(ev,'lieu')||'').replace(/[,;]/g,' '),'DESCRIPTION:'+(pick(ev,'desc')||'').replace(/[,;\n]/g,' '),'END:VEVENT','END:VCALENDAR'].join('\r\n');
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'text/calendar'}));a.download='htmp-'+ev.date+'.ics';a.click()}
var CA=$('[data-calendrier]'),NX=$('[data-next]');
if(CA||NX)load('data/calendrier.json').then(function(list){
 list.sort(function(a,b){return a.date<b.date?-1:1});var today=new Date().toISOString().slice(0,10);
 var up=list.filter(function(e){return (e.fin||e.date)>=today}),nxt=up.filter(function(e){return !e.noNext}),past=list.filter(function(e){return (e.fin||e.date)<today});
 if(NX){var n=nxt[0];if(n){NX.innerHTML=fr('<span class="eyebrow">'+T('Prochain rendez-vous','Next date')+'</span> <b>'+fmtDate(n.date)+'</b> · '+esc(pick(n,'titre'))+(pick(n,'lieu')?' · '+esc(pick(n,'lieu')):'')+' <a href="'+'calendrier.html">'+T('Tout le calendrier','Full calendar')+' →</a>');NX.hidden=false}}
 if(CA){var card=function(e){var m=fmtDate(e.date,{month:'short'}),dd=new Date(e.date+'T12:00:00').getDate();return '<article class="ev rv"><div class="dt2"><b>'+dd+'</b><span>'+esc(m)+'</span></div><div class="evb"><span class="tagx">'+esc(pick(e,'type')||'')+'</span><h3>'+esc(pick(e,'titre'))+'</h3><p class="meta">'+fmtDate(e.date)+(e.fin&&e.fin!==e.date?' → '+fmtDate(e.fin):'')+(pick(e,'lieu')?' · '+esc(pick(e,'lieu')):'')+'</p><p>'+esc(pick(e,'desc')||'')+'</p><button class="btn line" type="button" data-ics="'+list.indexOf(e)+'">'+T('Ajouter à mon agenda','Add to my calendar')+'</button></article>'};
  CA.innerHTML=fr((up.length?up.map(card).join(''):'<p class="muted">'+T('Aucun événement à venir pour le moment.','No upcoming events for now.')+'</p>')+(past.length?'<h3 class="past">'+T('Événements passés','Past events')+'</h3>'+past.reverse().map(card).join(''):''));reveal(CA);
  CA.addEventListener('click',function(e){var b=e.target.closest('[data-ics]');if(b)ics(list[+b.dataset.ics])})}
}).catch(function(){if(CA)CA.innerHTML='<p>'+T('Calendrier indisponible.','Calendar unavailable.')+'</p>'});
/* espace membre : fiches enregistrées sur cet appareil */
var MB=$('[data-mesfiches]');
if(MB){var a=[];try{a=JSON.parse(localStorage.getItem('htmp-fiches')||'[]')}catch(e){}
 MB.innerHTML=a.length?a.map(function(x){return '<div class="dl"><div class="pdf">'+(x.type==='adhesion'?T('ADH','FORM'):'FORM')+'</div><div><h3>'+esc(x.nom||'')+'</h3><small>'+esc(x.numero)+' · '+esc(x.date)+'</small></div><a class="btn navy" href="'+'fiche.html?id='+encodeURIComponent(x.id)+'&t='+encodeURIComponent(x.t)+'">'+T('Rouvrir','Reopen')+'</a></div>'}).join(''):'<p class="muted">'+T('Aucune fiche enregistrée sur cet appareil.','No form saved on this device.')+'</p>'}
/* B-Zachs Android : si telecharger/B-Zachs.apk est présent sur ce site, les boutons le proposent directement (plus rapide et plus sûr que GitHub au Cameroun) */
var AP=$$('[data-apk]');
if(AP.length&&location.protocol!=='file:')fetch(ROOT+'telecharger/B-Zachs.apk',{method:'HEAD'}).then(function(r){if(r.ok&&!/text\/html/.test(r.headers.get('content-type')||''))AP.forEach(function(a){a.href=ROOT+'telecharger/B-Zachs.apk';a.setAttribute('download','B-Zachs.apk')})}).catch(function(){});
})();
