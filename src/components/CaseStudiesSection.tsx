import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, X, CheckCircle2 } from 'lucide-react';
import { CASE_STUDIES, CaseStudy } from '../data/siteData';
import { SpotlightCard } from './SpotlightCard';

export const CaseStudiesSection: React.FC = () => {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  return (
    <section id="work" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E6C27A]">
              Representative Impact
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Selected{' '}
              <span className="font-serif italic font-semibold text-gold-gradient">
                Case Highlights
              </span>
            </h2>
            <p className="mt-4 text-base text-slate-300">
              How our integrated consulting, performance marketing, and experiential event practices
              deliver measurable commercial acceleration.
            </p>
          </div>
          <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
            Click any engagement to inspect full breakdown
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <SpotlightCard
                onClick={() => setSelectedCase(study)}
                className="h-full cursor-pointer overflow-hidden"
              >
                {/* Abstract Luxury Visual Header */}
                <div
                  className={`relative flex h-48 flex-col justify-between overflow-hidden bg-gradient-to-br ${study.gradient} p-7`}
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full border border-white/10 bg-white/[0.04] blur-2xl" />
                  <div className="flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-200 backdrop-blur-md">
                      {study.industry}
                    </span>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/30 text-white transition-transform duration-300 group-hover:rotate-45 group-hover:border-[#E6C27A]">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div>
                    <div className="font-display text-4xl font-bold text-white sm:text-5xl">
                      {study.metric}
                    </div>
                    <div className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFF5D6]/90">
                      {study.metricLabel}
                    </div>
                  </div>
                </div>

                {/* Body */}
                <div className="p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C27A]">
                    {study.clientType}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-white group-hover:text-[#FFF5D6] transition-colors">
                    {study.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{study.summary}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {study.servicesUsed.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] font-medium text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCase(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E6C27A]/30 bg-[#0B0D16] p-7 shadow-2xl sm:p-9"
            >
              <button
                type="button"
                onClick={() => setSelectedCase(null)}
                aria-label="Close case study details"
                className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-slate-300 hover:border-[#E6C27A] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C27A]">
                {selectedCase.clientType} · {selectedCase.industry}
              </p>
              <h3 className="mt-2 pr-8 font-display text-2xl font-bold text-white sm:text-3xl">
                {selectedCase.title}
              </h3>

              <div className="mt-6 flex items-baseline gap-4 rounded-2xl border border-[#E6C27A]/25 bg-[#E6C27A]/10 px-6 py-4">
                <span className="font-display text-4xl font-bold text-gold-gradient">
                  {selectedCase.metric}
                </span>
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-[#FFF5D6]">
                  {selectedCase.metricLabel}
                </span>
              </div>

              <div className="mt-7 space-y-6">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    The Challenge
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {selectedCase.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    LootCrest Execution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {selectedCase.solution}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                    Verified Outcomes
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {selectedCase.outcomes.map((outcome) => (
                      <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E6C27A]" />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                <div className="flex flex-wrap gap-2">
                  {selectedCase.servicesUsed.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href="#contact"
                  onClick={() => setSelectedCase(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E6C27A] to-[#C69742] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#07080D]"
                >
                  <span>Discuss Similar Scope</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
