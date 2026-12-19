import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { MaintenancePlans, OffersGrid, PriceNote } from "@/components/home/Offers";
import { FaqList, faqJsonLd } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { faq } from "@/content/faq";
import { formatPrice, maintenancePlans, offers } from "@/config/offers";
import { JsonLd, buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Tarifs",
  // Construite depuis src/config/offers.ts : un changement de prix y est repris automatiquement.
  description: `Tarifs de création de site internet : ${offers
    .map((o) => `${o.name} dès ${formatPrice(o.priceFrom)}`)
    .join(", ")}, et maintenance dès ${formatPrice(Math.min(...maintenancePlans.map((p) => p.monthlyFrom)))} par mois. Devis gratuit et détaillé.`,
  path: "/tarifs",
});

const commitments = [
  { title: "Devis gratuit et détaillé", text: "Chaque poste est expliqué. Vous savez exactement ce que vous payez, et pourquoi." },
  { title: "Coûts récurrents annoncés", text: "Nom de domaine, hébergement, abonnements éventuels : tout est indiqué avant de commencer." },
  { title: "Aucun engagement caché", text: "La maintenance est facultative. Vous restez libre de vos choix après la mise en ligne." },
];

const pricingFaq = faq.filter((f) => (["cost", "payment", "maintenance", "ownership"] as string[]).includes(f.id));

export default function TarifsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Tarifs", href: "/tarifs" }]}
        title={
          <>
            Des tarifs clairs, <span className="text-mineral">affichés avant le premier échange.</span>
          </>
        }
        lead={<p>Trois points de départ pour situer votre projet. Le prix final est fixé dans un devis détaillé, après avoir compris vos besoins réels.</p>}
      />

      <Section labelledBy="offers-title">
        <h2 id="offers-title" className="sr-only">
          Nos offres de création
        </h2>
        <OffersGrid />
        <PriceNote className="mt-8" />
      </Section>

      <Section tone="surface" labelledBy="maintenance-title" className="md:py-28">
        <h2 id="maintenance-title" className="sr-only">
          Abonnements de maintenance
        </h2>
        <MaintenancePlans />
      </Section>

      <Section tone="paper" labelledBy="commitments-title">
        <SectionHeading id="commitments-title" tone="paper" index="—" label="Transparence" title="Nos engagements sur les prix" />
        <div className="mt-16 grid border-t border-line-dark md:grid-cols-3">
          {commitments.map((c, i) => (
            <div key={c.title} data-reveal className={`border-b border-line-dark py-10 md:border-b-0 md:px-8 ${i > 0 ? "md:border-l" : "md:pl-0"}`}>
              <h3 className="text-h3">{c.title}</h3>
              <p className="mt-4 text-graphite">{c.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="pricing-faq-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <SectionHeading id="pricing-faq-title" label="Questions" title="Les questions que l’on nous pose sur les prix" stacked />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqList items={pricingFaq} />
          </div>
        </div>
        <JsonLd data={faqJsonLd(pricingFaq)} />
      </Section>

      <FinalCta title="Un projet en tête ? Obtenez un prix précis." />
    </>
  );
}
