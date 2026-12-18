'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const prefersReduced = useReducedMotion();

  const fadeUp = (delay = 0) =>
    prefersReduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative overflow-hidden border-b border-[#1C1C1C]/15 bg-[#090D14] text-white">
      {/* Background Globe Video — full clarity */}
      {!prefersReduced && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-90 contrast-110 saturate-110"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090D14]/85 via-[#090D14]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#090D14]/85 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 sm:pb-32 sm:pt-24 lg:px-8">
        <div className="max-w-2xl">
          <motion.h1
            {...fadeUp(0)}
            className="font-serif text-4xl font-semibold leading-[1.08] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.75rem]"
          >
            Your own accounting team, under your brand.
          </motion.h1>

          <motion.p
            {...fadeUp(0.08)}
            className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
          >
            Dedicated India-based accountants working inside your cloud software and workpaper templates. Two-tier senior review, overnight turnaround—your clients only ever see your firm&apos;s name.
          </motion.p>

          <motion.div {...fadeUp(0.14)} className="mt-8 flex flex-wrap items-center gap-3.5">
            <Link
              href="/contact"
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#38BDF8] px-7 py-3.5 text-sm font-semibold text-[#090D14] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white"
            >
              <span>Talk to Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/services"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#1C1C1C]"
            >
              <span>Explore 20 Services</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
