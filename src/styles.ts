/* Taptuto — Clean, Minimal, Airbnb-Inspired Mobile-First Design System */
export const BASE_CSS = `
:root {
  --bg: #FFFFFF;
  --surface: #F7F7F7;
  --surface-hover: #F0F0F0;
  --border: #EBEBEB;
  --border-strong: #DDDDDD;
  --ink: #222222;
  --ink-muted: #717171;
  --accent: #FF385C;
  --accent-hover: #E31C5F;
  --accent-soft: #FFF0F3;
  --green: #008A05;
  --green-soft: #ECFDF3;
  --blue-soft: #EFF6FF;
  --amber-soft: #FEF7EC;
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.06);
  --shadow-md: 0 6px 20px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 12px 32px rgba(0, 0, 0, 0.12);
  --radius-sm: 12px;
  --radius-md: 16px;
  --radius-lg: 22px;
  --radius-pill: 999px;
  --target: 36px;
  --font: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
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
  background: var(--bg);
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

:where(button, select, input:not([type="checkbox"], [type="radio"]), textarea, a.btn) {
  min-block-size: var(--target);
}

/* Layout containers */
.page-shell {
  width: 100%;
  max-width: 520px;
  margin-inline: auto;
  min-height: 100dvh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
}

.landing-container {
  width: 100%;
  max-width: 1080px;
  margin-inline: auto;
  padding-inline: max(20px, env(safe-area-inset-left, 0px));
}

/* Sticky minimal header */
.topbar {
  position: sticky;
  top: 0;
  z-index: 30;
  background: rgba(255, 255, 255, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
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
  font-size: 1.12rem;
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
  font-size: 1rem;
  font-weight: 800;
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
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font);
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.15s ease, transform 0.08s ease, box-shadow 0.15s ease;
  user-select: none;
  white-space: nowrap;
}

.btn:hover { background: var(--surface); }
.btn:active { transform: scale(0.98); }

.btn-primary {
  background: var(--accent);
  border-color: var(--accent);
  color: #FFFFFF;
}
.btn-primary:hover { background: var(--accent-hover); border-color: var(--accent-hover); }

.btn-dark {
  background: var(--ink);
  border-color: var(--ink);
  color: #FFFFFF;
}
.btn-dark:hover { background: #000000; }

.btn-soft {
  background: var(--surface);
  border-color: transparent;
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

/* Language pill */
.lang-select {
  appearance: none;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-pill);
  padding: 6px 12px;
  font-family: var(--font);
  font-weight: 600;
  font-size: 0.84rem;
  color: var(--ink);
  cursor: pointer;
}

/* Cards */
.card {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-sm);
}

.card-elevated {
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.card-soft {
  background: var(--surface);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
}

/* Inputs */
.input, .textarea, .select {
  width: 100%;
  font-family: var(--font);
  font-size: 0.95rem;
  color: var(--ink);
  background: var(--bg);
  border: 1.5px solid var(--border-strong);
  border-radius: var(--radius-sm);
  padding: 11px 14px;
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.input:focus, .textarea:focus, .select:focus {
  border-color: var(--ink);
  box-shadow: 0 0 0 3px rgba(34, 34, 34, 0.08);
}

/* Chips */
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 11px;
  border-radius: var(--radius-pill);
  background: var(--surface);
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

/* Visual frame & Airbnb-clean hotspots */
.visual-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  overflow: hidden;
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
  background: var(--ink);
  color: #FFFFFF;
  font-family: var(--font);
  font-size: 0.92rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.25);
  z-index: 10;
  transition: transform 0.16s cubic-bezier(0.34, 1.56, 0.64, 1), background-color 0.15s ease;
}

.hotspot::before {
  content: "";
  position: absolute;
  inset: -6px;
}

.hotspot.selected {
  background: var(--accent);
  transform: translate(-50%, -50%) scale(1.18);
  z-index: 15;
  box-shadow: 0 0 0 4px rgba(255, 56, 92, 0.24), 0 6px 16px rgba(0, 0, 0, 0.22);
}

.hotspot.done {
  background: var(--green);
}

/* Progress pills */
.progress-row {
  display: flex;
  gap: 6px;
  margin: 12px 0;
}

.progress-bar {
  flex: 1;
  height: 5px;
  border-radius: 999px;
  background: var(--border);
  border: none;
  padding: 0;
  cursor: pointer;
  transition: background-color 0.15s ease;
}
.progress-bar.active { background: var(--accent); }
.progress-bar.done { background: var(--green); }

/* Guide list rows */
.guide-row {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 15px 16px;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: var(--radius-md);
  text-align: left;
  text-decoration: none;
  color: var(--ink);
  cursor: pointer;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.08s ease;
}

.guide-row:hover {
  border-color: var(--border-strong);
  box-shadow: var(--shadow-sm);
}

.guide-row:active { transform: scale(0.99); }

.section-label {
  font-size: 0.78rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: var(--ink-muted);
  margin: 22px 0 10px;
}

/* Native Dialog */
dialog {
  max-width: min(420px, calc(100vw - 24px));
  width: 100%;
  background: var(--bg);
  color: var(--ink);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 22px;
}
dialog:modal { overscroll-behavior: contain; }
dialog::backdrop {
  background: rgba(34, 34, 34, 0.48);
  backdrop-filter: blur(4px);
  overflow: hidden;
  overscroll-behavior: contain;
}

/* Printable QR sticker */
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
    border: 1.5px dashed #222 !important;
    background: #FFF !important;
  }
}
`;
