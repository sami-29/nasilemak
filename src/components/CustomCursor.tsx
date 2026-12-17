"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Global spring-physics editorial cursor.
 * Reads `data-cursor="LABEL"` from any hovered ancestor to morph boldly into a pill.
 * Automatically stays hidden on touch / non-hover devices.
 */
export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const x = useSpring(mouseX, { stiffness: 360, damping: 30, mass: 0.35 });
  const y = useSpring(mouseY, { stiffness: 360, damping: 30, mass: 0.35 });

  useEffect(() => {
    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!canHover) return;

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const nextLabel = cursorEl?.getAttribute("data-cursor") || null;
      setLabel(nextLabel);
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setIsPressed(true);
    const onUp = () => setIsPressed(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  return (
    <motion.div
      style={{ x, y }}
      className="pointer-events-none fixed top-0 left-0 z-[99] hidden -translate-x-1/2 -translate-y-1/2 lg:block"
    >
      <motion.div
        animate={{
          width: label ? "auto" : 12,
          height: label ? 36 : 12,
          paddingLeft: label ? 16 : 0,
          paddingRight: label ? 16 : 0,
          scale: isPressed ? 0.9 : 1,
          backgroundColor: label ? "#B8361E" : "#111110",
          opacity: label ? 1 : 0.7,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 28 }}
        className="flex items-center justify-center whitespace-nowrap rounded-full font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#FAF7F2] shadow-xl shadow-black/25 ring-1 ring-white/20"
      >
        {label}
      </motion.div>
    </motion.div>
  );
}
