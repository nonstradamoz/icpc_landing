import React from "react";
import { Code2, Users, Compass, Globe, Award } from "lucide-react";
import { HIGHLIGHTS, HighlightItem } from "@/data/eventData";
import {
  Reveal,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";

const ICON_MAP: Record<HighlightItem["iconName"], React.ElementType> = {
  code: Code2,
  users: Users,
  compass: Compass,
  globe: Globe,
  award: Award,
};

export function HighlightsSection() {
  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="relative py-16 md:py-24 bg-cream paper-grain border-b border-gold/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Pillars of the Contest"
            title="Competition Highlights"
            subtitle="International academic standards, algorithmic depth, and collegiate teamwork."
            headingId="highlights-heading"
          />
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <StaggerItem key={item.id}>
                <article className="relative h-full bg-white border border-gold/55 p-6 flex flex-col justify-between hover:border-maroon/65 hover:shadow-[0_12px_30px_-16px_rgba(73,48,35,0.22)] transition-all duration-300 group overflow-hidden">
                  <span
                    className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-maroon via-gold to-maroon scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="inline-flex items-center justify-center w-10 h-10 border border-gold/60 bg-cream text-maroon group-hover:bg-maroon group-hover:text-white transition-colors duration-200">
                        <Icon className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="text-xs font-heading font-semibold uppercase tracking-widest text-gold">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="font-editorial italic text-base text-burnt-orange mb-0.5">
                      {item.subtitle}
                    </p>
                    <h3 className="font-heading font-bold text-lg text-maroon mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-brown-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div
                    className="mt-5 pt-3 border-t border-gold/25 flex items-center gap-2"
                    aria-hidden="true"
                  >
                    <span className="h-1.5 w-1.5 rotate-45 bg-gold transition-transform duration-300 group-hover:rotate-90" />
                    <span className="h-px flex-1 bg-gold/30" />
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
