"use client";

import { useRef, useState, useEffect } from "react";
import { useMotionValue, useSpring } from "framer-motion";

export function useMagnetic() {
  const ref = useRef<HTMLElement>(null);
  const x = useSpring(useMotionValue(0), { damping: 20, stiffness: 150 });
  const y = useSpring(useMotionValue(0), { damping: 20, stiffness: 150 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!ref.current) return;
      const { clientX, clientY } = e;
      const { left, top, width, height } = ref.current.getBoundingClientRect();
      
      const centerX = left + width / 2;
      const centerY = top + height / 2;
      
      const dx = clientX - centerX;
      const dy = clientY - centerY;
      
      const distance = Math.sqrt(dx * dx + dy * dy);
      const radius = 100; // Activation radius

      if (distance < radius) {
        // Move the element slightly toward the mouse
        x.set(dx * 0.3);
        y.set(dy * 0.3);
        
        // Dispatch custom event for the cursor to snap
        const event = new CustomEvent("magnetic-hover", {
          detail: { 
            active: true, 
            x: centerX, 
            y: centerY, 
            width, 
            height,
            isMagnetic: true 
          }
        });
        window.dispatchEvent(event);
      } else {
        x.set(0);
        y.set(0);
      }
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
      window.dispatchEvent(new CustomEvent("magnetic-hover", { detail: { active: false } }));
    };

    window.addEventListener("mousemove", handleMouseMove);
    ref.current?.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      ref.current?.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [x, y]);

  return { ref, x, y };
}
