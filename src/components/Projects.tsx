"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { portfolioData } from "../data";
import { FolderGit2 } from "lucide-react";

function ProjectCard({ project, index }: { project: any, index: number }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glareX = useMotionValue(0);
  const glareY = useMotionValue(0);
  const glareOpacity = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [15, -15]), { damping: 25, stiffness: 150 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-15, 15]), { damping: 25, stiffness: 150 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct * 200);
    y.set(yPct * 200);
    
    glareX.set(mouseX);
    glareY.set(mouseY);
    glareOpacity.set(0.3);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    glareOpacity.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, perspective: 1000 }}
      className="group relative bg-card border border-card-border rounded-3xl overflow-hidden hover:border-primary/50 transition-colors holographic-card"
    >
      {/* Glare Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: useTransform(
            [glareX, glareY, glareOpacity],
            ([gx, gy, go]) => `radial-gradient(circle at ${gx}px ${gy}px, rgba(255,255,255,${go}), transparent 80%)`
          )
        }}
      />

      {/* Decorative top gradient */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-50 group-hover:opacity-100 transition-opacity" />
      
      <div className="p-6 md:p-8">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <FolderGit2 className="w-8 h-8" />
          </div>
        </div>

        <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        
        <ul className="mt-4 mb-8 space-y-3">
          {project.achievements.map((item: string, i: number) => (
            <li key={i} className="flex gap-3 items-start text-neutral-300">
              <span className="text-primary shrink-0 mt-1.5 opacity-70">▹</span>
              <span className="text-sm md:text-base leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech: string, i: number) => (
              <span 
                key={i} 
                className="px-3 py-1 text-xs font-mono text-primary bg-primary/10 border border-primary/20 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const projects = portfolioData.projects;

  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
            <span className="text-primary font-mono text-xl md:text-2xl">03.</span>
            <span className="text-gradient">Project Section</span>
            <div className="h-[1px] bg-neutral-800 flex-grow ml-4 rounded-full" />
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

