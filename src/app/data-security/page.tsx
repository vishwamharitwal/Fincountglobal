import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, FileCheck2, Lock, Server, ShieldCheck, UserCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Data Security & Governance | FincountGlobal',
  description:
    'Work inside your own firm server/VDI perimeter or on our NDA-backed, role-restricted accounting infrastructure with full audit trails.',
};

const SECURITY_CONTROLS = [
  {
    icon: UserCheck,
    title: 'Named Logins & Restricted File Access',
    detail:
      'Individual named logins (never shared passwords) so staff access only their assigned client ledgers, bank feeds, and tax folders.',
  },
  {
    icon: Lock,
    title: 'Signed NDA & Strict Non-Solicitation',
    detail:
      'Mandatory team NDAs, non-solicitation agreements, controlled file sharing, no local downloads to personal devices, and zero direct client contact.',
  },
  {
    icon: FileCheck2,
    title: 'Two-Level Review & Audit Trail',
    detail:
      'Documented workpapers, query logs, and senior sign-off before delivery so every adjustment stays traceable for partner or audit review.',
  },
  {
    icon: ShieldCheck,
    title: 'Firm Onboarding & Vendor Review Ready',
    detail:
      'Clear security documentation, rapid access-revocation steps, and scope sign-offs ready for CPA vendor reviews and pilot onboarding.',
  },
];

export default function DataSecurityPage() {
  return (
    <>
      <section className="bg-[#F8FAFC] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-5xl">
            Work inside your own security perimeter—or rely on ours.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#1C1C1C]/75">
            Every engagement follows strict confidentiality, access isolation, and documented review trails built for CPA and enterprise expectations.
          </p>
        </div>
      </section>

      <section className="border-t border-[#1C1C1C]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* 2 Environment Modes */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-[#1C1C1C] bg-[#F8FAFC] p-7 sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#1C1C1C] text-[#38BDF8]">
                <Server className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-[#1C1C1C]">
                Your System, Your Perimeter
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#1C1C1C]/75">
                Provide remote or VDI access to your firm&apos;s server, VPN, or cloud desktop. All ledgers, source PDFs, and tax files remain strictly inside your environment without leaving your network.
              </p>
            </div>

            <div className="rounded-3xl bg-[#1C1C1C] p-7 text-white shadow-[0_20px_50px_-24px_rgba(28,28,28,0.45)] sm:p-8">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#38BDF8] text-[#1C1C1C]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-white">
                Our Secured Infrastructure
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                No VDI setup needed? Our team operates on dedicated, access-controlled workstations governed by NDAs, encrypted file sharing, restricted downloads, and session activity monitoring.
              </p>
            </div>
          </div>

          {/* 4 Governance Controls */}
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {SECURITY_CONTROLS.map(control => {
              const Icon = control.icon;
              return (
                <div
                  key={control.title}
                  className="rounded-2xl border border-[#1C1C1C]/12 bg-[#F8FAFC] p-6 transition-colors hover:border-[#38BDF8] hover:bg-white"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#1C1C1C] ring-1 ring-[#1C1C1C]/15">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#1C1C1C]">{control.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/75">{control.detail}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#1C1C1C] px-6 py-8 text-white sm:flex-row sm:items-center sm:px-10">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                Need our security checklist or NDA before a pilot?
              </h2>
              <p className="mt-1.5 text-sm text-white/80">
                Request our onboarding security brief or schedule a call with our operations lead.
              </p>
            </div>
            <Link
              href={`/contact?intent=${encodeURIComponent('Schedule a call')}&message=${encodeURIComponent('Please share your Data Security checklist / NDA details.')}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#38BDF8] px-6 py-3 text-sm font-semibold text-[#1C1C1C] transition-colors hover:bg-white"
            >
              <span>Request Security Brief</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
