'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { SERVICE_TABS, SERVICES } from '@/data/fincount';

const LINE_DESCRIPTIONS: Record<(typeof SERVICE_TABS)[number], string> = {
  'Core Accounting': 'Daily ledger coding, payables, receivables, reconciliations, fixed assets, and catch-up cleanups.',
  'Payroll & Tax': 'End-to-end payroll runs, sales tax, tax preparation, year-end closing, and audit workpapers.',
  'Reporting & Advisory': 'Monthly management packs, fund accounting, technical advisory, and virtual CFO support.',
  'Teams & White Label': 'Invisible white-label delivery, workflow management, and dedicated Staff or Senior Accountants.',
};

export default function HomeServicesBento() {
  return (
    <section className="border-y border-[#1C1C1C]/10 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Four service lines. Pick one or build a full accounting team.
            </h2>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 self-start rounded-full bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-white lg:self-auto"
          >
            <span>Explore All 20 Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {SERVICE_TABS.map((tab, idx) => {
            const items = SERVICES.filter(s => s.category === tab);
            const isFeatured = idx === 0 || idx === 3;
            return (
              <motion.div
                key={tab}
                initial={{ opacity: 1, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className={`flex flex-col justify-between rounded-3xl border p-7 transition-colors ${
                  isFeatured
                    ? 'border-[#1C1C1C] bg-[#1C1C1C] text-white'
                    : 'border-[#1C1C1C]/12 bg-white text-[#1C1C1C]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-bold tracking-tight">{tab}</h3>
                    <Link
                      href="/services"
                      aria-label={`View ${tab}`}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isFeatured
                          ? 'bg-white/10 text-white hover:bg-[#38BDF8] hover:text-[#1C1C1C]'
                          : 'bg-[#F8FAFC] text-[#1C1C1C] hover:bg-[#38BDF8]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isFeatured ? 'text-white/75' : 'text-[#1C1C1C]/72'
                    }`}
                  >
                    {LINE_DESCRIPTIONS[tab]}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {items.map(service => (
                    <Link
                      key={service.id}
                      href={`/services/${service.id}`}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                        isFeatured
                          ? 'border border-white/15 bg-white/[0.06] text-white/90 hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#1C1C1C]'
                          : 'border border-[#1C1C1C]/12 bg-[#F8FAFC] text-[#1C1C1C]/85 hover:border-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white'
                      }`}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
