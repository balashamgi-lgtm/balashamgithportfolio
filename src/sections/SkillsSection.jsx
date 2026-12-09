import {
  Code,
  Database,
  Layers,
  Palette,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "../data/portfolioData";
import {
  AnimatedContent,
  BlurText,
  DecryptedText,
  GlareHover,
  SpotlightCard,
  Squares,
} from "../components/reactbits";

const CATEGORY_ICONS = {
  "Frontend Development": Code,
  "Backend Development": Server,
  Database: Database,
  "Frameworks & Libraries": Layers,
  "Tools & Platforms": Wrench,
  "UI/UX & Design": Palette,
};

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05]"
    >
      <Squares className="opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-3">
          <DecryptedText
            text="02 // SKILLS & TECHNOLOGIES"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400"
          />
          <BlurText
            text="Tools & technologies I build with."
            as="h2"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
          <p className="max-w-2xl text-base text-slate-400">
            Focused on modern JavaScript, React ecosystems, responsive styling,
            and full-stack fundamentals.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = CATEGORY_ICONS[group.category] || Code;
            return (
              <AnimatedContent key={group.category} delay={idx * 0.06}>
                <SpotlightCard className="h-full">
                  <GlareHover className="h-full p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br ${group.accent} text-white`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {group.category}
                      </h3>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-slate-200 transition-colors hover:border-indigo-400/40 hover:bg-indigo-500/10 hover:text-white"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </GlareHover>
                </SpotlightCard>
              </AnimatedContent>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
