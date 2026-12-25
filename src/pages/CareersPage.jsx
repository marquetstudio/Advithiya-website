import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, HardHat, Mail, Users } from 'lucide-react';
import { useCMS } from '../context/CMSContext';
import { assetPath } from '../utils/assetPath';

const workAreas = [
  {
    icon: Compass,
    title: 'Design and planning',
    description: 'Shape homes and communities around privacy, comfort and everyday functionality.'
  },
  {
    icon: HardHat,
    title: 'Construction and project delivery',
    description: 'Take projects from early planning through construction, quality checks and handover.'
  },
  {
    icon: Users,
    title: 'Business and customer experience',
    description: 'Support customers with clear communication, from first enquiry to moving in.'
  }
];

const emailDetails = [
  'Your name and phone number',
  'The kind of work you are interested in',
  'A short note about your experience',
  'Your CV, and a portfolio if you have one'
];

export const CareersPage = ({ setActivePage }) => {
  const { company } = useCMS();
  const mailto = `mailto:${company.email}?subject=Careers%20at%20Advithiya`;

  return (
    <div className="careers-page animate-fade-in" style={{ paddingTop: '5rem' }}>
      {/* 01. HERO */}
      <section
        style={{
          position: 'relative',
          paddingTop: '6rem',
          paddingBottom: '6rem',
          backgroundColor: 'var(--color-sand)',
          color: 'var(--color-charcoal)',
          overflow: 'hidden'
        }}
      >
        <motion.div
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.2 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${assetPath('images/quality.webp')})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            zIndex: 0
          }}
        />

        <span className="image-disclaimer-badge">For illustrative purposes only</span>

        <div className="container" style={{ maxWidth: '880px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <span className="section-tag">Careers</span>
          <h1 style={{ color: 'var(--color-charcoal)', fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', marginBottom: '1.25rem' }}>
            Build with Advithiya.
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--color-charcoal)', fontWeight: 400, lineHeight: 1.6 }}>
            If you care about thoughtful design, responsible building and clear communication, we would like to hear from you.
          </p>
        </div>
      </section>

      {/* 02. AREAS OF WORK */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-white)' }}>
        <div className="container">
          <div style={{ maxWidth: '760px', margin: '0 auto 3.5rem', textAlign: 'center' }}>
            <span className="section-tag">Where You Could Fit</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)', marginBottom: 0 }}>
              The work behind every home
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '2rem' }}>
            {workAreas.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                style={{
                  backgroundColor: 'var(--color-light-sand)',
                  padding: '2.25rem',
                  borderRadius: '8px',
                  border: '1px solid rgba(32, 33, 34, 0.08)'
                }}
              >
                <Icon size={28} style={{ color: 'var(--color-graphite)', marginBottom: '1.25rem' }} />
                <h3 style={{ fontSize: '1.4rem', color: 'var(--color-charcoal)', marginBottom: '0.75rem' }}>{title}</h3>
                <p style={{ color: 'var(--color-graphite)', lineHeight: 1.65, margin: 0 }}>{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03. HOW TO APPLY */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-light-sand)', borderTop: '1px solid rgba(32, 33, 34, 0.08)' }}>
        <div
          className="container"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '3rem', alignItems: 'center' }}
        >
          <div>
            <span className="section-tag">Get In Touch</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)', marginBottom: '1rem' }}>
              Introduce yourself
            </h2>
            <p style={{ fontSize: '1.0625rem', color: 'var(--color-graphite)', lineHeight: 1.75, marginBottom: '2rem' }}>
              Tell us what you do and how you would like to contribute. Write to us at{' '}
              <a href={mailto} style={{ color: 'var(--color-deep-terracotta)', fontWeight: 500 }}>{company.email}</a>.
            </p>
            <a className="btn btn-orange" href={mailto}>
              <Mail size={16} />
              <span>Email Us</span>
            </a>
          </div>

          <div style={{ backgroundColor: 'var(--color-white)', padding: '2.25rem', borderRadius: '8px', border: '1px solid rgba(32, 33, 34, 0.08)' }}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--color-charcoal)', marginBottom: '1.25rem' }}>What to include</h3>
            <ul style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--color-graphite)', lineHeight: 1.65 }}>
              {emailDetails.map((detail) => (
                <li key={detail} style={{ marginBottom: '0.6rem' }}>{detail}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 04. CLOSING */}
      <section style={{ backgroundColor: 'var(--color-sand)', color: 'var(--color-charcoal)', padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
          <span className="section-tag">About Advithiya</span>
          <h2 style={{ color: 'var(--color-terracotta)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', marginBottom: '1rem' }}>
            Get to know us first.
          </h2>
          <p style={{ color: 'var(--color-graphite)', fontSize: '1.0625rem', marginBottom: '2.5rem' }}>
            Read about who we are and how we approach every development.
          </p>
          <button className="btn btn-outline-dark" onClick={() => setActivePage('about')}>
            <span>About Us</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
