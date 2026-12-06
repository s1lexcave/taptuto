import type { AuthUser, UserUsage } from './plans';
import { SCENES } from './scenes';
import { BASE_CSS } from './styles';
import { CATEGORIES, escHtml, type Guide, type Lang, type Space, tText } from './types';

const UI_I18N: Record<
  Lang,
  {
    copy: string;
    copied: string;
    call: string;
    maps: string;
    photoGuide: string;
    stepsWord: string;
    memoCard: string;
    madeWith: string;
    createFree: string;
    qrTitle: string;
    copyLink: string;
    linkCopied: string;
    printSticker: string;
    scanHubHint: string;
    scanGuideHint: string;
    step: string;
    prev: string;
    next: string;
    restart: string;
    listen: string;
    open: string;
    noItems: string;
  }
> = {
  fr: {
    copy: 'Copier',
    copied: 'Copié ✓',
    call: 'Appeler',
    maps: 'Itinéraire',
    photoGuide: 'Guide photo',
    stepsWord: 'étapes',
    memoCard: 'Fiche info',
    madeWith: 'Créé avec',
    createFree: 'Créer le mien gratuitement →',
    qrTitle: 'Partager & Sticker QR',
    copyLink: 'Copier le lien',
    linkCopied: 'Lien copié ✓',
    printSticker: 'Imprimer sticker',
    scanHubHint: 'Scannez pour le guide pratique',
    scanGuideHint: 'Scannez pour le mode d’emploi',
    step: 'Étape',
    prev: '← Précédent',
    next: 'Suivant →',
    restart: '↺ Étape 1',
    listen: 'Écouter',
    open: 'Ouvrir',
    noItems: 'Aucune étape.',
  },
  en: {
    copy: 'Copy',
    copied: 'Copied ✓',
    call: 'Call',
    maps: 'Directions',
    photoGuide: 'Photo guide',
    stepsWord: 'steps',
    memoCard: 'Info card',
    madeWith: 'Made with',
    createFree: 'Create mine for free →',
    qrTitle: 'Share & QR Sticker',
    copyLink: 'Copy link',
    linkCopied: 'Link copied ✓',
    printSticker: 'Print sticker',
    scanHubHint: 'Scan for the practical guide',
    scanGuideHint: 'Scan for instructions',
    step: 'Step',
    prev: '← Back',
    next: 'Next →',
    restart: '↺ Step 1',
    listen: 'Listen',
    open: 'Open',
    noItems: 'No steps yet.',
  },
  es: {
    copy: 'Copiar',
    copied: '¡Copiado! ✓',
    call: 'Llamar',
    maps: 'Cómo llegar',
    photoGuide: 'Guía con foto',
    stepsWord: 'pasos',
    memoCard: 'Ficha info',
    madeWith: 'Hecho con',
    createFree: 'Crear el mío gratis →',
    qrTitle: 'Compartir y Sticker QR',
    copyLink: 'Copiar enlace',
    linkCopied: '¡Enlace copiado! ✓',
    printSticker: 'Imprimir sticker',
    scanHubHint: 'Escanea para la guía práctica',
    scanGuideHint: 'Escanea para las instrucciones',
    step: 'Paso',
    prev: '← Anterior',
    next: 'Siguiente →',
    restart: '↺ Paso 1',
    listen: 'Escuchar',
    open: 'Abrir',
    noItems: 'Sin pasos.',
  },
  de: {
    copy: 'Kopieren',
    copied: 'Kopiert ✓',
    call: 'Anrufen',
    maps: 'Route',
    photoGuide: 'Fotoguide',
    stepsWord: 'Schritte',
    memoCard: 'Infokarte',
    madeWith: 'Erstellt mit',
    createFree: 'Kostenlos erstellen →',
    qrTitle: 'Teilen & QR-Sticker',
    copyLink: 'Link kopieren',
    linkCopied: 'Link kopiert ✓',
    printSticker: 'Sticker drucken',
    scanHubHint: 'Scannen für den Haus-Guide',
    scanGuideHint: 'Scannen für die Anleitung',
    step: 'Schritt',
    prev: '← Zurück',
    next: 'Weiter →',
    restart: '↺ Schritt 1',
    listen: 'Anhören',
    open: 'Öffnen',
    noItems: 'Keine Schritte.',
  },
};

function layout(title: string, body: string, extraScript = '', isApp = false): string {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
  <title>${escHtml(title)}</title>
  <meta name="theme-color" content="#F3EFE8" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <style>${BASE_CSS}</style>
</head>
<body${isApp ? ' class="is-app"' : ''}>
  ${body}
  <div id="toast" class="toast" role="status" aria-live="polite"></div>
  <script>
    let _tt;
    function showToast(m) {
      const el = document.getElementById('toast');
      if (!el) return;
      el.textContent = m;
      el.classList.add('show');
      clearTimeout(_tt);
      _tt = setTimeout(() => el.classList.remove('show'), 2200);
    }
    async function copyVal(text, msg = 'Copié') {
      try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
        else {
          const ta = document.createElement('textarea');
          ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
        }
      } catch (_) {}
      showToast(msg);
    }
    function speakBrief(text, lang) {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const map = { fr: 'fr-FR', en: 'en-US', es: 'es-ES', de: 'de-DE' };
      u.lang = map[lang] || 'fr-FR';
      window.speechSynthesis.speak(u);
    }
    function initLightDismiss(dialog) {
      if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
      const outside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let downOut = false;
      dialog.addEventListener('pointerdown', (e) => { downOut = outside(e); });
      dialog.addEventListener('pointerup', (e) => { if (downOut && outside(e)) dialog.close(); });
    }
  </script>
  ${extraScript}
</body>
</html>`;
}

/* =========================================================================
   1. LANDING PAGE (SPECIFIC, SHOW-BY-EXAMPLE, COMMON USE CASES, ZERO FLUFF)
   ========================================================================= */
export function renderLanding(spaces: Space[]): string {
  const usageLabels: Record<string, string> = {
    'olas-de-chile': 'Camping & Écolodge',
    'maison-des-tilleuls': 'Propriétaire → Locataire',
    'aji-hostal': 'Hostel & Airbnb',
  };

  const spaceQuickGuides: Record<string, { slug: string; label: string }[]> = {
    'olas-de-chile': [
      { slug: 'olas-checkin', label: 'Check-in & règles' },
      { slug: 'olas-solar', label: 'Énergie solaire' },
      { slug: 'olas-duchas', label: 'Douches 9h–17h' },
    ],
    'maison-des-tilleuls': [
      { slug: 'maison-electricite', label: 'Tableau électrique' },
      { slug: 'maison-charges', label: 'PDL, poubelles & plombier' },
    ],
    'aji-hostal': [
      { slug: 'aji-cafe', label: 'Machine à café' },
      { slug: 'aji-laverie', label: 'Lave-linge' },
      { slug: 'aji-infos', label: 'Wi-Fi & Pisco Night' },
    ],
  };

  const useCases = [
    {
      tag: 'Airbnb & Gîtes',
      title: 'Arrivée autonome & appareils',
      items: [
        'Boîte à clés, digicode & stationnement',
        'Machine à café, plaques, clim, TV',
        'Wi-Fi en 1 tap, check-out & poubelles',
      ],
      href: '/h/aji-hostal',
      cta: 'Voir exemple Hostel / Airbnb →',
    },
    {
      tag: 'Propriétaire → Locataire',
      title: 'Carnet technique du logement',
      items: [
        'Tableau électrique & chauffe-eau AUTO',
        'Vanne d’eau, chaudière, chauffage',
        'N° PDL Linky, tri sélectif & plombier',
      ],
      href: '/h/maison-des-tilleuls',
      cta: 'Voir exemple Maison →',
    },
    {
      tag: 'Campings & Écolodges',
      title: 'Règles terrain & hors-réseau',
      items: [
        'Prises solaires & appareils interdits',
        'Douches chaudes (horaires & économie)',
        'Check-in, chiens, feu & WhatsApp staff',
      ],
      href: '/h/olas-de-chile',
      cta: 'Voir exemple Écolodge →',
    },
    {
      tag: 'Maison & House-sitting',
      title: 'Confier sa maison sans stress',
      items: [
        'Alarme, portail, arrosage & piscine',
        'Repas du chat/chien & véto en 1 tap',
        'Poêle à bois, volets & voisins',
      ],
      href: '/studio',
      cta: 'Créer ce guide →',
    },
    {
      tag: 'Colocations & Bureaux',
      title: 'Équipements partagés',
      items: [
        'Imprimante, écran visio & Wi-Fi invité',
        'Lave-linge, lave-vaisselle & café',
        'Consignes de fermeture & clés',
      ],
      href: '/g/aji-laverie',
      cta: 'Voir exemple Lave-linge →',
    },
    {
      tag: 'Vans, Bateaux & Locations',
      title: 'Prise en main rapide',
      items: [
        'Panneau 12V, gaz, eau propre / grise',
        'Toit relevable, store & chauffage',
        'Check-list départ & assistance WhatsApp',
      ],
      href: '/studio',
      cta: 'Créer ce guide →',
    },
  ];

  const useCaseCards = useCases
    .map(
      (u) => `
      <div class="usecase-card">
        <div>
          <span class="chip" style="margin-bottom:10px;">${escHtml(u.tag)}</span>
          <h3 style="font-size:1.02rem; margin-bottom:10px;">${escHtml(u.title)}</h3>
          <ul class="usecase-list">
            ${u.items.map((it) => `<li><span>${escHtml(it)}</span></li>`).join('')}
          </ul>
        </div>
        <div style="padding-top:4px;">
          <a href="${escHtml(u.href)}" style="font-size:0.86rem; font-weight:700; color:var(--accent); text-decoration:none;">${escHtml(u.cta)}</a>
        </div>
      </div>`
    )
    .join('');

  const demoCards = spaces
    .slice(0, 3)
    .map((s) => {
      const quick = (spaceQuickGuides[s.slug] || [])
        .map(
          (g) =>
            `<a href="/g/${escHtml(g.slug)}" class="chip" style="text-decoration:none; font-size:0.78rem;">${escHtml(g.label)}</a>`
        )
        .join('');
      return `
      <div class="card" style="overflow:hidden; display:flex; flex-direction:column; justify-content:space-between;">
        ${
          s.cover_url
            ? `<a href="/h/${escHtml(s.slug)}" style="display:block; aspect-ratio:16/10; overflow:hidden; background:var(--surface);"><img src="${escHtml(s.cover_url)}" alt="${escHtml(s.name)}" style="width:100%; height:100%; object-fit:cover; display:block;" loading="lazy" /></a>`
            : ''
        }
        <div style="padding:16px 18px 18px; display:flex; flex-direction:column; gap:12px; flex:1; justify-content:space-between;">
          <div>
            <span class="chip" style="margin-bottom:8px;">${escHtml(usageLabels[s.slug] || 'Exemple')}</span>
            <a href="/h/${escHtml(s.slug)}" style="display:block; text-decoration:none; font-weight:700; font-size:1.05rem; margin-bottom:4px;">${escHtml(s.name)}</a>
            <div style="font-size:0.86rem; color:var(--ink-muted); margin-bottom:10px;">${escHtml(tText(s.subtitle, 'fr'))}</div>
            ${quick ? `<div class="chips">${quick}</div>` : ''}
          </div>
          <a href="/h/${escHtml(s.slug)}" style="display:flex; align-items:center; justify-content:space-between; font-size:0.86rem; font-weight:700; color:var(--accent); text-decoration:none; padding-top:4px; border-top:1px solid var(--border);">
            <span>Ouvrir le hub complet</span>
            <span>→</span>
          </a>
        </div>
      </div>`;
    })
    .join('');

  const body = `
  <header class="topbar">
    <div class="landing-container topbar-inner">
      <a href="/" class="brand">
        <span class="brand-mark">T</span>
        <span>taptuto</span>
      </a>
      <div style="display:flex; gap:10px; align-items:center;">
        <a href="#usages" class="btn btn-soft btn-sm btn-pill">Cas d’usage</a>
        <a href="#exemples" class="btn btn-soft btn-sm btn-pill">Exemples</a>
        <a href="/studio" class="btn btn-primary btn-sm btn-pill">Créer →</a>
      </div>
    </div>
  </header>

  <main>
    <!-- HERO : SPÉCIFIQUE + 4 EXEMPLES INTERACTIFS DIRECTS -->
    <section style="padding: 36px 0 44px; border-bottom: 1px solid var(--border);">
      <div class="landing-container" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(310px, 1fr)); gap: 32px; align-items:center;">
        <div>
          <span class="chip chip-accent" style="margin-bottom:12px;">QR Code · Zéro app · FR · EN · ES · DE</span>
          <h1 class="font-editorial" style="font-size: clamp(2.05rem, 4.8vw, 3.1rem); line-height: 1.07; font-weight: 700;">
            Collez un QR code. Ils savent comment ça marche.
          </h1>
          <p style="font-size: 1.02rem; color: var(--ink-muted); margin: 14px 0 22px; max-width: 46ch;">
            Machine à café, tableau électrique, Wi-Fi, check-in ou tri des poubelles : 1 photo ou 10 s de voix → un mini-guide clair sur téléphone, traduit en 4 langues.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:10px;">
            <a href="/studio" class="btn btn-primary btn-pill" style="padding:12px 22px; font-size:0.96rem;">Créer un guide gratuit</a>
            <a href="#usages" class="btn btn-pill" style="padding:12px 20px; font-size:0.96rem;">Cas d’usage ↓</a>
          </div>
        </div>

        <!-- DÉMO INTERACTIVE MULTI-EXEMPLES -->
        <div class="card-elevated" style="padding:16px 18px 18px; max-width:440px; width:100%; margin-inline:auto;">
          <div class="demo-tablist" role="tablist" aria-label="Exemples de guides Taptuto">
            <button type="button" class="demo-tab" role="tab" id="tab-cafe" aria-selected="true" tabindex="0">☕ Café</button>
            <button type="button" class="demo-tab" role="tab" id="tab-elec" aria-selected="false" tabindex="-1">⚡ Tableau élec</button>
            <button type="button" class="demo-tab" role="tab" id="tab-laverie" aria-selected="false" tabindex="-1">🧺 Lave-linge</button>
            <button type="button" class="demo-tab" role="tab" id="tab-wifi" aria-selected="false" tabindex="-1">📶 Wi-Fi & Infos</button>
          </div>

          <!-- Panel 1 : Machine à café (LCP) -->
          <div role="tabpanel" id="panel-cafe" aria-labelledby="tab-cafe">
            <div class="visual-frame">
              <img src="/photos/coffee-machine.jpg" alt="La Machine à Café" fetchpriority="high" />
              <button type="button" class="hotspot sc-1 selected" style="left:41%; top:29%;" onclick="setDemoStep('cafe', 0)">1</button>
              <button type="button" class="hotspot sc-2" style="left:24%; top:50%;" onclick="setDemoStep('cafe', 1)">2</button>
              <button type="button" class="hotspot sc-3" style="left:74%; top:66%;" onclick="setDemoStep('cafe', 2)">3</button>
            </div>
            <div class="step-pills" style="padding:12px 0 8px;">
              <button type="button" class="step-pill sc-1 active" onclick="setDemoStep('cafe', 0)"><span class="step-pill-num">1</span>Allumer</button>
              <button type="button" class="step-pill sc-2" onclick="setDemoStep('cafe', 1)"><span class="step-pill-num">2</span>Réservoir</button>
              <button type="button" class="step-pill sc-3" onclick="setDemoStep('cafe', 2)"><span class="step-pill-num">3</span>Capsule</button>
            </div>
            <div style="padding:12px 14px; background:var(--surface); border-radius:14px; border:1px solid var(--border); display:flex; justify-content:space-between; align-items:flex-end; gap:10px;">
              <div>
                <div id="pv-cafe-t" style="font-weight:700; font-size:0.93rem;">Allumer & Préchauffer</div>
                <div id="pv-cafe-d" style="font-size:0.86rem; color:var(--ink-muted); margin-top:2px;">Appuyez sur le bouton corail et attendez 10 secondes.</div>
              </div>
              <a href="/g/aji-cafe" style="font-size:0.8rem; font-weight:700; color:var(--accent); text-decoration:none; white-space:nowrap;">Ouvrir →</a>
            </div>
          </div>

          <!-- Panel 2 : Tableau électrique -->
          <div role="tabpanel" id="panel-elec" aria-labelledby="tab-elec" hidden="until-found">
            <div class="visual-frame">
              <img src="/photos/breaker-panel.jpg" alt="Tableau électrique" fetchpriority="low" loading="lazy" />
              <button type="button" class="hotspot sc-1 selected" style="left:50%; top:64%;" onclick="setDemoStep('elec', 0)">1</button>
              <button type="button" class="hotspot sc-2" style="left:27%; top:28%;" onclick="setDemoStep('elec', 1)">2</button>
              <button type="button" class="hotspot sc-3" style="left:70%; top:28%;" onclick="setDemoStep('elec', 2)">3</button>
            </div>
            <div class="step-pills" style="padding:12px 0 8px;">
              <button type="button" class="step-pill sc-1 active" onclick="setDemoStep('elec', 0)"><span class="step-pill-num">1</span>Général</button>
              <button type="button" class="step-pill sc-2" onclick="setDemoStep('elec', 1)"><span class="step-pill-num">2</span>30mA</button>
              <button type="button" class="step-pill sc-3" onclick="setDemoStep('elec', 2)"><span class="step-pill-num">3</span>Chauffe-eau</button>
            </div>
            <div style="padding:12px 14px; background:var(--surface); border-radius:14px; border:1px solid var(--border); display:flex; justify-content:space-between; align-items:flex-end; gap:10px;">
              <div>
                <div id="pv-elec-t" style="font-weight:700; font-size:0.93rem;">Disjoncteur général (I / O)</div>
                <div id="pv-elec-d" style="font-size:0.86rem; color:var(--ink-muted); margin-top:2px;">Vérifiez qu’il est sur I. S’il saute encore, baissez d’abord les petits disjoncteurs.</div>
              </div>
              <a href="/g/maison-electricite" style="font-size:0.8rem; font-weight:700; color:var(--accent); text-decoration:none; white-space:nowrap;">Ouvrir →</a>
            </div>
          </div>

          <!-- Panel 3 : Lave-linge -->
          <div role="tabpanel" id="panel-laverie" aria-labelledby="tab-laverie" hidden="until-found">
            <div class="visual-frame">
              <img src="/photos/aji-laundry.jpg" alt="La Laverie" fetchpriority="low" loading="lazy" />
              <button type="button" class="hotspot sc-1 selected" style="left:24%; top:22%;" onclick="setDemoStep('laverie', 0)">1</button>
              <button type="button" class="hotspot sc-2" style="left:50%; top:22%;" onclick="setDemoStep('laverie', 1)">2</button>
              <button type="button" class="hotspot sc-3" style="left:76%; top:22%;" onclick="setDemoStep('laverie', 2)">3</button>
            </div>
            <div class="step-pills" style="padding:12px 0 8px;">
              <button type="button" class="step-pill sc-1 active" onclick="setDemoStep('laverie', 0)"><span class="step-pill-num">1</span>Lessive</button>
              <button type="button" class="step-pill sc-2" onclick="setDemoStep('laverie', 1)"><span class="step-pill-num">2</span>30° Express</button>
              <button type="button" class="step-pill sc-3" onclick="setDemoStep('laverie', 2)"><span class="step-pill-num">3</span>Start</button>
            </div>
            <div style="padding:12px 14px; background:var(--surface); border-radius:14px; border:1px solid var(--border); display:flex; justify-content:space-between; align-items:flex-end; gap:10px;">
              <div>
                <div id="pv-laverie-t" style="font-weight:700; font-size:0.93rem;">Lessive à gauche</div>
                <div id="pv-laverie-d" style="font-size:0.86rem; color:var(--ink-muted); margin-top:2px;">1 dose de lessive liquide dans le bac de gauche (fournie à la réception).</div>
              </div>
              <a href="/g/aji-laverie" style="font-size:0.8rem; font-weight:700; color:var(--accent); text-decoration:none; white-space:nowrap;">Ouvrir →</a>
            </div>
          </div>

          <!-- Panel 4 : Fiche Info sans photo (Wi-Fi / Check-in / Urgence) -->
          <div role="tabpanel" id="panel-wifi" aria-labelledby="tab-wifi" hidden="until-found">
            <div style="display:flex; flex-direction:column; gap:10px;">
              <div class="memo-preview-row">
                <div>
                  <div style="font-weight:700; font-size:0.9rem;">📶 Wi-Fi de l’hostal</div>
                  <div style="font-size:0.82rem; color:var(--ink-muted);">Code : <strong>nx863aji</strong></div>
                </div>
                <button type="button" class="btn btn-sm btn-pill" onclick="copyVal('nx863aji', 'Mot de passe copié ✓')">Copier</button>
              </div>
              <div class="memo-preview-row">
                <div>
                  <div style="font-weight:700; font-size:0.9rem;">🔑 Check-in 15h · Check-out 11h</div>
                  <div style="font-size:0.82rem; color:var(--ink-muted);">Bagagerie gratuite à la réception toute la journée.</div>
                </div>
                <span class="chip chip-green">Info</span>
              </div>
              <div class="memo-preview-row">
                <div>
                  <div style="font-weight:700; font-size:0.9rem;">⚡ N° PDL Linky (Locataire)</div>
                  <div style="font-size:0.82rem; color:var(--ink-muted);">24189045123876</div>
                </div>
                <button type="button" class="btn btn-sm btn-pill" onclick="copyVal('24189045123876', 'PDL copié ✓')">Copier</button>
              </div>
              <div style="display:flex; justify-content:space-between; align-items:center; padding-top:4px; font-size:0.82rem; color:var(--ink-muted);">
                <span>Format Fiche Info (sans photo)</span>
                <a href="/g/aji-infos" style="font-weight:700; color:var(--accent); text-decoration:none;">Voir la fiche →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CAS D'USAGE LES PLUS COURANTS -->
    <section id="usages" style="padding: 44px 0; border-bottom: 1px solid var(--border);">
      <div class="landing-container">
        <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
          <div>
            <div class="section-label" style="margin-top:0;">Cas d’usage les plus courants</div>
            <h2 class="font-editorial" style="font-size: clamp(1.55rem, 3.4vw, 2.1rem); font-weight:700;">Où les gens collent un QR code Taptuto</h2>
          </div>
          <a href="/studio" class="btn btn-dark btn-sm btn-pill">+ Créer le mien</a>
        </div>
        <div class="usecase-grid">
          ${useCaseCards}
        </div>
      </div>
    </section>

    <!-- EXEMPLES COMPLETS EN LIGNE -->
    <section id="exemples" style="padding: 44px 0; border-bottom: 1px solid var(--border);">
      <div class="landing-container">
        <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
          <div>
            <div class="section-label" style="margin-top:0;">Exemples réels à tester</div>
            <h2 class="font-editorial" style="font-size: clamp(1.55rem, 3.4vw, 2.1rem); font-weight:700;">Ouvrez un lieu comme un invité</h2>
          </div>
          <span class="chip">Photo + pastilles · Fiches 1-tap · 4 langues</span>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); gap:16px;">
          ${demoCards}
        </div>
      </div>
    </section>

    <!-- COMMENT ÇA SE CRÉE (COMPACT, ZÉRO BLABLA) -->
    <section style="padding: 36px 0 48px;">
      <div class="landing-container">
        <div class="how-strip">
          <div>
            <div style="font-weight:800; font-size:0.92rem; margin-bottom:3px;">1. Photo + pastilles 1-2-3</div>
            <div style="font-size:0.86rem; color:var(--ink-muted);">Ou fiche texte sans photo pour Wi-Fi, codes, numéros.</div>
          </div>
          <div>
            <div style="font-weight:800; font-size:0.92rem; margin-bottom:3px;">2. Dictez 10 s ou collez vos notes</div>
            <div style="font-size:0.86rem; color:var(--ink-muted);">Mis en forme et traduit automatiquement en FR, EN, ES, DE.</div>
          </div>
          <div>
            <div style="font-weight:800; font-size:0.92rem; margin-bottom:3px;">3. Sticker QR ou lien WhatsApp</div>
            <div style="font-size:0.86rem; color:var(--ink-muted);">Imprimez le sticker à coller ou envoyez le lien avant l’arrivée.</div>
          </div>
        </div>
        <div style="text-align:center; margin-top:22px;">
          <a href="/studio" class="btn btn-primary btn-pill" style="padding:13px 26px; font-size:0.98rem;">Créer mon premier guide →</a>
        </div>
      </div>
    </section>
  </main>

  <footer style="border-top:1px solid var(--border); padding:22px 0; text-align:center; font-size:0.85rem; color:var(--ink-muted);">
    <div class="landing-container">
      <strong>taptuto</strong> · <a href="/studio" style="text-decoration:underline;">Studio</a> · <a href="#usages" style="text-decoration:underline;">Cas d’usage</a> · <a href="#exemples" style="text-decoration:underline;">Exemples</a>
    </div>
  </footer>`;

  const script = `<script>
    const DEMO_DATA = {
      cafe: [
        { t: 'Allumer & Préchauffer', d: 'Appuyez sur le bouton corail et attendez 10 secondes.' },
        { t: 'Vérifier le réservoir', d: 'Remplissez d’eau fraîche jusqu’au trait.' },
        { t: 'Choisir sa capsule', d: 'Prenez une capsule dans le pot et lancez le café.' }
      ],
      elec: [
        { t: 'Disjoncteur général (I / O)', d: 'Vérifiez qu’il est sur I. S’il saute encore, baissez d’abord les petits disjoncteurs.' },
        { t: 'Différentiel 30mA', d: 'Si une seule pièce coupe, relevez simplement ce levier bleu.' },
        { t: 'Chauffe-eau sur AUTO', d: 'Laissez sur AUTO pour chauffer en Heures Creuses (22h30–6h30).' }
      ],
      laverie: [
        { t: 'Lessive à gauche', d: '1 dose de lessive liquide dans le bac de gauche (fournie à la réception).' },
        { t: 'Programme 30° Express', d: 'Tournez la molette centrale sur 30° Express (45 min).' },
        { t: 'Appuyer sur Start', d: 'Fermez bien le hublot et appuyez sur Start.' }
      ]
    };

    function setDemoStep(key, i) {
      const panel = document.getElementById('panel-' + key);
      const item = DEMO_DATA[key] && DEMO_DATA[key][i];
      if (!panel || !item) return;
      document.getElementById('pv-' + key + '-t').textContent = item.t;
      document.getElementById('pv-' + key + '-d').textContent = item.d;
      panel.querySelectorAll('.hotspot').forEach((b, idx) => b.classList.toggle('selected', idx === i));
      panel.querySelectorAll('.step-pill').forEach((b, idx) => b.classList.toggle('active', idx === i));
    }

    (function initDemoTabs() {
      const tabs = Array.from(document.querySelectorAll('.demo-tablist [role="tab"]'));
      const panels = tabs.map((t) => document.getElementById(t.id.replace('tab-', 'panel-')));
      function selectTab(idx, focusTab = false) {
        tabs.forEach((t, i) => {
          const active = i === idx;
          t.setAttribute('aria-selected', String(active));
          t.tabIndex = active ? 0 : -1;
          if (panels[i]) {
            if (active) panels[i].removeAttribute('hidden');
            else panels[i].setAttribute('hidden', 'until-found');
          }
        });
        tabs[idx].scrollIntoView({ block: 'nearest', inline: 'nearest' });
        if (focusTab) tabs[idx].focus();
      }
      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', () => selectTab(idx));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight') { e.preventDefault(); selectTab((idx + 1) % tabs.length, true); }
          else if (e.key === 'ArrowLeft') { e.preventDefault(); selectTab((idx - 1 + tabs.length) % tabs.length, true); }
          else if (e.key === 'Home') { e.preventDefault(); selectTab(0, true); }
          else if (e.key === 'End') { e.preventDefault(); selectTab(tabs.length - 1, true); }
        });
      });
      panels.forEach((panel, idx) => {
        if (panel) panel.addEventListener('beforematch', () => selectTab(idx));
      });
    })();
  </script>`;

  return layout('Taptuto — Guides pratiques par QR code', body, script);
}

/* =========================================================================
   2. PURE GUEST HUB (/h/:slug) — ZERO CREATOR CHROME
   ========================================================================= */
export function renderSpaceHub(space: Space, guides: Guide[], lang: Lang, origin: string): string {
  const ui = UI_I18N[lang];
  const hubUrl = `${origin}/h/${space.slug}`;
  const subtitle = tText(space.subtitle, lang);
  const grouped = new Map<string, Guide[]>();
  for (const g of guides) {
    const arr = grouped.get(g.category) || [];
    arr.push(g);
    grouped.set(g.category, arr);
  }

  const sectionsHtml = [...grouped.entries()]
    .map(([catKey, list]) => {
      const cat = CATEGORIES[catKey as keyof typeof CATEGORIES] || CATEGORIES.info;
      return `
        <div class="section-label">${cat.icon} ${escHtml(cat.label[lang])}</div>
        <div style="display:grid; gap:10px;">
          ${list
            .map((g) => {
              const isVisual = g.format === 'hotspots' || g.format === 'steps';
              const meta = isVisual
                ? `📷 ${ui.photoGuide} · ${g.items.length} ${ui.stepsWord}`
                : `📋 ${ui.memoCard}`;
              return `
                <a href="/g/${escHtml(g.slug)}?lang=${lang}" class="guide-row">
                  <div style="min-width:0;">
                    <div style="font-weight:700; font-size:0.98rem;">${escHtml(tText(g.title, lang))}</div>
                    <div style="font-size:0.82rem; color:var(--ink-muted); margin-top:2px;">${escHtml(meta)}</div>
                  </div>
                  <span style="color:var(--ink-muted); font-size:1.1rem;">›</span>
                </a>`;
            })
            .join('')}
        </div>`;
    })
    .join('');

  const body = `
  <div class="page-shell">
    <header class="topbar">
      <div class="topbar-inner">
        <a href="/h/${escHtml(space.slug)}?lang=${lang}" class="brand" style="min-width:0;">
          <span class="brand-mark">T</span>
          <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escHtml(space.name)}</span>
        </a>
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="btn btn-soft btn-sm btn-pill" onclick="document.getElementById('qr-dialog').showModal()">QR</button>
          <select class="lang-select" aria-label="Language" onchange="location.href='?lang='+this.value">
            ${(['fr', 'en', 'es', 'de'] as Lang[])
              .map((l) => `<option value="${l}" ${l === lang ? 'selected' : ''}>${l.toUpperCase()}</option>`)
              .join('')}
          </select>
        </div>
      </div>
    </header>

    <main style="flex:1; padding:18px 16px calc(32px + env(safe-area-inset-bottom, 0px));">
      ${
        space.cover_url
          ? `<div style="width:100%; aspect-ratio:16/9; border-radius:20px; overflow:hidden; margin-bottom:16px; border:1px solid var(--border); box-shadow:var(--shadow-md); background:var(--surface);">
              <img src="${escHtml(space.cover_url)}" alt="${escHtml(space.name)}" style="width:100%; height:100%; object-fit:cover; display:block;" />
            </div>`
          : ''
      }
      <h1 class="font-editorial" style="font-size:1.65rem; font-weight:700; line-height:1.12;">${escHtml(space.name)}</h1>
      ${subtitle ? `<p style="margin:6px 0 14px; color:var(--ink-muted); font-size:0.94rem;">${escHtml(subtitle)}</p>` : '<div style="height:10px;"></div>'}

      <!-- Unified Quick Actions (max 1 clean row: Wi-Fi + WhatsApp + Call + Maps) -->
      ${
        space.wifi || space.whatsapp || space.phone || space.maps_url
          ? `<div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
              ${
                space.wifi
                  ? `<button type="button" class="btn btn-dark btn-sm btn-pill" onclick="copyVal('${escHtml(space.wifi)}', '${escHtml(ui.copied)}')">📶 Wi-Fi: ${escHtml(space.wifi)} · ${escHtml(ui.copy)}</button>`
                  : ''
              }
              ${
                space.whatsapp
                  ? `<a href="https://wa.me/${escHtml(space.whatsapp.replace(/[^0-9]/g, ''))}" target="_blank" rel="noopener" class="btn btn-primary btn-sm btn-pill">💬 WhatsApp</a>`
                  : ''
              }
              ${
                space.phone
                  ? `<a href="tel:${escHtml(space.phone)}" class="btn btn-sm btn-pill">📞 ${escHtml(ui.call)}</a>`
                  : ''
              }
              ${
                space.maps_url
                  ? `<a href="${escHtml(space.maps_url)}" target="_blank" rel="noopener" class="btn btn-sm btn-pill">📍 ${escHtml(ui.maps)}</a>`
                  : ''
              }
            </div>`
          : ''
      }

      ${sectionsHtml}

      <div style="margin-top:32px; padding-top:18px; border-top:1px solid var(--border); text-align:center;">
        <a href="/studio" style="font-size:0.84rem; color:var(--ink-muted); text-decoration:none; font-weight:600;">
          ${escHtml(ui.madeWith)} <strong style="color:var(--ink);">taptuto</strong> · ${escHtml(ui.createFree)}
        </a>
      </div>
    </main>
  </div>

  <dialog id="qr-dialog" closedby="any" aria-labelledby="qr-title">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
      <h1 id="qr-title" style="font-size:1.15rem; font-weight:700;">${escHtml(ui.qrTitle)}</h1>
      <button type="button" class="btn btn-soft btn-icon" onclick="document.getElementById('qr-dialog').close()" aria-label="Close">✕</button>
    </div>
    <div style="text-align:center;">
      <img src="/qr?url=${encodeURIComponent(hubUrl)}" alt="QR Code" width="180" height="180" style="border:1px solid var(--border); border-radius:16px; padding:10px; background:#FFF;" />
      <div style="font-size:0.84rem; color:var(--ink-muted); margin:10px 0 14px; word-break:break-all;">${escHtml(hubUrl)}</div>
      <div style="display:flex; gap:8px; justify-content:center; margin-bottom:16px;">
        <button type="button" class="btn btn-sm btn-pill" onclick="copyVal('${escHtml(hubUrl)}', '${escHtml(ui.linkCopied)}')">${escHtml(ui.copyLink)}</button>
        <button type="button" class="btn btn-dark btn-sm btn-pill" onclick="window.print()">${escHtml(ui.printSticker)}</button>
      </div>
    </div>
    <div id="printable-sticker" class="qr-sticker">
      <img src="/qr?url=${encodeURIComponent(hubUrl)}" alt="QR" width="76" height="76" />
      <div style="text-align:left;">
        <div style="font-weight:800; font-size:1rem;">${escHtml(space.name)}</div>
        <div style="font-size:0.84rem; color:var(--ink-muted);">${escHtml(ui.scanHubHint)}</div>
        <div style="font-size:0.75rem; color:var(--accent); font-weight:700; margin-top:3px;">taptuto</div>
      </div>
    </div>
  </dialog>`;

  return layout(
    `${space.name} — Taptuto`,
    body,
    `<script>initLightDismiss(document.getElementById('qr-dialog'));</script>`,
    true
  );
}

/* =========================================================================
   3. PURE GUEST GUIDE (/g/:slug) — HOTSPOTS / STEPS / MEMO
   ========================================================================= */
export function renderGuideReader(guide: Guide, space: Space | null, lang: Lang, origin: string): string {
  const ui = UI_I18N[lang];
  const guideUrl = `${origin}/g/${guide.slug}`;
  const title = tText(guide.title, lang);
  const summary = tText(guide.summary, lang);
  const itemsJson = JSON.stringify(guide.items).replace(/</g, '\\u003c');
  const sceneSvg = guide.scene_key && SCENES[guide.scene_key] ? SCENES[guide.scene_key] : '';
  const uiJson = JSON.stringify(ui);

  const body = `
  <div class="page-shell">
    <header class="topbar">
      <div class="topbar-inner">
        ${
          space
            ? `<a href="/h/${escHtml(space.slug)}?lang=${lang}" class="btn btn-soft btn-sm btn-pill">← ${escHtml(space.name)}</a>`
            : `<a href="/" class="brand"><span class="brand-mark">T</span><span>taptuto</span></a>`
        }
        <div style="display:flex; gap:8px; align-items:center;">
          <button type="button" class="btn btn-soft btn-sm btn-pill" onclick="document.getElementById('qr-dialog').showModal()">QR</button>
          <select class="lang-select" aria-label="Langue" onchange="location.href='?lang='+this.value">
            ${(['fr', 'en', 'es', 'de'] as Lang[])
              .map((l) => `<option value="${l}" ${l === lang ? 'selected' : ''}>${l.toUpperCase()}</option>`)
              .join('')}
          </select>
        </div>
      </div>
    </header>

    <main style="flex:1; padding:18px 16px calc(32px + env(safe-area-inset-bottom, 0px));">
      <h1 class="font-editorial" style="font-size:1.65rem; font-weight:700; line-height:1.12;">${escHtml(title)}</h1>
      ${summary ? `<p style="margin:6px 0 16px; color:var(--ink-muted); font-size:0.93rem;">${escHtml(summary)}</p>` : '<div style="height:12px;"></div>'}

      <div id="guide-root"></div>

      <div style="margin-top:32px; padding-top:18px; border-top:1px solid var(--border); text-align:center;">
        <a href="/studio" style="font-size:0.84rem; color:var(--ink-muted); text-decoration:none; font-weight:600;">
          ${escHtml(ui.madeWith)} <strong style="color:var(--ink);">taptuto</strong> · ${escHtml(ui.createFree)}
        </a>
      </div>
    </main>
  </div>

  <dialog id="qr-dialog" closedby="any" aria-labelledby="qr-title">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
      <h1 id="qr-title" style="font-size:1.15rem; font-weight:700;">${escHtml(ui.qrTitle)}</h1>
      <button type="button" class="btn btn-soft btn-icon" onclick="document.getElementById('qr-dialog').close()" aria-label="Close">✕</button>
    </div>
    <div style="text-align:center;">
      <img src="/qr?url=${encodeURIComponent(guideUrl)}" alt="QR Code" width="180" height="180" style="border:1px solid var(--border); border-radius:16px; padding:10px; background:#FFF;" />
      <div style="font-size:0.84rem; color:var(--ink-muted); margin:10px 0 14px; word-break:break-all;">${escHtml(guideUrl)}</div>
      <div style="display:flex; gap:8px; justify-content:center; margin-bottom:16px;">
        <button type="button" class="btn btn-sm btn-pill" onclick="copyVal('${escHtml(guideUrl)}', '${escHtml(ui.linkCopied)}')">${escHtml(ui.copyLink)}</button>
        <button type="button" class="btn btn-dark btn-sm btn-pill" onclick="window.print()">${escHtml(ui.printSticker)}</button>
      </div>
    </div>
    <div id="printable-sticker" class="qr-sticker">
      <img src="/qr?url=${encodeURIComponent(guideUrl)}" alt="QR" width="76" height="76" />
      <div style="text-align:left;">
        <div style="font-weight:800; font-size:0.98rem;">${escHtml(title)}</div>
        <div style="font-size:0.83rem; color:var(--ink-muted);">${escHtml(ui.scanGuideHint)}</div>
        <div style="font-size:0.75rem; color:var(--accent); font-weight:700; margin-top:3px;">taptuto</div>
      </div>
    </div>
  </dialog>`;

  const script = `<script>
    initLightDismiss(document.getElementById('qr-dialog'));
    const LANG = ${JSON.stringify(lang)};
    const UI = ${uiJson};
    const FORMAT = ${JSON.stringify(guide.format)};
    const IMAGE_URL = ${JSON.stringify(guide.image_url || '')};
    const SCENE_SVG = ${JSON.stringify(sceneSvg)};
    const ITEMS = ${itemsJson};
    let idx = 0;

    function loc(v) { return typeof v === 'string' ? v : (v && (v[LANG] || v.fr || v.en || v.es || Object.values(v)[0])) || ''; }
    function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
    function shortPillTitle(s) {
      const clean = (s || '').replace(/^\\d+\\.\\s*/, '').trim();
      const words = clean.split(/\\s+/);
      return words.slice(0, 2).join(' ') || UI.step;
    }

    function renderAction(a) {
      if (!a || !a.value) return '';
      if (a.type === 'copy') {
        return \`<div style="display:inline-flex; align-items:center; gap:8px; margin-top:10px; padding:6px 10px; background:var(--surface); border-radius:10px; border:1px solid var(--border);">
          <code style="font-weight:700; font-size:0.9rem;">\${esc(a.value)}</code>
          <button type="button" class="btn btn-dark btn-sm btn-pill" style="padding:4px 10px; min-block-size:30px;" onclick="copyVal('\${esc(a.value)}', '\${esc(UI.copied)}')">\${esc(UI.copy)}</button>
        </div>\`;
      }
      if (a.type === 'call') {
        return \`<div style="margin-top:10px;"><a href="tel:\${esc(a.value)}" class="btn btn-primary btn-sm btn-pill">📞 \${esc(UI.call)} · \${esc(a.value)}</a></div>\`;
      }
      if (a.type === 'whatsapp') {
        return \`<div style="margin-top:10px;"><a href="https://wa.me/\${esc(a.value.replace(/[^0-9]/g,''))}" target="_blank" rel="noopener" class="btn btn-primary btn-sm btn-pill">💬 WhatsApp</a></div>\`;
      }
      if (a.type === 'map' || a.type === 'link') {
        return \`<div style="margin-top:10px;"><a href="\${esc(a.value)}" target="_blank" rel="noopener" class="btn btn-sm btn-pill">↗ \${esc(UI.open)}</a></div>\`;
      }
      return '';
    }

    function renderGuide() {
      const root = document.getElementById('guide-root');
      if (!ITEMS.length) { root.innerHTML = '<p style="color:var(--ink-muted);">' + esc(UI.noItems) + '</p>'; return; }

      if (FORMAT === 'memo') {
        root.innerHTML = '<div style="display:grid; gap:12px;">' + ITEMS.map((it) => {
          const spoken = (loc(it.title) + '. ' + loc(it.text)).replace(/'/g, "\\\\'");
          return \`<div class="card" style="padding:16px; display:flex; gap:14px; align-items:flex-start;">
            <div style="width:42px; height:42px; border-radius:12px; background:var(--surface); display:flex; align-items:center; justify-content:center; font-size:1.3rem; flex-shrink:0;">\${esc(it.icon || '✨')}</div>
            <div style="flex:1; min-width:0;">
              <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
                <div style="font-weight:700; font-size:0.98rem;">\${esc(loc(it.title))}</div>
                <button type="button" class="btn btn-soft btn-icon" style="width:32px; height:32px; min-block-size:32px;" onclick="speakBrief('\${spoken}', LANG)" aria-label="\${esc(UI.listen)}">🔊</button>
              </div>
              \${it.badge ? \`<span class="chip" style="margin-top:4px;">\${esc(it.badge)}</span>\` : ''}
              <p style="margin:6px 0 0; font-size:0.92rem; color:var(--ink-muted);">\${esc(loc(it.text))}</p>
              \${renderAction(it.action)}
            </div>
          </div>\`;
        }).join('') + '</div>';
        return;
      }

      const it = ITEMS[idx] || ITEMS[0];
      const bg = IMAGE_URL ? \`<img src="\${esc(IMAGE_URL)}" alt="Photo" />\` : SCENE_SVG;
      const pins = FORMAT === 'hotspots'
        ? ITEMS.map((s, i) => \`<button type="button" class="hotspot sc-\${(i%6)+1} \${i===idx?'selected':''}" style="left:\${s.x||50}%; top:\${s.y||50}%;" onclick="goStep(\${i})" aria-label="\${esc(UI.step)} \${i+1}">\${i+1}</button>\`).join('')
        : \`<div style="position:absolute; top:12px; left:12px; background:rgba(31,29,27,0.86); color:#FFF; padding:5px 12px; border-radius:999px; font-size:0.78rem; font-weight:700;">\${esc(UI.step)} \${idx+1} / \${ITEMS.length}</div>\`;

      const stepPills = ITEMS.map((s, i) => \`
        <button type="button" class="step-pill sc-\${(i%6)+1} \${i===idx?'active':''}" onclick="goStep(\${i})">
          <span class="step-pill-num">\${i+1}</span>
          <span>\${esc(shortPillTitle(loc(s.title)))}</span>
        </button>
      \`).join('');

      const spoken = (loc(it.title) + '. ' + loc(it.text)).replace(/'/g, "\\\\'");
      const colorClass = 'sc-' + ((idx % 6) + 1);

      root.innerHTML = \`
        <div class="visual-frame">\${bg}\${pins}</div>
        <div class="step-pills" role="tablist" aria-label="Steps">\${stepPills}</div>
        <div class="card-elevated \${colorClass}" style="padding:18px 18px 16px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:6px;">
            <span style="font-size:0.74rem; font-weight:800; letter-spacing:0.06em; text-transform:uppercase; color:var(--pin-color);">
              \${esc(UI.step)} \${idx+1} / \${ITEMS.length}
            </span>
            <button type="button" class="btn btn-soft btn-icon" style="width:34px; height:34px; min-block-size:34px;" onclick="speakBrief('\${spoken}', LANG)" aria-label="\${esc(UI.listen)}">🔊</button>
          </div>
          <h2 style="font-size:1.12rem; font-weight:700; line-height:1.25;">\${esc(loc(it.title))}</h2>
          <p style="margin:8px 0 0; color:var(--ink-muted); font-size:0.96rem; line-height:1.55;">\${esc(loc(it.text))}</p>
          \${renderAction(it.action)}
          \${ITEMS.length > 1 ? \`
            <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-top:18px; padding-top:14px; border-top:1px solid var(--border);">
              \${idx > 0
                ? \`<button type="button" class="btn btn-soft btn-sm btn-pill" onclick="goStep(\${idx-1})">\${esc(UI.prev)}</button>\`
                : '<span></span>'}
              \${idx < ITEMS.length - 1
                ? \`<button type="button" class="btn btn-primary btn-sm btn-pill" onclick="goStep(\${idx+1})">\${esc(UI.next)}</button>\`
                : \`<button type="button" class="btn btn-soft btn-sm btn-pill" onclick="goStep(0)">\${esc(UI.restart)}</button>\`}
            </div>
          \` : ''}
        </div>
      \`;
    }
    function goStep(i) { idx = i; renderGuide(); }
    renderGuide();
  </script>`;

  return layout(`${title} — Taptuto`, body, script, true);
}

/* =========================================================================
   4. LOGIN PAGE (/login) — GOOGLE OAUTH + MAGIC LINK
   ========================================================================= */
export function renderLogin(origin: string, err?: string): string {
  const errMsg =
    err === 'google_not_configured'
      ? `Google OAuth n’est pas encore activé sur ce Worker. Ajoutez GOOGLE_CLIENT_ID et GOOGLE_CLIENT_SECRET (redirect URI : ${origin}/auth/google/callback) ou utilisez le Magic Link ci-dessous.`
      : err === 'google_failed'
      ? 'La connexion Google a échoué. Réessayez ou utilisez le Magic Link.'
      : err === 'invalid_token'
      ? 'Ce lien magique a expiré ou a déjà été utilisé. Demandez-en un nouveau.'
      : '';

  const body = `
  <div class="page-shell" style="max-width:460px;">
    <header class="topbar">
      <div class="topbar-inner">
        <a href="/" class="brand">
          <span class="brand-mark">T</span>
          <span>taptuto</span>
        </a>
        <a href="/" class="btn btn-soft btn-sm btn-pill">← Accueil</a>
      </div>
    </header>

    <main style="flex:1; padding:28px 18px calc(40px + env(safe-area-inset-bottom, 0px)); display:flex; flex-direction:column; justify-content:center;">
      <div class="card-elevated" style="padding:26px 22px;">
        <h1 class="font-editorial" style="font-size:1.75rem; font-weight:700; margin-bottom:6px;">Connexion</h1>
        <p style="margin:0 0 20px; font-size:0.92rem; color:var(--ink-muted);">
          Créez vos guides en 30 secondes. Gratuit jusqu’à 1 lieu et 5 guides.
        </p>

        ${
          errMsg
            ? `<div style="padding:12px 14px; border-radius:12px; background:var(--accent-soft); color:var(--accent-hover); font-size:0.86rem; font-weight:600; margin-bottom:16px;">${escHtml(errMsg)}</div>`
            : ''
        }

        <!-- Google OAuth -->
        <a href="/auth/google" class="btn btn-pill" style="width:100%; padding:12px; font-size:0.95rem; margin-bottom:16px;">
          <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.5v2.9h3.9c2.3-2.1 3.5-5.2 3.5-8.6z"/>
            <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-2.9c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3c2 4 6.1 6.7 10.8 6.7z"/>
            <path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3v-3H1.2C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l4-3z"/>
            <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l4 3c.9-2.9 3.6-4.9 6.8-4.9z"/>
          </svg>
          Continuer avec Google
        </a>

        <div style="display:flex; align-items:center; gap:10px; margin-bottom:16px; color:var(--ink-muted); font-size:0.8rem;">
          <span style="flex:1; height:1px; background:var(--border);"></span>
          <span>ou par Magic Link (sans mot de passe)</span>
          <span style="flex:1; height:1px; background:var(--border);"></span>
        </div>

        <!-- Magic Link Form -->
        <form id="magic-form" style="display:grid; gap:10px;">
          <input id="magic-email" type="email" required class="input" placeholder="votre@email.com" autocomplete="email" />
          <button type="submit" id="magic-btn" class="btn btn-primary btn-pill" style="width:100%; padding:12px;">
            Recevoir mon lien magique →
          </button>
        </form>

        <div id="magic-result" style="display:none; margin-top:14px; padding:14px; border-radius:14px; background:var(--green-soft); color:var(--green); font-size:0.88rem; font-weight:600;"></div>
      </div>

      <!-- Résumé Gratuit vs Pro -->
      <div class="card" style="padding:16px 18px; margin-top:14px; display:grid; grid-template-columns:1fr 1fr; gap:12px; font-size:0.82rem;">
        <div>
          <div style="font-weight:800; margin-bottom:4px;">Gratuit · 0 €</div>
          <div style="color:var(--ink-muted);">1 lieu · 5 guides · 10 IA/mois · QR illimités</div>
        </div>
        <div style="border-left:1px solid var(--border); padding-left:12px;">
          <div style="font-weight:800; color:var(--accent); margin-bottom:4px;">Pro · 9 €/mois</div>
          <div style="color:var(--ink-muted);">Lieux, guides & IA illimités</div>
        </div>
      </div>
    </main>
  </div>`;

  const script = `<script>
    document.getElementById('magic-form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('magic-email').value.trim();
      const btn = document.getElementById('magic-btn');
      const box = document.getElementById('magic-result');
      btn.disabled = true;
      btn.textContent = 'Envoi en cours...';
      try {
        const res = await fetch('/auth/magic', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email })
        });
        const data = await res.json();
        box.style.display = 'block';
        if (data.ok && data.previewUrl) {
          box.innerHTML = 'Lien généré (mode preview avant domaine email) : <br/><a href="' + data.previewUrl + '" class="btn btn-primary btn-sm btn-pill" style="margin-top:8px;">Ouvrir mon lien magique →</a>';
        } else if (data.ok) {
          box.textContent = '✓ Lien envoyé à ' + email + ' ! Vérifiez votre boîte mail (valable 15 min).';
        } else {
          box.style.background = 'var(--accent-soft)';
          box.style.color = 'var(--accent-hover)';
          box.textContent = data.error || 'Erreur lors de l’envoi.';
        }
      } catch (_) {
        showToast('Erreur réseau');
      } finally {
        btn.disabled = false;
        btn.textContent = 'Recevoir mon lien magique →';
      }
    });
  </script>`;

  return layout('Connexion — Taptuto', body, script, true);
}

/* =========================================================================
   5. MAGIC BOX CREATOR STUDIO (/studio) — AUTH + FREE/PRO LIMITS
   ========================================================================= */
export function renderStudio(
  user: AuthUser,
  usage: UserUsage,
  spaces: Space[],
  myGuides: Guide[],
  origin: string
): string {
  const isPro = user.plan === 'pro';
  const spacesOptions = spaces.length
    ? spaces.map((s) => `<option value="${escHtml(s.id)}">${escHtml(s.name)}</option>`).join('')
    : '<option value="">— Créez votre premier lieu ci-contre —</option>';

  const myGuidesHtml = myGuides.length
    ? myGuides
        .map(
          (g) => `
          <div class="card" style="padding:13px 15px; display:flex; align-items:center; justify-content:space-between; gap:10px;">
            <div style="min-width:0;">
              <div style="font-weight:700; font-size:0.95rem; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escHtml(tText(g.title, 'fr'))}</div>
              <div style="font-size:0.8rem; color:var(--ink-muted);">${g.format === 'memo' ? '📋 Fiche info' : '📷 Guide photo'} · ${g.views || 0} vues</div>
            </div>
            <div style="display:flex; gap:6px; flex-shrink:0;">
              <a href="/g/${escHtml(g.slug)}" class="btn btn-soft btn-sm btn-pill">Voir ↗</a>
              <button type="button" class="btn btn-soft btn-sm btn-pill" onclick="deleteGuide('${escHtml(g.id)}')" aria-label="Supprimer">🗑️</button>
            </div>
          </div>`
        )
        .join('')
    : `<div class="card-soft" style="padding:16px; text-align:center; font-size:0.88rem; color:var(--ink-muted);">Aucun guide pour l’instant. Créez le premier ci-dessus !</div>`;

  const body = `
  <div class="page-shell" style="max-width:600px;">
    <header class="topbar">
      <div class="topbar-inner">
        <a href="/" class="brand">
          <span class="brand-mark">T</span>
          <span>Studio</span>
        </a>
        <div style="display:flex; gap:8px; align-items:center;">
          <span class="chip ${isPro ? 'chip-green' : 'chip-accent'}" style="cursor:pointer;" onclick="document.getElementById('plan-dialog').showModal()">
            ${isPro ? '✦ Pro' : 'Gratuit · Passer Pro'}
          </span>
          <a href="/auth/logout" class="btn btn-soft btn-sm btn-pill" title="${escHtml(user.email)}">Sortir</a>
        </div>
      </div>
    </header>

    <main style="flex:1; padding:18px 16px calc(40px + env(safe-area-inset-bottom, 0px));">
      <!-- Compteur de plan clair -->
      <div class="card" style="padding:12px 15px; margin-bottom:14px; display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:8px; font-size:0.82rem;">
        <div>
          <strong>${escHtml(user.name || user.email)}</strong>
          <div style="color:var(--ink-muted);">
            Lieux : <strong>${usage.spacesCount}/${isPro ? '∞' : usage.limits.maxSpaces}</strong> ·
            Guides : <strong>${usage.guidesCount}/${isPro ? '∞' : usage.limits.maxGuides}</strong> ·
            IA : <strong>${usage.aiUsesMonth}/${isPro ? '∞' : usage.limits.maxAiPerMonth}</strong>/mois
          </div>
        </div>
        ${!isPro ? `<button type="button" class="btn btn-primary btn-sm btn-pill" onclick="document.getElementById('plan-dialog').showModal()">Passer Pro · 9€</button>` : ''}
      </div>

      <!-- 1. Choix du Lieu (Hub) -->
      <div style="display:flex; gap:8px; align-items:center; margin-bottom:16px;">
        <select id="space-select" class="select" aria-label="Choisir le lieu" style="flex:1;">
          ${spacesOptions}
        </select>
        <button type="button" class="btn btn-sm btn-pill" onclick="document.getElementById('new-space-dialog').showModal()">+ Nouveau lieu</button>
      </div>

      <!-- 2. CRÉATION RAPIDE -->
      <div class="card-elevated" style="padding:20px; margin-bottom:20px;">
        <div style="margin-bottom:12px;">
          <h1 class="font-editorial" style="font-size:1.35rem; font-weight:700;">Nouveau guide</h1>
          <p style="margin:2px 0 0; font-size:0.86rem; color:var(--ink-muted);">Photo + pastilles 1-2-3 (optionnel), voix ou texte/lien. L’IA structure et traduit.</p>
        </div>

        <div style="display:grid; grid-template-columns: repeat(3, 1fr); gap:8px; margin-bottom:14px;">
          <button type="button" id="btn-voice" class="btn btn-soft btn-sm" style="flex-direction:column; padding:12px 6px; gap:4px;" onclick="toggleVoice()">
            <span style="font-size:1.25rem;">🎙️</span>
            <span id="voice-lbl">Parler</span>
          </button>

          <label class="btn btn-soft btn-sm" style="flex-direction:column; padding:12px 6px; gap:4px;">
            <span style="font-size:1.25rem;">📷</span>
            <span>Photo</span>
            <input type="file" accept="image/*" capture="environment" style="display:none;" onchange="handlePhoto(event)" />
          </label>

          <label class="btn btn-soft btn-sm" style="flex-direction:column; padding:12px 6px; gap:4px;">
            <span style="font-size:1.25rem;">📄</span>
            <span>Texte/PDF</span>
            <input type="file" accept=".txt,.md,.pdf,text/plain" style="display:none;" onchange="handleFileImport(event)" />
          </label>
        </div>

        <div id="photo-zone" style="display:none; margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span style="font-size:0.82rem; font-weight:600; color:var(--ink-muted);">Touchez la photo pour poser 1, 2, 3</span>
            <button type="button" class="btn btn-soft btn-sm" style="padding:4px 10px; min-block-size:28px;" onclick="clearPhoto()">Retirer</button>
          </div>
          <div id="photo-canvas" class="visual-frame" style="cursor:crosshair;" onclick="addPin(event)"></div>
        </div>

        <textarea id="magic-input" class="textarea" rows="4"
          placeholder="Dictez, collez vos notes (ex: Wi-Fi Soleil26, douche 9h-17h, plombier 06 12 34 56 78) ou collez une URL (https://...)"></textarea>

        <button type="button" id="btn-generate" class="btn btn-primary btn-pill" style="width:100%; margin-top:12px; padding:13px;" onclick="runMagic()">
          Structurer & traduire (FR · EN · ES · DE)
        </button>
      </div>

      <!-- 3. APERÇU + PUBLICATION -->
      <div id="preview-section" style="display:none; margin-bottom:20px;">
        <div class="card" style="padding:18px; margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
            <span class="chip chip-green" id="ai-badge">✓ Prêt · FR / EN / ES / DE</span>
            <span class="chip" id="cat-badge">Info</span>
          </div>

          <input id="edit-title" class="input" style="font-weight:700; font-size:1.05rem; margin-bottom:10px;" />
          <div id="preview-items" style="display:grid; gap:10px; margin-bottom:14px;"></div>

          <div style="display:flex; gap:8px; padding-top:12px; border-top:1px solid var(--border);">
            <input id="edit-instruction" class="input" placeholder="Ex: Change le Wi-Fi en Ete2026..." style="flex:1; padding:8px 12px;" />
            <button type="button" class="btn btn-sm" onclick="runMagicEdit()">Modifier</button>
          </div>
        </div>

        <button type="button" id="btn-publish" class="btn btn-dark btn-pill" style="width:100%; padding:14px; font-size:0.98rem;" onclick="publishNow()">
          Publier & générer le QR Code →
        </button>
      </div>

      <div id="published-card" class="card-elevated" style="display:none; padding:20px; text-align:center; margin-bottom:20px;"></div>

      <!-- 4. MES GUIDES -->
      <div class="section-label">Mes guides (${myGuides.length})</div>
      <div style="display:grid; gap:10px;">
        ${myGuidesHtml}
      </div>
    </main>
  </div>

  <!-- Modal Nouveau Lieu -->
  <dialog id="new-space-dialog" closedby="any" aria-labelledby="ns-title">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
      <h1 id="ns-title" style="font-size:1.15rem; font-weight:700;">Nouveau Lieu (Hub)</h1>
      <button type="button" class="btn btn-soft btn-icon" onclick="document.getElementById('new-space-dialog').close()">✕</button>
    </div>
    <div style="display:grid; gap:10px;">
      <input id="ns-name" class="input" placeholder="Nom du lieu (ex: Appart Lyon, Chalet...)" />
      <input id="ns-sub" class="input" placeholder="Phrase d’accueil courte (optionnel)" />
      <input id="ns-wifi" class="input" placeholder="Mot de passe Wi-Fi (optionnel)" />
      <input id="ns-wa" class="input" placeholder="WhatsApp / Tél (ex: +33612345678)" />
      <button type="button" class="btn btn-primary btn-pill" onclick="createSpace()">Créer le lieu</button>
    </div>
  </dialog>

  <!-- Modal Plan Gratuit vs Pro -->
  <dialog id="plan-dialog" closedby="any" aria-labelledby="plan-title">
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <h1 id="plan-title" class="font-editorial" style="font-size:1.35rem;">Passer à Taptuto Pro</h1>
      <button type="button" class="btn btn-soft btn-icon" onclick="document.getElementById('plan-dialog').close()">✕</button>
    </div>
    <p style="margin:0 0 14px; font-size:0.9rem; color:var(--ink-muted);">
      Débloquez tous vos logements, guides et traductions IA sans limite.
    </p>
    <div style="display:grid; gap:10px; margin-bottom:16px;">
      <div class="card-soft" style="padding:12px 14px;">
        <strong>Gratuit — 0 €</strong>
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-top:2px;">1 lieu · 5 guides · 10 générations IA / mois · QR illimités</div>
      </div>
      <div class="card" style="padding:14px; border-color:var(--accent);">
        <strong style="color:var(--accent);">Pro — 9 € / mois</strong>
        <div style="font-size:0.84rem; color:var(--ink-muted); margin-top:2px;">✓ Lieux illimités · ✓ Guides illimités · ✓ IA & traductions illimitées</div>
      </div>
    </div>
    <a href="mailto:hello@taptuto.com?subject=Upgrade%20Taptuto%20Pro" class="btn btn-primary btn-pill" style="width:100%; padding:12px;">Activer Pro (Stripe bientôt branché) →</a>
  </dialog>`;

  const script = `<script>
    initLightDismiss(document.getElementById('new-space-dialog'));
    initLightDismiss(document.getElementById('plan-dialog'));
    const ORIGIN = ${JSON.stringify(origin)};
    let uploadedUrl = '';
    let hotspots = [];
    let generated = null;
    let isRec = false;
    let mediaRec = null;

    function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

    function checkUpgrade(res, data) {
      if (res.status === 402 || (data && data.upgradeRequired)) {
        showToast(data.error || 'Limite du plan Gratuit atteinte');
        document.getElementById('plan-dialog').showModal();
        return true;
      }
      return false;
    }

    async function compressToWebp(file) {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const maxW = 1280;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
          canvas.toBlob((blob) => resolve(blob || file), 'image/webp', 0.8);
        };
        img.onerror = () => resolve(file);
        img.src = URL.createObjectURL(file);
      });
    }

    async function handlePhoto(e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      showToast('Envoi photo...');
      const webp = await compressToWebp(file);
      const fd = new FormData();
      fd.append('file', webp, 'photo.webp');
      try {
        const res = await fetch('/api/upload', { method: 'POST', body: fd });
        const data = await res.json();
        if (data.url) {
          uploadedUrl = data.url;
          hotspots = [];
          renderPhotoCanvas();
          showToast('Photo prête ✓');
        }
      } catch (_) { showToast('Erreur upload'); }
    }

    function clearPhoto() {
      uploadedUrl = '';
      hotspots = [];
      document.getElementById('photo-zone').style.display = 'none';
    }

    function renderPhotoCanvas() {
      const zone = document.getElementById('photo-zone');
      const canvas = document.getElementById('photo-canvas');
      if (!uploadedUrl) { zone.style.display = 'none'; return; }
      zone.style.display = 'block';
      canvas.innerHTML = \`<img src="\${esc(uploadedUrl)}" alt="Photo" style="pointer-events:none;" />\` +
        hotspots.map((h, i) => \`<button type="button" class="hotspot sc-\${(i%6)+1} selected" style="left:\${h.x}%; top:\${h.y}%;" onclick="removePin(event, \${i})">\${i+1}</button>\`).join('');
    }

    function addPin(e) {
      if (e.target.closest('.hotspot') || hotspots.length >= 6) return;
      const r = e.currentTarget.getBoundingClientRect();
      const x = Math.max(8, Math.min(92, Math.round(((e.clientX - r.left) / r.width) * 100)));
      const y = Math.max(10, Math.min(90, Math.round(((e.clientY - r.top) / r.height) * 100)));
      hotspots.push({ x, y });
      renderPhotoCanvas();
    }

    function removePin(e, i) { e.stopPropagation(); hotspots.splice(i, 1); renderPhotoCanvas(); }

    async function handleFileImport(e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const text = await f.text();
      document.getElementById('magic-input').value = text.replace(/[^\\x20-\\x7E\\xA0-\\u024F\\n]/g, ' ').replace(/\\s+/g, ' ').trim().slice(0, 4500);
      showToast('Document importé ✓');
    }

    async function toggleVoice() {
      const lbl = document.getElementById('voice-lbl');
      const btn = document.getElementById('btn-voice');
      if (isRec && mediaRec) {
        mediaRec.stop();
        isRec = false;
        lbl.textContent = 'Transcription...';
        btn.classList.remove('btn-primary');
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const chunks = [];
        mediaRec = new MediaRecorder(stream);
        mediaRec.ondataavailable = (ev) => chunks.push(ev.data);
        mediaRec.onstop = async () => {
          stream.getTracks().forEach((tr) => tr.stop());
          const res = await fetch('/api/ai/transcribe', { method: 'POST', body: new Blob(chunks, { type: 'audio/webm' }) });
          const data = await res.json();
          lbl.textContent = 'Parler';
          if (data.text) {
            const box = document.getElementById('magic-input');
            box.value = (box.value ? box.value + '\\n' : '') + data.text;
            showToast('Voix transcrite ✓');
          }
        };
        mediaRec.start();
        isRec = true;
        lbl.textContent = 'Arrêter ●';
        btn.classList.add('btn-primary');
      } catch (_) { showToast('Autorisez le micro pour dicter'); }
    }

    async function runMagic() {
      const rawText = document.getElementById('magic-input').value.trim();
      if (!rawText && !uploadedUrl) { showToast('Ajoutez une voix, photo, texte ou URL'); return; }
      const btn = document.getElementById('btn-generate');
      btn.textContent = '⏳ Structuration IA...';
      btn.disabled = true;
      try {
        const res = await fetch('/api/ai/magic', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rawText, hasPhoto: !!uploadedUrl, hotspots })
        });
        const data = await res.json();
        if (checkUpgrade(res, data)) return;
        generated = data;
        renderPreview();
      } catch (_) { showToast('Erreur IA'); }
      finally {
        btn.textContent = 'Structurer & traduire (FR · EN · ES · DE)';
        btn.disabled = false;
      }
    }

    async function runMagicEdit() {
      const instr = document.getElementById('edit-instruction').value.trim();
      if (!instr || !generated) return;
      showToast('Mise à jour IA...');
      const res = await fetch('/api/ai/magic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rawText: document.getElementById('magic-input').value, hasPhoto: !!uploadedUrl, hotspots, editInstruction: instr, currentGuide: generated })
      });
      const data = await res.json();
      if (checkUpgrade(res, data)) return;
      generated = data;
      document.getElementById('edit-instruction').value = '';
      renderPreview();
      showToast('Mis à jour ✓');
    }

    function renderPreview() {
      if (!generated) return;
      document.getElementById('preview-section').style.display = 'block';
      document.getElementById('published-card').style.display = 'none';
      document.getElementById('cat-badge').textContent = generated.category || 'info';
      document.getElementById('edit-title').value = generated.title?.fr || generated.title?.en || 'Mon Guide';
      document.getElementById('preview-items').innerHTML = (generated.items || []).map((it, i) => \`
        <div class="card-soft" style="padding:12px;">
          <div style="font-weight:700; font-size:0.93rem;">\${it.icon || (i+1)+'.'} \${esc(it.title?.fr || '')}</div>
          <div style="font-size:0.86rem; color:var(--ink-muted); margin-top:3px;">\${esc(it.text?.fr || '')}</div>
          \${it.action ? \`<span class="chip chip-accent" style="margin-top:6px;">Bouton auto : \${esc(it.action.type)} → \${esc(it.action.value)}</span>\` : ''}
        </div>
      \`).join('');
    }

    async function publishNow() {
      if (!generated) return;
      let spaceId = document.getElementById('space-select').value;
      if (!spaceId) {
        document.getElementById('new-space-dialog').showModal();
        showToast('Créez d’abord votre lieu');
        return;
      }
      const titleFr = document.getElementById('edit-title').value.trim();
      if (titleFr && generated.title) generated.title.fr = titleFr;
      const res = await fetch('/api/guides', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          space_id: spaceId,
          category: generated.category,
          format: generated.format,
          image_url: uploadedUrl,
          title: generated.title,
          summary: generated.summary,
          items: generated.items
        })
      });
      const saved = await res.json();
      if (checkUpgrade(res, saved)) return;
      if (saved.slug) {
        const liveUrl = ORIGIN + '/g/' + saved.slug;
        const pub = document.getElementById('published-card');
        pub.style.display = 'block';
        pub.innerHTML = \`
          <div class="chip chip-green" style="margin-bottom:10px;">✓ Publié</div>
          <h2 style="font-size:1.2rem; margin-bottom:12px;">Votre guide est en ligne</h2>
          <img src="/qr?url=\${encodeURIComponent(liveUrl)}" width="168" height="168" alt="QR" style="border:1px solid var(--border); border-radius:16px; padding:10px;" />
          <div style="font-size:0.85rem; color:var(--ink-muted); margin:10px 0 14px; word-break:break-all;">\${esc(liveUrl)}</div>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
            <a href="/g/\${esc(saved.slug)}" class="btn btn-primary btn-sm btn-pill">Ouvrir ↗</a>
            <button type="button" class="btn btn-sm btn-pill" onclick="copyVal('\${esc(liveUrl)}', 'Lien copié ✓')">Copier le lien</button>
          </div>
        \`;
        pub.scrollIntoView({ behavior: 'smooth' });
      }
    }

    async function createSpace() {
      const name = document.getElementById('ns-name').value.trim();
      if (!name) return;
      const res = await fetch('/api/spaces', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          subtitle: document.getElementById('ns-sub').value.trim(),
          wifi: document.getElementById('ns-wifi').value.trim(),
          whatsapp: document.getElementById('ns-wa').value.trim()
        })
      });
      const sp = await res.json();
      if (checkUpgrade(res, sp)) return;
      if (sp.id) {
        location.reload();
      }
    }

    async function deleteGuide(id) {
      if (!confirm('Supprimer ce guide ?')) return;
      const res = await fetch('/api/guides/' + encodeURIComponent(id), { method: 'DELETE' });
      if (res.ok) location.reload();
    }
  </script>`;

  return layout('Studio — Taptuto', body, script, true);
}
