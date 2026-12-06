import React from 'react';
import { Terminal, Shield, ArrowUp } from 'lucide-react';
import { profileData } from '../data/profile';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer style={{
      borderTop: '1px solid var(--border-color)',
      backgroundColor: 'var(--bg-primary)',
      padding: '3rem 0 2rem 0',
      fontSize: '0.85rem',
      color: 'var(--text-muted)'
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1.5rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-primary)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.35rem' }}>
              <Terminal size={18} style={{ color: 'var(--accent-emerald)' }} />
              <span>{profileData.name}</span>
            </div>
            <p style={{ maxWidth: '400px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              DevOps Engineer &amp; Cloud Infrastructure Specialist. Built with security-first architecture, zero bloat, and modern container standards.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--accent-emerald)' }}>
              <Shield size={16} />
              <span className="font-mono" style={{ fontSize: '0.75rem' }}>SRS v1.1 Compliant</span>
            </div>
            <button
              onClick={scrollToTop}
              className="btn btn-secondary"
              style={{ padding: '0.4rem 0.75rem', fontSize: '0.75rem' }}
              aria-label="Scroll to top"
            >
              <ArrowUp size={14} />
              <span>Top</span>
            </button>
          </div>
        </div>

        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '1.5rem',
          fontSize: '0.775rem'
        }}>
          <div>
            &copy; {new Date().getFullYear()} {profileData.name}. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#about" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>About</a>
            <a href="#skills" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Skills</a>
            <a href="#mansion" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Mansion Bot</a>
            <a href="#projects" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Projects</a>
            <a href="#contact" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
