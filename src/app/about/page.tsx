import type { Metadata } from 'next';
import TrustAndAbout from '@/components/sections/TrustAndAbout';
import OperationsAndReports from '@/components/sections/OperationsAndReports';
import ReviewsGuidesFaq from '@/components/sections/ReviewsGuidesFaq';
import { TeamAndSegmentsBridge } from '@/components/sections/RouteSectionBridges';

export const metadata: Metadata = {
  title: 'About Us, Workflow & FAQ | FincountGlobal',
  description:
    'India-based accounting and back-office team supporting CPA firms and growing businesses with checklists, senior review, and sample reports.',
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#38BDF8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
            Who We Are &amp; How We Work
          </span>
          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Checklist-driven accounting operations built for CPA firms and growing businesses.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C1C1C]/75">
            Explore our onboarding roadmap, security pillars, sample report outputs, comparison matrix, guides, and FAQs.
          </p>
        </div>
      </section>

      <TrustAndAbout />
      <OperationsAndReports />
      <TeamAndSegmentsBridge />
      <ReviewsGuidesFaq />
    </>
  );
}
