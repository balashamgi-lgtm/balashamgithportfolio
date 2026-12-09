import { useEffect, useRef } from "react";

/**
 * RetroGridBackground — Adapted from React Bits Squares/Grid Background.
 * Renders a subtle vintage drafting grid with gentle movement and hover cell highlights.
 */
const RetroGridBackground = ({
  squareSize = 44,
  borderColor = "rgba(36, 36, 36, 0.08)",
  hoverFillColor = "rgba(217, 108, 54, 0.14)",
  speed = 0.25,
  className = "",
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationId;
    let offset = { x: 0, y: 0 };
    let hoveredSquare = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const startX = -((offset.x % squareSize) + squareSize) % squareSize;
      const startY = -((offset.y % squareSize) + squareSize) % squareSize;

      ctx.lineWidth = 1;
      ctx.strokeStyle = borderColor;

      for (let x = startX; x < w + squareSize; x += squareSize) {
        for (let y = startY; y < h + squareSize; y += squareSize) {
          if (
            hoveredSquare &&
            Math.floor((x - startX) / squareSize) === hoveredSquare.col &&
            Math.floor((y - startY) / squareSize) === hoveredSquare.row
          ) {
            ctx.fillStyle = hoverFillColor;
            ctx.fillRect(x, y, squareSize, squareSize);
          }
          ctx.strokeRect(x + 0.5, y + 0.5, squareSize, squareSize);
        }
      }
    };

    const animate = () => {
      if (!prefersReducedMotion) {
        offset.x = (offset.x + speed) % squareSize;
        offset.y = (offset.y + speed * 0.5) % squareSize;
      }
      draw();
      if (!prefersReducedMotion) {
        animationId = requestAnimationFrame(animate);
      }
    };

    const handleMouseMove = (e) => {
      const startX = -((offset.x % squareSize) + squareSize) % squareSize;
      const startY = -((offset.y % squareSize) + squareSize) % squareSize;
      const col = Math.floor((e.clientX - startX) / squareSize);
      const row = Math.floor((e.clientY - startY) / squareSize);
      hoveredSquare = { col, row };
      if (prefersReducedMotion) draw();
    };

    const handleMouseLeave = () => {
      hoveredSquare = null;
      if (prefersReducedMotion) draw();
    };

    resize();
    animate();

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [squareSize, borderColor, hoverFillColor, speed]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 ${className}`}
    />
  );
};

export default RetroGridBackground;
