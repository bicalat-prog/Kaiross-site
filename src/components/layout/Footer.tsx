import Link from "next/link";
import { Logo } from "./Logo";
import { legalNav, mainNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";

export function Footer() {
  const { email, phone, area } = siteConfig.contact;
  return (
    <footer className="grain border-t border-line bg-ink pt-20 pb-10">
      <div className="container-site">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="-m-2 inline-block p-2" aria-label={`${siteConfig.name} — accueil`}>
              <Logo />
            </Link>
            <p className="mt-6 max-w-xs text-mineral">{siteConfig.tagline}</p>
          </div>

          <nav aria-label="Services" className="md:col-span-3">
            <h2 className="eyebrow text-mineral">Services</h2>
            <ul className="mt-6 space-y-1">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="link-underline inline-flex min-h-9 items-center text-paper/85 hover:text-paper">
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Agence" className="md:col-span-2">
            <h2 className="eyebrow text-mineral">Agence</h2>
            <ul className="mt-6 space-y-1">
              {[...mainNav.filter((i) => i.href !== "/services"), { label: "Demande de devis", href: "/devis" }, { label: "Contact", href: "/contact" }].map(
                (item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="link-underline inline-flex min-h-9 items-center text-paper/85 hover:text-paper">
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="eyebrow text-mineral">Contact</h2>
            <ul className="mt-6 space-y-3 text-paper/85">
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
              <li>
                <Link href="/devis" className="link-underline inline-flex min-h-9 items-center text-electric-soft">
                  Demander un devis gratuit
                </Link>
              </li>
            </ul>
            {siteConfig.social.length > 0 && (
              <ul className="mt-6 flex gap-4">
                {siteConfig.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="link-underline text-paper/85" rel="noopener noreferrer" target="_blank">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-line pt-8 text-sm text-mineral md:flex-row md:items-center md:justify-between">
          <p>© {siteConfig.name}. Tous droits réservés.</p>
          <nav aria-label="Informations légales">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="link-underline inline-flex min-h-9 items-center hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
