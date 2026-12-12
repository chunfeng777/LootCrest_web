import React from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, FileCheck2 } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/siteData';
import { SpotlightCard } from './SpotlightCard';
import { AppLink } from '../router/RouterContext';

export const EngagementModelsSection: React.FC = () => {
  return (
    <section id="engagement" className="relative py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
            Commercial Structure
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B132B] sm:text-6xl">
            Transparent{' '}
            <span className="font-serif italic font-semibold text-bronze-gradient">
              Engagement Models
            </span>
          </h1>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Every engagement with LootCrest LLC is governed by a formal Master Services Agreement
            (MSA), Statement of Work (SOW), and standard corporate ACH/wire invoicing.
          </p>
        </div>

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {ENGAGEMENT_MODELS.map((model, index) => {
            const isHighlighted = Boolean(model.highlighted);
            return (
              <motion.div
                key={model.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
              >
                <SpotlightCard variant={isHighlighted ? 'dark' : 'light'} className="h-full p-8">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] ${
                            isHighlighted
                              ? 'bg-gradient-to-r from-[#E6C27A] to-[#C99A49] text-[#0B132B]'
                              : 'border border-[#0B132B]/15 bg-[#F2EFE9] text-[#0B132B]'
                          }`}
                        >
                          {model.badge}
                        </span>
                        <FileCheck2
                          className={`h-4 w-4 ${isHighlighted ? 'text-[#E6C27A]' : 'text-slate-400'}`}
                        />
                      </div>

                      <h2
                        className={`mt-6 font-display text-2xl font-bold ${
                          isHighlighted ? 'text-white' : 'text-[#0B132B]'
                        }`}
                      >
                        {model.title}
                      </h2>
                      <p
                        className={`mt-1.5 text-xs font-semibold uppercase tracking-[0.14em] ${
                          isHighlighted ? 'text-[#E6C27A]' : 'text-[#B88635]'
                        }`}
                      >
                        {model.billingType}
                      </p>

                      <p
                        className={`mt-4 text-sm leading-relaxed ${
                          isHighlighted ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {model.description}
                      </p>

                      <div
                        className={`mt-5 rounded-xl px-4 py-3 text-xs ${
                          isHighlighted
                            ? 'border border-white/10 bg-white/[0.05] text-slate-200'
                            : 'border border-[#0B132B]/10 bg-[#F4F1EA] text-slate-700'
                        }`}
                      >
                        <span
                          className={`font-semibold ${isHighlighted ? 'text-white' : 'text-[#0B132B]'}`}
                        >
                          Ideal for:{' '}
                        </span>
                        {model.idealFor}
                      </div>

                      <ul
                        className={`mt-6 space-y-3 border-t pt-6 ${
                          isHighlighted ? 'border-white/10' : 'border-[#0B132B]/10'
                        }`}
                      >
                        {model.features.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-start gap-2.5 text-sm ${
                              isHighlighted ? 'text-slate-200' : 'text-[#0B132B]'
                            }`}
                          >
                            <span
                              className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                                isHighlighted
                                  ? 'bg-[#E6C27A]/20 text-[#E6C27A]'
                                  : 'bg-[#0B132B] text-[#E6C27A]'
                              }`}
                            >
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <AppLink
                      to="/contact"
                      className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-all duration-300 ${
                        isHighlighted
                          ? 'btn-shimmer relative overflow-hidden bg-gradient-to-r from-[#E6C27A] to-[#C99A49] text-[#0B132B] hover:scale-[1.02]'
                          : 'bg-[#0B132B] text-white hover:bg-[#162244]'
                      }`}
                    >
                      <span>Request Proposal</span>
                      <ArrowRight className="h-4 w-4" />
                    </AppLink>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
