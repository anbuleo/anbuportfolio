import { motion } from 'framer-motion';

// Whole-section entrance used for every section on the page.
// Each variant gives a different feel so consecutive sections don't animate identically.
const variants = {
  rise: {
    hidden: { opacity: 0, y: 80 },
    show: { opacity: 1, y: 0 },
  },
  zoom: {
    hidden: { opacity: 0, scale: 0.92, filter: 'blur(6px)' },
    show: { opacity: 1, scale: 1, filter: 'blur(0px)' },
  },
  slideLeft: {
    hidden: { opacity: 0, x: -80 },
    show: { opacity: 1, x: 0 },
  },
  slideRight: {
    hidden: { opacity: 0, x: 80 },
    show: { opacity: 1, x: 0 },
  },
  tilt: {
    hidden: { opacity: 0, rotateX: 12, y: 60, transformPerspective: 1200 },
    show: { opacity: 1, rotateX: 0, y: 0, transformPerspective: 1200 },
  },
};

// eslint-disable-next-line react/prop-types
const SectionReveal = ({ children, variant = 'rise', id, snap = true }) => (
  <motion.div
    data-snap-section={snap ? '' : undefined}
    data-section={id}
    variants={variants[variant]}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.9, ease: [0.21, 0.47, 0.32, 0.98] }}
    className="overflow-x-clip"
  >
    {children}
  </motion.div>
);

export default SectionReveal;
