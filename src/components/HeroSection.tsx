import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  CheckCircle2,
  Clock,
  Target,
  FileCheck2,
} from 'lucide-react';
import { MARQUEE_ITEMS, PRACTICE_AREAS } from '../data/siteData';
import { LootCrestLogo } from './LootCrestLogo';
import { AppLink } from '../router/RouterContext';

const STATS = [
  { value: '$140M+', label: 'Client Commercial Pipeline Influenced' },
  { value: '60+', label: 'B2B & Enterprise Engagements' },
  { value: '98%', label: 'Client Retention Across Retainers' },
  { value: '4', label: 'Integrated B2B Practice Areas' },
];

export const HeroSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentPractice = PRACTICE_AREAS[activeIdx];

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#0B132B]/12 bg-white/85 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0B132B] shadow-sm"
            >
              <span className="h-2 w-2 rounded-full bg-[#B88635]" />
              <span>Wyoming-Registered B2B Advisory &amp; Marketing Firm</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
              className="mt-7 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#0B132B] sm:text-6xl lg:text-[4.1rem]"
            >
              Commercial Consulting,{' '}
              <span className="font-serif italic font-semibold text-bronze-gradient">
                Digital Marketing
              </span>{' '}
              &amp; Corporate Events.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              <strong className="font-semibold text-[#0B132B]">LootCrest LLC</strong> partners with
              growth-stage and enterprise organizations to deliver go-to-market consulting,
              performance lead generation, turnkey corporate events, and executive brand
              communications.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <AppLink
                to="/contact"
                className="btn-shimmer relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-[#0B132B] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(11,19,43,0.45)] transition-all duration-300 hover:bg-[#162244] hover:scale-[1.02]"
              >
                <span>Request a Proposal</span>
                <ArrowRight className="h-4 w-4 text-[#E6C27A]" />
              </AppLink>

              <AppLink
                to="/practices"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B132B]/18 bg-white/80 px-7 py-3.5 text-sm font-semibold text-[#0B132B] backdrop-blur-sm transition-all duration-300 hover:border-[#B88635] hover:bg-white"
              >
                <span>Explore 4 Practices</span>
              </AppLink>
            </motion.div>

            {/* Concrete Corporate Credentials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.75, delay: 0.35 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#0B132B]/10 pt-6 text-xs font-medium text-slate-600"
            >
              <span className="inline-flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#B88635]" />
                Casper, Wyoming Headquarters
              </span>
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#0B132B]" />
                MSA / SOW Enterprise Contracting
              </span>
              <span className="inline-flex items-center gap-2">
                <FileCheck2 className="h-4 w-4 text-[#B88635]" />
                Transparent Milestone &amp; Retainer Billing
              </span>
            </motion.div>
          </div>

          {/* Right High-Contrast Executive Navy Practice Explorer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.18 }}
            className="lg:col-span-5"
          >
            <div className="navy-card relative overflow-hidden rounded-3xl p-7 text-white">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#9A6C22] via-[#E6C27A] to-[#9A6C22]" />

              <div className="flex items-center justify-between border-b border-white/10 pb-5">
                <LootCrestLogo
                  size="sm"
                  variant="dark"
                  showWordmark
                  showTagline={false}
                  animated={false}
                />
                <span className="rounded-full border border-[#E6C27A]/35 bg-[#E6C27A]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F2D492]">
                  Practice Brief
                </span>
              </div>

              {/* Interactive 4-Practice Switcher Tabs */}
              <div className="mt-5 grid grid-cols-4 gap-1.5 rounded-xl bg-white/[0.05] p-1">
                {PRACTICE_AREAS.map((area, idx) => {
                  const active = idx === activeIdx;
                  const shortLabels: Record<string, string> = {
                    'business-consulting': 'Consulting',
                    'digital-marketing': 'Marketing',
                    'corporate-events': 'Events',
                    'brand-communications': 'Brand',
                  };
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`relative rounded-lg py-2 text-[11px] font-semibold transition-colors ${
                        active ? 'text-[#0B132B]' : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroPracticeTab"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#E6C27A] to-[#F2D492]"
                        />
                      )}
                      <span className="relative z-10">{shortLabels[area.id] ?? area.tag}</span>
                    </button>
                  );
                })}
              </div>

              {/* Animated Practice Preview */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPractice.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.24 }}
                  className="mt-6"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6C27A]">
                    {currentPractice.tag}
                  </p>
                  <h2 className="mt-1.5 font-display text-xl font-bold text-white">
                    {currentPractice.title}
                  </h2>

                  <ul className="mt-4 space-y-2.5 border-t border-white/10 pt-4">
                    {currentPractice.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs text-slate-200">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E6C27A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-4">
                    <div className="rounded-xl bg-white/[0.04] p-3">
                      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-400">
                        <Clock className="h-3 w-3 text-[#E6C27A]" />
                        <span>Typical Scope</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-white">
                        {currentPractice.typicalTimeline}
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/[0.04] p-3">
                      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-slate-400">
                        <Target className="h-3 w-3 text-[#E6C27A]" />
                        <span>Primary KPI</span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-white">
                        {currentPractice.primaryKPI}
                      </p>
                    </div>
                  </div>

                  <AppLink
                    to={`/practices/${currentPractice.id}`}
                    className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#E6C27A]/35 bg-[#E6C27A]/10 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F2D492] transition-colors hover:bg-[#E6C27A] hover:text-[#0B132B]"
                  >
                    <span>Open Full Practice Page</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </AppLink>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* High-Trust Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="editorial-card mt-20 grid grid-cols-2 gap-6 rounded-3xl p-7 sm:grid-cols-4 lg:p-9"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="border-l-2 border-[#C99A49]/45 pl-4">
              <div className="font-display text-3xl font-bold text-[#0B132B] sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Subtle Editorial Marquee */}
      <div className="mt-16 border-y border-[#0B132B]/10 bg-[#F2EFE9]/75 py-4">
        <div className="overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-10 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em] text-[#0B132B]/80"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#B88635]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
