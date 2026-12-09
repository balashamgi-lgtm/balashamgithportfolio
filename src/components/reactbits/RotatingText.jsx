import { useEffect, useState } from "react";

const RotatingText = ({
  texts = [],
  interval = 2800,
  className = "",
}) => {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (texts.length <= 1) return;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % texts.length);
        setVisible(true);
      }, 220);
    }, interval);

    return () => clearInterval(timer);
  }, [texts.length, interval]);

  if (!texts.length) return null;

  return (
    <span
      className={`inline-block transition-all duration-300 ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
      } ${className}`}
    >
      {texts[index]}
    </span>
  );
};

export default RotatingText;
