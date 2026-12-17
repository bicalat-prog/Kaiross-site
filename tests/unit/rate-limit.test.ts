import { beforeEach, describe, expect, it } from "vitest";
import { rateLimit, resetRateLimit } from "@/lib/rate-limit";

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
});
