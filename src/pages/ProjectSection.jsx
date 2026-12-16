import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import TiltCard from '../components/TiltCard';
import { ExternalLink, Building2, Users, Wrench, Warehouse, ClipboardList, ShoppingCart, Lock } from 'lucide-react';
import { GithubIcon as Github } from '../components/Icons';

import ChatApp from '../assets/ChatApp.webp';
import captionbiller from '../assets/captionbiller.webp';
import realEstateImg from '../assets/otpProject.webp';
import leoMobiles from '../assets/leomobiles.webp';

// Client and company products are under NDA, so they have no public links or screenshots.
const professionalProjects = [
  {
    title: 'Enterprise Suite: Fire-Safety Company',
    category: 'Production',
    badge: 'Live · BlackstoneAI',
    details:
      'End-to-end business software for a fire-fighting and safety services company: HR, Project Management, Warehouse Management (WMS) and AMC (annual maintenance contracts), with role-based access throughout.',
    modules: [[Users, 'HR'], [ClipboardList, 'Projects'], [Warehouse, 'WMS'], [Wrench, 'AMC']],
    highlights: ['Team Lead', '4 integrated modules', 'Live in production'],
    tags: ['MERN', 'RBAC', 'HR', 'WMS', 'AMC'],
  },
  {
    title: 'Workly: Service SME SaaS',
    category: 'Production',
    badge: 'Shipped · BlackstoneAI',
    details:
      'A multi-tenant SaaS platform that service-sector SMEs use to run jobs, staff, customers and scheduling from one place.',
    modules: [[Building2, 'Tenants'], [Users, 'Staff'], [ClipboardList, 'Jobs']],
    highlights: ['Multi-tenant', 'Role-based access', 'Shipped'],
    tags: ['MERN', 'Multi-Tenant', 'SaaS'],
  },
  {
    title: 'Order: SME Order Management',
    category: 'Production',
    badge: 'Shipped · BlackstoneAI',
    details:
      'Order lifecycle management for SMEs, covering intake, processing, status tracking and reporting dashboards.',
    modules: [[ShoppingCart, 'Orders'], [ClipboardList, 'Tracking'], [Building2, 'Reports']],
    highlights: ['SME SaaS', 'Reporting dashboards', 'Shipped'],
    tags: ['MERN', 'SaaS', 'Dashboards'],
  },
];

const allProjects = [
  ...professionalProjects,
  {
    image: ChatApp,
    title: 'Real-time Chat App',
    category: 'Open Source',
    details: 'A real-time chat application built with Socket.io, React, Tailwind CSS, Node.js and MongoDB.',
    deployedURL: 'https://leochatapp.onrender.com/login',
    gitHubURL: 'https://github.com/anbuleo/ChatApp',
    tags: ['React', 'Socket.io', 'MongoDB']
  },
  {
    image: captionbiller,
    title: 'Caption Biller',
    category: 'Open Source',
    details: 'A billing and invoicing web app for small businesses: customers, invoices and payment tracking.',
    deployedURL: 'https://leobiller.netlify.app/',
    gitHubURL: 'https://github.com/anbuleo/captionBiller',
    tags: ['MERN', 'Tailwind', 'Billing']
  },
  {
    image: leoMobiles,
    title: 'Leo Mobiles E-commerce',
    category: 'Open Source',
    details: 'A mobile-phone store with product catalogue, cart and Razorpay payment integration, built with reusable React components.',
    deployedURL: 'https://leomobile.netlify.app',
    gitHubURL: 'https://github.com/anbuleo/Leomobiles',
    tags: ['React', 'Razorpay', 'E-commerce']
  },
  {
    image: realEstateImg,
    title: 'LeoRealEstate',
    category: 'Open Source',
    details: 'A MERN property-listing platform with search, an admin dashboard and OTP-login analytics charts.',
    deployedURL: 'https://tiny-youtiao-4887c2.netlify.app/',
    gitHubURL: 'https://github.com/anbuleo/mern_realEstate',
    tags: ['MERN', 'Tailwind', 'Admin Dashboard']
  }
];

const filters = ['All', 'Production', 'Open Source'];

// Visual header for NDA projects: no screenshots allowed, so show the product's modules
// as an app-window mock instead.
const NdaCover = ({ modules, badge }) => (
  <div className="relative aspect-video overflow-hidden border-b border-white/10 bg-gradient-to-br from-primary/20 via-background-light to-secondary/15 p-5 flex flex-col">
    <div className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:18px_18px]" />
    <div className="relative flex items-center justify-between mb-4">
      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-black/50 border border-primary/40 text-primary-light">{badge}</span>
      <span className="flex items-center gap-1 text-[11px] text-foreground-muted"><Lock className="w-3 h-3" /> Under NDA</span>
    </div>
    <div className="relative grid grid-cols-2 gap-2.5 flex-1">
      {modules.map(([Icon, label], i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 + i * 0.08 }}
          className="flex items-center gap-2.5 rounded-lg bg-white/[0.07] border border-white/10 px-3 group-hover:border-primary/40 transition-colors"
        >
          <span className="p-1.5 rounded-md bg-primary/15"><Icon className="w-4 h-4 text-primary" /></span>
          <span className="text-sm font-medium text-white">{label}</span>
        </motion.div>
      ))}
    </div>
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
              Production software I&apos;ve led at BlackstoneAI, plus open-source projects you can run and read.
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
                        <div className="absolute top-3 right-3 z-20 flex space-x-2 opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all md:translate-y-2 md:group-hover:translate-y-0">
                          <a href={project.gitHubURL} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub`} className="w-11 h-11 flex items-center justify-center bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors">
                            <Github className="w-5 h-5" />
                          </a>
                          <a href={project.deployedURL} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`} className="w-11 h-11 flex items-center justify-center bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-primary transition-colors">
                            <ExternalLink className="w-5 h-5" />
                          </a>
                        </div>
                      </div>
                    ) : (
                      <NdaCover modules={project.modules} badge={project.badge} />
                    )}
                    <div className="p-6 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-white group-hover:text-primary transition-colors mb-3">{project.title}</h3>
                      {project.highlights && (
                        <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3 text-xs font-semibold text-primary-light">
                          {project.highlights.map((h) => <span key={h}>• {h}</span>)}
                        </div>
                      )}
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
            No projects in this category.
          </div>
        )}
      </div>
    </section>
  );
}

export default ProjectSection;
