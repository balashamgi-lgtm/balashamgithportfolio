import { useState } from "react";
import { Check, Copy, FileText, Github, Mail, Send } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import {
  AnimatedContent,
  BlurText,
  DecryptedText,
  Magnet,
  SpotlightCard,
  StarBorder,
} from "../components/reactbits";

const INITIAL_FORM = { name: "", email: "", message: "" };

const ContactSection = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = "Please enter a message (at least 10 characters).";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex flex-col gap-3">
          <DecryptedText
            text="06 // CONTACT"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400"
          />
          <BlurText
            text="Let’s build something great together."
            as="h2"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
          <p className="max-w-2xl text-base text-slate-400">
            Got an idea, a project, or a developer role in mind? Send a message
            or reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Info Card */}
          <AnimatedContent className="lg:col-span-5">
            <SpotlightCard className="flex h-full flex-col justify-between p-6 sm:p-8">
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <img
                    src={PROFILE.contactImage}
                    alt={PROFILE.name}
                    loading="lazy"
                    className="h-14 w-14 rounded-full object-cover border border-white/15"
                  />
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {PROFILE.name}
                    </h3>
                    <p className="text-xs text-cyan-300 font-mono">
                      Full Stack Web Developer
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-slate-300">
                  Got an idea? A bug to squash? Or just wanna talk tech? I’m
                  always open to discussing web development projects and
                  engineering opportunities.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="flex items-center gap-3 text-sm text-slate-200 hover:text-white truncate"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-indigo-400" />
                      <span className="truncate">{PROFILE.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="ml-2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-white/20 hover:text-white"
                  >
                    <Github className="h-4 w-4 shrink-0 text-indigo-400" />
                    <span>github.com/balashamgi-lgtm</span>
                  </a>

                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-slate-200 transition-colors hover:border-white/20 hover:text-white"
                  >
                    <FileText className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/[0.07]">
                <Magnet>
                  <a href={`mailto:${PROFILE.email}`}>
                    <StarBorder as="span">
                      <span>Let&apos;s Work Together</span>
                      <Send className="h-3.5 w-3.5 text-cyan-300" />
                    </StarBorder>
                  </a>
                </Magnet>
              </div>
            </SpotlightCard>
          </AnimatedContent>

          {/* Right Contact Form */}
          <AnimatedContent delay={0.1} className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-300"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-white/10 bg-[#06060a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-400"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/10 bg-[#06060a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-400"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-xs uppercase tracking-wider text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-[#06060a]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-indigo-400"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <Magnet>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-400 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </Magnet>

                  {submitted && (
                    <p className="text-xs font-medium text-emerald-400">
                      Opening your email client to send the message.
                    </p>
                  )}
                </div>
              </form>
            </SpotlightCard>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
