/**
 * Limitation simple des requêtes par fenêtre glissante, en mémoire.
 *
 * La mémoire est bornée : au-delà de MAX_KEYS clés suivies, les clés
 * expirées puis les moins récemment vues sont retirées.
 *
 * LIMITE CONNUE : sur une plateforme serverless (Vercel), chaque instance
 * possède sa propre mémoire ; la limite est donc « au mieux ». Pour une
 * protection stricte, brancher un stockage partagé (ex. Upstash Redis).
 * Voir docs/DECISIONS.md (D-07).
 */
const buckets = new Map<string, number[]>();

/** Nombre maximal de clés suivies, même sous une attaque distribuée. */
const MAX_KEYS = 5000;

export function rateLimit(
  key: string,
  { limit, windowMs, maxKeys = MAX_KEYS }: { limit: number; windowMs: number; maxKeys?: number },
  now = Date.now(),
) {
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  // Suppression puis réinsertion : la Map reste ordonnée de la clé la moins récente à la plus récente.
  buckets.delete(key);
  const allowed = recent.length < limit;
  if (allowed) recent.push(now);
  buckets.set(key, recent);
  prune(now, windowMs, maxKeys);
  return allowed ? { allowed: true, retryAfterMs: 0 } : { allowed: false, retryAfterMs: windowMs - (now - recent[0]) };
}

function prune(now: number, windowMs: number, maxKeys: number) {
  if (buckets.size <= maxKeys) return;
  // 1. Clés expirées
  for (const [k, times] of buckets) if (times.every((t) => now - t >= windowMs)) buckets.delete(k);
  // 2. Plafond strict : clés les moins récemment vues
  for (const k of buckets.keys()) {
    if (buckets.size <= maxKeys) break;
    buckets.delete(k);
  }
}

/** Nombre de clés suivies (tests et diagnostic). */
export function rateLimitSize() {
  return buckets.size;
}

export function resetRateLimit() {
  buckets.clear();
}
