import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { profileData as defaultProfileData } from '../data/profile';
import { supabase } from '../lib/supabase';
import { SectionHeading } from './SectionHeading';
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from './SocialIcons';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
  // Hidden honeypot field to catch basic bots
  website: '',
};

export function Contact({ profile }) {
  const profileData = profile || defaultProfileData;
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [submitState, setSubmitState] = useState('idle');
  const [submitError, setSubmitError] = useState('');
  const [copied, setCopied] = useState(false);

  const validate = (data) => {
    const nextErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    } else if (data.name.trim().length > 120) {
      nextErrors.name = 'Name must be 120 characters or fewer.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please include a short message (at least 10 characters).';
    } else if (data.message.trim().length > 4000) {
      nextErrors.message = 'Message must be 4000 characters or fewer.';
    }
    return nextErrors;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitState('submitting');

    // Silently discard automated bot submissions that populate the hidden field
    if (values.website.trim()) {
      await new Promise((resolve) => window.setTimeout(resolve, 250));
      setSubmitState('success');
      setValues(INITIAL_VALUES);
      return;
    }

    const { formspreeEndpoint, emailJs } = profileData.contact;
    const hasFormspree = Boolean(formspreeEndpoint && formspreeEndpoint.startsWith('https://'));
    const hasEmailJs = Boolean(
      emailJs.serviceId && emailJs.templateId && emailJs.publicKey,
    );

    try {
      if (supabase) {
        // NOTE: Do NOT chain .select() here — anon visitors only have INSERT permission on `messages`.
        const { error: insertError } = await supabase.from('messages').insert([
          {
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim().slice(0, 200),
            message: values.message.trim(),
          },
        ]);
        if (insertError) {
          throw new Error(
            insertError.message || 'Unable to send your message right now. Please try email directly.',
          );
        }
        setSubmitState('success');
        setValues(INITIAL_VALUES);
      } else if (hasFormspree) {
        const res = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            subject: values.subject.trim() || `Portfolio inquiry from ${values.name.trim()}`,
            message: values.message.trim(),
          }),
        });
        if (!res.ok) {
          throw new Error('Unable to send via Formspree. Please try email directly.');
        }
        setSubmitState('success');
        setValues(INITIAL_VALUES);
      } else if (hasEmailJs) {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailJs.serviceId,
            template_id: emailJs.templateId,
            user_id: emailJs.publicKey,
            template_params: {
              from_name: values.name.trim(),
              from_email: values.email.trim(),
              subject: values.subject.trim() || 'Portfolio Contact',
              message: values.message.trim(),
            },
          }),
        });
        if (!res.ok) {
          throw new Error('Unable to send via EmailJS. Please try email directly.');
        }
        setSubmitState('success');
        setValues(INITIAL_VALUES);
      } else {
        // Sample template preview mode when Formspree / EmailJS keys are not yet configured
        await new Promise((resolve) => window.setTimeout(resolve, 450));
        setSubmitState('preview-sent');
        setValues(INITIAL_VALUES);
      }
    } catch (err) {
      setSubmitState('error');
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Something went wrong while sending your message.',
      );
    }
  };

  const mailtoFallbackHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry',
  )}`;
  const rawPhone = (profileData.phone || '+919666464284').replace(/[^\d+]/g, '');
  const waDigits = rawPhone.replace(/\D/g, '');
  const phoneDisplay = profileData.phoneDisplay || '+91 96664 64284';
  const callHref = `tel:${rawPhone}`;
  const whatsappHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    `Hi ${profileData.name}, I visited your portfolio and would like to connect!`,
  )}`;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[#E7E5E4] bg-[#FAF9F6] py-20 sm:py-24 dark:border-[#2E2925] dark:bg-[#141210]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow="06 // Contact"
          title="Let's build something together"
          subtitle="Have an internship opportunity, hackathon collaboration, or engineering question? Reach out directly or send a message below."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Contact Info Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#D97706]/60 dark:border-[#2E2925] dark:bg-[#1C1917]">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] text-[#D97706] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F59E0B]">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A] dark:text-[#A8A29E]">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="mt-1 block truncate text-sm font-semibold text-[#18181B] transition-colors hover:text-[#B45309] dark:text-[#F5F1EA] dark:hover:text-[#F59E0B]"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#D97706]/60 dark:border-[#2E2925] dark:bg-[#1C1917]">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#D97706]/30 bg-[#FEF3C7] text-[#B45309] dark:border-[#F59E0B]/30 dark:bg-[#D97706]/15 dark:text-[#F59E0B]">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A] dark:text-[#A8A29E]">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={callHref}
                    className="mt-1 block text-sm font-semibold text-[#18181B] transition-colors hover:text-[#B45309] dark:text-[#F5F1EA] dark:hover:text-[#F59E0B]"
                  >
                    {phoneDisplay}
                  </a>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat on WhatsApp"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#D97706] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#B45309]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={callHref}
                      aria-label={`Call ${phoneDisplay}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E7E5E4] bg-white px-3.5 py-2 text-xs font-semibold text-[#18181B] transition-colors duration-200 hover:border-[#D97706] hover:bg-[#FEF3C7] hover:text-[#92400E] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA] dark:hover:border-[#D97706] dark:hover:bg-[#292218]"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call Now
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs transition-colors duration-200 hover:border-[#D97706]/60 dark:border-[#2E2925] dark:bg-[#1C1917]">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E7E5E4] bg-[#F5F1EA] text-[#18181B] dark:border-[#2E2925] dark:bg-[#24201C] dark:text-[#F5F1EA]">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#71717A] dark:text-[#A8A29E]">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#18181B] dark:text-[#F5F1EA]">
                    {profileData.location}
                  </p>
                  <p className="mt-0.5 text-xs text-[#71717A] dark:text-[#A8A29E]">
                    {profileData.availability}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <a
                href={profileData.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[#E7E5E4] bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706] hover:bg-[#FEF3C7]/40 dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/70"
              >
                <GitHubIcon className="h-5 w-5 text-[#18181B] dark:text-[#F5F1EA]" />
                <div>
                  <p className="text-xs text-[#71717A] dark:text-[#A8A29E]">Code</p>
                  <p className="text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">GitHub</p>
                </div>
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-[#E7E5E4] bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97706] hover:bg-[#FEF3C7]/40 dark:border-[#2E2925] dark:bg-[#1C1917] dark:hover:border-[#D97706]/70"
              >
                <LinkedInIcon className="h-5 w-5 text-[#D97706] dark:text-[#F59E0B]" />
                <div>
                  <p className="text-xs text-[#71717A] dark:text-[#A8A29E]">Network</p>
                  <p className="text-sm font-bold text-[#18181B] dark:text-[#F5F1EA]">LinkedIn</p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Contact Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-2xl border border-[#E7E5E4] bg-white p-6 shadow-xs sm:p-8 dark:border-[#2E2925] dark:bg-[#1C1917]"
            >
              {/* Hidden honeypot field for spam bots */}
              <div aria-hidden="true" className="hidden">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
                />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#D6D3D1]"
                  >
                    Name <span aria-hidden="true" className="text-[#B91C1C] dark:text-[#F87171]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, name: e.target.value }));
                      if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] placeholder-[#71717A] transition-colors duration-200 focus:border-[#D97706] focus:bg-white focus:outline-none dark:border-[#2E2925] dark:bg-[#141210] dark:text-[#F5F1EA] dark:placeholder-[#78716C] dark:focus:border-[#F59E0B] dark:focus:bg-[#1C1917]"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#F87171]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#D6D3D1]"
                  >
                    Email <span aria-hidden="true" className="text-[#B91C1C] dark:text-[#F87171]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, email: e.target.value }));
                      if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] placeholder-[#71717A] transition-colors duration-200 focus:border-[#D97706] focus:bg-white focus:outline-none dark:border-[#2E2925] dark:bg-[#141210] dark:text-[#F5F1EA] dark:placeholder-[#78716C] dark:focus:border-[#F59E0B] dark:focus:bg-[#1C1917]"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#F87171]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#D6D3D1]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => setValues((v) => ({ ...v, subject: e.target.value }))}
                  placeholder="Internship opportunity / Project collaboration"
                  className="w-full rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] placeholder-[#71717A] transition-colors duration-200 focus:border-[#D97706] focus:bg-white focus:outline-none dark:border-[#2E2925] dark:bg-[#141210] dark:text-[#F5F1EA] dark:placeholder-[#78716C] dark:focus:border-[#F59E0B] dark:focus:bg-[#1C1917]"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#18181B] dark:text-[#D6D3D1]"
                >
                  Message <span aria-hidden="true" className="text-[#B91C1C] dark:text-[#F87171]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => {
                    setValues((v) => ({ ...v, message: e.target.value }));
                    if (errors.message) setErrors((err) => ({ ...err, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Tell me a bit about your team, role, or project..."
                  className="w-full resize-y rounded-xl border border-[#E7E5E4] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#18181B] placeholder-[#71717A] transition-colors duration-200 focus:border-[#D97706] focus:bg-white focus:outline-none dark:border-[#2E2925] dark:bg-[#141210] dark:text-[#F5F1EA] dark:placeholder-[#78716C] dark:focus:border-[#F59E0B] dark:focus:bg-[#1C1917]"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-[#B91C1C] dark:text-[#F87171]">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banners */}
              {submitState === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#D97706]/35 bg-[#FEF3C7] p-3.5 text-sm text-[#92400E] dark:border-[#F59E0B]/30 dark:bg-[#D97706]/15 dark:text-[#FCD34D]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Thanks for reaching out! Your message has been sent successfully.</span>
                </div>
              )}

              {submitState === 'preview-sent' && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-2 rounded-xl border border-[#D97706]/35 bg-[#FEF3C7] p-3.5 text-xs leading-relaxed text-[#78350F] dark:border-[#F59E0B]/30 dark:bg-[#D97706]/15 dark:text-[#FCD34D]"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309] dark:text-[#F59E0B]" aria-hidden="true" />
                    <span>
                      <strong>Demo validation passed!</strong> Add your Formspree endpoint or EmailJS IDs in{' '}
                      <code className="font-mono">src/data/profile.js</code> to deliver submissions to your inbox.
                    </span>
                  </div>
                  <div>
                    <a
                      href={mailtoFallbackHref}
                      className="inline-flex items-center gap-1 font-semibold underline hover:text-[#18181B] dark:hover:text-[#F5F1EA]"
                    >
                      Or send via your default email client
                    </a>
                  </div>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#DC2626]/30 bg-[#FEF2F2] p-3.5 text-sm text-[#B91C1C] dark:border-[#F87171]/30 dark:bg-[#7F1D1D]/20 dark:text-[#FCA5A5]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-[#71717A] dark:text-[#A8A29E]">
                  Delivered privately via Supabase
                </p>

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D97706] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition-all duration-200 hover:bg-[#B45309] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitState === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
