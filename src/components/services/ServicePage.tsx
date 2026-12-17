import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FaqList, faqJsonLd } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { formatPrice, offers } from "@/config/offers";
import { absoluteUrl, siteConfig } from "@/config/site";
import { services, type Service } from "@/content/services";
import { JsonLd } from "@/lib/seo";

export function ServicePage({ service }: { service: Service }) {
  const offer = offers.find((o) => o.id === service.relatedOffer);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Services", href: "/services" },
          { label: service.short, href: `/services/${service.slug}` },
        ]}
        title={service.heroTitle}
        lead={<p>{service.heroLead}</p>}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/devis">Demander un devis</ButtonLink>
          <ButtonLink href="/tarifs" variant="secondary" arrow={false}>
            Voir les tarifs
          </ButtonLink>
        </div>
      </PageHero>

      <Section labelledBy="outcomes-title">
        <SectionHeading id="outcomes-title" index="01" label={service.name} title="Ce que cela change pour vous" />
        <div className="mt-16 grid border-t border-line md:mt-20 md:grid-cols-3">
          {service.outcomes.map((o, i) => (
            <div key={o.title} data-reveal className={`border-b border-line py-10 md:border-b-0 md:px-8 md:py-12 ${i > 0 ? "md:border-l" : "md:pl-0"}`}>
              <p className="eyebrow tabular text-electric-soft">0{i + 1}</p>
              <h3 className="mt-6 text-h3">{o.title}</h3>
              <p className="mt-4 text-mineral">{o.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="paper" labelledBy="deliverables-title">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHeading id="deliverables-title" tone="paper" index="02" label="Concrètement" title="Ce que comprend la prestation" stacked />
            <div data-reveal className="mt-10">
              <p className="eyebrow text-graphite">Pour qui</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {service.forWhom.map((w) => (
                  <li key={w} className="rounded-pill border border-line-dark px-4 py-2 text-sm">
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <ul className="border-t border-line-dark lg:col-span-6 lg:col-start-7">
            {service.deliverables.map((d) => (
              <li key={d} data-reveal className="flex items-start gap-4 border-b border-line-dark py-5 text-lg">
                <Check aria-hidden="true" strokeWidth={1.75} className="mt-1 size-5 text-electric-strong" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {offer && (
        <Section tone="surface" labelledBy="offer-title">
          <div className="grid items-end gap-10 md:grid-cols-12 md:gap-6">
            <div className="md:col-span-8">
              <p data-reveal className="eyebrow text-mineral">
                Offre conseillée
              </p>
              <h2 id="offer-title" data-reveal className="mt-6 text-h2">
                {offer.name} <span className="text-mineral">— à partir de {formatPrice(offer.priceFrom)}</span>
              </h2>
              <p data-reveal className="mt-6 max-w-2xl text-lead text-mineral">
                {offer.summary}
              </p>
            </div>
            <div data-reveal className="flex flex-col gap-3 md:col-span-4 md:items-end">
              <ButtonLink href={`/devis?offre=${offer.id}`}>Demander un devis</ButtonLink>
              <Link href="/tarifs" className="link-underline text-mineral hover:text-paper">
                Comparer toutes les offres
              </Link>
            </div>
          </div>
        </Section>
      )}

      <Section labelledBy="service-faq-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-4">
            <SectionHeading id="service-faq-title" index="03" label="Questions" title="Avant de vous lancer" stacked />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FaqList items={service.faq} />
          </div>
        </div>
      </Section>

      <Section tone="surface" labelledBy="other-services-title" className="md:py-24">
        <h2 id="other-services-title" className="eyebrow text-mineral">
          Nos autres services
        </h2>
        <ul className="mt-8 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s) => (
            <li key={s.slug} className="border-b border-line lg:border-r lg:last:border-r-0">
              <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-4 py-6 lg:px-6 lg:first:pl-0">
                <span className="text-lg transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:translate-x-1">{s.short}</span>
                <ArrowRight aria-hidden="true" className="size-4 text-mineral group-hover:text-electric-soft" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCta />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.name,
            description: service.metaDescription,
            serviceType: service.name,
            areaServed: { "@type": "Country", name: "France" },
            provider: { "@type": "ProfessionalService", name: siteConfig.name, url: siteConfig.url },
            url: absoluteUrl(`/services/${service.slug}`),
            ...(offer
              ? { offers: { "@type": "Offer", name: offer.name, priceSpecification: { "@type": "PriceSpecification", minPrice: offer.priceFrom, priceCurrency: "EUR" } } }
              : {}),
          },
          faqJsonLd(service.faq),
        ]}
      />
    </>
  );
}
