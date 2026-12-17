import { beforeEach, describe, expect, it } from "vitest";
import { rateLimit, rateLimitSize, resetRateLimit } from "@/lib/rate-limit";

describe("rateLimit", () => {
  beforeEach(() => resetRateLimit());

  it("autorise jusqu'à la limite puis bloque", () => {
    const opts = { limit: 3, windowMs: 1000 };
    expect(rateLimit("a", opts, 0).allowed).toBe(true);
    expect(rateLimit("a", opts, 1).allowed).toBe(true);
    expect(rateLimit("a", opts, 2).allowed).toBe(true);
    expect(rateLimit("a", opts, 3).allowed).toBe(false);
  });

  it("libère après la fenêtre", () => {
    const opts = { limit: 1, windowMs: 1000 };
    expect(rateLimit("b", opts, 0).allowed).toBe(true);
    expect(rateLimit("b", opts, 500).allowed).toBe(false);
    expect(rateLimit("b", opts, 1001).allowed).toBe(true);
  });

  it("isole les clés", () => {
    const opts = { limit: 1, windowMs: 1000 };
    expect(rateLimit("c", opts, 0).allowed).toBe(true);
    expect(rateLimit("d", opts, 0).allowed).toBe(true);
  });

  it("borne la mémoire : jamais plus de maxKeys clés, même toutes actives", () => {
    const opts = { limit: 5, windowMs: 60_000, maxKeys: 100 };
    for (let i = 0; i < 1000; i++) rateLimit(`ip-${i}`, opts, i);
    expect(rateLimitSize()).toBeLessThanOrEqual(100);
  });

  it("conserve les clés les plus récentes lors de l’éviction", () => {
    const opts = { limit: 1, windowMs: 60_000, maxKeys: 3 };
    rateLimit("ancienne", opts, 0);
    rateLimit("b", opts, 1);
    rateLimit("c", opts, 2);
    expect(rateLimit("c", opts, 3).allowed).toBe(false); // « c » redevient la plus récente
    rateLimit("d", opts, 4); // dépasse le plafond : « ancienne » est retirée
    expect(rateLimitSize()).toBe(3);
    expect(rateLimit("c", opts, 5).allowed).toBe(false); // toujours suivie, toujours bloquée
  });
});
