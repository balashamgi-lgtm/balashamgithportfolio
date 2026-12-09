const GlareHover = ({ children, className = "" }) => {
  return (
    <div className={`group/glare relative overflow-hidden ${className}`}>
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover/glare:translate-x-full"
      />
    </div>
  );
};

export default GlareHover;
