import type { Guide, Space } from './types';

const SEED_SPACES: Space[] = [
  {
    id: 'sp-olas',
    slug: 'olas-de-chile',
    name: 'Olas de Chile Ecocamp',
    subtitle: {
      fr: 'Alto Punta de Lobos, Pichilemu · 100% solaire · Check-in 15h',
      en: 'Alto Punta de Lobos, Pichilemu · 100% solar · Check-in 3 PM',
      es: 'Alto Punta de Lobos, Pichilemu · 100% solar · Check-in 15:00',
      de: 'Alto Punta de Lobos, Pichilemu · 100% Solar · Check-in 15:00',
    },
    cover_url: '/photos/olas-camp.webp',
    wifi: '',
    whatsapp: '+56954504499',
    phone: '+56954504499',
    maps_url: 'https://www.google.com/maps/search/Olas+de+Chile+Ecocamp+Pichilemu',
  },
  {
    id: 'sp-tilleuls',
    slug: 'maison-des-tilleuls',
    name: 'Maison des Tilleuls',
    subtitle: {
      fr: 'Carnet locataire · Eau, électricité, chauffage & charges',
      en: 'Tenant handbook · Water, power, heating & utilities',
      es: 'Guía del inquilino · Agua, luz, calefacción y gastos',
      de: 'Mieter-Handbuch · Wasser, Strom, Heizung & Nebenkosten',
    },
    cover_url: '/photos/maison-tilleuls.jpg',
    wifi: 'Tilleuls-Fibre-26',
    whatsapp: '+33612345678',
    phone: '+33612345678',
    maps_url: '',
  },
  {
    id: 'sp-aji',
    slug: 'aji-hostal',
    name: 'Ají Hostal',
    subtitle: {
      fr: 'Pisco Night tous les soirs à 20h au patio · Bienvenue !',
      en: 'Pisco Night every night at 8 PM on the patio · Welcome!',
      es: 'Pisco Night todas las noches a las 20h en el patio · ¡Bienvenidos!',
      de: 'Pisco Night jeden Abend um 20 Uhr im Patio · Willkommen!',
    },
    cover_url: '/photos/aji-patio.jpg',
    wifi: 'nx863aji',
    whatsapp: '+56997730674',
    phone: '+56997730674',
    maps_url: '',
  },
];

const SEED_GUIDES: Guide[] = [
  {
    id: 'g-olas-checkin',
    space_id: 'sp-olas',
    slug: 'olas-checkin',
    category: 'access',
    format: 'memo',
    image_url: '',
    scene_key: '',
    title: {
      fr: 'Check-in, Check-out & Règles',
      en: 'Check-in, Check-out & Camp Rules',
      es: 'Check-in, Check-out y Reglas',
      de: 'Check-in, Check-out & Regeln',
    },
    summary: {
      fr: 'Horaires, chiens, éclairage et services à réserver.',
      en: 'Hours, pets, lighting and bookable extras.',
      es: 'Horarios, mascotas, iluminación y servicios.',
      de: 'Zeiten, Haustiere, Licht & Extras.',
    },
    items: [
      {
        icon: '🕒',
        badge: '15:00 → 12:00',
        title: {
          fr: 'Check-in dès 15h · Check-out 12h',
          en: 'Check-in from 3 PM · Check-out 12 PM',
          es: 'Check-in desde 15:00 · Check-out 12:00',
          de: 'Check-in ab 15:00 · Check-out 12:00',
        },
        text: {
          fr: 'L’équipe vous attribue votre emplacement à l’arrivée. Douches chaudes de 9h à 17h et silence dès minuit.',
          en: 'Our team assigns your site on arrival. Hot showers 9 AM–5 PM and quiet hours from midnight.',
          es: 'El equipo asigna tu sitio al llegar. Duchas de 9:00 a 17:00 y silencio desde medianoche.',
          de: 'Das Team weist deinen Platz zu. Warme Duschen 9–17 Uhr und Nachtruhe ab 00:00.',
        },
      },
      {
        icon: '🐾',
        badge: 'Pet Friendly',
        title: {
          fr: 'Chiens bienvenus',
          en: 'Dogs welcome',
          es: 'Mascotas bienvenidas',
          de: 'Hunde willkommen',
        },
        text: {
          fr: 'Votre chien est le bienvenu s’il est sociable : gardez-le avec vous, hors des sanitaires, et ramassez ses déjections.',
          en: 'Well-behaved dogs are welcome: keep them with you, out of bathrooms, and always pick up after them.',
          es: 'Tu perro es bienvenido si es sociable: mantenlo contigo, fuera de los baños y recoge sus desechos.',
          de: 'Freundliche Hunde sind willkommen: bei dir behalten, nicht ins Bad und sauber halten.',
        },
      },
      {
        icon: '🔦',
        title: {
          fr: 'Lampe frontale & Camp Shop',
          en: 'Headlamp & Camp Shop',
          es: 'Linterna y Camp Shop',
          de: 'Stirnlampe & Camp Shop',
        },
        text: {
          fr: 'Pas d’éclairage fixe sur les sites : prenez votre lampe. Bois, gaz, papier et allume-feux disponibles au Camp Shop.',
          en: 'No fixed lighting on sites: bring a headlamp. Firewood, stove gas, paper and lighters sold at Camp Shop.',
          es: 'Los sitios no tienen luz fija: trae linterna. Leña, gas, papel y fósforos disponibles en el Camp Shop.',
          de: 'Keine Platzbeleuchtung: Stirnlampe mitbringen. Brennholz & Gas im Camp Shop.',
        },
      },
      {
        icon: '🏄‍♂️',
        title: {
          fr: 'Surf, Kayak, Vélos & Clubhouse',
          en: 'Surf, Kayak, Bikes & Clubhouse',
          es: 'Surf, Kayak, Bicis y Clubhouse',
          de: 'Surf, Kajak, Bikes & Clubhouse',
        },
        text: {
          fr: 'Cours de surf, kayak à Cáhuil, vélos, Clubhouse (ciné/billard/ping-pong), laverie et transferts sur réservation :',
          en: 'Surf lessons, Cáhuil kayaking, bikes, Clubhouse (movies/pool), laundry and transfers by reservation:',
          es: 'Clases de surf, kayak en Cáhuil, bicis, Clubhouse, lavandería y transfers con reserva previa:',
          de: 'Surfkurs, Kajak in Cáhuil, Bikes, Clubhouse, Wäsche & Transfers per Reservierung:',
        },
        action: { type: 'whatsapp', label: 'WhatsApp', value: '+56954504499' },
      },
    ],
  },
  {
    id: 'g-olas-solar',
    space_id: 'sp-olas',
    slug: 'olas-solar',
    category: 'energy',
    format: 'hotspots',
    image_url: '/photos/olas-solar.jpg',
    scene_key: 'solar',
    title: {
      fr: 'Énergie Solaire & Prises',
      en: 'Solar Power & Outlets',
      es: 'Energía Solar y Enchufes',
      de: 'Solarstrom & Steckdosen',
    },
    summary: {
      fr: 'Camp 100% autonome : appareils autorisés et règles batteries.',
      en: '100% off-grid camp: allowed devices and battery protection.',
      es: 'Camp 100% solar: equipos permitidos y cuidado de baterías.',
      de: '100% Off-Grid: erlaubte Geräte & Batterieschutz.',
    },
    items: [
      {
        x: 79,
        y: 69,
        title: {
          fr: 'Téléphones & petits appareils OK',
          en: 'Phones & small devices OK',
          es: 'Celulares y equipos pequeños OK',
          de: 'Handys & Kleingeräte OK',
        },
        text: {
          fr: 'Chargez téléphones, caméras et powerbanks aux zones communes (ou sur sites camping-car).',
          en: 'Charge phones, cameras and power banks in common areas (or RV sites).',
          es: 'Carga celulares, cámaras y powerbanks en zonas comunes (o sitios motorhome).',
          de: 'Lade Handys, Kameras und Powerbanks an den Gemeinschaftssteckdosen.',
        },
      },
      {
        x: 38,
        y: 46,
        title: {
          fr: 'Interdit : bouilloires & sèche-cheveux',
          en: 'Forbidden: kettles & hair dryers',
          es: 'Prohibido: hervidores y secadores',
          de: 'Verboten: Wasserkocher & Föhne',
        },
        text: {
          fr: 'Les appareils haute puissance abîment les batteries solaires et coupent l’eau et l’électricité de tout le camp.',
          en: 'High-power appliances overload the solar battery bank and cut power and water for the whole camp.',
          es: 'Los equipos de alto consumo dañan las baterías solares y dejan sin agua ni luz a todo el camp.',
          de: 'Hochleistungsgeräte überlasten die Solarbatterien und unterbrechen Strom & Wasser im gesamten Camp.',
        },
      },
      {
        x: 83,
        y: 20,
        title: {
          fr: 'Lampe frontale & extinction',
          en: 'Bring a headlamp & switch off',
          es: 'Linterna propia y apagar luces',
          de: 'Stirnlampe & Licht ausschalten',
        },
        text: {
          fr: 'Les sites n’ont pas de lumière fixe : pensez à votre lampe frontale et éteignez en sortant des douches.',
          en: 'Sites have no fixed lighting: bring your headlamp and always turn off bathroom lights.',
          es: 'Los sitios no tienen luz fija: usa tu linterna y apaga siempre la luz de los baños.',
          de: 'Die Plätze haben kein festes Licht: Stirnlampe nutzen und Badlicht immer ausschalten.',
        },
      },
    ],
  },
  {
    id: 'g-olas-showers',
    space_id: 'sp-olas',
    slug: 'olas-duchas',
    category: 'energy',
    format: 'hotspots',
    image_url: '/photos/eco-shower.jpg',
    scene_key: 'shower',
    title: {
      fr: 'Douches Chaudes (9h–17h)',
      en: 'Hot Showers (9 AM–5 PM)',
      es: 'Duchas Calientes (09:00–17:00)',
      de: 'Warme Duschen (09:00–17:00)',
    },
    summary: {
      fr: 'Eau chaude GPL et pompe solaire autonome.',
      en: 'LPG hot water and off-grid solar water pump.',
      es: 'Agua caliente a gas GLP y bomba solar off-grid.',
      de: 'LPG-Warmwasser und Solar-Wasserpumpe.',
    },
    items: [
      {
        x: 78,
        y: 38,
        title: {
          fr: 'Horaires stricts : 9h à 17h',
          en: 'Strict hours: 9 AM to 5 PM',
          es: 'Horario estricto: 9:00 a 17:00',
          de: 'Feste Zeiten: 09:00 bis 17:00',
        },
        text: {
          fr: 'Le soleil charge les batteries de la pompe à eau. Se doucher la nuit vide et endommage le système.',
          en: 'Sunlight charges the water pump batteries. Showering at night drains and damages the system.',
          es: 'El sol carga las baterías de la bomba de agua. Ducharse de noche daña el sistema.',
          de: 'Die Sonne lädt die Pumpenbatterien. Nachts duschen schadet dem System.',
        },
      },
      {
        x: 36,
        y: 56,
        title: {
          fr: 'Eau chaude GPL — économisez l’eau',
          en: 'LPG hot water — use sparingly',
          es: 'Agua caliente GLP — úsala con conciencia',
          de: 'Warmwasser (LPG) — sparsam nutzen',
        },
        text: {
          fr: 'L’eau provient de nappes souterraines : profitez de la douche chaude tout en économisant.',
          en: 'Water is drawn from underground aquifers: enjoy warm showers while conserving water.',
          es: 'El agua viene de napas subterráneas: disfruta el agua caliente cuidando el consumo.',
          de: 'Das Wasser stammt aus Grundwasserleitern: bitte sparsam verwenden.',
        },
      },
    ],
  },
  {
    id: 'g-olas-camp',
    space_id: 'sp-olas',
    slug: 'olas-fogon-playa',
    category: 'info',
    format: 'memo',
    image_url: '',
    scene_key: '',
    title: {
      fr: 'Fogón, Recyclage & Plage',
      en: 'Fire Pit, Recycling & Beach',
      es: 'Fogón, Reciclaje y Playa',
      de: 'Lagerfeuer, Recycling & Strand',
    },
    summary: {
      fr: 'L’essentiel pour profiter du camp et de Punta de Lobos.',
      en: 'Everything you need to enjoy the camp and Punta de Lobos.',
      es: 'Lo esencial para disfrutar el camp y Punta de Lobos.',
      de: 'Alles Wichtige für das Camp und Punta de Lobos.',
    },
    items: [
      {
        icon: '🔥',
        badge: '00:00',
        title: {
          fr: 'Grill privé & Fogón commun',
          en: 'Site grill & Common fire pit',
          es: 'Parrilla privada y Fogón común',
          de: 'Eigener Grill & Feuerstelle',
        },
        text: {
          fr: 'Fuego bajo sur votre grill. Grands feux et soirées après minuit au fogón commun uniquement.',
          en: 'Low fires on your grill. Large campfires and chats after midnight at the common fire pit.',
          es: 'Fuego bajo en tu parrilla. Fogatas grandes y después de medianoche solo en el fogón común.',
          de: 'Kleines Feuer am Grill. Größere Feuer und Gespräche nach Mitternacht nur an der Feuerstelle.',
        },
      },
      {
        icon: '🏄‍♂️',
        badge: '3 km · 5 min',
        title: {
          fr: 'Plage Punta de Lobos & Supermercado 9',
          en: 'Punta de Lobos Beach & Supermarket',
          es: 'Playa Punta de Lobos y Supermercado 9',
          de: 'Strand & Supermercado 9',
        },
        text: {
          fr: 'Plage à 3 km (5 min voiture / 30 min à pied). Supermercado 9 à 3 km vers Pichilemu.',
          en: 'Beach 3 km away (5 min drive / 30 min walk). Supermercado 9 is 3 km towards Pichilemu.',
          es: 'Playa a 3 km (5 min auto / 30 min caminando). Supermercado 9 a 3 km hacia Pichilemu.',
          de: 'Strand 3 km (5 Min. Auto / 30 Min. zu Fuß). Supermercado 9 liegt 3 km Richtung Pichilemu.',
        },
        action: {
          type: 'whatsapp',
          label: 'WhatsApp Staff',
          value: '+56954504499',
        },
      },
    ],
  },
  {
    id: 'g-maison-elec',
    space_id: 'sp-tilleuls',
    slug: 'maison-electricite',
    category: 'energy',
    format: 'hotspots',
    image_url: '/photos/breaker-panel.jpg',
    scene_key: 'breaker',
    title: {
      fr: 'Tableau électrique & Coupure',
      en: 'Fuse Box & Power Cut',
      es: 'Cuadro eléctrico',
      de: 'Sicherungskasten',
    },
    summary: {
      fr: 'Que faire si le courant saute + mode heures creuses.',
      en: 'What to do if power trips + off-peak water heater.',
      es: 'Qué hacer si salta la luz.',
      de: 'Was tun bei Stromausfall.',
    },
    items: [
      {
        x: 50,
        y: 64,
        title: { fr: 'Disjoncteur général (I / O)', en: 'Main breaker (I / O)', es: 'Interruptor general', de: 'Hauptschalter' },
        text: {
          fr: 'Vérifiez qu’il est sur I. S’il saute encore, baissez d’abord les petits disjoncteurs du haut.',
          en: 'Ensure it is set to I. If it trips again, flip down the small top switches first.',
          es: 'Verifica que esté en I. Si vuelve a saltar, baja primero los interruptores pequeños.',
          de: 'Prüfe, ob er auf I steht. Falls er wieder auslöst, zuerst die kleinen Schalter kippen.',
        },
      },
      {
        x: 27,
        y: 28,
        title: { fr: 'Différentiel 30mA', en: '30mA RCD switch', es: 'Diferencial 30mA', de: 'FI-Schalter 30mA' },
        text: {
          fr: 'Si une seule pièce coupe, relevez simplement ce levier bleu.',
          en: 'If one zone loses power, simply flip this blue lever back up.',
          es: 'Si se corta una sola zona, sube esta palanca azul.',
          de: 'Wenn ein Bereich ausfällt, einfach den blauen Hebel hochdrücken.',
        },
      },
      {
        x: 70,
        y: 28,
        title: { fr: 'Chauffe-eau sur AUTO', en: 'Water heater on AUTO', es: 'Termo en AUTO', de: 'Boiler auf AUTO' },
        text: {
          fr: 'Laissez sur AUTO pour chauffer en Heures Creuses (22h30–6h30).',
          en: 'Keep on AUTO to heat during off-peak hours (10:30 PM – 6:30 AM).',
          es: 'Déjalo en AUTO para calentar en tarifa reducida nocturna.',
          de: 'Auf AUTO lassen für günstigen Nachtstrom.',
        },
      },
    ],
  },
  {
    id: 'g-maison-charges',
    space_id: 'sp-tilleuls',
    slug: 'maison-charges',
    category: 'info',
    format: 'memo',
    image_url: '',
    scene_key: '',
    title: {
      fr: 'Charges, Compteurs & Urgences',
      en: 'Utilities, Meters & Emergencies',
      es: 'Gastos, Contadores y Urgencias',
      de: 'Nebenkosten, Zähler & Notfälle',
    },
    summary: {
      fr: 'Fiche express sans photo : numéros copiables et appels 1-tap.',
      en: 'Quick memo card: 1-tap copyable meter IDs and emergency calls.',
      es: 'Ficha rápida sin foto: códigos copiables y llamadas en 1 toque.',
      de: 'Kurzübersicht ohne Foto: Zählernummern & Notrufe.',
    },
    items: [
      {
        icon: '⚡',
        title: { fr: 'N° PDL Linky (Électricité)', en: 'Electricity Meter ID (PDL)', es: 'N° Contador Luz', de: 'Stromzähler-ID' },
        text: { fr: 'Copiez ce numéro pour ouvrir votre contrat :', en: 'Copy this ID for your electricity provider:', es: 'Copia este código para tu contrato:', de: 'Nummer für den Stromvertrag kopieren:' },
        action: { type: 'copy', label: 'Copier PDL', value: '24189045123876' },
      },
      {
        icon: '🟡',
        badge: 'Mardi 19h',
        title: { fr: 'Poubelles & Tri', en: 'Trash & Recycling', es: 'Basura y Reciclaje', de: 'Müll & Recycling' },
        text: { fr: 'Mardi soir : Bac jaune (tri). Jeudi soir : Bac gris (ordures).', en: 'Tuesday evening: Yellow bin. Thursday evening: Grey bin.', es: 'Martes: reciclaje. Jueves: basura general.', de: 'Dienstagabend: Gelbe Tonne. Donnerstagabend: Restmüll.' },
      },
      {
        icon: '🚨',
        title: { fr: 'Plombier / Chauffagiste (Martin)', en: 'Plumber & Heating (Martin)', es: 'Fontanero / Calefacción', de: 'Klempner & Heizung' },
        text: { fr: 'Connaît l’installation gaz et mazout de la maison.', en: 'Knows the house gas and oil boiler.', es: 'Conoce la instalación de la casa.', de: 'Kennt die Heizungsanlage des Hauses.' },
        action: { type: 'call', label: 'Appeler', value: '+33472003344' },
      },
    ],
  },
  {
    id: 'g-aji-checkin',
    space_id: 'sp-aji',
    slug: 'aji-checkin',
    category: 'access',
    format: 'memo',
    image_url: '',
    scene_key: '',
    title: {
      fr: 'Check-in, Check-out & Bagagerie',
      en: 'Check-in, Check-out & Luggage',
      es: 'Check-in, Check-out y Equipaje',
      de: 'Check-in, Check-out & Gepäck',
    },
    summary: {
      fr: 'Horaires d’arrivée/départ, consigne bagages et vie commune.',
      en: 'Arrival/departure times, free luggage room and house rhythm.',
      es: 'Horarios de llegada/salida, custodia de equipaje y convivencia.',
      de: 'An-/Abreisezeiten, Gepäckraum & Hausregeln.',
    },
    items: [
      {
        icon: '🔑',
        badge: '15:00 → 11:00',
        title: {
          fr: 'Check-in 15h · Check-out 11h',
          en: 'Check-in 3 PM · Check-out 11 AM',
          es: 'Check-in 15:00 · Check-out 11:00',
          de: 'Check-in 15:00 · Check-out 11:00',
        },
        text: {
          fr: 'Vous arrivez tôt ou partez tard ? La bagagerie gratuite à la réception est ouverte toute la journée.',
          en: 'Arriving early or leaving late? Free luggage storage at reception is open all day.',
          es: '¿Llegas temprano o sales tarde? Guardamos tu equipaje gratis en recepción todo el día.',
          de: 'Früh da oder späte Abreise? Kostenlose Gepäckaufbewahrung den ganzen Tag an der Rezeption.',
        },
      },
      {
        icon: '🍳',
        badge: '08:00 – 22:30',
        title: {
          fr: 'Cuisine partagée & Silence 23h',
          en: 'Shared Kitchen & Quiet 11 PM',
          es: 'Cocina compartida y Silencio 23h',
          de: 'Gemeinschaftsküche & Ruhe 23 Uhr',
        },
        text: {
          fr: 'Étiquetez vos aliments dans le frigo et nettoyez après usage. Silence dans les chambres dès 23h (le patio reste ouvert !).',
          en: 'Label your food in the fridge and clean up after cooking. Quiet in dorms from 11 PM (patio stays open!).',
          es: 'Etiqueta tu comida en la nevera y limpia al terminar. Silencio en habitaciones desde las 23h.',
          de: 'Essen im Kühlschrank beschriften und sauber machen. Ruhe in den Zimmern ab 23 Uhr.',
        },
      },
      {
        icon: '💬',
        title: {
          fr: 'Arrivée tardive ? Écrivez-nous',
          en: 'Late arrival? Message us',
          es: '¿Llegada tarde? Escríbenos',
          de: 'Späte Anreise? Schreib uns',
        },
        text: {
          fr: 'Prévenez-nous sur WhatsApp pour recevoir le code d’entrée de nuit.',
          en: 'Message us on WhatsApp to get the night entrance door code.',
          es: 'Avísanos por WhatsApp para recibir el código de entrada nocturna.',
          de: 'Schreib uns auf WhatsApp für den Nacht-Türcode.',
        },
        action: { type: 'whatsapp', label: 'WhatsApp', value: '+56997730674' },
      },
    ],
  },
  {
    id: 'g-aji-cafe',
    space_id: 'sp-aji',
    slug: 'aji-cafe',
    category: 'appliances',
    format: 'hotspots',
    image_url: '/photos/coffee-machine.jpg',
    scene_key: 'coffee',
    title: { fr: 'La Machine à Café', en: 'The Coffee Machine', es: 'La Cafetera', de: 'Die Kaffeemaschine' },
    summary: { fr: 'Un expresso parfait en 30 secondes.', en: 'Perfect espresso in 30 seconds.', es: 'Un espresso perfecto en 30 segundos.', de: 'Perfekter Espresso in 30 Sekunden.' },
    items: [
      {
        x: 38,
        y: 26,
        title: { fr: 'Allumer & Préchauffer', en: 'Power on & Preheat', es: 'Encender y precalentar', de: 'Einschalten & Vorheizen' },
        text: { fr: 'Appuyez sur le bouton corail et attendez 10 secondes.', en: 'Press the coral button and wait 10 seconds.', es: 'Presiona el botón coral y espera 10 segundos.', de: 'Drücke den roten Knopf und warte 10 Sekunden.' },
      },
      {
        x: 29,
        y: 46,
        title: { fr: 'Vérifier le réservoir', en: 'Check water tank', es: 'Revisar el agua', de: 'Wassertank prüfen' },
        text: { fr: 'Remplissez d’eau fraîche jusqu’au trait.', en: 'Fill with fresh cold water up to the line.', es: 'Llena con agua fría hasta la línea.', de: 'Mit frischem Wasser bis zur Linie füllen.' },
      },
      {
        x: 74,
        y: 66,
        title: { fr: 'Choisir sa capsule', en: 'Pick a pod', es: 'Elegir cápsula', de: 'Kapsel wählen' },
        text: { fr: 'Prenez une capsule dans le pot et lancez le café.', en: 'Grab a capsule from the jar and brew.', es: 'Toma una cápsula del frasco y prepara tu café.', de: 'Nimm eine Kapsel aus dem Glas und starte.' },
      },
    ],
  },
  {
    id: 'g-aji-laverie',
    space_id: 'sp-aji',
    slug: 'aji-laverie',
    category: 'appliances',
    format: 'hotspots',
    image_url: '/photos/aji-laundry.jpg',
    scene_key: '',
    title: { fr: 'La Laverie (24h)', en: 'Laundry Service (24h)', es: 'La Lavandería (24h)', de: 'Wäscheservice (24h)' },
    summary: { fr: 'Linge propre, sec et plié ou lavage express 30°.', en: 'Clean, dry and folded in 24h or 30° express cycle.', es: 'Se entrega en 24h o ciclo express 30°.', de: 'In 24h sauber & gefaltet oder 30° Express.' },
    items: [
      {
        x: 24,
        y: 22,
        title: { fr: 'Lessive à gauche', en: 'Detergent on the left', es: 'Detergente a la izquierda', de: 'Waschmittel links' },
        text: { fr: 'Versez 1 dose de lessive liquide dans le bac de gauche (fournie à la réception).', en: 'Pour 1 cap of liquid detergent in the left drawer (available at reception).', es: 'Pon 1 tapa de detergente líquido en el cajón izquierdo.', de: '1 Kappe Flüssigwaschmittel in das linke Fach geben.' },
      },
      {
        x: 50,
        y: 22,
        title: { fr: 'Programme 30° Express', en: '30° Express cycle', es: 'Ciclo 30° Express', de: '30° Express-Programm' },
        text: { fr: 'Tournez la molette centrale sur 30° Express (45 min, idéal vêtements de voyage).', en: 'Turn the center dial to 30° Express (45 min, ideal for travel clothes).', es: 'Gira la rueda central a 30° Express (45 min).', de: 'Drehe das Rad in der Mitte auf 30° Express (45 Min.).' },
      },
      {
        x: 76,
        y: 22,
        title: { fr: 'Appuyer sur Start', en: 'Press Start', es: 'Pulsa Start', de: 'Start drücken' },
        text: { fr: 'Fermez bien le hublot et appuyez sur Start. Ou déposez votre sac à la réception avant 10h !', en: 'Close the door firmly and press Start. Or drop your bag at reception before 10 AM!', es: 'Cierra la puerta y pulsa Start. ¡O deja tu bolsa en recepción antes de las 10h!', de: 'Tür schließen und Start drücken. Oder Beutel vor 10 Uhr an der Rezeption abgeben!' },
      },
    ],
  },
  {
    id: 'g-aji-infos',
    space_id: 'sp-aji',
    slug: 'aji-infos',
    category: 'info',
    format: 'memo',
    image_url: '',
    scene_key: '',
    title: { fr: 'Pisco Night, Wi-Fi & Infos', en: 'Pisco Night, Wi-Fi & House Info', es: 'Pisco Night, Wi-Fi e Info', de: 'Pisco Night, WLAN & Infos' },
    summary: { fr: 'Tout ce qu’il faut savoir pour profiter d’Ají Hostal.', en: 'Everything you need to enjoy Ají Hostal.', es: 'Todo lo necesario para disfrutar Ají Hostal.', de: 'Alles Wichtige für deinen Aufenthalt im Ají Hostal.' },
    items: [
      {
        icon: '🍸',
        badge: '20:00 · Patio',
        title: { fr: 'Pisco Night tous les soirs', en: 'Pisco Night every night', es: 'Pisco Night todas las noches', de: 'Pisco Night jeden Abend' },
        text: { fr: 'Rendez-vous dès 20h au patio pour rencontrer les autres voyageurs autour d’un Pisco Sour !', en: 'Join us at 8 PM on the patio to meet fellow travelers over a Pisco Sour!', es: '¡Te esperamos a las 20h en el patio para compartir un Pisco Sour!', de: 'Ab 20 Uhr im Patio andere Reisende bei einem Pisco Sour treffen!' },
      },
      {
        icon: '📶',
        title: { fr: 'Wi-Fi rapide de l’hostal', en: 'Fast Hostal Wi-Fi', es: 'Wi-Fi rápido del hostal', de: 'Schnelles Hostal-WLAN' },
        text: { fr: 'Mot de passe copiable en 1 tap :', en: 'Tap to copy the password:', es: 'Toca para copiar la contraseña:', de: 'Tippen zum Kopieren:' },
        action: { type: 'copy', label: 'Copier', value: 'nx863aji' },
      },
      {
        icon: '💬',
        title: { fr: 'WhatsApp Réception 24/7', en: 'Front Desk WhatsApp', es: 'WhatsApp Recepción', de: 'Rezeption WhatsApp' },
        text: { fr: 'Besoin d’un taxi, d’une excursion ou d’une serviette ? Écrivez-nous directement.', en: 'Need a taxi, tour tip or fresh towel? Message us anytime.', es: '¿Necesitas taxi, tour o toalla? Escríbenos directo.', de: 'Brauchst du ein Taxi, Tipps oder ein Handtuch? Schreib uns direkt.' },
        action: { type: 'whatsapp', label: 'WhatsApp', value: '+56997730674' },
      },
    ],
  },
];

export async function ensureSeedData(db: D1Database): Promise<void> {
  const existing = await db.prepare('SELECT COUNT(*) as c FROM spaces').first<{ c: number }>();
  if (existing && existing.c > 0) return;

  const stmts: D1PreparedStatement[] = [];
  for (const s of SEED_SPACES) {
    stmts.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO spaces (id, slug, name, subtitle, cover_url, wifi, whatsapp, phone, maps_url, highlights_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          s.id,
          s.slug,
          s.name,
          typeof s.subtitle === 'string' ? s.subtitle : JSON.stringify(s.subtitle),
          s.cover_url || '',
          s.wifi,
          s.whatsapp,
          s.phone,
          s.maps_url,
          '[]'
        )
    );
  }

  for (const g of SEED_GUIDES) {
    stmts.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO guides (id, space_id, slug, category, format, image_url, scene_key, title_json, summary_json, items_json)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          g.id,
          g.space_id,
          g.slug,
          g.category,
          g.format,
          g.image_url,
          g.scene_key,
          JSON.stringify(g.title),
          JSON.stringify(g.summary),
          JSON.stringify(g.items)
        )
    );
  }

  await db.batch(stmts);
}
