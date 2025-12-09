
import React from 'react';
import { PROJECTS } from '../constants';
import Reveal from './Reveal';
import { FolderGit2, Github, Layers } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-black/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center gap-3">
              <FolderGit2 className="text-neon-blue" /> Featured Projects
            </h2>
            <div className="h-1 w-20 bg-neon-blue rounded-full"></div>
          </div>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.id} delay={index * 150}>
              <div className="glass-card rounded-2xl overflow-hidden h-full flex flex-col group neon-glow transition-all duration-300">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-60 z-10"></div>
                  <img 
                    src={project.imageUrl} 
                    alt={project.title} 
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute bottom-4 left-4 z-20">
                    <span className="px-2 py-1 text-xs font-semibold bg-neon-blue/90 text-black rounded uppercase tracking-wider">
                      {project.role}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-neon-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>

                  {/* Features Preview */}
                  {project.features && (
                    <ul className="mb-4 space-y-1">
                        {project.features.slice(0, 4).map((feat, i) => (
                            <li key={i} className="text-xs text-gray-500 flex items-center">
                                <Layers size={12} className="mr-2 text-purple-400"/> {feat}
                            </li>
                        ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="px-2 py-1 text-xs rounded bg-white/5 text-gray-300 border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex gap-4">
                     {project.links.github && (
                         <a href={project.links.github} className="flex items-center text-sm font-medium text-gray-300 hover:text-white transition-colors">
                             <Github size={16} className="mr-2" /> Code
                         </a>
                     )}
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

export default Projects;
