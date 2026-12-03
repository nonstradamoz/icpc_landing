import React from "react";
import { MapPin, ExternalLink } from "lucide-react";
import { VENUE_CONTENT } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function VenueSection() {
  return (
    <section
      id="venue"
      aria-labelledby="venue-heading"
      className="py-20 md:py-28 bg-cream paper-grain border-b border-gold/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Venue & Travel Details */}
          <Reveal className="lg:col-span-6">
            <SectionHeading
              eyebrow={VENUE_CONTENT.eyebrow}
              title={VENUE_CONTENT.heading}
              align="left"
              headingId="venue-heading"
            />

            <h3 className="font-heading font-bold text-lg sm:text-xl text-maroon mb-3">
              {VENUE_CONTENT.venueName}
            </h3>

            <p className="text-brown-muted text-sm md:text-base leading-relaxed mb-6">
              {VENUE_CONTENT.institutionDetails}
            </p>

            <address className="not-italic border-l-2 border-maroon pl-4 py-1 text-sm text-brown space-y-0.5 mb-8">
              {VENUE_CONTENT.addressLines.map((line, i) => (
                <p key={i} className={i === 0 ? "font-semibold text-maroon" : ""}>
                  {line}
                </p>
              ))}
            </address>

            <div className="border-t border-gold/55 pt-5">
              <h4 className="font-heading font-bold text-xs uppercase tracking-[0.18em] text-maroon mb-4">
                Travel &amp; Accommodation
              </h4>
              <dl className="divide-y divide-gold/35">
                {VENUE_CONTENT.travelNotes.map((note) => (
                  <div
                    key={note.mode}
                    className="py-3 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6"
                  >
                    <dt className="text-xs font-heading font-semibold uppercase tracking-wider text-burnt-orange w-24 shrink-0">
                      {note.mode}
                    </dt>
                    <dd className="text-sm text-brown-muted leading-relaxed">
                      {note.detail}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>

          {/* Clean Architectural Map Frame */}
          <Reveal className="lg:col-span-6 lg:pt-4" delay={0.1}>
            <div className="bg-white border border-gold/55 p-3">
              <div className="min-h-[340px] bg-cream/60 border border-gold/35 flex flex-col items-center justify-center p-8 text-center">
                <div className="w-11 h-11 mb-4 rounded-full border border-maroon/40 flex items-center justify-center text-maroon">
                  <MapPin className="w-5 h-5" strokeWidth={1.6} aria-hidden="true" />
                </div>
                <p className="font-heading font-bold text-sm text-maroon uppercase tracking-[0.16em] mb-2">
                  Campus Location Map
                </p>
                <p className="text-sm text-brown-muted max-w-xs mb-6 leading-relaxed">
                  Amrita Vishwa Vidyapeetham, Amritapuri, Kollam, Kerala.
                </p>
                <a
                  href="https://maps.google.com/?q=Amrita+Vishwa+Vidyapeetham+Amritapuri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brick hover:bg-brick-dark text-white font-heading font-semibold text-xs uppercase tracking-[0.14em] px-6 py-3 rounded-full transition-colors duration-300"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
