"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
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
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.85, delay, ease: EASE_EDITORIAL }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: EASE_EDITORIAL },
  },
};

export function StaggerGrid({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div variants={itemVariants} className={className}>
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
      className={`mb-10 md:mb-12 ${
        isCentered ? "text-center max-w-xl mx-auto" : "text-left max-w-xl"
      }`}
    >
      <p className="font-editorial italic text-base md:text-lg text-burnt-orange tracking-wide mb-2">
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="font-heading font-bold text-2xl sm:text-3xl md:text-[34px] text-maroon tracking-tight leading-tight"
      >
        {title}
      </h2>
      {withDivider && isCentered && <OrnamentalDivider className="mt-4 mb-4" />}
      {!withDivider && !isCentered && (
        <div className="mt-4 mb-4 h-px w-16 bg-gold" aria-hidden="true" />
      )}
      {subtitle && (
        <p className="mt-3 text-brown-muted text-sm md:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
