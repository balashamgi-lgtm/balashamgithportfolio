import { Code2, Cpu, Layers } from "lucide-react";
import { ABOUT_CONTENT, PROFILE } from "../data/portfolioData";
import {
  AnimatedContent,
  BlurText,
  DecryptedText,
  SpotlightCard,
  TiltedCard,
} from "../components/reactbits";

const HIGHLIGHT_ICONS = [Cpu, Code2, Layers];

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Label */}
        <div className="mb-12 flex flex-col gap-3">
          <DecryptedText
            text="01 // ABOUT ME"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400"
          />
          <BlurText
            text={ABOUT_CONTENT.subtitle}
            as="h2"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Editorial Photo Collage */}
          <AnimatedContent className="lg:col-span-5" distance={40}>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <TiltedCard className="col-span-3">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1019] aspect-[16/10]">
                  <img
                    src={PROFILE.aboutImages[0]}
                    alt="Bala Shamgith — Frontend Developer portrait"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </TiltedCard>
              <TiltedCard>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1019] aspect-square">
                  <img
                    src={PROFILE.aboutImages[1]}
                    alt="Bala Shamgith casual"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </TiltedCard>
              <TiltedCard>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1019] aspect-square">
                  <img
                    src={PROFILE.aboutImages[2]}
                    alt="Bala Shamgith conference"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </TiltedCard>
              <TiltedCard>
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1019] aspect-square">
                  <img
                    src={PROFILE.aboutImages[3]}
                    alt="Bala Shamgith portrait"
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
                  />
                </div>
              </TiltedCard>
            </div>
          </AnimatedContent>

          {/* Editorial Bio & Highlights */}
          <div className="lg:col-span-7 space-y-6">
            <AnimatedContent delay={0.1} className="space-y-4">
              {ABOUT_CONTENT.paragraphs.map((p, idx) => (
                <p
                  key={idx}
                  className="text-base leading-relaxed text-slate-300 sm:text-lg"
                >
                  {p}
                </p>
              ))}
            </AnimatedContent>

            <div className="grid grid-cols-1 gap-4 pt-4 sm:grid-cols-3">
              {ABOUT_CONTENT.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <AnimatedContent key={item.label} delay={0.15 + idx * 0.08}>
                    <SpotlightCard className="h-full p-5">
                      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/25 bg-indigo-500/10 text-indigo-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      <p className="mt-1 font-display text-xl font-bold text-white">
                        {item.value}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                        {item.detail}
                      </p>
                    </SpotlightCard>
                  </AnimatedContent>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
