import { ExternalLink, Github } from "lucide-react";
import { FEATURED_PROJECTS } from "../data/portfolioData";
import {
  AnimatedContent,
  BlurText,
  DecryptedText,
  GlareHover,
  Magnet,
  SpotlightCard,
  TiltedCard,
} from "../components/reactbits";

const ProjectsSection = () => {
  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-3">
          <DecryptedText
            text="03 // FEATURED PROJECTS"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400"
          />
          <BlurText
            text="Selected work & web applications."
            as="h2"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
          <p className="max-w-2xl text-base text-slate-400">
            Real-world web applications built with React.js, Tailwind CSS, GSAP,
            and serverless APIs.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <AnimatedContent key={project.id} delay={idx * 0.08}>
              <TiltedCard maxTilt={5} scaleOnHover={1.01} className="h-full">
                <SpotlightCard className="h-full">
                  <GlareHover className="flex h-full flex-col">
                    {/* Thumbnail */}
                    <div className="relative aspect-[16/9] overflow-hidden border-b border-white/[0.07] bg-[#090b11]">
                      <img
                        src={project.thumbnail}
                        alt={project.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover/glare:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0d0f17] via-transparent to-transparent opacity-80" />
                      <span className="absolute top-4 left-4 rounded-full border border-white/15 bg-[#06060a]/80 px-3 py-1 font-mono text-[11px] font-medium text-cyan-300 backdrop-blur-md">
                        {project.tag}
                      </span>
                    </div>

                    {/* Details */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                          {project.name}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-300/90">
                          {project.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-3 pt-4 border-t border-white/[0.06]">
                        {project.liveUrl && (
                          <Magnet>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full bg-indigo-500 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-400"
                            >
                              <span>Live Preview</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </Magnet>
                        )}
                        {project.sourceUrl && (
                          <Magnet>
                            <a
                              href={project.sourceUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 hover:bg-white/10"
                            >
                              <Github className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                          </Magnet>
                        )}
                      </div>
                    </div>
                  </GlareHover>
                </SpotlightCard>
              </TiltedCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
