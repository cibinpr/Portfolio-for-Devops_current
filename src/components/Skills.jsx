import React, { useState } from 'react';
import { Terminal, GitBranch, Boxes, Cpu, Cloud, ShieldCheck, GitFork, Check } from 'lucide-react';
import { skillsData } from '../data/skills';

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...skillsData.map(s => s.category)];

  const filteredSkills = activeCategory === "All"
    ? skillsData
    : skillsData.filter(s => s.category === activeCategory);

  const getCategoryIcon = (category) => {
    switch (category) {
      case "CI/CD & Automation": return <GitBranch size={20} className="highlight" />;
      case "Containers & Orchestration": return <Boxes size={20} className="highlight" />;
      case "Infrastructure as Code": return <Cpu size={20} className="highlight" />;
      case "Cloud (AWS)": return <Cloud size={20} className="highlight" />;
      case "Operating Systems": return <Terminal size={20} className="highlight" />;
      case "Version Control & Collaboration": return <GitFork size={20} className="highlight" />;
      default: return <ShieldCheck size={20} className="highlight" />;
    }
  };

  return (
    <section id="skills">
      <div className="container">
        <div className="section-tag">
          <Terminal size={14} />
          <span>02. Core Capabilities</span>
        </div>
        <h2 className="section-title">Technical Skills & Tooling</h2>
        <p className="section-subtitle">
          Grouped by engineering domain, proven across production environments and modern automation workflows.
        </p>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={activeCategory === cat ? "btn btn-primary" : "btn btn-secondary"}
              style={{ fontSize: '0.8rem', padding: '0.4rem 0.9rem', borderRadius: '9999px' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid-2" style={{ gap: '1.5rem' }}>
          {filteredSkills.map((catGroup, idx) => (
            <div key={idx} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                <div style={{ color: 'var(--accent-emerald)' }}>
                  {getCategoryIcon(catGroup.category)}
                </div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {catGroup.category}
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                {catGroup.skills.map((skill, sIdx) => (
                  <div key={sIdx} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.925rem' }}>
                        {skill.name}
                      </span>
                      <span className={`badge ${skill.level === 'Advanced' ? 'badge-emerald' : 'badge-cyan'}`} style={{ fontSize: '0.65rem' }}>
                        {skill.level}
                      </span>
                    </div>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {skill.desc}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
