'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Cloud, FolderLock, ListChecks, PhoneIncoming, CheckCircle2, AlertCircle } from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { COMPARISON_ROWS, ROADMAP_STEPS, WORKFLOW_PILLARS } from '@/data/fincount';

gsap.registerPlugin(ScrollTrigger);

const PILLAR_ICONS = [Cloud, FolderLock, ListChecks, PhoneIncoming];

export default function OperationsAndReports() {
  const roadmapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = roadmapRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from('.roadmap-step', {
        y: 16,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      });
    }, roadmapRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* 11. New Client Roadmap (5 Steps) */}
      <section className="border-t border-[#1C1C1C]/10 bg-[#1C1C1C]/[0.07] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              From discovery call to steady monthly delivery in 5 clear steps.
            </h2>
          </div>

          <div ref={roadmapRef} className="mt-10 grid gap-4 md:grid-cols-5">
            {ROADMAP_STEPS.map(item => (
              <div
                key={item.step}
                className="roadmap-step flex flex-col justify-between rounded-2xl border border-[#1C1C1C]/10 bg-white p-5 shadow-[0_8px_22px_-16px_rgba(28,28,28,0.1)]"
              >
                <div>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#38BDF8] font-mono text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#1C1C1C]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/72">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Workflow & Tech (4 Pillars) */}
      <section className="border-t border-[#1C1C1C]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Built around your existing tools, security, and review rhythm.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx];
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-[#38BDF8]/15 bg-[#1C1C1C]/[0.06] p-6"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#38BDF8] text-[#1C1C1C]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-[#1C1C1C]">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/72">{pillar.detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 13. What You Receive (Sample Reports Preview) */}
      <section className="border-t border-[#1C1C1C]/10 bg-[#1C1C1C]/[0.07] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Clean, partner-ready outputs every cycle.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {/* Sample Card 1: Monthly Profit & Loss */}
            <SpotlightCard
              theme="light"
              spotlightColor="#1C1C1C"
              intensity={0.14}
              borderGlow={0.4}
              className="rounded-2xl border border-[#1C1C1C]/12 bg-white p-6"
            >
              <div className="flex items-center justify-between border-b border-[#1C1C1C]/10 pb-3">
                <h3 className="text-lg font-bold text-[#1C1C1C]">Monthly Profit &amp; Loss</h3>
                <span className="rounded-full bg-[#1C1C1C]/[0.07] px-3 py-1 font-mono text-xs font-semibold text-[#1C1C1C]">
                  MIS Pack
                </span>
              </div>

              <div className="mt-4 space-y-3 text-sm tabular-nums">
                <div className="flex items-center justify-between">
                  <span className="text-[#1C1C1C]/75">Total Revenue</span>
                  <span className="font-semibold text-[#1C1C1C]">$148,200</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#1C1C1C]/75">Operating Expenses</span>
                  <span className="font-semibold text-[#1C1C1C]">$101,450</span>
                </div>
                <div className="flex items-center justify-between border-t border-[#1C1C1C]/10 pt-3">
                  <span className="font-bold text-[#1C1C1C]">Net Profit Summary</span>
                  <span className="rounded-full bg-[#38BDF8] px-3 py-0.5 font-bold text-white">
                    $46,750 (31.5%)
                  </span>
                </div>
              </div>
            </SpotlightCard>

            {/* Sample Card 2: Bank Reconciliation */}
            <SpotlightCard
              theme="light"
              spotlightColor="#1C1C1C"
              intensity={0.14}
              borderGlow={0.4}
              className="rounded-2xl border border-[#1C1C1C]/12 bg-white p-6"
            >
              <div className="flex items-center justify-between border-b border-[#1C1C1C]/10 pb-3">
                <h3 className="text-lg font-bold text-[#1C1C1C]">Bank Reconciliation</h3>
                <span className="rounded-full bg-[#1C1C1C]/[0.07] px-3 py-1 font-mono text-xs font-semibold text-[#1C1C1C]">
                  Tie-Out Log
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm">
                <li className="flex items-center justify-between rounded-lg bg-[#1C1C1C]/[0.07] px-3 py-2">
                  <span className="font-medium text-[#1C1C1C]">Operating Checking #4821</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1C1C]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Matched
                  </span>
                </li>
                <li className="flex items-center justify-between rounded-lg bg-[#1C1C1C]/[0.07] px-3 py-2">
                  <span className="font-medium text-[#1C1C1C]">Corporate Amex #1094</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1C1C]">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Matched
                  </span>
                </li>
                <li className="flex items-center justify-between rounded-lg bg-[#1C1C1C]/[0.07] px-3 py-2">
                  <span className="font-medium text-[#1C1C1C]">Vendor Transfer $1,840</span>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C1C1C]">
                    <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Query Logged
                  </span>
                </li>
              </ul>
            </SpotlightCard>

            {/* Sample Card 3: Payroll Run */}
            <SpotlightCard
              theme="light"
              spotlightColor="#1C1C1C"
              intensity={0.14}
              borderGlow={0.4}
              className="rounded-2xl border border-[#1C1C1C]/12 bg-white p-6"
            >
              <div className="flex items-center justify-between border-b border-[#1C1C1C]/10 pb-3">
                <h3 className="text-lg font-bold text-[#1C1C1C]">Payroll Run</h3>
                <span className="rounded-full bg-[#1C1C1C]/[0.07] px-3 py-1 font-mono text-xs font-semibold text-[#1C1C1C]">
                  Cycle Check
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 text-sm">
                <li className="flex items-center justify-between rounded-lg bg-[#1C1C1C]/[0.07] px-3 py-2">
                  <span className="font-medium text-[#1C1C1C]">Inputs collected</span>
                  <span className="text-xs font-semibold text-[#1C1C1C]">32 / 32 Staff</span>
                </li>
                <li className="flex items-center justify-between rounded-lg bg-[#1C1C1C]/[0.07] px-3 py-2">
                  <span className="font-medium text-[#1C1C1C]">Payslips prepared</span>
                  <span className="text-xs font-semibold text-[#1C1C1C]">Approved</span>
                </li>
                <li className="flex items-center justify-between rounded-lg bg-[#1C1C1C]/[0.07] px-3 py-2">
                  <span className="font-medium text-[#1C1C1C]">Filing status</span>
                  <span className="text-xs font-semibold text-[#1C1C1C]">Submitted On Time</span>
                </li>
              </ul>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 14. Outsourced vs In-House Comparison Table */}
      <section className="border-t border-[#1C1C1C]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Outsourced vs In-House vs Doing It Yourself.
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-[#1C1C1C]/12 bg-white shadow-[0_14px_34px_-22px_rgba(28,28,28,0.14)]">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#1C1C1C]/10 bg-[#1C1C1C]/[0.07]">
                  <th className="px-5 py-4 font-bold text-[#1C1C1C]">Parameter</th>
                  <th className="px-5 py-4 font-bold text-[#1C1C1C]/80">In-house team</th>
                  <th className="px-5 py-4 font-bold text-[#1C1C1C]/80">Doing it yourself</th>
                  <th className="bg-[#38BDF8] px-5 py-4 font-bold text-[#1C1C1C]">
                    FincountGlobal
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C1C1C]/10">
                {COMPARISON_ROWS.map(row => (
                  <tr key={row.parameter} className="hover:bg-[#1C1C1C]/[0.07]/60">
                    <td className="px-5 py-4 font-bold text-[#1C1C1C]">{row.parameter}</td>
                    <td className="px-5 py-4 text-[#1C1C1C]/72">{row.inHouse}</td>
                    <td className="px-5 py-4 text-[#1C1C1C]/72">{row.diy}</td>
                    <td className="bg-[#1C1C1C]/[0.07] px-5 py-4 font-semibold text-[#1C1C1C]">
                      {row.fincount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}
