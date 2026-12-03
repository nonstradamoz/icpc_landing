import React from "react";
import { GALLERY_ITEMS } from "@/data/eventData";
import {
  Reveal,
  SectionHeading,
  StaggerGrid,
  StaggerItem,
} from "@/components/ui/MotionPrimitives";
import { GalleryArtwork } from "@/components/decorative/GalleryArtwork";

export function GallerySection() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-16 md:py-24 bg-cream paper-grain border-b border-gold/35"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Archival Highlights"
            title="Gallery"
            subtitle="Moments from ICPC regionals and the Amritapuri campus."
            headingId="gallery-heading"
          />
        </Reveal>

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {GALLERY_ITEMS.map((item, idx) => (
            <StaggerItem key={item.id}>
              <figure className="h-full bg-white border border-gold/55 p-3 flex flex-col group hover:border-maroon/65 hover:shadow-[0_12px_30px_-16px_rgba(73,48,35,0.22)] transition-all duration-300">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-gold/35 bg-cream">
                  <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-105">
                    <GalleryArtwork id={item.id} />
                  </div>
                  <span className="absolute top-2 right-2 bg-white/90 border border-gold/50 px-2 py-0.5 text-[10px] font-heading font-semibold tracking-widest text-maroon">
                    FIG. 0{idx + 1}
                  </span>
                </div>
                <figcaption className="pt-3.5 pb-1.5 px-1 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-heading font-semibold uppercase tracking-widest text-burnt-orange">
                      {item.category}
                    </span>
                    <h3 className="font-heading font-bold text-base text-maroon mt-0.5 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brown-muted leading-relaxed">
                      {item.caption}
                    </p>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
