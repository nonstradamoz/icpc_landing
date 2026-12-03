"use client";

import React from "react";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight, UserCheck } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { MandalaCorner } from "@/components/decorative/MandalaCorner";
import { GoldSparkle } from "@/components/decorative/GoldSparkle";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";
import { HeritageMonument } from "@/components/decorative/HeritageMonument";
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
      className="relative overflow-hidden bg-cream paper-grain min-h-[calc(100dvh-4rem)] md:min-h-[calc(100dvh-5rem)] flex flex-col justify-between pt-14 sm:pt-20 md:pt-24 pb-0 border-b border-gold/40"
    >
      {/* Subtle Traditional Mandala Corners */}
      <MandalaCorner
        variant="outline"
        position="top-left"
        className="absolute top-0 left-0 w-24 h-24 sm:w-44 sm:h-44 md:w-56 md:h-56 opacity-45 sm:opacity-70"
      />
      <MandalaCorner
        variant="outline"
        position="top-right"
        className="absolute top-0 right-0 w-24 h-24 sm:w-44 sm:h-44 md:w-56 md:h-56 opacity-45 sm:opacity-70"
      />

      {/* Static Gold Sparkle Accents */}
      <GoldSparkle
        size="md"
        className="hidden md:block absolute top-28 right-[13%] opacity-65"
      />
      <GoldSparkle
        size="sm"
        className="hidden lg:block absolute top-64 left-[11%] opacity-60"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Institutional & ICPC Foundation Lockup */}
        <motion.div {...fadeIn(0)} className="inline-flex flex-col items-center mb-8 md:mb-10 max-w-full">
          <p className="font-editorial italic text-sm sm:text-base text-burnt-orange mb-3">
            {/* Official Asia West Regional Contest Site */}
          </p>
          <div className="flex items-center justify-center gap-5 sm:gap-7 px-3 py-1.5 max-w-full">
            <div className="relative h-10 w-32 sm:h-12 sm:w-44 md:h-14 md:w-48 shrink-0">
              <Image
                src="/images/logos/amrita.jpg"
                alt="Amrita Vishwa Vidyapeetham"
                fill
                sizes="(max-width: 640px) 128px, 192px"
                className="object-contain mix-blend-multiply"
                priority
              />
            </div>
            <span className="h-8 sm:h-10 w-px bg-gold/70 shrink-0" aria-hidden="true" />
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
          <p className="mt-2.5 text-xs sm:text-sm font-medium tracking-wide text-brown-muted px-2">
            {SITE_META.campuses}
          </p>
        </motion.div>

        {/* Primary Title */}
        <motion.h1
          {...fadeIn(0.08)}
          className="font-heading font-extrabold text-maroon tracking-tight leading-none"
        >
          <span className="block text-6xl sm:text-7xl md:text-8xl lg:text-9xl tracking-wider">
            {SITE_META.eventTitle}
          </span>
          <span className="block mt-4 text-base sm:text-2xl md:text-3xl font-bold tracking-widest leading-snug text-maroon/95">
            {SITE_META.eventSubtitle}
          </span>
        </motion.h1>

        <motion.div {...fadeIn(0.14)}>
          {/* <OrnamentalDivider className="my-5" /> */}
          <p className="mt-5 max-w-2xl mx-auto font-editorial italic text-xl sm:text-2xl md:text-3xl text-brown leading-relaxed px-2">
            {SITE_META.tagline}
          </p>
        </motion.div>

        {/* Clean Hairline Event Metadata */}
        <motion.div
          {...fadeIn(0.18)}
          className="mt-8 inline-flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-7 border-y border-gold/55 py-3 px-5 sm:px-8 text-xs sm:text-sm md:text-base text-brown"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-brick shrink-0" aria-hidden="true" />
            <span className="font-medium">{SITE_META.datePlaceholder}</span>
          </div>
          <span className="hidden sm:inline-block h-3.5 w-px bg-gold/70" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-brick shrink-0" aria-hidden="true" />
            <span className="font-medium">{SITE_META.venuePlaceholder}</span>
          </div>
        </motion.div>

        {/* Primary & Secondary CTAs */}
        <motion.div
          {...fadeIn(0.24)}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-sm sm:max-w-none mx-auto"
        >
          <a
            href={SITE_META.registrationUrl}
            id="register"
            className="inline-flex items-center justify-center gap-3 bg-brick hover:bg-brick-dark text-white font-heading font-semibold text-sm tracking-wide px-9 py-4 border border-gold/45 transition-colors duration-200 w-full sm:w-auto"
          >
            <UserCheck className="w-4 h-4 text-gold-muted" aria-hidden="true" />
            <span className="h-3.5 w-px bg-gold/60" aria-hidden="true" />
            <span>Team Registration</span>
          </a>

          <a
            href="#schedule"
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/80 text-maroon font-heading font-semibold text-sm tracking-wide px-8 py-4 border border-maroon/40 hover:border-maroon transition-colors duration-200 w-full sm:w-auto"
          >
            <span>View Schedule</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>
      </div>

      {/* Bottom Heritage Architectural Illustration */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.28, ease: HERO_EASE }}
        className="relative mt-12 md:mt-16 w-full max-w-7xl mx-auto px-2 sm:px-6"
      >
        <HeritageMonument className="w-full max-h-[340px] sm:max-h-[380px] md:max-h-[420px]" />
      </motion.div>

      {/* Bottom-left Maroon Mandala Medallion */}
      <MandalaCorner
        variant="medallion"
        position="bottom-left"
        className="hidden md:block absolute bottom-0 left-0 w-36 h-36 lg:w-44 lg:h-44 z-20"
      />
    </section>
  );
}
