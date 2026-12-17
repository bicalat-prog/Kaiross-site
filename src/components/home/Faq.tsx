import { Plus } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { JsonLd } from "@/lib/seo";

type QA = { q: string; a: string };

/**
 * Accordéon basé sur <details>/<summary> : accessible au clavier et aux
 * lecteurs d'écran nativement, fonctionne sans JavaScript.
 */
export function FaqList({ items }: { items: readonly QA[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} data-reveal className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 text-lg font-medium tracking-tight transition-colors hover:text-electric-soft md:text-xl [&::-webkit-details-marker]:hidden">
            <span>{item.q}</span>
            <span
              aria-hidden="true"
              className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line-strong transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-open:rotate-45"
            >
              <Plus className="size-4" strokeWidth={1.5} />
            </span>
          </summary>
          <p className="max-w-3xl pb-8 text-mineral">{item.a}</p>
        </details>
      ))}
    </div>
  );
}

export function faqJsonLd(items: readonly QA[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.a } })),
  };
}

export function Faq({ items, index = "06" }: { items: readonly QA[]; index?: string }) {
  return (
    <Section id="faq" labelledBy="faq-title">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-4">
          <SectionHeading
            id="faq-title"
            index={index}
            label="Questions fréquentes"
            title="Vos questions, nos réponses franches."
            stacked
          />
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <FaqList items={items} />
        </div>
      </div>
      <JsonLd data={faqJsonLd(items)} />
    </Section>
  );
}
