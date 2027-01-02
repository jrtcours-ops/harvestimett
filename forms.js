/* HTMP — formulaires (adhésion, formation, services, suggestions) : texte, envoi, fiche imprimable. */
(function(){
'use strict';
var H=window.HTMP||{},LANG=document.documentElement.lang==='en'?'en':'fr',EN=LANG==='en';
var ROOT=document.body.getAttribute('data-root')||'';
var NB='\u00a0';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fr(t){return EN?t:String(t).replace(/« /g,'«'+NB).replace(/ »/g,NB+'»').replace(/ ([:;?!])/g,NB+'$1')}
function L(a){return Array.isArray(a)?(EN?a[1]:a[0]):a}
function $(s,r){return(r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}

/* ---------- définition des champs ---------- */
var YN=[['oui','Oui','Yes'],['non','Non','No']];
var ADH={
 sections:[
 {t:['I – IDENTIFICATION','I – PERSONAL DETAILS'],f:[
  {k:'nom',n:1,l:['Nom(s) et prénom(s)','Surname(s) and first name(s)'],req:1,w:'full',ac:'name'},
  {k:'naissance',n:2,l:['Date et lieu de naissance','Date and place of birth'],w:'full'},
  {k:'profession',n:3,l:['Profession','Occupation']},{k:'niu',n:4,l:['NIU (le cas échéant)','Taxpayer ID (NIU), if applicable']},
  {k:'pere',n:5,l:['Nom du père','Father’s name']},{k:'mere',n:6,l:['Nom de la mère','Mother’s name']},
  {k:'cni',n:7,l:['N° CNI','National ID card no.']},{k:'nationalite',n:8,l:['Nationalité','Nationality']},
  {k:'adresse',n:9,l:['Adresse (quartier, ville)','Address (neighbourhood, town)'],w:'full'},
  {k:'tel',n:10,l:['Téléphone / WhatsApp (obligatoire)','Phone / WhatsApp (required)'],req:1,t:'tel',ac:'tel'},{k:'email',n:11,l:['E-mail','Email'],t:'email',ac:'email'},
  {k:'matrimoniale',n:12,l:['Situation matrimoniale','Marital status'],t:'radio',o:[['celibataire','Célibataire','Single'],['marie','Marié(e)','Married'],['divorce','Divorcé(e)','Divorced'],['veuf','Veuf (veuve)','Widowed']],w:'full'},
  {k:'enfants',n:13,l:['Nombre d’enfants à charge','Number of dependent children'],t:'number'},{k:'enfantsAvecVous',n:14,l:['Habitent-ils avec vous ?','Do they live with you?'],t:'radio',o:YN},
  {k:'groupeSanguin',n:15,l:['Groupe sanguin','Blood group'],opt:1},{k:'rhesus',n:16,l:['Facteur rhésus','Rhesus factor'],opt:1},
  {k:'medecin',n:17,l:['Adresse du médecin traitant','Your doctor’s contact details'],w:'full',opt:1},
  {k:'urgence',n:18,l:['Personne à prévenir en cas d’urgence (nom et téléphone)','Emergency contact (name and phone number)'],w:'full'},
  {k:'antecedents',n:19,l:['Antécédents médicaux','Medical history'],t:'textarea',w:'full',opt:1},
  {k:'allergies',n:20,l:['Allergies connues','Known allergies'],opt:1},{k:'interdits',n:21,l:['Interdits alimentaires','Dietary restrictions'],opt:1}]},
 {t:['II – VIE SPIRITUELLE','II – SPIRITUAL LIFE'],f:[
  {k:'conversion',n:22,l:['Date de conversion','Date of conversion']},{k:'bapteme',n:23,l:['Baptême dans l’eau','Water baptism']},
  {k:'eglise',n:24,l:['Église ou communauté fréquentée','Church or fellowship you attend'],w:'full'},
  {k:'membreDepuis',n:25,l:['Membre depuis','Member since']},{k:'espritSaint',n:26,l:['Baptisé(e) dans le Saint-Esprit ?','Baptised in the Holy Spirit?'],t:'radio',o:YN},
  {k:'pasteur',n:27,l:['Nom et téléphone de votre pasteur ou responsable spirituel','Name and phone number of your pastor or spiritual leader'],w:'full'},
  {k:'service',n:28,l:['Service exercé dans l’Église (chorale, louange, jeunesse, accueil…)','Ministry in your church (choir, worship team, youth, ushering, etc.)'],w:'full'},
  {k:'aime',n:29,l:['J’aime les choses suivantes','Things I like'],w:'full'},{k:'naimePas',n:30,l:['Je n’aime pas les choses suivantes','Things I dislike'],w:'full'}]},
 {t:['III – INFORMATIONS ARTISTIQUES','III – ARTISTIC BACKGROUND'],f:[
  {k:'aJoue',n:31,l:['Avez-vous déjà joué sur scène ou à l’écran ?','Have you ever performed on stage or on screen?'],t:'radio',o:YN,w:'full'},
  {k:'experiences',l:['Si oui, précisez','If yes, please give details'],t:'table',w:'full',cols:[['annee',['Année','Year']],['titre',['Titre de la pièce ou du film','Title of the play or film']],['auteur',['Auteur','Author']],['mise',['Mise en scène / Réalisation','Director']],['lieu',['Lieu','Venue']]]},
  {k:'pourquoi',n:32,l:['Pourquoi voulez-vous servir Dieu à travers les arts (théâtre, cinéma, scène) ?','Why do you want to serve God through the arts (theatre, film, performance)?'],t:'textarea',w:'full'},
  {k:'attentes',n:33,l:['Quelles sont vos attentes personnelles ?','What do you personally hope to gain?'],t:'textarea',w:'full'},
  {k:'metier',n:34,l:['Quel métier pratiquez-vous (tailleur, menuisier, électricien…) ?','What trade or craft do you practise (tailoring, carpentry, electrical work, etc.)?'],w:'full'},
  {k:'aptitudes',n:35,l:['Autres aptitudes artistiques ou techniques (chant, musique, danse, écriture, image, son…)','Other artistic or technical skills (singing, music, dance, writing, camera, sound, etc.)'],t:'textarea',w:'full'},
  {k:'domaines',n:36,l:['Domaine(s) souhaité(s) (plusieurs choix possibles)','Area(s) of interest (you may tick more than one)'],t:'checks',w:'full',o:[['theatre','Théâtre','Theatre'],['cinema','Cinéma / vidéo','Film / video'],['danse','Danse','Dance'],['chant','Chant / musique','Singing / music'],['ecriture','Écriture','Writing'],['technique','Technique (son, lumière, image, montage)','Technical (sound, lighting, camera, editing)']]}]}
 ],
 type:{k:'typeAdhesion',l:['Type d’adhésion','Type of membership'],o:[['permanent','Permanent','Permanent'],['saisonnier','Saisonnier','Seasonal'],['volontaire','Volontaire','Volunteer']]}
};
var FOR={sections:[{t:['VOUS','ABOUT YOU'],f:[
 {k:'nom',l:['Nom(s) et prénom(s)','Surname(s) and first name(s)'],req:1,w:'full',ac:'name'},
 {k:'naissance',l:['Date et lieu de naissance','Date and place of birth'],w:'full'},
 {k:'tel',l:['Téléphone / WhatsApp','Phone / WhatsApp'],req:1,t:'tel',ac:'tel'},{k:'email',l:['E-mail','Email'],t:'email',ac:'email'},
 {k:'adresse',l:['Adresse (quartier, ville)','Address (neighbourhood, town)'],w:'full'},{k:'profession',l:['Profession ou études','Occupation or studies'],w:'full'}]},
 {t:['VIE SPIRITUELLE','SPIRITUAL LIFE'],f:[
 {k:'eglise',l:['Église ou communauté fréquentée','Church or fellowship you attend'],w:'full'},
 {k:'pasteur',l:['Nom et téléphone de votre pasteur ou responsable','Name and phone number of your pastor or leader'],w:'full'},
 {k:'conversion',l:['Êtes-vous né(e) de nouveau ? Depuis quand ?','Are you born again? Since when?'],w:'full'}]},
 {t:['VOTRE PROJET','YOUR PLAN'],f:[
 {k:'niveau',l:['Votre expérience du théâtre ou du film','Your experience of theatre or film'],t:'radio',o:[['aucune','Aucune','None'],['debutant','Un peu','A little'],['confirme','Déjà confirmé(e)','Experienced']],w:'full'},
 {k:'motivation',l:['Pourquoi voulez-vous suivre cette formation ?','Why do you want to take this training?'],t:'textarea',w:'full'},
 {k:'attentes',l:['Qu’en attendez-vous ?','What do you expect from it?'],t:'textarea',w:'full'},
 {k:'disponibilite',l:['Êtes-vous disponible pour toute la durée (12 semaines de formation et 3 semaines de stage, avec la session de l’ECSD du 19 au 22 mai 2027) ? Si vous vivez hors de Bertoua, pouvez-vous suivre la session intensive du 11 au 18 mai 2027 ? Précisez vos contraintes.','Are you available for the whole period (12 weeks of training and a 3-week internship, including the SKSG session from 19 to 22 May 2027)? If you live outside Bertoua, can you attend the intensive session from 11 to 18 May 2027? Tell us about any constraints.'],t:'textarea',w:'full'}]}]};
var SRV={sections:[{t:['VOTRE DEMANDE','YOUR REQUEST'],f:[
 {k:'service',l:['Quel service souhaitez-vous ?','Which service do you need?'],req:1,t:'radio',w:'full',o:[['spectacle','Spectacle d’évangélisation','Evangelistic performance'],['formation','Formation (initiation de votre assemblée)','Training (for your church)'],['ministere','Ministère (animation, prédication, message)','Ministry (preaching, teaching, programme)'],['projection','Projection de film','Film screening'],['location','Location de matériel','Equipment hire'],['autre','Autre','Other']]},
 {k:'nom',l:['Votre nom','Your name'],req:1,ac:'name'},{k:'organisation',l:['Église, école ou organisation','Church, school or organisation']},
 {k:'contact',l:['Téléphone / WhatsApp ou e-mail','Phone / WhatsApp or email'],req:1},{k:'lieu',l:['Lieu (ville, salle)','Place (town, venue)']},
 {k:'date',l:['Date souhaitée','Preferred date']},{k:'public',l:['Public attendu (nombre, âges)','Expected audience (number, ages)']},
 {k:'details',l:['Détails de votre demande','Details of your request'],t:'textarea',w:'full'}]}]};
var OFF={sections:[{t:['VOTRE PROPOSITION','YOUR OFFER'],f:[
 {k:'offre',l:['Que proposez-vous ?','What do you offer?'],req:1,t:'radio',w:'full',o:[['talent','Mes talents (jeu, chant, technique…)','My talents (acting, singing, technical…)'],['materiel','Du matériel (caméra, son, éclairage…)','Equipment (camera, sound, lighting…)'],['lieu','Une salle ou un lieu','A hall or venue'],['partenariat','Un partenariat','A partnership'],['autre','Autre','Other']]},
 {k:'nom',l:['Votre nom','Your name'],req:1,ac:'name'},{k:'organisation',l:['Organisation (le cas échéant)','Organisation (if any)']},
 {k:'contact',l:['Téléphone / WhatsApp ou e-mail','Phone / WhatsApp or email'],req:1,w:'full'},
 {k:'details',l:['Détails','Details'],t:'textarea',w:'full'}]}]};
var SUG={sections:[{t:['VOTRE SUGGESTION','YOUR SUGGESTION'],f:[
 {k:'categorie',l:['Sujet','Subject'],t:'radio',w:'full',o:[['site','Le site','The website'],['bzachs','B-Zachs','B-Zachs'],['fonds','Un moyen de générer des fonds','A way to raise funds'],['ministere','Le ministère','The ministry'],['autre','Autre','Other']]},
 {k:'message',l:['Votre message','Your message'],req:1,t:'textarea',w:'full'},
 {k:'nom',l:['Votre nom (facultatif)','Your name (optional)'],ac:'name'},{k:'contact',l:['Téléphone ou e-mail, pour vous répondre (facultatif)','Phone or email, so we can reply (optional)']}]}]};
var DEFS={adhesion:ADH,formation:FOR,service:SRV,offre:OFF,suggestion:SUG};
var CONSENT={
 adhesion:['J’accepte que Harvestime Media and Performance enregistre les informations de cette fiche pour étudier ma candidature. Elles ne sont ni vendues, ni publiées. Je peux demander leur suppression à tout moment à harvestimett@gmail.com. Je comprends que la qualité de membre ne sera validée qu’à la remise de la fiche signée.','I agree that Harvestime Media and Performance stores the information on this form to consider my application. It is neither sold nor published. I may ask for it to be deleted at any time at harvestimett@gmail.com. I understand that membership is confirmed only when the signed form is handed in.'],
 formation:['J’accepte que Harvestime Media and Performance enregistre ces informations pour étudier mon inscription. Elles ne sont ni vendues, ni publiées. Je peux demander leur suppression à tout moment à harvestimett@gmail.com.','I agree that Harvestime Media and Performance stores this information to consider my registration. It is neither sold nor published. I may ask for it to be deleted at any time at harvestimett@gmail.com.']};

/* ---------- construction du formulaire ---------- */
var uid=0;
function fieldHtml(f,pref){
 var id=pref+'-'+f.k,lab=L(f.l),num=f.n?'<b class="fn">'+f.n+'.</b> ':'',w=f.w==='full'?' full':'',req=f.req?' required':'',h='';
 var ac=f.ac?' autocomplete="'+f.ac+'"':'';
 if(f.t==='radio'){h='<fieldset class="fld'+w+'"><legend>'+num+esc(lab)+(f.req?' <i class="rq">*</i>':'')+'</legend><div class="opts">'+f.o.map(function(o,i){return '<label class="opt"><input type="radio" name="'+f.k+'" value="'+o[0]+'"'+(f.req&&i===0?' required':'')+'> <span>'+esc(EN?o[2]:o[1])+'</span></label>'}).join('')+'</div></fieldset>';return h}
 if(f.t==='checks'){return '<fieldset class="fld'+w+'"><legend>'+num+esc(lab)+'</legend><div class="opts">'+f.o.map(function(o){return '<label class="opt"><input type="checkbox" name="'+f.k+'" value="'+o[0]+'"> <span>'+esc(EN?o[2]:o[1])+'</span></label>'}).join('')+'</div></fieldset>'}
 if(f.t==='table'){return '<div class="fld full" data-table="'+f.k+'"><label>'+esc(lab)+'</label><div class="tscroll"><table class="exp"><thead><tr>'+f.cols.map(function(c){return '<th>'+esc(L(c[1]))+'</th>'}).join('')+'</tr></thead><tbody>'+[0,1,2,3,4].map(function(){return '<tr>'+f.cols.map(function(c){return '<td><input data-c="'+c[0]+'" maxlength="120" aria-label="'+esc(L(c[1]))+'"></td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div><button type="button" class="btn line addrow">'+(EN?'+ Add a row':'+ Ajouter une ligne')+'</button></div>'}
 if(f.t==='textarea')return '<div class="fld'+w+'"><label for="'+id+'">'+num+esc(lab)+(f.req?' <i class="rq">*</i>':'')+'</label><textarea id="'+id+'" name="'+f.k+'" rows="3" maxlength="1500"'+req+'></textarea></div>';
 var type=f.t==='tel'?'tel':f.t==='email'?'email':f.t==='number'?'number':'text',extra=f.t==='number'?' min="0" max="30" inputmode="numeric"':f.t==='tel'?' inputmode="tel"':'';
 return '<div class="fld'+w+'"><label for="'+id+'">'+num+esc(lab)+(f.req?' <i class="rq">*</i>':'')+(f.opt?' <em class="op">'+(EN?'(optional here)':'(facultatif ici)')+'</em>':'')+'</label><input id="'+id+'" type="'+type+'" name="'+f.k+'" maxlength="300"'+req+ac+extra+'></div>'}
function build(box){
 var type=box.getAttribute('data-form'),def=DEFS[type];if(!def)return;var pref='f'+(++uid),h='';
 h+='<form class="hform" novalidate>';
 if(def.type){h+='<fieldset class="fld full typ"><legend>'+esc(L(def.type.l))+' <i class="rq">*</i></legend><div class="opts">'+def.type.o.map(function(o,i){return '<label class="opt big"><input type="radio" name="'+def.type.k+'" value="'+o[0]+'"> <span>'+esc(EN?o[2]:o[1])+'</span></label>'}).join('')+'</div></fieldset>'}
 def.sections.forEach(function(s){h+='<h3 class="fsec">'+esc(L(s.t))+'</h3>';
  if(type==='adhesion'&&s.t[0].indexOf('I –')===0)h+='<p class="fnote">'+(EN?'Health information (items 15–21) is optional here: you may complete it by hand on the printed form.':'Les informations de santé (points 15 à 21) sont facultatives ici : vous pouvez aussi les compléter à la main sur la fiche imprimée.')+'</p>';
  h+='<div class="fgrid">'+s.f.map(function(f){return fieldHtml(f,pref)}).join('')+'</div>'});
 if(type==='adhesion')h+='<p class="fnote">'+(EN?'Sections IV (endorsement by your pastor, parent or sponsor) and V (commitment, with your signature) are completed on the printed form, which you will get right after sending this one.':'Les sections IV (attestation de votre pasteur, parent ou parrain) et V (engagement, avec votre signature) se remplissent sur la fiche imprimée, que vous obtiendrez juste après l’envoi.')+'</p>';
 if(CONSENT[type])h+='<label class="opt consent"><input type="checkbox" name="consent" value="1"> <span>'+esc(L(CONSENT[type]))+'</span></label>';
 h+='<div class="hp" aria-hidden="true"><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div>';
 h+='<p class="ferr" role="alert" hidden></p><div class="fact"><button class="btn gold" type="submit">'+(EN?'Send':'Envoyer')+'</button></div><p class="fok" hidden></p></form>';
 box.innerHTML=fr(h);
 var form=$('form',box);
 $$('.addrow',box).forEach(function(b){b.onclick=function(){var tb=$('tbody',b.parentNode),tr=tb.rows[0].cloneNode(true);$$('input',tr).forEach(function(i){i.value=''});if(tb.rows.length<12)tb.appendChild(tr)}});
 form.onsubmit=function(e){e.preventDefault();submit(type,form,def)}}
function collect(form,def){
 var d={};def.sections.forEach(function(s){s.f.forEach(function(f){
  if(f.t==='radio'){var r=$('[name="'+f.k+'"]:checked',form);d[f.k]=r?r.value:''}
  else if(f.t==='checks'){d[f.k]=$$('[name="'+f.k+'"]:checked',form).map(function(c){return c.value}).join(',')}
  else if(f.t==='table'){var rows=[];$$('[data-table="'+f.k+'"] tbody tr',form).forEach(function(tr){var o={},any=0;$$('input',tr).forEach(function(i){o[i.getAttribute('data-c')]=i.value.trim();if(i.value.trim())any=1});if(any)rows.push(o)});d[f.k]=rows}
  else{var el=$('[name="'+f.k+'"]',form);d[f.k]=el?el.value.trim():''}})});
 if(def.type){var r=$('[name="'+def.type.k+'"]:checked',form);d[def.type.k]=r?r.value:''}
 return d}
function submit(type,form,def){
 var err=$('.ferr',form),ok=$('.fok',form),btn=$('button[type=submit]',form);err.hidden=true;ok.hidden=true;
 var d=collect(form,def),miss=[];
 def.sections.forEach(function(s){s.f.forEach(function(f){if(f.req&&!d[f.k])miss.push(L(f.l))})});
 if(def.type&&!d[def.type.k])miss.push(L(def.type.l));
 if(d.tel&&d.tel.replace(/\D/g,'').length<8)miss.push(EN?'a valid phone number':'un numéro de téléphone valide');
 var cons=$('[name="consent"]',form);
 if(cons&&!cons.checked)miss.push(EN?'the consent box':'la case de consentement');
 if(miss.length){err.textContent=(EN?'Please complete: ':'Merci de compléter : ')+miss.join(' ; ');err.hidden=false;err.scrollIntoView({behavior:'smooth',block:'center'});return}
 if(!H.api){err.textContent=EN?'The form is not connected yet. Please write to us on WhatsApp.':'Le formulaire n’est pas encore relié. Écrivez-nous sur WhatsApp.';err.hidden=false;return}
 btn.disabled=true;var old=btn.textContent;btn.textContent=EN?'Sending…':'Envoi…';
 var c=new AbortController(),to=setTimeout(function(){c.abort()},20000);
 fetch(H.api.replace(/\/+$/,'')+'/api/htmp/depot',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({type:type,lang:LANG,consent:cons?cons.checked:undefined,website:($('[name="website"]',form)||{}).value||'',data:d}),signal:c.signal})
 .then(function(r){return r.json()}).then(function(j){clearTimeout(to);
  if(!j||!j.ok){btn.disabled=false;btn.textContent=old;err.textContent=(j&&j.message)||(EN?'Something went wrong. Please try again.':'Un problème est survenu. Réessayez.');err.hidden=false;return}
  if(type==='adhesion'||type==='formation'){remember({id:j.id,t:j.token,type:type,numero:j.numero,date:j.date,nom:d.nom});location.href='fiche.html?id='+encodeURIComponent(j.id)+'&t='+encodeURIComponent(j.token);return}
  form.reset();btn.disabled=false;btn.textContent=old;ok.textContent=EN?'Thank you! Your message has been received. We will get back to you.':'Merci ! Votre message a bien été reçu. Nous reviendrons vers vous.';ok.hidden=false;ok.scrollIntoView({behavior:'smooth',block:'center'})})
 .catch(function(){clearTimeout(to);btn.disabled=false;btn.textContent=old;err.innerHTML=EN?'We could not reach the server. Check your connection and try again, or write to us on <a href="https://wa.me/237677543013">WhatsApp</a>.':'Impossible de joindre le serveur. Vérifiez votre connexion et réessayez, ou écrivez-nous sur <a href="https://wa.me/237677543013">WhatsApp</a>.';err.hidden=false})}
function remember(x){try{var a=JSON.parse(localStorage.getItem('htmp-fiches')||'[]').filter(function(y){return y.id!==x.id});a.unshift(x);localStorage.setItem('htmp-fiches',JSON.stringify(a.slice(0,10)))}catch(e){}}
function saved(){try{return JSON.parse(localStorage.getItem('htmp-fiches')||'[]')}catch(e){return[]}}

/* ---------- fiche imprimable ---------- */
function dmy(iso){if(!iso)return '';var p=iso.split('-');return p[2]+'/'+p[1]+'/'+p[0]}
function val(v){return v?'<span class="v">'+esc(v)+'</span>':'<span class="v blank"></span>'}
function cb(on){return '<span class="cb">'+(on?'☒':'☐')+'</span>'}
function optLabel(f,code){var o=(f.o||[]).filter(function(x){return x[0]===code})[0];return o?(EN?o[2]:o[1]):code}
var S={
 org:['HARVESTIME MEDIA AND PERFORMANCE','HARVESTIME MEDIA AND PERFORMANCE'],
 sub:['ASSOCIATION ARTISTIQUE CHRÉTIENNE DE FORMATION ET DE CRÉATION','A CHRISTIAN ARTS ASSOCIATION FOR TRAINING AND CREATION'],
 arts:['Théâtre ~ Cinéma ~ Arts de la scène','Theatre ~ Film ~ Performing Arts'],
 title:['FICHE D’ADHÉSION','MEMBERSHIP FORM'],
 photo:['Photo d’identité','Passport photo'],
 sig4:['Signature (et cachet de l’Église, le cas échéant)','Signature (and church stamp, if applicable)'],
 sigc:['Signature du candidat<br>(Précédée de la mention « Lu et approuvé »)','Applicant’s signature<br>(Preceded by the words “Read and approved”)'],
 iv:['IV – ATTESTATION DE L’AUTORITÉ SPIRITUELLE OU DU PARENT / PARRAIN','IV – ENDORSEMENT BY SPIRITUAL LEADER OR PARENT / SPONSOR'],
 ivn:['Cette section est obligatoire. Elle est signée par le pasteur ou le responsable spirituel du candidat ou, à défaut, par son parent, parrain ou marraine. Une fiche sans cette signature ne sera pas validée.','This section is compulsory. It must be signed by the applicant’s pastor or spiritual leader or, failing that, by a parent, sponsor or godparent. Forms without this signature will not be accepted.'],
 qual:['Qualité du signataire :','Signing as:'],
 quals:[['Pasteur / responsable spirituel','Pastor / spiritual leader'],['Parent','Parent'],['Parrain / marraine','Sponsor / godparent']],
 sous:['Je soussigné(e),','I, the undersigned,'],fonc:['Fonction et Église (ou lien avec le candidat) :','Position and church (or relationship to the applicant):'],tel:['Téléphone :','Phone:'],
 att1:['atteste connaître','confirm that I know'],
 att2:['et déclare avoir pris acte de son désir de servir au sein de Harvestime Media and Performance, équipe d’évangélisation par les arts visuels et scéniques. Je comprends qu’il (elle) participera aux séances de travail aux jours et heures fixés par l’association, ainsi qu’à certaines activités ponctuelles (répétitions, tournages, représentations). Je m’engage par conséquent à le (la) soutenir spirituellement, moralement, matériellement et financièrement (dans la mesure de mes moyens), afin qu’il (elle) grandisse dans sa foi et atteigne le plus haut niveau dans son art et dans son service à Dieu. Je l’encouragerai et veillerai personnellement et rigoureusement sur sa foi afin qu’elle ne défaille jamais.','and that I am aware of his/her wish to serve in Harvestime Media and Performance, a team that evangelises through the visual and performing arts. I understand that he/she will attend working sessions on the days and at the times set by the association, as well as occasional activities (rehearsals, filming, performances). I therefore undertake to support him/her spiritually, morally, materially and financially (as far as my means allow), so that he/she may grow in faith and reach the highest level in his/her art and in his/her service to God. I will encourage him/her and will personally and diligently watch over his/her faith, so that it may never fail.'],
 v:['V – ENGAGEMENT','V – COMMITMENT'],
 verse:['« Tout ce que vous faites, faites-le de bon cœur, comme pour le Seigneur et non pour des hommes » (Colossiens 3.23, Louis Segond 1910)','“And whatsoever ye do, do it heartily, as to the Lord, and not unto men” (Colossians 3:23, KJV)'],
 e1:['Je m’engage à m’acquitter des frais d’inscription qui s’élèvent à ………… F CFA (dans un délai d’une semaine dès la signature de cette fiche) et des frais de fonctionnement qui s’élèvent à ………… F CFA (avant le ……………………).','I undertake to pay the registration fee of ………… CFA francs (within one week of signing this form) and the running costs of ………… CFA francs (by ……………………).'],
 e2:['Je m’engage à accepter de bon cœur tout rôle qui me sera confié, à le jouer au mieux de mes capacités, et à être assidu(e) et ponctuel(le) à toutes les séances de travail ; à participer aux charges du groupe et à toutes ses activités : prière, jeûne, évangélisation, réunions, formations, répétitions, tournages, représentations, programmes, etc.','I undertake to accept willingly any role I am given and to play it to the best of my ability; to attend every working session regularly and on time; and to share in the group’s responsibilities and take part in all its activities: prayer, fasting, evangelism, meetings, training, rehearsals, filming, performances, programmes, etc.'],
 e3:['Je m’engage enfin à avoir une conduite digne de l’Évangile, sur scène comme en dehors, à respecter la vision chrétienne de l’association et à mettre mes talents au service de Dieu et de mon prochain.','Finally, I undertake to conduct myself in a manner worthy of the Gospel, on stage and off, to respect the Christian vision of the association, and to use my talents in the service of God and of others.'],
 e4:['Je déclare par conséquent avoir lu et approuvé les termes de cet engagement. Je déclare aussi que toutes les informations que j’ai données sur cette fiche sont exactes pour autant que je sache et reflètent ma personne telle que je la connais. En foi de quoi j’appose ma signature pour servir et valoir ce que de droit.','I therefore declare that I have read and accept the terms of this commitment. I also declare that all the information I have given on this form is true to the best of my knowledge and is a fair description of who I am. In witness whereof, I sign this form for all lawful purposes.'],
 nodate:['N°','No.'],du:['du','of'],bertoua:['Bertoua, le','Bertoua,']};
function fieldsFlat(){var o={};ADH.sections.forEach(function(s){s.f.forEach(function(f){o[f.k]=f})});return o}
function ficheAdhesion(r){
 var d=r.data,F=fieldsFlat(),date=dmy(r.date),h='';
 var line=function(k){var f=F[k];return '<div class="q"><span class="qn">'+f.n+'.</span> <span class="ql">'+esc(L(f.l))+' :</span> '+val(d[k])+'</div>'};
 var two=function(a,b){return '<div class="q2">'+line(a)+line(b)+'</div>'};
 var radio=function(k){var f=F[k];return '<div class="q"><span class="qn">'+f.n+'.</span> <span class="ql">'+esc(L(f.l))+'</span> '+f.o.map(function(o){return '<span class="ro">'+esc(EN?o[2]:o[1])+' '+cb(d[k]===o[0])+'</span>'}).join(' ')+'</div>'};
 h+='<div class="fh"><img class="flogo" src="'+ROOT+'img/symbole-harvestime.svg" alt=""><div class="fl"><div class="o1">'+L(S.org)+'</div><div class="o2">'+L(S.sub)+'</div><div class="o3">'+L(S.arts)+'</div><div class="o4">Tél./WhatsApp : 677 54 30 13 – 697 20 04 72 ~ E-mail : harvestimett@gmail.com ~ '+esc(location.origin+location.pathname.replace(/[^\/]*$/,'').replace(/\/en\/$/,'/'))+'</div></div></div>';
 h+='<div class="ft"><div><h2>'+L(S.title)+'</h2><p class="typ">'+(EN?'TYPE OF MEMBERSHIP':'TYPE D’ADHÉSION')+' : '+ADH.type.o.map(function(o){return (EN?o[2]:o[1])+' '+cb(d.typeAdhesion===o[0])}).join('   ')+'</p><p class="num">'+L(S.nodate)+' <b>'+esc(r.numero)+'</b> '+L(S.du)+' <b>'+esc(date)+'</b></p></div><div class="ph">'+L(S.photo)+'</div></div>';
 h+='<h3>'+L(ADH.sections[0].t)+'</h3>'+line('nom')+line('naissance')+two('profession','niu')+two('pere','mere')+two('cni','nationalite')+line('adresse')+two('tel','email')+radio('matrimoniale')+'<div class="q2">'+'<div class="q"><span class="qn">13.</span> <span class="ql">'+esc(L(F.enfants.l))+' :</span> '+val(d.enfants)+'</div>'+radio('enfantsAvecVous')+'</div>'+two('groupeSanguin','rhesus')+line('medecin')+line('urgence')+line('antecedents')+two('allergies','interdits');
 h+='<h3>'+L(ADH.sections[1].t)+'</h3>'+two('conversion','bapteme')+line('eglise')+'<div class="q2">'+line('membreDepuis')+radio('espritSaint')+'</div>'+line('pasteur')+line('service')+line('aime')+line('naimePas');
 h+='<div class="keep"><h3>'+L(ADH.sections[2].t)+'</h3>'+radio('aJoue')+'<table class="exp"><thead><tr>'+F.experiences.cols.map(function(c){return '<th>'+esc(L(c[1]))+'</th>'}).join('')+'</tr></thead><tbody>'+(function(){var rows=(d.experiences||[]).slice(0,12),n=Math.max(5,rows.length),o='';for(var i=0;i<n;i++){var x=rows[i]||{};o+='<tr>'+F.experiences.cols.map(function(c){return '<td>'+esc(x[c[0]]||'')+'</td>'}).join('')+'</tr>'}return o})()+'</tbody></table></div>'+line('pourquoi')+line('attentes')+line('metier')+line('aptitudes')+
  '<div class="q"><span class="qn">36.</span> <span class="ql">'+(EN?'Area(s) of interest':'Domaine(s) souhaité(s)')+' :</span> '+F.domaines.o.map(function(o){return '<span class="ro">'+esc(EN?o[2]:o[1])+' '+cb((d.domaines||'').split(',').indexOf(o[0])>-1)+'</span>'}).join(' ')+'</div>';
 h+='<section class="iv"><h3>'+L(S.iv)+'</h3><p class="note">'+L(S.ivn)+'</p><p>'+L(S.qual)+' '+S.quals.map(function(q){return (EN?q[1]:q[0])+' '+cb(0)}).join('   ')+'</p><p>'+L(S.sous)+' <span class="ln"></span></p><p>'+L(S.fonc)+' <span class="ln"></span></p><p>'+L(S.tel)+' <span class="ln s"></span></p><p>'+L(S.att1)+' <b>'+esc(d.nom||'')+'</b> '+L(S.att2)+'</p><p class="dt">'+L(S.bertoua)+' '+(EN?'':'')+esc(date)+'</p><div class="sig"><span></span><small>'+L(S.sig4)+'</small></div></section>';
 h+='<section class="eng"><h3>'+L(S.v)+'</h3><p class="verse">'+esc(L(S.verse))+'</p><p>'+L(S.e1)+'</p><p>'+L(S.e2)+'</p><p>'+L(S.e3)+'</p><p>'+L(S.e4)+'</p><p class="dt">'+L(S.bertoua)+' '+esc(date)+'</p><div class="sig"><span></span><small>'+L(S.sigc)+'</small></div></section>';
 return h}
function ficheFormation(r){
 var d=r.data,date=dmy(r.date),F={};FOR.sections.forEach(function(s){s.f.forEach(function(f){F[f.k]=f})});
 var h='<div class="fh"><img class="flogo" src="'+ROOT+'img/symbole-harvestime.svg" alt=""><div class="fl"><div class="o1">HARVESTIME MEDIA AND PERFORMANCE</div><div class="o3">'+L(S.arts)+'</div><div class="o4">'+(EN?'Tel./WhatsApp':'Tél./WhatsApp')+' : 677 54 30 13 – 697 20 04 72 ~ '+(EN?'Email':'E-mail')+' : harvestimett@gmail.com</div></div></div>';
 h+='<div class="ft"><div><h2>'+(EN?'TRAINING REGISTRATION':'INSCRIPTION À LA FORMATION')+'</h2><p class="num">'+L(S.nodate)+' <b>'+esc(r.numero)+'</b> '+L(S.du)+' <b>'+esc(date)+'</b></p><p>'+(EN?'12 weeks of training and a 3-week internship, from 13 February 2027, in Bertoua.':'12 semaines de formation et 3 semaines de stage, dès le 13 février 2027, à Bertoua.')+'</p></div><div class="ph">'+L(S.photo)+'</div></div>';
 FOR.sections.forEach(function(s){h+='<h3>'+L(s.t)+'</h3>';s.f.forEach(function(f){var v=d[f.k];if(f.t==='radio')v=optLabel(f,v);h+='<div class="q"><span class="ql">'+esc(L(f.l))+' :</span> '+val(v)+'</div>'})});
 h+='<p class="note" style="margin-top:14px">'+(EN?'We will contact you to arrange an interview. Please keep this form: bring it signed to the interview.':'Nous vous contacterons pour un entretien. Conservez cette fiche : apportez-la signée à l’entretien.')+'</p><p class="dt">'+L(S.bertoua)+' '+esc(date)+'</p><div class="sig"><span></span><small>'+(EN?'Applicant’s signature':'Signature du candidat')+'</small></div>';
 return h}
function fichePage(box){
 var q=new URLSearchParams(location.search),id=q.get('id'),t=q.get('t');
 if(!id||!t){box.innerHTML='<p class="fnote">'+(EN?'This page opens right after you send a form. Use “Join the team” or “Training” to fill one in.':'Cette page s’ouvre juste après l’envoi d’un formulaire. Utilisez « Rejoindre l’équipe » ou « Formation » pour en remplir un.')+'</p>';return}
 box.innerHTML='<p class="fnote">'+(EN?'Loading…':'Chargement…')+'</p>';
 fetch(H.api.replace(/\/+$/,'')+'/api/htmp/fiche',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({id:id,token:t})}).then(function(r){return r.json()}).then(function(j){
  if(!j.ok){box.innerHTML='<p class="ferr">'+(EN?'Form not found.':'Fiche introuvable.')+'</p>';return}
  var en=j.lang==='en';
  var html=j.type==='adhesion'?ficheAdhesion(j):ficheFormation(j);
  box.innerHTML='<div class="fbar"><p class="fok" style="display:block">'+(EN?'Thank you! Your application has been received under number ':'Merci ! Votre dossier a bien été reçu sous le numéro ')+'<b>'+esc(j.numero)+'</b>. '+(j.type==='adhesion'?(EN?'Now print the form (or save it as a PDF), sign it, have section IV signed by your pastor, parent or sponsor, and bring it to us. Your membership will be confirmed when we receive it.':'Imprimez maintenant la fiche (ou enregistrez-la en PDF), signez-la, faites signer la section IV par votre pasteur, parent ou parrain, puis apportez-la-nous. Votre qualité de membre sera validée à sa réception.'):(EN?'Print this page or save it as a PDF, sign it and keep it for the interview.':'Imprimez cette page ou enregistrez-la en PDF, signez-la et gardez-la pour l’entretien.'))+'</p><p><button class="btn gold" id="pr" type="button">'+(EN?'Print / save as PDF':'Imprimer / enregistrer en PDF')+'</button> <a class="btn line" href="'+'index.html">'+(EN?'Back to the site':'Retour au site')+'</a></p><p class="fnote">'+(EN?'Tip: on a phone, choose “Save as PDF” in the print window. Keep this page’s address: it lets you reopen your form.':'Astuce : sur téléphone, choisissez « Enregistrer au format PDF » dans la fenêtre d’impression. Gardez l’adresse de cette page : elle permet de rouvrir votre fiche.')+'</p></div><article class="sheet">'+fr(html)+'</article>';
  $('#pr').onclick=function(){window.print()}
 }).catch(function(){box.innerHTML='<p class="ferr">'+(EN?'Could not load the form. Check your connection.':'Impossible de charger la fiche. Vérifiez votre connexion.')+'</p>'})}
window.HF={build:build,fichePage:fichePage,saved:saved};
$$('[data-form]').forEach(build);
var fb=$('[data-fiche]');if(fb)fichePage(fb);
})();
