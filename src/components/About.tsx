"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data";
import { UserIcon } from "lucide-react";

export default function About() {
  const { about } = portfolioData;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: 0.15 
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="py-24 relative bg-black/30">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
            <span className="text-secondary font-mono text-xl md:text-2xl">01.</span>
            <span className="text-gradient">About Me</span>
            <div className="h-[1px] bg-neutral-800 flex-grow ml-4 rounded-full" />
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="bg-card border border-card-border p-8 md:p-12 rounded-2xl relative overflow-hidden group hover:border-accent/40 transition-colors holographic-card"
        >
          {/* Subtle background icon */}
          <UserIcon className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5 rotate-12 group-hover:text-accent/5 transition-colors duration-500 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col gap-6 text-neutral-300 leading-relaxed text-lg">
            {about.map((paragraph, idx) => (
              <motion.p key={idx} variants={itemVariants}>
                {paragraph}
              </motion.p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
