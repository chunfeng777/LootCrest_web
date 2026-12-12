import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  TrendingUp,
  CalendarRange,
  Megaphone,
  CheckCircle2,
  Clock,
  Target,
  Users,
} from 'lucide-react';
import { PRACTICE_AREAS, CASE_STUDIES } from '../data/siteData';
import { SpotlightCard } from '../components/SpotlightCard';
import { AppLink } from '../router/RouterContext';

const ICON_MAP: Record<string, React.ReactNode> = {
  'business-consulting': <Briefcase className="h-5 w-5" />,
  'digital-marketing': <TrendingUp className="h-5 w-5" />,
  'corporate-events': <CalendarRange className="h-5 w-5" />,
  'brand-communications': <Megaphone className="h-5 w-5" />,
};

export const PracticesHubPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
            Practices Directory
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B132B] sm:text-6xl">
            Four Integrated{' '}
            <span className="font-serif italic font-semibold text-bronze-gradient">
              B2B Practices
            </span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Select any practice below to view its full scope, deliverables matrix, phased execution
            roadmap, and sample engagement blueprint.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {PRACTICE_AREAS.map((area, idx) => (
            <motion.div
              key={area.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <AppLink to={`/practices/${area.id}`} className="block h-full">
                <SpotlightCard variant="light" className="h-full p-8">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0B132B] text-[#E6C27A]">
                          {ICON_MAP[area.id]}
                        </div>
                        <span className="font-display text-xs font-bold tracking-[0.2em] text-slate-400">
                          {area.tag.toUpperCase()}
                        </span>
                      </div>

                      <h2 className="mt-6 font-display text-2xl font-bold text-[#0B132B] group-hover:text-[#9A6C22] transition-colors">
                        {area.title}
                      </h2>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#B88635]">
                        {area.subtitle}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-slate-600">{area.overview}</p>

                      <div className="mt-6 border-t border-[#0B132B]/10 pt-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                          Core Deliverables
                        </p>
                        <ul className="mt-3 space-y-2">
                          {area.deliverables.map((d) => (
                            <li key={d} className="flex items-start gap-2 text-sm text-[#0B132B]">
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B88635]" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-8 flex items-center justify-between border-t border-[#0B132B]/10 pt-5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
                        <Clock className="h-3.5 w-3.5 text-[#B88635]" />
                        {area.typicalTimeline}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0B132B]">
                        <span>View Full Practice</span>
                        <ArrowUpRight className="h-4 w-4 text-[#B88635]" />
                      </span>
                    </div>
                  </div>
                </SpotlightCard>
              </AppLink>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

interface PracticeDetailPageProps {
  practiceId: string;
}

export const PracticeDetailPage: React.FC<PracticeDetailPageProps> = ({ practiceId }) => {
  const practice = PRACTICE_AREAS.find((p) => p.id === practiceId) ?? PRACTICE_AREAS[0];
  const relatedCase = CASE_STUDIES.find((c) => c.id === practice.relatedCaseId);

  return (
    <div className="pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Breadcrumb & Practice Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B132B]/10 pb-6">
          <AppLink
            to="/practices"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600 hover:text-[#0B132B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Practices</span>
          </AppLink>

          <div className="flex flex-wrap gap-2">
            {PRACTICE_AREAS.map((item) => {
              const isCurrent = item.id === practice.id;
              return (
                <AppLink
                  key={item.id}
                  to={`/practices/${item.id}`}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'bg-[#0B132B] text-[#E6C27A]'
                      : 'border border-[#0B132B]/12 bg-white text-slate-600 hover:border-[#B88635] hover:text-[#0B132B]'
                  }`}
                >
                  {item.title.split('&')[0].trim()}
                </AppLink>
              );
            })}
          </div>
        </div>

        {/* Practice Hero Header */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0B132B]/12 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B88635]">
              <span>{practice.tag}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#0B132B] sm:text-5xl">
              {practice.title}
            </h1>
            <p className="mt-3 font-serif text-xl italic font-semibold text-[#9A6C22]">
              {practice.subtitle}
            </p>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
              {practice.overview}
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="navy-card rounded-3xl p-6 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6C27A]">
                Practice Snapshot
              </p>
              <div className="mt-5 space-y-4">
                <div className="rounded-xl bg-white/[0.05] p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Clock className="h-4 w-4 text-[#E6C27A]" />
                    <span>Typical Timeline</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-white">
                    {practice.typicalTimeline}
                  </p>
                </div>
                <div className="rounded-xl bg-white/[0.05] p-4">
                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <Target className="h-4 w-4 text-[#E6C27A]" />
                    <span>Primary KPI Focus</span>
                  </div>
                  <p className="mt-1 font-display text-sm font-bold text-white">
                    {practice.primaryKPI}
                  </p>
                </div>
              </div>
              <AppLink
                to="/contact"
                service={practice.title}
                className="btn-shimmer relative mt-6 inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#E6C27A] to-[#C99A49] px-5 py-3.5 text-sm font-semibold text-[#0B132B]"
              >
                <span>Request Scope Proposal</span>
                <ArrowRight className="h-4 w-4" />
              </AppLink>
            </div>
          </div>
        </div>

        {/* Deliverables + Who It Is For */}
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <div className="editorial-card rounded-3xl p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88635]">
              Tangible Outputs
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B132B]">
              Standard Deliverables
            </h2>
            <ul className="mt-6 space-y-3.5">
              {practice.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-[#0B132B]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B88635]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="editorial-card rounded-3xl p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#B88635]">
              <Users className="h-4 w-4" />
              <span>Ideal Fit</span>
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0B132B]">
              Who Engages This Practice
            </h2>
            <ul className="mt-6 space-y-3.5">
              {practice.whoItIsFor.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B88635]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3-Phase Execution Roadmap */}
        <div className="mt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B88635]">
            Execution Structure
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#0B132B] sm:text-3xl">
            Phased Delivery Roadmap
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {practice.roadmap.map((step) => (
              <div key={step.phase} className="editorial-card rounded-2xl p-6">
                <span className="inline-block rounded-full bg-[#F2EFE9] px-3 py-1 text-[11px] font-semibold text-[#0B132B]">
                  {step.timeframe}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0B132B]">{step.phase}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.focus}</p>
                <div className="mt-5 border-t border-[#0B132B]/10 pt-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Key Outputs
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {step.outputs.map((out) => (
                      <li key={out} className="flex items-center gap-2 text-xs font-medium text-[#0B132B]">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#B88635]" />
                        <span>{out}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Related Case Study */}
        {relatedCase && (
          <div className="mt-14">
            <AppLink to={`/work/${relatedCase.id}`} className="block">
              <div className="navy-card group flex flex-col justify-between gap-6 rounded-3xl p-8 text-white sm:flex-row sm:items-center">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C27A]">
                    Sample Engagement Blueprint · {relatedCase.clientType}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold text-white group-hover:text-[#F2D492] transition-colors">
                    {relatedCase.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">{relatedCase.summary}</p>
                </div>
                <div className="shrink-0 text-left sm:text-right">
                  <div className="font-display text-4xl font-bold text-[#F2D492]">
                    {relatedCase.metric}
                  </div>
                  <div className="text-xs uppercase tracking-[0.14em] text-slate-300">
                    {relatedCase.metricLabel}
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6C27A]">
                    <span>View Engagement Blueprint</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </AppLink>
          </div>
        )}
      </div>
    </div>
  );
};
