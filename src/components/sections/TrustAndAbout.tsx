'use client';

import { motion } from 'motion/react';
import { CheckSquare, Eye, MessageSquareText, Users } from 'lucide-react';
import { ABOUT_FEATURES, ABOUT_PILLARS } from '@/data/fincount';

const FEATURE_ICONS = [Users, CheckSquare, Eye, MessageSquareText];

export default function TrustAndAbout() {
  return (
    <section id="about" className="bg-[#1C1C1C]/[0.07] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              An India-based 40–45 person accounting practice built for reliability.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base leading-relaxed text-[#1C1C1C]/75">
              FincountGlobal is an India-based accounting and back-office company supporting CPA firms,
              accounting practices, and growing businesses with structured, reviewed execution.
            </p>
          </div>
        </div>

        {/* 4 Core Features */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_FEATURES.map((feature, index) => {
            const Icon = FEATURE_ICONS[index];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 1, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="rounded-2xl border border-[#1C1C1C]/10 bg-white p-6 shadow-[0_10px_24px_-16px_rgba(28,28,28,0.1)]"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1C1C] text-white">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-[#1C1C1C]">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/72">{feature.detail}</p>
              </motion.div>
            );
          })}
        </div>

        {/* 3 Info Cards: Objective, Mission, Vision */}
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.label}
              className={
                idx === 1
                  ? 'rounded-2xl bg-[#1C1C1C] p-6 text-white shadow-[0_16px_36px_-18px_rgba(56,189,248,0.45)]'
                  : 'rounded-2xl border border-[#1C1C1C] bg-white p-6'
              }
            >
              <span
                className={`inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
                  idx === 1 ? 'bg-[#38BDF8] text-[#1C1C1C]' : 'bg-[#1C1C1C]/[0.07] text-[#1C1C1C] ring-1 ring-[#1C1C1C]'
                }`}
              >
                {pillar.label}
              </span>
              <h3 className={`mt-4 text-xl font-bold ${idx === 1 ? 'text-white' : 'text-[#1C1C1C]'}`}>
                {pillar.title}
              </h3>
              <p className={`mt-2 text-sm leading-relaxed ${idx === 1 ? 'text-white/90' : 'text-[#1C1C1C]/72'}`}>
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
