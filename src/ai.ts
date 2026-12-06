import type { CategoryKey, GuideFormat, GuideItem, I18nText } from './types';

export interface MagicResult {
  title: I18nText;
  summary: I18nText;
  category: CategoryKey;
  format: GuideFormat;
  items: GuideItem[];
  source: 'workers-ai' | 'fallback';
}

/* Safe bounded URL fetch (never buffers unbounded bodies per Workers best practices) */
export async function extractUrlText(rawUrl: string): Promise<string> {
  const parsed = new URL(rawUrl);
  if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
    throw new Error('URL invalide');
  }
  const res = await fetch(parsed.toString(), {
    headers: { 'User-Agent': 'TaptutoBot/1.0 (+https://taptuto.com)' },
    redirect: 'follow',
  });
  if (!res.ok || !res.body) throw new Error(`Impossible de lire l'URL (${res.status})`);

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let html = '';
  const MAX_BYTES = 64_000;
  let total = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    html += decoder.decode(value, { stream: true });
    if (total >= MAX_BYTES) {
      await reader.cancel();
      break;
    }
  }

  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 6000);
}

/* Transcribe voice note with Cloudflare Workers AI Whisper */
export async function transcribeAudio(ai: Ai, audioBuffer: ArrayBuffer): Promise<string> {
  const bytes = [...new Uint8Array(audioBuffer)];
  try {
    const out = (await ai.run('@cf/openai/whisper', { audio: bytes })) as { text?: string };
    return (out?.text || '').trim();
  } catch {
    return '';
  }
}

/* Deterministic fallback if Workers AI is unavailable or returns malformed JSON */
function buildHeuristicMagic(
  rawText: string,
  hotspots: Array<{ x: number; y: number }>,
  hasPhoto: boolean
): MagicResult {
  const clean = rawText.trim() || 'Guide pratique';
  const lines = clean
    .split(/[\n.!?;]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3)
    .slice(0, 5);

  const lower = clean.toLowerCase();
  let category: CategoryKey = 'info';
  if (/wi-?fi|clé|key|porte|code|check-?in|accès/.test(lower)) category = 'access';
  else if (/café|coffee|lave|wash|four|machine|induction/.test(lower)) category = 'appliances';
  else if (/électr|disjonct|eau|water|solaire|solar|douche|shower/.test(lower)) category = 'energy';
  else if (/chauff|gaz|mazout|fioul|poêle|feu|boiler|fire/.test(lower)) category = 'heating';
  else if (/urgence|plombier|pompier|sos|emergency/.test(lower)) category = 'emergency';

  const format: GuideFormat = hotspots.length > 0 && hasPhoto ? 'hotspots' : hasPhoto ? 'steps' : 'memo';

  const items: GuideItem[] = (lines.length ? lines : [clean]).map((line, i) => {
    const phoneMatch = line.match(/(\+?\d[\d\s.-]{7,15}\d)/);
    const codeMatch = line.match(/(?:code|wi-?fi|pdl|pce|mot de passe|pass)\s*[:=]?\s*([A-Za-z0-9_-]{4,20})/i);

    const item: GuideItem = {
      icon: ['✨', '⚡', '🔑', '📌', '✅'][i % 5],
      title: {
        fr: line.slice(0, 42),
        en: line.slice(0, 42),
        es: line.slice(0, 42),
        de: line.slice(0, 42),
      },
      text: { fr: line, en: line, es: line, de: line },
    };

    if (hotspots[i]) {
      item.x = hotspots[i].x;
      item.y = hotspots[i].y;
    }

    if (codeMatch) {
      item.action = { type: 'copy', label: 'Copier', value: codeMatch[1] };
    } else if (phoneMatch) {
      item.action = { type: 'call', label: 'Appeler', value: phoneMatch[1].replace(/\s+/g, '') };
    }

    return item;
  });

  const shortTitle = (lines[0] || 'Mon Guide').slice(0, 38);
  return {
    title: { fr: shortTitle, en: shortTitle, es: shortTitle, de: shortTitle },
    summary: {
      fr: 'Structuré instantanément par la Boîte Magique Taptuto.',
      en: 'Instantly structured by Taptuto Magic Box.',
      es: 'Estructurado al instante por Taptuto.',
      de: 'Sofort strukturiert von Taptuto.',
    },
    category,
    format,
    items,
    source: 'fallback',
  };
}

/* Main Magic Box AI Structurer + Translator (FR / EN / ES / DE) */
export async function runMagicBox(
  ai: Ai,
  params: {
    rawText: string;
    hasPhoto: boolean;
    hotspots: Array<{ x: number; y: number }>;
    editInstruction?: string;
    currentGuide?: MagicResult | null;
  }
): Promise<MagicResult> {
  const { rawText, hasPhoto, hotspots, editInstruction, currentGuide } = params;
  const formatHint: GuideFormat =
    hotspots.length > 0 && hasPhoto ? 'hotspots' : hasPhoto ? 'steps' : 'memo';

  const systemPrompt = `You are Taptuto Magic Box AI. Turn messy voice transcripts, notes, or webpage text into ultra-clear, mobile-friendly micro-guide JSON.
Rules:
- Output ONLY valid JSON (no markdown fences, no commentary).
- Keep titles under 5 words, each step text 1 crisp sentence (max 22 words).
- Translate title, summary, and every item's title & text into fr, en, es, de.
- Pick category from: "access" | "appliances" | "energy" | "heating" | "info" | "emergency".
- Auto-detect 1-tap actions when present:
  * Wi-Fi password, door code, meter ID -> {"type":"copy","label":"Copier","value":"..."}
  * Phone number -> {"type":"call","label":"Appeler","value":"+..."}
  * WhatsApp -> {"type":"whatsapp","label":"WhatsApp","value":"+..."}
- JSON schema:
{
  "title": {"fr":"","en":"","es":"","de":""},
  "summary": {"fr":"","en":"","es":"","de":""},
  "category": "info",
  "format": "${formatHint}",
  "items": [
    {
      "icon": "⚡",
      "badge": "optional short chip like 9h-17h",
      "title": {"fr":"","en":"","es":"","de":""},
      "text": {"fr":"","en":"","es":"","de":""},
      "action": {"type":"copy","label":"Copier","value":"..."}
    }
  ]
}`;

  const userPrompt =
    editInstruction && currentGuide
      ? `Current guide JSON:\n${JSON.stringify(currentGuide)}\n\nUser voice edit instruction: "${editInstruction}"\nReturn the updated complete JSON.`
      : `Raw input from creator:\n"${rawText.slice(0, 4500)}"\nNumber of photo hotspots placed: ${hotspots.length}.\nCreate ${hotspots.length > 0 ? hotspots.length : '2 to 4'} crisp items.`;

  try {
    const res = (await ai.run('@cf/meta/llama-3.1-8b-instruct-fast', {
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      max_tokens: 1600,
      temperature: 0.2,
    })) as { response?: string };

    const raw = (res?.response || '').trim();
    const jsonMatch = raw.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON in AI response');
    const parsed = JSON.parse(jsonMatch[0]) as Partial<MagicResult>;

    if (!parsed.title || !Array.isArray(parsed.items) || parsed.items.length === 0) {
      throw new Error('Incomplete AI JSON');
    }

    const mergedItems: GuideItem[] = parsed.items.slice(0, 6).map((it, idx) => ({
      icon: it.icon || '✨',
      badge: it.badge || undefined,
      title: it.title || { fr: `Étape ${idx + 1}` },
      text: it.text || { fr: '' },
      action: it.action && it.action.value ? it.action : undefined,
      ...(hotspots[idx] ? { x: hotspots[idx].x, y: hotspots[idx].y } : {}),
    }));

    return {
      title: parsed.title,
      summary: parsed.summary || { fr: '' },
      category: (parsed.category as CategoryKey) || 'info',
      format: formatHint,
      items: mergedItems,
      source: 'workers-ai',
    };
  } catch {
    return buildHeuristicMagic(editInstruction ? `${rawText}\n${editInstruction}` : rawText, hotspots, hasPhoto);
  }
}
