"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MandalaCorner } from "@/components/decorative/MandalaCorner";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const duration = prefersReducedMotion ? 150 : 1150;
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
                  transition: { duration: 0.7, ease: [0.19, 1, 0.22, 1] },
                }
          }
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-cream paper-grain px-6 overflow-hidden"
        >
          <MandalaCorner
            variant="outline"
            position="top-left"
            className="absolute top-0 left-0 w-32 h-32 sm:w-48 sm:h-48 opacity-45"
          />
          <MandalaCorner
            variant="outline"
            position="bottom-right"
            className="absolute bottom-0 right-0 w-32 h-32 sm:w-48 sm:h-48 opacity-45"
          />

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
            className="relative z-10 flex flex-col items-center text-center max-w-sm"
          >
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="relative h-8 w-28">
                <Image
                  src="/images/logos/amrita.jpg"
                  alt="Amrita Vishwa Vidyapeetham"
                  fill
                  sizes="112px"
                  className="object-contain mix-blend-multiply"
                  priority
                />
              </div>
              <span className="h-6 w-px bg-gold/70" aria-hidden="true" />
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

            <p className="font-heading font-extrabold text-2xl sm:text-3xl tracking-[0.14em] text-maroon">
              ICPC
            </p>
            <p className="mt-1 font-heading font-semibold text-[11px] sm:text-xs tracking-[0.22em] text-brown-muted uppercase">
              Asia West Amritapuri 2026
            </p>

            {/* Fine 1px Gold Hairline Progress */}
            <div className="mt-7 w-44 h-px bg-gold/30 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0.1 : 1.0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-maroon"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
