import { motion, useScroll, useSpring } from 'framer-motion';

// Thin gradient bar at the top of the page that tracks scroll position.
const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-[60] bg-gradient-to-r from-primary via-secondary to-primary shadow-[0_0_10px_rgba(249,115,22,0.7)]"
    />
  );
};

export default ScrollProgress;
