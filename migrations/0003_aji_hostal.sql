-- Upgrade Ají Hostal with patio cover photo + Laundry & Pisco Night guides (safe when DB not yet seeded)
UPDATE spaces SET cover_url = '/photos/aji-patio.jpg' WHERE slug = 'aji-hostal';

INSERT OR IGNORE INTO guides (id, space_id, slug, category, format, image_url, scene_key, title_json, summary_json, items_json)
SELECT
  'g-aji-laverie',
  'sp-aji',
  'aji-laverie',
  'appliances',
  'hotspots',
  '/photos/aji-laundry.jpg',
  '',
  '{"fr":"La Laverie (24h)","en":"Laundry Service (24h)","es":"La Lavandería (24h)","de":"Wäscheservice (24h)"}',
  '{"fr":"Linge propre, sec et plié ou lavage express 30°.","en":"Clean, dry and folded in 24h or 30° express cycle.","es":"Se entrega en 24h o ciclo express 30°.","de":"In 24h sauber & gefaltet oder 30° Express."}',
  '[{"x":30,"y":18,"title":{"fr":"Lessive à gauche","en":"Detergent on the left","es":"Detergente a la izquierda","de":"Waschmittel links"},"text":{"fr":"Versez 1 dose de lessive liquide dans le bac de gauche (fournie à la réception).","en":"Pour 1 cap of liquid detergent in the left drawer (available at reception).","es":"Pon 1 tapa de detergente líquido en el cajón izquierdo.","de":"1 Kappe Flüssigwaschmittel in das linke Fach geben."}},{"x":51,"y":18,"title":{"fr":"Programme 30° Express","en":"30° Express cycle","es":"Ciclo 30° Express","de":"30° Express-Programm"},"text":{"fr":"Tournez la molette centrale sur 30° Express (45 min, idéal vêtements de voyage).","en":"Turn the center dial to 30° Express (45 min, ideal for travel clothes).","es":"Gira la rueda central a 30° Express (45 min).","de":"Drehe das Rad in der Mitte auf 30° Express (45 Min.)."}},{"x":79,"y":17,"title":{"fr":"Appuyer sur Start","en":"Press Start","es":"Pulsa Start","de":"Start drücken"},"text":{"fr":"Fermez bien le hublot et appuyez sur Start. Ou déposez votre sac à la réception avant 10h !","en":"Close the door firmly and press Start. Or drop your bag at reception before 10 AM!","es":"Cierra la puerta y pulsa Start. ¡O deja tu bolsa en recepción antes de las 10h!","de":"Tür schließen und Start drücken. Oder Beutel vor 10 Uhr an der Rezeption abgeben!"}}]'
WHERE EXISTS (SELECT 1 FROM spaces WHERE id = 'sp-aji');

INSERT OR IGNORE INTO guides (id, space_id, slug, category, format, image_url, scene_key, title_json, summary_json, items_json)
SELECT
  'g-aji-infos',
  'sp-aji',
  'aji-infos',
  'info',
  'memo',
  '',
  '',
  '{"fr":"Pisco Night, Wi-Fi & Infos","en":"Pisco Night, Wi-Fi & House Info","es":"Pisco Night, Wi-Fi e Info","de":"Pisco Night, WLAN & Infos"}',
  '{"fr":"Tout ce qu’il faut savoir pour profiter d’Ají Hostal.","en":"Everything you need to enjoy Ají Hostal.","es":"Todo lo necesario para disfrutar Ají Hostal.","de":"Alles Wichtige für deinen Aufenthalt im Ají Hostal."}',
  '[{"icon":"🍸","badge":"20:00 · Patio","title":{"fr":"Pisco Night tous les soirs","en":"Pisco Night every night","es":"Pisco Night todas las noches","de":"Pisco Night jeden Abend"},"text":{"fr":"Rendez-vous dès 20h au patio pour rencontrer les autres voyageurs autour d’un Pisco Sour !","en":"Join us at 8 PM on the patio to meet fellow travelers over a Pisco Sour!","es":"¡Te esperamos a las 20h en el patio para compartir un Pisco Sour!","de":"Ab 20 Uhr im Patio andere Reisende bei einem Pisco Sour treffen!"}},{"icon":"📶","title":{"fr":"Wi-Fi rapide de l’hostal","en":"Fast Hostal Wi-Fi","es":"Wi-Fi rápido del hostal","de":"Schnelles Hostal-WLAN"},"text":{"fr":"Mot de passe copiable en 1 tap :","en":"Tap to copy the password:","es":"Toca para copiar la contraseña:","de":"Tippen zum Kopieren:"},"action":{"type":"copy","label":"Copier","value":"nx863aji"}},{"icon":"💬","title":{"fr":"WhatsApp Réception 24/7","en":"Front Desk WhatsApp","es":"WhatsApp Recepción","de":"Rezeption WhatsApp"},"text":{"fr":"Besoin d’un taxi, d’une excursion ou d’une serviette ? Écrivez-nous directement.","en":"Need a taxi, tour tip or fresh towel? Message us anytime.","es":"¿Necesitas taxi, tour o toalla? Escríbenos directo.","de":"Brauchst du ein Taxi, Tipps oder ein Handtuch? Schreib uns direkt."},"action":{"type":"whatsapp","label":"WhatsApp","value":"+56997730674"}}]'
WHERE EXISTS (SELECT 1 FROM spaces WHERE id = 'sp-aji');
