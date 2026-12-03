"use client";

import React, { useState } from "react";
import { MapPin } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SCHEDULE_EVENTS } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

const DAY_FILTERS = ["All", "Dec 31", "Day 1", "Day 2"] as const;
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
      className="py-20 md:py-28 bg-white border-b border-gold/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Editorial Header + Filter */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <Reveal>
              <SectionHeading
                eyebrow="Event Itinerary"
                title="Event Schedule"
                subtitle="December 31, 2026 – January 2, 2027 · Amritapuri Campus."
                align="left"
                headingId="schedule-heading"
              />

              <div
                role="tablist"
                aria-label="Filter schedule by day"
                className="flex flex-wrap gap-2 mt-6"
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
                      className={`px-3.5 py-1.5 text-xs font-heading font-semibold tracking-wide transition-colors duration-200 cursor-pointer border ${
                        isActive
                          ? "text-white bg-maroon border-maroon"
                          : "text-maroon bg-transparent hover:bg-cream border-gold/55"
                      }`}
                    >
                      {day === "All" ? "All Days" : day}
                    </button>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right Chronological Timetable */}
          <div className="lg:col-span-8 border-t border-gold/55">
            <AnimatePresence mode="popLayout">
              {filteredEvents.map((event) => (
                <motion.article
                  key={event.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
                  className="py-6 border-b border-gold/40 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <div className="sm:col-span-4">
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`text-xs font-heading font-bold tracking-wide ${
                          event.isFeatured ? "text-brick" : "text-maroon"
                        }`}
                      >
                        {event.dayLabel}
                      </span>
                      <span className="text-xs text-brown-muted">
                        · {event.datePlaceholder}
                      </span>
                    </div>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-brown tabular-nums">
                      {event.timePlaceholder}
                    </p>
                  </div>

                  <div className="sm:col-span-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <h3 className="font-heading font-bold text-base sm:text-lg text-maroon">
                        {event.title}
                      </h3>
                      {event.location && event.location !== "—" && (
                        <span className="inline-flex items-center gap-1.5 bg-cream border border-gold/75 px-2.5 py-0.5 text-xs font-heading font-semibold text-maroon">
                          <MapPin
                            className="w-3 h-3 text-brick shrink-0"
                            aria-hidden="true"
                          />
                          <span>{event.location}</span>
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-brown-muted leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
