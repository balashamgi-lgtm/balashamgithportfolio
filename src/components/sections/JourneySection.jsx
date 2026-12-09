import { ArrowRight } from "lucide-react";
import { JOURNEY_MILESTONES } from "#constants/portfolioData";
import ScrollReveal from "#components/reactbits/ScrollReveal";
import DecryptedText from "#components/reactbits/DecryptedText";

const JourneySection = () => {
  return (
    <section
      id="journey"
      className="relative z-10 border-t-2 border-[#242424] bg-[#F3EBDD] py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-12 border-b-2 border-[#242424]">
          <div>
            <p className="font-pixel text-[11px] uppercase tracking-widest text-[#D96C36] mb-1">
              <DecryptedText text="04 // TECHNICAL LOGBOOK" animateOn="hover" />
            </p>
            <h2 className="font-classic text-4xl sm:text-5xl md:text-6xl leading-none text-[#242424]">
              Experience & Journey
            </h2>
          </div>
          <span className="font-roboto text-xs uppercase tracking-wider bg-[#E8DDC8] border-2 border-[#242424] px-3 py-1">
            VERIFIED MILESTONES
          </span>
        </div>

        {/* Technical Documentation Timeline */}
        <div className="relative space-y-6 before:hidden md:before:block before:absolute before:left-[27px] before:top-4 before:bottom-4 before:w-0.5 before:bg-[#242424]">
          {JOURNEY_MILESTONES.map((item, idx) => (
            <ScrollReveal key={item.index} delay={idx * 0.08}>
              <div className="relative md:pl-16">
                {/* Timeline Arrow Marker */}
                <div
                  aria-hidden="true"
                  className="hidden md:flex absolute left-[11px] top-6 items-center"
                >
                  <span className="size-8 bg-[#E8DDC8] border-2 border-[#242424] shadow-[2px_2px_0_#242424] flex items-center justify-center text-[#D96C36]">
                    <ArrowRight className="size-4 stroke-[2.5]" />
                  </span>
                  <span className="w-5 h-0.5 bg-[#242424]" />
                </div>

                <div className="retro-box bg-[#F3EBDD] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-dashed border-[#242424]/25">
                    <div className="flex items-center gap-2.5">
                      {/* <span className="md:hidden font-pixel text-[10px] bg-[#242424] text-[#F3EBDD] px-2 py-0.5">
                        #{item.index}
                      </span> */}
                      <span className="font-pixel text-[10px] bg-[#68734B] text-[#F3EBDD] px-2 py-0.5 border border-[#242424]">
                        {item.type}
                      </span>
                      <span className="font-roboto text-xs font-bold text-[#242424]">
                        {item.organization}
                      </span>
                    </div>
                    <span className="font-roboto text-xs text-[#A84436] font-semibold">
                      {item.period}
                    </span>
                  </div>

                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="space-y-2 max-w-3xl">
                      <h3 className="font-classic text-2xl sm:text-3xl text-[#242424]">
                        {item.title}
                      </h3>
                      <p className="font-georama text-sm sm:text-base text-[#242424]/85 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    {/* {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="retro-btn bg-[#E8DDC8] hover:bg-[#D6AA45] px-4 py-2 text-xs uppercase tracking-wider shrink-0 self-start lg:self-center"
                      >
                        <span>{item.linkLabel}</span>
                        <ArrowUpRight className="size-3.5" />
                      </a>
                    )} */}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default JourneySection;
