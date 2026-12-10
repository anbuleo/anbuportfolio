import { motion, useReducedMotion } from 'framer-motion';
import FadeIn from '../components/FadeIn';

const ROW_ONE = ['React', 'Redux Toolkit', 'JavaScript (ES6+)', 'Tailwind CSS', 'Framer Motion', 'Vite', 'Three.js', 'HTML5 / CSS3'];
const ROW_TWO = ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Socket.io', 'JWT / RBAC', 'Electron.js', 'AWS', 'Git & GitHub', 'Postman'];

// Infinite marquee row. Content is duplicated so the loop is seamless.
// eslint-disable-next-line react/prop-types
const MarqueeRow = ({ items, reverse = false, duration = 30 }) => {
  const reduce = useReducedMotion();
  // eslint-disable-next-line react/prop-types
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex w-max gap-4"
        animate={reduce ? {} : { x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {doubled.map((tech, i) => (
          <span
            key={`${tech}-${i}`}
            className="glass-panel shrink-0 px-6 py-3 rounded-full text-white font-medium whitespace-nowrap hover:border-primary/60 hover:text-primary-light transition-colors"
          >
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
};

function TechStackShowcase() {
  return (
    <section id="tech-stack" className="py-24 relative z-10 overflow-hidden">
      <div className="container mx-auto px-4">
        <FadeIn direction="up">
          <div className="text-center mb-14">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Technology Stack</h2>
            <p className="mt-4 text-foreground-muted text-lg max-w-2xl mx-auto">
              The tools I use every day to design, build and ship production software.
            </p>
          </div>
        </FadeIn>
        <div className="space-y-4">
          <MarqueeRow items={ROW_ONE} duration={32} />
          <MarqueeRow items={ROW_TWO} reverse duration={38} />
        </div>
      </div>
    </section>
  );
}

export default TechStackShowcase;
