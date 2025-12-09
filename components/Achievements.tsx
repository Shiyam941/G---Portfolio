import React from 'react';
import { ACHIEVEMENTS } from '../constants';
import Reveal from './Reveal';
import { Trophy, Star } from 'lucide-react';

const Achievements: React.FC = () => {
  return (
    <section id="achievements" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
              <Trophy className="text-neon-blue" /> Achievements
            </h2>
            <div className="h-1 w-20 bg-neon-blue rounded-full"></div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {ACHIEVEMENTS.map((achievement, index) => {
            const Icon = achievement.icon || Star;
            return (
              <Reveal key={achievement.id} delay={index * 150}>
                <div className="glass-card p-6 rounded-2xl flex items-start gap-5 hover:border-neon-blue/50 transition-colors duration-300 group h-full">
                  <div className="p-4 rounded-full bg-white/5 group-hover:bg-neon-blue/10 transition-colors text-neon-blue">
                    <Icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">
                      {achievement.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {achievement.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Achievements;