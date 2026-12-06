import React, { useState } from 'react';
import { Terminal, Shield, ArrowRight, Play, Server, RefreshCw, Eye, AlertCircle, CheckCircle2, Box } from 'lucide-react';
import { mansionProject } from '../data/projects';

export default function FeaturedMansion({ onOpenModal }) {
  const [activeLogTab, setActiveLogTab] = useState("all");

  const filteredLogs = activeLogTab === "all"
    ? mansionProject.sanitizedLogs
    : mansionProject.sanitizedLogs.filter(l => l.level.toLowerCase() === activeLogTab);

  return (
    <section id="mansion" style={{ padding: '5rem 0' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
          <div>
            <div className="section-tag">
              <Terminal size={14} />
              <span>04. Main Engineering Showcase</span>
            </div>
            <h2 className="section-title" style={{ marginBottom: '0.25rem' }}>
              {mansionProject.title}
            </h2>
            <p style={{ color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', fontSize: '1rem', fontWeight: 600 }}>
              &gt; {mansionProject.summary}
            </p>
          </div>
          <button onClick={onOpenModal} className="btn btn-primary">
            <span>Architecture Deep Dive</span>
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Tech Stack Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
          {mansionProject.technologies.map((t, idx) => (
            <span key={idx} className="badge badge-emerald font-mono" style={{ fontSize: '0.75rem', textTransform: 'none' }}>
              {t}
            </span>
          ))}
        </div>

        {/* Metrics Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '2.5rem' }}>
          {mansionProject.metrics.map((m, idx) => (
            <div key={idx} className="card" style={{ padding: '1.25rem' }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {m.label}
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', marginBottom: '0.2rem' }}>
                {m.value}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {m.note}
              </div>
            </div>
          ))}
        </div>

        {/* Two-Column Showcase: Architecture Diagram + Interactive Terminal Diagnostics */}
        <div className="grid-2" style={{ alignItems: 'stretch' }}>
          {/* Architecture Pipeline Flow */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Server size={18} style={{ color: 'var(--accent-cyan)' }} />
                <span>Containerized Flow Architecture</span>
              </h3>
              <span className="badge badge-cyan font-mono" style={{ fontSize: '0.65rem' }}>SRS Sec 9.3</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {mansionProject.architectureSteps.map((step, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  padding: '0.75rem 1rem',
                  backgroundColor: 'var(--bg-primary)',
                  borderRadius: '0.5rem',
                  border: '1px solid var(--border-color)',
                  position: 'relative'
                }}>
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    border: '1px solid var(--accent-emerald)',
                    color: 'var(--accent-emerald)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-mono)',
                    flexShrink: 0
                  }}>
                    {idx + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>
                        {step.name}
                      </span>
                      <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                        [{step.role}]
                      </span>
                    </div>
                    <span style={{ fontSize: '0.775rem', color: 'var(--text-secondary)' }}>
                      {step.desc}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 'auto',
              padding: '0.75rem 1rem',
              backgroundColor: 'rgba(16, 185, 129, 0.05)',
              border: '1px dashed var(--accent-emerald)',
              borderRadius: '0.5rem',
              fontSize: '0.8rem',
              color: 'var(--text-secondary)'
            }}>
              <strong style={{ color: 'var(--accent-emerald)' }}>Production Insight:</strong> In Linux containers without hardware GPU, Xvfb creates an in-memory virtual screen so Chromium renders real layout calculations and CSS grids, defeating headless bot traps.
            </div>
          </div>

          {/* Interactive Terminal Diagnostic Logs */}
          <div className="terminal-window" style={{ display: 'flex', flexDirection: 'column' }}>
            <div className="terminal-header">
              <div className="terminal-dots">
                <span className="terminal-dot dot-red"></span>
                <span className="terminal-dot dot-yellow"></span>
                <span className="terminal-dot dot-green"></span>
              </div>
              <span className="font-mono">mansion-worker-01:/var/log/automation.log</span>
              <span className="badge badge-emerald" style={{ fontSize: '0.65rem' }}>Live Simulation</span>
            </div>

            {/* Log filter tabs */}
            <div style={{
              display: 'flex',
              gap: '0.5rem',
              padding: '0.5rem 1rem',
              backgroundColor: 'var(--terminal-bar)',
              borderBottom: '1px solid rgba(255,255,255,0.06)'
            }}>
              {["all", "poll", "success", "lifecycle"].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveLogTab(tab)}
                  style={{
                    background: activeLogTab === tab ? 'rgba(255,255,255,0.1)' : 'transparent',
                    color: activeLogTab === tab ? '#10b981' : '#94a3b8',
                    border: 'none',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '4px',
                    fontSize: '0.75rem',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer',
                    textTransform: 'uppercase'
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="terminal-body" style={{ flex: 1 }}>
              {filteredLogs.map((log, idx) => (
                <div key={idx} style={{ marginBottom: '0.4rem', display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
                  <span style={{ color: '#64748b', flexShrink: 0 }}>{log.time}</span>
                  <span style={{
                    color: log.level === 'SUCCESS' ? '#10b981' : log.level === 'POLL' ? '#38bdf8' : log.level === 'LIFECYCLE' ? '#f59e0b' : '#94a3b8',
                    fontWeight: 600,
                    minWidth: '70px',
                    flexShrink: 0
                  }}>
                    [{log.level}]
                  </span>
                  <span style={{ color: '#f1f5f9', wordBreak: 'break-word' }}>
                    {log.text}
                  </span>
                </div>
              ))}
              <div style={{ color: '#10b981', marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="pulse-dot"></span>
                <span>Active 5-second polling loop running...</span>
              </div>
            </div>

            <div style={{ padding: '0.75rem 1rem', backgroundColor: 'var(--terminal-bar)', borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>
                Sanitized Production Feed &bull; Zero secrets exposed
              </span>
              <button onClick={onOpenModal} className="btn btn-outline-emerald" style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem' }}>
                Full Diagnostics Breakdown
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
