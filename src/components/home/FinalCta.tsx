import { ButtonLink } from "@/components/ui/Button";

export function FinalCta({
  title = "Et si votre prochain avantage concurrentiel commençait ici ?",
  text = "Parlez-nous de votre projet. Vous recevez une réponse personnalisée et un devis détaillé, gratuitement et sans engagement.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="final-cta-title" className="grain relative overflow-hidden border-t border-line bg-ink py-28 md:py-44">
      {/* Cadran statique en filigrane, rappel de la signature du hero */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute top-1/2 left-1/2 w-[160vw] max-w-[78rem] -translate-x-1/2 -translate-y-1/2 opacity-[0.07] md:w-[110vw]"
      >
        {Array.from({ length: 120 }, (_, i) => {
          const a = (i / 120) * Math.PI * 2;
          const major = i % 10 === 0;
          const r1 = major ? 168 : 180;
          return (
            <line
              key={i}
              x1={200 + Math.cos(a) * r1}
              y1={200 + Math.sin(a) * r1}
              x2={200 + Math.cos(a) * 190}
              y2={200 + Math.sin(a) * 190}
              stroke="#f5f5f7"
              strokeWidth={major ? 1.2 : 0.6}
            />
          );
        })}
        <circle cx="200" cy="200" r="140" fill="none" stroke="#f5f5f7" strokeWidth="0.6" />
      </svg>
      <div className="container-site relative text-center">
        <p data-reveal className="eyebrow text-mineral">
          Votre projet
        </p>
        <h2 id="final-cta-title" data-reveal className="mx-auto mt-8 max-w-5xl text-h1">
          {title}
        </h2>
        <p data-reveal className="mx-auto mt-8 max-w-xl text-lead text-mineral">
          {text}
        </p>
        <div data-reveal className="mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/devis" className="min-h-14 px-8 text-base">
            Demander mon devis gratuit
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" arrow={false} className="min-h-14 px-8 text-base">
            Poser une question
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
