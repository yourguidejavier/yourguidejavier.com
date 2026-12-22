
(function(){
  /* ---------- Measurement (GA4 / GTM / Plausible-ready) ----------
     Events are wired for every commercial click. To start collecting in
     Google Analytics 4, paste the property's measurement ID below
     (looks like "G-XXXXXXXXXX"); until then events are queued on
     window.dataLayer (GTM can pick them up) and sent as a
     "yourguidejavier:event" CustomEvent, but nothing leaves the browser
     and no cookies are set. If you enable GA4, update the cookie policy
     and add consent handling first, as the policy promises.
     Event names: get_a_quote_click, whatsapp_click, email_click,
     tour_interest_click (tour_id / tour_name / position / priority),
     quote_request_click (method + selected tour = the contact),
     language_switch, reviews_click, partner_click.
     No personal data (name, message, phone, email) is ever sent. */
  var GA_MEASUREMENT_ID='';
  window.dataLayer=window.dataLayer||[];
  function track(eventName,params){
    var payload={event:eventName,language:currentLang,page_path:location.pathname};
    if(params)for(var k in params)payload[k]=params[k];
    window.dataLayer.push(payload);
    if(typeof window.gtag==='function')window.gtag('event',eventName,payload);
    if(typeof window.plausible==='function')window.plausible(eventName,{props:payload});
    try{document.dispatchEvent(new CustomEvent('yourguidejavier:event',{detail:payload}));}catch(e){}
  }
  if(/^G-[A-Z0-9]+$/i.test(GA_MEASUREMENT_ID)){
    var gaScript=document.createElement('script');
    gaScript.async=true;
    gaScript.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(GA_MEASUREMENT_ID);
    document.head.appendChild(gaScript);
    window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};
    window.gtag('js',new Date());
    window.gtag('config',GA_MEASUREMENT_ID,{anonymize_ip:true});
  }
  var currentLang=document.documentElement.lang||'en';
  var STR={
    en:{readMore:"Read more →",showLess:"Show less ↑",intro:"Hi Javier! I'd like a quote for a private tour in Barcelona.",tourMsg:"Hi Javier, we're interested in your {tour}. Date: … People: …",fullDay:"Barcelona Essentials: Old Town, Sagrada Família & Park Güell",name:"Name",tour:"Tour",date:"Date",group:"Group",locale:"en-GB",subject:"Private tour quote — ",hotel:"Hotel / area",needs:"Children / reduced mobility",recMsg:"Hi Javier, I'm visiting Barcelona on [date], could you send me your recommendations?"},
    es:{readMore:"Leer más →",showLess:"Mostrar menos ↑",intro:"¡Hola, Javier! Quisiera un presupuesto para un tour privado en Barcelona.",tourMsg:"Hola, Javier. Nos interesa tu tour «{tour}». Fecha: … Personas: …",fullDay:"Barcelona Essentials: Barrio Gótico, Sagrada Familia y Park Güell",name:"Nombre",tour:"Tour",date:"Fecha",group:"Grupo",locale:"es-ES",subject:"Presupuesto tour privado — ",hotel:"Hotel / zona",needs:"Niños / movilidad reducida",recMsg:"Hola, Javier. Visito Barcelona el [fecha], ¿me envías tus recomendaciones?"},
    ca:{readMore:"Llegeix-ne més →",showLess:"Mostra'n menys ↑",intro:"Hola, Javier! Voldria un pressupost per a una visita privada a Barcelona.",tourMsg:"Hola, Javier. Ens interessa la visita «{tour}». Data: … Persones: …",fullDay:"Barcelona Essentials: Barri Gòtic, Sagrada Família i Park Güell",name:"Nom",tour:"Visita",date:"Data",group:"Grup",locale:"ca-ES",subject:"Pressupost visita privada — ",hotel:"Hotel / zona",needs:"Infants / mobilitat reduïda",recMsg:"Hola, Javier. Visito Barcelona el [data], m'envies les teves recomanacions?"}
  };
  // Contact details live only behind the buttons: they are assembled here,
  // never printed as visible text or as plain links for bots to harvest.
  var TEL='60689371643'.split('').reverse().join('');
  var MAIL='moc.liamg@mornemocf'.split('').reverse().join('');
  function waLink(text){return 'https://wa.me/'+TEL+'?text='+encodeURIComponent(text);}
  function setContactLinks(){
    document.querySelectorAll('[data-wa]').forEach(function(a){a.href=waLink(STR[currentLang].intro);});
    document.querySelectorAll('[data-wa-recs]').forEach(function(a){a.href=waLink(STR[currentLang].recMsg);});
    document.querySelectorAll('[data-wa-full]').forEach(function(a){a.href=waLink(STR[currentLang].tourMsg.replace('{tour}',STR[currentLang].fullDay));});
    document.querySelectorAll('[data-mail]').forEach(function(a){
      a.href='mailto:'+MAIL+(a.getAttribute('data-mail')==='subject'?'?subject='+encodeURIComponent('Private tour quote \u2014 Barcelona'):'');
    });
  }
  setContactLinks();
  var TITLE={en:document.title,
    es:"Tours privados en Barcelona con Javier | Your Guide Javier",
    ca:"Visites privades a Barcelona amb en Javier | Your Guide Javier"};
  var metaDesc=document.querySelector('meta[name="description"]');
  var DESC={en:metaDesc?metaDesc.getAttribute('content'):"",
    es:"Tours privados por Barcelona con Javier Menéndez, guía oficial desde 2011. Barcelona Essentials: Barrio Gótico, Sagrada Familia y Park Güell en un día privado. Casas de Gaudí y Montserrat. Pide presupuesto.",
    ca:"Visites privades per Barcelona amb en Javier Menéndez, guia oficial des del 2011. Barcelona Essentials: Barri Gòtic, Sagrada Família i Park Güell en un dia privat. Cases de Gaudí i Montserrat. Demana pressupost."};

  // Commercial click events (delegated, so translated labels still track)
  document.addEventListener('click',function(e){
    var quote=e.target.closest('[data-track="get_a_quote"]');
    if(quote){track('get_a_quote_click',{location:quote.getAttribute('data-track-location')});return;}
    var waBtn=e.target.closest('#sendWa');
    if(waBtn){track('quote_request_click',{method:'whatsapp',tour_id:TOUR_IDS[tour.selectedIndex]||'',tour_name:tour.value,group_size:people.value});return;}
    var mailBtn=e.target.closest('#sendMail');
    if(mailBtn){track('quote_request_click',{method:'email',tour_id:TOUR_IDS[tour.selectedIndex]||'',tour_name:tour.value,group_size:people.value});return;}
    var waFull=e.target.closest('[data-wa-full]');
    if(waFull){track('whatsapp_click',{location:'hero_full_day'});return;}
    var waLinkEl=e.target.closest('[data-wa]');
    if(waLinkEl){track('whatsapp_click',{location:waLinkEl.getAttribute('data-track-location')||'page'});return;}
    var mailLinkEl=e.target.closest('[data-mail]');
    if(mailLinkEl){track('email_click',{location:mailLinkEl.getAttribute('data-track-location')||'page'});return;}
    var ext=e.target.closest('a[href^="http"]');
    if(ext){
      if(/share\.google|g\.page/.test(ext.href))track('reviews_click',{destination:ext.href});
      else if(/civitatis|bokun|eventim-light|casabatllo|buymeacoffee/.test(ext.href))track('partner_click',{destination:ext.hostname});
    }
  });

  // Mobile menu
  var burger=document.getElementById('burger'),menu=document.getElementById('menu');
  burger.addEventListener('click',function(){
    var open=menu.classList.toggle('open');
    burger.setAttribute('aria-expanded',open?'true':'false');
    burger.textContent=open?'✕':'☰';
  });
  menu.addEventListener('click',function(e){
    if(e.target.tagName==='A'){menu.classList.remove('open');burger.textContent='☰';burger.setAttribute('aria-expanded','false');}
  });

  // Blog expand
  document.querySelectorAll('.post .toggle').forEach(function(btn){
    btn.addEventListener('click',function(){
      var post=btn.closest('.post'),open=post.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      btn.textContent=open?STR[currentLang].showLess:STR[currentLang].readMore;
    });
  });

  // Quote form -> WhatsApp / email with prefilled message
  var name=document.getElementById('f-name'),date=document.getElementById('f-date'),
      people=document.getElementById('f-people'),tour=document.getElementById('f-tour'),
      msg=document.getElementById('f-msg'),hotel=document.getElementById('f-hotel'),needs=document.getElementById('f-needs'),needsNote=document.getElementById('f-needs-note'),
      wa=document.getElementById('sendWa'),mail=document.getElementById('sendMail');
  var TOUR_IDS=['full-day-old-town-sagrada-guell','half-day-old-town-sagrada','sagrada-familia','park-guell','casa-batllo','la-pedrera','gothic-quarter-old-town','spanish-civil-war','colonia-guell','montserrat-half-day','sitges-tarragona-full-day','custom-combination','not-sure-advise-me'];
  // Preferred date can't be in the past (checked on mobile form review).
  if(date)date.min=new Date().toISOString().slice(0,10);

  function buildText(){
    var s=STR[currentLang];
    var lines=[s.intro,''];
    if(name.value.trim())lines.push(s.name+': '+name.value.trim());
    lines.push(s.tour+': '+tour.value);
    if(date.value){
      var d=new Date(date.value+'T12:00:00');
      lines.push(s.date+': '+d.toLocaleDateString(s.locale,{weekday:'long',day:'numeric',month:'long',year:'numeric'}));
    }
    lines.push(s.group+': '+people.value);
    if(hotel.value.trim())lines.push(s.hotel+': '+hotel.value.trim());
    if(needs.value)lines.push(s.needs+': '+needs.value+(needsNote.value.trim()?' — '+needsNote.value.trim():''));
    else if(needsNote.value.trim())lines.push(s.needs+': '+needsNote.value.trim());
    if(msg.value.trim()){lines.push('');lines.push(msg.value.trim());}
    return lines.join('\n');
  }
  function refresh(){
    var t=buildText();
    wa.href=waLink(t);
    mail.href='mailto:'+MAIL+'?subject='+encodeURIComponent(STR[currentLang].subject+tour.value)+'&body='+encodeURIComponent(t);
  }
  if(name&&tour&&wa&&mail){
    [name,date,people,tour,msg,hotel,needs,needsNote].forEach(function(el){
      if(el){el.addEventListener('input',refresh);el.addEventListener('change',refresh);}
    });
    refresh();
  }

  // Tour cards open WhatsApp with the tour prefilled (and preselect it in
  // the quote form too, in case the visitor prefers the form).
  document.querySelectorAll('.tour').forEach(function(card){
    card.addEventListener('click',function(e){
      var dc=card.getAttribute('data-card'); if(dc==='sagrada'||dc==='civil-war'||dc==='batllo')return;
      if(e.target.closest('.pick')||window.innerWidth>900)return;
      var b=card.querySelector('.pick'); if(b)b.click();
    });
  });
  document.querySelectorAll('.pick').forEach(function(btn){
    btn.addEventListener('click',function(){
      var idx=TOUR_IDS.indexOf(btn.getAttribute('data-tour-id'));
      if(idx>-1&&tour){tour.selectedIndex=idx;refresh();}
      track('tour_interest_click',{
        tour_id:btn.getAttribute('data-tour-id'),
        tour_name:btn.getAttribute('data-tour'),
        position:parseInt(btn.getAttribute('data-tour-position'),10),
        priority:btn.getAttribute('data-tour-id')==='full-day-old-town-sagrada-guell'?'priority_full_day':'standard'
      });
      var label=(idx>-1&&tour)?tour.options[idx].text:btn.getAttribute('data-tour');
      window.open(waLink(STR[currentLang].tourMsg.replace('{tour}',label)),'_blank','noopener');
    });
  });

  // Sticky mobile bar: appears after the hero, hides at the contact form.
  var sticky=document.querySelector('.sticky-cta');
  if(sticky&&'IntersectionObserver' in window){
    var heroSeen=true,contactSeen=false;
    var updateSticky=function(){sticky.classList.toggle('is-hidden',heroSeen||contactSeen);};
    var heroEl=document.querySelector('.hero');if(heroEl)new IntersectionObserver(function(es){heroSeen=es[0].isIntersecting;updateSticky();},{threshold:.12}).observe(heroEl);
    var contactEl=document.getElementById('contact');if(contactEl)new IntersectionObserver(function(es){contactSeen=es[0].isIntersecting;updateSticky();},{threshold:.08}).observe(contactEl);
    updateSticky();
  }

  var yearEl=document.getElementById('year');if(yearEl)yearEl.textContent=new Date().getFullYear();
})();
