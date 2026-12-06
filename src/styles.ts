/* Taptuto — Warm Minimal Design System (Airbnb clarity × Boutique warmth) */
export const BASE_CSS = `
:root {
  --canvas: #F3EFE8;          /* Warm linen page background for strong card contrast */
  --canvas-deep: #EAE3D7;     /* Subtle desktop backdrop */
  --card: #FFFFFF;            /* Crisp white content containers */
  --surface: #F8F5F0;         /* Warm soft inner surface */
  --surface-hover: #EFEAE1;
  --border: #E6DFD3;
  --border-strong: #D4CBB9;
  --ink: #1F1D1B;
  --ink-muted: #665F58;
  --accent: #D95D39;          /* Warm signature terracotta-coral */
  --accent-hover: #BF4B2A;
  --accent-soft: #FCEEE9;
  --green: #2F7D57;
  --green-soft: #E9F5EE;
  --blue-soft: #EAF2F8;
  --amber-soft: #FDF4E3;

  /* Color-coded step palette (matched between photo pins & step pills) */
  --s1: #D95D39; /* Terracotta */
  --s2: #2F749B; /* Ocean */
  --s3: #3D825D; /* Sage */
  --s4: #C98A1D; /* Ochre */
  --s5: #7A5C99; /* Plum */
  --s6: #4B5563; /* Slate */

  --shadow-sm: 0 2px 6px rgba(31, 29, 27, 0.05);
  --shadow-md: 0 8px 24px rgba(31, 29, 27, 0.08);
  --shadow-lg: 0 16px 40px rgba(31, 29, 27, 0.14);
  --radius-sm: 12px;
  --radius-md: 18px;
  --radius-lg: 24px;
  --radius-pill: 999px;
  --target: 36px;
  --font: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  --font-serif: 'Fraunces', Georgia, serif;
}

@media (pointer: coarse) {
  :root { --target: 44px; }
}

*, *::before, *::after {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

html {
  scroll-behavior: smooth;
  scroll-padding-bottom: calc(5rem + env(safe-area-inset-bottom, 0px));
}

body {
  margin: 0;
  background: var(--canvas);
  color: var(--ink);
  font-family: var(--font);
  font-size: 15.5px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
  overflow-wrap: break-word;
  min-height: 100dvh;
}

h1, h2, h3 { text-wrap: balance; margin: 0; letter-spacing: -0.02em; }
p { text-wrap: pretty; }
img, svg { max-inline-size: 100%; }
a { color: inherit; }

.font-editorial {
  font-family: var(--font-serif);
  font-optical-sizing: auto;
  letter-spacing: -0.025em;
}

:where(button, select, input:not([type="checkbox"], [type="radio"]), textarea, a.btn) {
  min-block-size: var(--target);
}

/* App mobile container contrasting cleanly on desktop */
.page-shell {
  width: 100%;
  max-width: 500px;
  margin-inline: auto;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--canvas);
}

@media (min-width: 768px) {
  body.is-app {
    background-color: var(--canvas-deep);
    background-image: radial-gradient(rgba(31, 29, 27, 0.06) 1px, transparent 1px);
    background-size: 22px 22px;
    padding: 24px 16px 40px;
  }
  body.is-app .page-shell {
    min-height: 780px;
    border-radius: 30px;
    border: 1px solid var(--border-strong);
    box-shadow: var(--shadow-lg);
    overflow: hidden;
  }
}

.landing-container {
  width: 100%;
  max-width: 1080px;
  margin-inline: auto;
  padding-inline: max(20px, env(safe-area-inset-left, 0px));
}

/* Sticky warm glass header */
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(243, 239, 232, 0.88);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--border);
  padding: max(12px, env(safe-area-inset-top, 0px)) 16px 12px;
}

.topbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  text-decoration: none;
  font-weight: 800;
  font-size: 1.1rem;
  letter-spacing: -0.03em;
}

.brand-mark {
  width: 30px;
  height: 30px;
  border-radius: 10px;
  background: var(--accent);
  color: #FFFFFF;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 1.05rem;
  font-weight: 700;
  flex-shrink: 0;
  box-shadow: 0 2px 6px rgba(217, 93, 57, 0.3);
}

/* Buttons */
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 10px 18px;
  border-radius: var(--radius-sm);
  border: 1px solid var(--border-strong);
  background: var(--card);
  color: var(--ink);
  font-family: var(--font);
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.08s ease, box-shadow 0.15s ease;
  user-select: none;
  white-space: nowrap;
  box-shadow: var(--shadow-sm);
}

.btn:hover { background: var(--surface); }
.btn:active { transform: scale(0.97); }

.btn-primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #FFFFFF;
  box-shadow: 0 3px 10px rgba(217, 93, 57, 0.25);
}
.btn-primary:hover { background: var(--accent-hover); border-color: var(--accent-hover); }

.btn-dark {
  background: var(--ink);
  border-color: var(--ink);
  color: #FFFFFF;
}
.btn-dark:hover { background: #000000; }

.btn-soft {
  background: var(--card);
  border-color: var(--border);
  box-shadow: none;
}
.btn-soft:hover { background: var(--surface-hover); }

.btn-sm {
  padding: 7px 13px;
  font-size: 0.84rem;
  border-radius: 10px;
}

.btn-pill { border-radius: var(--radius-pill); }

.btn-icon {
  width: var(--target);
  height: var(--target);
  padding: 0;
  border-radius: var(--radius-pill);
}

/* Language select */
.lang-select {
  appearance: none;
  background: var(--card);
  border: 1px solid var(--border-strong);
  border-radius: var(--radius-pill);
  padding: 6px 12px;
  font-family: var(--font);
  font-weight: 700;
  font-size: 0.82rem;
  color: var(--ink);
  cursor: pointer;
  box-shadow: var(--shadow-sm);
}

/* High-contrast crisp white cards on warm linen canvas */
.card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.card-elevated {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.card-soft {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
}

/* Inputs */
.input, .textarea, .select {
  width: 100%;
  font-family: var(--font);
  font-size: 0.95rem;
  color: var(--ink);
  background: var(--card);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-sm);
  padding: 11px 14px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.input:focus, .textarea:focus, .select:focus {
  border-color: var(--ink);
  box-shadow: 0 0 0 3px rgba(31, 29, 27, 0.08);
}

/* Chips */
.chips { display: flex; flex-wrap: wrap; gap: 7px; }

.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  background: var(--card);
  border: 1px solid var(--border);
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--ink);
}

.chip-accent {
  background: var(--accent-soft);
  border-color: transparent;
  color: var(--accent-hover);
}

.chip-green {
  background: var(--green-soft);
  border-color: transparent;
  color: var(--green);
}

/* Visual frame & color-coded friendly hotspots */
.visual-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow-md);
  user-select: none;
}

.visual-frame img, .visual-frame svg.scene-svg {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.hotspot {
  position: absolute;
  transform: translate(-50%, -50%);
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2.5px solid #FFFFFF;
  background: var(--pin-color, var(--accent));
  color: #FFFFFF;
  font-family: var(--font);
  font-size: 0.94rem;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(31, 29, 27, 0.28);
  z-index: 10;
  transition: transform 0.18s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.15s ease;
}

.hotspot::before { content: ""; position: absolute; inset: -6px; }

.hotspot.selected {
  transform: translate(-50%, -50%) scale(1.22);
  z-index: 15;
  box-shadow: 0 0 0 4px rgba(255, 255, 255, 0.92), 0 0 0 6.5px var(--pin-color, var(--accent)), 0 8px 18px rgba(31, 29, 27, 0.25);
}

.sc-1 { --pin-color: var(--s1); }
.sc-2 { --pin-color: var(--s2); }
.sc-3 { --pin-color: var(--s3); }
.sc-4 { --pin-color: var(--s4); }
.sc-5 { --pin-color: var(--s5); }
.sc-6 { --pin-color: var(--s6); }

/* Explicit, friendly, tappable Step Pills below the visual */
.step-pills {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding: 14px 2px 12px;
  scrollbar-width: none;
}
.step-pills::-webkit-scrollbar { display: none; }

.step-pill {
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 14px 7px 8px;
  background: var(--card);
  border: 1.5px solid var(--border);
  border-radius: var(--radius-pill);
  font-family: var(--font);
  font-size: 0.86rem;
  font-weight: 600;
  color: var(--ink-muted);
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: all 0.15s ease;
}

.step-pill-num {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--pin-color, var(--accent));
  color: #FFFFFF;
  font-size: 0.78rem;
  font-weight: 800;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.step-pill.active {
  background: var(--ink);
  border-color: var(--ink);
  color: #FFFFFF;
  box-shadow: 0 4px 12px rgba(31, 29, 27, 0.18);
}

/* Guide list rows */
.guide-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 15px 16px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  text-align: left;
  text-decoration: none;
  color: var(--ink);
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.08s ease;
}

.guide-row:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-md);
}
.guide-row:active { transform: scale(0.99); }

.section-label {
  font-size: 0.76rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: var(--ink-muted);
  margin: 22px 0 10px;
}

/* Landing interactive example tabs (accessible, single-row scroll) */
.demo-tablist {
  display: flex;
  gap: 6px;
  overflow-x: auto;
  scrollbar-width: none;
  border-bottom: 1px solid var(--border);
  margin-bottom: 14px;
  scroll-snap-type: inline proximity;
}
.demo-tablist::-webkit-scrollbar { display: none; }

.demo-tab {
  position: relative;
  flex: none;
  scroll-snap-align: start;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 10px 10px;
  background: transparent;
  border: 0;
  font-family: var(--font);
  font-size: 0.84rem;
  font-weight: 600;
  color: var(--ink-muted);
  cursor: pointer;
  white-space: nowrap;
}
.demo-tab:hover { color: var(--ink); }
.demo-tab[aria-selected="true"] {
  color: var(--ink);
}
.demo-tab[aria-selected="true"]::after {
  content: "";
  position: absolute;
  inset: auto 4px 0;
  border-block-end: 2.5px solid var(--accent);
}

.usecase-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 14px;
}

.usecase-card {
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  padding: 18px;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}

.usecase-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 7px;
  font-size: 0.88rem;
  color: var(--ink);
}
.usecase-list li {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.usecase-list li::before {
  content: "→";
  color: var(--accent);
  font-weight: 700;
  flex-shrink: 0;
}

.memo-preview-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 11px 12px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
}

.how-strip {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 12px;
  padding: 16px 18px;
  background: var(--card);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

/* Native Dialog */
dialog {
  max-width: min(420px, calc(100vw - 24px));
  width: 100%;
  background: var(--card);
  color: var(--ink);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 22px;
}
dialog:modal { overscroll-behavior: contain; }
dialog::backdrop {
  background: rgba(31, 29, 27, 0.48);
  backdrop-filter: blur(4px);
  overflow: hidden;
  overscroll-behavior: contain;
}

.qr-sticker {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  background: #FFFFFF;
  border: 1.5px dashed var(--border-strong);
  border-radius: var(--radius-md);
}

/* Toast */
.toast {
  position: fixed;
  bottom: calc(24px + env(safe-area-inset-bottom, 0px));
  left: 50%;
  transform: translateX(-50%) translateY(16px);
  opacity: 0;
  pointer-events: none;
  z-index: 100;
  background: var(--ink);
  color: #FFFFFF;
  border-radius: var(--radius-pill);
  padding: 10px 18px;
  font-size: 0.88rem;
  font-weight: 600;
  box-shadow: var(--shadow-md);
  transition: all 0.2s ease;
  white-space: nowrap;
}
.toast.show { opacity: 1; transform: translateX(-50%) translateY(0); }

@media print {
  body * { visibility: hidden !important; }
  #printable-sticker, #printable-sticker * { visibility: visible !important; }
  #printable-sticker {
    position: fixed !important;
    left: 50% !important;
    top: 50% !important;
    transform: translate(-50%, -50%) scale(1.3) !important;
    border: 1.5px dashed #1F1D1B !important;
    background: #FFF !important;
  }
}
`;
