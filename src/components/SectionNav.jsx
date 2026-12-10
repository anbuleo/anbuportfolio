import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

// Right-side dot navigator: highlights the section in view and scrolls to a section on click.
/* eslint-disable react/prop-types */
const SectionNav = ({ sections, onNavigate }) => {
  const [active, setActive] = useState(sections[0]?.id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.dataset.section);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    document.querySelectorAll('[data-snap-section]').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <motion.nav
      aria-label="Section navigation"
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="hidden lg:flex fixed right-6 inset-y-0 my-auto h-fit z-50 flex-col gap-3"
    >
      {/* eslint-disable-next-line react/prop-types */}
      {sections.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onNavigate(id)}
            aria-label={`Go to ${label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group relative flex items-center justify-end h-4"
          >
            <span className="absolute right-6 whitespace-nowrap text-xs font-medium px-2 py-1 rounded-md bg-black/70 border border-white/10 text-white opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all pointer-events-none">
              {label}
            </span>
            <motion.span
              animate={{ height: isActive ? 22 : 8, opacity: isActive ? 1 : 0.4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className={`w-2 rounded-full ${isActive ? 'bg-primary shadow-[0_0_10px_rgba(249,115,22,0.8)]' : 'bg-white group-hover:opacity-80'}`}
            />
          </button>
        );
      })}
    </motion.nav>
  );
};

export default SectionNav;
