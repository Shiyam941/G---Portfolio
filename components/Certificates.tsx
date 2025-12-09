import React from 'react';
import { CERTIFICATES } from '../constants';
import Reveal from './Reveal';
import { Award, CheckCircle2 } from 'lucide-react';

const Certificates: React.FC = () => {
  
  const getBadgeColor = (type: string) => {
    switch (type) {
        case 'cloud': return 'text-orange-400 bg-orange-400/10 border-orange-400/20';
        case 'ai': return 'text-purple-400 bg-purple-400/10 border-purple-400/20';
        case 'coding': return 'text-green-400 bg-green-400/10 border-green-400/20';
        default: return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
    }
  };

  return (
    <section id="certificates" className="py-20 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
              <Award className="text-neon-blue" /> Certifications
            </h2>
            <div className="h-1 w-20 bg-neon-blue rounded-full"></div>
          </div>
        </Reveal>

        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, index) => (
            <Reveal key={cert.id} delay={index * 100}>
              <div className="glass-card p-5 rounded-xl flex items-start gap-4 hover:bg-white/5 transition-all">
                <div className={`mt-1 p-2 rounded-full ${getBadgeColor(cert.badgeType)}`}>
                    <Award size={20} />
                </div>
                <div>
                    <a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="font-bold text-gray-100 text-base leading-tight mb-1 hover:text-neon-blue transition-colors cursor-pointer block"
                    >
                      {cert.name}
                    </a>
                    <p className="text-sm text-gray-500 mb-2">{cert.issuer}</p>
                    <div className="flex items-center text-xs text-neon-blue">
                        <CheckCircle2 size={12} className="mr-1" /> Verified
                    </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;