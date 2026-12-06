export type PlanTier = 'free' | 'pro';

export interface PlanLimits {
  maxSpaces: number;
  maxGuides: number;
  maxAiPerMonth: number;
  label: string;
  priceEur: number;
}

export const PLAN_LIMITS: Record<PlanTier, PlanLimits> = {
  free: {
    maxSpaces: 1,
    maxGuides: 5,
    maxAiPerMonth: 10,
    label: 'Gratuit',
    priceEur: 0,
  },
  pro: {
    maxSpaces: 999,
    maxGuides: 999,
    maxAiPerMonth: 9999,
    label: 'Pro',
    priceEur: 9,
  },
};

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar_url: string;
  plan: PlanTier;
  ai_uses_month: number;
  ai_reset_month: string;
}

export interface UserUsage {
  spacesCount: number;
  guidesCount: number;
  aiUsesMonth: number;
  limits: PlanLimits;
}

export function currentYearMonth(): string {
  return new Date().toISOString().slice(0, 7);
}

export async function getUserUsage(db: D1Database, user: AuthUser): Promise<UserUsage> {
  const ym = currentYearMonth();
  const aiUses = user.ai_reset_month === ym ? user.ai_uses_month : 0;

  const [spRow, gdRow] = await db.batch([
    db.prepare('SELECT COUNT(*) as c FROM spaces WHERE user_id = ?').bind(user.id),
    db.prepare('SELECT COUNT(*) as c FROM guides WHERE user_id = ?').bind(user.id),
  ]);

  const spacesCount = Number((spRow.results?.[0] as { c?: number } | undefined)?.c || 0);
  const guidesCount = Number((gdRow.results?.[0] as { c?: number } | undefined)?.c || 0);

  return {
    spacesCount,
    guidesCount,
    aiUsesMonth: aiUses,
    limits: PLAN_LIMITS[user.plan] || PLAN_LIMITS.free,
  };
}

export async function consumeAiQuota(db: D1Database, user: AuthUser): Promise<{ allowed: boolean; used: number; max: number }> {
  const ym = currentYearMonth();
  const limits = PLAN_LIMITS[user.plan] || PLAN_LIMITS.free;
  const currentUsed = user.ai_reset_month === ym ? user.ai_uses_month : 0;

  if (currentUsed >= limits.maxAiPerMonth) {
    return { allowed: false, used: currentUsed, max: limits.maxAiPerMonth };
  }

  const nextUsed = currentUsed + 1;
  await db
    .prepare('UPDATE users SET ai_uses_month = ?, ai_reset_month = ? WHERE id = ?')
    .bind(nextUsed, ym, user.id)
    .run();

  return { allowed: true, used: nextUsed, max: limits.maxAiPerMonth };
}
