/* Crisp, minimal Airbnb-style vector scenes for demo guides */
export const SCENES: Record<string, string> = {
  coffee: `<svg class="scene-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#F7F7F7"/>
    <rect y="220" width="400" height="80" fill="#EFECE6"/>
    <line x1="0" y1="220" x2="400" y2="220" stroke="#E2DFD9" stroke-width="1.5"/>
    <rect x="284" y="142" width="52" height="78" rx="12" fill="#E6F2EC" stroke="#222" stroke-width="1.5"/>
    <rect x="280" y="132" width="60" height="12" rx="6" fill="#FFFFFF" stroke="#222" stroke-width="1.5"/>
    <rect x="128" y="48" width="128" height="172" rx="18" fill="#FFFFFF" stroke="#222" stroke-width="1.6"/>
    <rect x="104" y="70" width="24" height="118" rx="8" fill="#E8F1F8" stroke="#222" stroke-width="1.5"/>
    <path d="M104 114 H128" stroke="#9AC2DF" stroke-width="2"/>
    <rect x="128" y="48" width="128" height="54" rx="18" fill="#222222"/>
    <circle cx="154" cy="75" r="9" fill="#FF385C"/>
    <rect x="150" y="114" width="84" height="90" rx="12" fill="#F7F7F7" stroke="#EBEBEB" stroke-width="1.5"/>
    <rect x="180" y="102" width="24" height="16" rx="4" fill="#484848"/>
    <path d="M168 158 H216 L210 198 Q192 204 174 198 Z" fill="#FFFFFF" stroke="#222" stroke-width="1.5"/>
    <path d="M214 166 C228 166, 228 186, 212 186" fill="none" stroke="#222" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,

  solar: `<svg class="scene-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#F5F8FA"/>
    <rect y="224" width="400" height="76" fill="#F0EDE7"/>
    <circle cx="330" cy="54" r="22" fill="#FFE082"/>
    <polygon points="56,122 224,84 252,158 84,196" fill="#1E3A5F" stroke="#222" stroke-width="1.5"/>
    <line x1="112" y1="109" x2="140" y2="183" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
    <line x1="168" y1="96" x2="196" y2="170" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
    <line x1="70" y1="159" x2="238" y2="121" stroke="rgba(255,255,255,0.45)" stroke-width="1.5"/>
    <line x1="120" y1="188" x2="120" y2="230" stroke="#222" stroke-width="3" stroke-linecap="round"/>
    <line x1="205" y1="168" x2="205" y2="230" stroke="#222" stroke-width="3" stroke-linecap="round"/>
    <rect x="276" y="136" width="84" height="92" rx="16" fill="#FFFFFF" stroke="#222" stroke-width="1.5"/>
    <circle cx="318" cy="170" r="15" fill="#F7F7F7" stroke="#222" stroke-width="1.4"/>
    <circle cx="312" cy="170" r="2.5" fill="#222"/>
    <circle cx="324" cy="170" r="2.5" fill="#222"/>
    <rect x="294" y="198" width="48" height="18" rx="9" fill="#E6F4EA"/>
    <text x="318" y="210" text-anchor="middle" font-size="9" font-weight="700" fill="#008A05">USB OK</text>
  </svg>`,

  shower: `<svg class="scene-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#F6F8F7"/>
    <rect y="232" width="400" height="68" fill="#EFECE6"/>
    <rect x="70" y="34" width="166" height="200" rx="18" fill="#FFFFFF" stroke="#EBEBEB" stroke-width="2"/>
    <path d="M108 72 H166 V88" fill="none" stroke="#222" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M148 88 H184 L190 100 H142 Z" fill="#222"/>
    <path d="M154 112 V136 M166 112 V142 M178 112 V136" stroke="#60A5FA" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="5 5"/>
    <circle cx="136" cy="170" r="10" fill="#FF385C"/>
    <circle cx="176" cy="170" r="10" fill="#93C5FD"/>
    <circle cx="310" cy="112" r="44" fill="#FFFFFF" stroke="#222" stroke-width="1.8"/>
    <path d="M310 112 V86 M310 112 L328 122" stroke="#222" stroke-width="3" stroke-linecap="round"/>
    <rect x="262" y="170" width="96" height="30" rx="15" fill="#222"/>
    <text x="310" y="189" text-anchor="middle" font-size="13" font-weight="700" fill="#FFF">09h – 17h</text>
  </svg>`,

  breaker: `<svg class="scene-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#F7F7F7"/>
    <rect x="64" y="24" width="272" height="252" rx="20" fill="#FFFFFF" stroke="#E0E0E0" stroke-width="2"/>
    <rect x="86" y="54" width="48" height="58" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.6"/>
    <rect x="98" y="72" width="24" height="12" rx="4" fill="#222"/>
    <text x="110" y="104" text-anchor="middle" font-size="9" font-weight="700" fill="#1D4ED8">30mA</text>
    <rect x="146" y="54" width="24" height="58" rx="6" fill="#F3F4F6" stroke="#D1D5DB"/>
    <rect x="178" y="54" width="24" height="58" rx="6" fill="#F3F4F6" stroke="#D1D5DB"/>
    <rect x="210" y="54" width="24" height="58" rx="6" fill="#F3F4F6" stroke="#D1D5DB"/>
    <rect x="248" y="54" width="66" height="58" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.6"/>
    <text x="281" y="80" text-anchor="middle" font-size="10" font-weight="700" fill="#92400E">AUTO</text>
    <text x="281" y="96" text-anchor="middle" font-size="8.5" fill="#92400E">Chauffe-eau</text>
    <rect x="136" y="152" width="128" height="92" rx="14" fill="#222222"/>
    <rect x="164" y="174" width="72" height="34" rx="8" fill="#FF385C"/>
    <text x="200" y="196" text-anchor="middle" font-size="13" font-weight="700" fill="#FFFFFF">I / O</text>
    <text x="200" y="230" text-anchor="middle" font-size="10" font-weight="600" fill="#D1D5DB">GÉNÉRAL</text>
  </svg>`,

  boiler: `<svg class="scene-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#F7F7F7"/>
    <rect x="106" y="24" width="188" height="240" rx="22" fill="#FFFFFF" stroke="#E0E0E0" stroke-width="2"/>
    <rect x="136" y="54" width="128" height="54" rx="12" fill="#222222"/>
    <text x="200" y="89" text-anchor="middle" font-family="monospace" font-size="24" font-weight="700" fill="#FFFFFF">19.5°C</text>
    <circle cx="156" cy="176" r="28" fill="#F7F7F7" stroke="#D1D5DB" stroke-width="1.6"/>
    <path d="M138 176 A18 18 0 0 1 174 176" fill="none" stroke="#10B981" stroke-width="5"/>
    <line x1="156" y1="176" x2="164" y2="158" stroke="#FF385C" stroke-width="2.8" stroke-linecap="round"/>
    <text x="156" y="196" text-anchor="middle" font-size="9" font-weight="700" fill="#222">1.5 bar</text>
    <circle cx="244" cy="176" r="26" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.6"/>
    <text x="244" y="181" text-anchor="middle" font-size="14">☀️/❄️</text>
    <rect x="176" y="264" width="48" height="16" rx="8" fill="#3B82F6"/>
  </svg>`,

  water: `<svg class="scene-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#F5F8FA"/>
    <rect x="30" y="132" width="340" height="22" rx="8" fill="#DBEAFE" stroke="#3B82F6" stroke-width="1.6"/>
    <circle cx="116" cy="143" r="18" fill="#FFFFFF" stroke="#222" stroke-width="1.6"/>
    <rect x="109" y="88" width="14" height="56" rx="7" fill="#FF385C"/>
    <circle cx="222" cy="143" r="36" fill="#FFFFFF" stroke="#222" stroke-width="1.8"/>
    <rect x="196" y="131" width="52" height="22" rx="5" fill="#222"/>
    <text x="222" y="146" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#FFF">04281</text>
    <rect x="304" y="154" width="18" height="58" rx="6" fill="#DBEAFE" stroke="#3B82F6" stroke-width="1.5"/>
    <circle cx="313" cy="212" r="14" fill="#10B981"/>
  </svg>`,

  lockbox: `<svg class="scene-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#F7F7F7"/>
    <rect x="128" y="40" width="144" height="220" rx="26" fill="#222222"/>
    <rect x="148" y="66" width="104" height="44" rx="10" fill="#FFFFFF"/>
    <text x="200" y="96" text-anchor="middle" font-family="monospace" font-size="24" font-weight="700" fill="#222">4 8 2 9</text>
    <rect x="148" y="130" width="104" height="96" rx="14" fill="#374151"/>
    <circle cx="200" cy="178" r="18" fill="#FF385C"/>
    <path d="M200 168 V188" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
  </svg>`,

  fire: `<svg class="scene-svg" viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg">
    <rect width="400" height="300" fill="#F7F6F3"/>
    <rect y="218" width="400" height="82" fill="#ECEAE4"/>
    <ellipse cx="200" cy="222" rx="90" ry="22" fill="#D6D3CD"/>
    <ellipse cx="200" cy="218" rx="66" ry="14" fill="#222222"/>
    <path d="M168 198 C158 148, 194 120, 200 84 C218 122, 242 148, 232 198 Z" fill="#FF385C"/>
    <path d="M184 198 C180 166, 196 146, 200 128 C210 148, 220 168, 216 198 Z" fill="#FBBF24"/>
  </svg>`,
};
