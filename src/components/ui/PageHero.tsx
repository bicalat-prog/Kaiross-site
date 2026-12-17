import Link from "next/link";
import type { ReactNode } from "react";
import { absoluteUrl } from "@/config/site";
import { JsonLd } from "@/lib/seo";

type Crumb = { label: string; href: string };

/** En-tête des pages intérieures : fil d’Ariane, titre, introduction. */
export function PageHero({
  crumbs,
  title,
  lead,
  children,
}: {
  crumbs: Crumb[];
  title: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
}) {
  const trail = [{ label: "Accueil", href: "/" }, ...crumbs];
  return (
    <section className="grain relative overflow-hidden border-b border-line pt-36 pb-20 md:pt-44 md:pb-28">
      <div className="container-site">
        <nav aria-label="Fil d’Ariane">
          <ol className="eyebrow flex flex-wrap items-center gap-2 text-mineral">
            {trail.map((c, i) => (
              <li key={c.href} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i === trail.length - 1 ? (
                  <span aria-current="page" className="text-paper">
                    {c.label}
                  </span>
                ) : (
                  <Link href={c.href} className="link-underline inline-flex min-h-6 items-center hover:text-paper">
                    {c.label}
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 className="hero-fade mt-10 max-w-5xl text-h1" style={{ ["--d" as string]: "0ms" }}>
          {title}
        </h1>
        {lead && (
          <div className="hero-fade mt-8 max-w-2xl text-lead text-mineral" style={{ ["--d" as string]: "120ms" }}>
            {lead}
          </div>
        )}
        {children && (
          <div className="hero-fade mt-10" style={{ ["--d" as string]: "220ms" }}>
            {children}
          </div>
        )}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: trail.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: absoluteUrl(c.href) })),
        }}
      />
    </section>
  );
}
