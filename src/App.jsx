import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import Snap from 'lenis/snap';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, MotionConfig } from 'framer-motion';

import Header from "./pages/Header";
import HeroSection from "./pages/HeroSection";
import Evolution3D from "./components/Evolution3D";
import SplashScreen from "./components/SplashScreen";
import ScrollProgress from "./components/ScrollProgress";
import SectionReveal from "./components/SectionReveal";
import SectionNav from "./components/SectionNav";
import AboutMeSection from "./pages/AboutMeSection";
import ExperienceSection from "./pages/ExperienceSection";
import SkillsSection from "./pages/SkillsSection";
import TechStackShowcase from "./pages/TechStackShowcase";
import ProjectSection from "./pages/ProjectSection";
import AiInnovationSection from "./pages/AiInnovationSection";
import ServicesSection from "./pages/ServicesSection";
import AchievementSection from "./pages/AchievementSection";
import ContactSection from "./pages/ContactSection";
import Footer from "./pages/Footer";

gsap.registerPlugin(ScrollTrigger);

const HEADER_OFFSET = -80;

// Order on the page. `variant` picks the framer-motion entrance in SectionReveal.
const SECTIONS = [
  { id: 'achievements', label: 'Highlights', Component: AchievementSection, variant: 'zoom' },
  { id: 'about', label: 'About', Component: AboutMeSection, variant: 'rise' },
  { id: 'experience', label: 'Experience', Component: ExperienceSection, variant: 'slideLeft' },
  { id: 'skills', label: 'Skills', Component: SkillsSection, variant: 'tilt' },
  { id: 'tech-stack', label: 'Tech Stack', Component: TechStackShowcase, variant: 'zoom' },
  { id: 'projects', label: 'Projects', Component: ProjectSection, variant: 'rise' },
  { id: 'ai-innovation', label: 'AI', Component: AiInnovationSection, variant: 'slideRight' },
  { id: 'services', label: 'Services', Component: ServicesSection, variant: 'tilt' },
  { id: 'contact', label: 'Contact', Component: ContactSection, variant: 'zoom' },
];

const NAV_SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'evolution', label: 'Journey' },
  ...SECTIONS.map(({ id, label }) => ({ id, label })),
];

function App() {
  // The splash plays on every full page load.
  const [loading, setLoading] = useState(true);
  const lenisRef = useRef(null);

  const finishSplash = useCallback(() => setLoading(false), []);

  // Smooth scroll (Lenis) driven by GSAP's ticker so the pinned 3D section stays in sync,
  // plus section-by-section snapping and smooth in-page anchor links.
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduce,
      touchMultiplier: 2,
      anchors: { offset: HEADER_OFFSET },
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Snap to the start of a section when a scroll ends near it. "proximity" keeps
    // long sections (projects, experience) freely scrollable in the middle.
    const snap = new Snap(lenis, {
      type: 'proximity',
      distanceThreshold: '30%',
      duration: 1,
      debounce: 250,
    });
    let removeSnaps = () => {};
    const registerSnaps = () => {
      removeSnaps();
      const els = Array.from(document.querySelectorAll('[data-snap-section]'));
      removeSnaps = snap.addElements(els, { align: ['start'] });
    };
    // Register after layout settles (GSAP pin spacers change section offsets).
    const t = setTimeout(() => { ScrollTrigger.refresh(); registerSnaps(); }, 600);
    window.addEventListener('load', registerSnaps);

    return () => {
      clearTimeout(t);
      window.removeEventListener('load', registerSnaps);
      removeSnaps();
      snap.destroy();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Lock scrolling while the splash is visible.
  useEffect(() => {
    const lenis = lenisRef.current;
    if (loading) {
      lenis?.stop();
      document.documentElement.style.overflow = 'hidden';
    } else {
      document.documentElement.style.overflow = '';
      lenis?.start();
      lenis?.scrollTo(0, { immediate: true });
      ScrollTrigger.refresh();
    }
  }, [loading]);

  const navigateTo = useCallback((id) => {
    const el = document.querySelector(`[data-section="${id}"]`);
    if (el) lenisRef.current?.scrollTo(el, { offset: id === 'hero' ? 0 : HEADER_OFFSET, duration: 1.4 });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {loading && <SplashScreen key="splash" onDone={finishSplash} />}
      </AnimatePresence>

      <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/30 selection:text-white relative overflow-hidden">
        {!loading && <ScrollProgress />}
        {!loading && <SectionNav sections={NAV_SECTIONS} onNavigate={navigateTo} />}

        {/* Animated Background Layers */}
        <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute inset-0 bg-animated-gradient opacity-90"></div>
          <div className="absolute inset-0 aurora-bg mix-blend-screen opacity-50 animate-aurora"></div>
          {/* Floating blobs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob"></div>
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-accent/20 rounded-full mix-blend-screen filter blur-[100px] animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10">
          <Header ready={!loading} />
          <main>
            {/* Hero animates itself on load; the 3D section is GSAP-pinned, so neither
                gets a transform wrapper (a transformed ancestor breaks pinning). */}
            <div data-snap-section data-section="hero">
              <HeroSection ready={!loading} />
            </div>
            <div id="journey" data-snap-section data-section="evolution">
              <Evolution3D />
            </div>
            {SECTIONS.map(({ id, Component, variant }) => (
              <SectionReveal key={id} id={id} variant={variant}>
                <Component />
              </SectionReveal>
            ))}
          </main>
          <SectionReveal id="footer" variant="rise" snap={false}>
            <Footer />
          </SectionReveal>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
