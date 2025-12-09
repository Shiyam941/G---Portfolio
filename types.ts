import { LucideIcon } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  role?: string;
  imageUrl: string;
  features?: string[];
  links: {
    demo?: string;
    github?: string;
  };
}

export interface Experience {
  id: string;
  role: string;
  organization: string;
  duration: string;
  description: string[];
  type: 'work' | 'leadership';
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    icon?: LucideIcon;
  }[];
}

export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  badgeType: 'cloud' | 'coding' | 'ai' | 'other';
  link: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon?: LucideIcon;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: LucideIcon;
}