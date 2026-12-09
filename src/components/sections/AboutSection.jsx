import { ABOUT_CONTENT, OWNER } from "#constants/portfolioData";
import ScrollReveal from "#components/reactbits/ScrollReveal";
import DecryptedText from "#components/reactbits/DecryptedText";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative z-10 border-t-2 border-[#242424] bg-[#E8DDC8]/70 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 mb-10 border-b-2 border-[#242424]">
          <div>
            <p className="font-pixel text-[11px] uppercase tracking-widest text-[#D96C36] mb-1">
              <DecryptedText text="01 // ABOUT THE DEVELOPER" animateOn="hover" />
            </p>
            <h2 className="font-classic text-4xl sm:text-5xl md:text-6xl leading-none text-[#242424]">
              Editorial Profile
            </h2>
          </div>
          <span className="font-roboto text-xs uppercase tracking-wider bg-[#F3EBDD] border-2 border-[#242424] px-3 py-1">
            ARCHIVE FILE: BIO.TXT
          </span>
        </div>

        {/* Asymmetric Magazine Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Framed Vintage Photo Collage */}
          <ScrollReveal className="lg:col-span-5 space-y-5">
            <div className="retro-box p-3 bg-[#F3EBDD]">
              <div className="border-2 border-[#242424] overflow-hidden aspect-[4/3]">
                <img
                  src={OWNER.portraitSecondary}
                  alt="Bala Shamgith - Web Developer"
                  title="Bala Shamgith – Web Developer"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="pt-2.5 flex items-center justify-between font-roboto text-[11px] text-[#242424]/75">
                <span>FIG. 01 — ENGINEERING</span>
                <span>DSA + REACT.JS</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="retro-box-sm p-2 bg-[#F3EBDD]">
                <div className="border-2 border-[#242424] overflow-hidden aspect-[4/3]">
                  <img
                    src={OWNER.portraitCasual}
                    alt="Bala Shamgith — Casual Portrait"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-roboto text-[10px] text-[#242424]/75 block pt-1.5">
                  FIG. 02 — BUILDER
                </span>
              </div>
              <div className="retro-box-sm p-2 bg-[#F3EBDD]">
                <div className="border-2 border-[#242424] overflow-hidden aspect-[4/3]">
                  <img
                    src={OWNER.portraitConference}
                    alt="Bala Shamgith — Developer Snapshot"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="font-roboto text-[10px] text-[#242424]/75 block pt-1.5">
                  FIG. 03 — JOURNEY
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {ABOUT_CONTENT.highlights.map((item) => (
                <div
                  key={item.code}
                  className="retro-box-sm bg-[#F3EBDD] p-3 text-center"
                >
                  <span className="font-pixel text-[10px] text-[#D96C36] block">
                    {item.code}
                  </span>
                  <span className="font-classic text-2xl sm:text-3xl text-[#242424] block my-0.5">
                    {item.value}
                  </span>
                  <span className="font-roboto text-[10px] text-[#242424]/75 uppercase">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right Column: Large Pull Quote + Bio Copy */}
          <ScrollReveal delay={0.1} className="lg:col-span-7 space-y-6">
            <blockquote className="font-classic text-3xl sm:text-4xl md:text-[2.65rem] leading-[1.1] text-[#242424] border-l-4 border-[#D96C36] pl-5 py-1">
              “{ABOUT_CONTENT.pullQuote}”
            </blockquote>

            <div className="space-y-4 font-georama text-base sm:text-lg leading-relaxed text-[#242424]/90">
              {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Vintage Information Strip */}
            <div className="retro-box-sm bg-[#F3EBDD] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 font-roboto text-xs">
              <div>
                <span className="text-[#68734B] font-bold uppercase block mb-1">
                  Primary Approach
                </span>
                <p className="text-[#242424]/85">
                  Clean, maintainable code paired with efficient algorithms and
                  responsive, user-first design.
                </p>
              </div>
              <div>
                <span className="text-[#A84436] font-bold uppercase block mb-1">
                  Current Focus
                </span>
                <p className="text-[#242424]/85">
                  Frontend React.js & Next.js applications, UI engineering, and
                  continuous DSA problem solving.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
