import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import { Method } from "@/components/home/Method";
import { FinalCta } from "@/components/home/FinalCta";
import { services } from "@/content/services";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Sites vitrines, boutiques e-commerce, refonte, design UI/UX, référencement naturel et maintenance : découvrez les services de l’agence KAIROSS.",
  path: "/services",
});

const designPrinciples = [
  { title: "Comprendre avant de dessiner", text: "Qui sont vos visiteurs, que cherchent-ils, qu’est-ce qui les fera passer à l’action ? Le design découle de ces réponses." },
  { title: "Une hiérarchie limpide", text: "En quelques secondes, le visiteur sait qui vous êtes, ce que vous proposez et comment vous contacter." },
  { title: "Accessible à tous", text: "Contrastes, tailles de texte, navigation au clavier : un site agréable pour tous est aussi un site mieux référencé." },
  { title: "Une identité qui vous ressemble", text: "Typographie, couleurs, compositions : aucun modèle recyclé, une direction artistique propre à votre entreprise." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Services", href: "/services" }]}
        title={
          <>
            Tout ce qu’il faut pour réussir en ligne, <span className="text-mineral">sans multiplier les prestataires.</span>
          </>
        }
        lead={<p>De la création à la maintenance, chaque service est pensé pour un objectif concret : renforcer votre crédibilité et développer votre activité.</p>}
      />

      <Section labelledBy="services-list-title">
        <h2 id="services-list-title" className="sr-only">
          Nos services
        </h2>
        <ul className="border-t border-line">
          {services.map((s) => (
            <li key={s.slug} data-reveal className="border-b border-line">
              <Link href={`/services/${s.slug}`} className="group grid gap-6 py-12 md:grid-cols-12 md:py-16">
                <span className="eyebrow tabular text-mineral md:col-span-1 md:pt-3">{s.index}</span>
                <div className="md:col-span-6">
                  <h3 className="text-h2 transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:translate-x-2">{s.short}</h3>
                </div>
                <div className="md:col-span-4 md:pt-3">
                  <p className="text-mineral">{s.benefit}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-electric-soft">
                    Découvrir le service
                    <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="design" tone="paper" labelledBy="design-title">
        <SectionHeading
          id="design-title"
          tone="paper"
          index="06"
          label="Design UI/UX"
          title="Le design n’est pas une décoration. C’est ce qui transforme une visite en contact."
          intro="Présent dans chacun de nos projets, le design d’interface et d’expérience guide vos visiteurs, du premier regard jusqu’à la prise de contact."
        />
        <div className="mt-16 grid border-t border-line-dark md:mt-20 md:grid-cols-2 lg:grid-cols-4">
          {designPrinciples.map((p, i) => (
            <div key={p.title} data-reveal className={`border-b border-line-dark py-10 lg:border-b-0 lg:px-6 ${i > 0 ? "lg:border-l" : "lg:pl-0"}`}>
              <p className="eyebrow tabular text-electric-strong">0{i + 1}</p>
              <h3 className="mt-6 text-xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-3 text-graphite">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-14">
          <ButtonLink href="/devis" variant="primary-on-paper">
            Parler de votre projet
          </ButtonLink>
        </div>
      </Section>

      <Method index="07" />
      <FinalCta />
    </>
  );
}
