import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ProjectFigure } from "@/components/work/ProjectFigure";
import { projects } from "@/content/projects";
import { cn } from "@/lib/cn";

/** Grille asymétrique : alternance de projets larges et étroits, décalés verticalement. */
const layout = [
  "md:col-span-7",
  "md:col-span-5 md:mt-40",
  "md:col-span-5",
  "md:col-span-7 md:mt-24",
  "md:col-span-7",
  "md:col-span-5 md:mt-32",
];

export function Work() {
  return (
    <Section id="realisations" tone="surface" labelledBy="work-title">
      <SectionHeading
        id="work-title"
        index="02"
        label="Réalisations"
        title={
          <>
            Six secteurs, six identités. <span className="text-mineral">Aucun modèle commun.</span>
          </>
        }
        intro={
          <p>
            Ces projets sont des <strong className="font-medium text-paper">concepts de démonstration</strong> imaginés par KAIROSS
            pour illustrer sa démarche. Ils ne représentent pas des commandes de clients réels.
          </p>
        }
      />
      <div className="mt-16 grid gap-x-6 gap-y-20 md:mt-24 md:grid-cols-12">
        {projects.map((project, i) => (
          <div key={project.slug} data-reveal className={cn(layout[i])}>
            <ProjectFigure project={project} />
          </div>
        ))}
      </div>
      <div className="mt-20 flex justify-center">
        <ButtonLink href="/realisations" variant="secondary">
          Explorer les concepts en détail
        </ButtonLink>
      </div>
    </Section>
  );
}
