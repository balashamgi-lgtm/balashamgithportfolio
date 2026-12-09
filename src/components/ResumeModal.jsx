import { useEffect } from "react";
import { Download, ExternalLink, X } from "lucide-react";
import { OWNER } from "#constants/portfolioData";

const ResumeModal = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume Preview"
      className="fixed inset-0 z-[100] bg-[#242424]/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="retro-box w-full max-w-4xl h-[88vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Vintage Window Title Bar */}
        <div className="bg-[#E8DDC8] border-b-2 border-[#242424] px-4 py-2.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="size-4 bg-[#A84436] border-2 border-[#242424] hover:brightness-110 cursor-pointer"
            />
            <span className="size-4 bg-[#D6AA45] border-2 border-[#242424] hidden sm:inline-block" />
            <span className="size-4 bg-[#68734B] border-2 border-[#242424] hidden sm:inline-block" />
            <span className="font-roboto text-xs font-bold uppercase tracking-wider ml-2">
              DOCUMENT // RESUME.PDF
            </span>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={OWNER.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="retro-btn bg-[#F3EBDD] hover:bg-[#D6AA45] px-2.5 py-1 text-[11px] uppercase"
            >
              <ExternalLink className="size-3.5" />
              <span className="hidden sm:inline">Open Tab</span>
            </a>
            <a
              href={OWNER.resumeUrl}
              download="Bala_Shamgith_Resume.pdf"
              className="retro-btn bg-[#D96C36] text-[#F3EBDD] hover:bg-[#A84436] px-2.5 py-1 text-[11px] uppercase"
            >
              <Download className="size-3.5" />
              <span>Download</span>
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="retro-btn bg-[#F3EBDD] px-2 py-1 text-xs"
            >
              <X className="size-3.5" />
            </button>
          </div>
        </div>

        {/* Embedded PDF */}
        <div className="flex-1 bg-[#B8B1A5]/40 p-2 sm:p-4">
          <iframe
            src={OWNER.resumeUrl}
            title="Bala Shamgith Resume PDF"
            className="w-full h-full border-2 border-[#242424] bg-white"
          />
        </div>
      </div>
    </div>
  );
};

export default ResumeModal;
