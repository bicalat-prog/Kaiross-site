import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Expertise } from "@/components/home/Expertise";
import { Work } from "@/components/home/Work";
import { Differentiation } from "@/components/home/Differentiation";
import { Method } from "@/components/home/Method";
import { Pricing } from "@/components/home/Pricing";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { faq } from "@/content/faq";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...buildMetadata({ description: siteConfig.description, path: "/" }),
  title: { absolute: `${siteConfig.name} — Agence de création de sites internet sur mesure` },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Expertise />
      <Work />
      <Differentiation />
      <Method />
      <Pricing />
      <Faq items={faq} />
      <FinalCta />
    </>
  );
}
