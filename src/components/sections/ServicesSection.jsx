import { SERVICES } from "#constants/portfolioData";
import ScrollReveal from "#components/reactbits/ScrollReveal";
import DecryptedText from "#components/reactbits/DecryptedText";

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative z-10 border-t-2 border-[#242424] bg-[#E8DDC8]/75 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-10 border-b-2 border-[#242424]">
          <div>
            <p className="font-pixel text-[11px] uppercase tracking-widest text-[#68734B] mb-1">
              <DecryptedText text="05 // SERVICE SPECIFICATIONS" animateOn="hover" />
            </p>
            <h2 className="font-classic text-4xl sm:text-5xl md:text-6xl leading-none text-[#242424]">
              Services
            </h2>
          </div>
          <p className="font-roboto text-xs text-[#242424]/75 max-w-xs">
            Structured frontend engineering services from initial layout to
            production deployment and ongoing care.
          </p>
        </div>

        {/* Retro Specification Table / Index Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t-2 border-l-2 border-[#242424] bg-[#F3EBDD] shadow-[6px_6px_0_#242424]">
          {SERVICES.map((service, idx) => (
            <ScrollReveal
              key={service.code}
              delay={idx * 0.04}
              className="border-r-2 border-b-2 border-[#242424] p-6 hover:bg-[#E8DDC8] transition-colors group"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-pixel text-[11px] px-2 py-0.5 bg-[#242424] text-[#F3EBDD] group-hover:bg-[#D96C36] transition-colors">
                  {service.code}
                </span>
                <span className="font-roboto text-[10px] uppercase tracking-widest text-[#242424]/60">
                  SPEC // 0{idx + 1}
                </span>
              </div>

              <h3 className="font-classic text-2xl sm:text-3xl text-[#242424] mb-2.5">
                {service.title}
              </h3>

              <p className="font-georama text-sm text-[#242424]/85 leading-relaxed">
                {service.description}
              </p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
