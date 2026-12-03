import React from "react";
import { Code2, Users, Compass, Globe, Award } from "lucide-react";
import { HIGHLIGHTS, HighlightItem } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Editorial Intro */}
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow="Pillars of the Contest"
              title="Competition Highlights"
              subtitle="International academic standards, algorithmic depth, and collegiate teamwork."
              align="left"
              headingId="highlights-heading"
            />
          </Reveal>

          {/* Right 2-Column Editorial Index (No repetitive 3-col cards) */}
          <Reveal className="lg:col-span-8" delay={0.08}>
            <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-gold/55">
              {HIGHLIGHTS.map((item) => {
                const Icon = ICON_MAP[item.iconName];
                return (
                  <div
                    key={item.id}
                    className="border-b border-gold/45 sm:odd:border-r sm:odd:border-gold/35 py-6 sm:px-6 first:sm:pl-0 sm:odd:pl-0 sm:even:pr-0"
                  >
                    <div className="flex items-center gap-2.5 mb-2.5">
                      <Icon
                        className="w-4 h-4 text-maroon shrink-0"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span className="font-editorial italic text-base text-burnt-orange">
                        {item.subtitle}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-base text-maroon mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-brown-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
