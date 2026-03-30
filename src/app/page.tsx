import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Achievements from "@/components/Achievements";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Education />
      <Achievements />
      
      {/* Footer */}
      <footer className="w-full py-8 text-center border-t border-neutral-900 mt-20">
        <p className="text-sm text-neutral-500 font-mono">
          Built with Next.js, Tailwind CSS & Framer Motion
        </p>
        <p className="text-xs text-neutral-600 mt-2">
          © {new Date().getFullYear()} Suyash Kumar Sharma
        </p>
      </footer>
    </main>
  );
}
