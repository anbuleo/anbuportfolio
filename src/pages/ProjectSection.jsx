import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import TiltCard from '../components/TiltCard';
import { ExternalLink, Building2, Users, Wrench, Warehouse, ClipboardList, ShoppingCart, Lock } from 'lucide-react';
import { GithubIcon as Github } from '../components/Icons';

import otpImg from '../assets/otpProject.png';
import ChatApp from '../assets/ChatApp.png';
import ResetPassword from '../assets/ResetPassword.png';
import captionbiller from '../assets/captionbiller.png';
import coloringGame from '../assets/coloring_game.png';
import runnerGame from '../assets/runner_game.png';

// Client and company products are under NDA, so they have no public links or screenshots.
const professionalProjects = [
  {
    title: 'Enterprise Suite: Fire-Safety Company',
    category: 'Enterprise',
    badge: 'Live · BlackstoneAI',
    details:
      'End-to-end business software for a fire-fighting and safety services company: HR, Project Management, Warehouse Management (WMS) and AMC (annual maintenance contracts), with role-based access throughout.',
    icons: [Users, ClipboardList, Warehouse, Wrench],
    tags: ['MERN', 'RBAC', 'HR', 'WMS', 'AMC'],
  },
  {
    title: 'Workly: Service SME SaaS',
    category: 'SaaS',
    badge: 'Shipped · BlackstoneAI',
    details:
      'A multi-tenant SaaS platform that service-sector SMEs use to run jobs, staff, customers and scheduling from one place.',
    icons: [Building2, Users],
    tags: ['MERN', 'Multi-Tenant', 'SaaS'],
  },
  {
    title: 'Order: SME Order Management',
    category: 'SaaS',
    badge: 'Shipped · BlackstoneAI',
    details:
      'Order lifecycle management for SMEs, covering intake, processing, status tracking and reporting dashboards.',
    icons: [ShoppingCart, ClipboardList],
    tags: ['MERN', 'SaaS', 'Dashboards'],
  },
];

const allProjects = [
  ...professionalProjects,
  {
    image: ChatApp,
    title: 'Real-time Chat App',
    category: 'MERN',
    details: 'A fully functional real-time chat application using React, TailwindCSS, MongoDB, NodeJS, and Socket.io.',
    deployedURL: 'https://leochatapp.onrender.com/login',
    gitHubURL: 'https://github.com/anbuleo/ChatApp',
    tags: ['React', 'Socket.io', 'MongoDB']
  },
  {
    image: captionbiller,
    title: 'Caption Biller SaaS',
    category: 'SaaS',
    details: 'A web-based SaaS platform to manage billing, invoicing, and customer payments efficiently.',
    deployedURL: 'https://leobiller.netlify.app/',
    gitHubURL: 'https://github.com/anbuleo/captionBiller',
    tags: ['MERN', 'Tailwind', 'SaaS']
  },
  {
    image: otpImg,
    title: 'Secure OTP Manager',
    category: 'MERN',
    details: 'A full-stack authentication system with secure OTP verification, admin logging, and role-based access.',
    deployedURL: 'https://tiny-youtiao-4887c2.netlify.app/',
    gitHubURL: 'https://github.com/anbuleo/mern_realEstate',
    tags: ['React', 'Node.js', 'Auth']
  },
  {
    image: coloringGame,
    title: 'Coloring Kingdom Game',
    category: 'Frontend',
    details: 'A beautiful fantasy castle coloring book game with vibrant colors and engaging UI built with modern React.',
    deployedURL: 'https://coloring-app-six.vercel.app/',
    gitHubURL: 'https://github.com/anbuleo/coloring-kingdom',
    tags: ['React', 'Game', 'UI/UX']
  },
  {
    image: runnerGame,
    title: '3D Endless Runner',
    category: 'Frontend',
    details: 'A 3D endless runner game featuring a stylized character, futuristic tracks, and dynamic obstacles.',
    deployedURL: 'https://rungame-umber.vercel.app/',
    gitHubURL: 'https://github.com/anbuleo/runner-game',
    tags: ['React Three Fiber', '3D', 'Game']
  },
  {
    image: ResetPassword,
    title: 'Authentication Microservice',
    category: 'Backend',
    details: 'A robust backend service for managing password resets, hashed storage, and OTP verification via email.',
    deployedURL: 'https://otpmanagercapone.netlify.app/',
    gitHubURL: 'https://github.com/anbuleo/otp_manager',
    tags: ['Express', 'MongoDB', 'JWT']
  }
];

const filters = ['All', 'Enterprise', 'SaaS', 'MERN', 'Frontend', 'Backend'];

// Visual header for NDA projects: animated gradient with the module icons.
// eslint-disable-next-line react/prop-types
const NdaCover = ({ icons, badge }) => (
  <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-gradient-to-br from-primary/25 via-background-light to-secondary/20 flex items-center justify-center">
    <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:18px_18px]" />
    <div className="relative flex gap-4">
      {/* eslint-disable-next-line react/prop-types */}
      {icons.map((Icon, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
          className="p-3 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md group-hover:bg-primary/20 transition-colors"
        >
          <Icon className="w-6 h-6 text-white" />
        </motion.div>
      ))}
    </div>
    <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/50 border border-primary/40 text-primary-light backdrop-blur-md">
      {badge}
    </span>
    <span className="absolute bottom-3 right-3 flex items-center gap-1 text-[11px] text-foreground-muted">
      <Lock className="w-3 h-3" /> Under NDA
    </span>
  </div>
);

function ProjectSection() {
  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All'
    ? allProjects
    : allProjects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative z-10">
      <div className="container mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Featured Work</h2>
            <p className="mt-4 text-foreground-muted text-lg max-w-2xl mx-auto">
              Production software I&apos;ve led and built, plus open-source projects.
            </p>
          </div>
        </FadeIn>

        {/* Filter Bar with sliding active pill */}
        <FadeIn direction="up" delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative px-6 py-2 rounded-full font-medium transition-colors ${
                  filter === f ? 'text-white' : 'bg-white/5 text-foreground-muted hover:bg-white/10 hover:text-white'
                }`}
              >
                {filter === f && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-primary shadow-[0_0_15px_rgba(249,115,22,0.5)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{f}</span>
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                transition={{ duration: 0.5, delay: Math.min(idx, 6) * 0.06, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <TiltCard className="h-full group">
                  <div className="glass-card flex flex-col h-full overflow-hidden hover:!translate-y-0">
                    {project.image ? (
                      <div className="relative aspect-video overflow-hidden border-b border-white/10">
                        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 mix-blend-overlay"></div>
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute top-4 right-4 z-20 flex space-x-2 opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0">
                          <a href={project.gitHubURL} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`} className="p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors">
                            <Github className="w-5 h-5" />
                          </a>
                          <a href={project.deployedURL} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className="p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors">
                            <ExternalLink className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                    ) : (
                      <NdaCover icons={project.icons} badge={project.badge} />
                    )}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors mb-4">{project.title}</h3>
                      <p className="text-foreground-muted mb-6 flex-grow text-sm leading-relaxed">{project.details}</p>
                      <div className="flex flex-wrap gap-2 mt-auto">
                        {project.tags.map(tag => (
                          <span key={tag} className="text-xs font-medium px-2.5 py-1 bg-white/5 border border-white/10 rounded-md text-foreground-muted">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20 text-foreground-muted">
            No projects found in this category yet. Check back soon!
          </div>
        )}
      </div>
    </section>
  );
}

export default ProjectSection;
