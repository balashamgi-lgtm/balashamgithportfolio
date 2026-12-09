import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const BlurText = ({
  text = "",
  className = "",
  delay = 0,
  stagger = 0.06,
  as: Tag = "p",
}) => {
  const ref = useRef(null);
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || animated) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const words = el.querySelectorAll(".rb-blur-word");
          gsap.fromTo(
            words,
            { filter: "blur(10px)", opacity: 0, y: 16 },
            {
              filter: "blur(0px)",
              opacity: 1,
              y: 0,
              duration: 0.65,
              delay,
              stagger,
              ease: "power3.out",
            }
          );
          setAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, stagger, animated]);

  return (
    <Tag ref={ref} className={className}>
      {text.split(" ").map((word, i, arr) => (
        <span key={i} className="rb-blur-word inline-block will-change-transform">
          {word}
          {i < arr.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </Tag>
  );
};

export default BlurText;
