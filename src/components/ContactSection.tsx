import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { DEVELOPER } from '../data/portfolio';
import { ProfileAvatar } from './ProfileAvatar';

type BusinessType =
  | 'Coaching Institute'
  | 'Salon or Beauty Studio'
  | 'Local Business'
  | 'Other';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [businessType, setBusinessType] =
    useState<BusinessType>('Coaching Institute');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) {
      next.name = 'Please enter your name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message =
        'Share a short note (at least 10 characters) about your website.';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const mailtoDraft = `mailto:${DEVELOPER.email}?subject=${encodeURIComponent(
    `Website Inquiry — ${businessType}`
  )}&body=${encodeURIComponent(
    `Hi Srishti,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\nBusiness Type: ${businessType}\n\nProject Details:\n${message.trim()}`
  )}`;

  const handleReset = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setBusinessType('Coaching Institute');
    setMessage('');
    setErrors({});
  };

  return (
    <section
      id="contact"
      className="hero-grid-surface scroll-mt-16 bg-[#FAFAFA] py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Heading + Direct Email, LinkedIn, GitHub links */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-4">
              <ProfileAvatar sizeClass="h-14 w-14 shadow-sm" />
              <div>
                <h2
                  className="font-display text-3xl font-semibold tracking-[-0.025em] text-[#0F1115] md:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Work With Me
                </h2>
                <p className="mt-0.5 font-mono text-xs font-medium text-[#525866]">
                  {DEVELOPER.name} · {DEVELOPER.role}
                </p>
              </div>
            </div>

            <p className="mt-5 text-base leading-[1.68] text-[#525866]">
              Launching a new coaching batch, refreshing your salon&apos;s online
              presence, or building a landing page for your local business? Send
              over the details and let&apos;s build a clean, fast website.
            </p>

            {/* Direct links list — Email, LinkedIn, GitHub only */}
            <div className="mt-8 divide-y divide-[#E5E7EB] border-t border-b border-[#E5E7EB]">
              <div className="flex items-center justify-between gap-3 py-4">
                <a
                  href={`mailto:${DEVELOPER.email}`}
                  className="group flex min-w-0 items-center gap-3 text-sm font-medium text-[#0F1115] hover:text-[#1D4ED8] transition-colors"
                >
                  <Mail
                    className="h-4 w-4 text-[#525866] group-hover:text-[#1D4ED8] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] font-medium text-[#525866]">
                      Email
                    </span>
                    <span className="block truncate">{DEVELOPER.email}</span>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-3 py-1.5 text-xs font-medium text-[#0F1115] hover:border-[#0F1115] transition-colors whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-[#1D4ED8]"
                        aria-hidden="true"
                      />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy
                        className="h-3.5 w-3.5 text-[#525866]"
                        aria-hidden="true"
                      />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={DEVELOPER.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[56px] items-center justify-between gap-3 py-4 text-sm font-medium text-[#0F1115] hover:text-[#1D4ED8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Linkedin
                    className="h-4 w-4 text-[#525866] group-hover:text-[#1D4ED8] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-mono text-[11px] font-medium text-[#525866]">
                      LinkedIn
                    </span>
                    <span className="block">Connect on LinkedIn</span>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#525866] group-hover:text-[#1D4ED8] shrink-0"
                  aria-hidden="true"
                />
              </a>

              <a
                href={DEVELOPER.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[56px] items-center justify-between gap-3 py-4 text-sm font-medium text-[#0F1115] hover:text-[#1D4ED8] transition-colors"
              >
                <div className="flex items-center gap-3">
                  <Github
                    className="h-4 w-4 text-[#525866] group-hover:text-[#1D4ED8] shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <span className="block font-mono text-[11px] font-medium text-[#525866]">
                      GitHub
                    </span>
                    <span className="block">Explore Code &amp; Builds</span>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-[#525866] group-hover:text-[#1D4ED8] shrink-0"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Right column: Clean validated project brief form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-[0_12px_36px_rgba(15,17,21,0.04)] sm:p-8">
              {submitted ? (
                <div className="py-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1D4ED8]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-[#0F1115]">
                    Brief Ready to Send
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#525866]">
                    Thanks, {name.trim()}. Your project brief for{' '}
                    <span className="font-medium text-[#0F1115]">
                      {businessType}
                    </span>{' '}
                    is formatted and ready. Open your email client below to send
                    it directly.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoDraft}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0F1115] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors whitespace-nowrap"
                    >
                      <span>Open Email Draft</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#E5E7EB] px-4 py-2.5 text-sm font-medium text-[#0F1115] hover:bg-[#F4F4F5] transition-colors whitespace-nowrap"
                    >
                      Write Another Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-[#0F1115]">
                      Send a Project Brief
                    </h3>
                    <p className="mt-1 text-sm text-[#525866]">
                      No phone number required — share your email and a short
                      overview.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-medium text-[#0F1115]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        placeholder="e.g. Rohan Verma"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={
                          errors.name ? 'contact-name-error' : undefined
                        }
                        className={`mt-1.5 w-full rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0F1115] placeholder:text-[#71717A] transition-colors ${
                          errors.name
                            ? 'border-red-600'
                            : 'border-[#E5E7EB] focus:border-[#1D4ED8]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-[#0F1115]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) {
                            setErrors((prev) => ({
                              ...prev,
                              email: undefined,
                            }));
                          }
                        }}
                        placeholder="you@business.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={
                          errors.email ? 'contact-email-error' : undefined
                        }
                        className={`mt-1.5 w-full rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0F1115] placeholder:text-[#71717A] transition-colors ${
                          errors.email
                            ? 'border-red-600'
                            : 'border-[#E5E7EB] focus:border-[#1D4ED8]'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 text-xs font-medium text-red-700"
                        >
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-sm font-medium text-[#0F1115]"
                    >
                      Business Type
                    </label>
                    <select
                      id="contact-business"
                      value={businessType}
                      onChange={(e) =>
                        setBusinessType(e.target.value as BusinessType)
                      }
                      className="mt-1.5 w-full rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0F1115] focus:border-[#1D4ED8] transition-colors"
                    >
                      <option value="Coaching Institute">
                        Coaching Institute
                      </option>
                      <option value="Salon or Beauty Studio">
                        Salon or Beauty Studio
                      </option>
                      <option value="Local Business">Local Business</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-[#0F1115]"
                    >
                      Project Overview
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({
                            ...prev,
                            message: undefined,
                          }));
                        }
                      }}
                      placeholder="Tell me what your business offers and what you want visitors to do (e.g., book a demo class or schedule an appointment)."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      className={`mt-1.5 w-full resize-y rounded-lg border bg-[#FAFAFA] px-3.5 py-2.5 text-sm text-[#0F1115] placeholder:text-[#71717A] transition-colors ${
                        errors.message
                          ? 'border-red-600'
                          : 'border-[#E5E7EB] focus:border-[#1D4ED8]'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 text-xs font-medium text-red-700"
                      >
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#0F1115] px-6 py-3 text-sm font-medium text-white hover:bg-[#1D4ED8] transition-colors sm:w-auto whitespace-nowrap"
                    >
                      Prepare Inquiry Email
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
