'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Mail, MessageCircle, MessageSquare, ShieldCheck, X } from 'lucide-react';
import { CONTACT } from '@/data/fincount';

export default function FooterAndWidgets() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#1C1C1C] text-white">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="text-xl font-bold tracking-tight">
                FincountGlobal
              </p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/75">
                {CONTACT.tagline}. White-label accounting, bookkeeping, tax, payroll, and dedicated remote seats for CPA firms and growing businesses.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  NDA &amp; Role-Based Access
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/90">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                  2-Level Senior Review
                </span>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">Services</h3>
              <ul className="mt-3 space-y-2 text-sm text-white/78">
                <li><Link href="/services" className="hover:text-[#38BDF8]">All 20 Services</Link></li>
                <li><Link href="/services/accounting-bookkeeping" className="hover:text-[#38BDF8]">Core Accounting</Link></li>
                <li><Link href="/services/payroll-processing" className="hover:text-[#38BDF8]">Payroll &amp; Tax</Link></li>
                <li><Link href="/services/white-label-accounting" className="hover:text-[#38BDF8]">White Label Teams</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">Company</h3>
              <ul className="mt-3 space-y-2 text-sm text-white/78">
                <li><Link href="/why-us" className="hover:text-[#38BDF8]">Why FincountGlobal</Link></li>
                <li><Link href="/data-security" className="hover:text-[#38BDF8]">Data Security</Link></li>
                <li><Link href="/about" className="hover:text-[#38BDF8]">About &amp; Roadmap</Link></li>
                <li><Link href="/industries" className="hover:text-[#38BDF8]">Industries</Link></li>
                <li><Link href="/software" className="hover:text-[#38BDF8]">Our Software</Link></li>
                <li><Link href="/pricing" className="hover:text-[#38BDF8]">Pricing Models</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">Resources &amp; Contact</h3>
              <ul className="mt-3 space-y-2 text-sm text-white/78">
                <li><Link href="/pricing#calculator" className="hover:text-[#38BDF8]">Cost Calculator</Link></li>
                <li><Link href="/about#guides" className="hover:text-[#38BDF8]">Guides &amp; Insights</Link></li>
                <li><Link href="/about#faq" className="hover:text-[#38BDF8]">FAQ</Link></li>
                <li><Link href="/contact" className="hover:text-[#38BDF8]">Contact / Careers</Link></li>
              </ul>

              <div className="mt-4 flex items-center gap-3">
                <a
                  href={CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="FincountGlobal Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#38BDF8] hover:text-[#1C1C1C]"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href={`https://wa.me/${CONTACT.phoneRaw}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="FincountGlobal WhatsApp"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#38BDF8] hover:text-[#1C1C1C]"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  aria-label="Email FincountGlobal"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#38BDF8] hover:text-[#1C1C1C]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-xs text-white/70">
            <p>© 2026 FincountGlobal. All rights reserved.</p>
            <p>{CONTACT.email} · {CONTACT.phoneDisplay}</p>
          </div>
        </div>
      </footer>

      {/* Floating Chat & WhatsApp Widgets */}
      <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="w-72 rounded-2xl border border-[#1C1C1C]/15 bg-white p-4 shadow-[0_20px_48px_-14px_rgba(28,28,28,0.28)]"
            >
              <div className="flex items-center justify-between border-b border-[#1C1C1C]/10 pb-2.5">
                <div>
                  <p className="text-sm font-bold text-[#1C1C1C]">FincountGlobal Desk</p>
                  <p className="text-xs font-medium text-[#1C1C1C]/70">Replies fast on WhatsApp &amp; Email</p>
                </div>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  aria-label="Close quick chat"
                  className="rounded-lg p-1 text-[#1C1C1C]/60 hover:bg-[#F8FAFC] hover:text-[#1C1C1C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#1C1C1C]/75">
                Need a white-label quote, cleanup estimate, or dedicated accountant?
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href={`https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(
                    'Hi FincountGlobal, I would like to discuss accounting support.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1C1C1C] px-3 py-2 text-xs font-semibold text-white hover:bg-[#38BDF8] hover:text-[#1C1C1C]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  href="/contact"
                  onClick={() => setChatOpen(false)}
                  className="inline-flex items-center justify-center rounded-full border border-[#1C1C1C]/20 bg-[#F8FAFC] px-3 py-2 text-xs font-semibold text-[#1C1C1C] hover:border-[#1C1C1C]"
                >
                  Open Quote Form
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setChatOpen(prev => !prev)}
          aria-label="Toggle quick chat"
          className="inline-flex h-12 cursor-pointer items-center gap-2.5 rounded-full bg-[#38BDF8] px-5 text-sm font-semibold text-[#1C1C1C] shadow-[0_10px_24px_-8px_rgba(28,28,28,0.28)] transition-transform duration-200 hover:scale-[1.03] hover:bg-[#1C1C1C] hover:text-white"
        >
          <MessageSquare className="h-4 w-4" aria-hidden="true" />
          <span>Quick Chat</span>
        </button>
      </div>
    </>
  );
}
