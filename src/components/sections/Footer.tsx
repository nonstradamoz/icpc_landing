import React from "react";
import Image from "next/image";
import { Mail, Phone, Globe } from "lucide-react";
import { NAV_ITEMS, SITE_META } from "@/data/eventData";
import { MandalaCorner } from "@/components/decorative/MandalaCorner";
import { HeritageMonument } from "@/components/decorative/HeritageMonument";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";

export function Footer() {
  return (
    <footer
      id="contact"
      className="relative bg-cream paper-grain text-brown overflow-hidden pt-16 md:pt-20"
    >
      {/* Top-right subtle mandala */}
      <MandalaCorner
        variant="outline"
        position="top-right"
        className="hidden md:block absolute top-0 right-0 w-44 h-44 opacity-40"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
          {/* Logos & Identity */}
          <div className="md:col-span-5 space-y-5">
            <div className="inline-flex items-center gap-4 bg-white px-4 py-2.5 border border-gold/50">
              <div className="relative h-9 w-32">
                <Image
                  src="/images/logos/amrita.jpg"
                  alt="Amrita Vishwa Vidyapeetham"
                  fill
                  sizes="128px"
                  className="object-contain"
                />
              </div>
              <span className="h-6 w-px bg-gold/60" aria-hidden="true" />
              <div className="relative h-9 w-16">
                <Image
                  src="/images/logos/icpc-foundation.png"
                  alt="ICPC Foundation"
                  fill
                  sizes="64px"
                  className="object-contain"
                />
              </div>
            </div>

            <div>
              <h2 className="font-heading font-bold text-lg text-maroon tracking-wide">
                ICPC Asia West Amritapuri Regionals 2026
              </h2>
              <p className="mt-2 text-sm text-brown-muted leading-relaxed max-w-md">
                Hosted by {SITE_META.hostInstitution}, Amritapuri Campus, in association with the ICPC Foundation.
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-maroon mb-4 pb-2 border-b border-gold/45">
              Navigation
            </h3>
            <nav aria-label="Footer">
              <ul className="space-y-2.5">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-sm font-medium text-brown hover:text-brick transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#faq"
                    className="text-sm font-medium text-brown hover:text-brick transition-colors"
                  >
                    FAQ
                  </a>
                </li>
              </ul>
            </nav>
          </div>

          {/* Contact & Official Links */}
          <div className="md:col-span-4">
            <h3 className="font-heading font-bold text-xs uppercase tracking-[0.16em] text-maroon mb-4 pb-2 border-b border-gold/45">
              Regional Desk &amp; Links
            </h3>
            <ul className="space-y-3 text-sm text-brown-muted">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brick mt-0.5 shrink-0" aria-hidden="true" />
                <span>{SITE_META.contactEmailPlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brick mt-0.5 shrink-0" aria-hidden="true" />
                <span>{SITE_META.contactPhonePlaceholder}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Globe className="w-4 h-4 text-brick mt-0.5 shrink-0" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  <a
                    href="https://icpc.global/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-maroon hover:text-brick underline underline-offset-4"
                  >
                    ICPC Global
                  </a>
                  <a
                    href="https://www.amrita.edu/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-maroon hover:text-brick underline underline-offset-4"
                  >
                    Amrita University
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <OrnamentalDivider className="mb-4" />
      </div>

      {/* Bottom Heritage Architectural Illustration */}
      <div className="relative w-full max-w-6xl mx-auto px-2 sm:px-6 opacity-90">
        <HeritageMonument showSun={true} className="w-full max-h-[240px] md:max-h-[280px]" />
      </div>

      {/* Bottom-left Maroon Medallion */}
      <MandalaCorner
        variant="medallion"
        position="bottom-left"
        className="hidden sm:block absolute bottom-0 left-0 w-32 h-32 md:w-40 md:h-40 z-20"
      />

      {/* Copyright Bar */}
      <div className="relative z-30 bg-maroon text-white py-4 px-4 border-t border-gold/50">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/90 text-center sm:text-left">
          <p>
            © 2026 ICPC Asia West Amritapuri Regionals · Hosted by Amrita Vishwa Vidyapeetham.
          </p>
          <p className="text-gold-muted">
            ICPC &amp; ICPC Foundation marks belong to their respective owners.
          </p>
        </div>
      </div>
    </footer>
  );
}
