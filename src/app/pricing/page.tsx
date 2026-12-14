import type { Metadata } from 'next';
import { PricingAndCalculatorBridge } from '@/components/sections/RouteSectionBridges';

export const metadata: Metadata = {
  title: 'Pricing & Cost Calculator | FincountGlobal',
  description:
    'Flexible per-service, dedicated seat, and white-label partner pricing models with an interactive annual cost savings calculator.',
};

export default function PricingPage() {
  return (
    <>
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#38BDF8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
            Transparent Engagement Models
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Predictable pricing with clear annual savings.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C1C1C]/75">
            Compare per-service quotes, dedicated monthly seats, and white-label firm partnerships—or estimate your yearly savings below.
          </p>
        </div>
      </section>

      <PricingAndCalculatorBridge />
    </>
  );
}
