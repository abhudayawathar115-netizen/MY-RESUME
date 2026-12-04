import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  FolderGit2,
  Info,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_FORM_ENDPOINT, PROFILE } from '../data/portfolio';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'validation_error'; summary: string }
  | { status: 'sent'; message: string }
  | { status: 'draft_ready'; mailtoHref: string; formattedText: string }
  | { status: 'network_error'; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Clipboard unavailable in some restricted contexts
    }
  };

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject (at least 3 characters).';
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status === 'validation_error') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitState({
        status: 'validation_error',
        summary: 'Please review the highlighted fields before continuing.',
      });
      return;
    }

    setErrors({});

    if (CONTACT_FORM_ENDPOINT) {
      setSubmitState({ status: 'submitting' });
      try {
        const response = await fetch(CONTACT_FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });
        if (!response.ok) {
          throw new Error('Request failed');
        }
        setSubmitState({
          status: 'sent',
          message: 'Your message has been delivered. Thank you for reaching out.',
        });
        setValues({ name: '', email: '', subject: '', message: '' });
      } catch {
        setSubmitState({
          status: 'network_error',
          message:
            'Could not reach the configured form service. Please email abhudayawathar115@gmail.com directly.',
        });
      }
      return;
    }

    // Honest static-site fallback: never pretend a message was sent via server
    const cleanSubject = `[Portfolio Contact] ${values.subject.trim()}`;
    const formattedBody = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(formattedBody)}`;

    setSubmitState({
      status: 'draft_ready',
      mailtoHref,
      formattedText: `To: ${PROFILE.email}\nSubject: ${cleanSubject}\n\n${formattedBody}`,
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-slate-800/60 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-wide text-sky-400">Contact</p>
          <h2
            id="contact-heading"
            className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Get in touch.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Open to web development internships, student collaborations, and learning
            opportunities. Reach out directly or compose a message below.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Direct Contact Details */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            <div className="rounded-2xl border border-slate-800/80 bg-[#090f24] p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-[#101938] text-sky-400">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-400">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="focus-ring mt-1 block break-all text-sm font-semibold text-white transition-colors hover:text-sky-300"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText('email', PROFILE.email)}
                  aria-label="Copy email address"
                  className="focus-ring inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0d1633] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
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

            <div className="rounded-2xl border border-slate-800/80 bg-[#090f24] p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-[#101938] text-violet-400">
                    <Phone className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-400">Phone</p>
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="focus-ring mt-1 block font-mono text-sm font-semibold text-white tabular-nums transition-colors hover:text-sky-300"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => copyText('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="focus-ring inline-flex min-h-[36px] shrink-0 items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#0d1633] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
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

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring group flex items-center justify-between rounded-2xl border border-slate-800/80 bg-[#090f24] p-6 transition-colors hover:border-indigo-500/40 hover:bg-[#0c1430]"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-700/70 bg-[#101938] text-sky-400">
                  <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-400">GitHub</p>
                  <p className="mt-1 truncate text-sm font-semibold text-white">
                    github.com/{PROFILE.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Right Column: Validated Contact Form */}
          <div className="rounded-2xl border border-slate-800/80 bg-[#090f24] p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className={`focus-ring mt-2 block min-h-[44px] w-full rounded-xl border bg-[#050915] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 ${
                      errors.name ? 'border-rose-500/80' : 'border-slate-700/80'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className={`focus-ring mt-2 block min-h-[44px] w-full rounded-xl border bg-[#050915] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 ${
                      errors.email ? 'border-rose-500/80' : 'border-slate-700/80'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      role="alert"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Internship inquiry, collaboration, or question"
                  className={`focus-ring mt-2 block min-h-[44px] w-full rounded-xl border bg-[#050915] px-4 py-2.5 text-sm text-white placeholder:text-slate-500 ${
                    errors.subject ? 'border-rose-500/80' : 'border-slate-700/80'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Write your message here..."
                  className={`focus-ring mt-2 block w-full rounded-xl border bg-[#050915] px-4 py-3 text-sm text-white placeholder:text-slate-500 ${
                    errors.message ? 'border-rose-500/80' : 'border-slate-700/80'
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    role="alert"
                    className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Validation Error Summary */}
              {submitState.status === 'validation_error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/30 p-4 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>{submitState.summary}</span>
                </div>
              )}

              {/* Network Error */}
              {submitState.status === 'network_error' && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-950/30 p-4 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {/* Server Delivered State (when backend endpoint configured) */}
              {submitState.status === 'sent' && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-4 text-xs text-emerald-200"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                  <span>{submitState.message}</span>
                </div>
              )}

              {/* Honest Draft-Ready State (when no email relay backend is configured) */}
              {submitState.status === 'draft_ready' && (
                <div
                  role="status"
                  className="rounded-xl border border-sky-500/40 bg-[#0b1736] p-4 text-xs text-slate-200"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-white">
                        Draft ready — no email server configured
                      </p>
                      <p className="mt-1 leading-relaxed text-slate-300">
                        Your message passed validation, and this static portfolio does not run a
                        background mail server. Use one of the options below to send it directly:
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <a
                          href={submitState.mailtoHref}
                          className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:from-violet-500 hover:to-blue-500"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => copyText('draft', submitState.formattedText)}
                          className="focus-ring inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#080f24] px-3.5 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0 hover:border-slate-500"
                        >
                          {copiedKey === 'draft' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                              <span>Message Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy Formatted Message</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-400">
                  {CONTACT_FORM_ENDPOINT
                    ? 'Messages are submitted via configured form endpoint.'
                    : 'Validates input and prepares a direct email draft.'}
                </p>

                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="focus-ring inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-transform duration-150 hover:from-violet-500 hover:to-blue-500 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {submitState.status === 'submitting' ? 'Sending...' : 'Prepare Message'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
