import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import logo from '../assets/logo.png';

const TAGLINE = ['Full Stack MERN Developer', 'Team Lead', 'SaaS Builder'];
const DURATION = 2800; // ms the counter takes to reach 100 on the first visit
const QUICK_DURATION = 900; // repeat visits in the same browser session
const EASE = [0.76, 0, 0.24, 1];
const SMOOTH = [0.21, 0.47, 0.32, 0.98];

// Logo geometry (src/assets/logo.png is 850x348):
// the orange "A" + swoosh spans x 0-41%, the "NBU" lettering spans x 39-98%.
const A_RIGHT = 59.6; // % clipped from the right to isolate the "A" (keeps the N stem out)
const NBU_LEFT = 39; // % where "NBU" starts

// Intro splash built around the ANBU logo:
//  1. grid + glow fade in
//  2. the orange "A" rises and wipes in from the bottom
//  3. a glowing streak traces the swoosh
//  4. "NBU" wipes in left to right
//  5. a light sweep runs across the whole logo, name + cycling tagline appear
//  6. counter hits 100 -> content zooms out, the halves split open (exit, via AnimatePresence in App)
// eslint-disable-next-line react/prop-types
const SplashScreen = ({ onDone, quick = false }) => {
  const reduce = useReducedMotion();
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0); // linear 0..1, drives the tagline timing

  useEffect(() => {
    const total = reduce ? 400 : quick ? QUICK_DURATION : DURATION;
    let raf;
    let timer;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / total);
      setProgress(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      setElapsed(t);
      if (t < 1) raf = requestAnimationFrame(tick);
      else timer = setTimeout(onDone, reduce || quick ? 0 : 350);
    };
    raf = requestAnimationFrame(tick);
    // Safety net: if animation frames are throttled (background tab, low-power mode),
    // never leave the visitor stuck on the splash.
    const fallback = setTimeout(onDone, total + 2000);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); clearTimeout(fallback); };
  }, [onDone, reduce, quick]);

  // First tagline appears with the name (~70% through), then the next two follow.
  const taglineIndex = elapsed < 0.8 ? 0 : elapsed < 0.92 ? 1 : 2;

  const logoLayer = 'absolute inset-0 w-full h-full object-contain select-none pointer-events-none';

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[100] overflow-hidden"
      exit={{ opacity: 0, transition: { delay: reduce ? 0 : quick ? 0.7 : 1, duration: 0.01 } }}
    >
      {/* Split curtains: top and bottom halves slide apart on exit */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-background"
        exit={reduce ? { opacity: 0 } : { y: '-100%' }}
        transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-background"
        exit={reduce ? { opacity: 0 } : { y: '100%' }}
        transition={{ duration: 0.9, delay: 0.25, ease: EASE }}
      />

      {/* Content layer */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6"
        exit={{ opacity: 0, scale: 1.12, filter: 'blur(8px)' }}
        transition={{ duration: 0.45, ease: 'easeIn' }}
      >
        {/* grid */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 [background-image:linear-gradient(rgba(249,115,22,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(249,115,22,0.07)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]"
          initial={{ opacity: 0, scale: 1.2 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
        {/* glow behind the A, then spreading under the whole logo */}
        <motion.div
          aria-hidden="true"
          className="absolute w-[560px] h-[300px] rounded-full bg-primary/25 blur-[110px]"
          initial={{ scale: 0.3, opacity: 0, x: -120 }}
          animate={{ scale: [0.3, 1, 1.1], opacity: [0, 1, 0.8], x: [-120, -120, 0] }}
          transition={{ duration: 2, times: [0, 0.4, 1], ease: 'easeOut' }}
        />

        {quick ? (
          // Repeat visit: the whole logo simply scales in.
          <motion.img
            src={logo}
            alt="ANBU"
            draggable={false}
            className="relative w-[240px] md:w-[360px] select-none"
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(6px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.5, ease: SMOOTH }}
          />
        ) : (
          <>
        {/* ===== Logo ===== */}
        <div className="relative w-[280px] sm:w-[360px] md:w-[460px] aspect-[850/348]">
          {/* 1. orange A: rises + wipes up from the bottom */}
          <motion.img
            src={logo}
            alt=""
            aria-hidden="true"
            draggable={false}
            className={logoLayer}
            style={{ transformOrigin: '20% 100%' }}
            initial={{ clipPath: `inset(100% ${A_RIGHT}% 0% 0%)`, y: 40, scale: 0.85, opacity: 0 }}
            animate={{ clipPath: `inset(0% ${A_RIGHT}% 0% 0%)`, y: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: SMOOTH }}
          />

          {/* 2. glowing streak tracing the swoosh (viewBox matches the logo pixels) */}
          {!reduce && (
            <svg viewBox="0 0 850 348" className="absolute inset-0 w-full h-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="swoosh-grad" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#FB923C" stopOpacity="0" />
                  <stop offset="60%" stopColor="#FDE68A" />
                  <stop offset="100%" stopColor="#FFFFFF" />
                </linearGradient>
                <filter id="swoosh-glow" x="-20%" y="-50%" width="140%" height="200%">
                  <feGaussianBlur stdDeviation="6" result="b" />
                  <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
                </filter>
              </defs>
              <motion.path
                d="M18 322 Q 150 190 348 156"
                fill="none"
                stroke="url(#swoosh-grad)"
                strokeWidth="9"
                strokeLinecap="round"
                filter="url(#swoosh-glow)"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                transition={{ duration: 1.1, delay: 0.85, times: [0, 0.65, 1], ease: 'easeInOut' }}
              />
            </svg>
          )}

          {/* 3. NBU: wipes in left to right, sliding slightly */}
          <motion.img
            src={logo}
            alt="ANBU"
            draggable={false}
            className={logoLayer}
            initial={{ clipPath: `inset(0% 0% 0% 100%)`, x: 24, opacity: 0.4 }}
            animate={{ clipPath: `inset(0% 0% 0% ${NBU_LEFT}%)`, x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.25, ease: SMOOTH }}
          />

          {/* 4. light sweep, masked to the logo's own shape */}
          {!reduce && (
            <motion.div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                WebkitMaskImage: `url(${logo})`,
                maskImage: `url(${logo})`,
                WebkitMaskSize: '100% 100%',
                maskSize: '100% 100%',
                backgroundImage: 'linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.85) 50%, transparent 65%)',
                backgroundSize: '250% 100%',
                backgroundRepeat: 'no-repeat',
              }}
              initial={{ backgroundPosition: '150% 0%' }}
              animate={{ backgroundPosition: '-60% 0%' }}
              transition={{ duration: 1, delay: 2.05, ease: 'easeInOut' }}
            />
          )}

          {/* soft reflection */}
          <motion.img
            src={logo}
            alt=""
            aria-hidden="true"
            draggable={false}
            className="absolute left-0 top-full w-full h-full object-contain scale-y-[-1] opacity-0 pointer-events-none [mask-image:linear-gradient(to_top,rgba(0,0,0,0.25),transparent_45%)]"
            animate={{ opacity: 0.35 }}
            transition={{ delay: 2.1, duration: 0.6 }}
          />
        </div>

        {/* name + cycling tagline */}
        <motion.p
          className="relative mt-10 text-sm md:text-base font-semibold tracking-[0.6em] text-white/90 pl-[0.6em]"
          initial={{ opacity: 0, letterSpacing: '1.2em' }}
          animate={{ opacity: 1, letterSpacing: '0.6em' }}
          transition={{ delay: 1.7, duration: 0.9, ease: SMOOTH }}
        >
          ANBU LIYON
        </motion.p>
        <div className="relative mt-3 h-5 overflow-hidden text-xs md:text-sm uppercase tracking-[0.35em] text-foreground-muted">
          <motion.span
            key={taglineIndex}
            className="block text-center"
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, ease: 'easeOut', delay: taglineIndex === 0 ? 1.9 : 0 }}
          >
            {TAGLINE[taglineIndex]}
          </motion.span>
        </div>

          </>
        )}

        {/* progress */}
        <motion.div
          className="absolute bottom-12 inset-x-0 mx-auto w-56 md:w-72"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="flex justify-between text-[11px] font-mono text-foreground-muted mb-2">
            <span>Loading experience</span>
            <span className="text-primary tabular-nums">{String(progress).padStart(3, '0')}%</span>
          </div>
          <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary shadow-[0_0_10px_rgba(249,115,22,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

export default SplashScreen;
