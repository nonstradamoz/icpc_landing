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
      className="py-20 md:py-28 bg-cream paper-grain border-b border-gold/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Pillars of the Contest"
            title="Competition Highlights"
            subtitle="International academic standards, algorithmic depth, and collegiate teamwork."
            align="left"
            headingId="highlights-heading"
          />
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-gold/55">
          {HIGHLIGHTS.map((item) => {
            const Icon = ICON_MAP[item.iconName];
            return (
              <StaggerItem
                key={item.id}
                className="border-b border-gold/45 md:odd:border-r lg:odd:border-r-0 lg:border-r lg:[&:nth-child(3n)]:border-r-0 border-gold/35 p-6 sm:p-8 transition-colors duration-300 hover:bg-white/60"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon
                    className="w-5 h-5 text-maroon shrink-0"
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />
                  <span className="font-editorial italic text-base text-burnt-orange">
                    {item.subtitle}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-lg text-maroon mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-brown-muted leading-relaxed">
                  {item.description}
                </p>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
