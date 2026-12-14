'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, ChevronDown, ChevronLeft, ChevronRight, Quote, Check } from 'lucide-react';
import { CLIENT_REVIEWS, FAQS, GUIDES } from '@/data/fincount';

export default function ReviewsGuidesFaq() {
  const [reviewIndex, setReviewIndex] = useState(0);
  const [openGuideIndex, setOpenGuideIndex] = useState<number | null>(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const activeReview = CLIENT_REVIEWS[reviewIndex];

  const prevReview = () =>
    setReviewIndex(idx => (idx - 1 + CLIENT_REVIEWS.length) % CLIENT_REVIEWS.length);
  const nextReview = () =>
    setReviewIndex(idx => (idx + 1) % CLIENT_REVIEWS.length);

  return (
    <>
      {/* 17. Client Reviews */}
      <section className="border-t border-[#1C1C1C]/10 bg-[#F4F6F8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              What partner firms say about working with us.
            </h2>
          </div>

          <div className="mt-8 rounded-2xl border border-[#1C1C1C] bg-white p-6 shadow-[0_14px_34px_-22px_rgba(28,28,28,0.14)] sm:p-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={reviewIndex}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.22 }}
              >
                <Quote className="h-8 w-8 text-[#38BDF8]" aria-hidden="true" />
                <blockquote className="mt-5 max-w-[65ch] text-xl font-medium leading-relaxed text-[#1C1C1C] sm:text-2xl">
                  &ldquo;{activeReview.quote}&rdquo;
                </blockquote>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#1C1C1C]/10 pt-5">
                  <div>
                    <p className="text-sm font-bold text-[#1C1C1C]">{activeReview.author}</p>
                    <p className="text-xs font-medium text-[#1C1C1C]/65">{activeReview.firm}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={prevReview}
                      aria-label="Previous review"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1C1C1C]/20 bg-[#F4F6F8] text-[#1C1C1C] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <div className="flex items-center gap-2">
                      {CLIENT_REVIEWS.map((item, idx) => (
                        <button
                          key={item.author}
                          type="button"
                          onClick={() => setReviewIndex(idx)}
                          aria-label={`Show review ${idx + 1}`}
                          className={`h-2.5 cursor-pointer rounded-full transition-all ${idx === reviewIndex ? 'w-7 bg-[#38BDF8]' : 'w-2.5 bg-[#1C1C1C]/20'
                            }`}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={nextReview}
                      aria-label="Next review"
                      className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#1C1C1C]/20 bg-[#F4F6F8] text-[#1C1C1C] transition-colors hover:border-[#38BDF8] hover:bg-[#38BDF8]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 18. Guides & Insights (4 Short Articles) */}
      <section id="guides" className="border-t border-[#1C1C1C]/10 bg-[#1C1C1C]/[0.06] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Practical playbooks for CPA partners and finance teams.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {GUIDES.map((guide, idx) => {
              const isOpen = openGuideIndex === idx;
              return (
                <article
                  key={guide.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#38BDF8]/20 bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span className="rounded-full bg-[#38BDF8]/20 px-3 py-1 text-[#1C1C1C]">
                        {guide.tag}
                      </span>
                      <span className="text-[#1C1C1C]/65">{guide.readTime}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-[#1C1C1C]">{guide.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#1C1C1C]/75">{guide.summary}</p>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => setOpenGuideIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#1C1C1C] underline decoration-[#38BDF8] decoration-2 underline-offset-4 hover:opacity-80"
                    >
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{isOpen ? 'Hide key takeaways' : 'Read key takeaways'}</span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mt-3 space-y-2 overflow-hidden border-t border-[#1C1C1C]/10 pt-3"
                        >
                          {guide.takeaways.map(point => (
                            <li key={point} className="flex items-start gap-2 text-sm text-[#1C1C1C]/85">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#1C1C1C]" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 19. FAQ Section (8 Questions) */}
      <section id="faq" className="border-t border-[#1C1C1C]/10 bg-[#F4F6F8] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-[#1C1C1C] sm:text-4xl">
              Frequently asked questions.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#1C1C1C]/10 rounded-2xl border border-[#1C1C1C]/12 bg-white">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-base font-bold text-[#1C1C1C]">{faq.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#1C1C1C] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''
                        }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm leading-relaxed text-[#1C1C1C]/75">{faq.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
