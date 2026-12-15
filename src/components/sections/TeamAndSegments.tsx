'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, MessageCircle, Minus, Plus } from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { CONTACT, INDUSTRIES, SEGMENTS, TEAM_ROLES } from '@/data/fincount';
import type { IntentOption } from '@/components/sections/ContactSection';

const TEAM_SCOPES = ['Bookkeeping', 'Payable', 'Receivable', 'Payroll', 'Tax', 'Reporting'] as const;

interface TeamAndSegmentsProps {
  onTalkToUs: (intent: IntentOption, serviceTitle?: string, note?: string) => void;
}

export default function TeamAndSegments({ onTalkToUs }: TeamAndSegmentsProps) {
  const [selectedScopes, setSelectedScopes] = useState<string[]>(['Bookkeeping', 'Reporting']);
  const [accountantCount, setAccountantCount] = useState(2);
  const [softwareName, setSoftwareName] = useState('');
  const [segment, setSegment] = useState<'cpa' | 'smb'>('cpa');

  const toggleScope = (scope: string) => {
    setSelectedScopes(prev =>
      prev.includes(scope) ? prev.filter(item => item !== scope) : [...prev, scope]
    );
  };

  const buildWhatsAppUrl = () => {
    const scopeText = selectedScopes.length > 0 ? selectedScopes.join(', ') : 'General Accounting';
    const softwareText = softwareName.trim() ? softwareName.trim() : 'Not specified';
    const text = `Hi FincountGlobal, I want to hire a dedicated team.\n- Scope: ${scopeText}\n- Accountants needed: ${accountantCount}\n- Software: ${softwareText}`;
    return `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  const activeSegment = SEGMENTS[segment];

  return (
    <>
      {/* 7. Hire a Team (Dedicated Seats + Quick Form) */}
      <section id="hire-team" className="border-y border-[#1C1C1C]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Dedicated Staff &amp; Senior Accountants aligned to your workflow.
            </h2>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {/* 2 Role Cards */}
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {TEAM_ROLES.map(role => (
                <SpotlightCard
                  key={role.role}
                  theme="light"
                  spotlightColor="#1C1C1C"
                  intensity={0.14}
                  borderGlow={0.4}
                  className="flex flex-col justify-between rounded-2xl border border-[#1C1C1C]/12 bg-[#1C1C1C]/[0.07] p-6"
                >
                  <div>
                    <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1C1C1C] ring-1 ring-[#1C1C1C]/12">
                      {role.badge}
                    </span>
                    <h3 className="mt-4 text-xl font-bold text-[#1C1C1C]">{role.role}</h3>
                    <p className="mt-2 text-sm text-[#1C1C1C]/72">{role.idealFor}</p>
                    <ul className="mt-5 space-y-2.5">
                      {role.tasks.map(task => (
                        <li key={task} className="flex items-start gap-2 text-sm text-[#1C1C1C]/85">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1C1C1C]" aria-hidden="true" />
                          <span>{task}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      onTalkToUs(
                        'Hire an accountant',
                        'Staff & Senior Accountants',
                        `Interested in hiring a dedicated ${role.role} seat.`
                      )
                    }
                    className="mt-6 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-white"
                  >
                    <span>Request {role.role}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </SpotlightCard>
              ))}
            </div>

            {/* Interactive Team Requirement Form */}
            <div className="rounded-2xl bg-[#1C1C1C] p-6 text-white shadow-[0_18px_40px_-20px_rgba(56,189,248,0.45)] lg:col-span-5">
              <p className="inline-block rounded-full bg-[#38BDF8] px-3 py-0.5 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
                Quick Team Requirement
              </p>
              <h3 className="mt-3 text-xl font-bold">Configure your seat requirement</h3>

              <div className="mt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-white/75">
                  Select Work Areas
                </p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {TEAM_SCOPES.map(scope => {
                    const checked = selectedScopes.includes(scope);
                    return (
                      <label
                        key={scope}
                        className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-sm font-medium transition-colors ${checked
                          ? 'border-white bg-white text-[#1C1C1C]'
                          : 'border-white/20 bg-white/5 text-white/85 hover:border-white/40'
                          }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleScope(scope)}
                          className="h-4 w-4 accent-[#1C1C1C]"
                        />
                        <span>{scope}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="team-count" className="block text-xs font-semibold uppercase tracking-wide text-white/75">
                    Accountants needed
                  </label>
                  <div className="mt-2 flex items-center justify-between rounded-xl border border-white/20 bg-white/5 px-3 py-1.5">
                    <button
                      type="button"
                      aria-label="Decrease accountants count"
                      onClick={() => setAccountantCount(c => Math.max(1, c - 1))}
                      className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <input
                      id="team-count"
                      type="number"
                      min={1}
                      max={50}
                      value={accountantCount}
                      onChange={e => setAccountantCount(Math.max(1, Number(e.target.value) || 1))}
                      className="w-12 bg-transparent text-center text-base font-bold tabular-nums text-white focus:outline-none"
                    />
                    <button
                      type="button"
                      aria-label="Increase accountants count"
                      onClick={() => setAccountantCount(c => Math.min(50, c + 1))}
                      className="rounded-lg p-1 text-white/80 hover:bg-white/10 hover:text-white"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="software-input" className="block text-xs font-semibold uppercase tracking-wide text-white/75">
                    Software (optional)
                  </label>
                  <input
                    id="software-input"
                    type="text"
                    value={softwareName}
                    onChange={e => setSoftwareName(e.target.value)}
                    placeholder="e.g. QuickBooks, Xero"
                    className="mt-2 w-full rounded-xl border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/65 focus:border-white focus:outline-none"
                  />
                </div>
              </div>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#1C1C1C] transition-opacity hover:opacity-90"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Who We Help (2 Segments) */}
      <section id="who-we-help" className="bg-[#1C1C1C]/[0.07] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
                Built for both accounting practices and growing companies.
              </h2>
            </div>

            <div className="inline-flex rounded-full border border-[#1C1C1C]/12 bg-white p-1.5 shadow-xs">
              {(['cpa', 'smb'] as const).map(key => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSegment(key)}
                  className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${segment === key ? 'text-white' : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]'
                    }`}
                >
                  {segment === key && (
                    <motion.span
                      layoutId="segment-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#38BDF8]"
                    />
                  )}
                  <span className="relative z-10">{SEGMENTS[key].label}</span>
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={segment}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-8 grid gap-8 rounded-2xl border border-[#1C1C1C]/10 bg-white p-6 shadow-[0_14px_34px_-22px_rgba(28,28,28,0.14)] sm:p-10 lg:grid-cols-12"
            >
              <div className="lg:col-span-6">
                <span className="inline-block rounded-full bg-[#1C1C1C]/[0.07] px-3 py-1 text-xs font-semibold text-[#1C1C1C] ring-1 ring-[#1C1C1C]/10">
                  {activeSegment.label}
                </span>
                <h3 className="mt-4 text-2xl font-bold text-[#1C1C1C]">{activeSegment.headline}</h3>
                <p className="mt-3 text-base leading-relaxed text-[#1C1C1C]/74">{activeSegment.description}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
                {activeSegment.points.map(point => (
                  <div key={point} className="flex items-start gap-2.5 rounded-xl bg-[#1C1C1C]/[0.07] p-4">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1C1C1C]" aria-hidden="true" />
                    <span className="text-sm font-medium text-[#1C1C1C]">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 9. Industries Served (8 Cards) */}
      <section id="industries" className="border-t border-[#1C1C1C]/10 bg-[#1C1C1C]/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Domain-ready accounting across 8 core sectors.
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map(industry => (
              <div
                key={industry.name}
                className="flex flex-col justify-between rounded-2xl border border-[#38BDF8]/20 bg-white p-5 transition-colors hover:border-[#38BDF8]"
              >
                <div>
                  <h3 className="text-base font-bold text-[#1C1C1C]">{industry.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/70">{industry.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onTalkToUs('Get a quote', undefined, `Looking for accounting support in ${industry.name}.`)
                  }
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1C1C1C] transition-opacity hover:opacity-70"
                >
                  <span>Talk to us</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          {/* 10. Mid-Page CTA Banner */}
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#1C1C1C] px-6 py-8 text-white sm:px-10 lg:flex-row lg:items-center">
            <div>
              <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Not sure what you need? Let us plan it with you.
              </h3>
              <p className="mt-2 text-sm text-white/90 sm:text-base">
                Share your current file volume or bottleneck — we will map a clean scope and seat plan.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onTalkToUs(
                    'Schedule a call',
                    undefined,
                    'I want to schedule a discovery call to plan my accounting scope.'
                  )
                }
                className="cursor-pointer rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-white"
              >
                Schedule a Call
              </button>
              <a
                href="/pricing"
                className="rounded-full border border-white/30 bg-transparent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                View Pricing
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
