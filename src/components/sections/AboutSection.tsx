import React from "react";
import { ABOUT_CONTENT } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { GoldSparkle } from "@/components/decorative/GoldSparkle";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative py-20 md:py-28 bg-white border-b border-gold/35 overflow-hidden"
    >
      <GoldSparkle
        size="md"
        className="hidden lg:block absolute top-14 right-12 opacity-60"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={ABOUT_CONTENT.eyebrow}
            title={ABOUT_CONTENT.heading}
            headingId="about-heading"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Editorial Narrative */}
          <Reveal className="lg:col-span-7 space-y-5" delay={0.05}>
            <p className="font-editorial text-2xl md:text-[26px] leading-snug text-maroon font-medium border-l-4 border-gold pl-5 py-1">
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

          {/* Key Facts Editorial Ledger */}
          <Reveal className="lg:col-span-5" delay={0.12}>
            <div className="bg-cream border border-gold/65 p-6 sm:p-8 relative shadow-[0_12px_36px_-18px_rgba(73,48,35,0.2)]">
              {/* Subtle inner heritage frame */}
              <div
                className="absolute inset-2 border border-gold/30 pointer-events-none"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between mb-6 pb-3 border-b border-gold/50">
                <h3 className="font-heading font-bold text-xs sm:text-sm uppercase tracking-[0.18em] text-maroon">
                  Regional Overview
                </h3>
                <span className="w-2 h-2 rotate-45 bg-gold" aria-hidden="true" />
              </div>
              <dl className="divide-y divide-gold/35">
                {ABOUT_CONTENT.keyFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-[11px] font-heading font-semibold uppercase tracking-[0.14em] text-burnt-orange shrink-0">
                      {fact.label}
                    </dt>
                    <dd className="text-sm font-medium text-brown sm:text-right tabular-nums">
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
