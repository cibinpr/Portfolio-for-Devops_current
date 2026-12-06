import React, { useState } from 'react';
import { X, ShieldCheck, RefreshCw, Activity, Terminal, AlertTriangle, Layers, Cpu, Server } from 'lucide-react';
import { mansionProject } from '../data/projects';

export default function MansionModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState("architecture");

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-secondary)'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <span className="badge badge-emerald font-mono">Case Study</span>
              <span className="badge badge-cyan font-mono">SRS v1.1 Compliant</span>
            </div>
            <h3 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Mansion Automation Architecture Deep Dive
            </h3>
          </div>
          <button
            onClick={onClose}
            className="btn btn-secondary"
            style={{ padding: '0.4rem', borderRadius: '50%' }}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Navigation Tabs */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-primary)',
          overflowX: 'auto'
        }}>
          {[
            { id: 'architecture', label: 'Architecture & Flow', icon: <Server size={16} /> },
            { id: 'reliability', label: 'Reliability & Session Recovery', icon: <RefreshCw size={16} /> },
            { id: 'diagnostics', label: 'Troubleshooting & DOM Inspection', icon: <Activity size={16} /> },
            { id: 'security', label: 'Security & Sanitization', icon: <ShieldCheck size={16} /> }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.85rem 1.25rem',
                background: activeTab === tab.id ? 'var(--bg-secondary)' : 'transparent',
                color: activeTab === tab.id ? 'var(--accent-emerald)' : 'var(--text-secondary)',
                border: 'none',
                borderBottom: activeTab === tab.id ? '2px solid var(--accent-emerald)' : '2px solid transparent',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                whiteSpace: 'nowrap'
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Modal Body Content */}
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {activeTab === 'architecture' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  Multi-Tier Containerized Execution Environment
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  The Mansion bot is packaged as a high-density Linux container that runs an in-memory X-Server (Xvfb) alongside Google Chromium and a Node.js controller process.
                </p>
              </div>

              <div className="card" style={{ backgroundColor: 'var(--bg-primary)', padding: '1.25rem' }}>
                <h5 style={{ fontSize: '0.9rem', color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', marginBottom: '0.75rem' }}>
                  DOCKER CONTAINER INTERNALS
                </h5>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', fontSize: '0.85rem' }}>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>Base Image:</strong>
                    <div style={{ color: 'var(--text-muted)' }}>Ubuntu LTS with headless virtual frame buffer</div>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>Display Engine:</strong>
                    <div style={{ color: 'var(--text-muted)' }}>Xvfb :99 -screen 0 1920x1080x24</div>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>Browser Driver:</strong>
                    <div style={{ color: 'var(--text-muted)' }}>ChromeDriver + Chromium with sandboxing flags</div>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-primary)' }}>Process Supervisor:</strong>
                    <div style={{ color: 'var(--text-muted)' }}>Node.js loop with unhandled rejection interceptors</div>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <h5 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Why Xvfb Instead of Native Headless Mode?
                </h5>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.6 }}>
                  Many enterprise vendor portals employ client-side anti-bot protections that detect Chrome's <code>--headless</code> flag via navigator properties, canvas fingerprints, and WebGL rendering dimensions. Running a full non-headless browser inside an Xvfb virtual framebuffer allows the browser to render with authentic dimensions, GPU-emulated contexts, and accurate DOM layout geometries.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'reliability' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  Continuous Uptime & Resilient Failover Mechanisms
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Automations in production break when sessions timeout or memory leaks accumulate. Mansion is engineered with proactive self-healing strategies:
                </p>
              </div>

              <div className="grid-2">
                <div className="card" style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-emerald)', fontWeight: 700, marginBottom: '0.5rem' }}>
                    <RefreshCw size={18} />
                    <span>20-Minute Session Recycling</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Chromium instances in continuous DOM-polling environments accumulate JavaScript heap memory and V8 cache bloat. Every 20 minutes, the bot checkpoints pending orders, flushes session state, and cleanly restarts the browser instance in under 3 seconds.
                  </p>
                </div>

                <div className="card" style={{ padding: '1.25rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-cyan)', fontWeight: 700, marginBottom: '0.5rem' }}>
                    <ShieldCheck size={18} />
                    <span>Autonomous Re-Authentication</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    When server-side sessions expire, vendor portals redirect queries to the login URL. Mansion hooks into URL mutation events. Upon detecting redirect patterns, it immediately halts polling, executes re-login, verifies the session cookie, and resumes polling seamlessly.
                  </p>
                </div>
              </div>

              <div className="card" style={{ padding: '1.25rem', backgroundColor: 'var(--bg-primary)' }}>
                <h5 style={{ fontSize: '0.9rem', color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', marginBottom: '0.5rem' }}>
                  FAILURE RECOVERY TIMELINE
                </h5>
                <ol style={{ paddingLeft: '1.25rem', fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  <li><strong>Transient Network Glitch:</strong> Exponential backoff retry (1s, 2s, 4s) before logging critical alerts.</li>
                  <li><strong>Stale Element Reference:</strong> DOM query retry with fresh driver references.</li>
                  <li><strong>Session Invalidation:</strong> Graceful auth renewal with secure credential injection from environment variables.</li>
                </ol>
              </div>
            </div>
          )}

          {activeTab === 'diagnostics' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  Deep Production Troubleshooting Pipeline
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  A cornerstone of Cibin's engineering approach: <em>"An HTML table existing on a page does not mean that order records have successfully rendered."</em>
                </p>
              </div>

              <div className="card" style={{ borderLeft: '4px solid var(--accent-amber)', padding: '1rem 1.25rem' }}>
                <h5 style={{ color: 'var(--accent-amber)', fontSize: '0.95rem', fontWeight: 700, marginBottom: '0.4rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <AlertTriangle size={16} />
                  <span>The False-Positive DOM Trap</span>
                </h5>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  Many single-page applications render a static skeleton <code>&lt;table&gt;</code> immediately, while asynchronous fetch calls load rows into the tbody. Basic Selenium scripts that test only for table existence falsely report successful rendering when the table is empty. Mansion verifies row count, spinner disappearance, and cell data integrity before accepting state.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                {[
                  { title: "Current URL Inspection", desc: "Verifies browser route matches expected order workspace, detecting stealth redirects." },
                  { title: "HTML & DOM Snapshots", desc: "Automatically captures sanitized DOM trees on error for rapid triage." },
                  { title: "Browser Console Logs", desc: "Extracts client-side JavaScript errors and failed fetch/XHR network requests." },
                  { title: "Resource Diagnostics", desc: "Tracks container memory consumption, CPU utilization, and open driver handles." }
                ].map((item, idx) => (
                  <div key={idx} className="card" style={{ padding: '1rem' }}>
                    <h6 style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
                      {item.title}
                    </h6>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'security' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  Strict Security-First Compliance (SRS Section 10 & 20)
                </h4>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  Public portfolios must never bridge into production infrastructure. Mansion is demonstrated purely through architectural blueprints and sanitized diagnostics:
                </p>
              </div>

              <div className="card" style={{ backgroundColor: 'var(--bg-primary)', padding: '1.25rem' }}>
                <h5 style={{ color: 'var(--accent-emerald)', fontSize: '0.9rem', fontFamily: 'var(--font-mono)', marginBottom: '0.75rem' }}>
                  SANATIZATION AUDIT CHECKLIST
                </h5>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.875rem' }}>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <ShieldCheck size={16} style={{ color: 'var(--accent-emerald)' }} />
                    <span><strong>Zero Hardcoded Credentials:</strong> All authentication tokens are fed via vault/environment variables at runtime.</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <ShieldCheck size={16} style={{ color: 'var(--accent-emerald)' }} />
                    <span><strong>Redacted Customer Data:</strong> Order identifiers and portal URLs are masked (e.g. <code>ORD-***-942</code>).</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <ShieldCheck size={16} style={{ color: 'var(--accent-emerald)' }} />
                    <span><strong>Private Network Isolation:</strong> Private IPs and internal subnets are excluded from repository artifacts.</span>
                  </li>
                  <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
                    <ShieldCheck size={16} style={{ color: 'var(--accent-emerald)' }} />
                    <span><strong>Strict .gitignore Guardrails:</strong> Automatic rejection of <code>.env</code>, certificates, session cookies, and logs.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '1rem 1.5rem',
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'flex-end',
          backgroundColor: 'var(--bg-secondary)'
        }}>
          <button onClick={onClose} className="btn btn-primary">
            Close Deep Dive
          </button>
        </div>
      </div>
    </div>
  );
}
