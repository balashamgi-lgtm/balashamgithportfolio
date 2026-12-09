import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * SplitText — Adapted from React Bits Split Text.
 * Animates words/characters with crisp editorial stagger.
 */
const SplitText = ({
  text,
  className = "",
  as: Tag = "p",
  delay = 0,
  stagger = 0.035,
  mode = "words",
  triggerOnScroll = false,
}) => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (prefersReducedMotion) return;

      const items = el.querySelectorAll(".split-unit");
      if (!items.length) return;

      const animConfig = {
        y: 0,
        opacity: 1,
        duration: 0.65,
        stagger,
        delay,
        ease: "power3.out",
      };

      if (triggerOnScroll) {
        animConfig.scrollTrigger = {
          trigger: el,
          start: "top 88%",
          once: true,
        };
      }

      gsap.fromTo(
        items,
        { y: 26, opacity: 0 },
        animConfig
      );
    },
    { scope: containerRef, dependencies: [text] }
  );

  const units =
    mode === "chars"
      ? [...text].map((char, idx) => (
          <span
            key={idx}
            className="split-unit inline-block will-change-transform"
          >
            {char === " " ? "\u00A0" : char}
          </span>
        ))
      : text.split(" ").map((word, idx, arr) => (
          <span key={idx} className="inline-block overflow-hidden align-bottom">
            <span className="split-unit inline-block will-change-transform">
              {word}
              {idx < arr.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        ));

  return (
    <Tag ref={containerRef} className={className}>
      {units}
    </Tag>
  );
};

export default SplitText;
