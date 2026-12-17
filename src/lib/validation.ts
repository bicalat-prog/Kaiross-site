import { z } from "zod";

// Pas de compilation à la volée (new Function) : compatible avec la CSP stricte (pas de 'unsafe-eval').
z.config({ jitless: true });

/**
 * Schémas de validation partagés client / serveur.
 * Le serveur revalide TOUJOURS : la validation navigateur n'est qu'un confort.
 */

export const projectTypes = [
  "Site vitrine",
  "Boutique e-commerce",
  "Refonte de site",
  "Référencement naturel",
  "Maintenance",
  "Autre",
] as const;

export const sectors = [
  "Artisanat",
  "Bâtiment",
  "Commerce",
  "Restauration",
  "Beauté et bien-être",
  "Profession indépendante",
  "E-commerce",
  "PME / services",
  "Autre",
] as const;

export const budgets = ["Moins de 1 000 €", "1 000 à 2 000 €", "2 000 à 5 000 €", "Plus de 5 000 €", "À définir ensemble"] as const;

export const timelines = ["Dès que possible", "Dans le mois", "D’ici 1 à 3 mois", "Dans plus de 3 mois", "Pas de date précise"] as const;

export const offerIds = ["essential", "business", "premium"] as const;

const trimmed = (max: number) => z.string().trim().max(max, { error: `${max} caractères maximum.` });

const name = trimmed(100).min(2, { error: "Indiquez votre nom." });
const email = z
  .string()
  .trim()
  .max(254, { error: "Adresse trop longue." })
  .pipe(z.email({ error: "Indiquez une adresse e-mail valide." }));
const phone = trimmed(30)
  .refine((v) => v === "" || /^[+()\d.\s-]{6,30}$/.test(v), { error: "Numéro de téléphone invalide." })
  .optional()
  .transform((v) => v || undefined);

export const quoteStepSchemas = [
  z.object({
    projectType: z.enum(projectTypes, { error: "Choisissez un type de projet." }),
    sector: z.enum(sectors, { error: "Choisissez votre secteur d’activité." }),
    existingSite: trimmed(200)
      .optional()
      .transform((v) => v || undefined),
  }),
  z.object({
    budget: z.enum(budgets, { error: "Choisissez une fourchette de budget." }),
    timeline: z.enum(timelines, { error: "Indiquez le délai souhaité." }),
    description: trimmed(3000).min(20, { error: "Décrivez votre projet en quelques phrases (20 caractères minimum)." }),
  }),
  z.object({
    name,
    company: trimmed(120).min(1, { error: "Indiquez le nom de votre entreprise ou de votre activité." }),
    email,
    phone,
  }),
] as const;

export const quoteSchema = quoteStepSchemas[0]
  .extend(quoteStepSchemas[1].shape)
  .extend(quoteStepSchemas[2].shape)
  .extend({
    offer: z.enum(offerIds).optional().catch(undefined),
  });

export type QuoteInput = z.infer<typeof quoteSchema>;

export const contactSchema = z.object({
  name,
  email,
  message: trimmed(3000).min(10, { error: "Votre message est trop court (10 caractères minimum)." }),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type FieldErrors = Partial<Record<string, string>>;

/** Première erreur par champ, prête à afficher. */
export function toFieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}

/** Convertit un FormData en objet simple, en ignorant les champs techniques. */
export function formDataToObject(formData: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (key.startsWith("$ACTION") || typeof value !== "string") continue;
    out[key] = value;
  }
  return out;
}
