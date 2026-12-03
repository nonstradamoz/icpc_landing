"use client";

import React, { useState } from "react";
import { Clock, CalendarDays } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SCHEDULE_EVENTS } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const DAY_FILTERS = ["All", "Day 1", "Day 2", "Day 3"] as const;
type DayFilter = (typeof DAY_FILTERS)[number];

export function ScheduleSection() {
  const [selectedDay, setSelectedDay] = useState<DayFilter>("All");
  const prefersReducedMotion = useReducedMotion();

  const filteredEvents =
    selectedDay === "All"
      ? SCHEDULE_EVENTS
      : SCHEDULE_EVENTS.filter((event) => event.dayLabel === selectedDay);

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

        {/* Editorial Day Filter Tabs */}
        <Reveal delay={0.05}>
          <div
            role="tablist"
            aria-label="Filter schedule by day"
            className="flex flex-wrap items-center justify-center gap-2 mb-10 border-b border-gold/40 pb-4"
          >
            {DAY_FILTERS.map((day) => {
              const isActive = selectedDay === day;
              return (
                <button
                  key={day}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedDay(day)}
                  className={`relative px-4 py-2 text-xs font-heading font-bold uppercase tracking-[0.14em] transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? "text-white bg-maroon border border-gold/50"
                      : "text-maroon bg-cream/60 hover:bg-cream border border-gold/40"
                  }`}
                >
                  {day === "All" ? "All Days" : day}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="relative pl-6 sm:pl-10 border-l-2 border-gold/60 space-y-5">
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event) => (
              <motion.div
                key={event.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
              >
                <article
                  className={`relative p-5 sm:p-6 border transition-all duration-300 hover:translate-x-1 ${
                    event.isFeatured
                      ? "bg-cream border-maroon/45 hover:border-maroon shadow-[0_8px_24px_-16px_rgba(118,35,51,0.22)]"
                      : "bg-white border-gold/55 hover:border-maroon/50"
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
                        className={`inline-block text-[11px] font-heading font-bold uppercase tracking-[0.14em] px-3 py-1 ${
                          event.isFeatured
                            ? "bg-maroon text-white"
                            : "bg-cream-dark text-maroon border border-gold/50"
                        }`}
                      >
                        {event.dayLabel}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brown-muted">
                        <CalendarDays
                          className="w-3.5 h-3.5 text-burnt-orange"
                          aria-hidden="true"
                        />
                        {event.datePlaceholder}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-maroon tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-gold" aria-hidden="true" />
                      {event.timePlaceholder}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-lg sm:text-xl text-maroon mb-1.5">
                    {event.title}
                  </h3>
                  <p className="text-sm md:text-base text-brown-muted leading-relaxed">
                    {event.description}
                  </p>
                </article>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
