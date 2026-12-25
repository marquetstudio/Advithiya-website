import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useCMS } from '../context/CMSContext';
import { MapPin, Phone, Mail, Clock, Send, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';
import { assetPath } from '../utils/assetPath';

export const ContactPage = ({ setActivePage }) => {
  const { company, projects } = useCMS();
  const [formSubmitted, setFormSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    enquiryType: 'Project Enquiry',
    projectOfInterest: 'Advithiya Codename Prosperity',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    toast.success(`Enquiry submitted successfully!`, {
      description: 'A project advisor will contact you during business hours.'
    });
  };

  return (
    <div className="contact-page animate-fade-in" style={{ paddingTop: '5rem' }}>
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
          animate={{ scale: 1, opacity: 0.28 }}
          transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: `url("${assetPath('images/hero image.webp')}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.7)',
            zIndex: 0
          }}
        />

        <div className="container" style={{ maxWidth: '880px', textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <span className="section-tag section-tag-glass">Contact Us</span>
          <h1 style={{ color: 'var(--color-white)', fontSize: 'clamp(2.5rem, 5.5vw, 4.5rem)', marginBottom: '1.25rem' }}>
            Let's start a conversation.
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.88)', fontWeight: 400, lineHeight: 1.6 }}>
            Whether you're exploring a project, looking for more information or interested in working with Advithiya, we're here to help.
          </p>
        </div>
      </section>

      {/* 02. GET IN TOUCH & 04. CORPORATE OFFICE */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-white)', paddingTop: '5.5rem', paddingBottom: '5.5rem' }}>
        <div className="container">
          <div className="editorial-grid" style={{ alignItems: 'start' }}>
            {/* 02. GET IN TOUCH FORM */}
            <div style={{ backgroundColor: 'var(--color-light-sand)', padding: '2.5rem', borderRadius: '8px', border: '1px solid rgba(32, 33, 34, 0.08)' }}>
              <span className="section-tag">Get in Touch</span>
              <h2 style={{ fontSize: '1.85rem', color: 'var(--color-charcoal)', marginBottom: '0.5rem' }}>
                Tell us a little about what you need.
              </h2>
              <p style={{ color: 'var(--color-graphite)', fontSize: '0.9rem', marginBottom: '2rem' }}>
                A project advisor will contact you during business hours.
              </p>

              {formSubmitted ? (
                <div style={{ textAlign: 'center', padding: '2rem 0' }}>
                  <CheckCircle2 size={54} style={{ color: 'var(--color-terracotta)', margin: '0 auto 1rem auto' }} />
                  <h3 style={{ color: 'var(--color-charcoal)' }}>Thank you</h3>
                  <p style={{ color: 'var(--color-graphite)' }}>
                    Your enquiry has been received. A project advisor will contact you during business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--color-charcoal)', fontWeight: 500, fontSize: '0.9rem' }}>
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: '1px solid rgba(32, 33, 34, 0.15)', backgroundColor: 'var(--color-white)' }}
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--color-charcoal)', fontWeight: 500, fontSize: '0.9rem' }}>
                        Phone *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Enter your phone number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: '1px solid rgba(32, 33, 34, 0.15)', backgroundColor: 'var(--color-white)' }}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--color-charcoal)', fontWeight: 500, fontSize: '0.9rem' }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: '1px solid rgba(32, 33, 34, 0.15)', backgroundColor: 'var(--color-white)' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--color-charcoal)', fontWeight: 500, fontSize: '0.9rem' }}>
                        Enquiry Type
                      </label>
                      <select
                        value={formData.enquiryType}
                        onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                        className="form-select"
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', backgroundColor: 'var(--color-white)', borderColor: 'rgba(32, 33, 34, 0.15)' }}
                      >
                        <option value="Project Enquiry">Project Enquiry</option>
                        <option value="Schedule a Site Visit">Schedule a Site Visit</option>
                        <option value="Request Project Details">Request Project Details</option>
                        <option value="Land Partnership">Land Partnership</option>
                        <option value="Channel Partnership">Channel Partnership</option>
                        <option value="Vendor / Consultant">Vendor / Consultant</option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--color-charcoal)', fontWeight: 500, fontSize: '0.9rem' }}>
                        Project of Interest
                      </label>
                      <select
                        value={formData.projectOfInterest}
                        onChange={(e) => setFormData({ ...formData, projectOfInterest: e.target.value })}
                        className="form-select"
                        style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', backgroundColor: 'var(--color-white)', borderColor: 'rgba(32, 33, 34, 0.15)' }}
                      >
                        <option value="Advithiya Codename Prosperity">Advithiya Codename Prosperity (Upcoming)</option>
                        <option value="Advithiya Urban Chalet">Advithiya Urban Chalet (Ongoing)</option>
                        <option value="Advithiya RR Nagar">Advithiya RR Nagar (Launching Soon)</option>
                        <option value="All / General">General</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: 'block', marginBottom: '0.4rem', color: 'var(--color-charcoal)', fontWeight: 500, fontSize: '0.9rem' }}>
                      Message
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us more about your query..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      style={{ width: '100%', padding: '0.85rem', borderRadius: '4px', border: '1px solid rgba(32, 33, 34, 0.15)', backgroundColor: 'var(--color-white)', resize: 'vertical' }}
                    />
                  </div>

                  <button type="submit" className="btn btn-orange" style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}>
                    <span>Submit Enquiry</span>
                    <Send size={16} />
                  </button>

                  <div style={{ fontSize: '0.8rem', color: 'var(--color-graphite)', textAlign: 'center' }}>
                    A project advisor will contact you during business hours.
                  </div>
                </form>
              )}
            </div>

            {/* 04. CORPORATE OFFICE */}
            <div>
              <span className="section-tag">Corporate Office</span>
              <h2 style={{ fontSize: '1.85rem', color: 'var(--color-charcoal)', marginBottom: '1.5rem' }}>
                {company.corporateName || "Advithiya Developers"}
              </h2>

              <motion.div
                whileHover={{ y: -4 }}
                style={{
                  backgroundColor: 'var(--color-charcoal)',
                  color: 'var(--color-white)',
                  padding: '2.5rem',
                  borderRadius: '8px',
                  boxShadow: '0 20px 40px rgba(32, 33, 34, 0.15)',
                  marginBottom: '2rem'
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontSize: '1rem' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <MapPin size={22} style={{ color: 'var(--color-sand)', flexShrink: 0, marginTop: '2px' }} />
                    <span style={{ color: 'rgba(255,255,255,0.9)', lineHeight: 1.6 }}>
                      {company.address}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Phone size={20} style={{ color: 'var(--color-sand)', flexShrink: 0 }} />
                    <a href={`tel:${company.phone}`} style={{ color: 'var(--color-white)', textDecoration: 'none', fontWeight: 500 }}>
                      Phone: {company.phone}
                    </a>
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <Mail size={20} style={{ color: 'var(--color-sand)', flexShrink: 0 }} />
                    <a href={`mailto:${company.email}`} style={{ color: 'var(--color-white)', textDecoration: 'none' }}>
                      Email: {company.email}
                    </a>
                  </div>
                </div>
              </motion.div>

              {/* 06. GRIEVANCE & CUSTOMER SUPPORT */}
              <div
                style={{
                  backgroundColor: 'var(--color-light-sand)',
                  padding: '2rem',
                  borderRadius: '8px',
                  borderLeft: '4px solid var(--color-terracotta)',
                  border: '1px solid rgba(32, 33, 34, 0.08)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-charcoal)', fontWeight: 500, fontSize: '1.0625rem', marginBottom: '0.5rem' }}>
                  <ShieldCheck size={20} style={{ color: 'var(--color-graphite)' }} />
                  <span>Grievance & Customer Support</span>
                </div>
                <h4 style={{ fontSize: '1rem', color: 'var(--color-charcoal)', margin: '0.5rem 0' }}>
                  Need assistance with an existing enquiry or concern?
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-graphite)', lineHeight: 1.6, margin: '0 0 0.75rem 0' }}>
                  For customer questions, complaints or escalation, please contact our team through the appropriate channel.
                </p>
                <div style={{ fontSize: '0.85rem', color: 'var(--color-charcoal)', fontWeight: 500 }}>
                  Customer Support: <span style={{ color: 'var(--color-graphite)' }}>Reach out to <a href={`mailto:${company.email}`} style={{ color: 'var(--color-deep-terracotta)' }}>{company.email}</a></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 05. FIND US (MAP EMBED) */}
      <section className="section-padding" style={{ backgroundColor: 'var(--color-light-sand)' }}>
        <div className="container" style={{ maxWidth: '960px' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-tag">Find Us</span>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)', color: 'var(--color-charcoal)' }}>
              Visit our office.
            </h2>
            <p style={{ color: 'var(--color-graphite)', fontSize: '1rem' }}>
              RC Heights, No. 5, 3rd Floor, 4th Cross, New BEL Road, RMV 2nd Stage, Bangalore - 560094
            </p>
          </div>

          <div style={{ width: '100%', height: '360px', borderRadius: '8px', overflow: 'hidden', border: '1px solid rgba(32, 33, 34, 0.12)', boxShadow: '0 10px 25px rgba(32, 33, 34, 0.06)' }}>
            <iframe
              title="Advithiya Developers Office Location"
              src="https://maps.google.com/maps?q=Advithiya+Developers,+RC+Heights,+No.5,+3rd+Floor,+4th+cross,+New+BEL+road,+RMV+2nd+stage,+Bengaluru,+Karnataka+560094&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* 07. CLOSING CTA */}
      <section className="on-dark" style={{ backgroundColor: 'var(--color-charcoal)', color: 'var(--color-white)', padding: '5rem 0' }}>
        <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
          <h2 style={{ color: 'var(--color-white)', fontSize: 'clamp(2rem, 4vw, 3.25rem)', marginBottom: '1rem' }}>
            Looking for a project?
          </h2>
          <p style={{ color: 'rgba(255, 255, 255, 0.85)', fontSize: '1.0625rem', marginBottom: '2.5rem' }}>
            Explore our current developments and find the one that's right for you.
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
  );
};

export default ContactPage;
