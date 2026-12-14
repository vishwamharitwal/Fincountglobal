'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ContactFooterWidgets, { type IntentOption } from '@/components/sections/ContactSection';
import { SERVICES } from '@/data/fincount';

const VALID_INTENTS: IntentOption[] = [
  'Get a quote',
  'Schedule a call',
  'Hire an accountant',
  'Ask a question',
];

function ContactPageInner() {
  const searchParams = useSearchParams();
  const initialIntentParam = searchParams.get('intent') as IntentOption | null;
  const initialServiceParam = searchParams.get('service');
  const initialMessageParam = searchParams.get('message');

  const [intent, setIntent] = useState<IntentOption>(
    initialIntentParam && VALID_INTENTS.includes(initialIntentParam)
      ? initialIntentParam
      : 'Get a quote'
  );
  const [selectedService, setSelectedService] = useState<string>(
    initialServiceParam && SERVICES.some(s => s.title === initialServiceParam)
      ? initialServiceParam
      : SERVICES[0].title
  );
  const [message, setMessage] = useState<string>(initialMessageParam ?? '');

  return (
    <ContactFooterWidgets
      intent={intent}
      setIntent={setIntent}
      selectedService={selectedService}
      setSelectedService={setSelectedService}
      message={message}
      setMessage={setMessage}
    />
  );
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#38BDF8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
            Talk to Us &amp; Careers
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Get a custom quote or schedule a discovery call.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C1C1C]/75">
            Fill out the form to auto-generate a ready-to-send WhatsApp or email brief for our team.
          </p>
        </div>
      </section>

      <Suspense fallback={null}>
        <ContactPageInner />
      </Suspense>
    </>
  );
}
