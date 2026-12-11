import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  TrendingUp,
  Sparkles,
  Palette,
  Megaphone,
  BarChart3,
  CheckCircle2,
  ArrowUpRight,
} from 'lucide-react';
import { SERVICES, ServiceItem } from '../data/siteData';
import { SpotlightCard } from './SpotlightCard';

const ICON_MAP: Record<string, React.ReactNode> = {
  'strategic-consulting': <Compass className="h-5 w-5" />,
  'digital-marketing': <TrendingUp className="h-5 w-5" />,
  'experiential-events': <Sparkles className="h-5 w-5" />,
  'brand-creative': <Palette className="h-5 w-5" />,
  'pr-partnerships': <Megaphone className="h-5 w-5" />,
  'analytics-automation': <BarChart3 className="h-5 w-5" />,
};

const CATEGORIES: Array<'All' | ServiceItem['category']> = [
  'All',
  'Advisory',
  'Growth',
  'Experiential',
];

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'All' | ServiceItem['category']>('All');

  const filtered =
    activeCategory === 'All'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E6C27A]">
              Core Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Six Synergistic Practices.{' '}
              <span className="font-serif italic font-semibold text-gold-gradient">
                One Growth Engine.
              </span>
            </h2>
            <p className="mt-4 text-base text-slate-300">
              From executive advisory and performance marketing to full-scale corporate events,
              every practice is engineered to deliver transparent, attributable commercial impact.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 backdrop-blur-md">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    isActive ? 'text-[#07080D]' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="serviceCategoryPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#E6C27A] to-[#F3D693]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Service Cards Grid */}
        <motion.div layout className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((service) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <SpotlightCard className="h-full p-7">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <div
                          className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-gradient-to-br ${service.accent} text-[#FFF5D6]`}
                        >
                          {ICON_MAP[service.id]}
                        </div>
                        <span className="font-display text-xs font-semibold tracking-[0.22em] text-slate-500">
                          {service.number} / {service.category.toUpperCase()}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-xl font-bold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C27A]/90">
                        {service.subtitle}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-slate-300">
                        {service.description}
                      </p>

                      <ul className="mt-6 space-y-2.5 border-t border-white/10 pt-5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E6C27A]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 pt-2">
                      <a
                        href="#contact"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E6C27A] transition-colors hover:text-[#FFF5D6]"
                      >
                        <span>Request Scope Brief</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
