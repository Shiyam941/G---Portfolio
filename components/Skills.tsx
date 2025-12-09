import React from 'react';
import { SKILLS } from '../constants';
import Reveal from './Reveal';
import { Zap } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-16 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center md:justify-start justify-center gap-3">
              <Zap className="text-neon-blue" /> Technical Skills
            </h2>
            <div className="h-1 w-20 bg-neon-blue rounded-full mx-auto md:mx-0"></div>
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {SKILLS.map((category, index) => (
            <Reveal key={category.title} delay={index * 100}>
              <div className="glass-card p-6 rounded-2xl h-full">
                <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-2">
                  {category.title}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {category.skills.map((skill) => {
                    const Icon = skill.icon || Zap;
                    return (
                      <div key={skill.name} className="flex items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-neon-blue/30 group">
                        <Icon className="h-5 w-5 text-gray-400 group-hover:text-neon-blue transition-colors mr-3" />
                        <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;