const StarBorder = ({
  as: Component = "button",
  className = "",
  color = "#22d3ee",
  children,
  ...props
}) => {
  return (
    <Component
      className={`relative inline-block overflow-hidden rounded-full p-[1px] ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className="animate-star-bottom pointer-events-none absolute -bottom-2 -right-[250%] z-0 h-1/2 w-[300%] rounded-full opacity-70"
        style={{
          background: `radial-gradient(circle, ${color}, transparent 12%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="animate-star-top pointer-events-none absolute -top-2 -left-[250%] z-0 h-1/2 w-[300%] rounded-full opacity-70"
        style={{
          background: `radial-gradient(circle, #818cf8, transparent 12%)`,
        }}
      />
      <div className="relative z-10 flex items-center justify-center gap-2 rounded-full border border-white/10 bg-[#0b0d14] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#121624]">
        {children}
      </div>
    </Component>
  );
};

export default StarBorder;
