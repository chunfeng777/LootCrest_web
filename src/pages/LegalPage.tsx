import React from 'react';
import { ArrowLeft, Shield, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { AppLink } from '../router/RouterContext';

interface LegalPageProps {
  docType: 'privacy' | 'terms';
}

export const LegalPage: React.FC<LegalPageProps> = ({ docType }) => {
  const isPrivacy = docType === 'privacy';

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0B132B]/10 pb-6">
          <AppLink
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-600 hover:text-[#0B132B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </AppLink>

          <div className="flex gap-2">
            <AppLink
              to="/privacy"
              className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                isPrivacy
                  ? 'bg-[#0B132B] text-[#E6C27A]'
                  : 'border border-[#0B132B]/15 bg-white text-slate-600 hover:text-[#0B132B]'
              }`}
            >
              Privacy Policy
            </AppLink>
            <AppLink
              to="/terms"
              className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                !isPrivacy
                  ? 'bg-[#0B132B] text-[#E6C27A]'
                  : 'border border-[#0B132B]/15 bg-white text-slate-600 hover:text-[#0B132B]'
              }`}
            >
              Terms of Service
            </AppLink>
          </div>
        </div>

        <div className="editorial-card mt-10 rounded-3xl p-8 sm:p-12">
          <div className="flex items-center gap-2.5 text-[#B88635]">
            {isPrivacy ? <Shield className="h-5 w-5" /> : <FileText className="h-5 w-5" />}
            <span className="text-xs font-semibold uppercase tracking-[0.22em]">
              {COMPANY_INFO.legalName} · Legal &amp; Compliance
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-bold text-[#0B132B] sm:text-4xl">
            {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
          </h1>
          <p className="mt-2 text-xs text-slate-500">
            Effective Date: January 1, {COMPANY_INFO.copyrightYear} · {COMPANY_INFO.websiteUrl}
          </p>

          {isPrivacy ? (
            <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  1. Overview &amp; Controller
                </h2>
                <p className="mt-2">
                  {COMPANY_INFO.legalName} (&ldquo;LootCrest,&rdquo; &ldquo;we,&rdquo;
                  &ldquo;us,&rdquo; or &ldquo;our&rdquo;), a Wyoming Limited Liability Company
                  located at {COMPANY_INFO.fullAddress}, respects your privacy and safeguards
                  business contact information submitted through {COMPANY_INFO.domain}.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  2. Information We Collect
                </h2>
                <p className="mt-2">
                  When you submit a consultation inquiry or communicate with us, we may collect your
                  name, business email address, company name, telephone number, and project
                  requirements. We never sell, rent, or trade client or prospect information.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  3. How We Use Information
                </h2>
                <p className="mt-2">
                  Collected business information is used exclusively to respond to inquiries,
                  prepare commercial consulting, marketing, or event management proposals, execute
                  contracted services, fulfill statutory accounting obligations, and maintain
                  website security.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  4. Data Security &amp; Retention
                </h2>
                <p className="mt-2">
                  We maintain administrative, technical, and organizational safeguards to protect
                  client data against unauthorized access or disclosure. Records are retained only
                  as long as required for active engagements or legal compliance.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  5. Privacy Inquiries
                </h2>
                <p className="mt-2">
                  To request access, correction, or deletion of your contact records, email{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-[#B88635] underline underline-offset-4"
                  >
                    {COMPANY_INFO.email}
                  </a>{' '}
                  or write to {COMPANY_INFO.legalName}, {COMPANY_INFO.fullAddress}.
                </p>
              </section>
            </div>
          ) : (
            <div className="mt-8 space-y-6 text-sm leading-relaxed text-slate-700">
              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  1. Acceptance of Terms
                </h2>
                <p className="mt-2">
                  By accessing {COMPANY_INFO.websiteUrl}, you agree to these Terms of Service issued
                  by {COMPANY_INFO.legalName}, registered and operating at{' '}
                  {COMPANY_INFO.fullAddress}.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  2. Scope of B2B Services
                </h2>
                <p className="mt-2">
                  {COMPANY_INFO.legalName} provides B2B business &amp; go-to-market consulting,
                  digital marketing &amp; lead generation, corporate events &amp; trade show
                  management, and brand strategy &amp; corporate communications. All commercial
                  engagements are governed by a mutually signed Master Services Agreement (MSA) and
                  Statement of Work (SOW).
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  3. Intellectual Property
                </h2>
                <p className="mt-2">
                  All website copy, geometric crest marks, and layouts on {COMPANY_INFO.domain} are
                  owned by {COMPANY_INFO.legalName}. Client work-product IP transfers in accordance
                  with the executed MSA upon full settlement of agreed invoices.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  4. Invoicing &amp; Settlement
                </h2>
                <p className="mt-2">
                  Fees, milestone schedules, monthly retainers, and approved event vendor budgets
                  are specified in each SOW and settled via standard corporate ACH or wire transfer
                  payable to {COMPANY_INFO.legalName}.
                </p>
              </section>

              <section>
                <h2 className="font-display text-lg font-bold text-[#0B132B]">
                  5. Governing Law
                </h2>
                <p className="mt-2">
                  These Terms are governed by the laws of the State of Wyoming, United States.
                  Questions may be directed to{' '}
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold text-[#B88635] underline underline-offset-4"
                  >
                    {COMPANY_INFO.email}
                  </a>
                  .
                </p>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
