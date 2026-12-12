import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileCheck2, Landmark, ArrowRight } from 'lucide-react';
import { EngagementModelsSection } from '../components/EngagementModelsSection';
import { PROCESS_STEPS, COMPANY_INFO } from '../data/siteData';
import { AppLink } from '../router/RouterContext';

export const EngagementPage: React.FC = () => {
  return (
    <div className="pt-20 pb-16">
      {/* Engagement Models */}
      <EngagementModelsSection />

      {/* 4-Step Delivery Methodology */}
      <section className="border-t border-[#0B132B]/10 bg-[#F2EFE9]/65 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
              Operating Methodology
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#0B132B] sm:text-5xl">
              Disciplined Delivery from{' '}
              <span className="font-serif italic font-semibold text-bronze-gradient">
                Audit to Scale
              </span>
            </h2>
          </div>

          <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="pointer-events-none absolute left-12 right-12 top-11 hidden h-px bg-gradient-to-r from-[#0B132B]/10 via-[#C99A49]/60 to-[#0B132B]/10 lg:block" />
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="editorial-card relative rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B132B] font-display text-sm font-bold text-[#E6C27A]">
                    {item.step}
                  </span>
                  <span className="rounded-full border border-[#0B132B]/10 bg-[#F2EFE9] px-3 py-1 text-[11px] font-semibold text-slate-600">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-lg font-bold text-[#0B132B]">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Commercial Governance & Invoicing Standards */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="navy-card rounded-3xl p-8 text-white sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#E6C27A]">
              Commercial Governance
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
              How {COMPANY_INFO.legalName} Contracts &amp; Invoices
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <FileCheck2 className="h-5 w-5 text-[#E6C27A]" />
                <h3 className="mt-4 font-display text-base font-bold text-white">
                  MSA &amp; Statement of Work
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Every engagement is documented with a mutually executed Master Services Agreement,
                  detailed deliverable milestones, and mutual confidentiality clauses.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <Landmark className="h-5 w-5 text-[#E6C27A]" />
                <h3 className="mt-4 font-display text-base font-bold text-white">
                  Corporate ACH &amp; Wire Billing
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  Standard itemized corporate invoices issued under {COMPANY_INFO.legalName},
                  payable via domestic U.S. ACH or international commercial wire transfer.
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6">
                <ShieldCheck className="h-5 w-5 text-[#E6C27A]" />
                <h3 className="mt-4 font-display text-base font-bold text-white">
                  Full Client IP Ownership
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">
                  All finalized strategy playbooks, brand assets, websites, and ad accounts belong
                  directly to the client upon milestone settlement.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <AppLink
                to="/contact"
                className="btn-shimmer relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-[#E6C27A] to-[#C99A49] px-7 py-3.5 text-sm font-semibold text-[#0B132B]"
              >
                <span>Request a Custom SOW</span>
                <ArrowRight className="h-4 w-4" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
