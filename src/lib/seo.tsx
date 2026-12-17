import type { Metadata } from "next";
import { absoluteUrl, siteConfig } from "@/config/site";

/** Métadonnées propres à chaque page : titre, description, canonique, Open Graph. */
export function buildMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title?: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      siteName: siteConfig.name,
      url,
      title: title ? `${title} — ${siteConfig.name}` : siteConfig.name,
      description,
    },
    twitter: { card: "summary_large_image" },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}

/** Données structurées véridiques : uniquement ce qui est connu. */
export function organizationJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    areaServed: { "@type": "Country", name: "France" },
    knowsLanguage: "fr",
  };
  if (siteConfig.contact.email) data.email = siteConfig.contact.email;
  if (siteConfig.social.length) data.sameAs = siteConfig.social.map((s) => s.href);
  return data;
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      // Le contenu provient exclusivement de constantes du dépôt ; "<" est échappé par précaution.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
