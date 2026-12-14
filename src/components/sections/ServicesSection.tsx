'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ArrowUpRight, PhoneCall } from 'lucide-react';
import DotGrid from '@/components/ui/DotGrid';
import BlurText from '@/components/ui/BlurText';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { OUTSOURCE_BENEFITS, SERVICE_TABS, SERVICES } from '@/data/fincount';

interface ServicesSectionProps {
  onSelectService?: (intent: 'Get a quote' | 'Schedule a call', serviceTitle: string) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const [activeTab, setActiveTab] = useState<(typeof SERVICE_TABS)[number]>('Core Accounting');

  const visibleServices = SERVICES.filter(s => s.category === activeTab);

  return (
    <>
      {/* 5. What We Do (20 Services, 4 Tabs) */}
      <section id="services" className="border-y border-[#1C1C1C]/10 bg-[#F8FAFC] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              20 accounting &amp; back-office services across 4 specialized lines.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#1C1C1C]/75">
              Start with one service line or combine a full white-label pod. Every engagement includes senior review.
            </p>
          </div>

          {/* 4 Service Line Tabs */}
          <div
            className="mt-8 flex flex-wrap gap-2 rounded-2xl border border-[#38BDF8]/20 bg-[#1C1C1C]/[0.06] p-2"
            role="tablist"
            aria-label="Service lines"
          >
            {SERVICE_TABS.map(tab => {
              const count = SERVICES.filter(s => s.category === tab).length;
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`relative cursor-pointer rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${isActive ? 'text-[#1C1C1C]' : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]'
                    }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-tab-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#38BDF8]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span>{tab}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${isActive ? 'bg-[#1C1C1C] text-white' : 'bg-white text-[#1C1C1C]/75'
                        }`}
                    >
                      {count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Service Cards */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visibleServices.map((service, idx) => (
                <div
                  key={service.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#1C1C1C]/12 bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#38BDF8] hover:shadow-[0_18px_36px_-20px_rgba(28,28,28,0.22)]"
                >
                  <div>
                    <div className="mb-3 flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#1C1C1C]/45">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                    </div>
                    <Link
                      href={`/services/${service.id}`}
                      className="group inline-flex items-center gap-1.5 text-lg font-bold text-[#1C1C1C] transition-colors hover:underline"
                    >
                      <span>{service.title}</span>
                      <ArrowUpRight className="h-4 w-4 text-[#1C1C1C]/50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1C1C1C]" aria-hidden="true" />
                    </Link>
                    <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/74">{service.summary}</p>
                    <ul className="mt-4 space-y-2">
                      {service.bullets.map(bullet => (
                        <li key={bullet} className="flex items-start gap-2 text-sm text-[#1C1C1C]/85">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#1C1C1C]/10 pt-4">
                    {onSelectService ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onSelectService('Get a quote', service.title)}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#38BDF8] px-3.5 py-2 text-xs font-semibold text-[#1C1C1C] transition-colors duration-200 hover:bg-[#1C1C1C] hover:text-white"
                        >
                          <span>Get a Quote</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectService('Schedule a call', service.title)}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#1C1C1C]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1C1C] transition-colors hover:border-[#1C1C1C]"
                        >
                          <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Schedule a Call</span>
                        </button>
                      </>
                    ) : (
                      <>
                        <Link
                          href={`/contact?intent=${encodeURIComponent('Get a quote')}&service=${encodeURIComponent(service.title)}`}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#38BDF8] px-3.5 py-2 text-xs font-semibold text-[#1C1C1C] transition-colors duration-200 hover:bg-[#1C1C1C] hover:text-white"
                        >
                          <span>Get a Quote</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <Link
                          href={`/contact?intent=${encodeURIComponent('Schedule a call')}&service=${encodeURIComponent(service.title)}`}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#1C1C1C]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#1C1C1C] transition-colors hover:border-[#1C1C1C]"
                        >
                          <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Schedule a Call</span>
                        </Link>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. Why Outsource (Soft Charcoal & White Committed Band + React Bits DotGrid, BlurText & SpotlightCard) */}
      <section className="relative overflow-hidden bg-[#1C1C1C] py-16 text-white sm:py-20">
        <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden="true">
          <DotGrid
            dotSize={2}
            gap={26}
            baseColor="#1C1C1C"
            activeColor="#38BDF8"
            proximity={130}
            strength={0.6}
            glow={0.45}
            opacity={0.75}
            mouseInteraction
            clickShock={false}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
              Why Outsource
            </span>
            <BlurText
              as="h2"
              text="Six operational advantages from day one."
              delay={55}
              animateBy="words"
              direction="bottom"
              trigger="view"
              blur={5}
              distance={18}
              className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            />
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {OUTSOURCE_BENEFITS.map((benefit, idx) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 1, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
              >
                <SpotlightCard
                  theme="light"
                  spotlightColor="#1C1C1C"
                  intensity={0.14}
                  borderGlow={0.5}
                  className="h-full rounded-2xl border border-[#1C1C1C]/25 bg-white p-6 text-[#1C1C1C] shadow-[0_18px_40px_-22px_rgba(0,0,0,0.35)] ring-1 ring-white/40"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#38BDF8] font-mono text-xs font-bold text-[#1C1C1C]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#1C1C1C]">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/78">{benefit.detail}</p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
