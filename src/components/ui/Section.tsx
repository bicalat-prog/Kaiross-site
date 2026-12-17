import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "ink" | "paper" | "surface";

const tones: Record<Tone, string> = {
  ink: "bg-ink text-paper",
  surface: "bg-surface text-paper",
  paper: "on-paper bg-paper text-ink",
};

export function Section({
  id,
  tone = "ink",
  className,
  children,
  labelledBy,
}: {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-24 md:py-36", tones[tone], className)}>
      <div className="container-site">{children}</div>
    </section>
  );
}

/**
 * En-tête de section éditorial : index numéroté + libellé en mono,
 * titre large, introduction optionnelle sur une colonne décalée.
 */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  id,
  tone = "ink",
  as: Tag = "h2",
  stacked = false,
  className,
}: {
  index?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
  tone?: Tone;
  as?: "h1" | "h2";
  /** Libellé au-dessus du titre (pour les colonnes étroites). */
  stacked?: boolean;
  className?: string;
}) {
  const muted = tone === "paper" ? "text-graphite" : "text-mineral";
  return (
    <header className={cn("grid gap-8", !stacked && "md:grid-cols-12 md:gap-6", className)}>
      <p data-reveal className={cn("eyebrow flex items-center gap-3", !stacked && "md:col-span-3 md:pt-3", muted)}>
        {index && <span className={tone === "paper" ? "text-electric-strong" : "text-electric-soft"}>{index}</span>}
        <span aria-hidden="true" className={cn("h-px w-8", tone === "paper" ? "bg-ink/25" : "bg-paper/25")} />
        <span>{label}</span>
      </p>
      <div className={stacked ? undefined : "md:col-span-9"}>
        <Tag id={id} data-reveal className={Tag === "h1" ? "text-h1" : "text-h2"}>
          {title}
        </Tag>
        {intro && (
          <div data-reveal style={{ ["--reveal-delay" as string]: "80ms" }} className={cn("mt-6 max-w-2xl text-lead", muted)}>
            {intro}
          </div>
        )}
      </div>
    </header>
  );
}
