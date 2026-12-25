import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio.js';
import { GithubIcon, LinkedInIcon } from './SocialIcons.jsx';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ kind: 'idle' });
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!EMAIL_RE.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (form.subject.trim().length < 3) next.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10)
      next.message = 'Please enter a message of at least 10 characters.';
    return next;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        kind: 'error',
        message: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    // If a real form endpoint is configured via VITE_CONTACT_ENDPOINT, submit via POST.
    if (PROFILE.contactEndpoint) {
      setStatus({ kind: 'submitting' });
      try {
        const res = await fetch(PROFILE.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Submission failed with status ${res.status}`);
        }

        setStatus({
          kind: 'sent',
          message: 'Your message was submitted through the configured form endpoint. Thank you!',
        });
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus({
          kind: 'error',
          message: `Could not reach the configured form service. Please email me directly at ${PROFILE.email}.`,
        });
      }
      return;
    }

    // Honest client-only fallback: open a pre-filled mailto draft instead of faking backend delivery.
    const subjectEncoded = encodeURIComponent(form.subject.trim());
    const bodyEncoded = encodeURIComponent(
      `Hi Sudarshan,\n\n${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    );
    const mailtoHref = `mailto:${PROFILE.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;
    window.location.href = mailtoHref;

    setStatus({
      kind: 'mailto',
      message:
        'No backend form service is connected yet, so your email client was opened with a pre-filled draft. You can also copy the email address on the left.',
    });
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.2em] text-cyan-300 uppercase">
              <span className="h-px w-6 bg-cyan-400/60" />
              Get In Touch
            </span>

            <h2
              id="contact-heading"
              className="font-display mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem]"
            >
              Let&apos;s Build Something <span className="text-gradient-ai">Intelligent.</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
              Have an interesting opportunity, project, or idea? I&apos;d love to connect and
              explore how we can build something impactful together.
            </p>

            {/* Contact Info Cards */}
            <div className="mt-8 space-y-3.5">
              <div className="glass-panel flex items-center justify-between gap-3 rounded-2xl p-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3.5 text-slate-200 transition-colors hover:text-cyan-200"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/25 bg-cyan-500/10 text-cyan-300">
                    <Mail className="h-4.5 w-4.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                      Email
                    </p>
                    <p className="truncate text-sm font-medium">{PROFILE.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-300" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="glass-panel flex items-center gap-3.5 rounded-2xl p-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10 text-violet-300">
                  <MapPin className="h-4.5 w-4.5" />
                </span>
                <div>
                  <p className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    Location
                  </p>
                  <p className="text-sm font-medium text-slate-200">{PROFILE.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:bg-white/[0.07] hover:text-white"
              >
                <GithubIcon className="h-4 w-4 text-cyan-300" />
                <span>GitHub</span>
              </a>

              {PROFILE.linkedin && (
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2.5 text-xs font-medium text-slate-200 transition-colors hover:border-blue-400/40 hover:bg-white/[0.07] hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4 text-blue-300" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column – Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-slate-300">Send a Message</span>
                {!PROFILE.contactEndpoint && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] text-blue-200">
                    <Info className="h-3 w-3" />
                    Opens email draft (no backend connected)
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`w-full rounded-xl border bg-[#060911]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none ${
                      errors.name ? 'border-rose-400/60' : 'border-white/[0.1]'
                    }`}
                  />
                  {errors.name && (
                    <p id="contact-name-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`w-full rounded-xl border bg-[#060911]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none ${
                      errors.email ? 'border-rose-400/60' : 'border-white/[0.1]'
                    }`}
                  />
                  {errors.email && (
                    <p id="contact-email-error" className="mt-1.5 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  placeholder="Opportunity, collaboration, or project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  className={`w-full rounded-xl border bg-[#060911]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none ${
                    errors.subject ? 'border-rose-400/60' : 'border-white/[0.1]'
                  }`}
                />
                {errors.subject && (
                  <p id="contact-subject-error" className="mt-1.5 text-xs text-rose-300">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-[11px] font-medium tracking-wider text-slate-300 uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me about the role, project, or idea..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`w-full resize-y rounded-xl border bg-[#060911]/80 px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-cyan-400/60 focus:outline-none ${
                    errors.message ? 'border-rose-400/60' : 'border-white/[0.1]'
                  }`}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-xs text-rose-300">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Status Banner */}
              {status.kind !== 'idle' && status.kind !== 'submitting' && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`mt-5 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs leading-relaxed ${
                    status.kind === 'sent'
                      ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                      : status.kind === 'mailto'
                        ? 'border-cyan-400/30 bg-cyan-500/10 text-cyan-100'
                        : 'border-rose-400/30 bg-rose-500/10 text-rose-200'
                  }`}
                >
                  {status.kind === 'sent' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : status.kind === 'mailto' ? (
                    <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status.kind === 'submitting'}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_12px_32px_-10px_rgba(34,211,238,0.5)] transition-all hover:opacity-95 disabled:opacity-60"
                >
                  {status.kind === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <span className="font-mono text-[10.5px] text-slate-500">
                  Response via {PROFILE.email}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
