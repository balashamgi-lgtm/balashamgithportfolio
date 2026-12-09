import { ArrowDownRight, ArrowUpRight, Mail, Terminal } from "lucide-react";
import { OWNER } from "#constants/portfolioData";
import SplitText from "#components/reactbits/SplitText";
import DecryptedText from "#components/reactbits/DecryptedText";
import Magnet from "#components/reactbits/Magnet";

const HeroSection = ({ onOpenResume }) => {
  return (
    <section
      id="hero"
      className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      {/* Top Vintage Editorial Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-8 border-b-2 border-[#242424] font-roboto text-xs">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 bg-[#68734B] text-[#F3EBDD] px-2.5 py-1 border-2 border-[#242424] font-pixel text-[10px] tracking-wider">
            <span className="size-2 bg-[#D6AA45] inline-block animate-pulse" />
            SYS.01 // ONLINE
          </span>
          <span className="text-[#242424]/75 hidden sm:inline">
            PORTFOLIO EDITION — VOL. II
          </span>
        </div>

        <div className="flex items-center gap-3 text-[#242424]/80">
          <DecryptedText
            text="FRONTEND DEVELOPER"
            className="font-bold tracking-widest uppercase"
            animateOn="both"
          />
          <span className="hidden md:inline text-[#D96C36]">///</span>
          <span className="hidden md:inline">REACT · NEXT · JS · TS</span>
        </div>
      </div>

      {/* Main Asymmetric Hero Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left: Editorial Typography & CTAs */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 bg-[#E8DDC8] border-2 border-[#242424] px-3 py-1.5 shadow-[3px_3px_0_#242424]">
            <Terminal className="size-3.5 text-[#D96C36]" />
            <span className="font-roboto text-xs uppercase tracking-wider">
              Hello, I’m{" "}
              <strong className="text-[#A84436]">{OWNER.name}</strong>
            </span>
          </div>

          <SplitText
            as="h1"
            text="Building classic, dependable web experiences."
            className="font-classic text-5xl sm:text-6xl md:text-7xl xl:text-[5.25rem] leading-[0.95] tracking-tight text-[#242424]"
            stagger={0.04}
          />

          <p className="font-georama text-base sm:text-lg text-[#242424]/85 max-w-2xl leading-relaxed">
            {OWNER.tagline} Combining strong{" "}
            <span className="font-roboto text-sm bg-[#E8DDC8] px-1.5 py-0.5 border border-[#242424]">
             Web Development
            </span>{" "}
            fundamentals with modern Next Js, React.Js, JavaScript, TypeScript, and
            thoughtful interface craft.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Magnet magnetStrength={5}>
              <a
                href="#projects"
                className="retro-btn bg-[#D96C36] text-[#F3EBDD] hover:bg-[#A84436] px-6 py-3 text-xs sm:text-sm uppercase tracking-wider"
              >
                <span>View My Work</span>
                <ArrowDownRight className="size-4" />
              </a>
            </Magnet>

            <Magnet magnetStrength={5}>
              <a
                href="#contact"
                className="retro-btn bg-[#F3EBDD] text-[#242424] hover:bg-[#D6AA45] px-6 py-3 text-xs sm:text-sm uppercase tracking-wider"
              >
                <Mail className="size-4" />
                <span>Let’s Connect</span>
              </a>
            </Magnet>

            <button
              type="button"
              onClick={onOpenResume}
              className="font-roboto text-xs uppercase tracking-wider underline underline-offset-4 decoration-2 hover:text-[#D96C36] cursor-pointer px-2 py-2"
            >
              Read Resume.pdf →
            </button>
          </div>

          {/* Social Links Strip */}
          <div className="pt-4 border-t-2 border-dashed border-[#242424]/30 flex flex-wrap items-center gap-3">
            <span className="font-pixel text-[10px] uppercase text-[#242424]/70 mr-1">
              LINKS:
            </span>
            {OWNER.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-roboto text-xs px-2.5 py-1 bg-[#E8DDC8] border border-[#242424] hover:bg-[#242424] hover:text-[#F3EBDD] transition-colors"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="size-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Right: Vintage Macintosh Window Frame */}
        <div className="lg:col-span-5">
          <div className="retro-box overflow-hidden">
            {/* Retro Window Title Bar */}
            <div className="bg-[#E8DDC8] border-b-2 border-[#242424] px-3 py-2 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="size-3 bg-[#A84436] border border-[#242424]" />
                <span className="size-3 bg-[#D6AA45] border border-[#242424]" />
                <span className="size-3 bg-[#68734B] border border-[#242424]" />
              </div>
              <span className="font-pixel text-[10px] tracking-wider text-[#242424]">
                PORTRAIT_01.IMG
              </span>
              <span className="font-roboto text-[10px] text-[#242424]/70">
                2001
              </span>
            </div>

            {/* Portrait Container */}
            <div className="p-4 bg-[#F3EBDD]">
              <div className="relative border-2 border-[#242424] bg-[#E8DDC8] overflow-hidden aspect-[4/4.2]">
                <img
                  src={OWNER.portraitMain}
                  alt="Portrait of Bala Shamgith"
                  title="Bala Shamgith – Frontend Developer"
                  className="w-full h-full object-cover object-center contrast-[1.03]"
                />
                {/* Corner Technical Tag */}
                <div className="absolute bottom-3 left-3 right-3 bg-[#F3EBDD]/95 border-2 border-[#242424] px-3 py-2 flex items-center justify-between gap-2 shadow-[3px_3px_0_#242424]">
                  <div>
                    <p className="font-roboto text-[10px] uppercase tracking-widest text-[#68734B] font-bold">
                      VERIFIED PROFILE
                    </p>
                    <p className="font-classic text-xl leading-none text-[#242424]">
                      {OWNER.name}
                    </p>
                  </div>
                  <span className="font-pixel text-[10px] bg-[#D6AA45] text-[#242424] border border-[#242424] px-2 py-1">
                   WEB DEVELOPMENT
                  </span>
                </div>
              </div>

              {/* Technical Annotation Footer */}
              <div className="mt-3 pt-3 border-t-2 border-dashed border-[#242424]/25 flex items-center justify-between font-roboto text-[11px] text-[#242424]/80">
                <span>LOC: WEB / REMOTE</span>
                <span>FOCUS: CLEAN CODE & UI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
