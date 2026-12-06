-- Update Maison des Tilleuls cover photo + add Check-in/Check-out guides for Olas de Chile & Ají Hostal
UPDATE spaces SET cover_url = '/photos/maison-tilleuls.jpg' WHERE slug = 'maison-des-tilleuls';

INSERT OR IGNORE INTO guides (id, space_id, slug, category, format, image_url, scene_key, title_json, summary_json, items_json)
SELECT
  'g-olas-checkin',
  'sp-olas',
  'olas-checkin',
  'access',
  'memo',
  '',
  '',
  '{"fr":"Check-in, Check-out & Règles","en":"Check-in, Check-out & Camp Rules","es":"Check-in, Check-out y Reglas","de":"Check-in, Check-out & Regeln"}',
  '{"fr":"Horaires, chiens, éclairage et services à réserver.","en":"Hours, pets, lighting and bookable extras.","es":"Horarios, mascotas, iluminación y servicios.","de":"Zeiten, Haustiere, Licht & Extras."}',
  '[{"icon":"🕒","badge":"15:00 → 12:00","title":{"fr":"Check-in dès 15h · Check-out 12h","en":"Check-in from 3 PM · Check-out 12 PM","es":"Check-in desde 15:00 · Check-out 12:00","de":"Check-in ab 15:00 · Check-out 12:00"},"text":{"fr":"L’équipe vous attribue votre emplacement à l’arrivée. Douches chaudes de 9h à 17h et silence dès minuit.","en":"Our team assigns your site on arrival. Hot showers 9 AM–5 PM and quiet hours from midnight.","es":"El equipo asigna tu sitio al llegar. Duchas de 9:00 a 17:00 y silencio desde medianoche.","de":"Das Team weist deinen Platz zu. Warme Duschen 9–17 Uhr und Nachtruhe ab 00:00."}},{"icon":"🐾","badge":"Pet Friendly","title":{"fr":"Chiens bienvenus","en":"Dogs welcome","es":"Mascotas bienvenidas","de":"Hunde willkommen"},"text":{"fr":"Votre chien est le bienvenu s’il est sociable : gardez-le avec vous, hors des sanitaires, et ramassez ses déjections.","en":"Well-behaved dogs are welcome: keep them with you, out of bathrooms, and always pick up after them.","es":"Tu perro es bienvenido si es sociable: mantenlo contigo, fuera de los baños y recoge sus desechos.","de":"Freundliche Hunde sind willkommen: bei dir behalten, nicht ins Bad und sauber halten."}},{"icon":"🔦","title":{"fr":"Lampe frontale & Camp Shop","en":"Headlamp & Camp Shop","es":"Linterna y Camp Shop","de":"Stirnlampe & Camp Shop"},"text":{"fr":"Pas d’éclairage fixe sur les sites : prenez votre lampe. Bois, gaz, papier et allume-feux disponibles au Camp Shop.","en":"No fixed lighting on sites: bring a headlamp. Firewood, stove gas, paper and lighters sold at Camp Shop.","es":"Los sitios no tienen luz fija: trae linterna. Leña, gas, papel y fósforos disponibles en el Camp Shop.","de":"Keine Platzbeleuchtung: Stirnlampe mitbringen. Brennholz & Gas im Camp Shop."}},{"icon":"🏄‍♂️","title":{"fr":"Surf, Kayak, Vélos & Clubhouse","en":"Surf, Kayak, Bikes & Clubhouse","es":"Surf, Kayak, Bicis y Clubhouse","de":"Surf, Kajak, Bikes & Clubhouse"},"text":{"fr":"Cours de surf, kayak à Cáhuil, vélos, Clubhouse (ciné/billard/ping-pong), laverie et transferts sur réservation :","en":"Surf lessons, Cáhuil kayaking, bikes, Clubhouse (movies/pool), laundry and transfers by reservation:","es":"Clases de surf, kayak en Cáhuil, bicis, Clubhouse, lavandería y transfers con reserva previa:","de":"Surfkurs, Kajak in Cáhuil, Bikes, Clubhouse, Wäsche & Transfers per Reservierung:"},"action":{"type":"whatsapp","label":"WhatsApp","value":"+56954504499"}}]'
WHERE EXISTS (SELECT 1 FROM spaces WHERE id = 'sp-olas');

INSERT OR IGNORE INTO guides (id, space_id, slug, category, format, image_url, scene_key, title_json, summary_json, items_json)
SELECT
  'g-aji-checkin',
  'sp-aji',
  'aji-checkin',
  'access',
  'memo',
  '',
  '',
  '{"fr":"Check-in, Check-out & Bagagerie","en":"Check-in, Check-out & Luggage","es":"Check-in, Check-out y Equipaje","de":"Check-in, Check-out & Gepäck"}',
  '{"fr":"Horaires d’arrivée/départ, consigne bagages et vie commune.","en":"Arrival/departure times, free luggage room and house rhythm.","es":"Horarios de llegada/salida, custodia de equipaje y convivencia.","de":"An-/Abreisezeiten, Gepäckraum & Hausregeln."}',
  '[{"icon":"🔑","badge":"15:00 → 11:00","title":{"fr":"Check-in 15h · Check-out 11h","en":"Check-in 3 PM · Check-out 11 AM","es":"Check-in 15:00 · Check-out 11:00","de":"Check-in 15:00 · Check-out 11:00"},"text":{"fr":"Vous arrivez tôt ou partez tard ? La bagagerie gratuite à la réception est ouverte toute la journée.","en":"Arriving early or leaving late? Free luggage storage at reception is open all day.","es":"¿Llegas temprano o sales tarde? Guardamos tu equipaje gratis en recepción todo el día.","de":"Früh da oder späte Abreise? Kostenlose Gepäckaufbewahrung den ganzen Tag an der Rezeption."}},{"icon":"🍳","badge":"08:00 – 22:30","title":{"fr":"Cuisine partagée & Silence 23h","en":"Shared Kitchen & Quiet 11 PM","es":"Cocina compartida y Silencio 23h","de":"Gemeinschaftsküche & Ruhe 23 Uhr"},"text":{"fr":"Étiquetez vos aliments dans le frigo et nettoyez après usage. Silence dans les chambres dès 23h (le patio reste ouvert !).","en":"Label your food in the fridge and clean up after cooking. Quiet in dorms from 11 PM (patio stays open!).","es":"Etiqueta tu comida en la nevera y limpia al terminar. Silencio en habitaciones desde las 23h.","de":"Essen im Kühlschrank beschriften und sauber machen. Ruhe in den Zimmern ab 23 Uhr."}},{"icon":"💬","title":{"fr":"Arrivée tardive ? Écrivez-nous","en":"Late arrival? Message us","es":"¿Llegada tarde? Escríbenos","de":"Späte Anreise? Schreib uns"},"text":{"fr":"Prévenez-nous sur WhatsApp pour recevoir le code d’entrée de nuit.","en":"Message us on WhatsApp to get the night entrance door code.","es":"Avísanos por WhatsApp para recibir el código de entrada nocturna.","de":"Schreib uns auf WhatsApp für den Nacht-Türcode."},"action":{"type":"whatsapp","label":"WhatsApp","value":"+56997730674"}}]'
WHERE EXISTS (SELECT 1 FROM spaces WHERE id = 'sp-aji');
