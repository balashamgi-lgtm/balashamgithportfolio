import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { PROJECTS } from "#constants/portfolioData";
import TiltedCard from "#components/reactbits/TiltedCard";
import SpotlightCard from "#components/reactbits/SpotlightCard";
import ScrollReveal from "#components/reactbits/ScrollReveal";
import DecryptedText from "#components/reactbits/DecryptedText";

const ProjectsSection = () => {
  const [featuredProject, ...otherProjects] = PROJECTS;

  return (
    <section
      id="projects"
      className="relative z-10 border-t-2 border-[#242424] bg-[#E8DDC8]/75 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-10 border-b-2 border-[#242424]">
          <div>
            <p className="font-pixel text-[11px] uppercase tracking-widest text-[#A84436] mb-1">
              <DecryptedText text="03 // CURATED DESIGN ARCHIVE" animateOn="hover" />
            </p>
            <h2 className="font-classic text-4xl sm:text-5xl md:text-6xl leading-none text-[#242424]">
              Featured Projects
            </h2>
          </div>
          <span className="font-roboto text-xs uppercase tracking-wider bg-[#F3EBDD] border-2 border-[#242424] px-3 py-1">
            TOTAL ENTRIES: 0{PROJECTS.length}
          </span>
        </div>

        {/* Featured Wide Archive Card */}
        {featuredProject && (
          <ScrollReveal className="mb-8">
            <TiltedCard maxTilt={3} scaleOnHover={1.005}>
              <SpotlightCard
                className="retro-box bg-[#F3EBDD]"
                spotlightColor="rgba(217, 108, 54, 0.14)"
              >
                {/* Retro Window Header */}
                <div className="bg-[#242424] text-[#F3EBDD] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-pixel text-[10px] bg-[#D96C36] text-[#F3EBDD] px-2 py-0.5">
                      FEATURED
                    </span>
                    <span className="font-roboto text-xs font-bold tracking-wider">
                      {featuredProject.id} // {featuredProject.category.toUpperCase()}
                    </span>
                  </div>
                  <span className="font-roboto text-xs text-[#D6AA45]">
                    YEAR: {featuredProject.year}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7 items-center">
                  <div className="lg:col-span-6 border-2 border-[#242424] bg-[#E8DDC8] overflow-hidden aspect-[16/10]">
                    <img
                      src={featuredProject.image}
                      alt={featuredProject.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="lg:col-span-6 space-y-4">
                    <h3 className="font-classic text-3xl sm:text-4xl text-[#242424] leading-tight">
                      {featuredProject.name}
                    </h3>

                    <p className="font-georama text-base text-[#242424]/85 leading-relaxed">
                      {featuredProject.description}
                    </p>

                    <ul className="space-y-1.5 font-roboto text-xs text-[#242424]/85">
                      {featuredProject.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <CheckCircle2 className="size-4 text-[#68734B] shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {featuredProject.tech.map((t) => (
                        <span
                          key={t}
                          className="font-roboto text-[11px] px-2.5 py-1 bg-[#E8DDC8] border border-[#242424]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2">
                      <a
                        href={featuredProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="retro-btn bg-[#D96C36] text-[#F3EBDD] hover:bg-[#A84436] px-5 py-2.5 text-xs uppercase tracking-wider"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="size-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </TiltedCard>
          </ScrollReveal>
        )}

        {/* Secondary Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherProjects.map((project, idx) => (
            <ScrollReveal key={project.id} delay={idx * 0.08}>
              <TiltedCard maxTilt={5} className="h-full">
                <SpotlightCard className="retro-box bg-[#F3EBDD] h-full flex flex-col">
                  {/* Card Window Bar */}
                  <div className="bg-[#E8DDC8] border-b-2 border-[#242424] px-3.5 py-2 flex items-center justify-between">
                    <span className="font-pixel text-[10px] text-[#D96C36]">
                      {project.id}
                    </span>
                    <span className="font-roboto text-[11px] uppercase text-[#242424]/75">
                      {project.year}
                    </span>
                  </div>

                  {/* Image */}
                  <div className="p-3.5 pb-0">
                    <div className="border-2 border-[#242424] bg-[#E8DDC8] overflow-hidden aspect-[16/10]">
                      <img
                        src={project.image}
                        alt={project.name}
                        loading="lazy"
                        className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <span className="font-roboto text-[10px] uppercase tracking-widest text-[#68734B] font-bold block">
                        {project.category}
                      </span>
                      <h3 className="font-classic text-2xl sm:text-[1.75rem] leading-tight text-[#242424]">
                        {project.name}
                      </h3>
                      <p className="font-georama text-sm text-[#242424]/85 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="font-roboto text-[10px] px-2 py-0.5 bg-[#E8DDC8] border border-[#242424]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="retro-btn bg-[#E8DDC8] hover:bg-[#D6AA45] text-[#242424] w-full py-2 text-xs uppercase tracking-wider"
                      >
                        <span>Live Preview</span>
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </TiltedCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
