/**
 * Limitation simple des requêtes par fenêtre glissante, en mémoire.
 *
 * LIMITE CONNUE : sur une plateforme serverless (Vercel), chaque instance
 * possède sa propre mémoire ; la limite est donc « au mieux ». Pour une
 * protection stricte, brancher un stockage partagé (ex. Upstash Redis).
 * Voir docs/DECISIONS.md.
 */
const buckets = new Map<string, number[]>();

export function rateLimit(key: string, { limit, windowMs }: { limit: number; windowMs: number }, now = Date.now()) {
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    buckets.set(key, recent);
    return { allowed: false, retryAfterMs: windowMs - (now - recent[0]) };
  }
  recent.push(now);
  buckets.set(key, recent);
  // Nettoyage opportuniste pour éviter toute croissance non bornée
  if (buckets.size > 5000) {
    for (const [k, times] of buckets) if (times.every((t) => now - t >= windowMs)) buckets.delete(k);
  }
  return { allowed: true, retryAfterMs: 0 };
}

export function resetRateLimit() {
  buckets.clear();
}
