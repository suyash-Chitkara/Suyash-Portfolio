"use client";

import { useEffect, useRef } from "react";
import { motion, Variants, useMotionValue, useTransform, useSpring } from "framer-motion";
import { portfolioData } from "../data";
import { Mail, Code2, Database, Cloud, Cpu, Globe, Infinity as InfinityIcon } from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className}>
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" stroke="none" className={className}>
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);
import { useMagnetic } from "../hooks/useMagnetic";

import Image from "next/image";

export default function Hero() {
  const { name, role, summary, github, linkedin, email } = portfolioData.basics;
  const magneticButton = useMagnetic();
  
  // Parallax Values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-500, 500], [7, -7]), { damping: 30, stiffness: 100 });
  const rotateY = useSpring(useTransform(mouseX, [-500, 500], [-7, 7]), { damping: 30, stiffness: 100 });
  
  const moveX = useSpring(useTransform(mouseX, [-500, 500], [-25, 25]), { damping: 30, stiffness: 100 });
  const moveY = useSpring(useTransform(mouseY, [-500, 500], [-25, 25]), { damping: 30, stiffness: 100 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const orbitIcons: { Icon: any; delay: number; radius: number; speed: number }[] = [
    { Icon: Code2, delay: 0, radius: 160, speed: 20 },
    { Icon: Database, delay: 2, radius: 180, speed: 25 },
    { Icon: Cloud, delay: 4, radius: 200, speed: 22 },
    { Icon: Cpu, delay: 6, radius: 170, speed: 28 },
    { Icon: InfinityIcon, delay: 8, radius: 190, speed: 24 },
  ];

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center pt-32 pb-20 overflow-hidden">
      <div className="container px-6 mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left Content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            style={{ x: moveX, y: moveY }}
          >
            <motion.p 
              variants={itemVariants} 
              className="text-primary font-mono mb-6 text-sm md:text-base uppercase tracking-[0.2em] font-bold"
            >
              Hi, my name is
            </motion.p>
            
            <motion.h1 
              variants={itemVariants} 
              className="text-6xl md:text-9xl font-black tracking-tighter mb-6 leading-[0.9]"
            >
              <span className="text-white inline-block hover:text-primary transition-colors cursor-default">{name.split(' ')[0]}</span>
              <br />
              <span className="text-white/30 inline-block">{name.split(' ').slice(1).join(' ')}.</span>
            </motion.h1>
            
            <motion.h2 
              variants={itemVariants} 
              className="text-xl md:text-4xl font-semibold bg-gradient-to-r from-primary via-accent to-highlight bg-clip-text text-transparent mb-10 tracking-tight"
            >
              {role}.
            </motion.h2>
            
            <motion.p 
              variants={itemVariants} 
              className="text-lg md:text-xl text-neutral-400 max-w-xl mb-12 leading-relaxed font-light"
            >
              {summary}
            </motion.p>
            
            <motion.div 
              variants={itemVariants} 
              className="flex flex-wrap justify-center lg:justify-start items-center gap-8"
            >
              <motion.div
                ref={magneticButton.ref as any}
                style={{ x: magneticButton.x, y: magneticButton.y }}
              >
                <a 
                  href={`mailto:${email}`}
                  className="magnetic group px-10 py-5 rounded-2xl bg-primary text-white font-bold transition-all flex items-center gap-3 shadow-[0_20px_50px_rgba(59,130,246,0.3)] hover:shadow-[0_20px_60px_rgba(59,130,246,0.5)] hover:scale-105 active:scale-95"
                >
                  <Mail className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Get in Touch
                </a>
              </motion.div>
              
                <a href={github} target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-white transition-all hover:scale-125">
                  <GithubIcon className="w-8 h-8" />
                </a>
                <a href={linkedin} target="_blank" rel="noreferrer" className="text-neutral-500 hover:text-white transition-all hover:scale-125">
                  <LinkedinIcon className="w-8 h-8" />
                </a>
            </motion.div>
          </motion.div>

          {/* Right Profile Picture Area */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
            style={{ rotateX, rotateY, perspective: 1000 }}
          >
            {/* Animated Orbiting Icons */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              {orbitIcons.map(({ Icon: OrbitIcon, delay, radius, speed }, i) => (
                <motion.div
                  key={i}
                  className="absolute left-1/2 top-1/2 -ml-4 -mt-4 p-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 text-primary/70"
                  animate={{
                    rotate: [0, 360],
                  }}
                  transition={{
                    duration: speed,
                    repeat: Infinity,
                    ease: "linear",
                    delay: -delay,
                  }}
                  style={{
                    transformOrigin: `${radius as any}px center`,
                    left: `calc(50% - ${radius as any}px)`,
                  }}
                >
                  <OrbitIcon size={20} />
                </motion.div>
              ))}
            </div>

            {/* Glowing Backdrop */}
            <div className="absolute -inset-10 bg-gradient-to-tr from-primary/20 via-accent/20 to-highlight/20 rounded-full blur-3xl opacity-40 animate-pulse" />
            
            {/* Main Picture Frame */}
            <div className="relative w-80 h-80 md:w-[450px] md:h-[450px] group">
              <div className="absolute -inset-1 bg-gradient-to-tr from-primary via-accent to-highlight rounded-[3rem] opacity-30 group-hover:opacity-60 transition-opacity blur-sm" />
              <div className="relative h-full w-full rounded-[2.8rem] overflow-hidden border-2 border-white/10 bg-neutral-900">
                <Image
                  src="/profile.jpg"
                  alt={name}
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
                  priority
                />
                
                {/* Overlay Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </div>
              
              {/* Decorative rings */}
              <div className="absolute -inset-4 border border-white/5 rounded-[3.5rem] pointer-events-none" />
              <div className="absolute -inset-8 border border-white/5 rounded-[4rem] pointer-events-none opacity-50" />
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Decorative background number */}
      <div className="absolute bottom-10 right-10 text-[20vw] font-black text-white/[0.02] select-none pointer-events-none leading-none">
        01
      </div>
    </section>
  );
}

