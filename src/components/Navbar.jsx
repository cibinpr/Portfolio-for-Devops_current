import React, { useState } from 'react';
import { Terminal, Sun, Moon, FileText, Menu, X } from 'lucide-react';

export default function Navbar({ isDark, toggleTheme, profilePhoto, onOpenResume }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Mansion Bot", href: "#mansion" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <header className="nav-fixed">
      <div className="container nav-container">
        {/* Brand */}
        <a href="#" className="nav-brand" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          {profilePhoto ? (
            <img
              src={profilePhoto}
              alt="Cibin P.R"
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '2px solid var(--accent-emerald)',
                boxShadow: '0 0 10px rgba(16, 185, 129, 0.3)'
              }}
            />
          ) : (
            <Terminal size={20} className="highlight" />
          )}
          <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.01em' }}>
            Cibin <span className="highlight">P.R</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="nav-links">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button
            onClick={toggleTheme}
            className="btn btn-secondary"
            style={{ padding: '0.5rem', borderRadius: '50%' }}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={onOpenResume}
            className="btn btn-outline-emerald"
            style={{ fontSize: '0.825rem', padding: '0.5rem 0.9rem' }}
          >
            <FileText size={16} />
            <span>Resume</span>
          </button>

          {/* Mobile hamburger button */}
          <button
            className="btn btn-secondary"
            style={{ display: 'inline-flex', padding: '0.5rem' }}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: 'var(--bg-secondary)',
          borderBottom: '1px solid var(--border-color)',
          padding: '1.25rem 1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }}>
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link"
              onClick={() => setMobileMenuOpen(false)}
              style={{ fontSize: '1rem' }}
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
