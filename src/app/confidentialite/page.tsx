import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, LegalValue } from "@/components/legal/LegalDocument";
import { legalConfig as l } from "@/config/legal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Politique de confidentialité",
  description: "Comment KAIROSS collecte, utilise et protège vos données personnelles, et comment exercer vos droits.",
  path: "/confidentialite",
});

export default function ConfidentialitePage() {
  return (
    <LegalDocument title="Politique de confidentialité" path="/confidentialite">
      <p>
        Cette politique explique quelles données personnelles sont collectées sur ce site, pourquoi, et comment exercer vos droits,
        conformément au Règlement général sur la protection des données (RGPD) et à la loi Informatique et Libertés.
      </p>

      <h2>Responsable du traitement</h2>
      <p>
        <LegalValue value={l.companyName} label="dénomination" />, <LegalValue value={l.address} label="adresse" />. Contact :{" "}
        <LegalValue value={l.email} label="adresse e-mail dédiée aux données personnelles" />.
      </p>

      <h2>Données collectées</h2>
      <p>Nous collectons uniquement les données que vous nous transmettez volontairement via nos formulaires :</p>
      <ul>
        <li>
          <strong>Demande de devis :</strong> nom, entreprise, adresse e-mail, téléphone (facultatif), secteur d’activité, type de
          projet, site existant (facultatif), budget approximatif, délai souhaité et description du projet.
        </li>
        <li>
          <strong>Formulaire de contact :</strong> nom, adresse e-mail et message.
        </li>
      </ul>
      <p>
        Aucune création de compte n’est demandée. Pour des raisons de sécurité (prévention des abus), l’adresse IP est utilisée de
        façon temporaire, en mémoire, pour limiter le nombre d’envois ; elle n’est pas conservée avec votre demande.
      </p>

      <h2>Finalités et bases légales</h2>
      <ul>
        <li>Répondre à votre demande de devis et préparer une proposition : mesures précontractuelles prises à votre demande (art. 6.1.b RGPD).</li>
        <li>Répondre à vos questions : intérêt légitime à traiter les demandes reçues (art. 6.1.f RGPD).</li>
        <li>Protéger le site contre les envois abusifs : intérêt légitime (art. 6.1.f RGPD).</li>
      </ul>
      <p>Vos données ne sont jamais vendues ni utilisées à des fins de prospection sans votre accord.</p>

      <h2>Destinataires et sous-traitants</h2>
      <p>Vos données sont destinées exclusivement à l’équipe KAIROSS. Elles transitent par les prestataires techniques suivants :</p>
      <ul>
        <li>
          Hébergement du site :{" "}
          {l.host.confirmed ? (
            <>
              {l.host.name}. <LegalValue value={null} label="localisation des données et garanties de transfert hors UE" />
            </>
          ) : (
            <LegalValue value={null} label="hébergeur définitif, localisation des données et garanties de transfert hors UE" />
          )}
        </li>
        <li>
          Acheminement des e-mails : <LegalValue value={null} label="prestataire d’envoi retenu et garanties associées" />
        </li>
      </ul>

      <h2>Durée de conservation</h2>
      <p>
        Les demandes qui n’aboutissent pas à un contrat sont conservées au maximum trois ans à compter du dernier contact, puis
        supprimées. Les données des clients sont conservées pendant la durée de la relation contractuelle, puis archivées le temps des
        obligations légales. <LegalValue value={null} label="durées à valider par le fondateur" />
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos
        données. Pour les exercer, écrivez-nous à <LegalValue value={l.email} label="adresse e-mail" />. Une réponse vous sera apportée dans
        un délai d’un mois.
      </p>
      <p>
        Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la CNIL (
        <a href="https://www.cnil.fr" rel="noopener noreferrer">
          cnil.fr
        </a>
        ).
      </p>

      <h2>Sécurité</h2>
      <p>
        Le site est servi exclusivement en HTTPS. Les formulaires sont validés côté serveur, protégés contre les envois automatisés, et
        aucune clé ou donnée sensible n’est exposée dans le code public.
      </p>

      <h2>Cookies</h2>
      <p>
        Voir notre <Link href="/cookies">politique de cookies</Link>.
      </p>
    </LegalDocument>
  );
}
