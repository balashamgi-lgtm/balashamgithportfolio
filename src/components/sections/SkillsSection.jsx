import { SKILL_GROUPS } from "#constants/portfolioData";
import SpotlightCard from "#components/reactbits/SpotlightCard";
import ScrollReveal from "#components/reactbits/ScrollReveal";
import DecryptedText from "#components/reactbits/DecryptedText";

const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="relative z-10 border-t-2 border-[#242424] bg-[#F3EBDD] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-10 border-b-2 border-[#242424]">
          <div>
            <p className="font-pixel text-[11px] uppercase tracking-widest text-[#68734B] mb-1">
              <DecryptedText text="02 // TECHNICAL CONTROL PANEL" animateOn="hover" />
            </p>
            <h2 className="font-classic text-4xl sm:text-5xl md:text-6xl leading-none text-[#242424]">
              Skills & Technologies
            </h2>
          </div>
          <p className="font-roboto text-xs text-[#242424]/75 max-w-xs">
            Verified stack & core engineering disciplines used across production
            and practice builds.
          </p>
        </div>

        {/* Control Panel Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_GROUPS.map((group, idx) => (
            <ScrollReveal key={group.code} delay={idx * 0.05}>
              <SpotlightCard
                className="retro-box bg-[#F3EBDD] h-full transition-transform duration-200 hover:-translate-y-1"
                spotlightColor="rgba(214, 170, 69, 0.22)"
              >
                {/* Module Header */}
                <div className="bg-[#E8DDC8] border-b-2 border-[#242424] px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="size-3 border border-[#242424] inline-block"
                      style={{ backgroundColor: group.accent }}
                    />
                    <span className="font-pixel text-[11px] text-[#242424]">
                      {group.index}
                    </span>
                  </div>
                  <span className="font-roboto text-[11px] font-bold tracking-wider text-[#242424]/70">
                    {group.code}
                  </span>
                </div>

                {/* Module Body */}
                <div className="p-5 flex flex-col justify-between gap-4">
                  <h3 className="font-classic text-2xl sm:text-3xl text-[#242424]">
                    {group.title}
                  </h3>

                  <ul className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="font-roboto text-xs px-2.5 py-1.5 bg-[#E8DDC8] border border-[#242424] text-[#242424] hover:bg-[#242424] hover:text-[#F3EBDD] transition-colors cursor-default"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
