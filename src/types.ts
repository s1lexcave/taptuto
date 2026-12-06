export type Lang = 'fr' | 'en' | 'es' | 'de';

export const SUPPORTED_LANGS: Lang[] = ['fr', 'en', 'es', 'de'];

export type I18nText = Partial<Record<Lang, string>>;

export type CategoryKey =
  | 'access'
  | 'appliances'
  | 'energy'
  | 'heating'
  | 'info'
  | 'emergency';

export type GuideFormat = 'hotspots' | 'steps' | 'memo';

export interface ItemAction {
  type: 'copy' | 'call' | 'whatsapp' | 'map' | 'link';
  label?: string;
  value: string;
}

export interface GuideItem {
  id?: string;
  x?: number; // 0..100 for hotspots
  y?: number; // 0..100 for hotspots
  icon?: string; // emoji for memo cards
  imageUrl?: string;
  sceneKey?: string;
  title: I18nText;
  text: I18nText;
  badge?: string;
  action?: ItemAction;
}

export interface Space {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  cover_url?: string;
  wifi: string;
  whatsapp: string;
  phone: string;
  maps_url: string;
  highlights: string[];
  created_at?: string;
}

export interface Guide {
  id: string;
  space_id: string;
  slug: string;
  category: CategoryKey;
  format: GuideFormat;
  image_url: string;
  scene_key: string;
  title: I18nText;
  summary: I18nText;
  items: GuideItem[];
  views?: number;
  created_at?: string;
}

export const CATEGORIES: Record<CategoryKey, { icon: string; label: Record<Lang, string> }> = {
  access: {
    icon: '🔑',
    label: {
      fr: 'Arrivée & Accès',
      en: 'Check-in & Access',
      es: 'Llegada y Acceso',
      de: 'Check-in & Zugang',
    },
  },
  appliances: {
    icon: '☕',
    label: {
      fr: 'Appareils & Cuisine',
      en: 'Appliances & Kitchen',
      es: 'Electrodomésticos',
      de: 'Geräte & Küche',
    },
  },
  energy: {
    icon: '⚡',
    label: {
      fr: 'Eau, Électricité & Solaire',
      en: 'Water, Power & Solar',
      es: 'Agua, Energía y Solar',
      de: 'Wasser, Strom & Solar',
    },
  },
  heating: {
    icon: '🔥',
    label: {
      fr: 'Chauffage, Gaz & Feu',
      en: 'Heating, Gas & Fire',
      es: 'Calefacción y Fogón',
      de: 'Heizung, Gas & Feuer',
    },
  },
  info: {
    icon: '📋',
    label: {
      fr: 'Infos pratiques & Charges',
      en: 'House Info & Essentials',
      es: 'Info práctica y Playa',
      de: 'Wichtige Infos',
    },
  },
  emergency: {
    icon: '🚨',
    label: {
      fr: 'Urgences & Contacts',
      en: 'Emergencies & Contacts',
      es: 'Urgencias y Contactos',
      de: 'Notfälle & Kontakte',
    },
  },
};

export function pickLang(input?: string | null): Lang {
  if (!input) return 'fr';
  const code = input.toLowerCase().slice(0, 2) as Lang;
  return SUPPORTED_LANGS.includes(code) ? code : 'fr';
}

export function tText(val: I18nText | string | undefined, lang: Lang): string {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.fr || val.en || val.es || Object.values(val)[0] || '';
}

export function slugify(str: string): string {
  return (
    (str || 'tuto')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 48) || 'tuto'
  );
}

export function escHtml(str: unknown): string {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
