import React from 'react';
import Reveal from './Reveal';
import { User, Cpu, BookOpen } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative bg-black/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <User className="text-neon-blue" /> About Me
            </h2>
            <div className="h-1 w-20 bg-neon-blue mx-auto rounded-full"></div>
          </div>
        </Reveal>

        <Reveal delay={200}>
          <div className="glass-card p-8 md:p-10 rounded-2xl relative overflow-hidden">
             <div className="absolute top-0 left-0 w-2 h-full bg-gradient-to-b from-neon-blue to-purple-600"></div>
             
             <p className="text-lg text-gray-300 leading-relaxed mb-6">
               I am a <span className="text-white font-semibold">B.Tech student in Artificial Intelligence and Data Science</span> at Muthayammal Engineering College. 
               My technical foundation is built on strong software development principles, <span className="text-neon-blue">full-stack MERN applications</span>, problem-solving, data structures, and machine learning.
             </p>
             
             <p className="text-lg text-gray-300 leading-relaxed">
               Passionate about writing clean code, designing scalable architectures, and continuous learning. As an active <span className="text-white font-semibold">Google Student Ambassador</span>, 
               I thrive in leading tech initiatives, mentoring juniors, and bridging the gap between academic learning and industry trends.
             </p>

             <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/5">
                    <Cpu className="text-purple-400 h-8 w-8" />
                    <div>
                        <h4 className="font-bold text-white">Problem Solver</h4>
                        <p className="text-sm text-gray-400">DSA & Algorithmic Thinking</p>
                    </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg bg-white/5 border border-white/5">
                    <BookOpen className="text-pink-400 h-8 w-8" />
                    <div>
                        <h4 className="font-bold text-white">Continuous Learner</h4>
                        <p className="text-sm text-gray-400">Always exploring new tech</p>
                    </div>
                </div>
             </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default About;