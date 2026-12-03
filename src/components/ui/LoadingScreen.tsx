"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MandalaCorner } from "@/components/decorative/MandalaCorner";
import { GoldSparkle } from "@/components/decorative/GoldSparkle";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = prefersReducedMotion ? 150 : 1250;
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => window.clearTimeout(timer);
  }, [prefersReducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading ICPC Asia West Amritapuri Regionals 2026"
          initial={{ opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : {
                  opacity: 0,
                  transition: { duration: 0.75, ease: [0.19, 1, 0.22, 1] },
                }
          }
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-cream paper-grain px-6 overflow-hidden"
        >
          <MandalaCorner
            variant="outline"
            position="top-left"
            className="absolute top-0 left-0 w-40 h-40 sm:w-56 sm:h-56 opacity-75"
          />
          <MandalaCorner
            variant="outline"
            position="bottom-right"
            className="absolute bottom-0 right-0 w-40 h-40 sm:w-56 sm:h-56 opacity-75"
          />

          <GoldSparkle
            size="lg"
            animated
            className="hidden sm:block absolute top-1/4 right-1/4 opacity-70"
          />
          <GoldSparkle
            size="md"
            animated
            className="hidden sm:block absolute bottom-1/4 left-1/4 opacity-70"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, ease: [0.19, 1, 0.22, 1] }}
            className="relative z-10 flex flex-col items-center text-center max-w-md"
          >
            {/* Rotating Mandala Seal */}
            <motion.div
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              className="mb-6 w-14 h-14 rounded-full border border-gold/70 flex items-center justify-center bg-white/80"
              aria-hidden="true"
            >
              <svg viewBox="0 0 40 40" className="w-9 h-9" fill="none">
                <circle cx="20" cy="20" r="16" stroke="#D6A75C" strokeWidth="1.2" strokeDasharray="3 3" />
                <path
                  d="M20 5 L23 17 L35 20 L23 23 L20 35 L17 23 L5 20 L17 17 Z"
                  stroke="#762333"
                  strokeWidth="1.4"
                  fill="rgba(214, 167, 92, 0.2)"
                />
                <circle cx="20" cy="20" r="2.5" fill="#762333" />
              </svg>
            </motion.div>

            {/* Official Logos */}
            <div className="flex items-center justify-center gap-4 bg-white/90 px-5 py-2.5 border border-gold/50 mb-5">
              <div className="relative h-8 w-28 sm:h-9 sm:w-32">
                <Image
                  src="/images/logos/amrita.jpg"
                  alt="Amrita Vishwa Vidyapeetham"
                  fill
                  sizes="128px"
                  className="object-contain"
                  priority
                />
              </div>
              <span className="h-6 w-px bg-gold/60" aria-hidden="true" />
              <div className="relative h-8 w-14">
                <Image
                  src="/images/logos/icpc-foundation.png"
                  alt="ICPC Foundation"
                  fill
                  sizes="56px"
                  className="object-contain"
                  priority
                />
              </div>
            </div>

            <p className="font-heading font-extrabold text-3xl sm:text-4xl tracking-[0.12em] text-maroon">
              ICPC
            </p>
            <p className="mt-1 font-heading font-semibold text-xs sm:text-sm tracking-[0.22em] text-brown uppercase">
              Asia West Amritapuri Regionals 2026
            </p>

            {/* Antique Gold Progress Bar */}
            <div className="mt-7 w-52 h-1 bg-gold/25 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 1.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-gradient-to-r from-maroon via-brick to-gold"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
