export const languages = [
  { code: "it", label: "Italiano", short: "IT" },
  { code: "en", label: "English", short: "EN" },
  { code: "de", label: "Deutsch", short: "DE" },
  { code: "nl", label: "Nederlands", short: "NL" },
  { code: "fr", label: "Français", short: "FR" },
] as const;

export type Language = (typeof languages)[number]["code"];

const it = {
  nav: { house: "La casa", gallery: "Galleria", surroundings: "Dintorni", reviews: "Recensioni", book: "Prenota" },
  hero: {
    kicker: "Cagli · Marche · Italia",
    titleA: "La quiete",
    titleB: "ha un indirizzo.",
    subtitle: "Una casa di pietra immersa nel verde, tra la Gola del Furlo e Urbino.",
    cta: "Verifica disponibilità",
    scroll: "Scopri la casa",
  },
  intro: {
    label: "Casa La Gorga",
    title: "Spazio per respirare. Tempo per stare insieme.",
    text: "120 m² al piano terra, due camere matrimoniali e un soggiorno con divano letto. Fuori, il giardino, la terrazza e il paesaggio delle Marche fanno il resto.",
    facts: ["Intera casa · 120 m²", "2 camere · 2 letti matrimoniali", "Cucina privata · soggiorno", "Giardino · terrazza · barbecue"],
  },
  gallery: { label: "Dentro e fuori", title: "Una casa da vivere, non solo da guardare.", open: "Apri la fotografia", close: "Chiudi", next: "Foto successiva", previous: "Foto precedente" },
  experience: {
    label: "Il tuo soggiorno",
    title: "Giornate lente, colline all’orizzonte.",
    text: "Colazione all’aperto, un libro all’ombra, una cena alla brace. La casa è appartata ma non lontana dai luoghi che vale la pena scoprire.",
    points: ["Piscina all’aperto stagionale", "Wi-Fi e parcheggio privato gratuiti", "Aria condizionata e riscaldamento", "Self check-in e check-out"],
  },
  surroundings: {
    label: "Nei dintorni",
    title: "Parti da qui. Le Marche sono più vicine di quanto immagini.",
    text: "Natura, borghi e città d’arte: costruisci il soggiorno al tuo ritmo.",
    maps: "Apri nella mappa",
    places: [
      { name: "Gola del Furlo", tag: "Natura e cammini", description: "Paesaggi fluviali, sentieri e una delle gole più suggestive dell’Appennino marchigiano." },
      { name: "Cagli", tag: "Il borgo", description: "Storia antica, piccole piazze e la vita autentica di un borgo dell’entroterra." },
      { name: "Urbino", tag: "Arte e cultura", description: "Il Palazzo Ducale, il Duomo e le strade di una città rinascimentale patrimonio UNESCO." },
      { name: "Gubbio e Frasassi", tag: "Gite di un giorno", description: "Due idee diverse per una giornata fuori: un borgo medievale o le grandi grotte sotterranee." },
    ],
  },
  reviews: { label: "Ospiti", title: "Le parole di chi è già stato qui.", score: "8,6", outOf: "su 10", based: "33 recensioni su Booking", wifi: "Wi-Fi", staff: "Staff", location: "Posizione", read: "Leggi le recensioni su Booking" },
  practical: {
    label: "Informazioni utili",
    title: "Tutto chiaro, prima di arrivare.",
    items: [
      ["Check-in", "15:00 – 23:00"],
      ["Check-out", "08:00 – 12:00"],
      ["Animali", "Non ammessi"],
      ["Bambini", "Benvenuti, di tutte le età"],
      ["Feste", "Non sono consentiti eventi o addii al celibato/nubilato"],
      ["Deposito cauzionale", "Non richiesto"],
    ],
  },
  booking: {
    title: "Prenota il tuo soggiorno",
    subtitle: "Prenotazione diretta, senza commissioni della piattaforma.",
    checkIn: "Arrivo", checkOut: "Partenza", guests: "Ospiti", guest: "ospite", guestPlural: "ospiti",
    check: "Verifica disponibilità", available: "Le date risultano disponibili", unavailable: "Queste date non sono disponibili. Prova a cambiarle.",
    continue: "Continua", name: "Nome e cognome", email: "Email", phone: "Telefono (facoltativo)", notes: "Note o richieste (facoltativo)",
    payment: "Come preferisci pagare?", card: "Carta o metodo locale", bank: "Bonifico bancario", cardNote: "Acconto del 30% con conferma immediata quando Stripe è attivo.", bankNote: "Le date restano riservate per 48 ore.",
    submit: "Conferma i dati", back: "Indietro", pricePending: "La tariffa stagionale è in aggiornamento. Puoi salvare la richiesta senza effettuare alcun pagamento.",
    successTitle: "Richiesta salvata", successPreview: "La richiesta è stata registrata senza alcun pagamento. La prenotazione sarà completata dopo la conferma della tariffa.",
    successBank: "Richiesta registrata. Segui le istruzioni per il bonifico entro 48 ore.", error: "Non è stato possibile completare l’operazione. Riprova.",
    required: "Controlla i campi obbligatori.", close: "Chiudi", processing: "Attendi…", terms: "Inviando accetti le condizioni del soggiorno e l’informativa privacy.",
    paymentSuccess: "Pagamento completato. La prenotazione è in fase di conferma.", paymentCancelled: "Pagamento annullato. Non è stato effettuato alcun addebito.",
  },
  footer: {
    tagline: "Una casa nella campagna di Cagli, per vivere le Marche con calma.",
    address: "Strada Molaccione 13 · 61043 Cagli (PU) · Italia", explore: "Esplora", legal: "Informazioni", privacy: "Privacy", terms: "Condizioni del soggiorno",
    license: "Licenza 041007-LOC-00076", cin: "CIN IT041007C27MBUINXB", booking: "Casa La Gorga su Booking",
  },
  seo: { title: "Casa La Gorga | Casa vacanze a Cagli, Marche", description: "Casa vacanze con giardino a Cagli, tra la Gola del Furlo e Urbino. Due camere, cucina privata e prenotazione diretta." },
  notFound: { title: "Questa pagina non c’è.", text: "Torna alla pagina principale di Casa La Gorga.", cta: "Vai alla home" },
};

export type Copy = typeof it;

const en: Copy = {
  nav: { house: "The house", gallery: "Gallery", surroundings: "Explore", reviews: "Reviews", book: "Book now" },
  hero: { kicker: "Cagli · Le Marche · Italy", titleA: "Peace and quiet,", titleB: "with an address.", subtitle: "A stone house surrounded by greenery, between the Furlo Gorge and Urbino.", cta: "Check availability", scroll: "Discover the house" },
  intro: { label: "Casa La Gorga", title: "Room to breathe. Time to be together.", text: "120 m² on the ground floor, two double bedrooms and a living room with a sofa bed. Outside, the garden, terrace and Le Marche landscape complete the picture.", facts: ["Entire house · 120 m²", "2 bedrooms · 2 double beds", "Private kitchen · living room", "Garden · terrace · barbecue"] },
  gallery: { label: "Inside and out", title: "A home to live in, not just to look at.", open: "Open photograph", close: "Close", next: "Next photo", previous: "Previous photo" },
  experience: { label: "Your stay", title: "Slow days, hills on the horizon.", text: "Breakfast outdoors, a book in the shade, dinner on the grill. The house is secluded yet close to places worth discovering.", points: ["Seasonal outdoor pool", "Free Wi-Fi and private parking", "Air conditioning and heating", "Self check-in and check-out"] },
  surroundings: { label: "Nearby", title: "Start here. Le Marche is closer than you think.", text: "Nature, villages and art cities: shape your stay at your own pace.", maps: "Open in Maps", places: [
    { name: "Furlo Gorge", tag: "Nature and walks", description: "River landscapes, trails and one of the most striking gorges in the Le Marche Apennines." },
    { name: "Cagli", tag: "The village", description: "Ancient history, small squares and the authentic life of an inland Italian village." },
    { name: "Urbino", tag: "Art and culture", description: "The Ducal Palace, Cathedral and streets of a UNESCO-listed Renaissance city." },
    { name: "Gubbio & Frasassi", tag: "Day trips", description: "Two different days out: a medieval town or spectacular underground caves." },
  ] },
  reviews: { label: "Guests", title: "In the words of those who have stayed.", score: "8.6", outOf: "out of 10", based: "33 reviews on Booking", wifi: "Wi-Fi", staff: "Staff", location: "Location", read: "Read reviews on Booking" },
  practical: { label: "Good to know", title: "Everything clear before you arrive.", items: [["Check-in", "3:00 PM – 11:00 PM"], ["Check-out", "8:00 AM – 12:00 PM"], ["Pets", "Not allowed"], ["Children", "All ages welcome"], ["Parties", "No events or stag/hen parties"], ["Security deposit", "Not required"]] },
  booking: { title: "Book your stay", subtitle: "Book direct, with no platform commission.", checkIn: "Check-in", checkOut: "Check-out", guests: "Guests", guest: "guest", guestPlural: "guests", check: "Check availability", available: "These dates are available", unavailable: "These dates are unavailable. Please try different dates.", continue: "Continue", name: "Full name", email: "Email", phone: "Phone (optional)", notes: "Notes or requests (optional)", payment: "How would you like to pay?", card: "Card or local payment method", bank: "Bank transfer", cardNote: "30% deposit with instant confirmation when Stripe is enabled.", bankNote: "Your dates are held for 48 hours.", submit: "Confirm details", back: "Back", pricePending: "Seasonal rates are being updated. You can save your request without making any payment.", successTitle: "Request saved", successPreview: "Your request has been recorded without payment. The booking will be completed once the rate is confirmed.", successBank: "Request recorded. Please follow the bank transfer instructions within 48 hours.", error: "We could not complete the request. Please try again.", required: "Please check the required fields.", close: "Close", processing: "Please wait…", terms: "By submitting, you accept the house rules and privacy policy.", paymentSuccess: "Payment completed. Your booking is being confirmed.", paymentCancelled: "Payment cancelled. No charge has been made." },
  footer: { tagline: "A home in the Cagli countryside, for experiencing Le Marche at a slower pace.", address: "Strada Molaccione 13 · 61043 Cagli (PU) · Italy", explore: "Explore", legal: "Information", privacy: "Privacy", terms: "House rules", license: "Licence 041007-LOC-00076", cin: "CIN IT041007C27MBUINXB", booking: "Casa La Gorga on Booking" },
  seo: { title: "Casa La Gorga | Holiday home in Cagli, Le Marche", description: "Holiday home with a garden in Cagli, between the Furlo Gorge and Urbino. Two bedrooms, private kitchen and direct booking." },
  notFound: { title: "This page does not exist.", text: "Return to the Casa La Gorga homepage.", cta: "Back to home" },
};

const de: Copy = {
  nav: { house: "Das Haus", gallery: "Galerie", surroundings: "Umgebung", reviews: "Bewertungen", book: "Buchen" },
  hero: { kicker: "Cagli · Marken · Italien", titleA: "Die Ruhe hat", titleB: "eine Adresse.", subtitle: "Ein Steinhaus mitten im Grünen, zwischen der Furlo-Schlucht und Urbino.", cta: "Verfügbarkeit prüfen", scroll: "Haus entdecken" },
  intro: { label: "Casa La Gorga", title: "Platz zum Atmen. Zeit füreinander.", text: "120 m² im Erdgeschoss, zwei Doppelzimmer und ein Wohnzimmer mit Schlafsofa. Draußen runden Garten, Terrasse und die Landschaft der Marken den Aufenthalt ab.", facts: ["Ganzes Haus · 120 m²", "2 Schlafzimmer · 2 Doppelbetten", "Private Küche · Wohnzimmer", "Garten · Terrasse · Grill"] },
  gallery: { label: "Innen und außen", title: "Ein Zuhause zum Leben, nicht nur zum Ansehen.", open: "Foto öffnen", close: "Schließen", next: "Nächstes Foto", previous: "Vorheriges Foto" },
  experience: { label: "Dein Aufenthalt", title: "Langsame Tage, Hügel am Horizont.", text: "Frühstück im Freien, ein Buch im Schatten, Abendessen vom Grill. Das Haus liegt abgeschieden und dennoch nahe an lohnenswerten Ausflugszielen.", points: ["Saisonaler Außenpool", "Kostenloses WLAN und Privatparkplatz", "Klimaanlage und Heizung", "Selbst-Check-in und Check-out"] },
  surroundings: { label: "In der Umgebung", title: "Von hier aus sind die Marken näher, als du denkst.", text: "Natur, Dörfer und Kunststädte: Gestalte deinen Aufenthalt in deinem eigenen Rhythmus.", maps: "In Karten öffnen", places: [
    { name: "Furlo-Schlucht", tag: "Natur und Wanderungen", description: "Flusslandschaften, Wanderwege und eine der eindrucksvollsten Schluchten des Apennins in den Marken." },
    { name: "Cagli", tag: "Das Dorf", description: "Antike Geschichte, kleine Plätze und das authentische Leben eines Dorfes im Hinterland." },
    { name: "Urbino", tag: "Kunst und Kultur", description: "Herzogspalast, Dom und die Straßen einer Renaissancestadt mit UNESCO-Welterbe." },
    { name: "Gubbio & Frasassi", tag: "Tagesausflüge", description: "Zwei unterschiedliche Ausflugsziele: eine mittelalterliche Stadt oder spektakuläre Tropfsteinhöhlen." },
  ] },
  reviews: { label: "Gäste", title: "Stimmen von Gästen, die bereits hier waren.", score: "8,6", outOf: "von 10", based: "33 Bewertungen auf Booking", wifi: "WLAN", staff: "Personal", location: "Lage", read: "Bewertungen auf Booking lesen" },
  practical: { label: "Gut zu wissen", title: "Alles Wichtige vor deiner Ankunft.", items: [["Check-in", "15:00 – 23:00 Uhr"], ["Check-out", "08:00 – 12:00 Uhr"], ["Haustiere", "Nicht erlaubt"], ["Kinder", "Kinder jeden Alters willkommen"], ["Partys", "Keine Veranstaltungen oder Junggesellenabschiede"], ["Kaution", "Nicht erforderlich"]] },
  booking: { title: "Aufenthalt buchen", subtitle: "Direkt buchen, ohne Plattformprovision.", checkIn: "Anreise", checkOut: "Abreise", guests: "Gäste", guest: "Gast", guestPlural: "Gäste", check: "Verfügbarkeit prüfen", available: "Diese Daten sind verfügbar", unavailable: "Diese Daten sind nicht verfügbar. Bitte wähle andere Daten.", continue: "Weiter", name: "Vor- und Nachname", email: "E-Mail", phone: "Telefon (optional)", notes: "Anmerkungen oder Wünsche (optional)", payment: "Wie möchtest du zahlen?", card: "Karte oder lokale Zahlungsmethode", bank: "Banküberweisung", cardNote: "30 % Anzahlung mit sofortiger Bestätigung, sobald Stripe aktiviert ist.", bankNote: "Die Daten bleiben 48 Stunden reserviert.", submit: "Daten bestätigen", back: "Zurück", pricePending: "Die Saisonpreise werden aktualisiert. Du kannst deine Anfrage ohne Zahlung speichern.", successTitle: "Anfrage gespeichert", successPreview: "Deine Anfrage wurde ohne Zahlung gespeichert. Die Buchung wird nach Bestätigung des Preises abgeschlossen.", successBank: "Anfrage gespeichert. Bitte folge innerhalb von 48 Stunden der Anleitung zur Überweisung.", error: "Die Anfrage konnte nicht abgeschlossen werden. Bitte versuche es erneut.", required: "Bitte prüfe die Pflichtfelder.", close: "Schließen", processing: "Bitte warten…", terms: "Mit dem Absenden akzeptierst du die Hausregeln und die Datenschutzerklärung.", paymentSuccess: "Zahlung abgeschlossen. Deine Buchung wird bestätigt.", paymentCancelled: "Zahlung abgebrochen. Es wurde keine Zahlung belastet." },
  footer: { tagline: "Ein Haus in der Landschaft von Cagli, um die Marken in Ruhe zu erleben.", address: "Strada Molaccione 13 · 61043 Cagli (PU) · Italien", explore: "Entdecken", legal: "Informationen", privacy: "Datenschutz", terms: "Hausregeln", license: "Lizenz 041007-LOC-00076", cin: "CIN IT041007C27MBUINXB", booking: "Casa La Gorga auf Booking" },
  seo: { title: "Casa La Gorga | Ferienhaus in Cagli, Marken", description: "Ferienhaus mit Garten in Cagli, zwischen der Furlo-Schlucht und Urbino. Zwei Schlafzimmer, private Küche und Direktbuchung." },
  notFound: { title: "Diese Seite gibt es nicht.", text: "Zurück zur Startseite von Casa La Gorga.", cta: "Zur Startseite" },
};

const nl: Copy = {
  nav: { house: "Het huis", gallery: "Foto’s", surroundings: "Omgeving", reviews: "Beoordelingen", book: "Boeken" },
  hero: { kicker: "Cagli · Marche · Italië", titleA: "Rust heeft", titleB: "een adres.", subtitle: "Een stenen huis in het groen, tussen de Furlo-kloof en Urbino.", cta: "Beschikbaarheid bekijken", scroll: "Ontdek het huis" },
  intro: { label: "Casa La Gorga", title: "Ruimte om adem te halen. Tijd voor elkaar.", text: "120 m² op de begane grond, twee tweepersoonsslaapkamers en een woonkamer met slaapbank. Buiten maken de tuin, het terras en het landschap van Marche het plaatje compleet.", facts: ["Gehele woning · 120 m²", "2 slaapkamers · 2 tweepersoonsbedden", "Eigen keuken · woonkamer", "Tuin · terras · barbecue"] },
  gallery: { label: "Binnen en buiten", title: "Een huis om in te leven, niet alleen om naar te kijken.", open: "Foto openen", close: "Sluiten", next: "Volgende foto", previous: "Vorige foto" },
  experience: { label: "Jouw verblijf", title: "Langzame dagen, heuvels aan de horizon.", text: "Ontbijt in de buitenlucht, een boek in de schaduw, een diner van de grill. Het huis ligt afgezonderd maar toch dicht bij bijzondere uitstapjes.", points: ["Seizoensgebonden buitenzwembad", "Gratis wifi en privéparkeren", "Airconditioning en verwarming", "Zelf inchecken en uitchecken"] },
  surroundings: { label: "In de buurt", title: "Begin hier. Marche ligt dichterbij dan je denkt.", text: "Natuur, dorpen en kunststeden: stel je verblijf samen in je eigen tempo.", maps: "Open in Maps", places: [
    { name: "Furlo-kloof", tag: "Natuur en wandelen", description: "Rivierlandschappen, wandelpaden en een van de mooiste kloven in de Apennijnen van Marche." },
    { name: "Cagli", tag: "Het dorp", description: "Oude geschiedenis, kleine pleinen en het authentieke leven van een dorp in het binnenland." },
    { name: "Urbino", tag: "Kunst en cultuur", description: "Het Hertogelijk Paleis, de kathedraal en de straten van een renaissancestad op de UNESCO-lijst." },
    { name: "Gubbio & Frasassi", tag: "Dagtrips", description: "Twee verschillende uitstapjes: een middeleeuwse stad of spectaculaire ondergrondse grotten." },
  ] },
  reviews: { label: "Gasten", title: "De ervaringen van gasten die hier al waren.", score: "8,6", outOf: "van 10", based: "33 beoordelingen op Booking", wifi: "Wifi", staff: "Personeel", location: "Locatie", read: "Lees beoordelingen op Booking" },
  practical: { label: "Goed om te weten", title: "Alles duidelijk voor je aankomst.", items: [["Inchecken", "15:00 – 23:00"], ["Uitchecken", "08:00 – 12:00"], ["Huisdieren", "Niet toegestaan"], ["Kinderen", "Kinderen van alle leeftijden welkom"], ["Feesten", "Geen evenementen of vrijgezellenfeesten"], ["Borg", "Niet vereist"]] },
  booking: { title: "Boek je verblijf", subtitle: "Rechtstreeks boeken, zonder platformcommissie.", checkIn: "Aankomst", checkOut: "Vertrek", guests: "Gasten", guest: "gast", guestPlural: "gasten", check: "Beschikbaarheid bekijken", available: "Deze datums zijn beschikbaar", unavailable: "Deze datums zijn niet beschikbaar. Probeer andere datums.", continue: "Doorgaan", name: "Voor- en achternaam", email: "E-mail", phone: "Telefoon (optioneel)", notes: "Opmerkingen of wensen (optioneel)", payment: "Hoe wil je betalen?", card: "Kaart of lokale betaalmethode", bank: "Bankoverschrijving", cardNote: "30% aanbetaling met directe bevestiging zodra Stripe actief is.", bankNote: "De datums blijven 48 uur gereserveerd.", submit: "Gegevens bevestigen", back: "Terug", pricePending: "De seizoenstarieven worden bijgewerkt. Je kunt je aanvraag zonder betaling opslaan.", successTitle: "Aanvraag opgeslagen", successPreview: "Je aanvraag is zonder betaling geregistreerd. De boeking wordt afgerond zodra het tarief is bevestigd.", successBank: "Aanvraag geregistreerd. Volg binnen 48 uur de instructies voor de bankoverschrijving.", error: "De aanvraag kon niet worden afgerond. Probeer het opnieuw.", required: "Controleer de verplichte velden.", close: "Sluiten", processing: "Even geduld…", terms: "Door te versturen accepteer je de huisregels en het privacybeleid.", paymentSuccess: "Betaling voltooid. Je boeking wordt bevestigd.", paymentCancelled: "Betaling geannuleerd. Er is geen bedrag afgeschreven." },
  footer: { tagline: "Een huis op het platteland van Cagli, om Marche in alle rust te ontdekken.", address: "Strada Molaccione 13 · 61043 Cagli (PU) · Italië", explore: "Ontdekken", legal: "Informatie", privacy: "Privacy", terms: "Huisregels", license: "Licentie 041007-LOC-00076", cin: "CIN IT041007C27MBUINXB", booking: "Casa La Gorga op Booking" },
  seo: { title: "Casa La Gorga | Vakantiehuis in Cagli, Marche", description: "Vakantiehuis met tuin in Cagli, tussen de Furlo-kloof en Urbino. Twee slaapkamers, eigen keuken en rechtstreeks boeken." },
  notFound: { title: "Deze pagina bestaat niet.", text: "Ga terug naar de startpagina van Casa La Gorga.", cta: "Naar de homepagina" },
};

const fr: Copy = {
  nav: { house: "La maison", gallery: "Galerie", surroundings: "Aux alentours", reviews: "Avis", book: "Réserver" },
  hero: { kicker: "Cagli · Marches · Italie", titleA: "La tranquillité", titleB: "a une adresse.", subtitle: "Une maison en pierre au cœur de la nature, entre les gorges de Furlo et Urbino.", cta: "Voir les disponibilités", scroll: "Découvrir la maison" },
  intro: { label: "Casa La Gorga", title: "De l’espace pour respirer. Du temps pour être ensemble.", text: "120 m² au rez-de-chaussée, deux chambres doubles et un salon avec canapé-lit. À l’extérieur, le jardin, la terrasse et le paysage des Marches complètent le tableau.", facts: ["Maison entière · 120 m²", "2 chambres · 2 lits doubles", "Cuisine privée · salon", "Jardin · terrasse · barbecue"] },
  gallery: { label: "Dedans et dehors", title: "Une maison à vivre, pas seulement à regarder.", open: "Ouvrir la photo", close: "Fermer", next: "Photo suivante", previous: "Photo précédente" },
  experience: { label: "Votre séjour", title: "Des journées lentes, les collines à l’horizon.", text: "Petit-déjeuner en plein air, un livre à l’ombre, un dîner au grill. La maison est isolée, tout en restant proche de lieux qui méritent une visite.", points: ["Piscine extérieure saisonnière", "Wi-Fi et parking privé gratuits", "Climatisation et chauffage", "Arrivée et départ autonomes"] },
  surroundings: { label: "Aux alentours", title: "Partez d’ici. Les Marches sont plus proches que vous ne le pensez.", text: "Nature, villages et villes d’art : composez votre séjour à votre rythme.", maps: "Ouvrir dans Maps", places: [
    { name: "Gorges de Furlo", tag: "Nature et randonnées", description: "Paysages fluviaux, sentiers et l’une des plus belles gorges des Apennins des Marches." },
    { name: "Cagli", tag: "Le village", description: "Histoire ancienne, petites places et vie authentique d’un village de l’arrière-pays." },
    { name: "Urbino", tag: "Art et culture", description: "Le Palais ducal, la cathédrale et les ruelles d’une ville Renaissance classée à l’UNESCO." },
    { name: "Gubbio & Frasassi", tag: "Excursions", description: "Deux idées d’escapades : une ville médiévale ou de spectaculaires grottes souterraines." },
  ] },
  reviews: { label: "Voyageurs", title: "Les mots de ceux qui ont déjà séjourné ici.", score: "8,6", outOf: "sur 10", based: "33 avis sur Booking", wifi: "Wi-Fi", staff: "Personnel", location: "Emplacement", read: "Lire les avis sur Booking" },
  practical: { label: "Bon à savoir", title: "Tout est clair avant votre arrivée.", items: [["Arrivée", "15h00 – 23h00"], ["Départ", "08h00 – 12h00"], ["Animaux", "Non admis"], ["Enfants", "Bienvenus, quel que soit leur âge"], ["Fêtes", "Événements et enterrements de vie de célibataire interdits"], ["Dépôt de garantie", "Non demandé"]] },
  booking: { title: "Réservez votre séjour", subtitle: "Réservation directe, sans commission de plateforme.", checkIn: "Arrivée", checkOut: "Départ", guests: "Voyageurs", guest: "voyageur", guestPlural: "voyageurs", check: "Voir les disponibilités", available: "Ces dates sont disponibles", unavailable: "Ces dates ne sont pas disponibles. Essayez d’autres dates.", continue: "Continuer", name: "Nom et prénom", email: "E-mail", phone: "Téléphone (facultatif)", notes: "Notes ou demandes (facultatif)", payment: "Comment souhaitez-vous payer ?", card: "Carte ou moyen de paiement local", bank: "Virement bancaire", cardNote: "Acompte de 30 % avec confirmation immédiate lorsque Stripe est activé.", bankNote: "Les dates restent réservées pendant 48 heures.", submit: "Confirmer les informations", back: "Retour", pricePending: "Les tarifs saisonniers sont en cours de mise à jour. Vous pouvez enregistrer votre demande sans paiement.", successTitle: "Demande enregistrée", successPreview: "Votre demande a été enregistrée sans paiement. La réservation sera finalisée après confirmation du tarif.", successBank: "Demande enregistrée. Suivez les instructions de virement sous 48 heures.", error: "La demande n’a pas pu être finalisée. Veuillez réessayer.", required: "Vérifiez les champs obligatoires.", close: "Fermer", processing: "Veuillez patienter…", terms: "En envoyant, vous acceptez le règlement intérieur et la politique de confidentialité.", paymentSuccess: "Paiement effectué. Votre réservation est en cours de confirmation.", paymentCancelled: "Paiement annulé. Aucun montant n’a été débité." },
  footer: { tagline: "Une maison dans la campagne de Cagli, pour découvrir les Marches en prenant son temps.", address: "Strada Molaccione 13 · 61043 Cagli (PU) · Italie", explore: "Découvrir", legal: "Informations", privacy: "Confidentialité", terms: "Règlement intérieur", license: "Licence 041007-LOC-00076", cin: "CIN IT041007C27MBUINXB", booking: "Casa La Gorga sur Booking" },
  seo: { title: "Casa La Gorga | Maison de vacances à Cagli, Marches", description: "Maison de vacances avec jardin à Cagli, entre les gorges de Furlo et Urbino. Deux chambres, cuisine privée et réservation directe." },
  notFound: { title: "Cette page n’existe pas.", text: "Retournez à la page d’accueil de Casa La Gorga.", cta: "Retour à l’accueil" },
};

export const copy: Record<Language, Copy> = { it, en, de, nl, fr };

export function isLanguage(value: string | undefined): value is Language {
  return languages.some((language) => language.code === value);
}

export function languageForCountry(country: string | null | undefined): Language {
  switch (country?.toUpperCase()) {
    case "DE": case "AT": case "CH": case "LI": return "de";
    case "NL": case "BE": return "nl";
    case "FR": case "MC": return "fr";
    case "IT": case "SM": case "VA": return "it";
    default: return "en";
  }
}
