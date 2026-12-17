"use server";

import { headers } from "next/headers";
import { isMailerConfigured, sendLeadEmail } from "@/lib/mailer";
import { rateLimit } from "@/lib/rate-limit";
import { contactSchema, formDataToObject, quoteSchema, toFieldErrors, type FieldErrors } from "@/lib/validation";

export type FormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: FieldErrors; code?: "validation" | "unconfigured" | "rate_limited" | "spam" | "provider" };

/** Durée minimale passée sur le formulaire avant l’envoi (anti-robots). */
const MIN_FILL_MS = 3000;

async function clientKey(scope: string) {
  const h = await headers();
  const ip = h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  return `${scope}:${ip}`;
}

/** Contrôles anti-spam communs : champ piège + temps de remplissage + débit. */
async function guard(formData: FormData, scope: string): Promise<FormState | null> {
  const honeypot = formData.get("website");
  // Durée mesurée par le navigateur lui-même (horloge monotone) : aucune
  // comparaison entre l’heure du téléphone et celle du serveur, donc pas de
  // faux refus si l’appareil est mal réglé. Champ absent sans JavaScript :
  // le contrôle de durée est alors ignoré (piège et limitation restent actifs).
  const rawElapsed = formData.get("elapsed");
  const elapsed = rawElapsed === null ? null : Number(rawElapsed);
  const tooFast = elapsed !== null && (!Number.isFinite(elapsed) || elapsed < MIN_FILL_MS);
  if ((typeof honeypot === "string" && honeypot.length > 0) || tooFast) {
    return { status: "error", code: "spam", message: "Votre demande n’a pas pu être envoyée. Merci de réessayer dans quelques secondes." };
  }
  const limit = rateLimit(await clientKey(scope), { limit: 5, windowMs: 10 * 60_000 });
  if (!limit.allowed) {
    return {
      status: "error",
      code: "rate_limited",
      message: "Vous avez envoyé plusieurs demandes en peu de temps. Merci de réessayer dans quelques minutes.",
    };
  }
  return null;
}

const UNCONFIGURED: FormState = {
  status: "error",
  code: "unconfigured",
  message:
    "Le service de réception des demandes n’est pas encore activé : votre message n’a pas été transmis. Merci de réessayer ultérieurement.",
};

const PROVIDER_ERROR: FormState = {
  status: "error",
  code: "provider",
  message: "Une erreur technique a empêché l’envoi. Vos informations sont conservées dans le formulaire : vous pouvez réessayer.",
};

export async function submitQuote(_prev: FormState, formData: FormData): Promise<FormState> {
  const blocked = await guard(formData, "quote");
  if (blocked) return blocked;

  const parsed = quoteSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) {
    return { status: "error", code: "validation", message: "Certains champs sont à corriger.", fieldErrors: toFieldErrors(parsed.error) };
  }
  if (!isMailerConfigured()) return UNCONFIGURED;

  const d = parsed.data;
  const result = await sendLeadEmail({
    subject: `Demande de devis — ${d.projectType} — ${d.company}`,
    replyTo: d.email,
    fields: [
      ["Nom", d.name],
      ["Entreprise", d.company],
      ["E-mail", d.email],
      ["Téléphone", d.phone],
      ["Secteur", d.sector],
      ["Type de projet", d.projectType],
      ["Offre consultée", d.offer],
      ["Site existant", d.existingSite],
      ["Budget", d.budget],
      ["Délai", d.timeline],
      ["Description", d.description],
    ],
  });
  if (!result.ok) return result.reason === "unconfigured" ? UNCONFIGURED : PROVIDER_ERROR;

  return {
    status: "success",
    message: "Votre demande a bien été envoyée. Nous revenons vers vous rapidement avec une première réponse personnalisée.",
  };
}

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const blocked = await guard(formData, "contact");
  if (blocked) return blocked;

  const parsed = contactSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) {
    return { status: "error", code: "validation", message: "Certains champs sont à corriger.", fieldErrors: toFieldErrors(parsed.error) };
  }
  if (!isMailerConfigured()) return UNCONFIGURED;

  const d = parsed.data;
  const result = await sendLeadEmail({
    subject: `Message de contact — ${d.name}`,
    replyTo: d.email,
    fields: [
      ["Nom", d.name],
      ["E-mail", d.email],
      ["Message", d.message],
    ],
  });
  if (!result.ok) return result.reason === "unconfigured" ? UNCONFIGURED : PROVIDER_ERROR;

  return { status: "success", message: "Votre message a bien été envoyé. Nous vous répondons dans les meilleurs délais." };
}
