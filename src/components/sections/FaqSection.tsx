import React from "react";
import { ChevronDown } from "lucide-react";
import { FAQ_ITEMS } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function FaqSection() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 md:py-24 bg-white border-b border-gold/35"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Guidelines"
            title="Frequently Asked Questions"
            subtitle="Key details for participating teams and coaches."
            headingId="faq-heading"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="heritage-accordion divide-y divide-gold/45 border-y border-gold/55">
            {FAQ_ITEMS.map((item) => (
              <details key={item.id} className="group py-1">
                <summary className="list-none cursor-pointer flex items-center justify-between gap-4 py-4 px-2 text-left font-heading font-semibold text-base sm:text-lg text-maroon hover:text-brick transition-colors">
                  <span className="flex items-center gap-3">
                    <span
                      className="w-2 h-2 rotate-45 bg-gold shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.question}</span>
                  </span>
                  <ChevronDown
                    className="accordion-chevron w-5 h-5 text-maroon shrink-0"
                    aria-hidden="true"
                  />
                </summary>
                <div className="px-2 pb-5 pt-1 pl-7 text-sm sm:text-base text-brown-muted leading-relaxed">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
