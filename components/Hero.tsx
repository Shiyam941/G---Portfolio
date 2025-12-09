import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import Reveal from './Reveal';

const Hero: React.FC = () => {
  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      const navbarHeight = 80;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - navbarHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background blobs moved to App.tsx for global consistency */}
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center z-10">
        <Reveal>
            <div className="inline-block px-4 py-1.5 mb-6 rounded-full border border-neon-blue/30 bg-neon-blue/10 text-neon-blue text-sm font-semibold tracking-wide">
                Google Student Ambassador
            </div>
        </Reveal>
        
        <Reveal delay={100}>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            Hi, I'm <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-blue via-blue-400 to-purple-500">Shiyamsundar G</span>
          </h1>
        </Reveal>
        
        <Reveal delay={200}>
          <p className="text-xl md:text-2xl text-gray-400 mb-4 font-light">
            AI & Data Science Engineer  | MERN Stack Specialist
          </p>
        </Reveal>

        <Reveal delay={300}>
          <p className="max-w-2xl text-gray-300 mb-10 text-lg leading-relaxed">
            “Building scalable apps, leading communities, and solving real-world tech challenges.”
          </p>
        </Reveal>
        
        <Reveal delay={400}>
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#projects" 
              onClick={handleScrollToProjects}
              className="px-8 py-3.5 rounded-lg bg-neon-blue text-black font-bold flex items-center gap-2 hover:bg-cyan-400 transition-all shadow-[0_0_15px_rgba(6,182,212,0.5)] hover:shadow-[0_0_25px_rgba(6,182,212,0.7)]"
            >
              View Projects <ArrowRight size={20} />
            </a>
            <a 
              href="/resume.pdf" 
              className="px-8 py-3.5 rounded-lg glass-card text-white font-semibold flex items-center gap-2 hover:bg-white/10 transition-all border-white/20"
              target="_blank"
              rel="noopener noreferrer"
              download="Shiyamsundar_Resume.pdf"
            >
              Download Resume <Download size={20} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;