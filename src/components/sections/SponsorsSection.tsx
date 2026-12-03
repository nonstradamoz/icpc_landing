import React from "react";
import Image from "next/image";
import { SPONSORS } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function SponsorsSection() {
  return (
    <section
      id="sponsors"
      aria-labelledby="sponsors-heading"
      className="py-20 md:py-24 bg-white border-b border-gold/35"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Supported By"
            title="Official Sponsors"
            subtitle="Supporting collegiate algorithmic excellence across the ICPC Asia West Amritapuri Regionals 2026."
            headingId="sponsors-heading"
          />
        </Reveal>

        <Reveal delay={0.08}>
          {/* Reference ID Card inspired bordered sponsor frame */}
          <div className="relative border border-brown/25 bg-cream/40 px-6 py-10 sm:px-10 sm:py-12">
            <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-maroon text-white font-heading font-bold text-xs uppercase tracking-[0.2em] px-5 py-1 rounded-full border border-gold/50">
              Sponsors
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 max-w-3xl mx-auto items-center">
              {SPONSORS.map((sponsor) => (
                <a
                  key={sponsor.id}
                  href={sponsor.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${sponsor.name} — ${sponsor.tier}`}
                  className={`group flex flex-col items-center justify-center p-6 sm:p-8 border border-gold/50 transition-all duration-200 hover:-translate-y-1 ${
                    sponsor.darkSurface
                      ? "bg-brown hover:border-maroon"
                      : "bg-white hover:border-maroon"
                  }`}
                >
                  <div className="relative w-44 h-16 sm:w-52 sm:h-20">
                    <Image
                      src={sponsor.logoSrc}
                      alt={sponsor.name}
                      fill
                      sizes="208px"
                      className="object-contain"
                    />
                  </div>
                  <span
                    className={`mt-4 text-[11px] font-heading font-semibold uppercase tracking-widest ${
                      sponsor.darkSurface ? "text-gold-muted" : "text-brown-muted"
                    }`}
                  >
                    {sponsor.tier}
                  </span>
                </a>
              ))}
            </div>

            <p className="mt-8 text-center text-xs sm:text-sm text-brown-muted">
              Additional regional and institutional partners will be listed here as confirmed.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
