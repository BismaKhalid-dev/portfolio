import React, { useState } from 'react';
import {
  Mail,
  Code2,
  MapPin,
  Send,
  Copy,
  Check,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';

const CONTACT_EMAIL = 'bisma.khalid.dev@gmail.com';
const GITHUB_URL = 'https://github.com/BismaKhalid-dev';
const LOCATION_TEXT = 'Lahore, Pakistan yrr ';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const ContactSection = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'sent'

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (status === 'sent') setStatus('idle');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setStatus('submitting');
    setTimeout(() => {
      setStatus('sent');
      setForm(INITIAL_FORM);
    }, 500);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#060913] text-slate-100 py-24 sm:py-32 px-4 sm:px-6 lg:px-8 border-t border-white/[0.08] overflow-hidden"
    >
      {/* Whisper-quiet Ambient Teal Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] bg-[#008b8b]/[0.07] rounded-full blur-[145px]"
      />

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/[0.08]">
          <div>
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="h-px w-6 bg-[#4fd8d8]/60" />
              <span className="text-xs font-mono tracking-[0.22em] uppercase text-[#4fd8d8]">
                Get In Touch
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight leading-[1.12] text-white">
              Let&apos;s build <span className="text-[#4fd8d8]">something</span>{' '}
              solid together.
            </h2>
          </div>

          <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
            Open to full-stack MERN / Next.js roles, React Native or web
            projects, and product collaborations.
          </p>
        </div>

        {/* Main 12-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pt-12">
          {/* Left Column: Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            {/* Email Card with Copy Action */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#090f1d]/90 p-5 transition-colors hover:border-[#4fd8d8]/40">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4fd8d8]">
                  <Mail className="h-3.5 w-3.5" />
                  <span>Email</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 text-[11px] font-mono text-slate-300 hover:border-[#4fd8d8]/50 hover:text-white transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#4fd8d8]" />
                      <span className="text-[#4fd8d8]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3 text-slate-400" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="mt-2.5 block text-sm sm:text-base font-medium text-white hover:text-[#4fd8d8] transition-colors break-all"
              >
                {CONTACT_EMAIL}
              </a>
            </div>

            {/* GitHub Link Row */}
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#090f1d]/90 p-5 transition-all hover:border-[#4fd8d8]/40"
            >
              <div>
                <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4fd8d8]">
                  <Code2 className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </span>
                <div className="mt-2 text-sm sm:text-base font-medium text-white group-hover:text-[#4fd8d8] transition-colors">
                  github.com/BismaKhalid-dev
                </div>
              </div>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-300 group-hover:border-[#4fd8d8]/50 group-hover:text-[#4fd8d8] transition-colors">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>

            {/* Location Row */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#090f1d]/90 p-5">
              <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#4fd8d8]">
                <MapPin className="h-3.5 w-3.5" />
                <span>Location</span>
              </span>
              <p className="mt-2 text-sm text-slate-300">{LOCATION_TEXT}</p>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-white/[0.08] bg-[#090f1d]/90 p-6 sm:p-7 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange('name')}
                    className="w-full rounded-xl border border-white/[0.09] bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#4fd8d8] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange('email')}
                    className="w-full rounded-xl border border-white/[0.09] bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#4fd8d8] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  placeholder="Subject"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  className="w-full rounded-xl border border-white/[0.09] bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#4fd8d8] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  placeholder="Tell me a little about what you're building or hiring for..."
                  value={form.message}
                  onChange={handleChange('message')}
                  className="w-full rounded-xl border border-white/[0.09] bg-[#060913] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#4fd8d8] focus:outline-none transition-colors resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                {status === 'sent' ? (
                  <p className="inline-flex items-center gap-2 text-xs font-mono text-[#4fd8d8]">
                    <Check className="h-4 w-4 shrink-0" />
                    <span>Message ready thanks for reaching out!</span>
                  </p>
                ) : (
                  <span className="text-xs font-mono text-slate-500">
                    Direct reply via email or GitHub
                  </span>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#008b8b] px-5 py-2.5 text-xs font-mono font-semibold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(0,139,139,0.35)] transition-all hover:bg-[#4fd8d8] hover:text-[#060913] disabled:opacity-60 cursor-pointer"
                >
                  <span>
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Architectural Strip */}
        <div className="mt-14 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <span>CONTACT · WEB, MOBILE &amp; FULL-STACK</span>
         
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
