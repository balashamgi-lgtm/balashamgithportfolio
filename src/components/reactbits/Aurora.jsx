import { memo } from "react";

const Aurora = memo(({ className = "" }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className="animate-aurora-1 absolute -top-1/3 -left-1/4 h-[70vh] w-[70vw] rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.75) 0%, rgba(56,189,248,0.25) 45%, transparent 75%)",
        }}
      />
      <div
        className="animate-aurora-2 absolute -right-1/4 top-1/4 h-[65vh] w-[65vw] rounded-full opacity-25 blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.65) 0%, rgba(168,85,247,0.3) 50%, transparent 75%)",
        }}
      />
      <div
        className="absolute bottom-0 left-1/3 h-[45vh] w-[45vw] rounded-full opacity-20 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(168,85,247,0.5) 0%, transparent 70%)",
        }}
      />
    </div>
  );
});

Aurora.displayName = "Aurora";

export default Aurora;
