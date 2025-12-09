
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  Code2, 
  Database, 
  Globe, 
  Cpu, 
  Terminal,
  Cloud,
  Brain,
  Trophy,
  Users,
  Award,
  Zap
} from 'lucide-react';
import { Project, Experience, SkillCategory, Certificate, Achievement, SocialLink } from './types';

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/shiyamsundar-g-630378289/', 
    icon: Linkedin,
  },
  {
    name: 'GitHub',
    url: 'https://github.com/Shiyam941', 
    icon: Github,
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/shiyam28/', 
    icon: Code2,
  },
  {
    name: 'Email',
    url: 'mailto:shiyamgss@gmail.com',
    icon: Mail,
  },
];

export const CONTACT_INFO = {
  email: 'shiyamgss@gmail.com',
  phone: '+91 70945 83647',
  location: 'Tamil Nadu, India'
};

export const EXPERIENCES: Experience[] = [
  {
    id: 'gsa',
    role: 'Google Student Ambassador',
    organization: 'Google',
    duration: '2025 – Present',
    type: 'leadership',
    description: [
      'Promoting Cloud, AI/ML, Android, and Firebase technologies on campus.',
      'Organizing hackathons, study jams, and coding events to foster technical growth.',
      'Mentoring peers and juniors in modern software development practices.'
    ]
  },
  {
    id: 'gemini-pres',
    role: 'President',
    organization: 'Google Gemini Innovators Hub',
    duration: '2025 – Present',
    type: 'leadership',
    description: [
      'Leading a vibrant community of 200+ students passionate about AI.',
      'Conducting seminars, hands-on workshops, and AI-focused events.',
      'Planning and executing inter-college hackathons and AI Career Fests.'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'todo-list',
    title: 'To-Do List App',
    description: 'Designed to streamline daily productivity, this MERN stack application allows users to efficiently manage tasks. It features full CRUD capabilities, enabling users to add, edit, delete, and mark tasks as complete. The app persists data using MongoDB, ensuring tasks are saved across sessions, and utilizes a responsive React frontend for a seamless experience on any device.',
    role: '✓',
    techStack: ['React', 'Node.js', 'MongoDB', 'Express'],
    imageUrl: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=600',
    features: [
      'Complete CRUD operations for tasks',
      'Real-time status updates',
      'Responsive design for mobile and desktop',
      'Data persistence with MongoDB'
    ],
    links: {
      github: 'https://github.com/Shiyam941/To-do-list.git'
    }
  },
  {
    id: 'java-calc',
    title: 'Java Calculator',
    description: 'A robust desktop utility built to simplify complex calculations with precision. Developed using Java Swing and AWT, this application provides a user-friendly Graphical User Interface (GUI) for standard arithmetic operations. It includes error handling for invalid inputs and follows Object-Oriented Programming principles to ensure clean, maintainable, and scalable code.',
    role: '✓',
    techStack: ['Java', 'Swing', 'AWT', 'OOP'],
    imageUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=600',
    features: [
      'Standard arithmetic operations',
      'Interactive Graphical User Interface',
      'Robust error handling',
      'Clean and organized code structure'
    ],
    links: {
      github: 'https://github.com/Shiyam941/Java---Calculator.git'
    }
  },
  {
    id: 'catch-me',
    title: 'Catch Me - Funny Game',
    description: 'A fun, interactive web experiment designed to test user reflexes and patience. The core mechanic involves a UI element that intelligently evades the mouse cursor using randomized movement algorithms and collision detection. Built with raw DOM manipulation, it demonstrates creative use of JavaScript events to create an engaging and humorous user experience.',
    role: '✓',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'DOM'],
    imageUrl: 'https://images.unsplash.com/photo-1551103782-8ab07afd45c1?auto=format&fit=crop&q=80&w=600',
    features: [
      'Dynamic collision detection',
      'Randomized movement algorithms',
      'Score tracking system',
      'Smooth animations and responsive layout'
    ],
    links: {
      github: 'https://github.com/Shiyam941/catch-me.git'
    }
  },
  {
    id: 'portfolio-css',
    title: 'Pure CSS Portfolio',
    description: 'A creative exploration of modern web design capabilities without the reliance on JavaScript for layout or interactivity. This project showcases the power of HTML5 and CSS3, utilizing Flexbox and Grid for responsive layouts. It features smooth hover transitions and animations, proving that performant and aesthetic designs can be achieved with pure styling.',
    role: '✓',
    techStack: ['HTML5', 'CSS3', 'Flexbox', 'Grid'],
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=600',
    features: [
      'Pure CSS Animations',
      'Responsive Grid Layout',
      'Hover Effects & Transitions',
      'Zero JavaScript Dependencies'
    ],
    links: {
      github: 'https://github.com/Shiyam941/Portfolio-page.git'
    }
  }
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript (ES6+)', icon: Code2 },
      { name: 'Python', icon: Terminal },
      { name: 'Java', icon: Code2 },
      { name: 'C', icon: Terminal },
    ]
  },
  {
    title: 'Web Technologies',
    skills: [
      { name: 'React.js', icon: Globe },
      { name: 'Node.js', icon: Globe },
      { name: 'Express.js', icon: Globe },
      { name: 'Tailwind CSS', icon: Code2 },
      { name: 'MERN Stack', icon: Globe },
    ]
  },
  {
    title: 'Databases & Cloud',
    skills: [
      { name: 'MongoDB', icon: Database },
      { name: 'SQL', icon: Database },
      { name: 'Firebase', icon: Cloud },
      { name: 'Google Cloud', icon: Cloud },
    ]
  },
  {
    title: 'Core Concepts',
    skills: [
      { name: 'Data Structures', icon: Brain },
      { name: 'OOP', icon: Code2 },
      { name: 'Operating Systems', icon: Cpu },
      { name: 'Computer Networks', icon: Globe },
    ]
  }
];

export const CERTIFICATES: Certificate[] = [
  { id: '1', name: 'Microsoft Azure Fundamentals', issuer: 'Microsoft', badgeType: 'cloud', link: 'https://learn.microsoft.com/api/credentials/share/en-us/Shiyamsundar/87886CA14BFB76BE?sharingId=5907E089DBCEF00A' },
  { id: '2', name: 'Salesforce Agentforce Specialist', issuer: 'Salesforce', badgeType: 'other', link: 'https://www.salesforce.com/trailblazer/shiyamprofile' },
  { id: '3', name: 'AWS AI Practitioner', issuer: 'Amazon Web Services', badgeType: 'ai', link: 'https://www.credly.com/badges/cc91938b-0ae9-47d8-94b1-2d3db064c6f3/public_url' },
  { id: '4', name: 'AWS Cloud Computing 101', issuer: 'Amazon Web Services', badgeType: 'cloud', link: 'https://www.credly.com/badges/bba15c62-a9f0-4b58-b676-065594f39dee/public_url' },
  { id: '5', name: 'AWS ML Foundations', issuer: 'Amazon Web Services', badgeType: 'ai', link: 'https://www.credly.com/badges/ded6229e-ff19-4b9a-96e1-f495577a2857/public_url' },
  { id: '6', name: 'AI Foundations', issuer: 'Celonis', badgeType: 'ai', link: 'https://www.credly.com/badges/016938d9-89be-4180-8a74-18857729c4ef/public_url' },
];

export const ACHIEVEMENTS: Achievement[] = [
  { 
    id: 'gemini-hack', 
    title: 'Conducted Google Gemini Hackathon', 
    description: 'Organized and led a major university-level hackathon focused on building AI solutions using Gemini.', 
    icon: Users 
  },
  { 
    id: 'codechef', 
    title: '500+ Problems Solved', 
    description: 'Solved over 500 algorithmic and data structure problems on CodeChef.', 
    icon: Code2 
  },
  { 
    id: 'leetcode', 
    title: '100 & 50 Days Streak', 
    description: 'Maintained a consistent problem-solving streak on LeetCode demonstrating dedication.', 
    icon: Zap 
  },
  { 
    id: 'ict-hack', 
    title: 'ICT Hackathon Finalist', 
    description: 'Recognized as a finalist in the prestigious ICT Academy Hackathon.', 
    icon: Trophy 
  }
];
