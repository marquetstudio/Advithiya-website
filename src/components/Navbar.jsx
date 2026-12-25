import React, { useState, useEffect } from 'react';
import BrandLogo from './BrandLogo';
import { Menu, X, ArrowRight } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

export const Navbar = ({ 
  activePage, 
  setActivePage, 
  onOpenSpeakModal 
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'projects', label: 'Projects' },
    { id: 'standards', label: 'Advithiya Promise' },
    { id: 'insights', label: 'Insights' },
    { id: 'partner', label: 'Partner With Us' }
  ];

  const handleNavClick = (pageId) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      className="site-navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 900,
        backgroundColor: scrolled ? 'rgba(250, 246, 240, 0.96)' : 'rgba(250, 246, 240, 0.92)',
        backdropFilter: 'blur(20px) saturate(180%)',
        WebkitBackdropFilter: 'blur(20px) saturate(180%)',
        borderBottom: '1px solid rgba(32, 33, 34, 0.08)',
        boxShadow: scrolled ? '0 10px 30px rgba(32, 33, 34, 0.08)' : '0 4px 20px rgba(32, 33, 34, 0.03)',
        transition: 'all 0.35s cubic-bezier(0.23, 1, 0.32, 1)',
        padding: '1.5rem 0' /* logo clear space: one wordmark letter height */
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        >
          <BrandLogo width={220} />
        </div>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: activePage === item.id ? 'var(--color-deep-terracotta)' : 'var(--color-graphite)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                fontWeight: activePage === item.id ? '500' : '400',
                cursor: 'pointer',
                padding: '0.4rem 0',
                position: 'relative',
                transition: 'color 0.2s ease'
              }}
            >
              {item.label}
              {activePage === item.id && (
                <span 
                  style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    backgroundColor: 'var(--color-deep-terracotta)',
                    borderRadius: '2px'
                  }} 
                />
              )}
            </button>
          ))}
        </nav>

        {/* Right Action Trigger */}
        <div className="navbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          {/* Speak to Our Team CTA Button */}
          <button 
            className="btn btn-orange navbar-primary-cta"
            onClick={onOpenSpeakModal}
            style={{ padding: '0.65rem 1.35rem', fontSize: '0.85rem' }}
          >
            <span>Speak to Our Team</span>
            <ArrowRight size={14} />
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--color-charcoal)',
              cursor: 'pointer',
              padding: '0.5rem',
              display: 'none'
            }}
            aria-label="Toggle Mobile Menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div 
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            backgroundColor: 'var(--color-light-sand)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderBottom: '1px solid rgba(32, 33, 34, 0.1)',
            boxShadow: '0 12px 30px rgba(32, 33, 34, 0.08)',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
            animation: 'fadeIn 0.25s ease'
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: activePage === item.id ? 'var(--color-deep-terracotta)' : 'var(--color-graphite)',
                fontFamily: 'var(--font-heading)',
                fontWeight: 600,
                fontSize: '1.25rem',
                textAlign: 'left',
                padding: '0.5rem 0',
                cursor: 'pointer'
              }}
            >
              {item.label}
            </button>
          ))}
          <button
            className="btn btn-orange"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSpeakModal();
            }}
            style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
          >
            <span>Speak to Our Team</span>
            <ArrowRight size={16} />
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 1220px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-menu-toggle {
            display: flex !important;
            flex-shrink: 0;
          }
          .navbar-actions {
            gap: 0.5rem !important;
          }
        }
        @media (max-width: 600px) {
          .navbar-primary-cta {
            display: none !important;
          }
          .navbar-actions {
            margin-left: auto;
          }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
