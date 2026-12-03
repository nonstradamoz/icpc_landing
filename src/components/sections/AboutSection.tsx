import React from "react";
import { ABOUT_CONTENT } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 md:py-28 bg-white border-b border-gold/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Editorial Narrative */}
          <Reveal className="lg:col-span-7">
            <SectionHeading
              eyebrow={ABOUT_CONTENT.eyebrow}
              title={ABOUT_CONTENT.heading}
              align="left"
              headingId="about-heading"
            />
            <p className="font-editorial text-2xl md:text-[26px] leading-snug text-maroon font-medium mb-6">
              {ABOUT_CONTENT.lead}
            </p>
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-brown-muted text-base md:text-lg leading-relaxed"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Clean Hairline Editorial Ledger */}
          <Reveal className="lg:col-span-5 lg:pt-6" delay={0.1}>
            <div className="border-t-2 border-maroon pt-5">
              <h3 className="font-heading font-bold text-xs uppercase tracking-[0.2em] text-maroon mb-4">
                Regional Overview
              </h3>
              <dl className="divide-y divide-gold/40 border-b border-gold/40">
                {ABOUT_CONTENT.keyFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="py-4 flex items-baseline justify-between gap-6"
                  >
                    <dt className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-burnt-orange shrink-0">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-brown text-right tabular-nums">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
