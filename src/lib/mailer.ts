import "server-only";

/**
 * Envoi des demandes par e-mail via l'API HTTP de Resend (aucune dépendance).
 * Le service n'est actif que si les trois variables sont définies côté serveur :
 *   RESEND_API_KEY, LEADS_TO_EMAIL, LEADS_FROM_EMAIL
 * Sans elles, l'envoi est refusé explicitement : aucun succès n'est simulé.
 * Choix du prestataire à valider par le fondateur (voir docs/HANDOFF.md).
 */

export type MailResult = { ok: true } | { ok: false; reason: "unconfigured" | "provider_error" };

export function isMailerConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.LEADS_TO_EMAIL && process.env.LEADS_FROM_EMAIL);
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

/**
 * Objet sur une seule ligne : les champs saisis (nom, entreprise) peuvent
 * contenir des retours à la ligne ou caractères de contrôle, refusés dans
 * un en-tête d'e-mail. Longueur bornée pour rester lisible.
 */
export const toSubjectLine = (value: string) =>
  value.replace(/[\u0000-\u001f\u007f]+/g, " ").replace(/\s{2,}/g, " ").trim().slice(0, 150);

export async function sendLeadEmail({
  subject,
  replyTo,
  fields,
}: {
  subject: string;
  replyTo: string;
  fields: [label: string, value: string | undefined][];
}): Promise<MailResult> {
  if (!isMailerConfigured()) return { ok: false, reason: "unconfigured" };

  const rows = fields.filter(([, v]) => v);
  const text = rows.map(([k, v]) => `${k} : ${v}`).join("\n\n");
  const html = `<table cellpadding="8" style="font-family:system-ui,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><th align="left" valign="top" style="color:#555;border-bottom:1px solid #eee">${escapeHtml(k)}</th><td style="border-bottom:1px solid #eee;white-space:pre-wrap">${escapeHtml(v ?? "")}</td></tr>`,
    )
    .join("")}</table>`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.LEADS_FROM_EMAIL,
        to: [process.env.LEADS_TO_EMAIL],
        reply_to: replyTo,
        subject: toSubjectLine(subject),
        text,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) {
      // Journalisation sans donnée personnelle
      console.error(`[mailer] Échec d'envoi : HTTP ${response.status}`);
      return { ok: false, reason: "provider_error" };
    }
    return { ok: true };
  } catch (error) {
    console.error(`[mailer] Erreur réseau : ${error instanceof Error ? error.name : "inconnue"}`);
    return { ok: false, reason: "provider_error" };
  }
}
