(() => {
 const c=window.INVITATION||{}, byId=id=>document.getElementById(id);
 const key=new URLSearchParams(location.search).get('guest')?.toLowerCase().trim()||'';
 const raw=Object.prototype.hasOwnProperty.call(c.guests||{},key)?c.guests[key]:null;
 const guest=typeof raw==='string'?{name:raw,accommodation:'none',partySize:1}:raw;
 const isPair=Array.isArray(guest?.names)&&guest.names.length===2;
 const isSingle=!!guest&&!isPair;
 const plural=isPair||!guest;
 const names=isPair?guest.names:(isSingle?[guest.name]:[]);
 const displayName=names.join(' & ')||'Unbekannter Gast';
 const greeting=isPair?guest.salutation+',':isSingle?(guest.salutation||'Liebe')+' '+guest.name+',':'Liebe Gäste,';
 byId('guest-greeting').textContent=greeting;
 byId('guest-callout').textContent=plural?'Ihr gehört dazu.':'Du gehörst dazu.';
 byId('letter-ending').textContent=plural
   ?'Es würde mich freuen, wenn ihr meiner Einladung folgt und mit mir auf mein neues Jahrzehnt anstoßt.'
   :'Es würde mich freuen, wenn du meiner Einladung folgst und mit mir auf mein neues Jahrzehnt anstößt.';
 if(plural){
   byId('rsvp-eyebrow').textContent='V · EURE ANTWORT';
   byId('rsvp-heading').innerHTML='Werdet ihr meiner<br><em>Einladung folgen?</em>';
   byId('rsvp-deadline').innerHTML='Ich bitte euch, mir bis zum <strong>14. März 2027</strong> Bescheid zu geben, damit ich alles entsprechend planen kann.';
   byId('rsvp-yes-detail').textContent='Wir kommen';
   byId('rsvp-no-title').textContent='Wir bleiben sterblich.';
   byId('rsvp-no-detail').textContent='Wir können leider nicht kommen';
   byId('food-heading').textContent='Darf ich beim Essen etwas für euch berücksichtigen?';
 }
 byId('event-date').textContent=c.date||'Datum folgt';byId('event-time').textContent=c.time||'Uhrzeit folgt';
 byId('event-place').textContent=c.place||'Ort folgt';byId('event-address').textContent=c.address||'';

async function loadMoodboard() {
  try {
    const response = await fetch('./moodboard.json');
    if (!response.ok) throw new Error('Moodboard konnte nicht geladen werden');
    const images = await response.json();
    if (!Array.isArray(images)) throw new Error('Ungültige Bildliste');

    const gallery = byId('gallery');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animate = !reducedMotion && 'IntersectionObserver' in window;
    const narrowScreen = window.matchMedia('(max-width: 650px)');

    // Reserve all image slots from the start. One observer handles all images.
    const observer = animate ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const figure = entry.target;
        figure.dataset.inView = 'true';
        revealIfReady(figure);
        observer.unobserve(figure);
      });
    }, { threshold: 0.02, rootMargin: '220px 0px' }) : null;

    function revealIfReady(figure) {
      if (figure.dataset.inView !== 'true') return;
      const img = figure.querySelector('img');
      if (img.complete && img.naturalWidth > 0) img.classList.add('is-visible');
    }

    const figures = images.map((image, index) => {
      const figure = document.createElement('figure');
      figure.className = 'gallery-item ' + (index % 4 === 0 ? 'square' : 'portrait');

      const img = document.createElement('img');
      img.alt = 'Vampirische Inspiration';
      img.loading = index < 12 ? 'eager' : 'lazy';
      img.decoding = 'async';
      if (animate) img.classList.add('scroll-enter');

      img.addEventListener('load', () => revealIfReady(figure), { once: true });
      img.addEventListener('error', () => img.classList.add('is-visible'), { once: true });

      figure.append(img);
      img.src = new URL(image, document.baseURI).href;
      return figure;
    });

    // Independent columns avoid Safari's automatic CSS-column balancing.
    // Reuse existing image elements when rotating or resizing the screen.
    function arrangeColumns() {
      const count = narrowScreen.matches ? 2 : 3;
      const columns = Array.from({ length: count }, () => {
        const col = document.createElement('div');
        col.className = 'masonry-column';
        return col;
      });
      // Distribute by estimated visual height, not image count.
      // Square items have height 1× column width, portraits 4/3×.
      const heights = Array(count).fill(0);
      figures.forEach(figure => {
        const shortest = heights.indexOf(Math.min(...heights));
        columns[shortest].append(figure);
        heights[shortest] += figure.classList.contains('square') ? 1 : 4 / 3;
        heights[shortest] += 0.06; // approximate inter-image gap
      });
      gallery.replaceChildren(...columns);
    }

    arrangeColumns();
    narrowScreen.addEventListener?.('change', arrangeColumns);

    if (observer) figures.forEach(figure => observer.observe(figure));
  } catch (error) {
    console.error('Fehler beim Laden des Moodboards:', error);
  }
}

loadMoodboard();

 const stay=guest?.accommodation||'none';
 if(stay==='hotel'){
   byId('stay-info').hidden=false;
   byId('stay-title').textContent=plural?'Euer Nachtquartier':'Dein Nachtquartier';
   byId('stay-text').textContent=plural
     ?'Für euch habe ich bereits ein Doppelzimmer im '+c.hotel.name+' reserviert. Damit ihr nach den Feierlichkeiten nicht noch im Morgengrauen den Heimweg antreten müsst, ist für eine Übernachtung gesorgt. Sollten sich eure Pläne ändern, gebt mir bitte frühzeitig Bescheid.'
     :'Für dich habe ich bereits ein Zimmer im '+c.hotel.name+' reserviert. Sollte sich dein Plan ändern, gib mir bitte frühzeitig Bescheid.';
   byId('stay-meta').textContent='Check-in: '+c.hotel.checkin+' · Check-out: '+c.hotel.checkout;
 }else if(stay==='home'){
   byId('stay-info').hidden=false;
   byId('stay-title').textContent=plural?'Euer Nachtquartier':'Dein Nachtquartier';
   byId('stay-text').textContent=plural?'Für euch sind Schlafplätze bei mir eingeplant. Wenn sich eure Pläne ändern, gebt mir bitte Bescheid.':'Für dich ist ein Schlafplatz bei mir eingeplant. Wenn sich deine Pläne ändern, sag mir bitte Bescheid.';
 }
 const form=byId('rsvp-form');
 const partialChoice=byId('pair-partial-choice');
 const partialRadio=partialChoice.querySelector('input');
 const attendeeField=byId('pair-attendee');
 const attendeeSelect=byId('pair-attendee-select');
 if(isPair){
   partialChoice.hidden=false;
   partialRadio.disabled=false;
   names.forEach(name=>{
     const option=document.createElement('option');
     option.value=name;option.textContent=name;attendeeSelect.append(option);
   });
 }
 function updateRsvpFields(){
   const value=form.elements.attendance.value;
   const attending=value==='yes'||value==='partial';
   byId('food-fields').hidden=!attending;
   attendeeField.hidden=!(isPair&&value==='partial');
   attendeeSelect.required=isPair&&value==='partial';
   byId('couple-food-note').hidden=!(isPair&&value==='yes');
 }
 form.addEventListener('change',updateRsvpFields);
 updateRsvpFields();
 form.addEventListener('submit',e=>{
   e.preventDefault();
   if(!form.reportValidity())return;
   const value=form.elements.attendance.value;
   const attending=value==='yes'||value==='partial';
   const attendees=value==='partial'?[attendeeSelect.value]:(attending?names:[]);
   const status=value==='partial'?'Teilzusage':attending?'Zusage':'Absage';
   const subject='Rückmeldung zu Eternal Youth – '+displayName;
   const rows=['Liebe Julia,','',displayName+' – '+status];
   rows.push(attending?'Es kommen: '+attendees.join(' und '):'Es kommt niemand.');
   if(attending){
     rows.push('Ernährungsweise: '+byId('diet').value,
       'Allergien/Wünsche: '+(byId('allergies').value.trim()||'Keine Angabe'));
   }
   if(byId('note').value.trim())rows.push('Nachricht: '+byId('note').value.trim());
   rows.push('','Liebe Grüße',displayName);
   const email=c.rsvpEmail||'';
   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
     byId('rsvp-feedback').textContent='Noch keine Empfängeradresse hinterlegt: Bitte zuerst rsvpEmail in config.js eintragen. Die Antwort wurde nicht versendet.';
     return;
   }
   location.href='mailto:'+encodeURIComponent(email)+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(rows.join('\n'));
   byId('rsvp-feedback').textContent='Dein E-Mail-Programm wurde geöffnet. Bitte die Nachricht dort absenden – erst dann erhält Julia deine Antwort.';
 });

if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

const obs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('appeared');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll(
  '.letter,.details,.quote-section,.dress,.rsvp'
).forEach(el => {
  el.classList.add('reveal');
  obs.observe(el);
});

})();
