import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  TrendingUp,
  CalendarRange,
  Megaphone,
  Building,
  CheckCircle2,
} from 'lucide-react';
import { HeroSection } from '../components/HeroSection';
import { SpotlightCard } from '../components/SpotlightCard';
import { PRACTICE_AREAS, INDUSTRIES, CASE_STUDIES, COMPANY_INFO } from '../data/siteData';
import { AppLink } from '../router/RouterContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  'business-consulting': <Briefcase className="h-5 w-5" />,
  'digital-marketing': <TrendingUp className="h-5 w-5" />,
  'corporate-events': <CalendarRange className="h-5 w-5" />,
  'brand-communications': <Megaphone className="h-5 w-5" />,
};

export const HomePage: React.FC = () => {
  return (
    <div>
      <HeroSection />

      {/* 4 Practice Areas Preview -> Links to Individual Practice Sub-Pages */}
      <section className="relative py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
                Core Practice Areas
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B132B] sm:text-5xl">
                Four Focused Disciplines.{' '}
                <span className="font-serif italic font-semibold text-bronze-gradient">
                  Explore Each Practice.
                </span>
              </h2>
            </div>
            <AppLink
              to="/practices"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B132B] hover:text-[#B88635] transition-colors"
            >
              <span>View All Practices</span>
              <ArrowRight className="h-4 w-4" />
            </AppLink>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {PRACTICE_AREAS.map((area, idx) => (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <AppLink to={`/practices/${area.id}`} className="block h-full">
                  <SpotlightCard variant="light" className="h-full p-8">
                    <div className="flex h-full flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B132B] text-[#E6C27A] shadow-md">
                            {ICON_MAP[area.id]}
                          </div>
                          <span className="font-display text-xs font-bold tracking-[0.2em] text-slate-400">
                            {area.tag.toUpperCase()}
                          </span>
                        </div>

                        <h3 className="mt-6 font-display text-2xl font-bold text-[#0B132B] group-hover:text-[#9A6C22] transition-colors">
                          {area.title}
                        </h3>
                        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#B88635]">
                          {area.subtitle}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-slate-600">
                          {area.summary}
                        </p>

                        <ul className="mt-5 space-y-2 border-t border-[#0B132B]/10 pt-4">
                          {area.deliverables.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs font-medium text-[#0B132B]"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B88635]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 flex items-center justify-between border-t border-[#0B132B]/10 pt-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B132B]">
                        <span>Open Practice Brief</span>
                        <ArrowUpRight className="h-4 w-4 text-[#B88635] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </div>
                    </div>
                  </SpotlightCard>
                </AppLink>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Preview Strip */}
      <section className="border-y border-[#0B132B]/10 bg-[#F2EFE9]/75 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
                Sector Focus
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#0B132B] sm:text-3xl">
                Industries We Serve
              </h2>
            </div>
            <AppLink
              to="/industries"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B132B] hover:text-[#B88635]"
            >
              <span>Explore Sector Playbooks</span>
              <ArrowRight className="h-4 w-4" />
            </AppLink>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {INDUSTRIES.map((sector) => (
              <AppLink
                key={sector.id}
                to="/industries"
                className="editorial-card group rounded-2xl p-5 transition-all hover:border-[#C99A49]/50 hover:-translate-y-0.5"
              >
                <Building className="h-4 w-4 text-[#B88635]" />
                <h3 className="mt-3 font-display text-sm font-bold text-[#0B132B] group-hover:text-[#9A6C22]">
                  {sector.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{sector.detail}</p>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Solution Blueprints Band (Dark Midnight Navy) */}
      <section className="bg-[#0B132B] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E6C27A]">
                Sample Engagement Scopes
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-5xl">
                Engagement{' '}
                <span className="font-serif italic font-semibold text-[#F2D492]">Blueprints</span>
              </h2>
            </div>
            <AppLink
              to="/work"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E6C27A] hover:text-white"
            >
              <span>All Solution Blueprints</span>
              <ArrowRight className="h-4 w-4" />
            </AppLink>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {CASE_STUDIES.slice(0, 2).map((study) => (
              <AppLink key={study.id} to={`/work/${study.id}`} className="block h-full">
                <SpotlightCard variant="dark" className="h-full p-8">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full border border-[#E6C27A]/30 bg-[#E6C27A]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F2D492]">
                          {study.practiceTag}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#E6C27A]" />
                      </div>
                      <div className="mt-6 flex items-baseline gap-4 border-b border-white/10 pb-5">
                        <span className="font-display text-4xl font-bold text-[#F2D492]">
                          {study.metric}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
                          {study.metricLabel}
                        </span>
                      </div>
                      <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C27A]/90">
                        {study.clientType}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-bold text-white group-hover:text-[#F2D492] transition-colors">
                        {study.title}
                      </h3>
                      <p className="mt-3 text-sm text-slate-300">{study.summary}</p>
                    </div>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-[#E6C27A]">
                      Explore Engagement Blueprint →
                    </p>
                  </div>
                </SpotlightCard>
              </AppLink>
            ))}
          </div>
        </div>
      </section>

      {/* Executive CTA Band */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <div className="editorial-card rounded-3xl p-10 sm:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
              Partner With {COMPANY_INFO.legalName}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#0B132B] sm:text-4xl">
              Ready to Scope Your Next Initiative?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600">
              Review our commercial engagement models or connect directly with our Casper, Wyoming
              advisory team to request a tailored Statement of Work.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <AppLink
                to="/contact"
                className="btn-shimmer relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#0B132B] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#162244]"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="h-4 w-4 text-[#E6C27A]" />
              </AppLink>
              <AppLink
                to="/engagement"
                className="inline-flex items-center gap-2 rounded-full border border-[#0B132B]/20 bg-white px-7 py-3.5 text-sm font-semibold text-[#0B132B] hover:border-[#B88635]"
              >
                <span>View Engagement Models</span>
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
