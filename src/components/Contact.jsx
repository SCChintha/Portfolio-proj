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
      className="border-t border-slate-200/70 bg-slate-100/50 py-20 sm:py-24 dark:border-slate-800/70 dark:bg-slate-950/40"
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
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-teal-300">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${profileData.email}`}
                      className="mt-1 block truncate text-sm font-semibold text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-teal-300"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-teal-400/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" aria-hidden="true" />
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

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href={callHref}
                    className="mt-1 block text-sm font-semibold text-slate-900 hover:text-indigo-600 dark:text-slate-100 dark:hover:text-teal-300"
                  >
                    {phoneDisplay}
                  </a>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chat on WhatsApp"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-500"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={callHref}
                      aria-label={`Call ${phoneDisplay}`}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-indigo-400 hover:text-indigo-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-teal-400/60 dark:hover:text-teal-300"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      Call Now
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-slate-900/80">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-teal-300">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    Location
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {profileData.location}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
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
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-indigo-500/50"
              >
                <GitHubIcon className="h-5 w-5 text-slate-800 dark:text-slate-200" />
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Code</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">GitHub</p>
                </div>
              </a>

              <a
                href={profileData.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-300 dark:border-slate-800 dark:bg-slate-900/80 dark:hover:border-teal-400/50"
              >
                <LinkedInIcon className="h-5 w-5 text-indigo-600 dark:text-teal-400" />
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400">Network</p>
                  <p className="text-sm font-bold text-slate-900 dark:text-slate-100">LinkedIn</p>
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
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8 dark:border-slate-800 dark:bg-slate-900/85"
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
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Name <span aria-hidden="true" className="text-rose-500">*</span>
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
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-teal-400 dark:focus:bg-slate-950"
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                  >
                    Email <span aria-hidden="true" className="text-rose-500">*</span>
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
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-teal-400 dark:focus:bg-slate-950"
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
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
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-teal-400 dark:focus:bg-slate-950"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
                >
                  Message <span aria-hidden="true" className="text-rose-500">*</span>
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
                  className="w-full resize-y rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-colors focus:border-indigo-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-teal-400 dark:focus:bg-slate-950"
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Feedback Banners */}
              {submitState === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-teal-200 bg-teal-50 p-3.5 text-sm text-teal-900 dark:border-teal-500/30 dark:bg-teal-500/10 dark:text-teal-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Thanks for reaching out! Your message has been sent successfully.</span>
                </div>
              )}

              {submitState === 'preview-sent' && (
                <div
                  role="status"
                  className="mt-5 flex flex-col gap-2 rounded-xl border border-indigo-200 bg-indigo-50 p-3.5 text-xs leading-relaxed text-indigo-950 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-200"
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-teal-400" aria-hidden="true" />
                    <span>
                      <strong>Demo validation passed!</strong> Add your Formspree endpoint or EmailJS IDs in{' '}
                      <code className="font-mono">src/data/profile.js</code> to deliver submissions to your inbox.
                    </span>
                  </div>
                  <div>
                    <a
                      href={mailtoFallbackHref}
                      className="inline-flex items-center gap-1 font-semibold underline hover:text-indigo-700 dark:hover:text-teal-300"
                    >
                      Or send via your default email client
                    </a>
                  </div>
                </div>
              )}

              {submitState === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-sm text-rose-900 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Delivered privately via Supabase
                </p>

                <button
                  type="submit"
                  disabled={submitState === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition-all hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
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
