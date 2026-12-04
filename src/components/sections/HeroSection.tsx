"use client";

import React from "react";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight, UserCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { MandalaCorner } from "@/components/decorative/MandalaCorner";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import { SITE_META } from "@/data/eventData";

const HERO_EASE = [0.19, 1, 0.22, 1] as const;

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();

  const fadeIn = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.75, delay, ease: HERO_EASE },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream paper-grain min-h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-5rem)] flex flex-col justify-between pt-12 sm:pt-16 md:pt-20 pb-0"
    >
      {/* Top-Right Sepia Lotus Mandala (matching reference card) */}
      <MandalaCorner
        variant="outline"
        position="top-right"
        className="absolute top-0 right-0 w-28 h-28 sm:w-48 sm:h-48 md:w-64 md:h-64 opacity-55 sm:opacity-80"
      />

      {/* Main Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Institutional & ICPC Foundation Lockup */}
        <motion.div
          {...fadeIn(0)}
          className="inline-flex flex-col items-center mb-6 md:mb-8 max-w-full"
        >
          <div className="flex items-center justify-center gap-5 sm:gap-7 px-3 py-1.5 max-w-full">
            <div className="relative h-10 w-32 sm:h-12 sm:w-44 md:h-14 md:w-48 shrink-0">
              <Image
                src="/images/logos/amrita.png"
                alt="Amrita Vishwa Vidyapeetham"
                fill
                sizes="(max-width: 640px) 128px, 192px"
                className="object-contain"
                priority
              />
            </div>
            <span className="h-8 sm:h-10 w-px bg-brown/40 shrink-0" aria-hidden="true" />
            <div className="relative h-10 w-16 sm:h-12 sm:w-20 md:h-14 md:w-24 shrink-0">
              <Image
                src="/images/logos/icpc-foundation.png"
                alt="ICPC Foundation"
                fill
                sizes="(max-width: 640px) 64px, 96px"
                className="object-contain"
                priority
              />
            </div>
          </div>
          <p className="mt-2 text-xs sm:text-sm font-medium tracking-wide text-brown-muted px-2">
            {SITE_META.campuses}
          </p>
        </motion.div>

        {/* Primary Title: Classic Serif "ICPC" + Bold Sans Subtitle */}
        <motion.h1
          {...fadeIn(0.08)}
          className="text-maroon tracking-tight leading-none"
        >
          <span className="block font-editorial font-bold text-6xl sm:text-8xl md:text-9xl tracking-wide">
            {SITE_META.eventTitle}
          </span>
          <span className="block font-heading mt-3 text-base sm:text-2xl md:text-3xl font-extrabold tracking-widest leading-snug text-maroon">
            {SITE_META.eventSubtitle}
          </span>
        </motion.h1>

        {/* Gold 4-Point Star Divider + Tagline */}
        <motion.div {...fadeIn(0.14)}>
          <OrnamentalDivider className="my-5" />
          <p className="max-w-xl mx-auto font-sans text-base sm:text-lg md:text-xl text-brown-muted leading-relaxed px-2">
            {SITE_META.tagline}
          </p>
        </motion.div>

        {/* Clean Hairline Event Metadata */}
        <motion.div
          {...fadeIn(0.18)}
          className="mt-7 inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-7 border-y border-gold/60 py-3 px-5 sm:px-8 text-xs sm:text-sm md:text-base text-brown bg-cream/70"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-maroon shrink-0" aria-hidden="true" />
            <span className="font-medium">{SITE_META.datePlaceholder}</span>
          </div>
          <span className="hidden sm:inline-block h-3.5 w-px bg-gold/70" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-maroon shrink-0" aria-hidden="true" />
            <span className="font-medium">{SITE_META.venuePlaceholder}</span>
          </div>
        </motion.div>

        {/* Primary & Secondary CTAs (Sharp Corners) */}
        <motion.div
          {...fadeIn(0.24)}
          className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm sm:max-w-none mx-auto"
        >
          <a
            href={SITE_META.registrationUrl}
            id="register"
            className="inline-flex items-center justify-center gap-3 bg-maroon hover:bg-maroon-dark text-white font-heading font-semibold text-sm tracking-wide px-9 py-4 border border-gold/60 transition-colors duration-200 w-full sm:w-auto"
          >
            <UserCheck className="w-4 h-4 text-gold-muted" aria-hidden="true" />
            <span className="h-3.5 w-px bg-gold/60" aria-hidden="true" />
            <span>Team Registration</span>
          </a>

          <a
            href="#schedule"
            className="inline-flex items-center justify-center gap-2 bg-white/80 hover:bg-white text-maroon font-heading font-semibold text-sm tracking-wide px-8 py-4 border border-maroon/40 hover:border-maroon transition-colors duration-200 w-full sm:w-auto"
          >
            <span>View Schedule</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Bottom Stage: Monument Aligned Right + Sweeping Gold-Rimmed Maroon Wave */}
      <div className="relative mt-8 sm:mt-10 w-full">
        {/* Monument Image Flush Right */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.28, ease: HERO_EASE }}
          className="relative z-10 w-full flex justify-end"
        >
          <Image
            src="/images/hero-monument.png"
            alt="Sepia architectural illustration of a stepped Indian heritage monument with trees and sun"
            width={1600}
            height={820}
            priority
            sizes="(max-width: 1280px) 100vw, 1024px"
            className="w-full max-w-5xl h-auto max-h-[340px] sm:max-h-[420px] md:max-h-[460px] object-contain object-right-bottom ml-auto select-none pointer-events-none"
          />
        </motion.div>

        {/* Sweeping Maroon Wave Overlay along the bottom-left -> bottom-right */}
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none select-none absolute bottom-0 left-0 w-full h-24 sm:h-36 md:h-44 z-20"
        >
          {/* Subtle sepia shadow ribbon behind the curve */}
          <path
            d="M0 10 C320 115, 760 175, 1440 198 L1440 220 L0 220 Z"
            fill="#8C6E58"
            fillOpacity="0.28"
          />
          {/* Deep Maroon Curved Wave */}
          <path
            d="M0 28 C340 130, 820 185, 1440 206 L1440 220 L0 220 Z"
            fill="#6E1423"
          />
          {/* Antique Gold Rim */}
          <path
            d="M0 28 C340 130, 820 185, 1440 206"
            stroke="#D6A75C"
            strokeWidth="4"
            fill="none"
          />
        </svg>

        {/* Subtle Bottom-Left Lotus Mandala inside the Maroon Wave */}
        <MandalaCorner
          variant="outline"
          position="bottom-left"
          className="hidden sm:block absolute bottom-0 left-0 w-32 h-32 md:w-44 md:h-44 z-30 opacity-45"
        />
      </div>
    </section>
  );
}
