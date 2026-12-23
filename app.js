// Edición Halloween / Familia Addams — 100 % independiente de la web oficial.
// Modo demostración local: NO se conecta ni escribe en el Google Sheets oficial del evento.

const TRANSLATIONS = {
  es: {
    "meta.title": "Kasia & Santiago — Velada Macabra · Boda & 20 Aniversario · 26 de junio de 2027",
    "common.yes": "Sí",
    "common.no": "No",
    "nav.home": "Inicio",
    "nav.plan": "Plan de la velada",
    "nav.location": "La Mansión",
    "nav.dress": "Etiqueta",
    "nav.moreInfo": "Más info",
    "nav.rsvp": "Asistencia",
    "nav.menu": "Menú",
    "nav.close": "Cerrar",
    "hero.eyebrow": "Nuestra boda · 20 aniversario · 2007 – 2027",
    "hero.eyebrowLabel": "Nuestra boda · 20 aniversario",
    "hero.subtitle": "26 de junio de 2027 · El Palmar, Valencia",
    "hero.meta": "Veinte años en las sombras merecen una velada deliciosamente macabra entre calabazas, monstruos de buena educación y los arrozales de la Albufera.",
    "hero.ctaRsvp": "Confirmar asistencia",
    "hero.ctaPlan": "Ver horario",
    "hero.cardVenue": "Barraca Fang i Pallús · El Palmar, Valencia",
    "hero.cardNote": "Celebración solo para adultos · Edición Halloween & Familia Addams",
    "hero.countdownTitle": "Cuenta atrás para la velada",
    "countdown.days": "días",
    "countdown.hours": "horas",
    "countdown.mins": "min",
    "countdown.secs": "seg",
    "thing.snap1": "¡Chas, chas!",
    "thing.snap2": "¡Lurch trae los arroces!",
    "thing.snap3": "¡Bienvenidos, mortales!",
    "marquee.line": "VELADA MACABRA · 20 ANIVERSARIO · VALÈNCIA ↔ WARSZAWA · BARRACA FANG I PALLÚS · CALABAZAS · ARROCES Y PÓCIMAS · BAILE DE MONSTRUOS · ORXATA · 26 JUNIO 2027 ·\u00A0",
    "welcome.title": "Bienvenidos a la Mansión",
    "welcome.body": "Veinte años después de unir nuestros destinos entre Valencia y Varsovia, abrimos las verjas de la Albufera para celebrarlo con un toque deliciosamente siniestro: boda, arroces, buena música y una reunión de criaturas encantadoras —es decir, nuestra familia y amigos.",
    "welcome.host1": "Murciélagos de etiqueta",
    "welcome.host2": "Caballeros esqueleto",
    "welcome.host3": "Calabazas de la Albufera",
    "welcome.adultsTag": "Decreto de la Mansión",
    "welcome.adultsTitle": "Evento solo para adultos:",
    "welcome.adultsBody": "Adoramos a los pequeños monstruos, pero por logística del espacio esta velada es exclusivamente para adultos (sin niños).",
    "plan.title": "Plan de la velada",
    "plan.intro": "Sábado, 26 de junio de 2027 · De 12:00 h a 22:15 h en la Barraca Fang i Pallús.",
    "plan.nowViewing": "Ritual actual",
    "plan.engravingCaption": "«Puntualidad cadavérica recomendada»",
    "plan.t1200Title": "Apertura de las verjas",
    "plan.t1200Desc": "Llegada y recepción de invitados en la Barraca Fang i Pallús (nuestro mayordomo Lurch vigilará la entrada).",
    "plan.t1230Title": "Invocación de bienvenida",
    "plan.t1230Desc": "Nos reunimos todos para celebrar nuestra unión: compartirán unas palabras algunos amigos y nosotros mismos.",
    "plan.t1330Title": "Cóctel de arroces y pócimas",
    "plan.t1330Desc": "Banquete en formato cóctel con degustación de arroces valencianos dignos del mejor aquelarre gastronómico.",
    "plan.t1500Title": "Baile de los monstruos",
    "plan.t1500Desc": "Comienza el tardeo con música, baile y algún que otro paso de tango a lo Gómez y Morticia.",
    "plan.tBoatTime": "Tarde",
    "plan.tBoatTitle": "Travesía en barca por la Albufera",
    "plan.tBoatDesc": "Estamos valorando organizar un paseo en barca entre los juncos esa misma tarde (prometemos que la criatura de la laguna es amistosa). Según interés en el RSVP.",
    "plan.tBoatCta": "Indicar interés en el RSVP →",
    "plan.t1900Title": "Elixir de Orxata",
    "plan.t1900Desc": "¿Has probado la orxata? Parada refrescante con nuestra pócima valenciana más tradicional antes de que caiga la noche.",
    "plan.t2100Title": "Resopón nocturno",
    "plan.t2100Desc": "Un bocado reparador para recargar fuerzas antes del último conjuro en la pista.",
    "plan.t2215Title": "Regreso antes de medianoche",
    "plan.t2215Desc": "Cerramos las puertas de la barraca y emprendemos la vuelta a Valencia antes de que los carruajes vuelvan a ser calabazas.",
    "status.personalHelp": "Estamos aquí",
    "status.confirmed": "Confirmado",
    "status.line24": "Línea 24",
    "status.rsvpCheck": "Consulta en RSVP",
    "location.title": "La Mansión",
    "location.address": "Carretera del Palmar, 11 · Poblados del Sur · 46012 València",
    "location.lore": "Enclavada entre agua, palmeras y cañaverales de El Palmar: nuestra particular Mansión Addams a orillas de la Albufera.",
    "location.btnVenue": "Abrir en Google Maps",
    "location.photoCaption": "Barraca Fang i Pallús · El Palmar bajo la luna",
    "photos.altHero": "Barraca Fang i Pallús bajo la luna llena rodeada de calabazas iluminadas, un gato negro y monstruos victorianos junto a la verja",
    "photos.altCouple": "Kasia y Santiago vestidos de negro gótico caminando de la mano entre calabazas encendidas hacia la luna llena sobre la Albufera",
    "photos.altBarraca": "Barraca Fang i Pallús iluminada por la luna creciente con calabazas talladas, faroles de hierro y un gato negro en El Palmar",
    "photos.altGarden": "Jardín nocturno de césped con mesas iluminadas por candelabros, calabazas talladas y una criatura amistosa asomando en la Albufera",
    "gettingThere.title": "Cómo llegar entre la bruma",
    "gettingThere.intro": "Tres rutas seguras para alcanzar la Barraca Fang i Pallús sin perderse en el pantano.",
    "gettingThere.expandHint": "Pulsa en cada opción para desplegar el pergamino.",
    "gettingThere.open": "Ver detalles",
    "gettingThere.close": "Ocultar",
    "gettingThere.carTag": "01 · CARRUAJE PROPIO",
    "gettingThere.carTitle": "En tu propio vehículo",
    "gettingThere.carBody": "Puedes aparcar tu coche (o coche fúnebre) en el pin del parking situado a escasos metros andando de la Barraca Fang i Pallús - Club Alcatí.",
    "gettingThere.carCoords": "Coordenadas del parking: 39.314592, -0.317937",
    "gettingThere.btnParking": "Abrir Parking en Maps →",
    "gettingThere.btnWalk": "Ruta a pie hasta la barraca →",
    "gettingThere.emtTitle": "Autobús público EMT",
    "gettingThere.emtBody": "La línea 24 de la EMT de Valencia llega hasta El Palmar y os deja a unos 400 metros andando de la barraca.",
    "gettingThere.emtNote": "Y para el regreso, nadie se queda atrapado en la niebla: al final de la velada organizaremos huecos en coches o compartiremos taxis para volver juntos a Valencia.",
    "gettingThere.busTitle": "Autobús organizado",
    "gettingThere.busBody": "Estamos valorando fletar un autobús ida y vuelta desde Valencia (regreso a las 22:15 h). Indícanos en el formulario si subirías a bordo.",
    "gettingThere.busNote": "Punto de recogida y hora de salida: por confirmar.",
    "gettingThere.btnRsvp": "Indicar en el RSVP →",
    "dress.title": "Etiqueta y consejos",
    "dress.photoCaption": "Césped embrujado y sombra junto a la Albufera",
    "dress.styleLabel": "Etiqueta sugerida",
    "dress.styleValue": "Smart-casual · Toque Addams",
    "dress.body": "El negro luto victoriano siempre favorece, pero a finales de junio en Valencia hace calor incluso para los vampiros. El jardín tiene césped, así que venid cómodos, con tejidos frescos y calzado plano o zapatillas (evitar tacones finos que se claven en la tierra).",
    "dress.tip1": "Negro Addams opcional · Tejidos frescos",
    "dress.tip2": "Calzado cómodo para césped",
    "dress.tip3": "Sin tacones finos",
    "moreInfo.title": "Secretos y más información",
    "moreInfo.giftsTag": "02 · OFRENDAS",
    "moreInfo.photosTag": "03 · DAGUERROTIPOS",
    "travel.stayTag": "01 · REFUGIO",
    "travel.stayTitle": "Alojamiento",
    "travel.stayBody": "Para quienes viajáis desde tierras lejanas (con o sin ataúd de viaje), queremos que vuestra estancia en Valencia sea comodísima. Escribidnos personalmente y os recomendaremos los mejores rincones y ubicaciones.",
    "travel.stayNote": "Contadnos vuestras fechas y preferencias por WhatsApp y os ayudaremos con mucho cariño.",
    "gifts.title": "Regalos",
    "gifts.body": "No necesitamos reliquias ni cofres de oro: vuestra presencia es el mejor conjuro. Lo único que deseamos es celebrar nuestra boda y estos 20 años juntos con vosotros.",
    "photos.title": "Fotos del día",
    "photos.body": "Crearemos un álbum compartido en Google Fotos para reunir todos los retratos, brindis y apariciones espectrales de la velada.",
    "photos.note": "Enlace y código QR al álbum: lo compartiremos antes del evento.",
    "rsvp.title": "Sella tu asistencia",
    "rsvp.intro": "Por favor, firma este pergamino para ayudarnos a preparar los arroces, pócimas y transporte.",
    "rsvp.sideNote": "Te llevará menos de un minuto. Esta edición Halloween funciona en modo demostración interactivo (no altera la hoja oficial de invitados).",
    "rsvp.nameLabel": "Nombre y apellidos *",
    "rsvp.namePlaceholder": "Ej. Morticia García",
    "rsvp.emailLabel": "Correo electrónico *",
    "rsvp.emailPlaceholder": "nombre@mansion.com",
    "rsvp.emailHint": "Solo lo usaremos para enviaros mensajes importantes por lechuza (o correo).",
    "rsvp.attendingLegend": "¿Acudirás a nuestra velada? *",
    "rsvp.attendingYes": "Sí, allí estaré",
    "rsvp.attendingNo": "No podré asistir",
    "rsvp.adultsNote": "Celebración solo para adultos (sin niños).",
    "rsvp.companionLegend": "¿Vienes con acompañante?",
    "rsvp.companionNameLabel": "Nombre del acompañante *",
    "rsvp.companionPlaceholder": "Nombre y apellidos",
    "rsvp.allergiesCheck": "Tengo alguna alergia, intolerancia o alergia al ajo (o mi acompañante)",
    "rsvp.allergiesLabel": "Indícanos cuáles",
    "rsvp.busLegend": "¿Utilizarías el autobús organizado desde Valencia?",
    "rsvp.boatLegend": "¿Te apuntarías al paseo en barca por la Albufera esa tarde?",
    "rsvp.submit": "Sellar asistencia",
    "rsvp.errRequired": "Por favor, escribe tu nombre e indícanos si acudirás a la velada.",
    "rsvp.errEmail": "Por favor, indica un correo electrónico válido.",
    "rsvp.errCompanion": "Por favor, indica el nombre de tu acompañante.",
    "rsvp.okDemo": "¡Pergamino sellado con lacre! (Modo demo Halloween: guardado localmente sin modificar vuestra hoja oficial de invitados).",
    "contact.title": "¿Alguna duda desde el más allá?",
    "contact.body": "No hace falta sesión de espiritismo: si tenéis cualquier pregunta, escribidnos directamente por WhatsApp.",
    "footer.text": "Kasia & Santiago · Edición Halloween & Familia Addams · 20 Aniversario · 26 de junio de 2027 · El Palmar, Valencia"
  },
  va: {
    "meta.title": "Kasia & Santiago — Vetlada Macabra · Boda & 20 Aniversari · 26 de juny de 2027",
    "common.yes": "Sí",
    "common.no": "No",
    "nav.home": "Inici",
    "nav.plan": "Pla de la vetlada",
    "nav.location": "La Mansió",
    "nav.dress": "Etiqueta",
    "nav.moreInfo": "Més info",
    "nav.rsvp": "Assistència",
    "nav.menu": "Menú",
    "nav.close": "Tancar",
    "hero.eyebrow": "La nostra boda · 20 aniversari · 2007 – 2027",
    "hero.eyebrowLabel": "La nostra boda · 20 aniversari",
    "hero.subtitle": "26 de juny de 2027 · El Palmar, València",
    "hero.meta": "Vint anys entre ombres mereixen una vetlada deliciosament macabra entre carabasses, monstres educats i els arrossars de l’Albufera.",
    "hero.ctaRsvp": "Confirmar assistència",
    "hero.ctaPlan": "Vore horari",
    "hero.cardVenue": "Barraca Fang i Pallús · El Palmar, València",
    "hero.cardNote": "Celebració només per a adults · Edició Halloween & Família Addams",
    "hero.countdownTitle": "Compte arrere per a la vetlada",
    "countdown.days": "dies",
    "countdown.hours": "hores",
    "countdown.mins": "min",
    "countdown.secs": "seg",
    "thing.snap1": "Xas, xas!",
    "thing.snap2": "Lurch porta els arrossos!",
    "thing.snap3": "Benvinguts, mortals!",
    "marquee.line": "VETLADA MACABRA · 20 ANIVERSARI · VALÈNCIA ↔ WARSZAWA · BARRACA FANG I PALLÚS · CARABASSES · ARROSSOS I PÒCIMES · BALL DE MONSTRES · ORXATA · 26 JUNY 2027 ·\u00A0",
    "welcome.title": "Benvinguts a la Mansió",
    "welcome.body": "Vint anys després d'unir els nostres destins entre València i Varsòvia, obrim les reixes de l'Albufera per a celebrar-ho amb un toc deliciosament sinistre: boda, arrossos, bona música i una reunió de criatures encantadores —és a dir, la nostra família i amics.",
    "welcome.host1": "Rates penades d'etiqueta",
    "welcome.host2": "Cavallers esquelet",
    "welcome.host3": "Carabasses de l'Albufera",
    "welcome.adultsTag": "Decret de la Mansió",
    "welcome.adultsTitle": "Esdeveniment només per a adults:",
    "welcome.adultsBody": "Adorem els xicotets monstres, però per logística de l'espai esta vetlada és exclusivament per a adults (sense xiquets).",
    "plan.title": "Pla de la vetlada",
    "plan.intro": "Dissabte, 26 de juny de 2027 · De 12:00 h a 22:15 h a la Barraca Fang i Pallús.",
    "plan.nowViewing": "Ritual actual",
    "plan.engravingCaption": "«Puntualitat cadavèrica recomanada»",
    "plan.t1200Title": "Obertura de les reixes",
    "plan.t1200Desc": "Arribada i recepció de convidats a la Barraca Fang i Pallús (el nostre majordom Lurch vigilarà l'entrada).",
    "plan.t1230Title": "Invocació de benvinguda",
    "plan.t1230Desc": "Ens reunim tots per a celebrar la nostra unió: compartiran unes paraules alguns amics i nosaltres mateixos.",
    "plan.t1330Title": "Còctel d'arrossos i pòcimes",
    "plan.t1330Desc": "Banquet en format còctel amb degustació d'arrossos valencians dignes del millor aquelarre gastronòmic.",
    "plan.t1500Title": "Ball dels monstres",
    "plan.t1500Desc": "Comença el tardeo amb música, ball i algun pas de tango a l'estil Gómez i Morticia.",
    "plan.tBoatTime": "Vesprada",
    "plan.tBoatTitle": "Travessia en barca per l'Albufera",
    "plan.tBoatDesc": "Estem valorant organitzar un passeig en barca entre els joncs eixa mateixa vesprada (prometem que la criatura de la llacuna és amistosa). Segons interés en el RSVP.",
    "plan.tBoatCta": "Indicar interés en el RSVP →",
    "plan.t1900Title": "Elixir d'Orxata",
    "plan.t1900Desc": "Has provat l'orxata? Parada refrescant amb la nostra pòcima valenciana més tradicional abans que caiga la nit.",
    "plan.t2100Title": "Ressopó nocturn",
    "plan.t2100Desc": "Un mos reparador per a recarregar forces abans de l'últim conjur a la pista.",
    "plan.t2215Title": "Tornada abans de mitjanit",
    "plan.t2215Desc": "Tanquem les portes de la barraca i emprenem la tornada a València abans que els carruatges tornen a ser carabasses.",
    "status.personalHelp": "Estem ací",
    "status.confirmed": "Confirmat",
    "status.line24": "Línia 24",
    "status.rsvpCheck": "Consulta en RSVP",
    "location.title": "La Mansió",
    "location.address": "Carretera del Palmar, 11 · Poblados del Sur · 46012 València",
    "location.lore": "Enclavada entre aigua, palmeres i canyars del Palmar: la nostra particular Mansió Addams a la vora de l'Albufera.",
    "location.btnVenue": "Obrir en Google Maps",
    "location.photoCaption": "Barraca Fang i Pallús · El Palmar sota la lluna",
    "photos.altHero": "Barraca Fang i Pallús sota la lluna plena envoltada de carabasses il·luminades, un gat negre i monstres victorians",
    "photos.altCouple": "Kasia i Santiago vestits de negre gòtic caminant de la mà entre carabasses cap a la lluna plena",
    "photos.altBarraca": "Barraca Fang i Pallús il·luminada per la lluna creixent amb carabasses tallades i un gat negre",
    "photos.altGarden": "Jardí nocturn amb taules il·luminades per canelobres, carabasses i una criatura amistosa a l'Albufera",
    "gettingThere.title": "Com arribar entre la boira",
    "gettingThere.intro": "Tres rutes segures per a arribar a la Barraca Fang i Pallús sense perdre's pel pantà.",
    "gettingThere.expandHint": "Polsa en cada opció per a desplegar el pergamí.",
    "gettingThere.open": "Vore detalls",
    "gettingThere.close": "Ocultar",
    "gettingThere.carTag": "01 · CARRUATGE PROPI",
    "gettingThere.carTitle": "Amb el teu vehicle",
    "gettingThere.carBody": "Pots aparcar el teu cotxe (o cotxe fúnebre) al pin del pàrquing situat a pocs metres caminant de la Barraca Fang i Pallús - Club Alcatí.",
    "gettingThere.carCoords": "Coordenades del pàrquing: 39.314592, -0.317937",
    "gettingThere.btnParking": "Obrir Pàrquing en Maps →",
    "gettingThere.btnWalk": "Ruta a peu fins a la barraca →",
    "gettingThere.emtTitle": "Autobús públic EMT",
    "gettingThere.emtBody": "La línia 24 de l'EMT de València arriba fins al Palmar i us deixa a uns 400 metres caminant de la barraca.",
    "gettingThere.emtNote": "I per a la tornada, ningú es queda atrapat en la boira: al final de la vetlada organitzarem llocs en cotxes o compartirem taxis per a tornar junts a València.",
    "gettingThere.busTitle": "Autobús organitzat",
    "gettingThere.busBody": "Estem valorant organitzar un autobús d'anada i tornada des de València (tornada a les 22:15 h). Indica'ns en el formulari si pujaries a bord.",
    "gettingThere.busNote": "Punt d'eixida i hora: per confirmar.",
    "gettingThere.btnRsvp": "Indicar en el RSVP →",
    "dress.title": "Etiqueta i consells",
    "dress.photoCaption": "Gespa embruixada i ombra vora l'Albufera",
    "dress.styleLabel": "Etiqueta suggerida",
    "dress.styleValue": "Smart-casual · Toc Addams",
    "dress.body": "El negre dol victorià sempre afavorix, però a finals de juny a València fa calor fins i tot per als vampirs. El jardí té gespa, així que vingueu còmodes, amb teixits frescos i calçat pla o sabatilles (evitar talons fins).",
    "dress.tip1": "Negre Addams opcional · Teixits frescos",
    "dress.tip2": "Calçat còmode per a gespa",
    "dress.tip3": "Sense talons fins",
    "moreInfo.title": "Secrets i més informació",
    "moreInfo.giftsTag": "02 · OFRENES",
    "moreInfo.photosTag": "03 · DAGUERROTIPS",
    "travel.stayTag": "01 · REFUGI",
    "travel.stayTitle": "Allotjament",
    "travel.stayBody": "Per als qui viatgeu des de terres llunyanes (amb taüt de viatge o sense), volem que la vostra estada a València siga comodíssima. Escriviu-nos personalment i us recomanarem els millors racons.",
    "travel.stayNote": "Compteu-nos les vostres dates i preferències per WhatsApp i us ajudarem amb molt d'afecte.",
    "gifts.title": "Regals",
    "gifts.body": "No necessitem relíquies ni cofres d'or: la vostra presència és el millor conjur. L'únic que desitgem és celebrar la nostra boda i estos 20 anys junts amb vosaltres.",
    "photos.title": "Fotos del dia",
    "photos.body": "Crearem un àlbum compartit en Google Fotos per a reunir tots els retrats, brindis i aparicions espectrals de la vetlada.",
    "photos.note": "Enllaç i codi QR a l'àlbum: el compartirem abans de l'esdeveniment.",
    "rsvp.title": "Segella la teua assistència",
    "rsvp.intro": "Per favor, firma este pergamí per a ajudar-nos a preparar els arrossos, pòcimes i transport.",
    "rsvp.sideNote": "Et costarà menys d'un minut. Esta edició Halloween funciona en mode demostració interactiu (no altera el full oficial de convidats).",
    "rsvp.nameLabel": "Nom i cognoms *",
    "rsvp.namePlaceholder": "Ex. Morticia García",
    "rsvp.emailLabel": "Correu electrònic *",
    "rsvp.emailPlaceholder": "nom@mansio.com",
    "rsvp.emailHint": "Només l'usarem per a enviar-vos missatges importants per òliba (o correu).",
    "rsvp.attendingLegend": "Acudiràs a la nostra vetlada? *",
    "rsvp.attendingYes": "Sí, allí estaré",
    "rsvp.attendingNo": "No podré assistir",
    "rsvp.adultsNote": "Celebració només per a adults (sense xiquets).",
    "rsvp.companionLegend": "Vens amb acompanyant?",
    "rsvp.companionNameLabel": "Nom de l'acompanyant *",
    "rsvp.companionPlaceholder": "Nom i cognoms",
    "rsvp.allergiesCheck": "Tinc alguna al·lèrgia, intolerància o al·lèrgia a l'all (o el meu acompanyant)",
    "rsvp.allergiesLabel": "Indica'ns quines",
    "rsvp.busLegend": "Utilitzaries l'autobús organitzat des de València?",
    "rsvp.boatLegend": "T'apuntaries al passeig en barca per l'Albufera eixa vesprada?",
    "rsvp.submit": "Segellar assistència",
    "rsvp.errRequired": "Per favor, escriu el teu nom i indica'ns si vindràs a la vetlada.",
    "rsvp.errEmail": "Per favor, indica un correu electrònic vàlid.",
    "rsvp.errCompanion": "Per favor, indica el nom del teu acompanyant.",
    "rsvp.okDemo": "Pergamí segellat amb lacre! (Mode demo Halloween: guardat localment sense modificar el full oficial de convidats).",
    "contact.title": "Algun dubte des del més enllà?",
    "contact.body": "No cal sessió d'espiritisme: si teniu qualsevol pregunta, escriviu-nos directament per WhatsApp.",
    "footer.text": "Kasia & Santiago · Edició Halloween & Família Addams · 20 Aniversari · 26 de juny de 2027 · El Palmar, València"
  },
  pl: {
    "meta.title": "Kasia & Santiago — Mroczny Wieczór · Ślub & 20. Rocznica · 26 czerwca 2027",
    "common.yes": "Tak",
    "common.no": "Nie",
    "nav.home": "Start",
    "nav.plan": "Plan wieczoru",
    "nav.location": "Posiadłość",
    "nav.dress": "Dress code",
    "nav.moreInfo": "Więcej",
    "nav.rsvp": "Potwierdzenie",
    "nav.menu": "Menu",
    "nav.close": "Zamknij",
    "hero.eyebrow": "Nasz ślub · 20. rocznica · 2007 – 2027",
    "hero.eyebrowLabel": "Nasz ślub · 20. rocznica",
    "hero.subtitle": "26 czerwca 2027 · El Palmar, Walencja",
    "hero.meta": "Dwadzieścia lat w cieniu zasługuje na cudownie makabryczny wieczór wśród dyń, dystyngowanych potworów i pól ryżowych Albufery.",
    "hero.ctaRsvp": "Potwierdź obecność",
    "hero.ctaPlan": "Zobacz plan",
    "hero.cardVenue": "Barraca Fang i Pallús · El Palmar, Walencja",
    "hero.cardNote": "Wydarzenie tylko dla dorosłych · Edycja Halloween & Rodzina Addamsów",
    "hero.countdownTitle": "Odliczanie do wieczoru",
    "countdown.days": "dni",
    "countdown.hours": "godz",
    "countdown.mins": "min",
    "countdown.secs": "sek",
    "thing.snap1": "Pstryk, pstryk!",
    "thing.snap2": "Lurch podaje ryż!",
    "thing.snap3": "Witajcie, śmiertelnicy!",
    "marquee.line": "MROCZNY WIECZÓR · 20. ROCZNICA · VALÈNCIA ↔ WARSZAWA · BARRACA FANG I PALLÚS · DYNIE · RYŻE I ELIKSIRY · BAL POTWORÓW · HORCHATA · 26 CZERWCA 2027 ·\u00A0",
    "welcome.title": "Witajcie w Posiadłości",
    "welcome.body": "Dwadzieścia lat po połączeniu naszych losów między Walencją a Warszawą otwieramy bramy Albufery na cudownie mroczne świętowanie: ślub, walenckie ryże, świetna muzyka i zlot uroczych stworzeń — czyli naszej rodziny i przyjaciół.",
    "welcome.host1": "Nietoperze we frakach",
    "welcome.host2": "Szkielety dżentelmeni",
    "welcome.host3": "Dynie znad Albufery",
    "welcome.adultsTag": "Dekret Posiadłości",
    "welcome.adultsTitle": "Wydarzenie tylko dla dorosłych:",
    "welcome.adultsBody": "Uwielbiamy małe potworki, ale ze względów organizacyjnych to przyjęcie odbywa się wyłącznie dla dorosłych (bez dzieci).",
    "plan.title": "Plan wieczoru",
    "plan.intro": "Sobota, 26 czerwca 2027 · Od 12:00 do 22:15 w Barraca Fang i Pallús.",
    "plan.nowViewing": "Aktualny rytuał",
    "plan.engravingCaption": "«Zalecana grobowa punktualność»",
    "plan.t1200Title": "Otwarcie bram posiadłości",
    "plan.t1200Desc": "Przyjazd i powitanie gości w Barraca Fang i Pallús (nasz kamerdyner Lurch czuwa przy wejściu).",
    "plan.t1230Title": "Powitalna inwokacja",
    "plan.t1230Desc": "Zbieramy się razem, by uczcić nasz związek: kilka słów powiedzą nasi przyjaciele oraz my sami.",
    "plan.t1330Title": "Koktajl ryżów i eliksirów",
    "plan.t1330Desc": "Poczęstunek koktajlowy z degustacją walenckich dań z ryżu godnych najlepszego kulinarnego sabatu.",
    "plan.t1500Title": "Bal potworów",
    "plan.t1500Desc": "Rozpoczynamy popołudniową zabawę z muzyką, tańcami i odrobiną tanga w stylu Gomeza i Morticii.",
    "plan.tBoatTime": "Popołudnie",
    "plan.tBoatTitle": "Rejs łódką po mglistej Albuferze",
    "plan.tBoatDesc": "Rozważamy rejs łódką wśród trzcin tego samego popołudnia (obiecujemy, że potwór z laguny jest przyjazny). Zależnie od zgłoszeń w RSVP.",
    "plan.tBoatCta": "Zaznacz zainteresowanie w RSVP →",
    "plan.t1900Title": "Eliksir z Orxaty",
    "plan.t1900Desc": "Próbowałeś kiedyś orxaty? Orzeźwiająca przerwa z tradycyjną walencką miksturą przed zmrokiem.",
    "plan.t2100Title": "Nocna przekąska (Resopón)",
    "plan.t2100Desc": "Coś pysznego na regenerację sił przed ostatnim tańcem na parkiecie.",
    "plan.t2215Title": "Powrót przed północą",
    "plan.t2215Desc": "Zamykamy bramy barraki i wracamy do Walencji, zanim karoce zamienią się z powrotem w dynie.",
    "status.personalHelp": "Jesteśmy dla Was",
    "status.confirmed": "Potwierdzone",
    "status.line24": "Linia 24",
    "status.rsvpCheck": "Pytanie w RSVP",
    "location.title": "Posiadłość",
    "location.address": "Carretera del Palmar, 11 · Poblados del Sur · 46012 Walencja",
    "location.lore": "Ukryta wśród wody, palm i trzcin El Palmar: nasza własna Posiadłość Addamsów nad brzegiem Albufery.",
    "location.btnVenue": "Otwórz w Google Maps",
    "location.photoCaption": "Barraca Fang i Pallús · El Palmar w blasku księżyca",
    "photos.altHero": "Barraca Fang i Pallús w świetle pełni księżyca otoczona dyniami, czarnym kotem i wiktoriańskimi potworami",
    "photos.altCouple": "Kasia i Santiago w gotyckiej czerni idący za rękę wśród dyń ku pełni księżyca",
    "photos.altBarraca": "Barraca Fang i Pallús w nocy ze świecącymi dyniami, latarniami i czarnym kotem",
    "photos.altGarden": "Nocny ogród ze świecznikami na stołach, dyniami i przyjaznym potworem z laguny",
    "gettingThere.title": "Jak dotrzeć przez mgłę",
    "gettingThere.intro": "Trzy sprawdzone szlaki do Barraca Fang i Pallús bez błądzenia po bagnach.",
    "gettingThere.expandHint": "Kliknij opcję, aby rozwinąć pergamin.",
    "gettingThere.open": "Szczegóły",
    "gettingThere.close": "Zwiń",
    "gettingThere.carTag": "01 · WŁASNA KAROCA",
    "gettingThere.carTitle": "Własnym samochodem",
    "gettingThere.carBody": "Możecie zaparkować samochód (lub karawan) na wyznaczonym parkingu kilka kroków pieszo od Barraca Fang i Pallús - Club Alcatí.",
    "gettingThere.carCoords": "Współrzędne parkingu: 39.314592, -0.317937",
    "gettingThere.btnParking": "Otwórz Parking w Maps →",
    "gettingThere.btnWalk": "Trasa pieszo do barraki →",
    "gettingThere.emtTitle": "Autobus miejski EMT",
    "gettingThere.emtBody": "Linia 24 autobusu EMT z Walencji dojeżdża do El Palmar i zatrzymuje się ok. 400 metrów pieszo od barraki.",
    "gettingThere.emtNote": "O powrót nie martwcie się — nikogo nie zostawimy we mgle: podzielimy się miejscami w autach lub wspólnymi taksówkami do Walencji.",
    "gettingThere.busTitle": "Zorganizowany autobus",
    "gettingThere.busBody": "Rozważamy zorganizowanie autobusu z Walencji i z powrotem (powrót o 22:15). Daj nam znać w formularzu, czy wsiądziesz na pokład.",
    "gettingThere.busNote": "Miejsce i godzina wyjazdu: do potwierdzenia.",
    "gettingThere.btnRsvp": "Zaznacz w RSVP →",
    "dress.title": "Dress code i wskazówki",
    "dress.photoCaption": "Zaczarowany trawnik i cień drzew nad Albuferą",
    "dress.styleLabel": "Sugerowany styl",
    "dress.styleValue": "Smart-casual · Akcent Addamsów",
    "dress.body": "Wiktoriańska czerń zawsze zachwyca, ale pod koniec czerwca w Walencji jest gorąco nawet dla wampirów. Na miejscu jest trawa, więc ubierzcie się lekko i wygodnie oraz załóżcie płaskie buty lub sneakersy (bez cienkich szpilek).",
    "dress.tip1": "Czerń Addamsów opcjonalnie · Przewiewne tkaniny",
    "dress.tip2": "Wygodne buty na trawę",
    "dress.tip3": "Bez cienkich szpilek",
    "moreInfo.title": "Sekrety i więcej informacji",
    "moreInfo.giftsTag": "02 · DARY",
    "moreInfo.photosTag": "03 · DAGEROTYPY",
    "travel.stayTag": "01 · KRYPTA / NOCLEG",
    "travel.stayTitle": "Nocleg",
    "travel.stayBody": "Dla wszystkich przybywających z dalekich krain (z trumną podróżną lub bez) chcemy, by pobyt w Walencji był wyjątkowy. Napiszcie do nas — polecimy najlepsze lokalizacje.",
    "travel.stayNote": "Dajcie znać na WhatsApp o terminach i preferencjach, a chętnie pomożemy.",
    "gifts.title": "Prezenty",
    "gifts.body": "Nie potrzebujemy relikwii ani skrzyń złota: Wasza obecność to najpiękniejsze zaklęcie. Chcemy po prostu świętować nasz ślub i 20 wspólnych lat z Wami.",
    "photos.title": "Zdjęcia z wieczoru",
    "photos.body": "Utworzymy wspólny album w Zdjęciach Google, aby zebrać wszystkie portrety, toasty i zjawiskowe ujęcia tego dnia.",
    "photos.note": "Link i kod QR do albumu: udostępnimy przed wydarzeniem.",
    "rsvp.title": "Przypieczętuj obecność",
    "rsvp.intro": "Podpisz proszę ten pergamin, aby pomóc nam zaplanować ryże, eliksiry i transport.",
    "rsvp.sideNote": "Zajmie to mniej niż minutę. Ta edycja Halloween działa w bezpiecznym trybie demo (nie zmienia oficjalnej listy gości).",
    "rsvp.nameLabel": "Imię i nazwisko *",
    "rsvp.namePlaceholder": "Np. Morticia Kowalska",
    "rsvp.emailLabel": "Adres e-mail *",
    "rsvp.emailPlaceholder": "imie@posiadlosc.com",
    "rsvp.emailHint": "Użyjemy go wyłącznie do przesłania ważnych wieści sową (lub mailem).",
    "rsvp.attendingLegend": "Czy przybędziesz na nasz wieczór? *",
    "rsvp.attendingYes": "Tak, będę",
    "rsvp.attendingNo": "Nie mogę przyjechać",
    "rsvp.adultsNote": "Wydarzenie tylko dla dorosłych (bez dzieci).",
    "rsvp.companionLegend": "Czy przyjdziesz z osobą towarzyszącą?",
    "rsvp.companionNameLabel": "Imię i nazwisko osoby towarzyszącej *",
    "rsvp.companionPlaceholder": "Imię i nazwisko",
    "rsvp.allergiesCheck": "Mam alergię, nietolerancję lub uczulenie na czosnek (ja lub osoba towarzysząca)",
    "rsvp.allergiesLabel": "Napisz jakie",
    "rsvp.busLegend": "Czy skorzystasz z autobusu z Walencji?",
    "rsvp.boatLegend": "Czy masz ochotę na popołudniowy rejs łódką po Albuferze?",
    "rsvp.submit": "Przypieczętuj odpowiedź",
    "rsvp.errRequired": "Podaj proszę imię i nazwisko oraz zaznacz, czy będziesz.",
    "rsvp.errEmail": "Podaj proszę poprawny adres e-mail.",
    "rsvp.errCompanion": "Podaj proszę imię i nazwisko osoby towarzyszącej.",
    "rsvp.okDemo": "Pergamin przypieczętowany lakiem! (Tryb demo Halloween: zapisano lokalnie bez zmian w oficjalnym arkuszu gości).",
    "contact.title": "Pytania z zaświatów?",
    "contact.body": "Seans spirytystyczny nie jest potrzebny: w razie jakichkolwiek pytań napiszcie do nas na WhatsApp.",
    "footer.text": "Kasia & Santiago · Edycja Halloween & Rodzina Addamsów · 20. Rocznica · 26 czerwca 2027 · El Palmar, Walencja"
  }
};

let currentLang = "es";
let activeTimelineKey = "plan.t1200Title";
let activeTimelineTimeKey = null;
let updateScrollRevealWords = () => {};
let spawnSparks = () => {};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

function safeStorageGet(key) {
  try {
    return window.localStorage ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeStorageSet(key, value) {
  try {
    if (window.localStorage) window.localStorage.setItem(key, value);
  } catch {
    // Ignorar en entornos sandboxed
  }
}

function detectBrowserLanguage() {
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];

  for (const raw of candidates) {
    const code = String(raw).toLowerCase();
    if (code.startsWith("pl")) return "pl";
    if (code.startsWith("ca") || code.startsWith("va")) return "va";
    if (code.startsWith("es")) return "es";
  }
  return "es";
}

function prepareScrollRevealText(el) {
  if (!el) return;
  const text = (el.textContent || "").trim();
  if (!text) return;
  if (prefersReducedMotion) {
    el.textContent = text;
    return;
  }
  const words = text.split(/\s+/);
  el.innerHTML = words.map((word) => `<span class="sr-word">${word}</span>`).join(" ");
  updateScrollRevealWords();
}

function applyLanguage(lang, persist = true) {
  currentLang = TRANSLATIONS[lang] ? lang : "es";
  const dict = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang === "va" ? "ca" : currentLang;

  if (dict["meta.title"]) {
    document.title = dict["meta.title"];
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) el.setAttribute("placeholder", dict[key]);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const key = el.getAttribute("data-i18n-alt");
    if (dict[key]) el.setAttribute("alt", dict[key]);
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const isActive = btn.dataset.lang === currentLang;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  });

  // Sincronizar etiquetas de acordeones abiertos/cerrados
  document.querySelectorAll("[data-accordion-item]").forEach((card) => {
    const label = card.querySelector("[data-accordion-label]");
    if (!label) return;
    const isOpen = card.classList.contains("is-open");
    label.textContent = isOpen ? dict["gettingThere.close"] : dict["gettingThere.open"];
  });

  // Actualizar título del momento activo del cronograma
  const activeTitleEl = document.getElementById("active-moment-title");
  if (activeTitleEl && dict[activeTimelineKey]) {
    activeTitleEl.textContent = dict[activeTimelineKey];
  }
  const activeTimeEl = document.getElementById("active-moment-time");
  if (activeTimeEl && activeTimelineTimeKey && dict[activeTimelineTimeKey]) {
    activeTimeEl.textContent = dict[activeTimelineTimeKey];
  }

  // Re-preparar texto de bienvenida palabra a palabra
  prepareScrollRevealText(document.getElementById("welcome-statement"));

  if (persist) {
    safeStorageSet("boda_halloween_lang", currentLang);
  }
}

/* ==========================================================================
   1. CANVAS NOCTURNO: ASCUAS DE CALABAZA Y MURCIÉLAGOS VICTORIANOS
   ========================================================================== */
function initNightCanvas() {
  const canvas = document.getElementById("night-canvas");
  if (!canvas || prefersReducedMotion) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let dpr = 1;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resize();
  window.addEventListener("resize", resize);

  // Partículas cálidas tipo ascuas de vela / calabaza
  const emberCount = width < 768 ? 22 : 42;
  const embers = Array.from({ length: emberCount }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 0.9 + Math.random() * 2.1,
    vx: (Math.random() - 0.5) * 0.28,
    vy: -0.18 - Math.random() * 0.36,
    phase: Math.random() * Math.PI * 2,
    hue: Math.random() > 0.35 ? "242, 181, 90" : "217, 107, 39"
  }));

  // Chispas interactivas (al hacer clic en Cosa, la calabaza o al sellar RSVP)
  const sparks = [];
  spawnSparks = (clientX, clientY, count = 24) => {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 3.4;
      sparks.push({
        x: clientX,
        y: clientY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: 1.3 + Math.random() * 2.2,
        life: 1,
        decay: 0.018 + Math.random() * 0.018,
        hue: Math.random() > 0.4 ? "242, 181, 90" : "217, 107, 39"
      });
    }
  };

  // Pequeños murciélagos que planean sutilmente por la parte superior
  const bats = Array.from({ length: 4 }, (_, i) => ({
    x: (width / 4) * i + Math.random() * 120,
    y: 70 + Math.random() * Math.min(height * 0.45, 320),
    vx: (0.45 + Math.random() * 0.45) * (i % 2 === 0 ? 1 : -1),
    wingPhase: Math.random() * Math.PI * 2,
    scale: 0.55 + Math.random() * 0.45
  }));

  function drawBat(b, t) {
    const flap = Math.sin(t * 0.008 + b.wingPhase) * 6;
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(b.scale * (b.vx < 0 ? -1 : 1), b.scale);
    ctx.fillStyle = "rgba(184, 149, 82, 0.24)";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-8, -10 + flap, -18, -2 + flap);
    ctx.quadraticCurveTo(-11, 2, -6, 6);
    ctx.quadraticCurveTo(-2, 2, 0, 5);
    ctx.quadraticCurveTo(2, 2, 6, 6);
    ctx.quadraticCurveTo(11, 2, 18, -2 + flap);
    ctx.quadraticCurveTo(8, -10 + flap, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  function frame(t) {
    ctx.clearRect(0, 0, width, height);

    for (const e of embers) {
      e.x += e.vx + Math.sin(t * 0.001 + e.phase) * 0.14;
      e.y += e.vy;

      if (e.y < -12) {
        e.y = height + 12;
        e.x = Math.random() * width;
      }
      if (e.x < -12) e.x = width + 12;
      if (e.x > width + 12) e.x = -12;

      const alpha = 0.16 + 0.34 * (0.5 + 0.5 * Math.sin(t * 0.003 + e.phase));
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${e.hue}, ${alpha.toFixed(3)})`;
      ctx.fill();
    }

    for (const b of bats) {
      b.x += b.vx;
      b.y += Math.sin(t * 0.0018 + b.wingPhase) * 0.28;
      if (b.x > width + 60) b.x = -60;
      if (b.x < -60) b.x = width + 60;
      drawBat(b, t);
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.05;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * s.life, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.hue}, ${(s.life * 0.85).toFixed(3)})`;
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}

/* ==========================================================================
   2. EASTER EGGS DE LA FAMILIA ADDAMS ("COSA" Y LA CALABAZA ENCANTADA)
   ========================================================================== */
function initAddamsEasterEggs() {
  const thingBtn = document.getElementById("thing-btn");
  const thingBubble = document.getElementById("thing-bubble");
  const pumpkinBtn = document.getElementById("hero-pumpkin-btn");

  let snapCount = 0;
  let snapTimeout = null;

  if (thingBtn && thingBubble) {
    thingBtn.addEventListener("click", () => {
      const dict = TRANSLATIONS[currentLang];
      const keys = ["thing.snap1", "thing.snap2", "thing.snap3"];
      thingBubble.textContent = dict[keys[snapCount % keys.length]];
      snapCount += 1;

      thingBtn.classList.remove("is-snapping");
      void thingBtn.offsetWidth;
      thingBtn.classList.add("is-snapping");

      const rect = thingBtn.getBoundingClientRect();
      spawnSparks(rect.left + rect.width * 0.5, rect.top + rect.height * 0.35, 22);

      clearTimeout(snapTimeout);
      snapTimeout = setTimeout(() => {
        thingBtn.classList.remove("is-snapping");
      }, 1500);
    });
  }

  if (pumpkinBtn) {
    pumpkinBtn.addEventListener("click", () => {
      const rect = pumpkinBtn.getBoundingClientRect();
      spawnSparks(rect.left + rect.width * 0.5, rect.top + rect.height * 0.4, 30);
    });
  }
}

/* ==========================================================================
   3. CINTA CINÉTICA LIGADA AL SCROLL
   ========================================================================== */
function initVelocityMarquee() {
  const track = document.getElementById("velocity-track");
  if (!track || prefersReducedMotion) return;

  let offset = 0;
  let velocity = 0;
  let lastScrollY = window.scrollY;

  window.addEventListener("scroll", () => {
    const currentY = window.scrollY;
    const delta = currentY - lastScrollY;
    lastScrollY = currentY;
    velocity = Math.max(-14, Math.min(14, velocity + delta * 0.14));
  }, { passive: true });

  function tick() {
    const firstChunk = track.firstElementChild;
    const chunkWidth = firstChunk ? firstChunk.getBoundingClientRect().width : 0;
    if (chunkWidth > 0) {
      offset -= 0.55 + Math.abs(velocity) * 0.35;
      if (Math.abs(offset) >= chunkWidth) {
        offset += chunkWidth;
      }
      track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
    }
    velocity *= 0.92;
    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);
}

/* ==========================================================================
   4. ORQUESTADOR DE SCROLL (BARRA, TIMELINE CON VELAS Y PALABRAS)
   ========================================================================== */
function initScrollOrchestrator() {
  const progressBar = document.getElementById("reading-progress");
  const header = document.getElementById("site-header");
  const railFill = document.getElementById("timeline-rail-fill");
  const timelineList = document.getElementById("schedule-timeline");
  const timelineItems = timelineList ? Array.from(timelineList.querySelectorAll(".timeline-item")) : [];
  const activeTimeEl = document.getElementById("active-moment-time");
  const activeTitleEl = document.getElementById("active-moment-title");
  const welcomeEl = document.getElementById("welcome-statement");

  updateScrollRevealWords = () => {
    if (!welcomeEl || prefersReducedMotion) return;
    const words = welcomeEl.querySelectorAll(".sr-word");
    if (!words.length) return;
    const rect = welcomeEl.getBoundingClientRect();
    const vh = window.innerHeight;
    const start = vh * 0.92;
    const end = vh * 0.34;
    const progress = Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
    const litCount = Math.ceil(progress * words.length);
    words.forEach((w, idx) => {
      w.classList.toggle("is-lit", idx < litCount);
    });
  };

  function updateOnScroll() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (progressBar) {
      progressBar.style.width = `${Math.min(100, (scrollY / maxScroll) * 100).toFixed(2)}%`;
    }
    if (header) {
      header.classList.toggle("is-scrolled", scrollY > 24);
    }

    if (scrollY < 220) {
      document.querySelectorAll(".nav-link.is-current").forEach((link) => {
        link.classList.remove("is-current");
      });
    }

    updateScrollRevealWords();

    if (timelineList && timelineItems.length && railFill) {
      const rect = timelineList.getBoundingClientRect();
      const triggerY = window.innerHeight * 0.48;
      const pct = Math.max(0, Math.min(100, ((triggerY - rect.top) / Math.max(1, rect.height)) * 100));
      railFill.style.height = `${pct.toFixed(1)}%`;

      let currentIdx = 0;
      timelineItems.forEach((item, idx) => {
        const itemRect = item.getBoundingClientRect();
        const isPast = itemRect.top <= triggerY;
        item.classList.toggle("is-lit", isPast);
        if (isPast) currentIdx = idx;
      });

      timelineItems.forEach((item, idx) => {
        item.classList.toggle("is-active", idx === currentIdx);
      });

      const currentItem = timelineItems[currentIdx];
      if (currentItem) {
        const dict = TRANSLATIONS[currentLang];
        activeTimelineKey = currentItem.dataset.titleKey || activeTimelineKey;
        activeTimelineTimeKey = currentItem.dataset.timeKey || null;
        if (activeTimeEl) {
          activeTimeEl.textContent = activeTimelineTimeKey && dict[activeTimelineTimeKey]
            ? dict[activeTimelineTimeKey]
            : (currentItem.dataset.time || "");
        }
        if (activeTitleEl && dict[activeTimelineKey]) {
          activeTitleEl.textContent = dict[activeTimelineKey];
        }
      }
    }
  }

  let ticking = false;
  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateOnScroll();
      ticking = false;
    });
  }, { passive: true });

  window.addEventListener("resize", updateOnScroll);
  updateOnScroll();
}

/* ==========================================================================
   5. TARJETAS 3D Y BOTONES MAGNÉTICOS
   ========================================================================== */
function initTiltedCards() {
  if (!hasFinePointer || prefersReducedMotion) return;
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    const glare = card.querySelector(".tilt-glare");
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotX = (0.5 - y) * 7;
      const rotY = (x - 0.5) * 7;
      card.style.transform = `perspective(900px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
      if (glare) {
        glare.style.opacity = "1";
        glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(242, 181, 90, 0.18), transparent 60%)`;
      }
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      if (glare) glare.style.opacity = "0";
    });
  });
}

function initMagneticButtons() {
  if (!hasFinePointer || prefersReducedMotion) return;
  document.querySelectorAll(".magnet-target").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - rect.left - rect.width / 2) * 0.14;
      const dy = (e.clientY - rect.top - rect.height / 2) * 0.18;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });
    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

/* ==========================================================================
   6. REVEAL, NAVEGACIÓN, CUENTA ATRÁS Y ACORDEONES
   ========================================================================== */
function initReveals() {
  const revealEls = document.querySelectorAll(".reveal-up");
  if (!revealEls.length) return;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
  );

  revealEls.forEach((el) => observer.observe(el));
}

function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  const sections = Array.from(navLinks)
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-current", link.dataset.section === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  const toggleBtn = document.getElementById("menu-toggle");
  const drawer = document.getElementById("mobile-drawer");
  if (!toggleBtn || !drawer) return;

  function setDrawer(open) {
    toggleBtn.setAttribute("aria-expanded", String(open));
    drawer.setAttribute("aria-hidden", String(!open));
    drawer.classList.toggle("is-open", open);
    document.body.classList.toggle("drawer-open", open);
    const label = toggleBtn.querySelector(".menu-toggle-label");
    if (label) {
      const dict = TRANSLATIONS[currentLang];
      label.textContent = open ? dict["nav.close"] : dict["nav.menu"];
    }
  }

  toggleBtn.addEventListener("click", () => {
    setDrawer(toggleBtn.getAttribute("aria-expanded") !== "true");
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setDrawer(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggleBtn.getAttribute("aria-expanded") === "true") {
      setDrawer(false);
    }
  });
}

function initCountdown() {
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");
  if (!daysEl || !hoursEl || !minsEl || !secsEl) return;

  const targetDate = new Date("2027-06-26T12:00:00+02:00").getTime();

  function update() {
    const diff = Math.max(0, targetDate - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days);
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
    secsEl.textContent = String(secs).padStart(2, "0");
  }

  update();
  setInterval(update, 1000);
}

function initAccordions() {
  document.querySelectorAll("[data-accordion-item]").forEach((card) => {
    const trigger = card.querySelector(".accordion-trigger");
    const panel = card.querySelector(".accordion-panel");
    const label = card.querySelector("[data-accordion-label]");
    if (!trigger || !panel) return;

    trigger.addEventListener("click", () => {
      const willOpen = !card.classList.contains("is-open");
      card.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
      panel.hidden = !willOpen;
      if (label) {
        const dict = TRANSLATIONS[currentLang];
        label.textContent = willOpen ? dict["gettingThere.close"] : dict["gettingThere.open"];
      }
    });
  });
}

/* ==========================================================================
   7. FORMULARIO RSVP (MODO DEMO LOCAL — SIN TOCAR GOOGLE SHEETS REAL)
   ========================================================================== */
function initDemoRsvp() {
  const form = document.getElementById("rsvp-form");
  if (!form) return;

  const attendingRadios = document.querySelectorAll('input[name="attending"]');
  const attendingDetails = document.getElementById("attending-details");
  const companionRadios = document.querySelectorAll('input[name="hasCompanion"]');
  const companionGroup = document.getElementById("companion-name-group");
  const companionInput = document.getElementById("companion-name");
  const allergiesCheckbox = document.getElementById("has-allergies");
  const allergiesGroup = document.getElementById("allergies-details-group");
  const allergiesText = document.getElementById("allergies-text");
  const feedback = document.getElementById("rsvp-feedback");
  const waxSeal = document.getElementById("wax-seal");
  const submitBtn = document.getElementById("rsvp-submit");

  function showFeedback(message, type) {
    feedback.textContent = message;
    feedback.classList.remove("hidden", "is-success", "is-error");
    if (type) feedback.classList.add(`is-${type}`);
  }

  attendingRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      const isAttending = radio.value === "si" && radio.checked;
      attendingDetails.classList.toggle("hidden", !isAttending);
    });
  });

  companionRadios.forEach((radio) => {
    radio.addEventListener("change", () => {
      const hasCompanion = radio.value === "si" && radio.checked;
      companionGroup.classList.toggle("hidden", !hasCompanion);
      companionInput.required = hasCompanion;
      if (!hasCompanion) companionInput.value = "";
    });
  });

  allergiesCheckbox.addEventListener("change", () => {
    allergiesGroup.classList.toggle("hidden", !allergiesCheckbox.checked);
    if (!allergiesCheckbox.checked) allergiesText.value = "";
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const data = new FormData(form);
    const name = (data.get("guestName") || "").trim();
    const email = (data.get("guestEmail") || "").trim();
    const attending = data.get("attending");

    if (!name || !attending) {
      showFeedback(dict["rsvp.errRequired"], "error");
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showFeedback(dict["rsvp.errEmail"], "error");
      return;
    }

    if (attending === "si" && data.get("hasCompanion") === "si" && !(data.get("companionName") || "").trim()) {
      showFeedback(dict["rsvp.errCompanion"], "error");
      return;
    }

    const demoPayload = {
      fecha: new Date().toISOString(),
      idioma: currentLang.toUpperCase(),
      nombre: name,
      email,
      asiste: attending,
      acompanante: attending === "si" ? data.get("hasCompanion") : "no",
      nombreAcompanante: attending === "si" ? (data.get("companionName") || "").trim() : "",
      alergias: attending === "si" ? (allergiesCheckbox.checked ? "si" : "no") : "no",
      detalleAlergias: attending === "si" ? (data.get("allergiesText") || "").trim() : "",
      bus: attending === "si" ? (data.get("useBus") || "") : "",
      barca: attending === "si" ? (data.get("boatTrip") || "") : ""
    };

    try {
      const saved = JSON.parse(safeStorageGet("boda_halloween_rsvp_demo") || "[]");
      saved.push(demoPayload);
      safeStorageSet("boda_halloween_rsvp_demo", JSON.stringify(saved));
    } catch {
      // Ignorar si localStorage está bloqueado
    }

    if (waxSeal) {
      waxSeal.classList.remove("is-stamped");
      void waxSeal.offsetWidth;
      waxSeal.classList.add("is-stamped");
    }

    if (submitBtn) {
      const rect = submitBtn.getBoundingClientRect();
      spawnSparks(rect.left + rect.width * 0.5, rect.top + rect.height * 0.5, 36);
    }

    showFeedback(dict["rsvp.okDemo"], "success");
    form.reset();
    companionGroup.classList.add("hidden");
    allergiesGroup.classList.add("hidden");
    attendingDetails.classList.add("hidden");
  });
}

/* ==========================================================================
   INICIALIZACIÓN
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = safeStorageGet("boda_halloween_lang");
  const initialLang = savedLang && TRANSLATIONS[savedLang] ? savedLang : detectBrowserLanguage();
  applyLanguage(initialLang, false);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang, true));
  });

  initNavigation();
  initCountdown();
  initAccordions();
  initReveals();
  initScrollOrchestrator();
  initNightCanvas();
  initAddamsEasterEggs();
  initTiltedCards();
  initMagneticButtons();
  initVelocityMarquee();
  initDemoRsvp();
});
