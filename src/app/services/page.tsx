import type { Metadata } from 'next';
import ServicesSection from '@/components/sections/ServicesSection';
import { TeamAndSegmentsBridge } from '@/components/sections/RouteSectionBridges';

export const metadata: Metadata = {
  title: 'Services & Dedicated Teams | FincountGlobal',
  description:
    '20 accounting, bookkeeping, tax, payroll, advisory, and white-label services plus dedicated Staff and Senior Accountants from India.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#38BDF8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
            20 Services &amp; Dedicated Seats
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Accounting, tax, payroll, and white-label teams built around your workflow.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C1C1C]/75">
            Select a single service line or deploy dedicated Staff and Senior Accountants working directly inside your cloud software.
          </p>
        </div>
      </section>

      <ServicesSection />
      <TeamAndSegmentsBridge />
    </>
  );
}
