import React from "react";
import Image from "next/image";
import { GALLERY_ITEMS } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";

export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-20 md:py-28 bg-cream paper-grain border-b border-gold/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Archival Highlights"
            title="Gallery"
            subtitle="Moments from ICPC Asia West Amritapuri Regionals."
            align="left"
            headingId="gallery-heading"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {GALLERY_ITEMS.map((item, idx) => {
              const isLead = idx === 0;
              return (
                <figure
                  key={item.id}
                  className={`flex flex-col group ${
                    isLead ? "md:col-span-2" : ""
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden border border-gold/55 bg-white p-2 transition-colors duration-200 group-hover:border-maroon/60 ${
                      isLead
                        ? "aspect-[16/9] md:aspect-[21/9]"
                        : "aspect-[4/3]"
                    }`}
                  >
                    <div className="relative w-full h-full overflow-hidden">
                      <Image
                        src={item.imageSrc}
                        alt={`${item.title} — ${item.caption}`}
                        fill
                        sizes={
                          isLead
                            ? "(max-width: 768px) 100vw, 1152px"
                            : "(max-width: 768px) 100vw, 560px"
                        }
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                  <figcaption className="pt-3.5 flex items-baseline justify-between gap-4 border-b border-gold/35 pb-3">
                    <div>
                      <h3 className="font-heading font-bold text-base text-maroon">
                        {item.title}
                      </h3>
                      <p className="text-sm text-brown-muted mt-0.5">
                        {item.caption}
                      </p>
                    </div>
                    <span className="text-xs font-editorial italic text-burnt-orange shrink-0">
                      {item.category}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
