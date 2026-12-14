'use client';

import { useState } from 'react';
import { ArrowRight, Calculator, Check } from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import CountUp from '@/components/ui/CountUp';
import { PRICING_MODELS } from '@/data/fincount';

interface PricingAndCalculatorProps {
  onRequestQuote: (note: string) => void;
}

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export default function PricingAndCalculator({ onRequestQuote }: PricingAndCalculatorProps) {
  const [accountants, setAccountants] = useState(3);
  const [monthlyPerAccountant, setMonthlyPerAccountant] = useState(55000);
  const [otherMonthlyCosts, setOtherMonthlyCosts] = useState(25000);
  const [outsourcedQuote, setOutsourcedQuote] = useState(95000);

  const annualInHouse = (accountants * monthlyPerAccountant + otherMonthlyCosts) * 12;
  const annualOutsourced = outsourcedQuote * 12;
  const yearlySavings = Math.max(0, annualInHouse - annualOutsourced);
  const savingsPct = annualInHouse > 0 ? Math.round((yearlySavings / annualInHouse) * 100) : 0;

  return (
    <>
      {/* 15. Pricing Models (3 Options) */}
      <section id="pricing" className="border-t border-[#1C1C1C]/10 bg-[#1C1C1C]/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              3 straightforward ways to work with FincountGlobal.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {PRICING_MODELS.map((plan, idx) => (
              <SpotlightCard
                key={plan.title}
                theme="light"
                spotlightColor="#1C1C1C"
                intensity={0.14}
                borderGlow={0.45}
                className={`flex flex-col justify-between rounded-2xl border p-7 ${idx === 1
                  ? 'border-[#1C1C1C] bg-white shadow-[0_20px_44px_-22px_rgba(28,28,28,0.22)]'
                  : 'border-[#1C1C1C]/12 bg-white'
                  }`}
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${idx === 1 ? 'bg-[#38BDF8] text-[#1C1C1C]' : 'bg-[#1C1C1C]/[0.06] text-[#1C1C1C] ring-1 ring-[#1C1C1C]'
                      }`}
                  >
                    {plan.tag}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-[#1C1C1C]">{plan.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#1C1C1C]/75">{plan.priceLine}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#1C1C1C]/74">{plan.detail}</p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#1C1C1C]/10 pt-5">
                    {plan.bullets.map(bullet => (
                      <li key={bullet} className="flex items-start gap-2 text-sm text-[#1C1C1C]/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1C1C1C]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote(`Interested in the "${plan.title}" pricing model (${plan.priceLine}).`)
                  }
                  className={`mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-semibold transition-colors ${idx === 1
                    ? 'bg-[#38BDF8] text-[#1C1C1C] hover:bg-[#1C1C1C]'
                    : 'border border-[#1C1C1C] bg-white text-[#1C1C1C] hover:bg-[#38BDF8] hover:border-[#38BDF8] hover:text-[#1C1C1C]'
                    }`}
                >
                  <span>Request Custom Quote</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* 16. Interactive Cost Calculator */}
      <section id="calculator" className="border-t border-[#1C1C1C]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="rounded-3xl bg-[#1C1C1C]/[0.06] p-6 sm:p-8 lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1C1C1C] ring-1 ring-[#1C1C1C]/15">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive Cost Calculator</span>
              </div>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#1C1C1C]">
                Estimate your annual savings before you switch.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/72">
                Adjust team size, in-house salary + overhead, and your expected monthly outsourcing quote.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="calc-team" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    Accountants in team
                  </label>
                  <input
                    id="calc-team"
                    type="number"
                    min={1}
                    max={100}
                    value={accountants}
                    onChange={e => setAccountants(Math.max(1, Number(e.target.value) || 1))}
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm font-semibold tabular-nums text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="calc-salary" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    Monthly cost per accountant (₹)
                  </label>
                  <input
                    id="calc-salary"
                    type="number"
                    min={0}
                    step={1000}
                    value={monthlyPerAccountant}
                    onChange={e => setMonthlyPerAccountant(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm font-semibold tabular-nums text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="calc-other" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    Other monthly costs (₹)
                  </label>
                  <input
                    id="calc-other"
                    type="number"
                    min={0}
                    step={1000}
                    value={otherMonthlyCosts}
                    onChange={e => setOtherMonthlyCosts(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm font-semibold tabular-nums text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="calc-outsource" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    Outsourced monthly quote (₹)
                  </label>
                  <input
                    id="calc-outsource"
                    type="number"
                    min={0}
                    step={1000}
                    value={outsourcedQuote}
                    onChange={e => setOutsourcedQuote(Math.max(0, Number(e.target.value) || 0))}
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm font-semibold tabular-nums text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Calculator Output */}
            <div className="flex flex-col justify-between rounded-3xl bg-[#1C1C1C] p-6 text-white sm:p-8 lg:col-span-6">
              <div>
                <p className="inline-block rounded-full bg-[#1C1C1C] px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
                  Annual Comparison
                </p>

                <div className="mt-6 grid gap-6 border-b border-white/20 pb-6 sm:grid-cols-2">
                  <div>
                    <p className="text-xs text-[#1C1C1C]">Annual In-house cost</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums">{formatINR(annualInHouse)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-[#1C1C1C]">Annual Outsourced cost</p>
                    <p className="mt-1 text-2xl font-bold tabular-nums text-white">
                      {formatINR(annualOutsourced)}
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white/95">Estimated Yearly Savings</span>
                    <span className="rounded-full bg-[#38BDF8] px-3 py-0.5 text-xs font-bold tabular-nums text-[#1C1C1C]">
                      {savingsPct}% saved
                    </span>
                  </div>
                  <p className="mt-2 text-3xl font-bold tabular-nums text-white sm:text-4xl">
                    <CountUp
                      to={yearlySavings}
                      prefix="₹"
                      separator=","
                      duration={0.65}
                      trigger="load"
                    />
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  onRequestQuote(
                    `Cost Calculator Estimate: ${accountants} accountants, In-house ${formatINR(annualInHouse)}/yr vs Outsourced ${formatINR(annualOutsourced)}/yr (Est. savings ${formatINR(yearlySavings)}/yr). Please share an exact quote.`
                  )
                }
                className="mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-5 py-3.5 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-[#38BDF8] hover:text-[#1C1C1C]"
              >
                <span>Get your real quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
