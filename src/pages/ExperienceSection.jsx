import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    role: 'Full Stack Developer & Team Lead',
    company: 'BlackstoneAI',
    period: 'Aug 2025 - Present',
    location: 'Remote',
    points: [
      'Lead a remote team as Team Lead and hands-on developer, owning architecture, sprint planning, code reviews and delivery.',
      'Delivering a live enterprise suite for a fire-safety company with HR, Project Management, Warehouse Management (WMS) and AMC modules.',
      'Shipped Workly (service-sector SME SaaS) and Order (SME order management SaaS).',
    ],
    tags: ['MERN', 'Multi-Tenant SaaS', 'RBAC', 'Team Lead'],
  },
  {
    role: 'Full Stack Developer (Team Leader)',
    company: 'Least Action',
    period: 'Mar 2025 - Aug 2025',
    location: 'Vellore, Tamil Nadu',
    points: [
      'Led a MERN team delivering high-traffic service booking platforms and a cab booking app.',
      'Built real-time features with Socket.io and deployed on AWS, with RBAC across Admin, Employee and User apps.',
    ],
    tags: ['Socket.io', 'AWS', 'Booking Platforms'],
  },
  {
    role: 'Back End Developer (Internship)',
    company: 'ParkQwik',
    period: 'Dec 2024 - Feb 2025',
    location: 'Remote',
    points: ['Built and optimized RESTful APIs in Node.js and Core Java for data integrity and performance.'],
    tags: ['Node.js', 'Java', 'REST APIs'],
  },
  {
    role: 'Freelance Full Stack Developer',
    company: 'Byte Pairs (Self-employed)',
    period: 'Jan 2024 - Dec 2024',
    location: 'Tamil Nadu, India',
    points: [
      'Delivered billing, inventory and CRM systems for small businesses, from requirements to deployment.',
      'Built Electron.js desktop POS apps with offline-first operation and thermal printer integration.',
    ],
    tags: ['Electron.js', 'MongoDB', 'CRM / Billing'],
  },
];

function ExperienceSection() {
  const listRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="container mx-auto px-4 max-w-4xl">
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Experience</h2>
            <p className="mt-4 text-foreground-muted text-lg">Where I&apos;ve built, led and shipped</p>
          </div>
        </FadeIn>

        <div ref={listRef} className="relative space-y-12">
          {/* Timeline track + scroll-drawn progress line */}
          <div className="absolute left-[11px] md:left-[calc(20%+8px)] top-2 bottom-2 w-0.5 bg-white/10 rounded-full" aria-hidden="true" />
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute left-[11px] md:left-[calc(20%+8px)] top-2 bottom-2 w-0.5 origin-top rounded-full bg-gradient-to-b from-primary via-secondary to-primary shadow-[0_0_12px_rgba(249,115,22,0.6)]"
            aria-hidden="true"
          />

          {experiences.map((exp, idx) => (
            <FadeIn key={exp.company} direction={idx % 2 ? 'left' : 'right'} delay={0.05}>
              <div className="relative pl-10 md:pl-0">
                <div className="md:grid md:grid-cols-5 md:gap-8 items-start">
                  <div className="hidden md:block col-span-1 text-right pt-6">
                    <span className="text-foreground-muted font-mono text-sm">{exp.period}</span>
                  </div>
                  <div className="col-span-4 relative glass-card p-6 border-l-4 border-l-primary group">
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.15 }}
                      className="absolute left-[-46px] md:left-[-24px] top-6 w-8 h-8 rounded-full bg-background border border-primary flex items-center justify-center shadow-[0_0_10px_rgba(249,115,22,0.5)] z-10"
                    >
                      <Briefcase className="w-4 h-4 text-primary" />
                    </motion.div>
                    <div className="md:hidden text-primary text-sm font-mono mb-2">{exp.period}</div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-primary transition-colors">{exp.role}</h3>
                    <h4 className="text-lg font-medium text-secondary mb-3">
                      {exp.company} <span className="text-foreground-muted text-sm font-normal">· {exp.location}</span>
                    </h4>
                    <ul className="space-y-2 mb-4">
                      {exp.points.map((p) => (
                        <li key={p} className="text-foreground-muted text-sm leading-relaxed flex gap-2">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((t) => (
                        <span key={t} className="text-xs font-medium px-2.5 py-1 bg-primary/10 border border-primary/20 rounded-md text-primary-light">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceSection;
