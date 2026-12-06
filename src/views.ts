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
   1. LANDING PAGE (STRAIGHT TO THE POINT, ZERO FLUFF, SHOW BY EXAMPLE)
   ========================================================================= */
export function renderLanding(spaces: Space[]): string {
  const usageLabels: Record<string, string> = {
    'olas-de-chile': 'Camping & Écolodge',
    'maison-des-tilleuls': 'Propriétaire → Locataire',
    'aji-hostal': 'Hostel & Airbnb',
  };

  const demoCards = spaces
    .slice(0, 3)
    .map(
      (s) => `
      <a href="/h/${escHtml(s.slug)}" class="card" style="overflow:hidden; text-decoration:none; display:flex; flex-direction:column; justify-content:space-between; transition:box-shadow .15s ease;">
        ${
          s.cover_url
            ? `<div style="aspect-ratio:16/10; overflow:hidden; background:var(--surface);"><img src="${escHtml(s.cover_url)}" alt="${escHtml(s.name)}" style="width:100%; height:100%; object-fit:cover; display:block;" loading="lazy" /></div>`
            : ''
        }
        <div style="padding:16px 18px 18px; display:flex; flex-direction:column; gap:10px; flex:1; justify-content:space-between;">
          <div>
            <span class="chip" style="margin-bottom:8px;">${escHtml(usageLabels[s.slug] || 'Exemple')}</span>
            <div style="font-weight:700; font-size:1.05rem; margin-bottom:4px;">${escHtml(s.name)}</div>
            <div style="font-size:0.86rem; color:var(--ink-muted);">${escHtml(tText(s.subtitle, 'fr'))}</div>
          </div>
          <div style="display:flex; align-items:center; justify-content:space-between; font-size:0.85rem; font-weight:700; color:var(--accent);">
            <span>Ouvrir l’exemple</span>
            <span>→</span>
          </div>
        </div>
      </a>`
    )
    .join('');

  const body = `
  <header class="topbar">
    <div class="landing-container topbar-inner">
      <a href="/" class="brand">
        <span class="brand-mark">T</span>
        <span>taptuto</span>
      </a>
      <div style="display:flex; gap:10px; align-items:center;">
        <a href="#exemples" class="btn btn-soft btn-sm btn-pill">Exemples</a>
        <a href="/studio" class="btn btn-primary btn-sm btn-pill">Créer un guide →</a>
      </div>
    </div>
  </header>

  <main>
    <!-- HERO -->
    <section style="padding: 48px 0 44px; border-bottom: 1px solid var(--border);">
      <div class="landing-container" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 36px; align-items:center;">
        <div>
          <span class="chip chip-accent" style="margin-bottom:14px;">Zéro app à installer · Traduit en 4 langues</span>
          <h1 class="font-editorial" style="font-size: clamp(2.1rem, 5vw, 3.2rem); line-height: 1.07; font-weight: 700;">
            Expliquez comment ça marche chez vous. En 1 scan.
          </h1>
          <p style="font-size: 1.04rem; color: var(--ink-muted); margin: 16px 0 26px; max-width: 48ch;">
            Prenez une photo, parlez 10 secondes ou collez vos notes. Vos invités, locataires ou voyageurs scannent le QR code et trouvent la réponse tout de suite, dans leur langue.
          </p>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <a href="/studio" class="btn btn-primary btn-pill" style="padding:13px 24px; font-size:0.98rem;">Créer un guide</a>
            <a href="#exemples" class="btn btn-pill" style="padding:13px 22px; font-size:0.98rem;">Voir les exemples</a>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:16px; margin-top:22px; font-size:0.86rem; color:var(--ink-muted); font-weight:500;">
            <span>✓ Airbnb & Hôtels</span>
            <span>✓ Propriétaires & Locataires</span>
            <span>✓ Maison & Famille</span>
          </div>
        </div>

        <!-- EXEMPLE INTERACTIF DIRECT -->
        <div class="card-elevated" style="padding:18px; max-width:410px; width:100%; margin-inline:auto;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <div>
              <div class="font-editorial" style="font-weight:700; font-size:1.12rem;">La Machine à Café</div>
              <div style="font-size:0.82rem; color:var(--ink-muted);">Exemple réel · Touchez un numéro</div>
            </div>
            <span class="chip">FR · EN · ES · DE</span>
          </div>
          <div class="visual-frame">
            <img src="/photos/coffee-machine.jpg" alt="La Machine à Café" />
            <button type="button" class="hotspot sc-1 selected" style="left:41%; top:29%;" onclick="previewStep(0)">1</button>
            <button type="button" class="hotspot sc-2" style="left:24%; top:50%;" onclick="previewStep(1)">2</button>
            <button type="button" class="hotspot sc-3" style="left:74%; top:66%;" onclick="previewStep(2)">3</button>
          </div>
          <div class="step-pills" style="padding:12px 0 8px;">
            <button type="button" class="step-pill sc-1 active" onclick="previewStep(0)"><span class="step-pill-num">1</span>Allumer</button>
            <button type="button" class="step-pill sc-2" onclick="previewStep(1)"><span class="step-pill-num">2</span>Réservoir</button>
            <button type="button" class="step-pill sc-3" onclick="previewStep(2)"><span class="step-pill-num">3</span>Capsule</button>
          </div>
          <div style="padding:13px 14px; background:var(--surface); border-radius:14px; border:1px solid var(--border);">
            <div id="pv-title" style="font-weight:700; font-size:0.95rem;">Allumer & Préchauffer</div>
            <div id="pv-text" style="font-size:0.88rem; color:var(--ink-muted); margin-top:3px;">Appuyez sur le bouton corail et attendez 10 secondes.</div>
          </div>
        </div>
      </div>
    </section>

    <!-- MONTRER PAR L'EXEMPLE : 2 FORMATS SIMPLES -->
    <section style="padding: 48px 0; border-bottom: 1px solid var(--border);">
      <div class="landing-container">
        <div style="max-width:56ch; margin-bottom:24px;">
          <div class="section-label" style="margin-top:0;">Simple à lire sur téléphone</div>
          <h2 class="font-editorial" style="font-size: clamp(1.6rem, 3.5vw, 2.15rem); font-weight:700;">2 formats clairs, selon ce que vous expliquez</h2>
        </div>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:18px;">
          <div class="card" style="padding:22px; display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
            <div>
              <span class="chip chip-accent" style="margin-bottom:10px;">📷 Guide Photo (1, 2, 3)</span>
              <h3 style="font-size:1.08rem; margin-bottom:6px;">Pour montrer où appuyer</h3>
              <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">
                Machine à café, tableau électrique, douche solaire, lave-linge. Posez des pastilles numérotées sur votre photo, chaque point donne une consigne courte.
              </p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <a href="/g/maison-electricite" class="btn btn-sm btn-pill">Voir Tableau électrique →</a>
              <a href="/g/olas-duchas" class="btn btn-sm btn-pill">Voir Douches →</a>
            </div>
          </div>

          <div class="card" style="padding:22px; display:flex; flex-direction:column; justify-content:space-between; gap:14px;">
            <div>
              <span class="chip chip-green" style="margin-bottom:10px;">📋 Fiche Info (sans photo)</span>
              <h3 style="font-size:1.08rem; margin-bottom:6px;">Pour les infos & numéros utiles</h3>
              <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">
                Wi-Fi, numéros de compteurs, jours de poubelles, contacts d’urgence. Avec boutons directs <strong>Copier</strong>, <strong>Appeler</strong>, <strong>WhatsApp</strong> ou <strong>Itinéraire</strong>.
              </p>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap;">
              <a href="/g/maison-charges" class="btn btn-sm btn-pill">Voir Charges & PDL →</a>
              <a href="/g/aji-infos" class="btn btn-sm btn-pill">Voir Infos Hostel →</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- COMMENT CRÉER EN 30 SECONDES -->
    <section style="padding: 48px 0; border-bottom: 1px solid var(--border);">
      <div class="landing-container">
        <div style="max-width:56ch; margin-bottom:24px;">
          <div class="section-label" style="margin-top:0;">Création rapide</div>
          <h2 class="font-editorial" style="font-size: clamp(1.6rem, 3.5vw, 2.15rem); font-weight:700;">Parlez ou collez vos notes, c’est prêt</h2>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap:16px;">
          <div class="card" style="padding:20px;">
            <div style="font-weight:800; font-size:0.95rem; margin-bottom:6px;">1. Photo (optionnelle)</div>
            <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">Prenez l’appareil en photo et posez 1, 2, 3 au doigt. Pas besoin de photo ? Passez directement à l’étape 2.</p>
          </div>
          <div class="card" style="padding:20px;">
            <div style="font-weight:800; font-size:0.95rem; margin-bottom:6px;">2. Voix, texte ou lien</div>
            <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">Dictez 10 secondes ou collez un message/URL. L’IA nettoie, crée les boutons Copier/Appeler et traduit en FR, EN, ES, DE.</p>
          </div>
          <div class="card" style="padding:20px;">
            <div style="font-weight:800; font-size:0.95rem; margin-bottom:6px;">3. Collez le QR code</div>
            <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">Imprimez le mini sticker à coller sur l’appareil ou partagez le lien sur WhatsApp avant l’arrivée.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- EXEMPLES EN DIRECT -->
    <section id="exemples" style="padding: 48px 0;">
      <div class="landing-container">
        <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:12px; margin-bottom:24px;">
          <div>
            <div class="section-label" style="margin-top:0;">Exemples en ligne</div>
            <h2 class="font-editorial" style="font-size: clamp(1.6rem, 3.5vw, 2.15rem); font-weight:700;">Testez comme un invité</h2>
          </div>
          <a href="/studio" class="btn btn-dark btn-sm btn-pill">+ Créer un guide</a>
        </div>
        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:16px;">
          ${demoCards}
        </div>
      </div>
    </section>
  </main>

  <footer style="border-top:1px solid var(--border); padding:26px 0; text-align:center; font-size:0.86rem; color:var(--ink-muted);">
    <div class="landing-container">
      <strong>taptuto</strong> · <a href="/studio" style="text-decoration:underline;">Créer un guide</a> · <a href="#exemples" style="text-decoration:underline;">Exemples</a>
    </div>
  </footer>`;

  const script = `<script>
    const PV = [
      { t: 'Allumer & Préchauffer', d: 'Appuyez sur le bouton corail et attendez 10 secondes.' },
      { t: 'Vérifier le réservoir', d: 'Remplissez d’eau fraîche jusqu’au trait.' },
      { t: 'Choisir sa capsule', d: 'Prenez une capsule dans le pot et lancez le café.' }
    ];
    function previewStep(i) {
      document.getElementById('pv-title').textContent = PV[i].t;
      document.getElementById('pv-text').textContent = PV[i].d;
      document.querySelectorAll('.hotspot').forEach((b, idx) => b.classList.toggle('selected', idx === i));
      document.querySelectorAll('.step-pill').forEach((b, idx) => b.classList.toggle('active', idx === i));
    }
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
   4. MAGIC BOX CREATOR STUDIO (/studio)
   ========================================================================= */
export function renderStudio(spaces: Space[], origin: string): string {
  const spacesOptions = spaces
    .map((s) => `<option value="${escHtml(s.id)}">${escHtml(s.name)}</option>`)
    .join('');

  const body = `
  <div class="page-shell" style="max-width:600px;">
    <header class="topbar">
      <div class="topbar-inner">
        <a href="/" class="brand">
          <span class="brand-mark">T</span>
          <span>Studio Boîte Magique</span>
        </a>
        <a href="/h/${escHtml(spaces[0]?.slug || 'olas-de-chile')}" class="btn btn-soft btn-sm btn-pill">Voir un Hub ↗</a>
      </div>
    </header>

    <main style="flex:1; padding:20px 16px calc(40px + env(safe-area-inset-bottom, 0px));">
      <!-- 1. Choix du Lieu (Hub) -->
      <div style="display:flex; gap:8px; align-items:center; margin-bottom:18px;">
        <select id="space-select" class="select" aria-label="Choisir le lieu" style="flex:1;">
          ${spacesOptions}
        </select>
        <button type="button" class="btn btn-sm btn-pill" onclick="document.getElementById('new-space-dialog').showModal()">+ Nouveau lieu</button>
      </div>

      <!-- 2. LA BOÎTE MAGIQUE (1 SEULE PORTE D'ENTRÉE : VOIX / PHOTO / TEXTE-URL-PDF) -->
      <div class="card-elevated" style="padding:20px; margin-bottom:20px;">
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
          <div>
            <h1 style="font-size:1.25rem; font-weight:800;">✨ Boîte Magique</h1>
            <p style="margin:2px 0 0; font-size:0.86rem; color:var(--ink-muted);">Parlez, shootez ou collez un texte / lien. L’IA structure & traduit.</p>
          </div>
        </div>

        <!-- 3 gestes rapides -->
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

        <!-- Zone photo + pastilles (apparaît seulement si une photo est ajoutée) -->
        <div id="photo-zone" style="display:none; margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
            <span style="font-size:0.82rem; font-weight:600; color:var(--ink-muted);">Touche la photo pour poser des pastilles 1, 2, 3 (optionnel)</span>
            <button type="button" class="btn btn-soft btn-sm" style="padding:4px 10px; min-block-size:28px;" onclick="clearPhoto()">Retirer</button>
          </div>
          <div id="photo-canvas" class="visual-frame" style="cursor:crosshair;" onclick="addPin(event)"></div>
        </div>

        <!-- Zone texte libre / URL / transcription vocale -->
        <textarea id="magic-input" class="textarea" rows="4"
          placeholder="Dictez, collez vos notes en vrac (ex: Wi-Fi Soleil26, douche 9h-17h, plombier 06 12 34 56 78) ou collez une URL (https://...)"></textarea>

        <button type="button" id="btn-generate" class="btn btn-primary btn-pill" style="width:100%; margin-top:12px; padding:13px;" onclick="runMagic()">
          ✨ Structurer & traduire avec l’IA
        </button>
      </div>

      <!-- 3. APERÇU DU RÉSULTAT GÉNÉRÉ + ÉDITION À LA VOIX + PUBLICATION -->
      <div id="preview-section" style="display:none;">
        <div class="card" style="padding:18px; margin-bottom:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px;">
            <span class="chip chip-green" id="ai-badge">✓ Généré · FR / EN / ES / DE</span>
            <span class="chip" id="cat-badge">Info</span>
          </div>

          <input id="edit-title" class="input" style="font-weight:700; font-size:1.05rem; margin-bottom:10px;" />
          <div id="preview-items" style="display:grid; gap:10px; margin-bottom:14px;"></div>

          <!-- Modifier à la voix / texte -->
          <div style="display:flex; gap:8px; padding-top:12px; border-top:1px solid var(--border);">
            <input id="edit-instruction" class="input" placeholder="Ex: Change le Wi-Fi en Ete2026 ou ajoute un conseil..." style="flex:1; padding:8px 12px;" />
            <button type="button" class="btn btn-sm" onclick="runMagicEdit()">✨ Modifier</button>
          </div>
        </div>

        <button type="button" id="btn-publish" class="btn btn-dark btn-pill" style="width:100%; padding:14px; font-size:0.98rem;" onclick="publishNow()">
          Publier & générer le QR Code →
        </button>
      </div>

      <!-- Résultat publié -->
      <div id="published-card" class="card-elevated" style="display:none; padding:20px; text-align:center; margin-top:16px;"></div>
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
      <input id="ns-sub" class="input" placeholder="Sous-titre court (optionnel)" />
      <input id="ns-wifi" class="input" placeholder="Mot de passe Wi-Fi (optionnel)" />
      <input id="ns-wa" class="input" placeholder="WhatsApp / Tél (ex: +33612345678)" />
      <button type="button" class="btn btn-primary btn-pill" onclick="createSpace()">Créer le lieu</button>
    </div>
  </dialog>`;

  const script = `<script>
    initLightDismiss(document.getElementById('new-space-dialog'));
    const ORIGIN = ${JSON.stringify(origin)};
    let uploadedUrl = '';
    let hotspots = [];
    let generated = null;
    let isRec = false;
    let mediaRec = null;

    function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

    /* Client-side WebP compression before R2 upload */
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
      showToast('Compression & envoi photo...');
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
      } catch (_) {
        showToast('Erreur upload photo');
      }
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
        hotspots.map((h, i) => \`<button type="button" class="hotspot selected" style="left:\${h.x}%; top:\${h.y}%;" onclick="removePin(event, \${i})">\${i+1}</button>\`).join('');
    }

    function addPin(e) {
      if (e.target.closest('.hotspot') || hotspots.length >= 6) return;
      const r = e.currentTarget.getBoundingClientRect();
      const x = Math.max(8, Math.min(92, Math.round(((e.clientX - r.left) / r.width) * 100)));
      const y = Math.max(10, Math.min(90, Math.round(((e.clientY - r.top) / r.height) * 100)));
      hotspots.push({ x, y });
      renderPhotoCanvas();
    }

    function removePin(e, i) {
      e.stopPropagation();
      hotspots.splice(i, 1);
      renderPhotoCanvas();
    }

    async function handleFileImport(e) {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const text = await f.text();
      const cleaned = text.replace(/[^\\x20-\\x7E\\xA0-\\u024F\\n]/g, ' ').replace(/\\s+/g, ' ').trim().slice(0, 4500);
      document.getElementById('magic-input').value = cleaned;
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
          const blob = new Blob(chunks, { type: 'audio/webm' });
          const res = await fetch('/api/ai/transcribe', { method: 'POST', body: blob });
          const data = await res.json();
          lbl.textContent = 'Parler';
          if (data.text) {
            const box = document.getElementById('magic-input');
            box.value = (box.value ? box.value + '\\n' : '') + data.text;
            showToast('Voix transcrite ✓');
          } else {
            showToast('Micro reçu — tapez ou relancez');
          }
        };
        mediaRec.start();
        isRec = true;
        lbl.textContent = 'Arrêter ●';
        btn.classList.add('btn-primary');
      } catch (_) {
        showToast('Autorisez le micro pour dicter');
      }
    }

    async function runMagic() {
      const rawText = document.getElementById('magic-input').value.trim();
      if (!rawText && !uploadedUrl) { showToast('Ajoutez une voix, photo, texte ou URL'); return; }
      const btn = document.getElementById('btn-generate');
      btn.textContent = '⏳ IA en cours...';
      btn.disabled = true;
      try {
        const res = await fetch('/api/ai/magic', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ rawText, hasPhoto: !!uploadedUrl, hotspots })
        });
        generated = await res.json();
        renderPreview();
      } catch (_) {
        showToast('Erreur IA');
      } finally {
        btn.textContent = '✨ Structurer & traduire avec l’IA';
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
        body: JSON.stringify({
          rawText: document.getElementById('magic-input').value,
          hasPhoto: !!uploadedUrl,
          hotspots,
          editInstruction: instr,
          currentGuide: generated
        })
      });
      generated = await res.json();
      document.getElementById('edit-instruction').value = '';
      renderPreview();
      showToast('Fiche mise à jour ✓');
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
          \${it.action ? \`<span class="chip chip-accent" style="margin-top:6px;">Action auto : \${esc(it.action.type)} → \${esc(it.action.value)}</span>\` : ''}
        </div>
      \`).join('');
    }

    async function publishNow() {
      if (!generated) return;
      const titleFr = document.getElementById('edit-title').value.trim();
      if (titleFr && generated.title) generated.title.fr = titleFr;
      const spaceId = document.getElementById('space-select').value;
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
      if (saved.slug) {
        const liveUrl = ORIGIN + '/g/' + saved.slug;
        const pub = document.getElementById('published-card');
        pub.style.display = 'block';
        pub.innerHTML = \`
          <div class="chip chip-green" style="margin-bottom:10px;">✓ Publié sur Cloudflare Edge</div>
          <h2 style="font-size:1.2rem; margin-bottom:12px;">Votre Taptuto est en ligne</h2>
          <img src="/qr?url=\${encodeURIComponent(liveUrl)}" width="168" height="168" alt="QR" style="border:1px solid var(--border); border-radius:16px; padding:10px;" />
          <div style="font-size:0.85rem; color:var(--ink-muted); margin:10px 0 14px; word-break:break-all;">\${esc(liveUrl)}</div>
          <div style="display:flex; gap:8px; justify-content:center; flex-wrap:wrap;">
            <a href="/g/\${esc(saved.slug)}" class="btn btn-primary btn-sm btn-pill">Ouvrir le guide ↗</a>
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
      if (sp.id) {
        const sel = document.getElementById('space-select');
        const opt = document.createElement('option');
        opt.value = sp.id; opt.textContent = sp.name; opt.selected = true;
        sel.appendChild(opt);
        document.getElementById('new-space-dialog').close();
        showToast('Lieu créé ✓');
      }
    }
  </script>`;

  return layout('Studio Boîte Magique — Taptuto', body, script, true);
}
