import { useRef } from 'react';
import { Typewriter } from 'react-simple-typewriter';
import { motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion';
import { Download, ArrowRight } from 'lucide-react';
import profilePic from '../assets/profilePic.jpg';

const RESUME_URL = '/Anbuliyon_Full_Stack_Resume.pdf';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 30, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] } },
};

// Button that drifts slightly toward the cursor.
// eslint-disable-next-line react/prop-types
const Magnetic = ({ children, className, ...props }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 15 });
  const sy = useSpring(y, { stiffness: 250, damping: 15 });
  return (
    <motion.a
      {...props}
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - r.left - r.width / 2) * 0.25);
        y.set((e.clientY - r.top - r.height / 2) * 0.35);
      }}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.a>
  );
};

// eslint-disable-next-line react/prop-types
function HeroSection({ ready = true }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="hero" className="min-h-screen relative flex items-center pt-24 pb-12 z-10">
      <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={container}
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
          style={{ y: textY, opacity: fade }}
        >
          <motion.div variants={item} className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary font-medium text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Open to remote, contract &amp; freelance work
          </motion.div>
          <motion.h1 variants={item} className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Hi, I&apos;m{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-[shine_4s_linear_infinite]">
              Anbu Liyon
            </span>
          </motion.h1>
          <motion.h2 variants={item} className="text-2xl md:text-3xl text-foreground-muted font-light mb-8 h-[40px]">
            {ready && (
              <Typewriter
                words={[
                  'Full Stack MERN Developer',
                  'Team Lead @ BlackstoneAI',
                  'Multi-Tenant SaaS Builder',
                  'Node.js Backend Engineer',
                  'Founder of Byte Pairs',
                ]}
                loop={0}
                cursor
                cursorStyle="_"
                typeSpeed={70}
                deleteSpeed={50}
                delaySpeed={1200}
              />
            )}
          </motion.h2>
          <motion.p variants={item} className="text-lg text-foreground-muted max-w-xl mb-10 leading-relaxed">
            I lead teams and ship production SaaS and enterprise software: HR, project management, warehouse and AMC
            systems, plus multi-tenant products for SMEs. I build with React, Node.js and MongoDB.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap gap-4">
            <Magnetic href="#projects" className="px-8 py-3 rounded-full bg-primary hover:bg-primary-light text-white font-medium transition-colors shadow-[0_0_20px_rgba(249,115,22,0.4)] hover:shadow-[0_0_30px_rgba(249,115,22,0.6)] flex items-center group">
              View Projects <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Magnetic>
            <Magnetic href={RESUME_URL} download="Anbuliyon_Full_Stack_Resume.pdf" className="px-8 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/30 text-white font-medium transition-colors flex items-center group">
              <Download className="mr-2 w-5 h-5 transition-transform group-hover:translate-y-0.5" /> Resume
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
          animate={ready ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 1, delay: 0.35, ease: 'easeOut' }}
          style={{ y: imgY }}
          className="relative flex justify-center lg:justify-end"
        >
          {/* Animated rings around image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] md:w-[450px] md:h-[450px] rounded-full border border-primary/20 animate-[spin_10s_linear_infinite]">
            <span className="absolute -top-1.5 left-1/2 w-3 h-3 rounded-full bg-primary shadow-[0_0_12px_rgba(249,115,22,0.9)]" />
          </div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] md:w-[500px] md:h-[500px] rounded-full border border-secondary/20 animate-[spin_15s_linear_infinite_reverse]">
            <span className="absolute top-1/2 -right-1 w-2 h-2 rounded-full bg-secondary shadow-[0_0_10px_rgba(251,191,36,0.9)]" />
          </div>

          <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-white/10 shadow-[0_0_50px_rgba(249,115,22,0.3)] z-10 group animate-float">
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <img src={profilePic} alt="Anbu Liyon" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#achievements"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.4 }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 w-6 h-10 rounded-full border-2 border-white/20 justify-center pt-2"
      >
        <motion.span
          className="w-1 h-2 rounded-full bg-primary"
          animate={{ y: [0, 12, 0], opacity: [1, 0.2, 1] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.a>
    </section>
  );
}

export default HeroSection;
