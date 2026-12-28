import React, { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, FileText, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import PageWrapper from '../components/PageWrapper';
import { useHeavyVisuals } from '../hooks';

const HeroShape = lazy(() => import('../components/HeroShape'));

const stats = [
  { value: '4+', label: 'Years at Farms.io' },
  { value: '30%', label: 'Less manual loan processing' },
  { value: '3', label: 'Live projects with source code' }
];

const Home = () => {
  const showShape = useHeavyVisuals();

  return (
    <PageWrapper>
      <div className="home-sections">

        {/* 3D Canvas — absolutely positioned to span hero + about */}
        <div className="hero-3d-bg">
          {showShape && <Suspense fallback={null}><HeroShape /></Suspense>}
        </div>

        {/* Mobile-only CSS orb (no Canvas overhead) */}
        <div className="hero-orb-mobile" />

        {/* ── Hero Section ── */}
        <div className="hero-wrapper">
          <div className="hero-content">
            <p className="hero-hello">Hi there, I am</p>
            <h1>
              Logesh <br />
              <span className="text-gradient-primary">Udhayakumar</span>
            </h1>
            <p className="hero-role">Full-Stack Software Engineer</p>
            <p className="hero-intro">
              I build web apps with <strong>React.js, TypeScript and Node.js</strong>, and add AI to them.
              At Farms.io I built a chatbot that turns <strong>plain English into validated SQL</strong>.
            </p>

            <div className="hero-buttons">
              <Link to="/projects" className="btn-primary hover-scale">
                View My Work <ArrowRight size={18} />
              </Link>
              <Link to="/resume" className="btn-secondary hover-glass">
                Resume <FileText size={18} />
              </Link>
            </div>

            <div className="hero-socials">
              <a href="https://github.com/logesh-udhayakumar" target="_blank" rel="noreferrer" className="social-icon" aria-label="GitHub"><FaGithub size={22} /></a>
              <a href="https://www.linkedin.com/in/logesh-udhayakumar/" target="_blank" rel="noreferrer" className="social-icon" aria-label="LinkedIn"><FaLinkedin size={22} /></a>
              <Link to="/contact" className="social-icon" aria-label="Contact me"><Mail size={22} /></Link>
            </div>
          </div>
        </div>

        {/* ── About Me Section ── */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="about-card"
        >
          <h2 style={{ fontSize: 'clamp(1.8rem, 6vw, 2.5rem)', marginBottom: '20px' }}>
            About <span className="text-gradient-accent">Me</span>
          </h2>
          <div className="about-grid">
            <div className="about-text">
              <p>
                I'm a full-stack engineer at Farms.io, an agri-tech SaaS company in Chennai. Since June 2022
                I've worked across its backend services, databases and React frontends.
              </p>
              <p>
                My main work there is a text-to-SQL chatbot for non-technical users, a PHP-to-React
                migration that I led, and a loan module for farmer credit.
              </p>
              <Link to="/experience">See my work experience <ArrowRight size={16} /></Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              {stats.map(({ value, label }) => (
                <div className="stat-card" key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>

      <style>{`
        /* ══════════════════════════════════════════
           SHARED CONTAINER — canvas spans both sections
           ══════════════════════════════════════════ */
        .home-sections {
          position: relative;
          width: 100%;
          overflow: hidden; /* Clip canvas/orb — prevent page-wide horizontal scroll */
        }

        /* ── 3D Canvas — fixed square straddling hero bottom + about top ── */
        .hero-3d-bg {
          position: absolute;
          top: 10%;
          right: -5%;
          width: clamp(400px, 50vw, 800px);
          height: clamp(400px, 50vw, 800px);
          z-index: 0;
          opacity: 0.85;
        }
        .hero-orb-mobile { display: none; }

        /* ── Hero text ── */
        .hero-hello { font-size: 1.1rem; color: var(--color-accent); margin-bottom: 8px; }
        .hero-content h1 { font-size: clamp(2.5rem, 5vw, 4.5rem); line-height: 1.1; margin-bottom: 12px; }
        .hero-role { font-size: clamp(1.15rem, 2.2vw, 1.5rem); font-weight: 600; margin-bottom: 14px; }
        .hero-intro { color: var(--color-text-secondary); margin-bottom: 28px; max-width: 480px; }
        .hero-intro strong { color: #fff; }

        /* ── About text ── */
        .about-text { display: flex; flex-direction: column; gap: 16px; color: var(--color-text-secondary); line-height: 1.8; }
        .about-text a { display: inline-flex; align-items: center; gap: 6px; color: var(--color-accent); font-weight: 500; }
        .about-text a:hover { text-decoration: underline; }

        /* ── Hero Layout ── */
        .hero-wrapper {
          width: 100%;
          min-height: calc(100vh - 100px);
          display: flex;
          align-items: center;
          position: relative;
          z-index: 1;
          pointer-events: none; /* pass mouse events through to the canvas */
        }
        .hero-content {
          position: relative;
          z-index: 2;
          width: 55%;         /* occupy left half; canvas lives on the right */
          min-width: 320px;
          display: flex;
          flex-direction: column;
          pointer-events: none; /* pass clicks through to canvas */
        }
        /* Re-enable pointer events on interactive children */
        .hero-content a,
        .hero-content button,
        .hero-content .btn-primary,
        .hero-content .btn-secondary,
        .hero-content .social-icon {
          pointer-events: auto;
        }

        /* ── CTA Buttons ── */
        .hero-buttons {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          align-items: center;
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 26px;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          border-radius: 30px;
          font-weight: 700;
          font-size: 0.95rem;
          color: #fff;
          box-shadow: var(--glow-primary);
          transition: transform 0.2s;
          white-space: nowrap;
        }
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 13px 26px;
          background: var(--color-surface);
          border: 1px solid var(--color-border);
          border-radius: 30px;
          font-weight: 700;
          font-size: 0.95rem;
          color: #fff;
          transition: all 0.2s;
          white-space: nowrap;
        }

        /* ── Social Icons ── */
        .hero-socials {
          display: flex;
          gap: 20px;
          margin-top: 32px;
        }
        .social-icon { color: var(--color-text-secondary); transition: color 0.3s, transform 0.3s; }
        .social-icon:hover { color: var(--color-primary-text); transform: translateY(-3px); }

        /* ── Hover effects ── */
        .hover-scale:hover { transform: scale(1.05); }
        .hover-glass:hover { background: var(--color-surface-hover) !important; border-color: var(--color-primary) !important; }

        /* ── About Card ── */
        .about-card {
          position: relative;
          z-index: 1;
          margin-top: 60px;
          margin-bottom: 40px;
          padding: 60px;
          background: rgba(255, 255, 255, 0.03);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        .about-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
          gap: 30px;
        }
        .stat-card {
          padding: 15px 20px;
          background: rgba(0,0,0,0.2);
          border-left: 4px solid var(--color-primary);
          border-radius: 8px;
        }
        .stat-card strong { display: block; font: 700 2rem/1.2 var(--font-heading); color: var(--color-accent); }

        /* ════════════════════════════
           MOBILE & TABLET ≤ 1024px
           ════════════════════════════ */
        @media (max-width: 1024px) {
          /* Hide heavy 3D canvas on mobile */
          .hero-3d-bg { display: none !important; }

          /* CSS orb — subtle glow, clipped within the container */
          .hero-orb-mobile {
            display: block;
            position: absolute;
            top: 10%;
            right: 0;             /* flush to right edge, no bleed */
            width: 180px;
            height: 180px;
            border-radius: 50%;
            background: radial-gradient(circle at 40% 40%, #7928ca, #ff0080 70%, transparent);
            filter: blur(60px);
            opacity: 0.22;
            z-index: 0;
            pointer-events: none;
          }

          /* RE-ENABLE pointer events on mobile — no canvas here, no need to pass through */
          .hero-wrapper {
            min-height: auto;
            align-items: flex-start;
            padding-top: 16px;
            padding-bottom: 20px;
            pointer-events: auto !important;
          }
          .hero-content {
            width: 100% !important;
            align-items: center;
            text-align: center;
            pointer-events: auto !important;
          }
          .hero-intro { max-width: 100%; }

          /* Buttons: equal-width, stacked, centered */
          .hero-buttons {
            flex-direction: column;
            align-items: center;
            width: 100%;
            max-width: 260px;
            gap: 10px;
          }
          .btn-primary,
          .btn-secondary {
            width: 260px !important;
            justify-content: center;
            padding: 14px 20px;
          }

          .hero-socials { justify-content: center; margin-top: 24px; }

          /* About Card */
          .about-card { margin-top: 40px; padding: 28px 16px; }
          .about-grid { grid-template-columns: 1fr; gap: 20px; }
        }
      `}</style>
    </PageWrapper>
  );
};

export default Home;
