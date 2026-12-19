import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
let ip = "203.0.113.1";
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": ip }),
}));

import { submitContact, submitQuote } from "@/app/actions";
import { resetRateLimit } from "@/lib/rate-limit";

const idle = { status: "idle" } as const;

const quote = {
  projectType: "Site vitrine",
  sector: "Artisanat",
  budget: "1 000 à 2 000 €",
  timeline: "Dans le mois",
  description: "Nous souhaitons un site pour présenter notre atelier et recevoir des demandes.",
  name: "Camille Martin",
  company: "Atelier Test",
  email: "camille@example.com",
};

function form(values: Record<string, string>, fillMs: number | null = 10_000) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(values)) fd.set(k, v);
  fd.set("website", "");
  if (fillMs !== null) fd.set("fillMs", String(fillMs));
  return fd;
}

const env = { RESEND_API_KEY: "test-key", LEADS_TO_EMAIL: "to@example.com", LEADS_FROM_EMAIL: "from@example.com" };

describe("submitQuote", () => {
  beforeEach(() => {
    resetRateLimit();
    ip = `203.0.113.${Math.floor(Math.random() * 250)}`;
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("ne simule JAMAIS un succès si le service d'envoi n'est pas configuré", async () => {
    const r = await submitQuote(idle, form(quote));
    expect(r.status).toBe("error");
    expect(r.status === "error" && r.code).toBe("unconfigured");
  });

  it("renvoie les erreurs de champs côté serveur", async () => {
    const r = await submitQuote(idle, form({ ...quote, email: "faux" }));
    expect(r.status === "error" && r.fieldErrors?.email).toBeTruthy();
  });

  it("bloque le champ piège", async () => {
    const fd = form(quote);
    fd.set("website", "http://spam.example");
    const r = await submitQuote(idle, fd);
    expect(r.status === "error" && r.code).toBe("spam");
  });

  it("bloque un envoi trop rapide", async () => {
    const r = await submitQuote(idle, form(quote, 500));
    expect(r.status === "error" && r.code).toBe("spam");
  });

  it("bloque une durée de remplissage invalide", async () => {
    const r = await submitQuote(idle, form(quote, Number.NaN));
    expect(r.status === "error" && r.code).toBe("spam");
  });

  it("ignore le contrôle de durée sans JavaScript (aucune durée transmise)", async () => {
    const r = await submitQuote(idle, form(quote, null));
    expect(r.status === "error" && r.code).toBe("unconfigured");
  });

  it("met l'objet de l'e-mail sur une seule ligne", async () => {
    for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
    const fetchMock = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const r = await submitQuote(idle, form({ ...quote, company: "Atelier\r\nBcc: x@example.com" }));
    expect(r.status).toBe("success");
    const body = JSON.parse(String(fetchMock.mock.calls[0][1]?.body));
    expect(body.subject).not.toMatch(/[\r\n]/);
    expect(body.subject).toContain("Atelier Bcc: x@example.com");
  });

  it("limite les envois répétés", async () => {
    for (let i = 0; i < 5; i++) await submitQuote(idle, form({ ...quote, email: "faux" }));
    const r = await submitQuote(idle, form(quote));
    expect(r.status === "error" && r.code).toBe("rate_limited");
  });

  it("envoie la demande quand le service est configuré", async () => {
    for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
    const fetchMock = vi.fn(async () => new Response("{}", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const r = await submitQuote(idle, form({ ...quote, description: `${quote.description} <script>alert(1)</script>` }));
    expect(r.status).toBe("success");
    expect(fetchMock).toHaveBeenCalledOnce();
    const body = JSON.parse((fetchMock.mock.calls[0] as unknown as [string, RequestInit])[1].body as string);
    expect(body.reply_to).toBe("camille@example.com");
    expect(body.html).not.toContain("<script>");
    expect(body.html).toContain("&lt;script&gt;");
  });

  it("signale une erreur du prestataire sans prétendre au succès", async () => {
    for (const [k, v] of Object.entries(env)) vi.stubEnv(k, v);
    vi.stubGlobal("fetch", vi.fn(async () => new Response("{}", { status: 500 })));
    const r = await submitQuote(idle, form(quote));
    expect(r.status === "error" && r.code).toBe("provider");
  });
});

describe("submitContact", () => {
  beforeEach(() => resetRateLimit());
  afterEach(() => vi.unstubAllEnvs());

  it("refuse explicitement quand le service n'est pas configuré", async () => {
    const r = await submitContact(idle, form({ name: "Camille", email: "c@example.com", message: "Bonjour, une question." }));
    expect(r.status === "error" && r.code).toBe("unconfigured");
  });
});
