"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, UserCheck } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { NAV_ITEMS, SITE_META } from "@/data/eventData";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileMenuOpen(false);
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-gold/65 shadow-[0_4px_24px_-12px_rgba(73,48,35,0.18)]"
          : "bg-cream/95 backdrop-blur-sm border-gold/40"
      }`}
    >
      {/* Top 2px Heritage Gold & Maroon Accent Line */}
      <div
        className="h-[2.5px] w-full bg-gradient-to-r from-maroon via-gold to-maroon"
        aria-hidden="true"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20 gap-3">
          {/* Official Logos Lockup */}
          <a
            href="#home"
            className="flex items-center gap-2.5 sm:gap-3 shrink-0 group"
            aria-label="ICPC Asia West Amritapuri Regionals 2026 Home"
          >
            <div className="relative h-8 w-24 sm:h-10 sm:w-32">
              <Image
                src="/images/logos/amrita.jpg"
                alt="Amrita Vishwa Vidyapeetham"
                fill
                sizes="(max-width: 640px) 96px, 128px"
                className="object-contain object-left"
                priority
              />
            </div>
            <span
              className="h-6 sm:h-7 w-px bg-gold/70 shrink-0"
              aria-hidden="true"
            />
            <div className="relative h-7 w-12 sm:h-9 sm:w-16">
              <Image
                src="/images/logos/icpc-foundation.png"
                alt="ICPC Foundation"
                fill
                sizes="64px"
                className="object-contain object-left"
                priority
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-1"
          >
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="px-3.5 py-2 text-sm font-heading font-semibold uppercase tracking-wider text-maroon hover:text-brick transition-colors duration-300 relative after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:bg-gold after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:origin-left"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Desktop CTA + Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={SITE_META.registrationUrl}
              className="hidden sm:inline-flex items-center gap-2.5 bg-brick hover:bg-brick-dark text-white font-heading font-semibold text-xs tracking-[0.12em] uppercase px-5 py-2.5 rounded-full border border-gold/50 shadow-[0_2px_10px_-3px_rgba(118,35,51,0.35)] transition-all duration-300 hover:-translate-y-0.5"
            >
              <UserCheck className="w-4 h-4 text-gold-muted" aria-hidden="true" />
              <span className="h-3.5 w-px bg-gold/60" aria-hidden="true" />
              <span>Register / Login</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center p-2.5 text-maroon border border-gold/60 bg-white hover:bg-cream transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Primary"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            className="lg:hidden border-t border-gold/40 bg-white shadow-sm"
          >
            <ul className="px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className="block px-3 py-2.5 text-sm font-heading font-semibold uppercase tracking-wider text-maroon hover:bg-cream hover:text-brick border-l-2 border-transparent hover:border-gold transition-colors duration-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-3 border-t border-gold/30">
                <a
                  href={SITE_META.registrationUrl}
                  onClick={(e) => handleAnchorClick(e, SITE_META.registrationUrl)}
                  className="flex items-center justify-center gap-2 w-full bg-brick hover:bg-brick-dark text-white font-heading font-semibold text-sm uppercase tracking-wider px-5 py-3 rounded-full transition-colors duration-300"
                >
                  <UserCheck className="w-4 h-4 text-gold-muted" aria-hidden="true" />
                  <span>Register / Login</span>
                </a>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
