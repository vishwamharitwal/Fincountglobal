'use client';

import { useState } from 'react';
import {
  Briefcase,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACT, SERVICES } from '@/data/fincount';

export type IntentOption = 'Get a quote' | 'Schedule a call' | 'Hire an accountant' | 'Ask a question';

interface ContactFooterWidgetsProps {
  intent: IntentOption;
  setIntent: (val: IntentOption) => void;
  selectedService: string;
  setSelectedService: (val: string) => void;
  message: string;
  setMessage: (val: string) => void;
}

const INTENT_OPTIONS: IntentOption[] = [
  'Get a quote',
  'Schedule a call',
  'Hire an accountant',
  'Ask a question',
];

export default function ContactFooterWidgets({
  intent,
  setIntent,
  selectedService,
  setSelectedService,
  message,
  setMessage,
}: ContactFooterWidgetsProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [copied, setCopied] = useState(false);

  const generatedMessage = [
    `Hello FincountGlobal Team,`,
    `I want to: ${intent}`,
    `Service needed: ${selectedService}`,
    name.trim() ? `Name: ${name.trim()}` : null,
    email.trim() ? `Email: ${email.trim()}` : null,
    company.trim() ? `Company / Firm: ${company.trim()}` : null,
    message.trim() ? `Details: ${message.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(generatedMessage)}`;
  const emailHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `${intent} - ${selectedService}`
  )}&body=${encodeURIComponent(generatedMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generatedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="border-t border-[#1C1C1C]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left: Careers + Direct Contact */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-5">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
                  Ready to add reliable accounting capacity?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#1C1C1C]/74">
                  Fill out the quote form to auto-build a ready-to-send brief for WhatsApp or email.
                </p>

                <div className="mt-6 space-y-3 rounded-2xl border border-[#1C1C1C]/10 bg-[#1C1C1C]/[0.07] p-5">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-3 text-sm font-semibold text-[#1C1C1C] hover:opacity-75"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1C1C1C] ring-1 ring-[#1C1C1C]/12">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{CONTACT.email}</span>
                  </a>
                  <a
                    href={`tel:${CONTACT.phoneDisplay.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3 text-sm font-semibold tabular-nums text-[#1C1C1C] hover:opacity-75"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1C1C1C] ring-1 ring-[#1C1C1C]/12">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span>{CONTACT.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              {/* Careers Card */}
              <div className="rounded-2xl bg-[#1C1C1C] p-6 text-white">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-3 py-1 text-xs font-semibold text-[#1C1C1C]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Careers at FincountGlobal</span>
                </div>
                <h3 className="mt-4 text-xl font-bold">Join our 40–45 person India accounting team</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/90">
                  Hiring Staff Accountants, Senior Reviewers, and Tax / Payroll Specialists fluent in cloud ledgers.
                </p>
                <a
                  href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('Career Application - FincountGlobal')}`}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-5 py-2.5 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-white"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Send your CV via Email</span>
                </a>
              </div>
            </div>

            {/* Right: Smart Contact / Quote Form */}
            <div className="rounded-3xl bg-[#1C1C1C]/[0.07] p-6 sm:p-8 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-intent" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    I want to
                  </label>
                  <select
                    id="contact-intent"
                    value={intent}
                    onChange={e => setIntent(e.target.value as IntentOption)}
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  >
                    {INTENT_OPTIONS.map(option => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    Service you need
                  </label>
                  <select
                    id="contact-service"
                    value={selectedService}
                    onChange={e => setSelectedService(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm font-medium text-[#1C1C1C] focus:border-[#1C1C1C] focus:outline-none"
                  >
                    {SERVICES.map(s => (
                      <option key={s.id} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1C] placeholder:text-[#1C1C1C]/60 focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@firm.com"
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1C] placeholder:text-[#1C1C1C]/60 focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-company" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    Company / Firm
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={e => setCompany(e.target.value)}
                    placeholder="CPA firm or business name"
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1C] placeholder:text-[#1C1C1C]/60 focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wide text-[#1C1C1C]/75">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="Share your monthly transaction volume, software, or seat requirements..."
                    className="mt-1.5 w-full rounded-xl border border-[#1C1C1C]/15 bg-white px-3.5 py-2.5 text-sm text-[#1C1C1C] placeholder:text-[#1C1C1C]/60 focus:border-[#1C1C1C] focus:outline-none"
                  />
                </div>
              </div>

              {/* Smart Auto-Generated Message Preview */}
              <div className="mt-6 border-t border-[#1C1C1C]/12 pt-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
                    Ready-Made Message Preview
                  </p>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#1C1C1C] ring-1 ring-[#1C1C1C]/15 hover:bg-[#1C1C1C] hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy message</span>
                      </>
                    )}
                  </button>
                </div>

                <pre className="mt-2.5 whitespace-pre-wrap rounded-xl bg-white p-3.5 font-sans text-xs leading-relaxed text-[#1C1C1C]/85">
                  {generatedMessage}
                </pre>

                <div className="mt-4 flex flex-wrap gap-3">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-4 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send on WhatsApp</span>
                  </a>
                  <a
                    href={emailHref}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#1C1C1C] bg-white px-4 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-white"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
  );
}
