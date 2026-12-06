import React from 'react';
import { ArrowDown, Mail, FolderGit2, CheckCircle2, ShieldCheck, Terminal, Server, Cloud } from 'lucide-react';
import { profileData } from '../data/profile';

import ProfileAvatar from './ProfileAvatar';

export default function Hero({ profilePhoto, onUploadPhoto, onRemovePhoto, onOpenResume }) {
  return (
    <section style={{ paddingTop: '5.5rem', paddingBottom: '4.5rem' }}>
      <div className="container">
        {/* Availability & Role Badges */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center', marginBottom: '1.5rem' }}>
          <div className="status-pill">
            <span className="pulse-dot"></span>
            <span>{profileData.status}</span>
          </div>
          <span className="badge badge-cyan font-mono">AWS &bull; Docker &bull; K8s &bull; Terraform &bull; Jenkins</span>
        </div>

        {/* Hero Content with Profile Avatar */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '2.5rem',
          marginBottom: '3.5rem'
        }}>
          {/* Left Text Column */}
          <div style={{ flex: '1 1 500px', maxWidth: '780px' }}>
            <h1 style={{
              fontSize: 'clamp(2.4rem, 5vw, 3.8rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              marginBottom: '1rem'
            }}>
              Hi, I'm <span style={{
                background: 'linear-gradient(135deg, #10b981 0%, #38bdf8 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>{profileData.name}</span>
            </h1>

            <h2 style={{
              fontSize: 'clamp(1.2rem, 2.5vw, 1.7rem)',
              fontWeight: 600,
              color: 'var(--accent-emerald)',
              fontFamily: 'var(--font-mono)',
              marginBottom: '1.5rem'
            }}>
              &gt; {profileData.role}
            </h2>

            <p style={{
              fontSize: '1.125rem',
              lineHeight: 1.7,
              color: 'var(--text-secondary)',
              marginBottom: '2.5rem',
              maxWidth: '680px'
            }}>
              {profileData.tagline}
            </p>

            {/* Action CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
              <a href="#mansion" className="btn btn-primary">
                <FolderGit2 size={18} />
                <span>View Projects</span>
              </a>
              <a href="#contact" className="btn btn-secondary">
                <Mail size={18} />
                <span>Contact Me</span>
              </a>
              <button onClick={onOpenResume} className="btn btn-outline-emerald">
                <span>Download Resume</span>
                <ArrowDown size={16} />
              </button>
            </div>
          </div>

          {/* Right Profile Photo Column */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <ProfileAvatar
              photo={profilePhoto}
              onUpload={onUploadPhoto}
              onRemove={onRemovePhoto}
              size="lg"
              editable={true}
            />
          </div>
        </div>

        {/* Metrics Ribbon */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1.25rem',
          borderTop: '1px solid var(--border-color)',
          paddingTop: '2.5rem'
        }}>
          {profileData.metrics.map((m, idx) => (
            <div key={idx} className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)' }}>
                {m.value}
              </span>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
                {m.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
