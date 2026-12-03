import React from "react";
import { Clock, CalendarDays } from "lucide-react";
import { SCHEDULE_EVENTS } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function ScheduleSection() {
  return (
    <section
      id="schedule"
      aria-labelledby="schedule-heading"
      className="relative py-16 md:py-24 bg-white border-b border-gold/35"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Regional Itinerary (Sample)"
            title="Event Schedule"
            subtitle="Three-day regional schedule at the Amritapuri campus."
            headingId="schedule-heading"
          />
        </Reveal>

        <div className="relative pl-6 sm:pl-10 border-l-2 border-gold/60 space-y-5">
          {SCHEDULE_EVENTS.map((event, idx) => (
            <Reveal key={event.id} delay={idx * 0.06}>
              <article
                className={`relative p-5 sm:p-6 border transition-all duration-200 hover:translate-x-1 ${
                  event.isFeatured
                    ? "bg-cream border-maroon/40 hover:border-maroon"
                    : "bg-white border-gold/50 hover:border-maroon/50"
                }`}
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[33px] sm:-left-[49px] top-7 w-4 h-4 rotate-45 border-2 ${
                    event.isFeatured
                      ? "bg-maroon border-gold"
                      : "bg-cream border-maroon"
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`inline-block text-xs font-heading font-bold uppercase tracking-wider px-3 py-1 ${
                        event.isFeatured
                          ? "bg-maroon text-white"
                          : "bg-cream-dark text-maroon border border-gold/50"
                      }`}
                    >
                      {event.dayLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brown-muted">
                      <CalendarDays className="w-3.5 h-3.5 text-burnt-orange" aria-hidden="true" />
                      {event.datePlaceholder}
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-maroon">
                    <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                    {event.timePlaceholder}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-lg sm:text-xl text-maroon mb-2">
                  {event.title}
                </h3>
                <p className="text-sm md:text-base text-brown-muted leading-relaxed">
                  {event.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
