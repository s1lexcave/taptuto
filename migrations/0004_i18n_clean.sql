-- Update space subtitles to full 4-language JSON for complete i18n
UPDATE spaces SET subtitle = '{"fr":"Alto Punta de Lobos, Pichilemu · 100% solaire · Check-in 15h","en":"Alto Punta de Lobos, Pichilemu · 100% solar · Check-in 3 PM","es":"Alto Punta de Lobos, Pichilemu · 100% solar · Check-in 15:00","de":"Alto Punta de Lobos, Pichilemu · 100% Solar · Check-in 15:00"}' WHERE slug = 'olas-de-chile';

UPDATE spaces SET subtitle = '{"fr":"Carnet locataire · Eau, électricité, chauffage & charges","en":"Tenant handbook · Water, power, heating & utilities","es":"Guía del inquilino · Agua, luz, calefacción y gastos","de":"Mieter-Handbuch · Wasser, Strom, Heizung & Nebenkosten"}' WHERE slug = 'maison-des-tilleuls';

UPDATE spaces SET subtitle = '{"fr":"Pisco Night tous les soirs à 20h au patio · Bienvenue !","en":"Pisco Night every night at 8 PM on the patio · Welcome!","es":"Pisco Night todas las noches a las 20h en el patio · ¡Bienvenidos!","de":"Pisco Night jeden Abend um 20 Uhr im Patio · Willkommen!"}' WHERE slug = 'aji-hostal';
