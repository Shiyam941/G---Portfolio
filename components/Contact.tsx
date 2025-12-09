import React from 'react';
import { SOCIAL_LINKS, CONTACT_INFO } from '../constants';
import Reveal from './Reveal';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-neon-blue to-transparent opacity-50"></div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
            <div className="text-center mb-16">
                <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    Whether you have a question, a project opportunity, or just want to say hi, feel free to reach out. I'll try my best to get back to you!
                </p>
            </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <Reveal delay={200}>
                <div className="space-y-8">
                    <div className="glass-card p-6 rounded-2xl flex items-center gap-6">
                        <div className="p-4 rounded-full bg-neon-blue/10 text-neon-blue">
                            <Mail size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Email</p>
                            <a href={`mailto:${CONTACT_INFO.email}`} className="text-lg font-semibold text-white hover:text-neon-blue transition-colors">
                                {CONTACT_INFO.email}
                            </a>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-2xl flex items-center gap-6">
                        <div className="p-4 rounded-full bg-purple-500/10 text-purple-400">
                            <Phone size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Phone</p>
                            <p className="text-lg font-semibold text-white">
                                {CONTACT_INFO.phone}
                            </p>
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-2xl flex items-center gap-6">
                        <div className="p-4 rounded-full bg-pink-500/10 text-pink-400">
                            <MapPin size={32} />
                        </div>
                        <div>
                            <p className="text-sm text-gray-400">Location</p>
                            <p className="text-lg font-semibold text-white">
                                {CONTACT_INFO.location}
                            </p>
                        </div>
                    </div>
                </div>
            </Reveal>

            {/* Social Links Grid */}
            <Reveal delay={400}>
                <div className="h-full flex flex-col justify-center">
                    <h3 className="text-xl font-bold text-white mb-8">Connect on Socials</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {SOCIAL_LINKS.map((link) => {
                            const Icon = link.icon;
                            return (
                                <a 
                                    key={link.name} 
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="glass-card p-6 rounded-xl flex flex-col items-center justify-center gap-3 hover:bg-white/10 hover:translate-y-[-5px] transition-all duration-300 group"
                                >
                                    <Icon className="h-8 w-8 text-gray-400 group-hover:text-neon-blue transition-colors" />
                                    <span className="font-medium text-gray-300 group-hover:text-white">{link.name}</span>
                                </a>
                            );
                        })}
                    </div>
                </div>
            </Reveal>
        </div>

        <div className="mt-20 text-center border-t border-white/10 pt-8">
            <p className="text-gray-500 text-sm">
                © {new Date().getFullYear()} Shiyamsundar G. All rights reserved. Built with React & Tailwind.
            </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;