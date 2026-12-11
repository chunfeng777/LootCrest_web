import React from 'react';
import { COMPANY_INFO } from '../data/siteData';
import { LootCrestLogo } from './LootCrestLogo';
import { LegalDocType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (doc: LegalDocType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenLegal }) => {
  return (
    <footer className="relative border-t border-white/10 bg-[#040509]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Legal Entity Block */}
          <div className="lg:col-span-5">
            <LootCrestLogo size="md" showWordmark showTagline animated={false} />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-400">
              {COMPANY_INFO.legalName} is a full-spectrum strategic consulting, digital marketing,
              brand studio, and experiential event agency serving growth-oriented organizations
              worldwide.
            </p>
            <div className="mt-6 space-y-1 text-xs text-slate-400">
              <p className="font-semibold text-slate-200">{COMPANY_INFO.legalName}</p>
              <p>{COMPANY_INFO.addressLine1}</p>
              <p>{COMPANY_INFO.addressLine2}</p>
              <p className="pt-1">
                Email:{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[#E6C27A] hover:underline"
                >
                  {COMPANY_INFO.email}
                </a>{' '}
                · Tel:{' '}
                <a href={COMPANY_INFO.phoneHref} className="text-slate-200 hover:text-[#E6C27A]">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Capabilities
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <a href="#services" className="hover:text-[#E6C27A] transition-colors">
                    Strategic Consulting
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E6C27A] transition-colors">
                    Digital Marketing
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E6C27A] transition-colors">
                    Experiential Events
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E6C27A] transition-colors">
                    Brand &amp; Creative
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-[#E6C27A] transition-colors">
                    PR &amp; Analytics
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Company
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <a href="#engagement" className="hover:text-[#E6C27A] transition-colors">
                    Engagement Models
                  </a>
                </li>
                <li>
                  <a href="#work" className="hover:text-[#E6C27A] transition-colors">
                    Case Highlights
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-[#E6C27A] transition-colors">
                    Methodology
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-[#E6C27A] transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#E6C27A] transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                Compliance
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="hover:text-[#E6C27A] transition-colors"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="hover:text-[#E6C27A] transition-colors"
                  >
                    Terms of Service
                  </button>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="hover:text-[#E6C27A] transition-colors"
                  >
                    Corporate Inquiries
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {COMPANY_INFO.copyrightYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p>{COMPANY_INFO.domain} · Registered in Wyoming, USA</p>
        </div>
      </div>
    </footer>
  );
};
