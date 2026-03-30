"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function GlobalHUD() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] font-mono text-[10px] uppercase tracking-widest text-primary/40 overflow-hidden">
      {/* Corner Brackets */}
      <div className="absolute top-8 left-8 w-12 h-12 border-t border-l border-primary/30" />
      <div className="absolute top-8 right-8 w-12 h-12 border-t border-r border-primary/30" />
      <div className="absolute bottom-8 left-8 w-12 h-12 border-b border-l border-primary/30" />
      <div className="absolute bottom-8 right-8 w-12 h-12 border-b border-r border-primary/30" />

      {/* Coordinate Tracker */}
      <div className="absolute top-8 right-32 text-right">
        <p>COORDS_TRACKER</p>
        <p className="text-primary/60">X: {mousePos.x.toString().padStart(4, '0')}</p>
        <p className="text-primary/60">Y: {mousePos.y.toString().padStart(4, '0')}</p>
      </div>

      {/* System Status */}
      <div className="absolute bottom-8 left-32 flex items-center gap-4">
        <motion.div 
          animate={{ opacity: [0.2, 1, 0.2] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]"
        />
        <p>SYS_STATUS // <span className="text-green-500/60 font-bold">OPTIMAL</span></p>
      </div>

      {/* Network Indicator */}
      <div className="absolute top-32 right-8 flex flex-col gap-1 items-end">
        {[1, 2, 3, 4].map(i => (
          <motion.div 
            key={i}
            animate={{ opacity: [0.1, 0.6, 0.1] }}
            transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity }}
            className="h-[1px] bg-primary/40"
            style={{ width: `${10 + i * 5}px` }}
          />
        ))}
        <p className="mt-1">SIGNAL_STR</p>
      </div>

      {/* Viewport Scanline Overlay */}
      <div className="absolute inset-0 bg-scanlines opacity-[0.03]" />

      {/* Side Decorative Lines */}
      <div className="absolute top-1/2 left-8 -translate-y-1/2 flex flex-col gap-8 opacity-20">
        <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-primary to-transparent" />
        <p className="vertical-text">MARK_IV_UNIT</p>
        <div className="w-[1px] h-32 bg-gradient-to-b from-transparent via-primary to-transparent" />
      </div>

      <style jsx>{`
        .vertical-text {
          writing-mode: vertical-rl;
          text-orientation: mixed;
        }
        .bg-scanlines {
          background: linear-gradient(
            to bottom,
            transparent 50%,
            rgba(255, 255, 255, 0.5) 50%
          );
          background-size: 100% 4px;
        }
      `}</style>
    </div>
  );
}
