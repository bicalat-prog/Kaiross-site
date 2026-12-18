import type { Project } from "@/content/projects";
import { ProjectVisual } from "./ProjectVisual";
import { cn } from "@/lib/cn";

/** Projet de démonstration avec son label « Concept » toujours visible. */
export function ProjectFigure({ project, className, detailed = false }: { project: Project; className?: string; detailed?: boolean }) {
  return (
    <figure className={cn("group", className)}>
      <div className="relative overflow-hidden">
        <div className="transition-transform duration-(--duration-slow) ease-(--ease-out-expo) group-hover:scale-[1.02]">
          <ProjectVisual project={project} />
        </div>
      </div>
      <figcaption className="mt-5">
        <div className="flex items-baseline justify-between gap-4 border-b border-line pb-4">
          <h3 className="text-xl font-medium tracking-tight">{project.name}</h3>
          <p className="eyebrow flex items-center gap-2 text-mineral">
            <span className="rounded-xs border border-electric-soft/60 px-1.5 py-1 text-electric-soft">Concept</span>
            <span className="sr-only">, secteur : </span>
            <span>{project.sector}</span>
          </p>
        </div>
        <p className="mt-4 max-w-xl text-mineral">{project.idea}</p>
        {detailed && (
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="eyebrow text-mineral">Intention</p>
              <p className="mt-2 text-paper/90">{project.intent}</p>
            </div>
            <div>
              <p className="eyebrow text-mineral">Fonctionnalités</p>
              <ul className="mt-2 space-y-1 text-paper/90">
                {project.features.map((f) => (
                  <li key={f}>— {f}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </figcaption>
    </figure>
  );
}
