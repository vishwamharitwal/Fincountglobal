import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Clock, Layers, SlidersHorizontal } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Why FincountGlobal | White-Label Accounting Authority',
  description:
    'Why CPA firms and growing businesses choose FincountGlobal: flexible sales figure handling, 2-tier senior review, overnight turnaround, and zero brand dilution.',
};

const AUTHORITY_PILLARS = [
  {
    icon: SlidersHorizontal,
    title: 'Independent or Client-Provided Sales Figures',
    detail:
      'Whether we pull and reconcile sales directly from your POS, merchant processors, and invoices—or update books strictly using the sales figures you provide—we adjust schedules and reports cleanly either way.',
  },
  {
    icon: Layers,
    title: 'White-Label Execution, Strict Non-Solicitation',
    detail:
      'Dedicated Staff and Senior Accountants work inside your cloud software and workpaper templates under binding NDA and non-solicitation. Your clients only ever see your firm name.',
  },
  {
    icon: CheckCircle2,
    title: 'Two-Tier Review & Workpaper Discipline',
    detail:
      'Checklist-driven month-end close with mandatory preparer-to-senior review, lead sheets, and exception logs before any ledger or tax draft reaches your desk.',
  },
  {
    icon: Clock,
    title: 'Overnight Turnaround & Overlap Hours',
    detail:
      'India-based execution with US, UK, and AU overlap windows so draft reconciliations and close binders wait in your inbox each morning—start with a single pilot file before scaling.',
  },
];

export default function WhyUsPage() {
  return (
    <>
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Built around how your firm actually works and reports numbers.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C1C1C]/75">
            No rigid templates, no client-facing footprint—just reliable accounting execution from 1 dedicated seat up to a full multi-seat team.
          </p>
        </div>
      </section>

      <section className="border-t border-[#1C1C1C]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {AUTHORITY_PILLARS.map(item => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#1C1C1C]/12 bg-[#F8FAFC] p-7 transition-colors hover:border-[#1C1C1C] hover:bg-white"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1C1C1C] text-[#38BDF8]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2 className="mt-5 text-xl font-bold text-[#1C1C1C]">{item.title}</h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1C1C1C]/75">{item.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-10 grid gap-5 rounded-3xl bg-[#1C1C1C] p-8 text-white lg:grid-cols-12 lg:items-center sm:p-10">
            <div className="lg:col-span-8">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Want to see how we protect your client data and VDI access?
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80">
                Explore our two-mode security architecture—work inside your own server perimeter or rely on our NDA-backed, role-restricted infrastructure.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              <Link
                href="/data-security"
                className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-white"
              >
                <span>Data Security</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
              >
                <span>Talk to Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
