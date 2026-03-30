"use client";

import { useEffect, useRef, useState } from "react";

interface Planet {
  x: number;
  y: number;
  radius: number;
  distance: number;
  speed: number;
  angle: number;
  color: string;
  glowColor: string;
  hasRing?: boolean;
  name: string;
}

interface Star {
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  baseOpacity: number;
}

interface Nebula {
  x: number;
  y: number;
  radius: number;
  color: string;
  vx: number;
  vy: number;
}

export default function UniverseBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);
  const mouse = useRef({ x: 0, y: 0, vx: 0, vy: 0, lastX: 0, lastY: 0 });

  useEffect(() => {
    setMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - mouse.current.lastX;
      const dy = e.clientY - mouse.current.lastY;
      mouse.current = { 
        x: (e.clientX - window.innerWidth / 2) * 0.05, 
        y: (e.clientY - window.innerHeight / 2) * 0.05,
        vx: dx,
        vy: dy,
        lastX: e.clientX,
        lastY: e.clientY
      };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    if (!mounted || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let w: number, h: number;
    let stars: Star[] = [];
    let planets: Planet[] = [];
    let nebulas: Nebula[] = [];
    let accretionAngle = 0;

    const init = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      
      // Starfield
      stars = [];
      for (let i = 0; i < 500; i++) {
        const opacity = Math.random();
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          size: Math.random() * 1.5 + 0.5,
          opacity: opacity,
          baseOpacity: opacity,
          speed: Math.random() * 0.5 + 0.1,
        });
      }

      // Nebulas
      nebulas = [
        { x: w * 0.2, y: h * 0.3, radius: w * 0.4, color: "rgba(100, 50, 255, 0.03)", vx: 0.2, vy: 0.1 },
        { x: w * 0.7, y: h * 0.6, radius: w * 0.5, color: "rgba(50, 200, 255, 0.02)", vx: -0.15, vy: -0.1 },
        { x: w * 0.5, y: h * 0.1, radius: w * 0.3, color: "rgba(255, 100, 100, 0.02)", vx: 0.1, vy: 0.15 },
      ];

      const planetTemplates = [
        { name: "Mercury", radius: 4, distance: 110, speed: 0.012, color: "#8C8C8C", glowColor: "rgba(140, 140, 140, 0.4)" },
        { name: "Venus", radius: 7, distance: 160, speed: 0.009, color: "#E3BB76", glowColor: "rgba(227, 187, 118, 0.4)" },
        { name: "Earth", radius: 8, distance: 230, speed: 0.007, color: "#2271B3", glowColor: "rgba(34, 113, 179, 0.4)" },
        { name: "Mars", radius: 6, distance: 300, speed: 0.006, color: "#E27B58", glowColor: "rgba(226, 123, 88, 0.4)" },
        { name: "Jupiter", radius: 20, distance: 400, speed: 0.0035, color: "#D39C7E", glowColor: "rgba(211, 156, 126, 0.4)" },
        { name: "Saturn", radius: 17, distance: 510, speed: 0.0028, color: "#C5AB6E", glowColor: "rgba(197, 171, 110, 0.4)", hasRing: true },
        { name: "Neptune", radius: 14, distance: 620, speed: 0.002, color: "#3E54E8", glowColor: "rgba(62, 84, 232, 0.4)" },
      ];

      planets = planetTemplates.map(p => ({
        ...p,
        x: 0,
        y: 0,
        angle: Math.random() * Math.PI * 2
      }));
    };

    const drawNebulas = () => {
      nebulas.forEach(n => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -n.radius) n.x = w + n.radius;
        if (n.x > w + n.radius) n.x = -n.radius;
        if (n.y < -n.radius) n.y = h + n.radius;
        if (n.y > h + n.radius) n.y = -n.radius;

        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.radius);
        g.addColorStop(0, n.color);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      });
    };

    const drawAccretionDisk = (cx: number, cy: number) => {
      accretionAngle += 0.01;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(accretionAngle);
      
      // Accretion disk rings
      for (let i = 0; i < 3; i++) {
        ctx.strokeStyle = `rgba(255, ${150 + i * 30}, 50, ${0.1 + i * 0.05})`;
        ctx.lineWidth = 10 + i * 5;
        ctx.beginPath();
        ctx.ellipse(0, 0, 75 + i * 15, 25 + i * 5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();

      // Main Sun glow
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 80);
      g.addColorStop(0, "rgba(255, 220, 100, 1)");
      g.addColorStop(0.3, "rgba(255, 100, 50, 0.6)");
      g.addColorStop(0.6, "rgba(255, 50, 20, 0.2)");
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, 80, 0, Math.PI * 2);
      ctx.fill();

      // Core
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(cx, cy, 28, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawStarsAndConstellations = () => {
      const mouseX = mouse.current.lastX;
      const mouseY = mouse.current.lastY;
      const warp = Math.sqrt(mouse.current.vx ** 2 + mouse.current.vy ** 2) * 0.01;

      stars.forEach((s, idx) => {
        const px = s.x - mouse.current.x * s.speed;
        const py = s.y - mouse.current.y * s.speed;
        
        ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
        ctx.beginPath();
        ctx.arc(px, py, s.size * (1 + warp), 0, Math.PI * 2);
        ctx.fill();
        
        // Connect stars near mouse (Constellations)
        const distToMouse = Math.sqrt((px - mouseX) ** 2 + (py - mouseY) ** 2);
        if (distToMouse < 120) {
          stars.forEach((s2, idx2) => {
            if (idx === idx2) return;
            const p2x = s2.x - mouse.current.x * s2.speed;
            const p2y = s2.y - mouse.current.y * s2.speed;
            const dist = Math.sqrt((px - p2x) ** 2 + (py - p2y) ** 2);
            if (dist < 80) {
              ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 * (1 - dist / 80) * (1 - distToMouse / 120)})`;
              ctx.lineWidth = 0.5;
              ctx.beginPath();
              ctx.moveTo(px, py);
              ctx.lineTo(p2x, p2y);
              ctx.stroke();
            }
          });
        }

        // Twinkle
        if (Math.random() > 0.98) s.opacity = Math.random() * s.baseOpacity;
      });
      
      // Decay velocity
      mouse.current.vx *= 0.95;
      mouse.current.vy *= 0.95;
    };

    const animate = () => {
      ctx.fillStyle = "#020202";
      ctx.fillRect(0, 0, w, h);

      drawNebulas();

      const cx = w / 2;
      const cy = h / 2;

      drawStarsAndConstellations();
      drawAccretionDisk(cx, cy);

      planets.forEach(p => {
        p.angle += p.speed;
        const planetX = cx + Math.cos(p.angle) * p.distance;
        const planetY = cy + Math.sin(p.angle) * p.distance;

        // Path
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.arc(cx, cy, p.distance, 0, Math.PI * 2);
        ctx.stroke();

        // Planet Body
        const g = ctx.createRadialGradient(planetX, planetY, 0, planetX, planetY, p.radius * 2);
        g.addColorStop(0, p.glowColor);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(planetX, planetY, p.radius * 2, 0, Math.PI * 2);
        ctx.fill();

        if (p.hasRing) {
          ctx.strokeStyle = "rgba(197, 171, 110, 0.3)";
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.ellipse(planetX, planetY, p.radius * 2.4, p.radius * 0.9, p.angle, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(planetX, planetY, p.radius, 0, Math.PI * 2);
        ctx.fill();

        // Atmospheric highlight
        ctx.fillStyle = "rgba(255,255,255,0.2)";
        ctx.beginPath();
        ctx.arc(planetX - p.radius * 0.3, planetY - p.radius * 0.3, p.radius * 0.4, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", init);
    init();
    animate();

    return () => {
      window.removeEventListener("resize", init);
      cancelAnimationFrame(animationFrameId);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#020202]">
      <canvas ref={canvasRef} className="block w-full h-full opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
    </div>
  );
}
