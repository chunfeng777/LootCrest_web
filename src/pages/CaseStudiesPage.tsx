import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import { CASE_STUDIES, PRACTICE_AREAS } from '../data/siteData';
import { SpotlightCard } from '../components/SpotlightCard';
import { AppLink } from '../router/RouterContext';

export const CaseStudiesHubPage: React.FC = () => {
  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
            Sample Engagement Scopes
          </p>
          <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B132B] sm:text-6xl">
            Engagement{' '}
            <span className="font-serif italic font-semibold text-bronze-gradient">
              Blueprints
            </span>
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Explore how LootCrest LLC structures consulting, digital marketing, brand
            modernization, and corporate event engagements for B2B software, retail, industrial,
            and association clients.
          </p>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-2">
          {CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <AppLink to={`/work/${study.id}`} className="block h-full">
                <SpotlightCard variant="dark" className="h-full p-8 text-white">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="rounded-full border border-[#E6C27A]/30 bg-[#E6C27A]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#F2D492]">
                          {study.practiceTag}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#E6C27A]" />
                      </div>

                      <div className="mt-6 flex items-baseline gap-4 border-b border-white/10 pb-5">
                        <span className="font-display text-4xl font-bold text-[#F2D492] sm:text-5xl">
                          {study.metric}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
                          {study.metricLabel}
                        </span>
                      </div>

                      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6C27A]/90">
                        {study.clientType}
                      </p>
                      <h2 className="mt-2 font-display text-xl font-bold text-white group-hover:text-[#F2D492] transition-colors">
                        {study.title}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">{study.summary}</p>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                      <div className="flex flex-wrap gap-1.5">
                        {study.servicesUsed.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-[#E6C27A]">View Blueprint →</span>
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

interface CaseStudyDetailPageProps {
  caseId: string;
}

export const CaseStudyDetailPage: React.FC<CaseStudyDetailPageProps> = ({ caseId }) => {
  const currentIdx = Math.max(
    0,
    CASE_STUDIES.findIndex((c) => c.id === caseId)
  );
  const study = CASE_STUDIES[currentIdx];
  const nextStudy = CASE_STUDIES[(currentIdx + 1) % CASE_STUDIES.length];
  const primaryPractice = PRACTICE_AREAS.find((p) => p.id === study.practiceId);

  return (
    <div className="pt-28 pb-24 lg:pt-36 lg:pb-32">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <AppLink
          to="/work"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600 hover:text-[#0B132B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to All Blueprints</span>
        </AppLink>

        {/* Executive Case Header */}
        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-[#0B132B] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E6C27A]">
              {study.practiceTag}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Clock className="h-3.5 w-3.5 text-[#B88635]" />
              {study.timeline}
            </span>
          </div>

          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.18em] text-[#B88635]">
            {study.clientType}
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B132B] sm:text-5xl">
            {study.title}
          </h1>
        </div>

        {/* High-Impact Metric Banner */}
        <div className="navy-card mt-10 flex flex-col justify-between gap-6 rounded-3xl p-8 text-white sm:flex-row sm:items-center">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-5xl font-bold text-[#F2D492] sm:text-6xl">
              {study.metric}
            </span>
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-200">
              {study.metricLabel}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {study.servicesUsed.map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-white/15 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-slate-200"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Narrative Sections */}
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="editorial-card rounded-3xl p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88635]">
              Typical Scenario &amp; Challenge
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700">{study.challenge}</p>
          </div>

          <div className="editorial-card rounded-3xl p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88635]">
              LootCrest Execution
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-700">{study.solution}</p>
          </div>
        </div>

        {/* Outcomes */}
        <div className="editorial-card mt-8 rounded-3xl p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#B88635]">
            Core Deliverables &amp; Expected Outputs
          </p>
          <ul className="mt-5 space-y-3.5">
            {study.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base font-medium text-[#0B132B]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#B88635]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#0B132B]/10 pt-6">
            <AppLink
              to="/contact"
              service={primaryPractice?.title}
              className="btn-shimmer relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#0B132B] px-6 py-3 text-sm font-semibold text-white hover:bg-[#162244]"
            >
              <span>Discuss a Similar Engagement</span>
              <ArrowRight className="h-4 w-4 text-[#E6C27A]" />
            </AppLink>
            {primaryPractice && (
              <AppLink
                to={`/practices/${primaryPractice.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#0B132B]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0B132B] hover:border-[#B88635]"
              >
                <span>Explore {primaryPractice.title}</span>
              </AppLink>
            )}
          </div>
        </div>

        {/* Next Case Study Link */}
        <div className="mt-10">
          <AppLink
            to={`/work/${nextStudy.id}`}
            className="editorial-card group flex items-center justify-between rounded-2xl p-6 transition-colors hover:border-[#B88635]"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Next Engagement Blueprint
              </p>
              <p className="mt-1 font-display text-lg font-bold text-[#0B132B] group-hover:text-[#9A6C22]">
                {nextStudy.title}
              </p>
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[#B88635]" />
          </AppLink>
        </div>
      </div>
    </div>
  );
};
