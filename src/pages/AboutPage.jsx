import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useCMS } from '../context/CMSContext';
import { ArrowRight, ShieldCheck, Heart, Sparkles, Compass, CheckCircle2, Eye, Award, Mail, X } from 'lucide-react';
import { assetPath } from '../utils/assetPath';

const editorialLeadershipData = [
  {
    name: 'Mr. Srinivas Raju',
    title: 'Managing Director',
    experience: '30+ Years of Experience',
    bio: 'With over three decades of experience across procurement, project delivery and operations, Srinivas Raju brings broad industry knowledge and a strong focus on execution. His approach combines practical decision-making with an emphasis on quality, accountability and long-term value.',
    image: assetPath('images/team_member.webp')
  }
];

export const AboutPage = ({ setActivePage, onOpenSpeakModal }) => {
  const { leadership, company } = useCMS();
  const [selectedMember, setSelectedMember] = useState(null);
  const profileTriggerRef = useRef(null);
  const teamMembers = [
    {
      name: 'Construction & Project Delivery',
      title: 'Director | Construction Strategy & CEO | Bespoke',
      image: assetPath('images/team_member.webp'),
      details: ['Project planning', 'Construction controls', 'Quality handover'],
      bio: leadership[1]?.bio || 'Guides project execution from early planning through construction and handover, with a focus on dependable delivery and quality control.'
    },
    {
      name: 'Commercial & Development',
      title: 'Vice President | Commercial & Development Strategy',
      image: assetPath('images/team_member.webp'),
      details: ['Development strategy', 'Commercial planning', 'Procurement'],
      bio: leadership[2]?.bio || 'Shapes development and commercial strategy by connecting design intent, responsible material choices and long-term project value.'
    },
    {
      name: 'Business & Customer Experience',
      title: 'Vice President & Business Head | Advithiya',
      image: assetPath('images/team_member.webp'),
      details: ['Business operations', 'Customer relationships', 'Transparent communication'],
      bio: leadership[3]?.bio || 'Leads business operations and customer experience, ensuring clear communication and accountable support throughout the customer journey.'
    }
  ];

  useEffect(() => {
    if (!selectedMember) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleEscape = (event) => {
      if (event.key === 'Escape') setSelectedMember(null);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
      window.requestAnimationFrame(() => profileTriggerRef.current?.focus());
    };
  }, [selectedMember]);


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
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: [0.23, 1, 0.32, 1] }
    }
  };

  const profileModal = selectedMember ? createPortal(
    <div
      className="modal-overlay"
      onClick={() => setSelectedMember(null)}
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(32, 33, 34, 0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
      }}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="team-profile-title"
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
        onClick={(event) => event.stopPropagation()}
        className="team-profile-modal"
      >
        <button
          type="button"
          autoFocus
          onClick={() => setSelectedMember(null)}
          aria-label="Close team profile"
          className="team-profile-close"
        >
          <X size={20} />
        </button>

        <div className="team-profile-layout">
          <img
            src={selectedMember.image}
            alt={selectedMember.name}
            className="team-profile-headshot"
          />

          <div>
            <span className="section-tag">Leadership Profile</span>
            <h2 id="team-profile-title" style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', marginBottom: '0.65rem' }}>
              {selectedMember.name}
            </h2>
            <p style={{ color: 'var(--color-deep-terracotta)', fontSize: '0.95rem', fontWeight: 500, lineHeight: 1.55, marginBottom: '1.35rem' }}>
              {selectedMember.title}
            </p>

            {selectedMember.details && (
              <div className="team-profile-details" aria-label="Areas of focus">
                {selectedMember.details.map((detail) => (
                  <span key={detail}>{detail}</span>
                ))}
              </div>
            )}
            {!selectedMember.details && selectedMember.experience && (
              <p style={{ fontSize: '0.9rem', color: 'var(--color-graphite)', letterSpacing: '0.05em' }}>
                {selectedMember.experience}
              </p>
            )}

            <h3 style={{ fontSize: '1rem', margin: '1.6rem 0 0.6rem' }}>Profile</h3>
            <p style={{ color: 'var(--color-graphite)', fontSize: '0.98rem', lineHeight: 1.75, margin: 0 }}>
              {selectedMember.bio}
            </p>
          </div>
        </div>
      </motion.div>
    </div>,
    document.body
  ) : null;

  return (
    <>
      <div className="about-page animate-fade-in" style={{ paddingTop: '5rem' }}>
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
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundImage: `url(${assetPath('images/About_us_hero_image.webp')})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
                            zIndex: 0
            }}
          />

          <div className="container" style={{ maxWidth: '880px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
            <span className="section-tag">About Advithiya</span>
            <h1 style={{ color: 'var(--color-charcoal)', fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', marginBottom: '1.25rem' }}>
              Building with purpose. <br />
              <span style={{ color: 'var(--color-terracotta)' }}>Thinking ahead.</span>
            </h1>
            <p style={{ fontSize: '1.25rem', color: 'var(--color-charcoal)', fontWeight: 400, lineHeight: 1.6 }}>
              Advithiya creates residential and commercial developments with a focus on practical design, responsible development and lasting customer relationships.
            </p>
          </div>
        </section>

        {/* 02. WHO WE ARE */}
        <section className="section-padding" style={{ backgroundColor: 'var(--color-white)' }}>
          <div className="container">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(340px, 100%), 1fr))',
                gap: '4rem',
                alignItems: 'center'
              }}
            >
              {/* Left Column: Image */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '8px',
                  boxShadow: '0 20px 45px rgba(32, 33, 34, 0.08)',
                  height: '100%',
                  minHeight: '480px'
                }}
              >
                <img
                  src={assetPath('images/who_we_are.webp')}
                  alt="Who We Are"
                  style={{
                    width: '100%',
                    height: '100%',
                    minHeight: '480px',
                    maxHeight: '600px',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                />
              </motion.div>

              {/* Right Column: Text Content */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1], delay: 0.1 }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    color: 'var(--color-deep-terracotta)',
                    fontSize: '0.8125rem',
                    fontWeight: 600,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    marginBottom: '1.25rem',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  <span>WHO WE ARE</span>
                </div>

                <h2
                  style={{
                    fontSize: 'clamp(2rem, 4vw, 3.25rem)',
                    color: 'var(--color-charcoal)',
                    lineHeight: 1.15,
                    fontWeight: 600,
                    marginBottom: '2rem'
                  }}
                >
                  Established with a clear ambition.
                </h2>

                <div style={{ fontSize: '1.0625rem', color: 'var(--color-graphite)', display: 'flex', flexDirection: 'column', gap: '1.5rem', lineHeight: 1.75 }}>
                  <p>
                    Advithiya was established with a clear ambition: to create residential and commercial developments that bring together design, functionality, responsible development and dependable execution.
                  </p>

                  <p>
                    Our multidisciplinary leadership brings experience across project management, construction, procurement, land, legal, marketing and operations.
                  </p>

                  <p>
                    We believe good development starts with understanding how people live. Design, functionality, quality and long-term value all have a role to play in creating places that people can genuinely call home.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 03. LEADERSHIP */}
        <section className="section-padding" style={{ backgroundColor: 'var(--color-light-sand)' }}>
          <div className="container">
            <div style={{ maxWidth: '720px', margin: '0 auto 3.5rem auto', textAlign: 'center' }}>
              <span className="section-tag">Leadership</span>
              <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)', marginBottom: '0.75rem' }}>
                Experience that shapes every decision.
              </h2>
              <p style={{ color: 'var(--color-graphite)', fontSize: '1.0625rem' }}>
                More than 30 years of leadership experience shaping developments from vision to delivery.
              </p>
            </div>

            {/* Static Card - Srinivas Raju Only (Enlarged Footprint) */}
            <div style={{ maxWidth: '1180px', margin: '0 auto' }}>
              <div
                className="leader-static-card"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'minmax(380px, 460px) 1fr',
                  backgroundColor: 'var(--color-white)',
                  borderRadius: '28px',
                  overflow: 'hidden',
                  boxShadow: '0 16px 48px rgba(32, 33, 34, 0.08)',
                  border: '1px solid rgba(32, 33, 34, 0.08)'
                }}
              >
                {/* Image Container */}
                <div
                  className="leader-image-wrapper"
                  style={{
                    backgroundColor: 'var(--color-sand)',
                    position: 'relative',
                    minHeight: '480px'
                  }}
                >
                  <img
                    src={editorialLeadershipData[0].image}
                    alt={editorialLeadershipData[0].name}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                      display: 'block'
                    }}
                  />
                </div>

                {/* Content Container */}
                <div style={{ padding: '3.5rem 3.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                  <h3
                    style={{
                      fontSize: 'clamp(2rem, 3.5vw, 2.65rem)',
                      color: 'var(--color-charcoal)',
                      fontWeight: 600,
                      marginBottom: '0.35rem',
                      fontFamily: 'var(--font-heading)'
                    }}
                  >
                    {editorialLeadershipData[0].name}
                  </h3>

                  <p style={{ fontSize: '1.0625rem', color: 'var(--color-graphite)', fontWeight: 500, marginBottom: '1.5rem' }}>
                    {editorialLeadershipData[0].title}
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem', color: 'var(--color-graphite)', fontSize: '1.0625rem', lineHeight: 1.8 }}>
                    <p style={{ margin: 0 }}>
                      With over three decades of foundational experience across real estate procurement, project delivery and operations, Srinivas Raju brings deep industry knowledge and an unyielding focus on execution to Advithiya.
                    </p>
                    <p style={{ margin: 0 }}>
                      His approach combines practical decision-making with an emphasis on construction standards, accountability and long-term value. Having navigated complex urban developments across Bangalore, he ensures that every project balances architectural intelligence with everyday functionality.
                    </p>
                    <p style={{ margin: 0 }}>
                      Under his direction, Advithiya upholds an uncompromising standard of transparency—ensuring verified milestones, clear documentation, and considered spaces built to endure.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05. OUR COMMITMENT */}
        <section className="section-padding" style={{ backgroundColor: 'var(--color-light-sand)', borderTop: '1px solid rgba(32, 33, 34, 0.08)' }}>
          <div className="container" style={{ maxWidth: '840px', textAlign: 'center' }}>
            <span className="section-tag">Our Commitment</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)', marginBottom: '1rem' }}>
              Designed with care. Developed responsibly.
            </h2>
            <p style={{ fontSize: '1.0625rem', color: 'var(--color-graphite)', lineHeight: 1.75, marginBottom: '2.5rem' }}>
              We aim to bring responsible practices and clear communication into the way we develop and engage with our customers.
            </p>

            <button
              className="btn btn-outline-dark"
              onClick={() => {
                if (setActivePage) setActivePage('standards');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>Explore the Advithiya Promise</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

        {/* 06. WORK WITH US */}
        <section className="section-padding" style={{ backgroundColor: 'var(--color-white)', borderTop: '1px solid rgba(32, 33, 34, 0.08)' }}>
          <div className="container" style={{ maxWidth: '840px', textAlign: 'center' }}>
            <span className="section-tag">Work With Us</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)', marginBottom: '1rem' }}>
              Interested in working with us?
            </h2>
            <p style={{ fontSize: '1.0625rem', color: 'var(--color-graphite)', lineHeight: 1.75, marginBottom: '2.5rem' }}>
              Explore our careers page, or drop us an email at{' '}
              <a href={`mailto:${company.email}?subject=Careers%20at%20Advithiya`} style={{ color: 'var(--color-deep-terracotta)', fontWeight: 500 }}>
                {company.email}
              </a>
              .
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
              <button className="btn btn-orange" onClick={() => setActivePage('careers')}>
                <span>Explore Careers</span>
                <ArrowRight size={16} />
              </button>
              <a className="btn btn-outline-dark" href={`mailto:${company.email}?subject=Careers%20at%20Advithiya`}>
                <Mail size={16} />
                <span>Email Us</span>
              </a>
            </div>
          </div>
        </section>

        {/* 07. CLOSING */}
        <section style={{ backgroundColor: 'var(--color-sand)', color: 'var(--color-charcoal)', padding: '5rem 0' }}>
          <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
            <span className="section-tag">Explore Advithiya</span>
            <h2 style={{ color: 'var(--color-terracotta)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', marginBottom: '1rem' }}>
              Crafting possibilities for better urban living.
            </h2>
            <p style={{ color: 'var(--color-graphite)', fontSize: '1.0625rem', marginBottom: '2.5rem' }}>
              Explore the developments taking shape with Advithiya.
            </p>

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
      {profileModal}
    </>
  );
};

export default AboutPage;
