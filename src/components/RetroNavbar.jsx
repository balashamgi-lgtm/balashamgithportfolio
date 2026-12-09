import { useEffect, useState } from "react";
import dayjs from "dayjs";
import { FileText, Menu, X } from "lucide-react";
import { NAV_ITEMS, OWNER } from "#constants/portfolioData";

const RetroNavbar = ({ onOpenResume }) => {
  const [activeId, setActiveId] = useState("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [clock, setClock] = useState(() => dayjs().format("HH:mm"));

  useEffect(() => {
    const timer = setInterval(() => {
      setClock(dayjs().format("HH:mm"));
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const sectionIds = ["hero", ...NAV_ITEMS.map((item) => item.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.05 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#F3EBDD]/95 backdrop-blur-sm border-b-2 border-[#242424]">
      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4"
      >
        {/* Brand / System Masthead */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 group focus:outline-none"
        >
          <span className="size-8 bg-[#242424] text-[#F3EBDD] flex items-center justify-center font-pixel text-xs border-2 border-[#242424] group-hover:bg-[#D96C36] transition-colors">
            LW
          </span>
          <div className="leading-none">
            <span className="font-classic text-xl sm:text-2xl tracking-tight text-[#242424] block">
              {OWNER.name}
            </span>
            <span className="font-roboto text-[10px] uppercase tracking-widest text-[#68734B] hidden sm:block">
              DEV.SYS // {clock}
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map(({ id, num, label }) => {
            const isActive = activeId === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`px-3 py-1.5 font-roboto text-xs uppercase tracking-wider border-2 transition-all flex items-center gap-1.5 ${
                    isActive
                      ? "bg-[#242424] text-[#F3EBDD] border-[#242424] shadow-[2px_2px_0_#D96C36]"
                      : "border-transparent text-[#242424] hover:border-[#242424] hover:bg-[#E8DDC8]"
                  }`}
                >
                  <span
                    className={
                      isActive ? "text-[#D6AA45]" : "text-[#D96C36]"
                    }
                  >
                    {num}
                  </span>
                  <span>{label}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenResume}
            className="retro-btn bg-[#E8DDC8] hover:bg-[#D6AA45] text-[#242424] px-3 py-1.5 text-xs uppercase tracking-wider"
          >
            <FileText className="size-3.5" />
            <span className="hidden sm:inline">Resume.pdf</span>
            <span className="sm:hidden">CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="lg:hidden retro-btn bg-[#F3EBDD] text-[#242424] p-2"
          >
            {mobileOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t-2 border-[#242424] bg-[#E8DDC8] px-4 py-4">
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {NAV_ITEMS.map(({ id, num, label }) => {
              const isActive = activeId === id;
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={handleNavClick}
                    className={`flex items-center gap-2 px-3 py-2.5 border-2 border-[#242424] font-roboto text-xs uppercase tracking-wider ${
                      isActive
                        ? "bg-[#242424] text-[#F3EBDD]"
                        : "bg-[#F3EBDD] text-[#242424] hover:bg-[#D6AA45]"
                    }`}
                  >
                    <span className="text-[#D96C36] font-bold">{num}</span>
                    <span>{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
};

export default RetroNavbar;
