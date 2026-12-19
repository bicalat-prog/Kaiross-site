import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/forms/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: "Une question sur nos services ou nos tarifs ? Contactez l’agence KAIROSS.",
  path: "/contact",
});

export default function ContactPage() {
  const { email, phone, area } = siteConfig.contact;
  return (
    <>
      <PageHero
        crumbs={[{ label: "Contact", href: "/contact" }]}
        title={
          <>
            Une question ? <span className="text-mineral">Écrivez-nous.</span>
          </>
        }
        lead={<p>Pour une demande chiffrée, le formulaire de devis est le plus rapide. Pour tout le reste, ce formulaire est fait pour vous.</p>}
      />
      <section aria-label="Contact" className="py-20 md:py-28">
        <div className="container-site grid gap-16 lg:grid-cols-12 lg:gap-6">
          <aside className="space-y-10 lg:col-span-4">
            <div>
              <h2 className="eyebrow text-mineral">Un projet précis ?</h2>
              <p className="mt-4 text-mineral">Décrivez-le en trois étapes et recevez un devis détaillé, gratuitement.</p>
              <ButtonLink href="/devis" className="mt-6">
                Demander un devis
              </ButtonLink>
            </div>
            <div className="border-t border-line pt-10">
              <h2 className="eyebrow text-mineral">Coordonnées</h2>
              <ul className="mt-4 space-y-2">
                {email && (
                  <li>
                    <a href={`mailto:${email}`} className="link-underline">
                      {email}
                    </a>
                  </li>
                )}
                {phone && (
                  <li>
                    <a href={`tel:${phone.replace(/\s/g, "")}`} className="link-underline">
                      {phone}
                    </a>
                  </li>
                )}
                <li className="text-mineral">{area}</li>
              </ul>
              <p className="mt-6 text-sm text-mineral">
                Consultez aussi nos <Link href="/#faq" className="text-paper underline underline-offset-4">questions fréquentes</Link>.
              </p>
            </div>
          </aside>
          <div className="lg:col-span-7 lg:col-start-6">
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
