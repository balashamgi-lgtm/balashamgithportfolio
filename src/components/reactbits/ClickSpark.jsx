import { useEffect, useRef } from "react";

const RETRO_COLORS = ["#D96C36", "#A84436", "#68734B", "#D6AA45", "#242424"];

/**
 * ClickSpark — Adapted from React Bits Click Spark.
 * Emits crisp retro pixel-square sparks on pointer clicks.
 */
const ClickSpark = ({ children }) => {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId;
    const render = (now) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = now - spark.startTime;
        const progress = elapsed / spark.duration;
        if (progress >= 1) return false;

        const dist = spark.radius * (1 - Math.pow(1 - progress, 3));
        const x = spark.x + Math.cos(spark.angle) * dist;
        const y = spark.y + Math.sin(spark.angle) * dist;
        const size = Math.max(2, 6 * (1 - progress));

        ctx.globalAlpha = 1 - progress;
        ctx.fillStyle = spark.color;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
        return true;
      });
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    const handleClick = (e) => {
      const now = performance.now();
      const count = 8;
      for (let i = 0; i < count; i++) {
        sparksRef.current.push({
          x: e.clientX,
          y: e.clientY,
          angle: (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.25,
          radius: 24 + Math.random() * 14,
          duration: 380,
          startTime: now,
          color: RETRO_COLORS[i % RETRO_COLORS.length],
        });
      }
    };

    window.addEventListener("click", handleClick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("click", handleClick);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9999]"
      />
      {children}
    </>
  );
};

export default ClickSpark;
