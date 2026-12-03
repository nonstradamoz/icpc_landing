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

        <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {GALLERY_ITEMS.map((item) => (
            <StaggerItem key={item.id}>
              <figure className="h-full flex flex-col group">
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-gold/55 bg-white p-1.5 transition-colors duration-300 group-hover:border-maroon/60">
                  <div className="w-full h-full overflow-hidden">
                    <div className="w-full h-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <GalleryArtwork id={item.id} />
                    </div>
                  </div>
                </div>
                <figcaption className="pt-3.5 flex-1">
                  <span className="text-[11px] font-heading font-semibold uppercase tracking-[0.16em] text-burnt-orange">
                    {item.category}
                  </span>
                  <h3 className="font-heading font-bold text-base text-maroon mt-0.5 mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brown-muted leading-relaxed">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
