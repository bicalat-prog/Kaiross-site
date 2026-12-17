import { Section, SectionHeading } from "@/components/ui/Section";
import { methodSteps } from "@/content/method";

export function Method({ index = "04" }: { index?: string }) {
  return (
    <Section id="methode" labelledBy="method-title">
      <SectionHeading
        id="method-title"
        index={index}
        label="Notre méthode"
        title={
          <>
            Six étapes claires. <span className="text-mineral">Vous savez toujours où en est votre projet.</span>
          </>
        }
      />
      <ol className="relative mt-16 grid gap-0 md:mt-24 md:grid-cols-2 xl:grid-cols-3">
        {methodSteps.map((step, i) => (
          <li
            key={step.title}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${(i % 3) * 80}ms` }}
            className="relative border-t border-line py-10 pr-8"
          >
            <span aria-hidden="true" className="absolute -top-px left-0 h-px w-12 bg-electric" />
            <p className="eyebrow tabular text-mineral">Étape {String(i + 1).padStart(2, "0")}</p>
            <h3 className="mt-6 text-h3">{step.title}</h3>
            <p className="mt-4 max-w-sm text-mineral">{step.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
