import { ButtonLink } from "@/components/ui/Button";
import { KairosDial } from "./KairosDial";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="grain relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="container-site relative">
        <div className="grid items-center gap-y-12 lg:grid-cols-12 lg:gap-x-6">
          <div className="relative z-10 lg:col-span-7">
            <p className="hero-fade eyebrow flex items-center gap-3 text-mineral" style={{ ["--d" as string]: "0ms" }}>
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-electric" />
              Agence digitale · Création de sites internet
            </p>

            <h1 id="hero-title" className="mt-8 text-display font-medium">
              <span className="hero-line text-mineral">
                <span style={{ ["--i" as string]: 0 }}>Nous ne créons pas</span>
              </span>{" "}
              <span className="hero-line text-mineral">
                <span style={{ ["--i" as string]: 1 }}>simplement des sites.</span>
              </span>{" "}
              <span className="hero-line">
                <span style={{ ["--i" as string]: 2 }}>Nous construisons</span>
              </span>{" "}
              <span className="hero-line">
                <span style={{ ["--i" as string]: 3 }}>
                  votre avantage <span className="text-electric-soft">digital.</span>
                </span>
              </span>
            </h1>
          </div>

          <figure className="hero-fade mx-auto w-full max-w-[min(30rem,88vw)] lg:col-span-5 lg:max-w-none" style={{ ["--d" as string]: "250ms" }}>
            <div className="relative aspect-square w-full">
              <KairosDial className="absolute inset-0 size-full" />
            </div>
            <figcaption className="eyebrow mt-2 flex flex-wrap justify-between gap-x-4 gap-y-2 text-mineral">
              <span>
                <span className="text-paper">Kairos</span> — grec ancien
              </span>
              <span>« le moment opportun »</span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-14 grid gap-10 border-t border-line pt-10 md:mt-20 lg:grid-cols-12 lg:gap-6">
          <p className="hero-fade max-w-xl text-lead text-mineral lg:col-span-6" style={{ ["--d" as string]: "350ms" }}>
            KAIROSS conçoit des expériences digitales ambitieuses, performantes et pensées pour transformer vos visiteurs en
            clients.
          </p>
          <div
            className="hero-fade flex flex-col gap-3 sm:flex-row sm:items-start lg:col-span-6 lg:justify-end"
            style={{ ["--d" as string]: "450ms" }}
          >
            <ButtonLink href="/devis">Démarrer mon projet</ButtonLink>
            <ButtonLink href="/#expertise" variant="secondary" arrow={false}>
              Découvrir notre savoir-faire
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
