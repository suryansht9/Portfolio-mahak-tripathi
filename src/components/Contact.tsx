import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Linkedin, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useProfile } from '../context/ProfileContext';
import { type ProfileData, safeUrl } from '../types/profile';
import { SectionHeader } from './SectionHeader';

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

interface ContactProps {
  profileOverride?: ProfileData;
}

export function Contact({ profileOverride }: ContactProps) {
  const { profile: ctxProfile } = useProfile();
  const profile = profileOverride ?? ctxProfile;

  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (): boolean => {
    const next: Partial<FormState> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) next.subject = 'Please add a subject.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const firstName = profile.fullName.split(' ')[0] || profile.fullName;
    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Hello ${firstName},\n\n${form.message.trim()}\n\nBest regards,\n${form.fullName.trim()}\n${form.email.trim()}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard API may be unavailable in some contexts
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#142B49] py-24 text-white sm:py-28 lg:py-32"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#4779A8]/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#203F63]/70 blur-[110px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="LET'S CONNECT"
              title="Great organizations are built by great people."
              subtitle="Let's connect and explore opportunities to create meaningful workplace experiences together."
              light
            />

            <div className="mt-10 space-y-4">
              {/* Email */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-4 backdrop-blur-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex min-w-0 items-center gap-3.5 text-sm text-white transition-colors hover:text-[#9DC0E0]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4779A8]/25 text-[#9DC0E0]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#9DC0E0]">Email</p>
                    <p className="truncate font-medium">{profile.email}</p>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-[#CBD7E6] transition-colors hover:bg-white/10 hover:text-white"
                >
                  {copiedEmail ? (
                    <Check className="h-4 w-4 text-emerald-300" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Phone (only rendered if enabled in public contact settings) */}
              {profile.showPhonePublicly !== false && profile.phoneDisplay && (
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="flex items-center gap-3.5 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-4 text-sm text-white backdrop-blur-sm transition-colors hover:border-[#6D9BC4]/60 hover:bg-white/[0.1]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4779A8]/25 text-[#9DC0E0]">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#9DC0E0]">Phone</p>
                    <p className="font-medium">{profile.phoneDisplay}</p>
                  </div>
                </a>
              )}

              {/* LinkedIn */}
              <a
                href={safeUrl(profile.linkedinUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3.5 rounded-xl border border-white/15 bg-white/[0.06] px-5 py-4 text-sm text-white backdrop-blur-sm transition-colors hover:border-[#6D9BC4]/60 hover:bg-white/[0.1]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#4779A8]/25 text-[#9DC0E0]">
                    <Linkedin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.14em] text-[#9DC0E0]">
                      LinkedIn
                    </p>
                    <p className="font-medium">{profile.fullName}</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#9DC0E0] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {profile.currentLocation && (
                <div className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm text-[#CBD7E6]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#9DC0E0]" />
                  <span>{profile.currentLocation}</span>
                </div>
              )}

              {/* Additional social links from Admin Panel */}
              {profile.socialLinks.filter((s) => s.label && s.url).length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {profile.socialLinks
                    .filter((s) => s.label && s.url)
                    .map((link) => (
                      <a
                        key={link.id}
                        href={safeUrl(link.url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-white/20"
                      >
                        {link.label}
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                </div>
              )}
            </div>

            {/* Direct CTA buttons */}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#142B49] transition-all hover:-translate-y-0.5 hover:bg-[#EEF3F9]"
              >
                <Mail className="h-4 w-4" />
                Send an Email
              </a>
              <a
                href={safeUrl(profile.linkedinUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-white/20"
              >
                <Linkedin className="h-4 w-4" />
                Connect on LinkedIn
              </a>
              {profile.showPhonePublicly !== false && profile.phoneDisplay && (
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-transparent px-5 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:bg-white/10"
                >
                  <Phone className="h-4 w-4" />
                  Call Me
                </a>
              )}
            </div>
          </div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl bg-white p-7 text-[#202A35] shadow-2xl shadow-black/20 sm:p-10">
              <h3 className="font-heading text-xl font-bold text-[#142B49]">Send a Message</h3>
              <p className="mt-1.5 text-sm text-[#697586]">
                Complete the form below to open a pre-addressed email draft directly to{' '}
                {profile.fullName.split(' ')[0] || profile.fullName}.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#203F63]"
                    >
                      Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        setErrors((prev) => ({ ...prev, fullName: undefined }));
                        setSubmitted(false);
                      }}
                      placeholder="Your full name"
                      className="w-full rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-4 py-3 text-sm text-[#202A35] placeholder:text-[#8B96A5] focus:border-[#4779A8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4779A8]/20"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#203F63]"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, email: e.target.value }));
                        setErrors((prev) => ({ ...prev, email: undefined }));
                        setSubmitted(false);
                      }}
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-4 py-3 text-sm text-[#202A35] placeholder:text-[#8B96A5] focus:border-[#4779A8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4779A8]/20"
                    />
                    {errors.email && <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#203F63]"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, subject: e.target.value }));
                      setErrors((prev) => ({ ...prev, subject: undefined }));
                      setSubmitted(false);
                    }}
                    placeholder="Regarding an HR opportunity or inquiry"
                    className="w-full rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-4 py-3 text-sm text-[#202A35] placeholder:text-[#8B96A5] focus:border-[#4779A8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4779A8]/20"
                  />
                  {errors.subject && <p className="mt-1.5 text-xs text-red-600">{errors.subject}</p>}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.12em] text-[#203F63]"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, message: e.target.value }));
                      setErrors((prev) => ({ ...prev, message: undefined }));
                      setSubmitted(false);
                    }}
                    placeholder="Share details about your inquiry..."
                    className="w-full resize-y rounded-lg border border-[#D8E5F2] bg-[#F7F9FC] px-4 py-3 text-sm text-[#202A35] placeholder:text-[#8B96A5] focus:border-[#4779A8] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4779A8]/20"
                  />
                  {errors.message && <p className="mt-1.5 text-xs text-red-600">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#142B49] px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#203F63] focus:outline-none focus:ring-2 focus:ring-[#4779A8] focus:ring-offset-2 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email Message</span>
                </button>

                {submitted && (
                  <p
                    role="status"
                    className="rounded-lg border border-[#D8E5F2] bg-[#EEF3F9] px-4 py-3 text-sm text-[#142B49]"
                  >
                    Your default email client has been opened with your message addressed to{' '}
                    <strong>{profile.email}</strong>. If no email app opened, please use the{' '}
                    <strong>Send an Email</strong> button or copy the address directly.
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
