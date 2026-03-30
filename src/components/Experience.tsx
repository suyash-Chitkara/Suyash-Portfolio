"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data";

export default function Experience() {
  const experiences = portfolioData.experience;

  return (
    <section id="experience" className="py-24 relative">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
            <span className="text-primary font-mono text-xl md:text-2xl">02.</span>
            <span className="text-gradient">Work Experience</span>
            <div className="h-[1px] bg-neutral-800 flex-grow ml-4 rounded-full" />
          </h2>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              {/* Timeline line for mobile */}
              <div className="hidden md:block absolute left-[3px] top-2 bottom-0 w-px bg-neutral-800" />
              
              <div className="md:grid md:grid-cols-4 gap-8">
                <div className="md:col-span-1 mb-4 md:mb-0 pt-1 relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-8 md:left-0 top-3 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-background" />
                  <p className="text-neutral-400 font-mono text-sm">{exp.date}</p>
                </div>
                
                <div className="md:col-span-3 bg-card border border-card-border p-6 rounded-2xl hover:border-primary/30 transition-colors group holographic-card">
                  <h3 className="text-xl font-bold text-white mb-1">
                    {exp.role} <span className="text-primary">@ {exp.company}</span>
                  </h3>
                  
                  <ul className="mt-6 space-y-4">
                    {exp.achievements.map((item, i) => (
                      <li key={i} className="flex gap-4 items-start text-neutral-300">
                        <span className="text-primary shrink-0 mt-1.5">▹</span>
                        <span className="leading-relaxed text-sm md:text-base">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
