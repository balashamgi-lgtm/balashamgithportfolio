import {
  Globe,
  Layers,
  Layout,
  Sparkles,
  Smartphone,
  Wrench,
} from "lucide-react";
import { SERVICES } from "../data/portfolioData";
import {
  AnimatedContent,
  BlurText,
  DecryptedText,
  GlareHover,
  SpotlightCard,
} from "../components/reactbits";

const SERVICE_ICONS = {
  Globe,
  Layout,
  Sparkles,
  Layers,
  Smartphone,
  Wrench,
};

const ServicesSection = () => {
  return (
    <section
      id="services"
      className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-white/[0.05]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col gap-3">
          <DecryptedText
            text="05 // SERVICES"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-400"
          />
          <BlurText
            text="How I can help your next project."
            as="h2"
            className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
          />
          <p className="max-w-2xl text-base text-slate-400">
            From responsive user interfaces to interactive React.js & Next.js
            applications and ongoing frontend care.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName] || Globe;
            return (
              <AnimatedContent key={service.id} delay={idx * 0.06}>
                <SpotlightCard className="h-full">
                  <GlareHover className="flex h-full flex-col justify-between p-6">
                    <div>
                      <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-500/25 bg-indigo-500/10 text-indigo-300">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg font-semibold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 font-mono text-[11px] text-cyan-400/80">
                      <span className="h-1 w-4 rounded-full bg-cyan-400/60" />
                      <span>0{idx + 1}</span>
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

export default ServicesSection;
