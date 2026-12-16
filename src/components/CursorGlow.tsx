import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const CursorGlow = () => {
  const prefersReducedMotion = useReducedMotion();
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined") return;

    // Only enable on devices with fine pointer (mouse/trackpad), not touch
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    let isVisible = false;
    let animationFrameId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible && glowRef.current) {
        isVisible = true;
        glowRef.current.style.opacity = "1";
      }
    };

    const onMouseLeave = () => {
      if (glowRef.current) {
        glowRef.current.style.opacity = "0";
        isVisible = false;
      }
    };

    const render = () => {
      // Smooth lerp (0.09) for a gentle, calm follow
      currentX += (mouseX - currentX) * 0.09;
      currentY += (mouseY - currentY) * 0.09;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <div
      ref={glowRef}
      className="fixed top-0 left-0 pointer-events-none z-[1] w-[460px] h-[460px] rounded-full opacity-0 transition-opacity duration-700 ease-out"
      style={{
        background:
          "radial-gradient(circle, rgba(22, 119, 255, 0.07) 0%, rgba(11, 94, 215, 0.03) 40%, transparent 70%)",
        filter: "blur(40px)",
        willChange: "transform",
      }}
      aria-hidden="true"
    />
  );
};

export default CursorGlow;
