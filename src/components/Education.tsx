"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data";
import { GraduationCap } from "lucide-react";

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-24 relative">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
            <span className="text-highlight font-mono text-xl md:text-2xl">05.</span>
            <span className="text-gradient">Education</span>
            <div className="h-[1px] bg-neutral-800 flex-grow ml-4 rounded-full" />
          </h2>
        </motion.div>

        <div className="space-y-8">
          {education.map((edu, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex items-start gap-6 bg-card border border-card-border p-8 rounded-2xl hover:border-primary/30 transition-colors holographic-card"
            >
              <div className="hidden sm:flex mt-1 p-4 bg-primary/10 rounded-full text-primary shrink-0">
                <GraduationCap className="w-8 h-8" />
              </div>
              
              <div className="flex-grow">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-2">
                  <h3 className="text-2xl font-bold text-white">{edu.institution}</h3>
                  <span className="text-neutral-400 font-mono text-sm mt-1 md:mt-0">{edu.date}</span>
                </div>
                <p className="text-lg text-primary font-medium mb-3">{edu.degree}</p>
                <div className="inline-block px-4 py-1.5 bg-neutral-800 rounded-full text-sm font-mono text-neutral-300">
                  {edu.score}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
