import { describe, expect, it } from "vitest";
import { contactSchema, quoteSchema, quoteStepSchemas, toFieldErrors } from "@/lib/validation";

export const validQuote = {
  projectType: "Site vitrine",
  sector: "Artisanat",
  existingSite: "",
  budget: "1 000 à 2 000 €",
  timeline: "Dans le mois",
  description: "Nous souhaitons un site pour présenter notre atelier et recevoir des demandes.",
  name: "Camille Martin",
  company: "Atelier Test",
  email: "camille@example.com",
  phone: "",
};

describe("quoteSchema", () => {
  it("accepte une demande complète et normalise les champs facultatifs", () => {
    const r = quoteSchema.safeParse(validQuote);
    expect(r.success).toBe(true);
    if (r.success) {
      expect(r.data.phone).toBeUndefined();
      expect(r.data.existingSite).toBeUndefined();
    }
  });

  it("refuse une adresse e-mail invalide", () => {
    const r = quoteSchema.safeParse({ ...validQuote, email: "pas-un-email" });
    expect(r.success).toBe(false);
    if (!r.success) expect(toFieldErrors(r.error).email).toMatch(/e-mail valide/);
  });

  it("refuse une description trop courte", () => {
    const r = quoteSchema.safeParse({ ...validQuote, description: "Trop court" });
    expect(r.success).toBe(false);
    if (!r.success) expect(toFieldErrors(r.error).description).toBeDefined();
  });

  it("refuse une valeur hors liste", () => {
    const r = quoteSchema.safeParse({ ...validQuote, budget: "1 million" });
    expect(r.success).toBe(false);
  });

  it("valide un téléphone au format français", () => {
    expect(quoteSchema.safeParse({ ...validQuote, phone: "06 12 34 56 78" }).success).toBe(true);
    expect(quoteSchema.safeParse({ ...validQuote, phone: "+33 6 12 34 56 78" }).success).toBe(true);
    expect(quoteSchema.safeParse({ ...validQuote, phone: "appelez-moi" }).success).toBe(false);
  });

  it("ignore une offre inconnue au lieu d'échouer", () => {
    const r = quoteSchema.safeParse({ ...validQuote, offer: "inconnue" });
    expect(r.success && r.data.offer).toBe(undefined);
  });

  it("borne la longueur des champs", () => {
    expect(quoteSchema.safeParse({ ...validQuote, description: "a".repeat(3001) }).success).toBe(false);
  });

  it("les schémas d'étapes couvrent tous les champs du schéma complet", () => {
    const stepKeys = quoteStepSchemas.flatMap((s) => Object.keys(s.shape)).sort();
    const fullKeys = Object.keys(quoteSchema.shape).filter((k) => k !== "offer").sort();
    expect(stepKeys).toEqual(fullKeys);
  });
});

describe("contactSchema", () => {
  it("accepte un message valide", () => {
    expect(contactSchema.safeParse({ name: "Camille", email: "c@example.com", message: "Bonjour, une question." }).success).toBe(true);
  });
  it("refuse un message vide", () => {
    expect(contactSchema.safeParse({ name: "Camille", email: "c@example.com", message: "" }).success).toBe(false);
  });
});
