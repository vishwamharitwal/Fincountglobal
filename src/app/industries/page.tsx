import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '@/data/fincount';

export const metadata: Metadata = {
  title: 'Industries We Serve | FincountGlobal',
  description:
    'Domain-ready accounting and bookkeeping across E-commerce, Real Estate, Healthcare, Manufacturing, IT, Hospitality, Non-profits, and Startups.',
};

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#38BDF8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
            8 Core Sectors
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Domain-ready accounting across 8 core sectors.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C1C1C]/75">
            Every industry has distinct revenue recognition, inventory, compliance, and reporting workflows. Our teams follow sector-specific checklists from day one.
          </p>
        </div>
      </section>

      <section className="border-t border-[#1C1C1C]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((industry, idx) => (
              <div
                key={industry.name}
                className="flex flex-col justify-between rounded-2xl border border-[#1C1C1C]/12 bg-[#F8FAFC] p-6 transition-all hover:-translate-y-0.5 hover:border-[#38BDF8] hover:bg-white hover:shadow-[0_18px_36px_-20px_rgba(28,28,28,0.2)]"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-[#1C1C1C]/45">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                  </div>
                  <h2 className="text-lg font-bold text-[#1C1C1C]">{industry.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/72">{industry.note}</p>
                </div>

                <Link
                  href={`/contact?intent=${encodeURIComponent('Get a quote')}&service=${encodeURIComponent('Accounting & Bookkeeping')}&message=${encodeURIComponent(`Looking for accounting support in ${industry.name}.`)}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1C1C] transition-opacity hover:opacity-70"
                >
                  <span>Talk to us</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#1C1C1C] px-6 py-8 text-white sm:px-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Not sure what you need? Let us plan it with you.
              </h2>
              <p className="mt-2 text-sm text-white/85 sm:text-base">
                Share your current file volume or bottleneck — we will map a clean scope and seat plan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href={`/contact?intent=${encodeURIComponent('Schedule a call')}&message=${encodeURIComponent('I want to schedule a discovery call to plan my accounting scope.')}`}
                className="rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-white"
              >
                Schedule a Call
              </Link>
              <Link
                href="/pricing"
                className="rounded-full border border-white/30 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
