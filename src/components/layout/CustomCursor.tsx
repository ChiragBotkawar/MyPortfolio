"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  const springX = useSpring(rawX, { stiffness: 500, damping: 30 });
  const springY = useSpring(rawY, { stiffness: 500, damping: 30 });

  const trailX = useSpring(rawX, { stiffness: 100, damping: 20 });
  const trailY = useSpring(rawY, { stiffness: 100, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseEnter = () => setIsVisible(true);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handlePointerDetect = () => {
      const el = document.elementFromPoint(rawX.get(), rawY.get());
      const isPointerEl =
        el?.tagName === "A" ||
        el?.tagName === "BUTTON" ||
        el?.closest("a") !== null ||
        el?.closest("button") !== null ||
        window.getComputedStyle(el as Element).cursor === "pointer";
      setIsPointer(!!isPointerEl);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousemove", handlePointerDetect, { passive: true });
    document.addEventListener("mouseenter", handleMouseEnter);
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousemove", handlePointerDetect);
      document.removeEventListener("mouseenter", handleMouseEnter);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [rawX, rawY, isVisible]);

  return (
    <>
      {/* Trail dot */}
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[9998] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-indigo-500/30"
        style={{
          x: trailX,
          y: trailY,
          opacity: isVisible ? 1 : 0,
          scale: isPointer ? 1.5 : isClicking ? 0.8 : 1,
        }}
        transition={{ scale: { duration: 0.15 } }}
      />

      {/* Main cursor dot */}
      <motion.div
        ref={cursorRef}
        className="pointer-events-none fixed top-0 left-0 z-[9999] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400"
        style={{
          x: springX,
          y: springY,
          opacity: isVisible ? 1 : 0,
          scale: isClicking ? 0.5 : 1,
        }}
      />
    </>
  );
}
