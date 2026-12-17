import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, LegalValue } from "@/components/legal/LegalDocument";
import { legalConfig as l } from "@/config/legal";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mentions légales",
  description: "Mentions légales du site KAIROSS : éditeur, hébergeur, propriété intellectuelle.",
  path: "/mentions-legales",
});

export default function MentionsLegalesPage() {
  return (
    <LegalDocument title="Mentions légales" path="/mentions-legales">
      <p>
        Conformément à l’article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique, les
        informations suivantes sont portées à la connaissance des utilisateurs du site {siteConfig.name}.
      </p>

      <h2>Éditeur du site</h2>
      <ul>
        <li>
          <strong>Dénomination :</strong> <LegalValue value={l.companyName} label="dénomination sociale ou nom de l’entrepreneur" />
        </li>
        <li>
          <strong>Forme juridique :</strong> <LegalValue value={l.legalForm} label="forme juridique" />
          {l.shareCapital && <> au capital de {l.shareCapital}</>}
        </li>
        <li>
          <strong>Adresse :</strong> <LegalValue value={l.address} label="adresse du siège ou de domiciliation" />
        </li>
        <li>
          <strong>SIRET :</strong> <LegalValue value={l.siret} label="numéro SIRET" />
        </li>
        <li>
          <strong>Immatriculation :</strong> <LegalValue value={l.rcsOrRm} label="RCS, RNE ou répertoire des métiers" />
        </li>
        <li>
          <strong>TVA :</strong> <LegalValue value={l.vatNumber} label="numéro de TVA intracommunautaire ou mention d’exonération" />
        </li>
        <li>
          <strong>Contact :</strong> <LegalValue value={l.email} label="adresse e-mail" />
          {l.phone && <> · {l.phone}</>}
        </li>
        <li>
          <strong>Directeur de la publication :</strong> <LegalValue value={l.publicationDirector} label="nom du directeur de la publication" />
        </li>
      </ul>

      <h2>Hébergement</h2>
      {l.host.confirmed ? (
        <p>
          Le site est hébergé par <strong>{l.host.name}</strong>, {l.host.address} —{" "}
          <a href={l.host.website} rel="noopener noreferrer">
            {l.host.website.replace("https://", "")}
          </a>
          .
        </p>
      ) : (
        <p>
          <strong>Hébergeur :</strong> <LegalValue value={null} label="nom, adresse et téléphone de l’hébergeur définitif" />
        </p>
      )}

      <h2>Propriété intellectuelle</h2>
      <p>
        L’ensemble des éléments du site (textes, compositions graphiques, logo, code) est protégé par le droit de la propriété
        intellectuelle. Toute reproduction ou représentation, totale ou partielle, sans autorisation écrite préalable de l’éditeur est
        interdite.
      </p>
      <p>
        Les projets présentés dans la rubrique <Link href="/realisations">Réalisations</Link> sont des concepts de démonstration réalisés par
        l’éditeur. Les noms d’entreprises qui y figurent sont fictifs.
      </p>

      <h2>Responsabilité</h2>
      <p>
        L’éditeur s’efforce de fournir des informations exactes et à jour. Les tarifs affichés sont indicatifs ; seul le devis signé
        engage les parties. L’éditeur ne saurait être tenu responsable des contenus des sites tiers vers lesquels des liens pourraient
        renvoyer.
      </p>

      <h2>Données personnelles et cookies</h2>
      <p>
        Le traitement des données personnelles est décrit dans la <Link href="/confidentialite">politique de confidentialité</Link>,
        l’usage des cookies dans la <Link href="/cookies">politique de cookies</Link>.
      </p>
    </LegalDocument>
  );
}
