import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Briefcase, Building2, Code, FileText, Send, Menu, X, Share2, Award } from 'lucide-react';

const navLinks = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/experience', label: 'Experience', icon: Building2 },
  { path: '/projects', label: 'Projects', icon: Briefcase },
  { path: '/skills', label: 'Skills', icon: Code },
  { path: '/resume', label: 'Resume', icon: FileText },
  { path: '/certificates', label: 'Certificates', icon: Award },
  { path: '/profiles', label: 'Profiles', icon: Share2 },
  { path: '/contact', label: 'Contact', icon: Send }
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <nav
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'all 0.3s ease',
          padding: scrolled ? '10px 0' : '20px 0',
          background: scrolled ? 'rgba(3, 0, 20, 0.7)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--color-border)' : '1px solid transparent',
        }}
      >
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 var(--padding-x)'
        }}>
          {/* Logo */}
          <NavLink to="/" style={{
            fontSize: '1.5rem',
            fontWeight: '900',
            letterSpacing: '-1px',
            fontFamily: 'var(--font-heading)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span className="text-gradient-primary">LU.</span>
            <span style={{ fontSize: '1rem', fontWeight: 500, letterSpacing: 'normal', color: 'var(--color-text-secondary)' }} className="hide-mobile">Logesh Udhayakumar</span>
          </NavLink>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', gap: '4px' }} className="nav-desktop">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 11px',
                  borderRadius: '12px',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  color: isActive ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                  background: isActive ? 'var(--color-surface-hover)' : 'transparent',
                  border: isActive ? '1px solid var(--color-border)' : '1px solid transparent',
                  transition: 'all 0.2s',
                  position: 'relative'
                })}
              >
                {({ isActive }) => (
                  <>
                    <link.icon size={16} color={isActive ? 'var(--color-primary-text)' : 'currentColor'} />
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          borderRadius: '12px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          border: '1px solid var(--color-primary)',
                          zIndex: -1
                        }}
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'transparent',
              color: 'var(--color-text-primary)',
              cursor: 'pointer',
              padding: '10px',
              margin: '-10px',
            }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              top: '70px',
              left: '20px',
              right: '20px',
              background: '#0d0824',
              maxHeight: 'calc(100vh - 90px)',
              overflowY: 'auto',
              zIndex: 99,
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
            }}
            className="glass mobile-menu-overlay"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '12px 16px',
                  borderRadius: '12px',
                  fontSize: '1.1rem',
                  color: isActive ? 'var(--color-primary-text)' : 'var(--color-text-primary)',
                  background: isActive ? 'var(--color-surface-hover)' : 'transparent',
                })}
              >
                <link.icon size={20} />
                {link.label}
              </NavLink>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .hide-mobile { white-space: nowrap; }
        .mobile-toggle { display: none; line-height: 0; }
        @media (max-width: 1024px) {
          .nav-desktop { display: none !important; }
          .mobile-toggle { display: block; }
        }
        @media (min-width: 1025px) {
          .mobile-menu-overlay { display: none !important; }
        }
        @media (min-width: 1025px) and (max-width: 1150px) {
          .hide-mobile { display: none; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
