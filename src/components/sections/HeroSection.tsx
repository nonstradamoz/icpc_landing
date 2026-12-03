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
          transition: { duration: 0.95, delay, ease: HERO_EASE },
        };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-cream paper-grain pt-12 md:pt-16 pb-0 border-b border-gold/40"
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

      {/* Restrained Gold Sparkle Accents */}
      <GoldSparkle
        size="md"
        animated
        className="hidden md:block absolute top-28 right-[13%] opacity-65"
      />
      <GoldSparkle
        size="sm"
        animated
        className="hidden lg:block absolute top-64 left-[11%] opacity-60"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Institutional & ICPC Foundation Lockup */}
        <motion.div {...fadeIn(0)} className="inline-flex flex-col items-center mb-7 max-w-full">
          <p className="font-editorial italic text-sm sm:text-base text-burnt-orange tracking-wide mb-3">
            Official Asia West Regional Contest Site
          </p>
          <div className="flex items-center justify-center gap-4 sm:gap-6 px-3 py-1.5 max-w-full">
            <div className="relative h-8 w-28 sm:h-10 sm:w-36 md:h-11 md:w-40 shrink-0">
              <Image
                src="/images/logos/amrita.jpg"
                alt="Amrita Vishwa Vidyapeetham"
                fill
                sizes="(max-width: 640px) 112px, 160px"
                className="object-contain mix-blend-multiply"
                priority
              />
            </div>
            <span className="h-7 w-px bg-gold/70 shrink-0" aria-hidden="true" />
            <div className="relative h-8 w-14 sm:h-10 sm:w-16 md:h-11 md:w-20 shrink-0">
              <Image
                src="/images/logos/icpc-foundation.png"
                alt="ICPC Foundation"
                fill
                sizes="(max-width: 640px) 56px, 80px"
                className="object-contain"
                priority
              />
            </div>
          </div>
          <p className="mt-2 text-[10px] sm:text-[11px] font-medium tracking-[0.16em] uppercase text-brown-muted px-2">
            {SITE_META.campuses}
          </p>
        </motion.div>

        {/* Primary Title */}
        <motion.h1
          {...fadeIn(0.08)}
          className="font-heading font-extrabold text-maroon tracking-tight leading-none"
        >
          <span className="block text-[clamp(2.75rem,8.5vw,5.5rem)] tracking-[0.06em]">
            {SITE_META.eventTitle}
          </span>
          <span className="block mt-3 text-sm sm:text-xl md:text-2xl font-bold tracking-[0.12em] sm:tracking-[0.18em] leading-snug text-maroon/95">
            {SITE_META.eventSubtitle}
          </span>
        </motion.h1>

        <motion.div {...fadeIn(0.14)}>
          <OrnamentalDivider className="my-5" />
          <p className="max-w-lg mx-auto font-editorial italic text-lg sm:text-2xl text-brown leading-relaxed px-2">
            {SITE_META.tagline}
          </p>
        </motion.div>

        {/* Clean Hairline Event Metadata */}
        <motion.div
          {...fadeIn(0.18)}
          className="mt-6 inline-flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-6 border-y border-gold/55 py-2.5 px-4 sm:px-6 text-xs sm:text-sm text-brown"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-3.5 h-3.5 text-brick shrink-0" aria-hidden="true" />
            <span className="font-medium tracking-wide">{SITE_META.datePlaceholder}</span>
          </div>
          <span className="hidden sm:inline-block h-3.5 w-px bg-gold/70" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 text-brick shrink-0" aria-hidden="true" />
            <span className="font-medium tracking-wide">{SITE_META.venuePlaceholder}</span>
          </div>
        </motion.div>

        {/* Primary & Secondary CTAs */}
        <motion.div
          {...fadeIn(0.24)}
          className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-sm sm:max-w-none mx-auto"
        >
          <a
            href={SITE_META.registrationUrl}
            id="register"
            className="inline-flex items-center justify-center gap-3 bg-brick hover:bg-brick-dark text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-[0.14em] px-8 py-3.5 rounded-full border border-gold/45 transition-colors duration-300 w-full sm:w-auto"
          >
            <UserCheck className="w-4 h-4 text-gold-muted" aria-hidden="true" />
            <span className="h-3.5 w-px bg-gold/60" aria-hidden="true" />
            <span>Team Registration</span>
          </a>

          <a
            href="#schedule"
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/80 text-maroon font-heading font-bold text-xs sm:text-sm uppercase tracking-[0.14em] px-7 py-3.5 border border-maroon/40 hover:border-maroon transition-colors duration-300 w-full sm:w-auto"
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
        transition={{ duration: 1.1, delay: 0.3, ease: HERO_EASE }}
        className="relative mt-10 md:mt-14 w-full max-w-6xl mx-auto px-2 sm:px-6"
      >
        <HeritageMonument className="w-full max-h-[300px] md:max-h-[350px]" />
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
