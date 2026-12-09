import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const AnimatedContent = ({
  children,
  distance = 36,
  direction = "vertical",
  delay = 0,
  duration = 0.65,
  className = "",
}) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setShown(true);
      return;
    }

    const axis = direction === "horizontal" ? "x" : "y";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          gsap.fromTo(
            el,
            { [axis]: distance, opacity: 0 },
            {
              [axis]: 0,
              opacity: 1,
              duration,
              delay,
              ease: "power3.out",
            }
          );
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [distance, direction, delay, duration, shown]);

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  );
};

export default AnimatedContent;
