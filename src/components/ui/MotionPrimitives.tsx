"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { OrnamentalDivider } from "@/components/decorative/OrnamentalDivider";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const EASE_HERITAGE = [0.19, 1, 0.22, 1] as const;

export function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.9, delay, ease: EASE_HERITAGE }}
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
      staggerChildren: 0.14,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: EASE_HERITAGE },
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
    <motion.div
      variants={itemVariants}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: EASE_HERITAGE }}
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
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  headingId,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <div
      className={`mb-10 md:mb-12 ${
        isCentered ? "text-center max-w-xl mx-auto" : "text-left max-w-xl"
      }`}
    >
      <p className="font-editorial italic text-lg md:text-xl text-burnt-orange tracking-wide mb-1.5">
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="font-heading font-bold text-3xl md:text-4xl text-maroon tracking-tight uppercase"
      >
        {title}
      </h2>
      {isCentered ? (
        <OrnamentalDivider className="mt-3.5 mb-3.5" />
      ) : (
        <div
          className="mt-3.5 mb-3.5 flex items-center gap-2"
          aria-hidden="true"
        >
          <span className="h-0.5 w-12 bg-gold" />
          <span className="h-2 w-2 rotate-45 bg-maroon border border-gold" />
          <span className="h-px w-24 bg-gold/50" />
        </div>
      )}
      {subtitle && (
        <p className="text-brown-muted text-sm md:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
