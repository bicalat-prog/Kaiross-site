import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { mainNav } from "@/config/navigation";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="grain relative flex min-h-[80dvh] items-center overflow-hidden pt-32 pb-20">
      <div className="container-site">
        <p className="eyebrow text-mineral">Erreur 404</p>
        <h1 id="nf-title" className="mt-8 max-w-4xl text-h1">
          Mauvais moment, mauvais endroit. <span className="text-mineral">Cette page n’existe pas ou a été déplacée.</span>
        </h1>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Retour à l’accueil</ButtonLink>
          <ButtonLink href="/devis" variant="secondary" arrow={false}>
            Demander un devis
          </ButtonLink>
        </div>
        <nav aria-label="Pages principales" className="mt-16 border-t border-line pt-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline inline-flex min-h-11 items-center text-mineral hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
