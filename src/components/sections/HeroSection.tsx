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
      className="relative overflow-hidden bg-cream paper-grain pt-10 md:pt-14 pb-0 border-b border-gold/40"
    >
      {/* Top-Left & Top-Right Traditional Mandala Corners */}
      <MandalaCorner
        variant="outline"
        position="top-left"
        className="absolute top-0 left-0 w-24 h-24 sm:w-44 sm:h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 opacity-50 sm:opacity-80"
      />
      <MandalaCorner
        variant="outline"
        position="top-right"
        className="absolute top-0 right-0 w-24 h-24 sm:w-44 sm:h-44 md:w-56 md:h-56 lg:w-64 lg:h-64 opacity-50 sm:opacity-80"
      />

      {/* Gold Sparkle Ornaments */}
      <GoldSparkle
        size="lg"
        animated
        className="hidden sm:block absolute top-28 right-[14%] opacity-80"
      />
      <GoldSparkle
        size="md"
        animated
        className="hidden md:block absolute top-64 left-[10%] opacity-75"
      />
      <GoldSparkle
        size="sm"
        animated
        className="hidden lg:block absolute top-[44%] right-[9%] opacity-70"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Official Institutional & ICPC Foundation Lockup */}
        <motion.div {...fadeIn(0)} className="inline-flex flex-col items-center mb-6 max-w-full">
          <p className="font-editorial italic text-sm sm:text-base text-burnt-orange tracking-wide mb-3">
            Official Asia West Regional Contest Site
          </p>
          <div className="relative flex items-center justify-center gap-3 sm:gap-5 bg-white/95 px-4 py-2.5 sm:px-6 sm:py-3 border border-gold/60 shadow-[0_8px_30px_-14px_rgba(73,48,35,0.18)] max-w-full">
            <span
              className="absolute inset-1 border border-gold/25 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative h-8 w-28 sm:h-11 sm:w-40 md:h-12 md:w-44 shrink-0">
              <Image
                src="/images/logos/amrita.jpg"
                alt="Amrita Vishwa Vidyapeetham"
                fill
                sizes="(max-width: 640px) 112px, 176px"
                className="object-contain"
                priority
              />
            </div>
            <span className="h-7 sm:h-8 w-px bg-gold/60 shrink-0" aria-hidden="true" />
            <div className="relative h-8 w-14 sm:h-11 sm:w-18 md:h-12 md:w-20 shrink-0">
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
          <p className="mt-2.5 text-[10px] sm:text-xs font-medium tracking-wider sm:tracking-widest uppercase text-brown-muted px-2">
            {SITE_META.campuses}
          </p>
        </motion.div>

        {/* Primary Title */}
        <motion.h1
          {...fadeIn(0.06)}
          className="font-heading font-extrabold text-maroon tracking-tight leading-none"
        >
          <span className="block text-[clamp(2.75rem,9vw,5.75rem)] tracking-[0.06em]">
            {SITE_META.eventTitle}
          </span>
          <span className="block mt-2.5 sm:mt-3 text-sm sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-[0.1em] sm:tracking-[0.16em] leading-snug text-maroon/95">
            {SITE_META.eventSubtitle}
          </span>
        </motion.h1>

        <motion.div {...fadeIn(0.12)}>
          <OrnamentalDivider className="my-4 sm:my-5" />
          <p className="max-w-xl mx-auto font-editorial italic text-lg sm:text-2xl text-brown leading-relaxed px-2">
            {SITE_META.tagline}
          </p>
        </motion.div>

        {/* Event Date & Venue Strip */}
        <motion.div
          {...fadeIn(0.16)}
          className="mt-5 sm:mt-6 inline-flex flex-col sm:flex-row items-center justify-center gap-2.5 sm:gap-6 bg-white/90 border border-gold/55 shadow-[0_4px_20px_-12px_rgba(73,48,35,0.16)] px-4 py-2.5 sm:px-6 text-xs sm:text-sm text-brown w-full max-w-md sm:w-auto sm:max-w-none"
        >
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-brick shrink-0" aria-hidden="true" />
            <span className="font-medium">{SITE_META.datePlaceholder}</span>
          </div>
          <span className="hidden sm:inline-block h-4 w-px bg-gold/60" aria-hidden="true" />
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-brick shrink-0" aria-hidden="true" />
            <span className="font-medium">{SITE_META.venuePlaceholder}</span>
          </div>
        </motion.div>

        {/* Primary & Secondary CTAs */}
        <motion.div
          {...fadeIn(0.2)}
          className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 max-w-sm sm:max-w-none mx-auto"
        >
          <a
            href={SITE_META.registrationUrl}
            id="register"
            className="inline-flex items-center justify-center gap-3 bg-brick hover:bg-brick-dark text-white font-heading font-bold text-xs sm:text-sm uppercase tracking-[0.14em] px-8 py-3.5 rounded-full border border-gold/50 shadow-[0_8px_22px_-8px_rgba(183,43,29,0.5)] transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
          >
            <UserCheck className="w-4 h-4 text-gold-muted" aria-hidden="true" />
            <span className="h-4 w-px bg-gold/60" aria-hidden="true" />
            <span>Team Registration</span>
          </a>

          <a
            href="#schedule"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-cream-dark text-maroon font-heading font-bold text-xs sm:text-sm uppercase tracking-[0.14em] px-7 py-3.5 border border-maroon/40 hover:border-maroon transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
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
        transition={{ duration: 1.15, delay: 0.35, ease: HERO_EASE }}
        className="relative mt-8 md:mt-12 w-full max-w-6xl mx-auto px-2 sm:px-6"
      >
        <HeritageMonument className="w-full max-h-[300px] md:max-h-[350px]" />
      </motion.div>

      {/* Bottom-left Maroon Mandala Medallion */}
      <MandalaCorner
        variant="medallion"
        position="bottom-left"
        className="hidden md:block absolute bottom-0 left-0 w-36 h-36 lg:w-48 lg:h-48 z-20"
      />
    </section>
  );
}
