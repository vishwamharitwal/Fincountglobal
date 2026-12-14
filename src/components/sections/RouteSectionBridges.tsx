'use client';

import { useRouter } from 'next/navigation';
import TeamAndSegments from '@/components/sections/TeamAndSegments';
import SoftwareSection from '@/components/sections/SoftwareSection';
import PricingAndCalculator from '@/components/sections/PricingAndCalculator';

export function TeamAndSegmentsBridge() {
  const router = useRouter();
  return (
    <TeamAndSegments
      onTalkToUs={topic => {
        router.push(
          `/contact?intent=${encodeURIComponent('Get a quote')}&service=${encodeURIComponent('Staff & Senior Accountants')}&message=${encodeURIComponent(topic)}`
        );
      }}
    />
  );
}

export function SoftwareSectionBridge() {
  const router = useRouter();
  return (
    <SoftwareSection
      onRequestDemo={productName => {
        router.push(
          `/contact?intent=${encodeURIComponent('Schedule a call')}&service=${encodeURIComponent('Workflow Management')}&message=${encodeURIComponent(`Interested in a live walkthrough of ${productName}.`)}`
        );
      }}
    />
  );
}

export function PricingAndCalculatorBridge() {
  const router = useRouter();
  return (
    <PricingAndCalculator
      onRequestQuote={summary => {
        router.push(
          `/contact?intent=${encodeURIComponent('Get a quote')}&service=${encodeURIComponent('Accounting & Bookkeeping')}&message=${encodeURIComponent(summary)}`
        );
      }}
    />
  );
}
