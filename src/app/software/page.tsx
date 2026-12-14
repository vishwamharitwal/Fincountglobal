import type { Metadata } from 'next';
import { SoftwareSectionBridge } from '@/components/sections/RouteSectionBridges';

export const metadata: Metadata = {
  title: 'Software & Automation Tools | FincountGlobal',
  description:
    'Proprietary accounting automation tools built by FincountGlobal for reconciliation, close tracking, and audit workpaper preparation.',
};

export default function SoftwarePage() {
  return (
    <>
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#38BDF8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
            In-House Accounting Software
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Purpose-built utilities that speed up reconciliations and month-end close.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C1C1C]/75">
            Alongside QuickBooks, Xero, Zoho Books, and NetSuite, our team leverages internal tools to cut review cycles.
          </p>
        </div>
      </section>

      <SoftwareSectionBridge />
    </>
  );
}
