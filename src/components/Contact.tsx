import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle } from 'lucide-react';
import { INTEREST_OPTIONS } from '../data/content';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/site';
import {
  InquiryPayload,
  buildMailtoInquiryUrl,
  buildWhatsAppInquiryUrl,
  formatInquirySummary,
  submitInquiry,
} from '../lib/inquiryService';
import { PixelSpark } from './PixelAccents';

const EASE_EDITORIAL = [0.16, 1, 0.3, 1] as const;

type FormErrors = Partial<Record<keyof InquiryPayload, string>>;

const INITIAL_FORM: InquiryPayload = {
  name: '',
  brand: '',
  email: '',
  phone: '',
  interest: INTEREST_OPTIONS[0],
  message: '',
};

export const Contact: React.FC = () => {
  const [form, setForm] = useState<InquiryPayload>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [outcome, setOutcome] = useState<
    | { type: 'idle' }
    | { type: 'submitted' }
    | { type: 'handoff'; reason?: string }
  >({ type: 'idle' });

  const validate = (): boolean => {
    const next: FormErrors = {};
    if (!form.name.trim()) {
      next.name = 'Please enter your name.';
    }
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s\-()]{7,20}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please share a short note about your collaboration (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (
    field: keyof InquiryPayload,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (outcome.type !== 'idle') {
      setOutcome({ type: 'idle' });
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const result = await submitInquiry(form);
    setIsSubmitting(false);

    if (result.status === 'submitted') {
      setOutcome({ type: 'submitted' });
      setForm(INITIAL_FORM);
    } else if (result.status === 'endpoint-unconfigured') {
      setOutcome({
        type: 'handoff',
        reason:
          'Direct email delivery is not connected yet on this preview. Your validated inquiry is ready below—send it instantly via Email, WhatsApp, or copy it directly.',
      });
    } else {
      setOutcome({ type: 'handoff', reason: result.message });
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatInquirySummary(form));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'w-full bg-transparent border-b border-[#F6F5F0]/25 focus:border-[#01949A] py-3.5 text-[16px] text-[#F6F5F0] placeholder:text-[#DBE8D8]/45 focus:outline-none transition-colors rounded-none';

  return (
    <section
      id="contact"
      className="relative bg-[#161B1A] text-[#F6F5F0] py-20 md:py-28 lg:py-36 overflow-hidden editorial-grid-lines-dark"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Editorial Statement */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE_EDITORIAL }}
            className="lg:col-span-5"
          >
            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-condensed text-[28px] md:text-[34px] font-semibold text-[#01949A] tabular-nums leading-none">
                04
              </span>
              <span className="text-[14px] font-semibold tracking-[0.04em] text-[#DBE8D8]/75">
                Start a Conversation
              </span>
            </div>

            <h2 className="font-editorial text-[clamp(2.7rem,5.2vw,4.7rem)] leading-[0.95] tracking-[-0.025em] text-[#F6F5F0]">
              Let&apos;s create something{' '}
              <em className="italic font-normal text-[#01949A]">worth talking about.</em>
            </h2>

            <p className="mt-7 text-[17px] md:text-[18px] leading-[1.68] text-[#DBE8D8]/85 max-w-[440px]">
              Whether you&apos;re a brand looking for the right creators or a creator looking for
              meaningful collaborations, let&apos;s start a conversation.
            </p>

            {/* Direct Contact Lines */}
            <div className="mt-12 border-t border-[#F6F5F0]/15 divide-y divide-[#F6F5F0]/15">
              <div className="py-5 flex items-center justify-between gap-4">
                <div>
                  <span className="block font-condensed text-[15px] tracking-[0.08em] uppercase text-[#DBE8D8]/60">
                    Email
                  </span>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-[17px] text-[#F6F5F0] hover:text-[#01949A] transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
                <Mail className="w-4 h-4 text-[#01949A] shrink-0" />
              </div>

              <div className="py-5 flex items-center justify-between gap-4">
                <div>
                  <span className="block font-condensed text-[15px] tracking-[0.08em] uppercase text-[#DBE8D8]/60">
                    WhatsApp
                  </span>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[17px] text-[#F6F5F0] hover:text-[#01949A] transition-colors tabular-nums"
                  >
                    {SITE_CONFIG.whatsappDisplay}
                  </a>
                </div>
                <MessageCircle className="w-4 h-4 text-[#01949A] shrink-0" />
              </div>

              <div className="py-5 flex items-center justify-between gap-4">
                <div>
                  <span className="block font-condensed text-[15px] tracking-[0.08em] uppercase text-[#DBE8D8]/60">
                    Markets
                  </span>
                  <span className="text-[17px] text-[#F6F5F0]">
                    Pakistan &amp; International
                  </span>
                </div>
                <PixelSpark className="w-4 h-4 text-[#01949A] shrink-0" />
              </div>
            </div>
          </motion.div>

          {/* Right Minimal Editorial Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
            className="lg:col-span-7 bg-[#202725] border border-[#F6F5F0]/14 p-7 sm:p-10 md:p-12"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13px] font-medium text-[#DBE8D8]/80 mb-1"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder="Your full name"
                    className={inputBase}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <p className="mt-2 text-[13px] text-[#F3B5A8]" role="alert">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-brand"
                    className="block text-[13px] font-medium text-[#DBE8D8]/80 mb-1"
                  >
                    Brand / Company
                  </label>
                  <input
                    id="contact-brand"
                    name="brand"
                    type="text"
                    value={form.brand}
                    onChange={(e) => handleChange('brand', e.target.value)}
                    placeholder="Label, studio, or creator handle"
                    className={inputBase}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-medium text-[#DBE8D8]/80 mb-1"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@brand.com"
                    className={inputBase}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <p className="mt-2 text-[13px] text-[#F3B5A8]" role="alert">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[13px] font-medium text-[#DBE8D8]/80 mb-1"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+92 300 000 0000"
                    className={inputBase}
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && (
                    <p className="mt-2 text-[13px] text-[#F3B5A8]" role="alert">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-interest"
                  className="block text-[13px] font-medium text-[#DBE8D8]/80 mb-1"
                >
                  I&apos;m interested in
                </label>
                <select
                  id="contact-interest"
                  name="interest"
                  value={form.interest}
                  onChange={(e) => handleChange('interest', e.target.value)}
                  className={`${inputBase} cursor-pointer bg-[#202725]`}
                >
                  {INTEREST_OPTIONS.map((option) => (
                    <option key={option} value={option} className="bg-[#161B1A] text-[#F6F5F0]">
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13px] font-medium text-[#DBE8D8]/80 mb-1"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell us about your upcoming collection, campaign timeline, or creator profile..."
                  className={`${inputBase} resize-y`}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <p className="mt-2 text-[13px] text-[#F3B5A8]" role="alert">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-2.5 bg-[#01949A] text-[#F6F5F0] px-8 py-4 text-[15px] font-semibold tracking-[0.02em] hover:bg-[#DBE8D8] hover:text-[#161B1A] transition-colors duration-200 disabled:opacity-60 cursor-pointer group"
                >
                  <span>{isSubmitting ? 'Preparing Inquiry...' : 'Send Inquiry'}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <span className="text-[13px] text-[#DBE8D8]/60">
                  Required fields marked with *
                </span>
              </div>

              {/* Honest Submission / Handoff Feedback */}
              <AnimatePresence>
                {outcome.type === 'submitted' && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="border border-[#01949A] bg-[#01949A]/15 p-5 text-[15px] text-[#F6F5F0]"
                    role="status"
                  >
                    Inquiry delivered through the configured endpoint. Thank you for reaching out to
                    COLLABRA.
                  </motion.div>
                )}

                {outcome.type === 'handoff' && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="border border-[#DBE8D8]/30 bg-[#161B1A] p-6 space-y-4"
                    role="status"
                  >
                    <p className="text-[15px] leading-[1.6] text-[#DBE8D8]">
                      {outcome.reason}
                    </p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoInquiryUrl(form)}
                        className="inline-flex items-center gap-2 bg-[#F6F5F0] text-[#161B1A] px-4 py-2.5 text-[13px] font-semibold hover:bg-[#01949A] hover:text-[#F6F5F0] transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Open in Email</span>
                      </a>
                      <a
                        href={buildWhatsAppInquiryUrl(form)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border border-[#01949A] text-[#DBE8D8] px-4 py-2.5 text-[13px] font-semibold hover:bg-[#01949A] hover:text-[#F6F5F0] transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Send via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-2 border border-[#F6F5F0]/25 text-[#F6F5F0] px-4 py-2.5 text-[13px] font-semibold hover:border-[#DBE8D8] transition-colors cursor-pointer"
                      >
                        {copied ? <Check className="w-4 h-4 text-[#01949A]" /> : <Copy className="w-4 h-4" />}
                        <span>{copied ? 'Copied' : 'Copy Inquiry'}</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
