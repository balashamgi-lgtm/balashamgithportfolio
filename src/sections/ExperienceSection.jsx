import { ArrowUpRight, Calendar } from "lucide-react";
import { EXPERIENCE_TIMELINE } from "../data/portfolioData";
import {
  AnimatedContent,
  BlurText,
  DecryptedText,
  SpotlightCard,
} from "../components/reactbits";

const ExperienceSection = () => {
  return (
    <section
      id="experience"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05]"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 flex flex-col gap-3">
          <DecryptedText
            text="04 // EXPERIENCE & JOURNEY"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400"
          />
          <BlurText
            text="Milestones & engineering journey."
            as="h2"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
        </div>

        <div className="relative space-y-8 before:absolute before:top-2 before:bottom-2 before:left-4 before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-cyan-500/40 before:to-transparent sm:before:left-6">
          {EXPERIENCE_TIMELINE.map((item, idx) => (
            <AnimatedContent
              key={item.id}
              delay={idx * 0.08}
              className="relative pl-12 sm:pl-16"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute top-6 left-[11px] flex h-3 w-3 items-center justify-center rounded-full bg-indigo-400 ring-4 ring-[#06060a] sm:left-[19px]"
              />

              <SpotlightCard className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs text-indigo-300">
                    <Calendar className="h-3 w-3" />
                    {item.period}
                  </span>

                  <span className="font-mono text-xs text-slate-400">
                    {item.organization}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 transition-colors hover:text-cyan-200"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
