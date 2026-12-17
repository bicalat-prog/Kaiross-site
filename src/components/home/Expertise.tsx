import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { expertise } from "@/content/services";

export function Expertise() {
  return (
    <Section id="expertise" labelledBy="expertise-title">
      <SectionHeading
        id="expertise-title"
        index="01"
        label="Expertise"
        title={
          <>
            Six savoir-faire, <span className="text-mineral">un seul objectif : faire grandir votre activité.</span>
          </>
        }
      />
      <ul className="mt-16 border-t border-line md:mt-24">
        {expertise.map((item, i) => (
          <li key={item.name} data-reveal style={{ ["--reveal-delay" as string]: `${i * 50}ms` }} className="border-b border-line">
            <Link
              href={item.href}
              className="group grid grid-cols-[auto_1fr_auto] items-baseline gap-x-5 gap-y-3 py-8 md:grid-cols-12 md:gap-6 md:py-10"
            >
              <span className="eyebrow tabular pt-1 text-mineral md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-h3 transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover:translate-x-2 md:col-span-4">
                {item.name}
              </span>
              <ArrowRight
                aria-hidden="true"
                strokeWidth={1.5}
                className="size-5 self-center text-mineral transition-all duration-(--duration-base) ease-(--ease-out-expo) group-hover:translate-x-1 group-hover:text-electric-soft md:order-last md:col-span-1 md:justify-self-end"
              />
              <span className="col-span-3 col-start-2 max-w-xl text-mineral md:col-span-6 md:col-start-auto">{item.benefit}</span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
