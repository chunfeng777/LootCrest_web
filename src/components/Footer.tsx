import React from 'react';
import { COMPANY_INFO, PRACTICE_AREAS } from '../data/siteData';
import { LootCrestLogo } from './LootCrestLogo';
import { AppLink } from '../router/RouterContext';

export const Footer: React.FC = () => {
  return (
    <footer className="relative border-t border-white/10 bg-[#0B132B] text-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand & Registered Entity Block */}
          <div className="lg:col-span-5">
            <AppLink to="/">
              <LootCrestLogo size="md" variant="dark" showWordmark showTagline animated={false} />
            </AppLink>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-300">
              {COMPANY_INFO.legalName} provides B2B commercial consulting, digital marketing &amp;
              lead generation, corporate event &amp; trade show management, and executive brand
              communications.
            </p>
            <div className="mt-6 space-y-1 text-xs text-slate-400">
              <p className="font-semibold text-white">{COMPANY_INFO.legalName}</p>
              <p>{COMPANY_INFO.addressLine1}</p>
              <p>{COMPANY_INFO.addressLine2}</p>
              <p className="pt-1.5">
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
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C27A]">
                Practices
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                {PRACTICE_AREAS.map((area) => (
                  <li key={area.id}>
                    <AppLink
                      to={`/practices/${area.id}`}
                      className="hover:text-white transition-colors"
                    >
                      {area.title.split('&')[0].trim()}
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C27A]">
                Firm
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <AppLink to="/industries" className="hover:text-white transition-colors">
                    Industries
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/engagement" className="hover:text-white transition-colors">
                    Engagement Models
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/work" className="hover:text-white transition-colors">
                    Solutions &amp; Blueprints
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/about" className="hover:text-white transition-colors">
                    About Us
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/contact" className="hover:text-white transition-colors">
                    Contact
                  </AppLink>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C27A]">
                Compliance
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                <li>
                  <AppLink to="/privacy" className="hover:text-white transition-colors">
                    Privacy Policy
                  </AppLink>
                </li>
                <li>
                  <AppLink to="/terms" className="hover:text-white transition-colors">
                    Terms of Service
                  </AppLink>
                </li>
                <li>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="hover:text-white transition-colors"
                  >
                    Corporate Inquiries
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {COMPANY_INFO.copyrightYear} {COMPANY_INFO.legalName}. All rights reserved.
          </p>
          <p>
            {COMPANY_INFO.domain} · {COMPANY_INFO.naicsSummary}
          </p>
        </div>
      </div>
    </footer>
  );
};
