import { Section, SectionHeading } from "@/components/ui/Section";
import { differentiators } from "@/content/differentiators";

export function Differentiation() {
  return (
    <Section id="pourquoi" tone="paper" labelledBy="why-title">
      <div className="grid gap-16 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              id="why-title"
              tone="paper"
              index="03"
              label="Pourquoi KAIROSS"
              title="Un site sur mesure, pensé pour servir votre activité."
              stacked
            />
            <p data-reveal className="mt-8 max-w-md text-lg text-graphite">
              Nous ne promettons pas de résultats que personne ne peut garantir. Nous nous engageons sur ce qui dépend de nous :
              la qualité, la rigueur et la clarté.
            </p>
          </div>
        </div>
        <ol className="border-t border-line-dark lg:col-span-6 lg:col-start-7">
          {differentiators.map((d, i) => (
            <li key={d.title} data-reveal className="grid grid-cols-[3rem_1fr] gap-4 border-b border-line-dark py-8">
              <span className="eyebrow tabular pt-2 text-electric-strong">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="text-h3">{d.title}</h3>
                <p className="mt-3 max-w-lg text-graphite">{d.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
