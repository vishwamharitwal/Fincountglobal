'use client';

import Link from 'next/link';
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import SpotlightCard from '@/components/ui/SpotlightCard';
import { SOFTWARE_PRODUCTS } from '@/data/fincount';

interface SoftwareSectionProps {
  onRequestDemo: (softwareName: string) => void;
}

export default function SoftwareSection({ onRequestDemo }: SoftwareSectionProps) {
  return (
    <section id="software" className="border-t border-[#1C1C1C]/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
            In-house tools built to speed up accounting workflows.
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SOFTWARE_PRODUCTS.map(tool => {
            const isExternal = tool.liveUrl.startsWith('http');
            return (
              <SpotlightCard
                key={tool.id}
                theme="light"
                spotlightColor="#1C1C1C"
                intensity={0.14}
                borderGlow={0.45}
                className="flex flex-col justify-between rounded-2xl border border-[#1C1C1C]/12 bg-[#1C1C1C]/[0.06] p-6"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#38BDF8] px-3 py-1 text-xs font-semibold text-[#1C1C1C]">
                    {tool.badge}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-[#1C1C1C]">{tool.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/74">{tool.summary}</p>

                  <ul className="mt-5 space-y-2 border-t border-[#1C1C1C]/10 pt-4">
                    {tool.highlights.map(item => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#1C1C1C]/85">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#1C1C1C]/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onRequestDemo(tool.name)}
                    className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#38BDF8] px-4 py-2.5 text-xs font-semibold text-[#1C1C1C] transition-colors duration-200 hover:bg-[#1C1C1C] hover:text-white"
                  >
                    <span>Request Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  {isExternal ? (
                    <a
                      href={tool.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#1C1C1C]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1C1C] transition-colors hover:border-[#1C1C1C]"
                    >
                      <span>Open App</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link
                      href={tool.liveUrl}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#1C1C1C]/20 bg-white px-4 py-2.5 text-xs font-semibold text-[#1C1C1C] transition-colors hover:border-[#1C1C1C]"
                    >
                      <span>Request Access</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </SpotlightCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
