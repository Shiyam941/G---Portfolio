import React from 'react';
import { EXPERIENCES } from '../constants';
import Reveal from './Reveal';
import { Briefcase, Users, Calendar } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
              <Briefcase className="text-neon-blue" /> Experience & Leadership
            </h2>
            <div className="h-1 w-20 bg-neon-blue rounded-full"></div>
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2">
          {EXPERIENCES.map((exp, index) => (
            <Reveal key={exp.id} delay={index * 200}>
              <div className="glass-card p-8 rounded-2xl h-full hover:border-neon-blue/50 transition-colors duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-neon-blue transition-colors">
                      {exp.role}
                    </h3>
                    <p className="text-lg text-gray-400 font-medium mt-1">{exp.organization}</p>
                  </div>
                  <div className="p-3 bg-white/5 rounded-full text-neon-blue">
                    {exp.type === 'leadership' ? <Users size={24} /> : <Briefcase size={24} />}
                  </div>
                </div>

                <div className="flex items-center text-sm text-gray-500 mb-6">
                  <Calendar size={16} className="mr-2" />
                  {exp.duration}
                </div>

                <ul className="space-y-3">
                  {exp.description.map((item, idx) => (
                    <li key={idx} className="flex items-start text-gray-300">
                      <span className="mr-3 mt-1.5 h-1.5 w-1.5 bg-neon-blue rounded-full flex-shrink-0"></span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;