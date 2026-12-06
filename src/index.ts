import { Hono } from 'hono';
import { renderSVG } from 'uqr';
import { extractUrlText, runMagicBox, transcribeAudio, type MagicResult } from './ai';
import { ensureSeedData } from './seed';
import { pickLang, slugify, type CategoryKey, type Guide, type GuideFormat, type Space } from './types';
import { renderGuideReader, renderLanding, renderSpaceHub, renderStudio } from './views';

const app = new Hono<{ Bindings: Env }>();

function parseMaybeJsonI18n(raw: unknown): Record<string, string> | string {
  const s = String(raw || '');
  if (s.startsWith('{')) {
    try {
      return JSON.parse(s) as Record<string, string>;
    } catch {
      return s;
    }
  }
  return s;
}

function mapSpace(row: Record<string, unknown>): Space {
  return {
    id: String(row.id),
    slug: String(row.slug),
    name: String(row.name),
    subtitle: parseMaybeJsonI18n(row.subtitle),
    cover_url: String(row.cover_url || ''),
    wifi: String(row.wifi || ''),
    whatsapp: String(row.whatsapp || ''),
    phone: String(row.phone || ''),
    maps_url: String(row.maps_url || ''),
    created_at: String(row.created_at || ''),
  };
}

function mapGuide(row: Record<string, unknown>): Guide {
  return {
    id: String(row.id),
    space_id: String(row.space_id),
    slug: String(row.slug),
    category: (String(row.category || 'info') as CategoryKey),
    format: (String(row.format || 'memo') as GuideFormat),
    image_url: String(row.image_url || ''),
    scene_key: String(row.scene_key || ''),
    title: JSON.parse(String(row.title_json || '{}')),
    summary: JSON.parse(String(row.summary_json || '{}')),
    items: JSON.parse(String(row.items_json || '[]')),
    views: Number(row.views || 0),
    created_at: String(row.created_at || ''),
  };
}

/* =========================================================================
   SSR ROUTES
   ========================================================================= */
app.get('/', async (c) => {
  await ensureSeedData(c.env.DB);
  const { results } = await c.env.DB.prepare('SELECT * FROM spaces ORDER BY created_at ASC LIMIT 12').all();
  const spaces = (results || []).map((r) => mapSpace(r as Record<string, unknown>));
  return c.html(renderLanding(spaces));
});

app.get('/studio', async (c) => {
  await ensureSeedData(c.env.DB);
  const { results } = await c.env.DB.prepare('SELECT * FROM spaces ORDER BY created_at ASC').all();
  const spaces = (results || []).map((r) => mapSpace(r as Record<string, unknown>));
  const origin = new URL(c.req.url).origin;
  return c.html(renderStudio(spaces, origin));
});

app.get('/h/:slug', async (c) => {
  await ensureSeedData(c.env.DB);
  const slug = c.req.param('slug');
  const lang = pickLang(c.req.query('lang') || c.req.header('accept-language'));
  const spaceRow = await c.env.DB.prepare('SELECT * FROM spaces WHERE slug = ?').bind(slug).first();
  if (!spaceRow) return c.text('Lieu introuvable', 404);

  const space = mapSpace(spaceRow as Record<string, unknown>);
  const { results } = await c.env.DB.prepare(
    'SELECT * FROM guides WHERE space_id = ? ORDER BY created_at DESC'
  )
    .bind(space.id)
    .all();
  const guides = (results || []).map((r) => mapGuide(r as Record<string, unknown>));
  const origin = new URL(c.req.url).origin;
  return c.html(renderSpaceHub(space, guides, lang, origin));
});

app.get('/g/:slug', async (c) => {
  await ensureSeedData(c.env.DB);
  const slug = c.req.param('slug');
  const lang = pickLang(c.req.query('lang') || c.req.header('accept-language'));
  const guideRow = await c.env.DB.prepare('SELECT * FROM guides WHERE slug = ?').bind(slug).first();
  if (!guideRow) return c.text('Guide introuvable', 404);

  const guide = mapGuide(guideRow as Record<string, unknown>);
  c.executionCtx.waitUntil(
    c.env.DB.prepare('UPDATE guides SET views = views + 1 WHERE id = ?').bind(guide.id).run()
  );

  const spaceRow = await c.env.DB.prepare('SELECT * FROM spaces WHERE id = ?')
    .bind(guide.space_id)
    .first();
  const space = spaceRow ? mapSpace(spaceRow as Record<string, unknown>) : null;
  const origin = new URL(c.req.url).origin;
  return c.html(renderGuideReader(guide, space, lang, origin));
});

/* Real Scannable ISO QR Code SVG */
app.get('/qr', (c) => {
  const target = c.req.query('url') || new URL(c.req.url).origin;
  const svg = renderSVG(target, { border: 1, blackColor: '#222222', whiteColor: '#FFFFFF' });
  return new Response(svg, {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
});

/* R2 Media Serving */
app.get('/media/:key', async (c) => {
  const key = c.req.param('key');
  const obj = await c.env.MEDIA.get(key);
  if (!obj) return c.text('Not found', 404);
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  return new Response(obj.body, { headers });
});

/* =========================================================================
   API ROUTES (SPACES, GUIDES, UPLOAD, WORKERS AI MAGIC BOX)
   ========================================================================= */
app.post('/api/spaces', async (c) => {
  const body = await c.req.json<Partial<Space>>();
  const name = (body.name || '').trim();
  if (!name) return c.json({ error: 'Nom requis' }, 400);

  const id = `sp-${crypto.randomUUID().slice(0, 8)}`;
  const slug = `${slugify(name)}-${crypto.randomUUID().slice(0, 4)}`;

  await c.env.DB.prepare(
    `INSERT INTO spaces (id, slug, name, subtitle, wifi, whatsapp, phone, maps_url, highlights_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      slug,
      name,
      typeof body.subtitle === 'string' ? body.subtitle : JSON.stringify(body.subtitle || ''),
      body.wifi || '',
      body.whatsapp || '',
      body.phone || body.whatsapp || '',
      body.maps_url || '',
      '[]'
    )
    .run();

  return c.json({ id, slug, name });
});

app.post('/api/guides', async (c) => {
  const body = await c.req.json<Partial<Guide>>();
  if (!body.space_id || !body.title) return c.json({ error: 'Données incomplètes' }, 400);

  const id = `g-${crypto.randomUUID().slice(0, 8)}`;
  const baseTitle = body.title.fr || body.title.en || 'guide';
  const slug = `${slugify(baseTitle)}-${crypto.randomUUID().slice(0, 4)}`;

  await c.env.DB.prepare(
    `INSERT INTO guides (id, space_id, slug, category, format, image_url, scene_key, title_json, summary_json, items_json)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  )
    .bind(
      id,
      body.space_id,
      slug,
      body.category || 'info',
      body.format || 'memo',
      body.image_url || '',
      body.scene_key || '',
      JSON.stringify(body.title),
      JSON.stringify(body.summary || {}),
      JSON.stringify(body.items || [])
    )
    .run();

  return c.json({ id, slug });
});

app.post('/api/upload', async (c) => {
  const form = await c.req.formData();
  const file = form.get('file');
  if (!(file instanceof File)) return c.json({ error: 'Fichier manquant' }, 400);
  if (file.size > 5 * 1024 * 1024) return c.json({ error: 'Image trop lourde (max 5 Mo)' }, 413);

  const ext = file.type === 'image/png' ? 'png' : file.type === 'image/jpeg' ? 'jpg' : 'webp';
  const key = `${crypto.randomUUID()}.${ext}`;
  await c.env.MEDIA.put(key, file.stream(), {
    httpMetadata: { contentType: file.type || 'image/webp' },
  });

  return c.json({ key, url: `/media/${key}` });
});

app.post('/api/ai/transcribe', async (c) => {
  const buf = await c.req.arrayBuffer();
  if (!buf.byteLength || buf.byteLength > 10 * 1024 * 1024) {
    return c.json({ text: '' }, 400);
  }
  const text = await transcribeAudio(c.env.AI, buf);
  return c.json({ text });
});

app.post('/api/ai/magic', async (c) => {
  const body = await c.req.json<{
    rawText?: string;
    hasPhoto?: boolean;
    hotspots?: Array<{ x: number; y: number }>;
    editInstruction?: string;
    currentGuide?: MagicResult | null;
  }>();

  let inputText = (body.rawText || '').trim();
  if (/^https?:\/\/\S+$/i.test(inputText)) {
    try {
      inputText = await extractUrlText(inputText);
    } catch {
      /* keep raw url as fallback */
    }
  }

  const result = await runMagicBox(c.env.AI, {
    rawText: inputText,
    hasPhoto: Boolean(body.hasPhoto),
    hotspots: Array.isArray(body.hotspots) ? body.hotspots : [],
    editInstruction: body.editInstruction,
    currentGuide: body.currentGuide || null,
  });

  return c.json(result);
});

export default app;
