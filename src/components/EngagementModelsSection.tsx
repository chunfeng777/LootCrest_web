import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, FileCheck2 } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/siteData';
import { SpotlightCard } from './SpotlightCard';

export const EngagementModelsSection: React.FC = () => {
  return (
    <section id="engagement" className="relative py-24 lg:py-32">
      {/* Subtle section divider glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C27A]/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E6C27A]">
            Commercial Structure
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Transparent{' '}
            <span className="font-serif italic font-semibold text-gold-gradient">
              Engagement Models
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Every partnership with LootCrest LLC is governed by a formal Master Services Agreement
            (MSA), clear deliverable milestones, and executive KPI reporting.
          </p>
        </div>

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model, index) => (
            <motion.div
              key={model.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <SpotlightCard
                className={`h-full p-8 ${
                  model.highlighted
                    ? 'border-[#E6C27A]/45 bg-gradient-to-b from-[#141726]/95 to-[#090B12]/95 shadow-[0_0_50px_rgba(230,194,122,0.14)]'
                    : ''
                }`}
              >
                <div className="flex h-full flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                          model.highlighted
                            ? 'bg-gradient-to-r from-[#E6C27A] to-[#C69742] text-[#07080D]'
                            : 'border border-white/15 bg-white/[0.04] text-[#E6C27A]'
                        }`}
                      >
                        {model.badge}
                      </span>
                      <FileCheck2 className="h-4 w-4 text-slate-400" />
                    </div>

                    <h3 className="mt-6 font-display text-2xl font-bold text-white">
                      {model.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C27A]/90">
                      {model.billingType}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      {model.description}
                    </p>

                    <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-slate-300">
                      <span className="font-semibold text-white">Ideal for: </span>
                      {model.idealFor}
                    </div>

                    <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                      {model.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-200">
                          <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E6C27A]/20 text-[#E6C27A]">
                            <Check className="h-3 w-3" />
                          </span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href="#contact"
                    className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-300 ${
                      model.highlighted
                        ? 'btn-shimmer relative overflow-hidden bg-gradient-to-r from-[#E6C27A] via-[#F3D693] to-[#C69742] text-[#07080D] hover:scale-[1.02]'
                        : 'border border-white/15 bg-white/[0.04] text-white hover:border-[#E6C27A]/50 hover:bg-white/[0.08]'
                    }`}
                  >
                    <span>Request Proposal</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
