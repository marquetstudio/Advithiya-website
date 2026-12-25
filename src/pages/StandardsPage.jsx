import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../context/CMSContext';
import { ShieldCheck, ChevronDown, CheckCircle2, FileText, Lock, Eye, ArrowRight, Award, Compass, HardHat, Layers } from 'lucide-react';
import { assetPath } from '../utils/assetPath';

export const StandardsPage = ({ setActivePage, onOpenCharterModal }) => {
  const { qualityPillars, charter } = useCMS();
  const [activeAccordion, setActiveAccordion] = useState(0);

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.23, 1, 0.32, 1] }
    }
  };

  return (
    <div className="standards-page animate-fade-in" style={{ paddingTop: '5rem' }}>
      {/* 01. HERO */}
      <section className="on-dark"
        style={{
          position: 'relative',
          paddingTop: '6rem',
          paddingBottom: '6rem',
          backgroundColor: 'var(--color-charcoal)',
          color: 'var(--color-white)',
          overflow: 'hidden'
        }}
      >
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.34 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url(${assetPath('images/material_texture.webp')})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.7)',
            zIndex: 0
          }}
        />

        <div className="container" style={{ maxWidth: '880px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <span className="section-tag section-tag-glass">Our Standards</span>
          <h1 style={{ color: 'var(--color-white)', fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', marginBottom: '1.25rem' }}>
            Trust is designed into every step.
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'rgba(255, 255, 255, 0.9)', fontWeight: 400, lineHeight: 1.6, marginBottom: '0.75rem' }}>
            The way a development is planned, built and delivered matters as much as the finished space.
          </p>
          <p style={{ fontSize: '1.0625rem', color: 'rgba(255, 255, 255, 0.75)', fontWeight: 400 }}>
            Our standards are built around quality, responsible development and transparent customer relationships.
          </p>
        </div>
      </section>

      {/* 02. QUALITY */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-white)', paddingTop: '5.5rem', paddingBottom: '5.5rem' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <span className="section-tag">Quality</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)', marginBottom: '1.5rem' }}>
            Quality begins long before handover.
          </h2>
          <p style={{ fontSize: '1.0625rem', color: 'var(--color-graphite)', lineHeight: 1.75, marginBottom: '1.25rem' }}>
            From design reviews and material selection to construction controls and handover, we focus on the details that influence the quality of a development.
          </p>
          <p style={{ fontSize: '1.0625rem', color: 'var(--color-graphite)', lineHeight: 1.75, marginBottom: '2.5rem' }}>
            Project-specific specifications, quality processes and relevant checkpoints are documented and reviewed through the development process.
          </p>



          {/* Detailed Accordions for Quality */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {qualityPillars.map((pillar, idx) => {
              const isOpen = activeAccordion === idx;
              return (
                <div
                  key={idx}
                  style={{
                    border: '1px solid rgba(32, 33, 34, 0.1)',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    style={{
                      width: '100%',
                      padding: '1.5rem 2rem',
                      backgroundColor: isOpen ? 'var(--color-light-sand)' : 'var(--color-white)',
                      border: 'none',
                      textAlign: 'left',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.3rem',
                      fontWeight: 600,
                      color: 'var(--color-charcoal)',
                      cursor: 'pointer',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{ color: 'var(--color-deep-terracotta)', fontSize: '1.1rem' }}>0{idx + 1}.</span>
                      <span>{pillar.title}</span>
                    </div>
                    <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                      <ChevronDown size={22} style={{ color: 'var(--color-deep-terracotta)' }} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div style={{ padding: '0 2rem 1.75rem 2rem', backgroundColor: 'var(--color-light-sand)', color: 'var(--color-graphite)', fontSize: '1.0625rem', lineHeight: 1.7 }}>
                          <p style={{ marginBottom: '1rem', fontWeight: 500, color: 'var(--color-charcoal)' }}>{pillar.summary}</p>
                          <p style={{ margin: 0 }}>{pillar.detail}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03. RESPONSIBLE DEVELOPMENT */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-light-sand)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <span className="section-tag">Responsible Development</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)', marginBottom: '1.5rem' }}>
            Building with the future in mind.
          </h2>

          <div style={{ fontSize: '1.0625rem', color: 'var(--color-graphite)', display: 'flex', flexDirection: 'column', gap: '1.5rem', lineHeight: 1.8 }}>
            <p>
              We consider responsible choices across site planning, water, energy, materials, waste, landscape and resident well-being.
            </p>
            <p>
              The approach is project-specific, based on what is technically and commercially viable. Where a project makes a specific environmental or sustainability commitment, it will be clearly communicated and supported by relevant evidence.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginTop: '2.5rem' }}>
            {['Site Planning & Sunlight', 'Water Conservation & Recycling', 'Responsible Material Choices', 'Resident Well-being'].map((item, index) => (
              <div
                key={index}
                style={{
                  backgroundColor: 'var(--color-white)',
                  padding: '1.5rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(32, 33, 34, 0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem'
                }}
              >
                <CheckCircle2 size={20} style={{ color: 'var(--color-graphite)', flexShrink: 0 }} />
                <span style={{ color: 'var(--color-charcoal)', fontWeight: 500, fontSize: '0.95rem' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04. TRANSPARENCY */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <span className="section-tag">Transparency</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)', marginBottom: '1.5rem' }}>
            Clear information. No unnecessary complexity.
          </h2>

          <div style={{ fontSize: '1.0625rem', color: 'var(--color-graphite)', display: 'flex', flexDirection: 'column', gap: '1.5rem', lineHeight: 1.8, marginBottom: '2rem' }}>
            <p>
              We believe customers should be able to understand what they are considering before making a decision.
            </p>
            <p>
              Project information, approvals, pricing basis, availability and construction progress should be presented clearly, with relevant dates and supporting documentation wherever applicable.
            </p>
          </div>

          <div
            style={{
              padding: '1.25rem 1.5rem',
              backgroundColor: 'var(--color-light-sand)',
              borderRadius: '8px',
              borderLeft: '4px solid var(--color-terracotta)',
              fontSize: '1rem',
              color: 'var(--color-charcoal)',
              fontWeight: 500
            }}
          >
            Project Facts | Approvals | Progress | Pricing
          </div>
        </div>
      </section>

      {/* 05. CUSTOMER CHARTER */}
      <section className="section-padding on-dark" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '880px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-tag">Customer Charter</span>
            <h2 style={{ color: 'var(--color-white)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', marginBottom: '0.75rem' }}>
              Clear information. Respectful guidance. Accountable delivery.
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {charter.map((c, i) => (
              <motion.div
                key={i}
                whileHover={{ x: 6 }}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.06)',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  borderRadius: '8px',
                  padding: '1.75rem 2rem',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: '1.5rem'
                }}
              >
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 600, color: 'var(--color-terracotta)', minWidth: '40px' }}>
                  0{i + 1}
                </div>
                <div>
                  <h3 style={{ color: 'var(--color-white)', fontSize: '1.3rem', marginBottom: '0.35rem' }}>
                    {c.title}
                  </h3>
                  <p style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '1.0625rem', margin: 0, lineHeight: 1.6 }}>
                    {c.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 06. HOW WE KEEP THESE STANDARDS VISIBLE */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-white)' }}>
        <div className="container" style={{ maxWidth: '900px' }}>
          <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
            <span className="section-tag">Visibility</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)' }}>
              What you can expect to find on our project pages.
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {[
              {
                title: "Verified project facts",
                desc: "Key information with relevant dates and revisions.",
                icon: FileText
              },
              {
                title: "Approvals & documentation",
                desc: "Applicable RERA registration and approval information.",
                icon: ShieldCheck
              },
              {
                title: "Construction updates",
                desc: "Dated photographs, videos and milestone updates.",
                icon: HardHat
              },
              {
                title: "Current pricing information",
                desc: "Price basis, applicable charges and validity information where published.",
                icon: CheckCircle2
              },
              {
                title: "Customer support",
                desc: "Clear contact routes and escalation channels.",
                icon: Lock
              }
            ].map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'var(--color-light-sand)',
                    padding: '2rem',
                    borderRadius: '8px',
                    border: '1px solid rgba(32, 33, 34, 0.08)'
                  }}
                >
                  <div style={{ width: '44px', height: '44px', borderRadius: '8px', backgroundColor: 'var(--color-sand)', color: 'var(--color-graphite)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                    <IconComp size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.2rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.925rem', color: 'var(--color-graphite)', margin: 0, lineHeight: 1.6 }}>
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 07. CLOSING */}
      <section className="on-dark" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-white)', padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <h2 style={{ color: 'var(--color-white)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', marginBottom: '2rem' }}>
            See the plan. Know the progress. Choose with confidence.
          </h2>

          <button
            className="btn btn-orange"
            onClick={() => {
              if (setActivePage) setActivePage('projects');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span>Explore Our Projects</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default StandardsPage;
