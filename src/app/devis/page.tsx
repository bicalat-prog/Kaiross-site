import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { QuoteForm } from "@/components/forms/QuoteForm";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Demande de devis",
  description: "Demandez un devis gratuit pour votre site internet : site vitrine, e-commerce, refonte, référencement ou maintenance. Réponse personnalisée, sans engagement.",
  path: "/devis",
});

const next = [
  { title: "Nous étudions votre demande", text: "Chaque demande est lue attentivement, pour comprendre votre activité et vos objectifs." },
  { title: "Nous échangeons", text: "Un premier échange permet de préciser vos besoins et de répondre à vos questions." },
  { title: "Vous recevez un devis détaillé", text: "Gratuit et sans engagement : prestations, prix et calendrier, noir sur blanc." },
];

export default function DevisPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Demande de devis", href: "/devis" }]}
        title={
          <>
            Parlons de votre projet. <span className="text-mineral">Trois étapes, quelques minutes.</span>
          </>
        }
      />
      <section aria-label="Demande de devis" className="py-20 md:py-28">
        <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-6">
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <h2 className="eyebrow text-mineral">Après votre demande</h2>
              <ol className="mt-8 border-t border-line">
                {next.map((n, i) => (
                  <li key={n.title} className="grid grid-cols-[2.5rem_1fr] gap-3 border-b border-line py-6">
                    <span className="eyebrow tabular pt-1.5 text-electric-soft">0{i + 1}</span>
                    <div>
                      <h3 className="font-medium">{n.title}</h3>
                      <p className="mt-2 text-sm text-mineral">{n.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-sm text-mineral">Gratuit, sans engagement et sans création de compte.</p>
            </div>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
