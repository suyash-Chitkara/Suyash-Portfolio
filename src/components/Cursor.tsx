"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useSpring, useMotionValue, AnimatePresence } from "framer-motion";

export default function Cursor() {
  const [mounted, setMounted] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [magneticData, setMagneticData] = useState<{ active: boolean; x?: number; y?: number; width?: number; height?: number } | null>(null);
  
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  const springConfig = { damping: 25, stiffness: 250 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  const ghostSpringX = useSpring(cursorX, { damping: 40, stiffness: 100 });
  const ghostSpringY = useSpring(cursorY, { damping: 40, stiffness: 100 });

  useEffect(() => {
    setMounted(true);
    
    const moveCursor = (e: MouseEvent) => {
      if (magneticData?.active && magneticData.x && magneticData.y) {
        // When magnetic, we don't follow the mouse, but we'll use small offsets if needed
        // For now, let the magnetic hook handle the "snap" via event
        return;
      }
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === "A" || 
        target.tagName === "BUTTON" || 
        target.closest("a") || 
        target.closest("button") ||
        target.classList.contains("magnetic")
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMagnetic = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setMagneticData(detail);
      if (detail.active && detail.x && detail.y) {
        cursorX.set(detail.x);
        cursorY.set(detail.y);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleHover);
    window.addEventListener("magnetic-hover", handleMagnetic);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleHover);
      window.removeEventListener("magnetic-hover", handleMagnetic);
    };
  }, [cursorX, cursorY, magneticData]);

  if (!mounted) return null;

  return (
    <>
      {/* Main outer ring */}
      <motion.div
        className="fixed top-0 left-0 border border-primary z-[9999] pointer-events-none mix-blend-difference overflow-hidden"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
          width: magneticData?.active ? (magneticData.width! + 20) : (isHovered ? 80 : 32),
          height: magneticData?.active ? (magneticData.height! + 20) : (isHovered ? 80 : 32),
          borderRadius: magneticData?.active ? "12px" : "50%",
        }}
        animate={{
          scale: isHovered && !magneticData?.active ? 1.2 : 1,
          backgroundColor: isHovered ? "rgba(59, 130, 246, 0.15)" : "transparent",
        }}
        transition={{ type: "spring", damping: 20, stiffness: 200 }}
      />
      
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-primary z-[9999] pointer-events-none"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isHovered || magneticData?.active ? 0 : 1,
          opacity: isHovered || magneticData?.active ? 0 : 1,
        }}
      />

      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-primary/20 z-[9998] pointer-events-none"
        style={{
          x: ghostSpringX,
          y: ghostSpringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />
    </>
  );
}
