import type { Metadata } from "next";
import { X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Method } from "@/components/home/Method";
import { FinalCta } from "@/components/home/FinalCta";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "L'agence",
  description:
    "KAIROSS est une agence digitale française qui conçoit des sites internet sur mesure pour aider les entreprises à transformer leur présence en ligne en levier de croissance.",
  path: "/agence",
});

const principles = [
  { title: "Exigence", text: "Chaque détail compte : une typographie, un temps de chargement, un libellé de bouton. La qualité se voit dans l’ensemble, elle se construit dans les détails." },
  { title: "Clarté", text: "Pas de jargon, pas de zone d’ombre. Vous comprenez nos choix, nos prix et l’avancement de votre projet à chaque étape." },
  { title: "Utilité", text: "Un beau site qui ne génère aucun contact n’a pas rempli sa mission. Chaque décision sert un objectif commercial." },
  { title: "Durabilité", text: "Des technologies éprouvées, un code propre, un site que vous pourrez faire évoluer plutôt que reconstruire." },
];

const never = [
  "Publier de faux avis ou de faux témoignages",
  "Vous promettre la première place sur Google",
  "Vous enfermer dans une solution dont vous ne pourriez pas sortir",
  "Utiliser un modèle générique présenté comme du sur-mesure",
  "Ajouter des coûts que vous n’avez pas validés",
];

const audiences = ["Artisans", "Commerçants", "Entrepreneurs", "PME", "Restaurants", "Professions indépendantes", "Entreprises du bâtiment", "Instituts de beauté", "Marques e-commerce"];

export default function AgencePage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Agence", href: "/agence" }]}
        title={
          <>
            Votre ambition. Notre expertise. <span className="text-mineral">Votre prochain succès.</span>
          </>
        }
        lead={
          <p>
            KAIROSS est une agence digitale qui conçoit des sites internet haut de gamme pour les entreprises qui veulent faire de leur
            présence en ligne un véritable levier de croissance.
          </p>
        }
      />

      <Section labelledBy="name-title">
        <div className="grid gap-12 md:grid-cols-12 md:gap-6">
          <p data-reveal className="eyebrow text-mineral md:col-span-3 md:pt-4">
            Le nom
          </p>
          <div className="md:col-span-9">
            <h2 id="name-title" data-reveal className="text-h2">
              <span className="text-electric-soft">Kairos</span> : en grec ancien, le moment opportun. Celui où une décision change la
              suite.
            </h2>
            <div data-reveal className="mt-10 grid max-w-4xl gap-8 text-lg text-mineral md:grid-cols-2">
              <p>
                Pour une entreprise, ce moment arrive souvent quand un client potentiel découvre son site. En quelques secondes, il décide
                s’il fait confiance, s’il poursuit sa visite, s’il prend contact.
              </p>
              <p>
                Notre mission est de faire de ce moment une opportunité : des sites qui renforcent votre crédibilité, mettent en valeur votre
                savoir-faire et transforment les visiteurs en clients.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="paper" labelledBy="principles-title">
        <SectionHeading id="principles-title" tone="paper" index="01" label="Nos principes" title="Ce qui guide chacune de nos décisions" />
        <div className="mt-16 grid border-t border-line-dark md:grid-cols-2">
          {principles.map((p, i) => (
            <div key={p.title} data-reveal className={`border-b border-line-dark py-10 md:px-8 ${i % 2 === 1 ? "md:border-l" : "md:pl-0"}`}>
              <h3 className="text-h3">{p.title}</h3>
              <p className="mt-4 max-w-md text-graphite">{p.text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section labelledBy="never-title">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <SectionHeading id="never-title" index="02" label="Intégrité" title="Ce que nous ne ferons jamais" stacked />
            <p data-reveal className="mt-8 max-w-md text-mineral">
              Notre crédibilité se construit sur la qualité réelle de notre travail. Pas sur des artifices.
            </p>
          </div>
          <ul className="border-t border-line lg:col-span-6 lg:col-start-7">
            {never.map((n) => (
              <li key={n} data-reveal className="flex items-start gap-4 border-b border-line py-6 text-lg">
                <X aria-hidden="true" className="mt-1 size-5 text-mineral" strokeWidth={1.5} />
                {n}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="surface" labelledBy="audience-title" className="md:py-28">
        <div className="grid gap-10 md:grid-cols-12 md:gap-6">
          <h2 id="audience-title" data-reveal className="text-h3 md:col-span-4">
            Nous accompagnons
          </h2>
          <ul data-reveal className="flex flex-wrap gap-2 md:col-span-8">
            {audiences.map((a) => (
              <li key={a} className="rounded-pill border border-line-strong px-5 py-2.5">
                {a}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Method index="03" />
      <FinalCta />
    </>
  );
}
