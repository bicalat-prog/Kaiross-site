import { Check } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { formatPrice, maintenancePlans, offers, priceNote } from "@/config/offers";
import { cn } from "@/lib/cn";

/** Les trois offres : colonnes séparées par des filets, pas de cartes. */
export function OffersGrid() {
  return (
    <div className="grid border-t border-line lg:grid-cols-3">
      {offers.map((offer, i) => (
        <article
          key={offer.id}
          data-reveal
          style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
          aria-labelledby={`offer-${offer.id}`}
          className={cn(
            "relative flex flex-col border-b border-line py-10 lg:border-b-0 lg:px-8 lg:py-12",
            i > 0 && "lg:border-l",
            i === 0 && "lg:pl-0",
            i === offers.length - 1 && "lg:pr-0",
          )}
        >
          {offer.highlighted && <span aria-hidden="true" className="absolute -top-px left-0 h-0.5 w-full bg-electric lg:left-8 lg:w-[calc(100%-4rem)]" />}
          <div className="flex items-center justify-between gap-4">
            <h3 id={`offer-${offer.id}`} className="eyebrow text-paper">
              {offer.name}
            </h3>
            {offer.highlighted && <span className="eyebrow text-electric-soft">Le plus demandé</span>}
          </div>
          <p className="mt-8 flex items-baseline gap-2">
            <span className="text-sm text-mineral">À partir de</span>
            <span className="tabular text-h2">{formatPrice(offer.priceFrom)}</span>
          </p>
          <p className="mt-5 text-mineral">{offer.summary}</p>
          <ul className="mt-8 space-y-3 border-t border-line pt-8">
            {offer.includes.map((item) => (
              <li key={item} className="flex gap-3 text-paper/90">
                <Check aria-hidden="true" strokeWidth={1.75} className="mt-0.5 size-4 text-electric-soft" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-mineral">
            <span className="text-paper/90">Idéal pour : </span>
            {offer.idealFor}
          </p>
          <div className="mt-auto pt-10">
            <ButtonLink
              href={`/devis?offre=${offer.id}`}
              variant={offer.highlighted ? "primary" : "secondary"}
              className="w-full"
              aria-label={`Demander un devis — ${offer.name}`}
            >
              Demander un devis
            </ButtonLink>
          </div>
        </article>
      ))}
    </div>
  );
}

export function MaintenancePlans() {
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
      <div className="lg:col-span-4">
        <h3 data-reveal className="text-h3">
          Maintenance et accompagnement
        </h3>
        <p data-reveal className="mt-4 max-w-sm text-mineral">
          Facultatifs et sans surprise : des abonnements mensuels pour garder un site sûr, rapide et à jour.
        </p>
      </div>
      <ul className="border-t border-line lg:col-span-8">
        {maintenancePlans.map((plan) => (
          <li key={plan.id} data-reveal className="grid gap-4 border-b border-line py-7 sm:grid-cols-12 sm:items-baseline">
            <p className="sm:col-span-3">
              <span className="font-medium">{plan.name}</span>
            </p>
            <p className="text-mineral sm:col-span-6">
              {plan.summary} <span className="text-paper/75">{plan.includes.join(" · ")}.</span>
            </p>
            <p className="tabular sm:col-span-3 sm:text-right">
              <span className="text-sm text-mineral">dès </span>
              <span className="text-2xl tracking-tight">{formatPrice(plan.monthlyFrom)}</span>
              <span className="text-sm text-mineral"> / mois</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function PriceNote({ className }: { className?: string }) {
  return <p className={cn("text-sm text-mineral", className)}>{priceNote}</p>;
}
