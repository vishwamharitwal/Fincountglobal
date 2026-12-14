import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import HeroSection from '@/components/sections/HeroSection';
import TrustAndAbout from '@/components/sections/TrustAndAbout';
import HomeServicesBento from '@/components/sections/HomeServicesBento';
import ReviewsGuidesFaq from '@/components/sections/ReviewsGuidesFaq';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TrustAndAbout />
      <HomeServicesBento />
      <ReviewsGuidesFaq />

      <section className="border-t border-[#1C1C1C]/10 bg-[#1C1C1C] py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Explore pricing, software tools, or request a custom white-label quote.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#38BDF8] hover:text-[#38BDF8]"
            >
              <span>View Pricing</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-white"
            >
              <span>Talk to Us</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
