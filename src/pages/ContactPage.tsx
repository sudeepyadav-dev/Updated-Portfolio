import { FormEvent, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { PageWrapper } from '../components/layout/PageWrapper';
import { SectionHeader } from '../components/common/SectionHeader';
import { profileConfig } from '../data/profile';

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

export function ContactPage() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedSubmission, setValidatedSubmission] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setValidatedSubmission(true);
    } else {
      setValidatedSubmission(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${profileConfig.email}?subject=${encodeURIComponent(
    values.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Hi ${profileConfig.name},\n\n${values.message}\n\nBest regards,\n${values.name} (${values.email})`
  )}`;

  return (
    <PageWrapper
      title="Contact"
      description={`Contact ${profileConfig.name} — Java Backend Engineer (${profileConfig.email}).`}
    >
      <div className="section-container">
        <SectionHeader
          eyebrow="Contact"
          title="Get In Touch"
          description="Available for backend engineering discussions, Java/Spring Boot roles, and distributed systems architecture conversations."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <div className="space-y-5 lg:col-span-5">
            <div className="surface-card rounded-xl p-6 space-y-5">
              <div className="flex items-center gap-3.5 border-b border-white/[0.07] pb-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full ring-2 ring-blue-400/35">
                  <img
                    src={profileConfig.avatarUrl}
                    alt={`${profileConfig.name} profile portrait`}
                    className="h-full w-full scale-[1.04] object-cover object-top"
                  />
                </div>
                <div>
                  <h2 className="font-display text-lg font-semibold text-white">
                    {profileConfig.name}
                  </h2>
                  <p className="text-xs text-slate-400">{profileConfig.title}</p>
                </div>
              </div>

              {/* Email */}
              <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-400">
                    <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                    Email
                  </span>
                  <button
                    type="button"
                    onClick={() => void copyEmail()}
                    className="inline-flex items-center gap-1 rounded border border-white/10 px-2 py-0.5 text-[11px] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
                <a
                  href={`mailto:${profileConfig.email}`}
                  className="mt-2 block font-mono text-sm font-medium text-white hover:text-blue-300"
                >
                  {profileConfig.email}
                </a>
              </div>

              {/* GitHub */}
              <a
                href={profileConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-blue-400/35"
              >
                <div className="flex items-center gap-3">
                  <Github className="h-5 w-5 text-slate-300" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-slate-400">GitHub</p>
                    <p className="font-mono text-sm text-white">@{profileConfig.githubUsername}</p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
              </a>

              {/* LinkedIn */}
              {profileConfig.linkedinUrl ? (
                <a
                  href={profileConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.02] p-4 transition-colors hover:border-blue-400/35"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-blue-400" aria-hidden="true" />
                    <div>
                      <p className="text-xs text-slate-400">LinkedIn</p>
                      <p className="text-sm text-white">Open LinkedIn Profile</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </a>
              ) : (
                <div className="rounded-lg border border-dashed border-white/15 bg-white/[0.02] p-4">
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-slate-500" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-medium text-slate-300">
                        LinkedIn (Configurable Placeholder)
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Set <code className="text-slate-300">linkedinUrl</code> in{' '}
                        <code className="text-slate-300">src/data/profile.ts</code>
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Location */}
              <div className="flex items-center gap-3 rounded-lg border border-white/[0.07] bg-white/[0.02] p-4">
                <MapPin className="h-5 w-5 text-violet-400" aria-hidden="true" />
                <div>
                  <p className="text-xs text-slate-400">Location</p>
                  <p className="text-sm font-medium text-white">{profileConfig.location}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card space-y-5 rounded-xl p-6 sm:p-8"
            >
              <div>
                <h2 className="font-display text-lg font-semibold text-white">Send a Message</h2>
                <p className="mt-1 text-xs text-slate-400">
                  Client-side validation is active. Because this static portfolio does not yet
                  connect to a mail backend, submitting validates your message and shows email
                  delivery options without faking a server send.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                    placeholder="Recruiter / Engineering Manager"
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#080a10] px-3.5 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-blue-500/60 focus:outline-none sm:text-sm"
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => setValues({ ...values, email: e.target.value })}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#080a10] px-3.5 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-blue-500/60 focus:outline-none sm:text-sm"
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-slate-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => setValues({ ...values, subject: e.target.value })}
                  placeholder="Java Backend Engineer Opportunity"
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#080a10] px-3.5 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-blue-500/60 focus:outline-none sm:text-sm"
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => setValues({ ...values, message: e.target.value })}
                  placeholder="Share role details, team context, or technical questions..."
                  className="mt-1.5 w-full rounded-lg border border-white/10 bg-[#080a10] px-3.5 py-2.5 text-base text-white placeholder:text-slate-500 focus:border-blue-500/60 focus:outline-none sm:text-sm"
                />
                {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:from-blue-500 hover:to-violet-500"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Validate &amp; Prepare Message
              </button>

              {validatedSubmission && (
                <div
                  role="status"
                  className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-4 text-xs leading-relaxed text-slate-200"
                >
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
                    <div className="space-y-2">
                      <p className="font-semibold text-amber-200">
                        Email Backend Not Configured Yet — Message Was Not Auto-Sent
                      </p>
                      <p className="text-slate-300">
                        Your inputs passed validation. To enable direct form submission in
                        production, wire this handler in{' '}
                        <code className="text-blue-300">src/pages/ContactPage.tsx</code> to a
                        Spring Boot mail endpoint, Formspree, or EmailJS.
                      </p>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-1.5 rounded-md border border-blue-400/40 bg-blue-500/20 px-3 py-1.5 font-semibold text-blue-200 hover:bg-blue-500/30"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        Open Pre-filled Email in Mail Client
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
