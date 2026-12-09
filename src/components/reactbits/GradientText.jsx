const GradientText = ({
  children,
  className = "",
  colors = ["#818cf8", "#22d3ee", "#c084fc", "#818cf8"],
}) => {
  return (
    <span
      className={`animate-gradient-text bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage: `linear-gradient(90deg, ${colors.join(", ")})`,
      }}
    >
      {children}
    </span>
  );
};

export default GradientText;
