import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument } from "@/components/legal/LegalDocument";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Politique de cookies",
  description: "Le site KAIROSS n’utilise aucun cookie publicitaire ni outil de mesure d’audience soumis à consentement.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalDocument title="Politique de cookies" path="/cookies">
      <h2>En bref</h2>
      <p>
        <strong>Ce site n’utilise aucun cookie publicitaire, aucun outil de mesure d’audience et aucun traceur soumis à votre
        consentement.</strong>{" "}
        C’est pourquoi aucun bandeau de consentement ne vous est présenté.
      </p>

      <h2>Qu’est-ce qu’un cookie ?</h2>
      <p>
        Un cookie est un petit fichier déposé sur votre appareil lors de la visite d’un site. Certains sont indispensables au
        fonctionnement du site, d’autres servent à mesurer l’audience ou à personnaliser la publicité ; ces derniers nécessitent
        votre accord préalable.
      </p>

      <h2>Cookies utilisés sur ce site</h2>
      <p>
        À ce jour, le site ne dépose aucun cookie. Aucune police, vidéo, carte ou réseau social tiers n’est chargé depuis un service
        externe : toutes les ressources sont servies depuis notre propre domaine.
      </p>

      <h2>Évolutions</h2>
      <p>
        Si un outil de mesure d’audience ou un service tiers soumis à consentement devait être ajouté, cette politique serait mise à jour
        et un module de consentement vous permettrait d’accepter ou de refuser ces traceurs aussi simplement l’un que l’autre,
        avant tout dépôt.
      </p>

      <h2>Contrôler les cookies dans votre navigateur</h2>
      <p>
        Vous pouvez à tout moment configurer votre navigateur pour bloquer ou supprimer les cookies. Pour toute question, consultez notre{" "}
        <Link href="/confidentialite">politique de confidentialité</Link> ou <Link href="/contact">contactez-nous</Link>.
      </p>
    </LegalDocument>
  );
}
