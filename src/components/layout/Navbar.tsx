'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { SERVICE_TABS, SERVICES } from '@/data/fincount';

const TOP_LINKS = [
  { label: 'Hire a Team', href: '/services#hire-team' },
  { label: 'Industries', href: '/industries' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Software', href: '/software' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

const WHY_US_LINKS = [
  {
    label: 'Why FincountGlobal',
    href: '/why-us',
    note: 'Flexible sales figure handling, 2-tier review & overnight delivery',
  },
  {
    label: 'Data Security & Governance',
    href: '/data-security',
    note: 'Work in your VDI perimeter or on our NDA-backed workstations',
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [whyUsOpen, setWhyUsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const whyUsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (whyUsRef.current && !whyUsRef.current.contains(e.target as Node)) {
        setWhyUsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesOpen(false);
        setWhyUsOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onClickOutside);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#1C1C1C]/10 bg-[#F8FAFC]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="text-lg font-bold tracking-tight text-[#1C1C1C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C1C]"
        >
          FincountGlobal
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-4 lg:flex xl:gap-6" aria-label="Primary navigation">
          <Link
            href="/"
            className={`whitespace-nowrap text-sm font-medium transition-colors ${
              pathname === '/'
                ? 'font-semibold text-[#1C1C1C] underline decoration-[#38BDF8] decoration-2 underline-offset-4'
                : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]'
            }`}
          >
            Home
          </Link>

          {/* Services Mega-Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setServicesOpen(prev => !prev);
                setWhyUsOpen(false);
              }}
              aria-expanded={servicesOpen}
              className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-sm font-semibold transition-colors ${
                pathname.startsWith('/services') || servicesOpen
                  ? 'text-[#1C1C1C]'
                  : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full mt-3 w-[min(92vw,860px)] -translate-x-1/2 rounded-2xl border border-[#1C1C1C]/15 bg-white p-6 shadow-[0_24px_48px_-16px_rgba(28,28,28,0.22)]"
                >
                  <div className="mb-4 flex items-center justify-between border-b border-[#1C1C1C]/10 pb-3">
                    <div>
                      <p className="text-sm font-bold text-[#1C1C1C]">All 20 Accounting &amp; Back-Office Services</p>
                      <p className="text-xs text-[#1C1C1C]/65">Select any service to open its dedicated page</p>
                    </div>
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#38BDF8] px-4 py-1.5 text-xs font-semibold text-[#1C1C1C] transition-colors hover:bg-[#1C1C1C] hover:text-white"
                    >
                      <span>View All Services</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {SERVICE_TABS.map(category => {
                      const items = SERVICES.filter(s => s.category === category);
                      return (
                        <div key={category}>
                          <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#1C1C1C]">
                            {category}
                          </p>
                          <ul className="space-y-1.5">
                            {items.map(service => (
                              <li key={service.id}>
                                <Link
                                  href={`/services/${service.id}`}
                                  onClick={() => setServicesOpen(false)}
                                  className="block rounded-lg px-2 py-1 text-xs font-medium text-[#1C1C1C]/78 transition-colors hover:bg-[#F8FAFC] hover:text-[#1C1C1C]"
                                >
                                  {service.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Why Us Dropdown */}
          <div ref={whyUsRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setWhyUsOpen(prev => !prev);
                setServicesOpen(false);
              }}
              aria-expanded={whyUsOpen}
              className={`inline-flex cursor-pointer items-center gap-1 whitespace-nowrap text-sm font-semibold transition-colors ${
                pathname === '/why-us' || pathname === '/data-security' || whyUsOpen
                  ? 'text-[#1C1C1C]'
                  : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]'
              }`}
            >
              <span>Why Us</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${whyUsOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {whyUsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  className="absolute left-0 top-full z-50 mt-3 w-80 rounded-2xl border border-[#1C1C1C]/12 bg-white p-3 shadow-[0_24px_60px_-20px_rgba(28,28,28,0.28)]"
                >
                  <div className="space-y-1">
                    {WHY_US_LINKS.map(item => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setWhyUsOpen(false)}
                        className="block rounded-xl p-3 transition-colors hover:bg-[#F8FAFC]"
                      >
                        <p className="text-sm font-bold text-[#1C1C1C]">{item.label}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#1C1C1C]/70">{item.note}</p>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {TOP_LINKS.map(link => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap text-sm font-medium transition-colors ${
                  active ? 'font-semibold text-[#1C1C1C] underline decoration-[#38BDF8] decoration-2 underline-offset-4' : 'text-[#1C1C1C]/75 hover:text-[#1C1C1C]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href="/contact"
            className="hidden cursor-pointer rounded-full bg-[#38BDF8] px-5 py-2 text-sm font-semibold text-[#1C1C1C] transition-colors duration-200 hover:bg-[#1C1C1C] hover:text-white sm:inline-flex"
          >
            Talk to Us
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(prev => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#1C1C1C]/20 bg-white text-[#1C1C1C] transition-colors hover:border-[#1C1C1C] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#1C1C1C]/10 bg-white lg:hidden"
          >
            <div className="mx-auto max-w-7xl space-y-3 px-4 py-4 sm:px-6">
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className="block rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#1C1C1C]"
              >
                Services (All 20)
              </Link>
              <div className="grid grid-cols-2 gap-2">
                {WHY_US_LINKS.map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl bg-[#F8FAFC] px-3.5 py-2.5 text-sm font-semibold text-[#1C1C1C]"
                  >
                    {item.label}
                  </Link>
                ))}
                {TOP_LINKS.map(link => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#1C1C1C] hover:bg-[#F8FAFC]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#38BDF8] px-4 py-2.5 text-sm font-semibold text-[#1C1C1C]"
              >
                Request Custom Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
