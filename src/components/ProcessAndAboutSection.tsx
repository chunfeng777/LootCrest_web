import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Building2, ShieldCheck, Award, Layers } from 'lucide-react';
import { PROCESS_STEPS, FAQ_ITEMS, COMPANY_INFO } from '../data/siteData';

export const ProcessAndAboutSection: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* 4-Step Process Section */}
      <section id="process" className="relative py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C27A]/30 to-transparent" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E6C27A]">
              How We Operate
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Engineered for{' '}
              <span className="font-serif italic font-semibold text-gold-gradient">
                Clarity &amp; Velocity
              </span>
            </h2>
          </div>

          <div className="relative mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Horizontal connecting golden line on desktop */}
            <div className="pointer-events-none absolute left-12 right-12 top-11 hidden h-px bg-gradient-to-r from-[#E6C27A]/10 via-[#E6C27A]/50 to-[#E6C27A]/10 lg:block" />

            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel relative rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E6C27A]/40 bg-[#07080D] font-display text-sm font-bold text-[#E6C27A] shadow-[0_0_20px_rgba(230,194,122,0.2)]">
                    {item.step}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-slate-300">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About LootCrest LLC & FAQ Section */}
      <section id="about" className="relative py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12">
            {/* Left Corporate Story */}
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E6C27A]">
                About {COMPANY_INFO.legalName}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Built to Unlock Commercial Value at the{' '}
                <span className="font-serif italic font-semibold text-gold-gradient">
                  Crest of Your Market
                </span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-slate-300">
                Founded as a dedicated B2B advisory, digital marketing, and experiential event
                agency, <strong className="text-white">{COMPANY_INFO.legalName}</strong> bridges the
                gap between boardroom strategy and real-world brand execution.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Too many organizations suffer from disconnected vendors—a consultancy that writes
                slides, an agency that buys disconnected ads, and an event team that operates in a
                silo. LootCrest unifies all six growth disciplines under one accountable commercial
                architecture.
              </p>

              {/* Corporate Governance Pillars */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <Building2 className="h-5 w-5 text-[#E6C27A]" />
                  <h3 className="mt-3 font-display text-sm font-bold text-white">
                    U.S. Registered Entity
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    Headquartered at {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <ShieldCheck className="h-5 w-5 text-[#E6C27A]" />
                  <h3 className="mt-3 font-display text-sm font-bold text-white">
                    Enterprise Compliance
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    Standardized MSA/SOW contracting, transparent corporate invoicing, and strict
                    NDA protection.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <Layers className="h-5 w-5 text-[#818CF8]" />
                  <h3 className="mt-3 font-display text-sm font-bold text-white">
                    Senior-Led Delivery
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    Every account is led directly by experienced strategists, media directors, and
                    executive producers.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                  <Award className="h-5 w-5 text-[#38BDF8]" />
                  <h3 className="mt-3 font-display text-sm font-bold text-white">
                    Attribution First
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                    Every marketing dollar and live activation is tied to clear commercial KPIs and
                    executive reporting.
                  </p>
                </div>
              </div>
            </div>

            {/* Right FAQ Accordion */}
            <div className="lg:col-span-6">
              <div className="glass-panel rounded-3xl p-7 sm:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E6C27A]">
                  Frequently Asked Questions
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  Engagement &amp; Corporate Details
                </h3>

                <div className="mt-6 divide-y divide-white/10">
                  {FAQ_ITEMS.map((faq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={faq.question} className="py-4">
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? null : idx)}
                          className="flex w-full items-center justify-between gap-4 text-left"
                        >
                          <span className="font-display text-sm font-semibold text-white sm:text-base">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#E6C27A] transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <p className="pt-3 text-sm leading-relaxed text-slate-300">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
