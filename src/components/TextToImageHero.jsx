import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { assetPath } from '../utils/assetPath';

export const TextToImageHero = ({
  shreyas,
  setActivePage,
  onOpenCalculatorModal,
  onOpenSpeakModal
}) => {
  const { scrollY } = useScroll();

  // Scroll-linked vanishing physics for text & image scale
  const textOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const textScale = useTransform(scrollY, [0, 300], [1, 0.94]);
  const textBlur = useTransform(scrollY, [0, 300], ['blur(0px)', 'blur(8px)']);
  const bgScale = useTransform(scrollY, [0, 500], [1.1, 1.0]);

  return (
    <section
      className="home-hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'var(--color-sand)',
        color: 'var(--color-charcoal)',
        overflow: 'hidden',
        paddingTop: '7rem'
      }}
    >
      {/* 1. CINEMATIC BACKGROUND IMAGE WITH SCROLL PARALLAX */}
      <motion.div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `url("${assetPath('images/hero image.webp')}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 35%',
          scale: bgScale,
          filter: 'contrast(1.0) brightness(0.95)',
          zIndex: 0
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* 2. GRADIENT OVERLAY (SAND THEME) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(180deg, rgba(241, 232, 220, 0.95) 0%, rgba(241, 232, 220, 0.20) 50%, rgba(241, 232, 220, 1) 100%)',
          zIndex: 1
        }}
      />

      {/* 3. HERO CONTENT WITH VANISHING TEXT EFFECT */}
      <div className="container home-hero-container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          className="home-hero-content"
          style={{
            maxWidth: '880px',
            opacity: textOpacity,
            scale: textScale,
            filter: textBlur
          }}
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* BRAND WORDMARK (official artwork, never restyled) */}
          <div className="home-hero-title-group" style={{ position: 'relative', margin: '0.5rem 0 1.75rem 0' }}>
            <h1 style={{ margin: 0, lineHeight: 0 }}>
              <img
                className="home-hero-wordmark"
                src={assetPath('images/brand/advithiya-wordmark.svg')}
                alt="Advithiya"
                width="1033"
                height="149"
              />
            </h1>
            <h2
              className="home-hero-heading"
              style={{
                color: 'var(--color-charcoal)',
                fontSize: 'clamp(2.5rem, 4.6vw, 3.85rem)',
                lineHeight: 1.12,
                marginTop: '0.35rem',
                fontWeight: 600
              }}
            >
              Thoughtfully built. <br />
              <span style={{ color: 'var(--color-terracotta)' }}>Transparently delivered.</span>
            </h2>
          </div>

          <p
            className="home-hero-copy"
            style={{
              fontSize: 'clamp(1.1rem, 1.6vw, 1.25rem)',
              color: 'var(--color-graphite)',
              marginBottom: '2.25rem',
              maxWidth: '720px',
              fontWeight: 400,
              lineHeight: 1.7
            }}
          >
            Advithiya creates future-ready communities, combining practical design, responsible development and experienced leadership.
          </p>

          <div className="home-hero-actions" style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem' }}>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn"
              style={{
                backgroundColor: 'var(--color-deep-terracotta)',
                color: 'var(--color-white)',
                border: '1px solid var(--color-deep-terracotta)',
                fontSize: '1.05rem',
                padding: '0.95rem 2rem'
              }}
              onClick={() => {
                setActivePage('projects');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Explore Our Projects</span>
              <ArrowRight size={18} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn"
              style={{
                backgroundColor: 'transparent',
                color: 'var(--color-charcoal)',
                border: '1.5px solid var(--color-charcoal)',
                fontSize: '1.05rem',
                padding: '0.95rem 2rem'
              }}
              onClick={onOpenSpeakModal}
            >
              <span>Speak to Our Team</span>
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TextToImageHero;
