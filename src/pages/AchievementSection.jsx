import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';
import FadeIn from '../components/FadeIn';

const stats = [
  { label: 'Projects Built', value: 30, suffix: '+' },
  { label: 'GitHub Commits', value: 1200, suffix: '+' },
  { label: 'Happy Clients', value: 15, suffix: '+' },
  { label: 'Years Experience', value: 3, suffix: '+' }
];

// Counts up from 0 the first time it scrolls into view.
// eslint-disable-next-line react/prop-types
const CountUp = ({ value, suffix }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.8,
      ease: [0.21, 0.47, 0.32, 0.98],
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = Math.round(v).toLocaleString('en-IN') + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, value, suffix]);

  return <span ref={ref}>0{suffix}</span>;
};

function AchievementSection() {
  return (
    <section id="achievements" className="py-20 relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, idx) => (
            <FadeIn key={stat.label} direction="up" delay={idx * 0.1}>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-primary to-secondary mb-2 tabular-nums">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-foreground-muted font-medium">{stat.label}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AchievementSection;
