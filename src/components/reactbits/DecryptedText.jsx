import { useEffect, useRef, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/<>[]";

/**
 * DecryptedText — Adapted from React Bits Decrypted Text.
 * Retro terminal scramble-decode animation on mount or hover.
 */
const DecryptedText = ({
  text,
  className = "",
  speed = 32,
  animateOn = "both", // "mount" | "hover" | "both"
}) => {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef(null);

  const runScramble = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setDisplayText(text);
      return;
    }

    if (intervalRef.current) clearInterval(intervalRef.current);
    let iteration = 0;

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) return text[index];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );

      iteration += 0.6;
      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
        setDisplayText(text);
      }
    }, speed);
  };

  useEffect(() => {
    if (animateOn === "mount" || animateOn === "both") {
      runScramble();
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <span
      className={className}
      onMouseEnter={
        animateOn === "hover" || animateOn === "both" ? runScramble : undefined
      }
    >
      {displayText}
    </span>
  );
};

export default DecryptedText;
