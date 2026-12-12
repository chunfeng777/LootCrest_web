import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { LootCrestLogo } from './LootCrestLogo';
import { AppLink, useRouter } from '../router/RouterContext';
import { PRACTICE_AREAS } from '../data/siteData';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Practices', to: '/practices', hasDropdown: true },
  { label: 'Industries', to: '/industries' },
  { label: 'Engagement', to: '/engagement' },
  { label: 'Case Studies', to: '/work' },
  { label: 'About', to: '/about' },
];

export const Navbar: React.FC = () => {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [practicesDropdown, setPracticesDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isRouteActive = (to: string) => {
    if (to === '/') return path === '/';
    return path === to || path.startsWith(`${to}/`);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'py-3 bg-[#FAF9F6]/96 border-b border-[#0B132B]/10 shadow-[0_6px_24px_rgba(11,19,43,0.06)]'
          : 'py-5 bg-[#FAF9F6]/90'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        <AppLink to="/" aria-label="LootCrest LLC Home">
          <LootCrestLogo size="sm" variant="light" showWordmark showTagline={false} />
        </AppLink>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 rounded-full border border-[#0B132B]/10 bg-white px-2 py-1.5 shadow-sm md:flex">
          {NAV_LINKS.map((link) => {
            const active = isRouteActive(link.to);
            if (link.hasDropdown) {
              return (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => setPracticesDropdown(true)}
                  onMouseLeave={() => setPracticesDropdown(false)}
                >
                  <AppLink
                    to={link.to}
                    className={`inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-[#0B132B] text-white'
                        : 'text-slate-600 hover:bg-[#0B132B]/[0.05] hover:text-[#0B132B]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronDown className="h-3.5 w-3.5 opacity-75" />
                  </AppLink>

                  <AnimatePresence>
                    {practicesDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-0 top-full w-80 pt-2"
                      >
                        <div className="rounded-2xl border border-[#0B132B]/12 bg-white p-2 shadow-2xl">
                          {PRACTICE_AREAS.map((area) => (
                            <AppLink
                              key={area.id}
                              to={`/practices/${area.id}`}
                              onClick={() => setPracticesDropdown(false)}
                              className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F2EFE9]"
                            >
                              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B88635]">
                                {area.tag}
                              </p>
                              <p className="mt-0.5 text-xs font-bold text-[#0B132B]">
                                {area.title}
                              </p>
                            </AppLink>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <AppLink
                key={link.to}
                to={link.to}
                className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#0B132B] text-white'
                    : 'text-slate-600 hover:bg-[#0B132B]/[0.05] hover:text-[#0B132B]'
                }`}
              >
                {link.label}
              </AppLink>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center md:flex">
          <AppLink
            to="/contact"
            className="btn-shimmer relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-[#0B132B] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-8px_rgba(11,19,43,0.45)] transition-all duration-200 hover:bg-[#162244] hover:scale-[1.02]"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="h-4 w-4 text-[#E6C27A]" />
          </AppLink>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#0B132B]/15 bg-white/80 text-[#0B132B] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mx-4 mt-3 max-h-[82vh] overflow-y-auto rounded-2xl border border-[#0B132B]/10 bg-white/98 p-5 shadow-2xl backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <div key={link.to}>
                  <AppLink
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                      isRouteActive(link.to)
                        ? 'bg-[#0B132B] text-white'
                        : 'text-[#0B132B] hover:bg-[#F2EFE9]'
                    }`}
                  >
                    {link.label}
                  </AppLink>
                  {link.hasDropdown && (
                    <div className="mt-1 mb-2 ml-4 space-y-1 border-l border-[#0B132B]/15 pl-3">
                      {PRACTICE_AREAS.map((area) => (
                        <AppLink
                          key={area.id}
                          to={`/practices/${area.id}`}
                          onClick={() => setMobileOpen(false)}
                          className="block rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-[#F2EFE9] hover:text-[#0B132B]"
                        >
                          {area.title}
                        </AppLink>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <AppLink
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-3 inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B132B] px-5 py-3 text-sm font-semibold text-white"
              >
                <span>Schedule Strategy Call</span>
                <ArrowUpRight className="h-4 w-4 text-[#E6C27A]" />
              </AppLink>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
