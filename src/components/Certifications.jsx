import React from 'react';
import { Terminal, Award, GraduationCap, CheckCircle2, Shield } from 'lucide-react';

export default function Certifications() {
  const certifications = [
    {
      title: "AWS Certified Solutions Architect / Cloud Practitioner Training",
      issuer: "Amazon Web Services / Technical Training",
      focus: "Cloud Architecture, VPC Networking, IAM Least Privilege, S3 & EC2 Security"
    },
    {
      title: "Docker & Kubernetes Containerization Specialist",
      issuer: "DevOps Professional Track",
      focus: "Multi-stage Docker builds, Pod Orchestration, Deployments, Cluster Networking"
    },
    {
      title: "Linux & Bash Systems Administration",
      issuer: "Enterprise Systems Training",
      focus: "Kernel Administration, Bash Scripting, Cron Automation, Systemd & Log Management"
    },
    {
      title: "ITIL & Enterprise Service Management",
      issuer: "Service Management Framework",
      focus: "Incident Management, Change Control, SLA Adherence, RCA Documentation"
    }
  ];

  const education = [
    {
      degree: "Bachelor's Degree in Engineering / Technology",
      field: "Information Technology & Computer Science Systems",
      details: "Comprehensive foundation in computer networks, operating systems, database management, and software engineering."
    }
  ];

  return (
    <section id="certifications">
      <div className="container">
        <div className="section-tag">
          <Terminal size={14} />
          <span>06. Credentials & Academics</span>
        </div>
        <h2 className="section-title">Certifications & Education</h2>
        <p className="section-subtitle">
          Continuous professional development and structured technical foundations.
        </p>

        <div className="grid-2" style={{ gap: '1.75rem' }}>
          {/* Certifications Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Award size={20} style={{ color: 'var(--accent-emerald)' }} />
              <span>Technical Certifications & Training</span>
            </h3>

            {certifications.map((cert, idx) => (
              <div key={idx} className="card" style={{ padding: '1.25rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                  {cert.title}
                </h4>
                <div style={{ fontSize: '0.8rem', color: 'var(--accent-emerald)', fontFamily: 'var(--font-mono)', marginBottom: '0.4rem' }}>
                  {cert.issuer}
                </div>
                <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                  {cert.focus}
                </p>
              </div>
            ))}
          </div>

          {/* Education Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <GraduationCap size={20} style={{ color: 'var(--accent-cyan)' }} />
              <span>Education</span>
            </h3>

            {education.map((edu, idx) => (
              <div key={idx} className="card" style={{ padding: '1.5rem' }}>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>
                  {edu.degree}
                </h4>
                <div style={{ fontSize: '0.85rem', color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)', marginBottom: '0.75rem' }}>
                  {edu.field}
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {edu.details}
                </p>
              </div>
            ))}

            {/* Core Competency Summary Card */}
            <div className="card" style={{ padding: '1.5rem', marginTop: '0.5rem', borderLeft: '4px solid var(--accent-emerald)' }}>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                Enterprise Preparedness
              </h4>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Trained across mission-critical 24/7 enterprise SLAs, strict change-management compliance, and cross-functional incident bridge communication.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
