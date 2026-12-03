"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const EASE_EDITORIAL = [0.19, 1, 0.22, 1] as const;

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  headingId?: string;
  withDivider?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  headingId,
  withDivider = false,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`mb-10 ${
        isCentered ? "text-center max-w-xl mx-auto" : "text-left max-w-xl"
      }`}
    >
      <p className="font-editorial italic text-base md:text-lg text-burnt-orange mb-1.5">
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-maroon tracking-tight leading-tight"
      >
        {title}
      </h2>
      {withDivider && isCentered && <OrnamentalDivider className="mt-4 mb-4" />}
      {!withDivider && !isCentered && (
        <div className="mt-4 mb-4 h-px w-14 bg-gold" aria-hidden="true" />
      )}
      {subtitle && (
        <p className="mt-3 text-brown-muted text-sm md:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
