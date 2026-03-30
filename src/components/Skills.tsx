"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { portfolioData } from "../data";
import { useMagnetic } from "../hooks/useMagnetic";

function SkillTag({ skill }: { skill: string }) {
  const { ref, x, y } = useMagnetic();
  return (
    <motion.li
      ref={ref as any}
      style={{ x, y }}
      className="magnetic px-3 py-1.5 bg-accent/10 text-neutral-300 text-sm rounded-lg border border-accent/20 hover:bg-accent hover:text-white transition-all cursor-default"
    >
      {skill}
    </motion.li>
  );
}

function SkillCard({ category, items }: { category: string; items: string[] }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-100, 100], [10, -10]), { damping: 20 });
  const rotateY = useSpring(useTransform(x, [-100, 100], [-10, 10]), { damping: 20 });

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
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, perspective: 1000 }}
      className="bg-card border border-card-border p-6 rounded-2xl hover:border-accent/40 transition-colors group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
      <h3 className="text-lg font-bold text-white mb-6 border-b border-neutral-800 pb-3 relative z-10">{category}</h3>
      <ul className="flex flex-wrap gap-2 relative z-10">
        {items.map((skill, i) => (
          <SkillTag key={i} skill={skill} />
        ))}
      </ul>
    </motion.div>
  );
}

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-24 relative bg-black/50">
      <div className="container px-6 mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold flex items-center gap-4">
            <span className="text-accent font-mono text-xl md:text-2xl">04.</span>
            <span className="text-gradient">Technical Skills</span>
            <div className="h-[1px] bg-neutral-800 flex-grow ml-4 rounded-full" />
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <SkillCard key={category} category={category} items={items as string[]} />
          ))}
        </div>
      </div>
    </section>
  );
}
