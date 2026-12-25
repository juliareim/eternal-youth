/* Daten hier ändern. Achtung: Diese Datei ist auf GitHub Pages öffentlich einsehbar. */
window.INVITATION = {
  date: 'Samstag, 24. April 2027', time: 'Ab 17:00 Uhr',
  place: 'Bei mir Zuhause', address: 'Herriotstr. 5 60528 Frankfurt am Main',
  rsvpDeadline: '14. März 2027',
  rsvpEmail: 'juliareim@hotmail.de', // Hier deine E-Mail-Adresse eintragen, um den E-Mail-RSVP zu aktivieren.
  hotel: { name: 'Motel One Frankfurt Airport', checkin: '24. April, ab 15:00 Uhr', checkout: '25. April, bis 12:00 Uhr' },
  // Ein Link pro Paar, mit gemeinsamer RSVP. 'hotel' = vier reservierte Doppelzimmer.
  // Anreden und Teilnehmer können hier einzeln angepasst werden.
  guests: {
    huyen: { names: ['Huyen', 'Stefan'], greeting: 'Liebe Huyen, lieber Stefan', accommodation: 'none', partySize: 2 },
    william: { names: ['William', 'Katharina'], greeting: 'Lieber William, liebe Katharina', accommodation: 'hotel', partySize: 2 },
    jana: { names: ['Jana', 'Leon'], greeting: 'Liebe Jana, lieber Leon', accommodation: 'hotel', partySize: 2 },
    alexandra: { names: ['Alexandra', 'Dennis'], greeting: 'Liebe Alexandra, lieber Dennis', accommodation: 'hotel', partySize: 2 },
    alina: { names: ['Alina', 'Ramadan'], greeting: 'Liebe Alina, lieber Ramadan', accommodation: 'hotel', partySize: 2 },
    daria: { name: 'Daria', salutation: 'Liebe', accommodation: 'home', partySize: 1 },
    maria: { name: 'Maria', salutation: 'Liebe', accommodation: 'home', partySize: 1 },
    dmitry: { name: 'Dmitry', salutation: 'Lieber', accommodation: 'none', partySize: 1 }
  },
  // Lokale Illustrationen als Platzhalter. Später eigene/rechtmäßig genutzte Bilder ergänzen.
  gallery: [
    {image:'./assets/moon.svg',alt:'Blutmond über gotischen Dächern',ratio:'portrait'},
    {image:'./assets/candles.svg',alt:'Antiker Kerzenleuchter',ratio:'portrait'},
    {image:'./assets/velvet.svg',alt:'Bordeauxroter Samt',ratio:'square'},
    {image:'./assets/goblet.svg',alt:'Silberner Kelch',ratio:'portrait'},
    {image:'./assets/window.svg',alt:'Gotisches Fenster',ratio:'portrait'},
    {image:'./assets/rose.svg',alt:'Dunkelrote Rose',ratio:'square'}
  ]
};
