import type { Metadata } from "next";
import { Info } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ProjectFigure } from "@/components/work/ProjectFigure";
import { FinalCta } from "@/components/home/FinalCta";
import { projects } from "@/content/projects";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata: Metadata = buildMetadata({
  title: "Réalisations et concepts",
  description:
    "Concepts de démonstration conçus par KAIROSS dans six secteurs : architecture, restauration, automobile, beauté, artisanat et e-commerce.",
  path: "/realisations",
});

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Réalisations", href: "/realisations" }]}
        title={
          <>
            Six concepts, <span className="text-mineral">six directions artistiques distinctes.</span>
          </>
        }
        lead={<p>Pour montrer notre démarche, nous avons imaginé des sites pour des entreprises fictives de secteurs très différents. Chacun répond à un objectif commercial précis.</p>}
      >
        <p className="flex max-w-2xl gap-3 border border-line-strong px-5 py-4 text-[0.95rem] text-mineral">
          <Info aria-hidden="true" className="mt-0.5 size-5 text-electric-soft" strokeWidth={1.75} />
          <span>
            <strong className="font-medium text-paper">Projets de démonstration.</strong> Les entreprises présentées ici sont fictives :
            il ne s’agit pas de commandes de clients réels.
          </span>
        </p>
      </PageHero>

      <Section labelledBy="concepts-title">
        <h2 id="concepts-title" className="sr-only">
          Concepts de démonstration
        </h2>
        <div className="space-y-28 md:space-y-40">
          {projects.map((project, i) => (
            <div key={project.slug} data-reveal className="grid md:grid-cols-12">
              <ProjectFigure project={project} detailed className={cn("md:col-span-9", i % 2 === 1 && "md:col-start-4")} />
            </div>
          ))}
        </div>
      </Section>

      <FinalCta title="Votre entreprise mérite son propre concept." />
    </>
  );
}
