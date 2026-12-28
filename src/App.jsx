import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';

// Components
import Navbar from './components/Navbar';
import { useHeavyVisuals } from './hooks';

// Pages
import Home from './pages/Home';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import CodingProfiles from './pages/CodingProfiles';
import Experience from './pages/Experience';
import Resume from './pages/Resume';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const ParticleBackground = lazy(() => import('./components/ParticleBackground'));

// To animate routes, we need a wrapper component that uses useLocation
const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo(0, 0)}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/profiles" element={<CodingProfiles />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const showParticles = useHeavyVisuals();

  return (
    <MotionConfig reducedMotion="user">
    <BrowserRouter>
      <div className="app-container">
        {/* Animated Background Blurs */}
        <div className="bg-blurs">
          <div className="bg-blur-circle bg-blur-1"></div>
          <div className="bg-blur-circle bg-blur-2"></div>
          <div className="bg-blur-circle bg-blur-3"></div>
        </div>
        
        {/* Particles */}
        {showParticles && <Suspense fallback={null}><ParticleBackground /></Suspense>}

        {/* Navigation */}
        <Navbar />

        {/* Main Content Area */}
        <main>
          <AnimatedRoutes />
        </main>
      </div>
    </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
