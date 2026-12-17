import { Section, SectionHeading } from "@/components/ui/Section";
import { MaintenancePlans, OffersGrid, PriceNote } from "./Offers";

export function Pricing() {
  return (
    <Section id="tarifs" tone="surface" labelledBy="pricing-title">
      <SectionHeading
        id="pricing-title"
        index="05"
        label="Offres"
        title={
          <>
            Des prix affichés. <span className="text-mineral">Un devis détaillé, toujours.</span>
          </>
        }
        intro="Trois points de départ clairs, ajustés ensuite à votre projet réel. Vous savez à quoi vous attendre avant même le premier échange."
      />
      <div className="mt-16 md:mt-24">
        <OffersGrid />
        <PriceNote className="mt-8" />
      </div>
      <div className="mt-24">
        <MaintenancePlans />
      </div>
    </Section>
  );
}
