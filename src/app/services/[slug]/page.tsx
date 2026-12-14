import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, PhoneCall } from 'lucide-react';
import { SERVICES } from '@/data/fincount';

export function generateStaticParams() {
  return SERVICES.map(service => ({ slug: service.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find(s => s.id === slug);
  if (!service) {
    return { title: 'Service Not Found | FincountGlobal' };
  }
  return {
    title: `${service.title} | FincountGlobal`,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find(s => s.id === slug);

  if (!service) {
    notFound();
  }

  const related = SERVICES.filter(s => s.category === service.category && s.id !== service.id);

  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1C1C]/75 transition-colors hover:text-[#1C1C1C]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to all 20 services</span>
        </Link>

        <div className="mt-8 rounded-3xl border border-[#1C1C1C]/12 bg-white p-8 shadow-[0_20px_50px_-28px_rgba(28,28,28,0.22)] sm:p-10">
          <span className="inline-block rounded-full bg-[#38BDF8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1C1C1C]">
            {service.category}
          </span>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
            {service.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C1C1C]/78">
            {service.summary}
          </p>

          <div className="mt-8 rounded-2xl border border-[#1C1C1C]/10 bg-[#F8FAFC]/60 p-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#1C1C1C]">
              Key Deliverables Included
            </h2>
            <ul className="mt-4 space-y-3">
              {service.bullets.map(bullet => (
                <li key={bullet} className="flex items-start gap-3 text-sm font-medium text-[#1C1C1C]/88">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#38BDF8] text-[#1C1C1C]">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/contact?intent=${encodeURIComponent('Get a quote')}&service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-white"
            >
              <span>Get a Quote for {service.title}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={`/contact?intent=${encodeURIComponent('Schedule a call')}&service=${encodeURIComponent(service.title)}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#1C1C1C]/20 bg-white px-6 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:border-[#1C1C1C]"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Schedule a Call</span>
            </Link>
          </div>
        </div>

        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-lg font-bold text-[#1C1C1C]">More in {service.category}</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map(item => (
                <Link
                  key={item.id}
                  href={`/services/${item.id}`}
                  className="rounded-2xl border border-[#1C1C1C]/10 bg-white p-5 transition-colors hover:border-[#38BDF8]"
                >
                  <h3 className="text-base font-bold text-[#1C1C1C]">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#1C1C1C]/72">{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
