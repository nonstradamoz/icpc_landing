import React from "react";
import { MapPin, Train, Plane, Building2, ExternalLink } from "lucide-react";
import { VENUE_CONTENT } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { MandalaCorner } from "@/components/decorative/MandalaCorner";

export function VenueSection() {
  const travelIcons = [Train, Plane, Building2];

  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="relative py-20 md:py-28 bg-cream paper-grain border-b border-gold/35 overflow-hidden"
    >
      <MandalaCorner
        variant="outline"
        position="top-right"
        className="hidden md:block absolute top-0 right-0 w-48 h-48 opacity-45"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow={VENUE_CONTENT.eyebrow}
            title={VENUE_CONTENT.heading}
            headingId="venue-heading"
          />
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Venue & Travel Details */}
          <Reveal className="lg:col-span-6 flex flex-col justify-between bg-white border border-gold/60 p-7 sm:p-9" delay={0.05}>
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-widest text-burnt-orange mb-3">
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Regional Host Campus</span>
              </div>

              <h3 className="font-heading font-bold text-xl sm:text-2xl text-maroon mb-4">
                {VENUE_CONTENT.venueName}
              </h3>

              <p className="text-brown-muted text-sm md:text-base leading-relaxed mb-6">
                {VENUE_CONTENT.institutionDetails}
              </p>

              <address className="not-italic bg-cream border-l-4 border-maroon px-4 py-3 text-sm text-brown space-y-0.5 mb-7">
                {VENUE_CONTENT.addressLines.map((line, i) => (
                  <p key={i} className={i === 0 ? "font-semibold text-maroon" : ""}>
                    {line}
                  </p>
                ))}
              </address>

              <div className="space-y-4">
                <h4 className="font-heading font-bold text-xs uppercase tracking-[0.15em] text-maroon border-b border-gold/40 pb-2">
                  Travel &amp; Accommodation
                </h4>
                {VENUE_CONTENT.travelNotes.map((note, idx) => {
                  const Icon = travelIcons[idx] ?? Building2;
                  return (
                    <div key={note.mode} className="flex items-start gap-3">
                      <span className="mt-0.5 p-2 bg-cream border border-gold/50 text-maroon shrink-0">
                        <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-heading font-semibold text-sm text-maroon">
                          {note.mode}
                        </p>
                        <p className="text-xs sm:text-sm text-brown-muted leading-relaxed">
                          {note.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Interactive Map Placeholder Frame */}
          <Reveal className="lg:col-span-6 flex" delay={0.12}>
            <div className="w-full bg-white border border-gold/60 p-4 flex flex-col">
              <div className="relative flex-1 min-h-[320px] bg-cream border border-gold/40 flex flex-col items-center justify-center p-8 text-center overflow-hidden">
                {/* Subtle architectural grid lines */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, #D6A75C 1px, transparent 1px), linear-gradient(to bottom, #D6A75C 1px, transparent 1px)",
                    backgroundSize: "36px 36px",
                  }}
                />

                <div className="relative z-10 max-w-sm">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-maroon text-white flex items-center justify-center border-2 border-gold">
                    <MapPin className="w-6 h-6 text-gold" aria-hidden="true" />
                  </div>
                  <p className="font-heading font-bold text-base text-maroon uppercase tracking-wider mb-2">
                    Google Maps Integration
                  </p>
                  <p className="text-sm text-brown-muted mb-5 leading-relaxed">
                    Interactive campus map embed placeholder for Amrita Vishwa Vidyapeetham, Amritapuri (Kollam, Kerala).
                  </p>
                  <a
                    href="https://maps.google.com/?q=Amrita+Vishwa+Vidyapeetham+Amritapuri"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-brick hover:bg-brick-dark text-white font-heading font-semibold text-xs uppercase tracking-wider px-5 py-2.5 rounded-full transition-colors"
                  >
                    <span>Open Campus Location</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
