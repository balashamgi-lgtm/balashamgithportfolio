import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, Send } from "lucide-react";
import { OWNER } from "#constants/portfolioData";
import Magnet from "#components/reactbits/Magnet";
import ScrollReveal from "#components/reactbits/ScrollReveal";
import DecryptedText from "#components/reactbits/DecryptedText";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const ContactSection = () => {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.subject.trim()) nextErrors.subject = "Please enter a subject.";
    if (form.message.trim().length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus(null);
      return;
    }

    const subject = encodeURIComponent(form.subject.trim());
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${OWNER.email}?subject=${subject}&body=${body}`;

    setStatus(
      "Draft prepared in your email client! You can also copy my email address directly."
    );
    setForm(INITIAL_FORM);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(OWNER.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative z-10 border-t-2 border-[#242424] bg-[#F3EBDD] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-10 border-b-2 border-[#242424]">
          <div>
            <p className="font-pixel text-[11px] uppercase tracking-widest text-[#A84436] mb-1">
              <DecryptedText text="06 // MESSAGE TERMINAL" animateOn="hover" />
            </p>
            <h2 className="font-classic text-4xl sm:text-5xl md:text-6xl leading-none text-[#242424]">
              Let’s Work Together
            </h2>
          </div>
          <span className="font-roboto text-xs uppercase tracking-wider bg-[#E8DDC8] border-2 border-[#242424] px-3 py-1">
            DIRECT DISPATCH
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Channels */}
          <ScrollReveal className="lg:col-span-5 space-y-6">
            <div className="retro-box bg-[#E8DDC8] p-6 space-y-5">
              <div className="flex items-center gap-4">
                <img
                  src={OWNER.portraitContact}
                  alt="Portrait of Bala Shamgith"
                  loading="lazy"
                  className="size-16 object-cover border-2 border-[#242424] shadow-[3px_3px_0_#242424] shrink-0"
                />
                <div>
                  <span className="font-pixel text-[10px] text-[#68734B] uppercase block">
                    AVAILABLE FOR COLLABORATION
                  </span>
                  <p className="font-classic text-2xl text-[#242424] leading-tight">
                    {OWNER.name}
                  </p>
                </div>
              </div>
              <h3 className="font-classic text-3xl text-[#242424] leading-tight">
                Got an idea, a bug to squash, or a project to build?
              </h3>
              <p className="font-georama text-base text-[#242424]/85 leading-relaxed">
                Reach out directly via email or connect through any of my
                verified developer channels below.
              </p>

              {/* Email Copy Box */}
              <div className="bg-[#F3EBDD] border-2 border-[#242424] p-3.5 space-y-2.5">
                <span className="font-pixel text-[10px] text-[#68734B] uppercase block">
                  DIRECT EMAIL
                </span>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <a
                    href={`mailto:${OWNER.email}`}
                    className="font-roboto text-xs sm:text-sm font-semibold text-[#242424] hover:text-[#D96C36] break-all flex items-center gap-2"
                  >
                    <Mail className="size-4 shrink-0 text-[#D96C36]" />
                    <span>{OWNER.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="retro-btn bg-[#E8DDC8] hover:bg-[#D6AA45] px-2.5 py-1 text-[11px] uppercase"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3.5 text-[#68734B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Links Grid */}
              <div className="grid grid-cols-2 gap-2.5">
                {OWNER.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="retro-btn bg-[#F3EBDD] hover:bg-[#242424] hover:text-[#F3EBDD] px-3 py-2.5 text-xs justify-between"
                  >
                    <span>{social.label}</span>
                    <ArrowUpRight className="size-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Vintage Computer Message Window Form */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div className="retro-box overflow-hidden bg-[#F3EBDD]">
              {/* Window Title Bar */}
              <div className="bg-[#242424] text-[#F3EBDD] px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="size-3 bg-[#A84436] border border-[#F3EBDD]/40" />
                  <span className="size-3 bg-[#D6AA45] border border-[#F3EBDD]/40" />
                  <span className="size-3 bg-[#68734B] border border-[#F3EBDD]/40" />
                  <span className="font-pixel text-[10px] tracking-wider ml-2">
                    MSG_COMPOSER.EXE
                  </span>
                </div>
                <span className="font-roboto text-[10px] text-[#D6AA45]">
                  READY
                </span>
              </div>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-5 sm:p-7 space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-roboto text-xs uppercase font-bold mb-1.5"
                    >
                      01. Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Jane Doe"
                      className="w-full bg-[#E8DDC8]/60 border-2 border-[#242424] px-3 py-2.5 font-georama text-sm focus:outline-none focus:bg-[#F3EBDD] focus:shadow-[3px_3px_0_#D96C36]"
                    />
                    {errors.name && (
                      <p className="font-roboto text-[11px] text-[#A84436] mt-1">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-roboto text-xs uppercase font-bold mb-1.5"
                    >
                      02. Your Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full bg-[#E8DDC8]/60 border-2 border-[#242424] px-3 py-2.5 font-georama text-sm focus:outline-none focus:bg-[#F3EBDD] focus:shadow-[3px_3px_0_#D96C36]"
                    />
                    {errors.email && (
                      <p className="font-roboto text-[11px] text-[#A84436] mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-roboto text-xs uppercase font-bold mb-1.5"
                  >
                    03. Subject *
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry / Collaboration"
                    className="w-full bg-[#E8DDC8]/60 border-2 border-[#242424] px-3 py-2.5 font-georama text-sm focus:outline-none focus:bg-[#F3EBDD] focus:shadow-[3px_3px_0_#D96C36]"
                  />
                  {errors.subject && (
                    <p className="font-roboto text-[11px] text-[#A84436] mt-1">
                      {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-roboto text-xs uppercase font-bold mb-1.5"
                  >
                    04. Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project, timeline, or question..."
                    className="w-full bg-[#E8DDC8]/60 border-2 border-[#242424] px-3 py-2.5 font-georama text-sm focus:outline-none focus:bg-[#F3EBDD] focus:shadow-[3px_3px_0_#D96C36] resize-y"
                  />
                  {errors.message && (
                    <p className="font-roboto text-[11px] text-[#A84436] mt-1">
                      {errors.message}
                    </p>
                  )}
                </div>

                {status && (
                  <div
                    role="status"
                    className="bg-[#68734B]/15 border-2 border-[#68734B] px-3.5 py-2.5 font-roboto text-xs text-[#242424]"
                  >
                    {status}
                  </div>
                )}

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-roboto text-[11px] text-[#242424]/70">
                    Opens your default mail client with pre-filled message.
                  </span>

                  <Magnet magnetStrength={5}>
                    <button
                      type="submit"
                      className="retro-btn bg-[#D96C36] text-[#F3EBDD] hover:bg-[#A84436] px-6 py-3 text-xs uppercase tracking-wider"
                    >
                      <Send className="size-3.5" />
                      <span>Send Message</span>
                    </button>
                  </Magnet>
                </div>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
