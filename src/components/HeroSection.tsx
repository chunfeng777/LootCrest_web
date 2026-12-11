import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, TrendingUp, Globe2, Calendar } from 'lucide-react';
import { MARQUEE_ITEMS } from '../data/siteData';
import { LootCrestLogo } from './LootCrestLogo';

const STATS = [
  { value: '$140M+', label: 'Client Pipeline Influenced' },
  { value: '60+', label: 'Enterprise & Growth Brands' },
  { value: '98%', label: 'Client Retention Rate' },
  { value: '6', label: 'Integrated Practice Areas' },
];

export const HeroSection: React.FC = () => {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E6C27A]/30 bg-[#E6C27A]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FFF5D6]"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#E6C27A]" />
              <span>Wyoming-Based Strategic Growth Agency</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1 }}
              className="mt-7 font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]"
            >
              Architecting{' '}
              <span className="font-serif italic font-semibold text-gold-gradient">
                Iconic Brands
              </span>{' '}
              &amp; Measurable Growth.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.2 }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              <strong className="font-semibold text-white">LootCrest LLC</strong> unites executive
              management consulting, full-funnel digital marketing, and high-impact experiential
              events—empowering ambitious organizations to unlock compounding commercial value at
              the crest of their category.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="btn-shimmer relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#E6C27A] via-[#F4D898] to-[#C69742] px-7 py-3.5 text-sm font-semibold text-[#07080D] shadow-[0_0_32px_rgba(230,194,122,0.35)] transition-all duration-300 hover:scale-[1.03]"
              >
                <span>Start a Conversation</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#E6C27A]/50 hover:bg-white/[0.08]"
              >
                <span>Explore Capabilities</span>
              </a>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-400"
            >
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#E6C27A]" />
                Registered U.S. Entity (Wyoming LLC)
              </span>
              <span className="inline-flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-[#818CF8]" />
                Serving North America &amp; Global B2B Clients
              </span>
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-[#38BDF8]" />
                MSA / SOW Enterprise Governance
              </span>
            </motion.div>
          </div>

          {/* Right Interactive Luxury Crest Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative lg:col-span-5"
          >
            {/* Ambient halo behind sculpture */}
            <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#E6C27A]/20 via-[#6366F1]/20 to-[#38BDF8]/15 blur-3xl animate-float-slow" />

            <div className="glass-panel relative overflow-hidden rounded-3xl p-7 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
              {/* Top status strip */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E6C27A] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#E6C27A]" />
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-300">
                    LootCrest Intelligence Suite
                  </span>
                </div>
                <span className="rounded-full border border-[#E6C27A]/30 bg-[#E6C27A]/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F3D693]">
                  Q4 · Active
                </span>
              </div>

              {/* Center Animated Geometric Crest Emblem */}
              <div className="relative my-8 flex flex-col items-center justify-center py-4">
                {/* Rotating orbital rings */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute h-52 w-52 rounded-full border border-dashed border-[#E6C27A]/25"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
                  className="pointer-events-none absolute h-64 w-64 rounded-full border border-white/[0.06]"
                />

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <LootCrestLogo size="lg" showWordmark={false} />
                  <p className="mt-4 font-display text-sm font-bold tracking-[0.28em] text-white">
                    LOOT<span className="text-gold-gradient">CREST</span> LLC
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-slate-400">
                    Strategy · Growth · Experiential
                  </p>
                </motion.div>
              </div>

              {/* Live Telemetry Mini Cards */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Avg. Pipeline Lift</span>
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                  </div>
                  <div className="mt-2 font-display text-2xl font-bold text-white">3.4×</div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '82%' }}
                      transition={{ duration: 1.4, delay: 0.5 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#E6C27A] to-[#F3D693]"
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Event NPS</span>
                    <Sparkles className="h-3.5 w-3.5 text-[#E6C27A]" />
                  </div>
                  <div className="mt-2 font-display text-2xl font-bold text-white">96.4%</div>
                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '94%' }}
                      transition={{ duration: 1.4, delay: 0.7 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#38BDF8]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* High-Impact Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mt-20 grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md sm:grid-cols-4 lg:p-8"
        >
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <div className="font-display text-3xl font-bold text-gold-gradient sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1.5 text-xs font-medium uppercase tracking-[0.14em] text-slate-400">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Infinite Kinetic Capability Marquee */}
      <div className="mt-16 border-y border-white/10 bg-white/[0.015] py-4">
        <div className="overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-10 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.24em] text-slate-300"
              >
                <span>{item}</span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#E6C27A]" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
