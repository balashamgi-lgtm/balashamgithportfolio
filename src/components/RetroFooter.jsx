import { ArrowUp } from "lucide-react";
import { NAV_ITEMS, OWNER } from "#constants/portfolioData";

const RetroFooter = () => {
  return (
    <footer className="relative z-10 border-t-2 border-[#242424] bg-[#E8DDC8] text-[#242424]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pb-8 border-b-2 border-dashed border-[#242424]/30">
          <div className="md:col-span-5 space-y-2">
            <div className="flex items-center gap-2">
              <span className="font-pixel text-xs bg-[#242424] text-[#F3EBDD] px-2 py-0.5">
                COLOPHON
              </span>
              <span className="font-roboto text-xs text-[#68734B]">
                REV. 2026
              </span>
            </div>
            <p className="font-classic text-3xl tracking-tight">{OWNER.name}</p>
            <p className="font-roboto text-xs text-[#242424]/75 max-w-sm leading-relaxed">
              Frontend Developer — Crafted with classic editorial typography,
              vintage interface discipline, and modern React architecture.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="font-roboto text-[11px] uppercase tracking-widest text-[#242424]/60 mb-3">
              Index
            </p>
            <ul className="grid grid-cols-2 gap-2 font-roboto text-xs">
              {NAV_ITEMS.map(({ id, num, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="hover:text-[#D96C36] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="text-[#D96C36]">{num}</span>
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 flex md:justify-end">
            <a
              href="#hero"
              className="retro-btn bg-[#F3EBDD] hover:bg-[#D6AA45] px-4 py-2 text-xs uppercase tracking-wider"
            >
              <span>Back to Top</span>
              <ArrowUp className="size-3.5" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 font-roboto text-xs text-[#242424]/75">
          <p>© {new Date().getFullYear()} {OWNER.name}. All rights reserved.</p>
          <p>Built with React, Tailwind CSS, GSAP & React Bits</p>
        </div>
      </div>
    </footer>
  );
};

export default RetroFooter;
