import React from 'react';
import { ShieldCheck, Cpu, RefreshCw, Activity, Layers, Terminal } from 'lucide-react';
import { profileData } from '../data/profile';

export default function About() {
  const iconMap = [
    <Cpu size={22} className="highlight" style={{ color: 'var(--accent-emerald)' }} />,
    <RefreshCw size={22} className="highlight" style={{ color: 'var(--accent-cyan)' }} />,
    <ShieldCheck size={22} className="highlight" style={{ color: 'var(--accent-blue)' }} />,
    <Activity size={22} className="highlight" style={{ color: 'var(--accent-purple)' }} />
  ];

  return (
    <section id="about" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <div className="section-tag">
          <Terminal size={14} />
          <span>01. Engineering Profile</span>
        </div>
        <h2 className="section-title">About Cibin</h2>
        <p className="section-subtitle">
          Bridging resilient enterprise systems administration with modern DevOps automation.
        </p>

        <div className="grid-2" style={{ alignItems: 'start', marginBottom: '3rem' }}>
          {/* Narrative Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '1.025rem', color: 'var(--text-secondary)' }}>
            <p>
              {profileData.about.summary}
            </p>
            <p>
              {profileData.about.transition}
            </p>
            <div style={{
              backgroundColor: 'var(--bg-card)',
              borderLeft: '4px solid var(--accent-emerald)',
              padding: '1rem 1.25rem',
              borderRadius: '0 0.5rem 0.5rem 0',
              fontStyle: 'italic',
              color: 'var(--text-primary)'
            }}>
              "The portfolio should demonstrate engineering skills without becoming part of production infrastructure — security, clarity, and fault-tolerance first."
            </div>
          </div>

          {/* Quick Pillars Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {profileData.about.philosophy.map((item, idx) => (
              <div key={idx} className="card" style={{ padding: '1.25rem' }}>
                <div style={{ marginBottom: '0.75rem' }}>
                  {iconMap[idx % iconMap.length]}
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
