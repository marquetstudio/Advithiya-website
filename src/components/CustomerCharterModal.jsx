import React from 'react';
import { X, ShieldCheck } from 'lucide-react';
import { useCMS } from '../context/CMSContext';

export const CustomerCharterModal = ({ isOpen, onClose }) => {
  const { charter } = useCMS();

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '680px',
          backgroundColor: 'var(--color-white)',
          color: 'var(--color-charcoal)',
          padding: '3rem 2.5rem',
          position: 'relative',
          borderRadius: '12px',
          boxShadow: '0 25px 50px rgba(0, 0, 0, 0.3)'
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '1.25rem',
            right: '1.25rem',
            background: 'rgba(32, 33, 34, 0.08)',
            border: 'none',
            color: 'var(--color-charcoal)',
            borderRadius: '50%',
            width: '36px',
            height: '36px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <ShieldCheck size={28} style={{ color: 'var(--color-graphite)' }} />
          <span className="section-tag" style={{ margin: 0 }}>Trust By Design</span>
        </div>

        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--color-charcoal)' }}>The Advithiya customer charter</h2>
        <p style={{ color: 'var(--color-graphite)', marginBottom: '2rem', fontSize: '0.95rem' }}>
          Our five non-negotiable promises to every homebuyer and landowner before, during, and after development.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {charter.map((promise, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                gap: '1.25rem',
                padding: '1.25rem',
                backgroundColor: 'rgba(32, 33, 34, 0.03)',
                borderRadius: '8px',
                borderLeft: '4px solid var(--color-terracotta)'
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 600,
                  fontSize: '1.5rem',
                  color: 'var(--color-deep-terracotta)',
                  lineHeight: 1
                }}
              >
                0{index + 1}
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--color-charcoal)', marginBottom: '0.35rem' }}>{promise.title}</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-graphite)', margin: 0 }}>{promise.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '2.25rem', textAlign: 'center' }}>
          <button className="btn btn-primary" onClick={onClose}>
            Acknowledge & Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerCharterModal;
