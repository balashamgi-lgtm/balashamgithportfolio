import { ArrowRight, Github, Mail, FileText, Sparkles } from "lucide-react";
import { MARQUEE_ITEMS, PROFILE } from "../data/portfolioData";
import {
  Aurora,
  Particles,
  SplitText,
  GradientText,
  RotatingText,
  DecryptedText,
  Magnet,
  StarBorder,
  TiltedCard,
  GlareHover,
  ScrollVelocity,
} from "../components/reactbits";

const HeroSection = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-24 sm:pt-28"
    >
      {/* React Bits Backgrounds */}
      <Aurora />
      <Particles particleCount={50} className="opacity-70" />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3.5 py-1.5 text-xs text-indigo-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              <DecryptedText text="FRONTEND DEVELOPER" />
            </div>

            <div className="space-y-3">
              <p className="text-base font-medium text-slate-400 sm:text-lg">
                Hi, I’m{" "}
                <span className="font-semibold text-white">{PROFILE.name}</span>
                {" — "}
                <RotatingText
                  texts={PROFILE.roles}
                  className="font-semibold text-cyan-300"
                />
              </p>

              <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4rem]">
                <SplitText text="Building Digital" as="span" stagger={0.025} />{" "}
                <GradientText className="inline-block">
                  Experiences
                </GradientText>{" "}
                <SplitText
                  text="Through Creative Frontend Development."
                  as="span"
                  delay={0.2}
                  stagger={0.02}
                />
              </h1>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {PROFILE.shortIntro}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Magnet>
                <StarBorder
                  as="button"
                  type="button"
                  onClick={() => scrollTo("projects")}
                  className="cursor-pointer"
                >
                  <span>View My Work</span>
                  <ArrowRight className="h-4 w-4 text-cyan-300 transition-transform group-hover:translate-x-0.5" />
                </StarBorder>
              </Magnet>

              <Magnet>
                <button
                  type="button"
                  onClick={() => scrollTo("contact")}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-medium text-slate-100 backdrop-blur-md transition-all hover:border-white/30 hover:bg-white/10 cursor-pointer"
                >
                  <span>Let&apos;s Connect</span>
                </button>
              </Magnet>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-4">
              <span className="font-mono text-xs uppercase tracking-wider text-slate-500">
                Connect:
              </span>
              <Magnet>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-indigo-400/40 hover:text-white"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              </Magnet>
              <Magnet>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send Email"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{PROFILE.email}</span>
                </a>
              </Magnet>
              <Magnet>
                <a
                  href={PROFILE.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Resume"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-purple-400/40 hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </a>
              </Magnet>
            </div>
          </div>

          {/* Right Column: Tilted Profile Card */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <TiltedCard className="w-full max-w-sm">
              <GlareHover className="rounded-3xl border border-white/10 bg-[#0d1019]/90 p-3 shadow-2xl backdrop-blur-xl">
                <div className="relative overflow-hidden rounded-2xl aspect-[4/4.6]">
                  <img
                    src={PROFILE.heroImage}
                    alt={`${PROFILE.name} — Frontend Developer`}
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06060a] via-transparent to-transparent" />

                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-white/10 bg-[#0b0d14]/80 p-3.5 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          {PROFILE.name}
                        </p>
                        <p className="font-mono text-xs text-cyan-300">
                          React.js · Next.js · TypeScript
                        </p>
                      </div>
                      <span className="flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300 border border-emerald-500/25">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Open to Work
                      </span>
                    </div>
                  </div>
                </div>
              </GlareHover>
            </TiltedCard>
          </div>
        </div>
      </div>

      {/* Bottom ScrollVelocity Tech Ticker */}
      <ScrollVelocity items={MARQUEE_ITEMS} className="relative z-10 mt-8" />
    </section>
  );
};

export default HeroSection;
