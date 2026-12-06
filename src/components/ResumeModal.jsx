import React from 'react';
import { X, Download, Printer, ExternalLink, Mail, MapPin, Briefcase } from 'lucide-react';
import { profileData } from '../data/profile';
import { experienceData } from '../data/experience';

export default function ResumeModal({ isOpen, profilePhoto, onClose }) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '850px' }} onClick={(e) => e.stopPropagation()}>
        {/* Modal Top Action Bar */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '1rem 1.5rem',
          borderBottom: '1px solid var(--border-color)',
          backgroundColor: 'var(--bg-secondary)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="badge badge-emerald font-mono">Curriculum Vitae</span>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              Cibin_Paulraj_Roselet_DevOps_Resume
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button onClick={handlePrint} className="btn btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.8rem' }}>
              <Printer size={16} />
              <span>Print</span>
            </button>
            <button onClick={onClose} className="btn btn-secondary" style={{ padding: '0.4rem', borderRadius: '50%' }}>
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Printable Resume Document View */}
        <div style={{
          padding: '2.5rem',
          backgroundColor: '#ffffff',
          color: '#1e293b',
          lineHeight: 1.5,
          fontFamily: 'Inter, sans-serif'
        }}>
          {/* Header */}
          <div style={{
            borderBottom: '2px solid #0f172a',
            paddingBottom: '1rem',
            marginBottom: '1.25rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1.5rem'
          }}>
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '-0.02em', margin: 0 }}>
                {profileData.name}
              </h1>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, color: '#059669', marginTop: '0.2rem', marginBottom: '0.5rem' }}>
                {profileData.role}
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.85rem', color: '#475569' }}>
                <span>Phone: {profileData.contact.phone}</span>
                <span>Email: {profileData.contact.email}</span>
                <span>Location: {profileData.contact.location}</span>
                <span>GitHub: github.com/cibinpaulraj</span>
              </div>
            </div>

            {profilePhoto && (
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '2px solid #059669',
                flexShrink: 0
              }}>
                <img
                  src={profilePhoto}
                  alt={profileData.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            )}
          </div>

          {/* Professional Summary */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem', color: '#0f172a', marginBottom: '0.5rem' }}>
              Professional Summary
            </h2>
            <p style={{ fontSize: '0.875rem', color: '#334155' }}>
              Results-driven DevOps and IT Infrastructure professional with <strong>7+ years</strong> of extensive experience administering mission-critical systems across enterprise, oil & gas, and BPO sectors. Specializing in cloud infrastructure (AWS), continuous integration & delivery (Jenkins), containerization (Docker, Kubernetes), infrastructure as code (Terraform), and resilient automation. Proven track record of architecting automated browser workflows and maintaining 99.4%+ production SLAs.
            </p>
          </div>

          {/* Core Technical Proficiencies */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem', color: '#0f172a', marginBottom: '0.5rem' }}>
              Core Technical Skills
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.5rem', fontSize: '0.85rem' }}>
              <div><strong>CI/CD & Scripting:</strong> Jenkins, Bash, Shell Scripting, Git, GitHub</div>
              <div><strong>Containers & Orchestration:</strong> Docker, Docker Compose, Kubernetes</div>
              <div><strong>Infrastructure as Code:</strong> Terraform, Ansible</div>
              <div><strong>Cloud Infrastructure:</strong> AWS (EC2, S3, IAM, VPC, DynamoDB)</div>
              <div><strong>Operating Systems:</strong> Linux (Ubuntu, CentOS), Windows Server</div>
              <div><strong>Enterprise & Security:</strong> Active Directory, Okta, MFA, SSO, VPN, TCP/IP, DNS, Jira</div>
            </div>
          </div>

          {/* Work Experience */}
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem', color: '#0f172a', marginBottom: '0.75rem' }}>
              Professional Experience
            </h2>

            {experienceData.map((exp, idx) => (
              <div key={idx} style={{ marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.925rem', color: '#0f172a' }}>
                    {exp.role} &mdash; <span style={{ color: '#059669' }}>{exp.company}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#64748b', fontWeight: 600 }}>
                    {exp.period} | {exp.location}
                  </div>
                </div>
                <ul style={{ paddingLeft: '1.2rem', marginTop: '0.3rem', fontSize: '0.825rem', color: '#334155' }}>
                  {exp.highlights.slice(0, 3).map((h, hIdx) => (
                    <li key={hIdx} style={{ marginBottom: '0.2rem' }}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Featured Project */}
          <div style={{ marginBottom: '1rem' }}>
            <h2 style={{ fontSize: '1rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem', color: '#0f172a', marginBottom: '0.5rem' }}>
              Key Engineering Project: Mansion Automation
            </h2>
            <p style={{ fontSize: '0.825rem', color: '#334155', margin: 0 }}>
              <strong>Technologies:</strong> Node.js, Selenium WebDriver, Chromium, Docker, Linux, Xvfb, Bash.<br />
              Architected a 24/7 containerized order-monitoring bot featuring 5-second polling, automated session recovery, and 20-minute memory recycling. Integrated Xvfb virtual framebuffer for reliable DOM rendering in headless Linux environments.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
