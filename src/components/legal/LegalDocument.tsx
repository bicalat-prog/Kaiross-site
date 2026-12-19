import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { legalConfig } from "@/config/legal";

/** Valeur légale fournie, ou encart visible « À compléter » si elle est absente. */
export function LegalValue({ value, label }: { value: string | null | undefined; label: string }) {
  if (value) return <>{value}</>;
  return (
    <mark className="rounded-xs bg-electric/15 px-1.5 py-0.5 font-mono text-[0.85em] text-electric-soft">[À compléter : {label}]</mark>
  );
}

const dateFormat = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "UTC" });

export function LegalDocument({ title, path, children }: { title: string; path: string; children: ReactNode }) {
  return (
    <>
      <PageHero crumbs={[{ label: title, href: path }]} title={title}>
        <p className="eyebrow text-mineral">Dernière mise à jour : {dateFormat.format(new Date(legalConfig.lastUpdated))}</p>
      </PageHero>
      <div className="py-16 md:py-24">
        <div className="container-site grid lg:grid-cols-12">
          <div className="lg:col-span-8 lg:col-start-3">
            {!legalConfig.validated && (
              <div role="note" className="mb-12 flex gap-3 border border-electric/40 bg-electric/5 px-5 py-4 text-[0.95rem]">
                <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 text-electric-soft" strokeWidth={1.75} />
                <p>
                  <strong className="font-medium">Document provisoire.</strong> Ce texte est en cours de validation et sera complété avant la
                  mise en ligne définitive du site.
                </p>
              </div>
            )}
            <article className="prose-legal">{children}</article>
          </div>
        </div>
      </div>
    </>
  );
}
