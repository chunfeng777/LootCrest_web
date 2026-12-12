import React from 'react';
import { motion } from 'framer-motion';
import { Building, CheckCircle2, ArrowRight, TrendingUp } from 'lucide-react';
import { INDUSTRIES, PRACTICE_AREAS } from '../data/siteData';
import { AppLink } from '../router/RouterContext';

export const IndustriesPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
            Sector Experience
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B132B] sm:text-6xl">
            Industries{' '}
            <span className="font-serif italic font-semibold text-bronze-gradient">We Serve</span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            LootCrest LLC serves established and growth-stage commercial organizations across five
            core B2B and modern retail sectors, tailoring our consulting, marketing, and event
            playbooks to each industry&apos;s buying cycle.
          </p>
        </div>

        <div className="mt-14 space-y-6">
          {INDUSTRIES.map((sector, idx) => (
            <motion.div
              key={sector.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="editorial-card rounded-3xl p-7 sm:p-9"
            >
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B132B] text-[#E6C27A]">
                    <Building className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-[#0B132B]">
                    {sector.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{sector.detail}</p>
                  <div className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#F2EFE9] px-4 py-2.5 text-xs font-semibold text-[#0B132B]">
                    <TrendingUp className="h-4 w-4 text-[#B88635]" />
                    <span>{sector.representativeResult}</span>
                  </div>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Common Commercial Challenges
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    {sector.typicalChallenges.map((c) => (
                      <li key={c} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B88635]" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between lg:col-span-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                      Recommended Practices
                    </p>
                    <div className="mt-3 flex flex-col gap-2">
                      {sector.recommendedPractices.map((title) => {
                        const match = PRACTICE_AREAS.find((p) => p.title === title);
                        return (
                          <AppLink
                            key={title}
                            to={match ? `/practices/${match.id}` : '/practices'}
                            className="rounded-xl border border-[#0B132B]/12 bg-white px-3.5 py-2 text-xs font-semibold text-[#0B132B] transition-colors hover:border-[#B88635] hover:text-[#9A6C22]"
                          >
                            {title} →
                          </AppLink>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 text-center">
          <AppLink
            to="/contact"
            className="btn-shimmer relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#0B132B] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#162244]"
          >
            <span>Discuss Your Industry Requirements</span>
            <ArrowRight className="h-4 w-4 text-[#E6C27A]" />
          </AppLink>
        </div>
      </div>
    </div>
  );
};
