import type { Context } from 'hono';
import { deleteCookie, getCookie, setCookie } from 'hono/cookie';
import type { AuthUser, PlanTier } from './plans';

const SESSION_COOKIE = 'taptuto_session';
const OAUTH_STATE_COOKIE = 'taptuto_oauth_state';
const SESSION_TTL_DAYS = 30;
const MAGIC_TTL_MINUTES = 15;

export function randomToken(bytes = 32): string {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return [...arr].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function getSessionUser(c: Context<{ Bindings: Env }>): Promise<AuthUser | null> {
  const raw = getCookie(c, SESSION_COOKIE);
  if (!raw) return null;
  const hash = await sha256Hex(raw);

  const row = await c.env.DB.prepare(
    `SELECT u.id, u.email, u.name, u.avatar_url, u.plan, u.ai_uses_month, u.ai_reset_month
     FROM sessions s
     JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > datetime('now')`
  )
    .bind(hash)
    .first<Record<string, unknown>>();

  if (!row) return null;
  return {
    id: String(row.id),
    email: String(row.email),
    name: String(row.name || ''),
    avatar_url: String(row.avatar_url || ''),
    plan: (row.plan === 'pro' ? 'pro' : 'free') as PlanTier,
    ai_uses_month: Number(row.ai_uses_month || 0),
    ai_reset_month: String(row.ai_reset_month || ''),
  };
}

export async function upsertUserByEmail(
  db: D1Database,
  params: { email: string; name?: string; avatar_url?: string; google_id?: string }
): Promise<AuthUser> {
  const email = params.email.trim().toLowerCase();
  const existing = await db
    .prepare('SELECT id, email, name, avatar_url, plan, ai_uses_month, ai_reset_month FROM users WHERE email = ?')
    .bind(email)
    .first<Record<string, unknown>>();

  if (existing) {
    if (params.google_id || params.name || params.avatar_url) {
      await db
        .prepare(
          `UPDATE users SET
            name = CASE WHEN ? != '' THEN ? ELSE name END,
            avatar_url = CASE WHEN ? != '' THEN ? ELSE avatar_url END,
            google_id = COALESCE(google_id, ?)
           WHERE id = ?`
        )
        .bind(
          params.name || '',
          params.name || '',
          params.avatar_url || '',
          params.avatar_url || '',
          params.google_id || null,
          String(existing.id)
        )
        .run();
    }
    return {
      id: String(existing.id),
      email,
      name: params.name || String(existing.name || ''),
      avatar_url: params.avatar_url || String(existing.avatar_url || ''),
      plan: (existing.plan === 'pro' ? 'pro' : 'free') as PlanTier,
      ai_uses_month: Number(existing.ai_uses_month || 0),
      ai_reset_month: String(existing.ai_reset_month || ''),
    };
  }

  const id = `u-${crypto.randomUUID().slice(0, 10)}`;
  await db
    .prepare('INSERT INTO users (id, email, name, avatar_url, google_id, plan) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(id, email, params.name || email.split('@')[0], params.avatar_url || '', params.google_id || null, 'free')
    .run();

  return {
    id,
    email,
    name: params.name || email.split('@')[0],
    avatar_url: params.avatar_url || '',
    plan: 'free',
    ai_uses_month: 0,
    ai_reset_month: '',
  };
}

export async function createSession(c: Context<{ Bindings: Env }>, userId: string): Promise<void> {
  const token = randomToken(32);
  const hash = await sha256Hex(token);
  const expires = new Date(Date.now() + SESSION_TTL_DAYS * 86400_000).toISOString().replace('T', ' ').slice(0, 19);

  await c.env.DB.prepare('INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
    .bind(hash, userId, expires)
    .run();

  const isHttps = new URL(c.req.url).protocol === 'https:';
  setCookie(c, SESSION_COOKIE, token, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'Lax',
    path: '/',
    maxAge: SESSION_TTL_DAYS * 86400,
  });
}

export async function destroySession(c: Context<{ Bindings: Env }>): Promise<void> {
  const raw = getCookie(c, SESSION_COOKIE);
  if (raw) {
    const hash = await sha256Hex(raw);
    await c.env.DB.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(hash).run();
  }
  deleteCookie(c, SESSION_COOKIE, { path: '/' });
}

/* =========================================================================
   MAGIC LINK (Cloudflare Email Service binding -> Resend -> Preview fallback)
   ========================================================================= */
export async function sendMagicLink(
  c: Context<{ Bindings: Env }>,
  rawEmail: string
): Promise<{ ok: boolean; delivery: 'cloudflare-email' | 'resend' | 'preview'; previewUrl?: string; error?: string }> {
  const email = rawEmail.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, delivery: 'preview', error: 'Adresse email invalide' };
  }

  const token = randomToken(24);
  const hash = await sha256Hex(token);
  const expires = new Date(Date.now() + MAGIC_TTL_MINUTES * 60_000).toISOString().replace('T', ' ').slice(0, 19);

  await c.env.DB.prepare('INSERT INTO magic_tokens (token_hash, email, expires_at) VALUES (?, ?, ?)')
    .bind(hash, email, expires)
    .run();

  const origin = new URL(c.req.url).origin;
  const verifyUrl = `${origin}/auth/magic/verify?token=${encodeURIComponent(token)}`;

  const subject = 'Votre lien de connexion Taptuto';
  const textBody = `Bonjour,\n\nCliquez ici pour vous connecter à Taptuto (valable 15 minutes) :\n${verifyUrl}\n\nSi vous n'avez pas demandé ce lien, ignorez cet email.`;
  const htmlBody = `
    <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;max-width:460px;margin:0 auto;padding:24px;color:#1F1D1B;">
      <h2 style="margin:0 0 12px;">Connexion à Taptuto</h2>
      <p style="color:#665F58;line-height:1.5;">Cliquez sur le bouton ci-dessous pour accéder à vos guides (lien valable 15 minutes) :</p>
      <p style="margin:24px 0;">
        <a href="${verifyUrl}" style="display:inline-block;background:#D95D39;color:#FFFFFF;text-decoration:none;font-weight:700;padding:12px 22px;border-radius:999px;">Me connecter à Taptuto →</a>
      </p>
      <p style="font-size:12px;color:#888;">Si vous n'êtes pas à l'origine de cette demande, vous pouvez ignorer cet email.</p>
    </div>`;

  const envAny = c.env as unknown as Record<string, unknown>;
  const fromEmail = typeof envAny.MAGIC_FROM_EMAIL === 'string' ? envAny.MAGIC_FROM_EMAIL.trim() : '';
  const resendKey = typeof envAny.RESEND_API_KEY === 'string' ? envAny.RESEND_API_KEY.trim() : '';

  // 1. Cloudflare Email Service (native Workers binding)
  const emailBinding = envAny.EMAIL as
    | { send?: (msg: { from: { email: string; name?: string }; to: string; subject: string; html: string; text: string }) => Promise<unknown> }
    | undefined;

  if (emailBinding && typeof emailBinding.send === 'function' && fromEmail) {
    try {
      await emailBinding.send({
        from: { email: fromEmail, name: 'Taptuto' },
        to: email,
        subject,
        html: htmlBody,
        text: textBody,
      });
      return { ok: true, delivery: 'cloudflare-email' };
    } catch (err) {
      console.error('Cloudflare Email Service error:', err);
    }
  }

  // 2. Resend fallback if RESEND_API_KEY secret is set
  if (resendKey && fromEmail) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: `Taptuto <${fromEmail}>`,
          to: [email],
          subject,
          html: htmlBody,
          text: textBody,
        }),
      });
      if (r.ok) return { ok: true, delivery: 'resend' };
    } catch (err) {
      console.error('Resend error:', err);
    }
  }

  // 3. Preview fallback (before custom domain Email Sending is configured)
  return { ok: true, delivery: 'preview', previewUrl: verifyUrl };
}

export async function verifyMagicLink(c: Context<{ Bindings: Env }>, token: string): Promise<AuthUser | null> {
  if (!token) return null;
  const hash = await sha256Hex(token);
  const row = await c.env.DB.prepare(
    `SELECT email FROM magic_tokens WHERE token_hash = ? AND used = 0 AND expires_at > datetime('now')`
  )
    .bind(hash)
    .first<{ email: string }>();

  if (!row) return null;
  await c.env.DB.prepare('UPDATE magic_tokens SET used = 1 WHERE token_hash = ?').bind(hash).run();
  const user = await upsertUserByEmail(c.env.DB, { email: row.email });
  await createSession(c, user.id);
  return user;
}

/* =========================================================================
   GOOGLE OAUTH 2.0 (Pure Web Standards on Cloudflare Workers)
   ========================================================================= */
export function startGoogleOAuth(c: Context<{ Bindings: Env }>): Response {
  const envAny = c.env as unknown as Record<string, unknown>;
  const clientId = typeof envAny.GOOGLE_CLIENT_ID === 'string' ? envAny.GOOGLE_CLIENT_ID.trim() : '';
  const origin = new URL(c.req.url).origin;

  if (!clientId) {
    return c.redirect(`/login?err=google_not_configured`);
  }

  const state = randomToken(16);
  const isHttps = new URL(c.req.url).protocol === 'https:';
  setCookie(c, OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    secure: isHttps,
    sameSite: 'Lax',
    path: '/',
    maxAge: 600,
  });

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: `${origin}/auth/google/callback`,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  });

  return c.redirect(`https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`);
}

export async function finishGoogleOAuth(c: Context<{ Bindings: Env }>): Promise<Response> {
  const envAny = c.env as unknown as Record<string, unknown>;
  const clientId = typeof envAny.GOOGLE_CLIENT_ID === 'string' ? envAny.GOOGLE_CLIENT_ID.trim() : '';
  const clientSecret = typeof envAny.GOOGLE_CLIENT_SECRET === 'string' ? envAny.GOOGLE_CLIENT_SECRET.trim() : '';
  const origin = new URL(c.req.url).origin;

  const code = c.req.query('code') || '';
  const state = c.req.query('state') || '';
  const savedState = getCookie(c, OAUTH_STATE_COOKIE) || '';
  deleteCookie(c, OAUTH_STATE_COOKIE, { path: '/' });

  if (!clientId || !clientSecret || !code || !state || state !== savedState) {
    return c.redirect('/login?err=google_failed');
  }

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: clientId,
      client_secret: clientSecret,
      redirect_uri: `${origin}/auth/google/callback`,
      grant_type: 'authorization_code',
    }),
  });

  if (!tokenRes.ok) return c.redirect('/login?err=google_failed');
  const tokenData = (await tokenRes.json()) as { access_token?: string };
  if (!tokenData.access_token) return c.redirect('/login?err=google_failed');

  const profileRes = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', {
    headers: { Authorization: `Bearer ${tokenData.access_token}` },
  });
  if (!profileRes.ok) return c.redirect('/login?err=google_failed');
  const profile = (await profileRes.json()) as { id?: string; email?: string; name?: string; picture?: string };
  if (!profile.email) return c.redirect('/login?err=google_failed');

  const user = await upsertUserByEmail(c.env.DB, {
    email: profile.email,
    name: profile.name || '',
    avatar_url: profile.picture || '',
    google_id: profile.id || undefined,
  });
  await createSession(c, user.id);
  return c.redirect('/studio');
}
