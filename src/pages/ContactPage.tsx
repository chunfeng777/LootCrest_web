import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { useRouter } from '../router/RouterContext';

export const ContactPage: React.FC = () => {
  const { preselectedService } = useRouter();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: preselectedService || 'Business & Go-To-Market Consulting',
    message: '',
  });

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-32 pb-24 lg:pt-40 lg:pb-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Corporate Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#B88635]">
              Contact {COMPANY_INFO.legalName}
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#0B132B] sm:text-5xl">
              Discuss Your{' '}
              <span className="font-serif italic font-semibold text-bronze-gradient">
                Commercial Goals
              </span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share your objectives across consulting, digital marketing, corporate events, or brand
              communications. A senior director will respond within one business day.
            </p>

            <div className="mt-8 space-y-4">
              <div className="editorial-card flex items-start gap-4 rounded-2xl p-5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B132B] text-[#E6C27A]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Legal Entity
                  </p>
                  <p className="mt-1 font-display text-base font-bold text-[#0B132B]">
                    {COMPANY_INFO.legalName}
                  </p>
                  <p className="text-xs text-slate-500">
                    Registered &amp; Operating in {COMPANY_INFO.jurisdiction}
                  </p>
                </div>
              </div>

              <div className="editorial-card flex items-start gap-4 rounded-2xl p-5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B132B] text-[#E6C27A]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Registered &amp; Operating Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#0B132B]">
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="editorial-card flex items-start gap-3.5 rounded-2xl p-5 transition-colors hover:border-[#B88635]"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#B88635]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Email
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0B132B]">
                      {COMPANY_INFO.email}
                    </p>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="editorial-card flex items-start gap-3.5 rounded-2xl p-5 transition-colors hover:border-[#B88635]"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#B88635]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Telephone
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0B132B]">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              <div className="flex items-center gap-2.5 px-1 pt-1 text-xs text-slate-500">
                <Clock className="h-4 w-4 text-[#B88635]" />
                <span>Business Hours: Monday – Friday, 9:00 AM – 6:00 PM MST</span>
              </div>
            </div>
          </div>

          {/* Right Consultation Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="editorial-card rounded-3xl p-7 sm:p-10"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#0B132B] text-[#E6C27A]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-bold text-[#0B132B]">
                    Consultation Request Logged
                  </h2>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you, <span className="font-semibold text-[#0B132B]">{formData.name}</span>
                    . Our team has received your inquiry regarding{' '}
                    <span className="font-semibold text-[#B88635]">{formData.service}</span> and
                    will contact{' '}
                    <span className="font-semibold text-[#0B132B]">{formData.email}</span> within
                    one business day.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        `Consultation Request — ${formData.company || formData.name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${formData.name}\nCompany: ${formData.company}\nPractice: ${formData.service}\n\n${formData.message}`
                      )}`}
                      className="rounded-full bg-[#0B132B] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#162244]"
                    >
                      Send Copy via Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          service: 'Business & Go-To-Market Consulting',
                          message: '',
                        });
                      }}
                      className="rounded-full border border-[#0B132B]/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0B132B] hover:border-[#0B132B]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#0B132B]">
                      Request a Strategy Consultation
                    </h2>
                    <p className="mt-1 text-sm text-slate-500">
                      All business inquiries are treated under strict confidentiality.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0B132B]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="mt-2 w-full rounded-xl border border-[#0B132B]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0B132B] placeholder:text-slate-400 focus:border-[#B88635] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0B132B]"
                      >
                        Work Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="mt-2 w-full rounded-xl border border-[#0B132B]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0B132B] placeholder:text-slate-400 focus:border-[#B88635] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0B132B]"
                      >
                        Company / Organization *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Acme Enterprise Inc."
                        className="mt-2 w-full rounded-xl border border-[#0B132B]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0B132B] placeholder:text-slate-400 focus:border-[#B88635] focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0B132B]"
                      >
                        Practice Area
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="mt-2 w-full rounded-xl border border-[#0B132B]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0B132B] focus:border-[#B88635] focus:bg-white focus:outline-none"
                      >
                        <option>Business &amp; Go-To-Market Consulting</option>
                        <option>Digital Marketing &amp; Lead Generation</option>
                        <option>Corporate Events &amp; Trade Show Management</option>
                        <option>Brand Strategy &amp; Corporate Communications</option>
                        <option>Integrated Multi-Practice Retainer</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#0B132B]"
                    >
                      Project Scope &amp; Timeline *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your upcoming consulting engagement, marketing campaign, or corporate event..."
                      className="mt-2 w-full rounded-xl border border-[#0B132B]/15 bg-[#FAF9F6] px-4 py-3 text-sm text-[#0B132B] placeholder:text-slate-400 focus:border-[#B88635] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-shimmer relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#0B132B] px-6 py-4 text-sm font-semibold text-white shadow-[0_14px_30px_-10px_rgba(11,19,43,0.45)] transition-all duration-200 hover:bg-[#162244]"
                  >
                    <span>Submit Consultation Request</span>
                    <Send className="h-4 w-4 text-[#E6C27A]" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
