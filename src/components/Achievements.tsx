"use client";

import { motion } from "framer-motion";
import { portfolioData } from "../data";
import { Trophy } from "lucide-react";

export default function Achievements() {
  const { achievements } = portfolioData;

  return (
    <section id="achievements" className="py-24 relative bg-black/50">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
            <span className="text-secondary font-mono text-xl md:text-2xl">06.</span>
            <span className="text-gradient">Achievements</span>
            <div className="h-[1px] bg-neutral-800 flex-grow ml-4 rounded-full" />
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((achievement, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group flex gap-4 p-6 bg-card border border-card-border rounded-xl hover:border-accent/40 hover:bg-card-hover transition-all"
            >
              <div className="mt-1 text-accent relative">
                <Trophy className="w-6 h-6 z-10 relative" />
                <div className="absolute inset-0 bg-accent blur-[20px] opacity-0 group-hover:opacity-50 transition-opacity" />
              </div>
              <p className="text-neutral-300 leading-relaxed text-sm md:text-base">
                {/* Highlight numbers safely */}
                <span dangerouslySetInnerHTML={{ __html: achievement.replace(/(\d+(?:\+|-Day|-Tier|%|K|M)?)/g, '<span class="text-white font-bold">$1</span>') }} />
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
