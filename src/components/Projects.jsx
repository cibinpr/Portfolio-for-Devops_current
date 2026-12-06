import React from 'react';
import { Terminal, Github, ExternalLink, CheckCircle2, Box, Layers, Server, Cloud, Cpu } from 'lucide-react';
import { supportingProjects } from '../data/projects';

export default function Projects() {
  const getProjectIcon = (id) => {
    switch (id) {
      case "spring-boot-cicd": return <Server size={20} style={{ color: 'var(--accent-emerald)' }} />;
      case "aws-s3-automation": return <Cloud size={20} style={{ color: 'var(--accent-cyan)' }} />;
      case "terraform-dynamodb": return <Cpu size={20} style={{ color: 'var(--accent-blue)' }} />;
      case "docker-portfolio": return <Box size={20} style={{ color: 'var(--accent-amber)' }} />;
      default: return <Layers size={20} style={{ color: 'var(--accent-purple)' }} />;
    }
  };

  return (
    <section id="projects" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <div className="section-tag">
          <Terminal size={14} />
          <span>05. Practical Implementations</span>
        </div>
        <h2 className="section-title">DevOps & Cloud Projects</h2>
        <p className="section-subtitle">
          Hands-on automation, containerization, and infrastructure engineering deliverables.
        </p>

        <div className="grid-2" style={{ gap: '1.75rem' }}>
          {supportingProjects.map((p) => (
            <div key={p.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', justifyContent: 'space-between' }}>
              <div>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    {getProjectIcon(p.id)}
                    <span className="badge badge-emerald font-mono" style={{ fontSize: '0.7rem' }}>
                      {p.badge}
                    </span>
                  </div>
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--text-secondary)', transition: 'color 0.2s' }}
                    title="View GitHub Repository"
                    aria-label="GitHub Repository"
                  >
                    <Github size={18} />
                  </a>
                </div>

                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                  {p.title}
                </h3>

                <p style={{ fontSize: '0.925rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem' }}>
                  {p.summary}
                </p>

                {/* Highlights */}
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.25rem' }}>
                  {p.highlights.map((item, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <CheckCircle2 size={14} style={{ color: 'var(--accent-emerald)', marginTop: '0.2rem', flexShrink: 0 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
                {p.technologies.map((t, idx) => (
                  <span key={idx} className="badge font-mono" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)', fontSize: '0.7rem', textTransform: 'none' }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
