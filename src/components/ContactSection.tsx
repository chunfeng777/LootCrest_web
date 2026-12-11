import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Building2 } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Strategic & Growth Consulting',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E6C27A]/35 to-transparent" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Corporate Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#E6C27A]">
              Initiate a Partnership
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Let&apos;s Architect Your{' '}
              <span className="font-serif italic font-semibold text-gold-gradient">
                Next Chapter
              </span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Share your objectives across consulting, digital marketing, brand identity, or
              corporate events. A senior partner will respond within one business day.
            </p>

            {/* Direct Contact Cards */}
            <div className="mt-8 space-y-4">
              <div className="glass-panel flex items-start gap-4 rounded-2xl p-5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6C27A]/30 bg-[#E6C27A]/10 text-[#E6C27A]">
                  <Building2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Legal Entity
                  </p>
                  <p className="mt-1 font-display text-base font-semibold text-white">
                    {COMPANY_INFO.legalName}
                  </p>
                  <p className="text-xs text-slate-400">
                    Registered &amp; Operating in {COMPANY_INFO.jurisdiction}
                  </p>
                </div>
              </div>

              <div className="glass-panel flex items-start gap-4 rounded-2xl p-5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E6C27A]/30 bg-[#E6C27A]/10 text-[#E6C27A]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                    Registered &amp; Operating Address
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {COMPANY_INFO.addressLine1}
                    <br />
                    {COMPANY_INFO.addressLine2}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="glass-panel flex items-start gap-3.5 rounded-2xl p-5 transition-colors hover:border-[#E6C27A]/45"
                >
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#E6C27A]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Email
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">{COMPANY_INFO.email}</p>
                  </div>
                </a>

                <a
                  href={COMPANY_INFO.phoneHref}
                  className="glass-panel flex items-start gap-3.5 rounded-2xl p-5 transition-colors hover:border-[#E6C27A]/45"
                >
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E6C27A]" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                      Telephone
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      {COMPANY_INFO.phoneDisplay}
                    </p>
                  </div>
                </a>
              </div>

              <div className="flex items-center gap-2.5 px-1 pt-1 text-xs text-slate-400">
                <Clock className="h-4 w-4 text-[#E6C27A]" />
                <span>Business Hours: Monday – Friday, 9:00 AM – 6:00 PM MST</span>
              </div>
            </div>
          </div>

          {/* Right Inquiry Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="glass-panel rounded-3xl p-7 sm:p-10"
            >
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-14 text-center">
                  <div className="inline-flex h-16 w-16 items-center justify-center rounded-full border border-[#E6C27A]/40 bg-[#E6C27A]/15 text-[#E6C27A]">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-white">
                    Inquiry Received
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300">
                    Thank you, <span className="font-semibold text-white">{formData.name}</span>.
                    Our advisory team has logged your request regarding{' '}
                    <span className="text-[#E6C27A]">{formData.service}</span> and will reach out to{' '}
                    <span className="font-semibold text-white">{formData.email}</span> within one
                    business day.
                  </p>
                  <div className="mt-7 flex flex-wrap justify-center gap-3">
                    <a
                      href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                        `Consultation Request — ${formData.company || formData.name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${formData.name}\nCompany: ${formData.company}\nService: ${formData.service}\n\n${formData.message}`
                      )}`}
                      className="rounded-full bg-gradient-to-r from-[#E6C27A] to-[#C69742] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#07080D]"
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
                          service: 'Strategic & Growth Consulting',
                          message: '',
                        });
                      }}
                      className="rounded-full border border-white/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-200 hover:border-[#E6C27A]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      Request a Strategy Consultation
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      All inquiries are protected under mutual confidentiality.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-300"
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
                        className="mt-2 w-full rounded-xl border border-white/15 bg-[#06070B]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#E6C27A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-300"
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
                        className="mt-2 w-full rounded-xl border border-white/15 bg-[#06070B]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#E6C27A] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-300"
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
                        className="mt-2 w-full rounded-xl border border-white/15 bg-[#06070B]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#E6C27A] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-300"
                      >
                        Primary Area of Interest
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="mt-2 w-full rounded-xl border border-white/15 bg-[#06070B]/80 px-4 py-3 text-sm text-white focus:border-[#E6C27A] focus:outline-none"
                      >
                        <option>Strategic &amp; Growth Consulting</option>
                        <option>Digital Marketing &amp; Performance</option>
                        <option>Experiential Events &amp; Activations</option>
                        <option>Brand Identity &amp; Creative Studio</option>
                        <option>PR, Comms &amp; Partnerships</option>
                        <option>Data Analytics &amp; Automation</option>
                        <option>Integrated Multi-Discipline Retainer</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-slate-300"
                    >
                      Project Goals &amp; Timeline *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about your upcoming launch, growth targets, or corporate event..."
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#06070B]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#E6C27A] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-shimmer relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-[#E6C27A] via-[#F3D693] to-[#C69742] px-6 py-4 text-sm font-semibold text-[#07080D] shadow-[0_0_28px_rgba(230,194,122,0.3)] transition-transform duration-200 hover:scale-[1.01]"
                  >
                    <span>Submit Consultation Request</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
