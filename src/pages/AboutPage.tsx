import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Building2, ShieldCheck, Award, Layers, ArrowRight } from 'lucide-react';
import { FAQ_ITEMS, COMPANY_INFO } from '../data/siteData';
import { AppLink } from '../router/RouterContext';

export const AboutPage: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Firm Intro */}
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
              About {COMPANY_INFO.legalName}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B132B] sm:text-5xl">
              One Accountable Partner for{' '}
              <span className="font-serif italic font-semibold text-bronze-gradient">
                Strategy, Marketing &amp; Events
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              <strong className="text-[#0B132B]">{COMPANY_INFO.legalName}</strong> is a Wyoming
              Limited Liability Company built to serve B2B enterprises, growth-stage companies, and
              modern commercial brands across North America and international markets.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Too many organizations lose momentum across disconnected agencies—a consultancy that
              stops at slide decks, a media buyer disconnected from brand positioning, and an event
              vendor operating without CRM attribution. LootCrest aligns all four core disciplines
              around unified commercial KPIs.
            </p>
          </div>

          {/* Registered Entity Card */}
          <div className="lg:col-span-5">
            <div className="navy-card rounded-3xl p-8 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C27A]">
                Corporate Profile
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-slate-400">Legal Entity</dt>
                  <dd className="mt-1 font-display font-bold text-white">
                    {COMPANY_INFO.legalName}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-slate-400">
                    Registered &amp; Operating Address
                  </dt>
                  <dd className="mt-1 text-slate-200">
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressLine2}
                  </dd>
                </div>
                <div className="border-b border-white/10 pb-3">
                  <dt className="text-xs uppercase tracking-wider text-slate-400">
                    Primary Classification
                  </dt>
                  <dd className="mt-1 text-slate-200">{COMPANY_INFO.naicsSummary}</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-slate-400">
                    Direct Contact
                  </dt>
                  <dd className="mt-1 text-slate-200">
                    {COMPANY_INFO.email} · {COMPANY_INFO.phoneDisplay}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* 4 Operating Pillars */}
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="editorial-card rounded-2xl p-6">
            <Building2 className="h-5 w-5 text-[#B88635]" />
            <h2 className="mt-4 font-display text-base font-bold text-[#0B132B]">
              Wyoming Registered LLC
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Operated from {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}.
            </p>
          </div>

          <div className="editorial-card rounded-2xl p-6">
            <ShieldCheck className="h-5 w-5 text-[#0B132B]" />
            <h2 className="mt-4 font-display text-base font-bold text-[#0B132B]">
              Enterprise Governance
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Formal MSA/SOW contracting, corporate ACH/wire invoicing, and mutual NDA protection.
            </p>
          </div>

          <div className="editorial-card rounded-2xl p-6">
            <Layers className="h-5 w-5 text-[#B88635]" />
            <h2 className="mt-4 font-display text-base font-bold text-[#0B132B]">
              Senior-Led Execution
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Every engagement is staffed by experienced advisors, media directors, and event
              producers.
            </p>
          </div>

          <div className="editorial-card rounded-2xl p-6">
            <Award className="h-5 w-5 text-[#0B132B]" />
            <h2 className="mt-4 font-display text-base font-bold text-[#0B132B]">
              Measured ROI
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Monthly executive reporting connecting marketing and event spend directly to pipeline.
            </p>
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B88635]">
              Questions &amp; Answers
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0B132B]">
              Frequently Asked Questions
            </h2>
            <p className="mt-3 text-sm text-slate-600">
              Need additional corporate documentation or vendor onboarding details? Reach out
              directly to our team.
            </p>
            <AppLink
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0B132B] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#162244]"
            >
              <span>Contact Us</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#E6C27A]" />
            </AppLink>
          </div>

          <div className="lg:col-span-8">
            <div className="editorial-card rounded-3xl p-7 sm:p-9">
              <div className="divide-y divide-[#0B132B]/10">
                {FAQ_ITEMS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={faq.question} className="py-4">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex w-full items-center justify-between gap-4 text-left"
                      >
                        <span className="font-display text-base font-semibold text-[#0B132B]">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#B88635] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden"
                          >
                            <p className="pt-3 text-sm leading-relaxed text-slate-600">
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
