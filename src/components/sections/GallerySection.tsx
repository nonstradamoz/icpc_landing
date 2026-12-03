import React from "react";
import { GALLERY_ITEMS } from "@/data/eventData";
import { Reveal, SectionHeading } from "@/components/ui/MotionPrimitives";
import { GalleryArtwork } from "@/components/decorative/GalleryArtwork";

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
            subtitle="Moments from ICPC regionals and the Amritapuri campus."
            align="left"
            headingId="gallery-heading"
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {GALLERY_ITEMS.map((item) => (
              <figure key={item.id} className="flex flex-col group">
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-gold/55 bg-white p-2 transition-colors duration-200 group-hover:border-maroon/60">
                  <div className="w-full h-full overflow-hidden">
                    <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                      <GalleryArtwork id={item.id} />
                    </div>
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
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
