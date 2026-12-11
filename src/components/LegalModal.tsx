import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Shield, FileText } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export type LegalDocType = 'privacy' | 'terms' | null;

interface LegalModalProps {
  docType: LegalDocType;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({ docType, onClose }) => {
  return (
    <AnimatePresence>
      {docType && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#E6C27A]/30 bg-[#0B0D16] p-7 shadow-2xl sm:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close legal document"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-slate-300 hover:border-[#E6C27A] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3 text-[#E6C27A]">
              {docType === 'privacy' ? (
                <Shield className="h-5 w-5" />
              ) : (
                <FileText className="h-5 w-5" />
              )}
              <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                {COMPANY_INFO.legalName} · Legal &amp; Compliance
              </span>
            </div>

            <h3 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
              {docType === 'privacy' ? 'Privacy Policy' : 'Terms of Service'}
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Effective Date: January 1, {COMPANY_INFO.copyrightYear} · {COMPANY_INFO.websiteUrl}
            </p>

            {docType === 'privacy' ? (
              <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-300">
                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    1. Overview &amp; Controller
                  </h4>
                  <p className="mt-1.5">
                    {COMPANY_INFO.legalName} (&ldquo;LootCrest,&rdquo; &ldquo;we,&rdquo;
                    &ldquo;us,&rdquo; or &ldquo;our&rdquo;), a Wyoming Limited Liability Company
                    located at {COMPANY_INFO.fullAddress}, respects your privacy and is committed to
                    safeguarding business contact information collected through{' '}
                    {COMPANY_INFO.domain}.
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    2. Information We Collect
                  </h4>
                  <p className="mt-1.5">
                    When you submit a consultation inquiry or communicate with us, we may collect
                    your name, business email address, company name, telephone number, and project
                    specifications. We do not sell, rent, or trade personal data to third parties.
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    3. How We Use Information
                  </h4>
                  <p className="mt-1.5">
                    We use collected information solely to respond to business inquiries, prepare
                    consulting, marketing, or event proposals, deliver contracted services, fulfill
                    legal and accounting obligations, and maintain website security.
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    4. Data Security &amp; Retention
                  </h4>
                  <p className="mt-1.5">
                    We implement administrative, technical, and organizational safeguards designed
                    to protect client and prospect data against unauthorized access or disclosure.
                    Data is retained only as long as necessary to fulfill commercial or statutory
                    requirements.
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    5. Contact Regarding Privacy
                  </h4>
                  <p className="mt-1.5">
                    To request access, correction, or deletion of your information, contact{' '}
                    {COMPANY_INFO.legalName} at{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#E6C27A] underline underline-offset-4"
                    >
                      {COMPANY_INFO.email}
                    </a>{' '}
                    or by mail at {COMPANY_INFO.fullAddress}.
                  </p>
                </section>
              </div>
            ) : (
              <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-300">
                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    1. Acceptance of Terms
                  </h4>
                  <p className="mt-1.5">
                    By accessing {COMPANY_INFO.websiteUrl}, you agree to these Terms of Service
                    established by {COMPANY_INFO.legalName}, registered at{' '}
                    {COMPANY_INFO.fullAddress}.
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    2. Scope of Professional Services
                  </h4>
                  <p className="mt-1.5">
                    {COMPANY_INFO.legalName} provides B2B strategic consulting, digital marketing,
                    brand identity, public relations, analytics, and experiential event production
                    services. All paid engagements are governed exclusively by a mutually executed
                    Master Services Agreement (MSA) and Statement of Work (SOW).
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    3. Intellectual Property
                  </h4>
                  <p className="mt-1.5">
                    All website content, geometric crest trademarks, copy, and visual designs on{' '}
                    {COMPANY_INFO.domain} are the exclusive property of {COMPANY_INFO.legalName}.
                    Client deliverable ownership is transferred in accordance with the executed MSA
                    upon full payment of agreed invoices.
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    4. Invoicing, Payments &amp; Cancellation
                  </h4>
                  <p className="mt-1.5">
                    Fees, milestone schedules, retainer terms, and event vendor deposits are set
                    forth in each client&apos;s SOW. Payments are settled via standard corporate ACH
                    or wire transfer to {COMPANY_INFO.legalName}.
                  </p>
                </section>

                <section>
                  <h4 className="font-display text-base font-semibold text-white">
                    5. Governing Law
                  </h4>
                  <p className="mt-1.5">
                    These Terms shall be governed by and construed in accordance with the laws of
                    the State of Wyoming, United States, without regard to conflict-of-law
                    principles. Inquiries may be directed to{' '}
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="text-[#E6C27A] underline underline-offset-4"
                    >
                      {COMPANY_INFO.email}
                    </a>
                    .
                  </p>
                </section>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
