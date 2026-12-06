import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import FeaturedMansion from './components/FeaturedMansion';
import MansionModal from './components/MansionModal';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';
import { profileData } from './data/profile';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [isMansionModalOpen, setIsMansionModalOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState(profileData.avatar || null);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.body.className = 'light-theme';
    } else {
      setIsDark(true);
      document.body.className = 'dark-theme';
    }

    const savedPhoto = localStorage.getItem('cibin_profile_photo');
    if (savedPhoto) {
      setProfilePhoto(savedPhoto);
    } else if (profileData.avatar) {
      setProfilePhoto(profileData.avatar);
    }
  }, []);

  const handleUploadPhoto = (dataUrl) => {
    setProfilePhoto(dataUrl);
    try {
      localStorage.setItem('cibin_profile_photo', dataUrl);
    } catch (err) {
      console.warn('Unable to persist photo to localStorage:', err);
    }
  };

  const handleRemovePhoto = () => {
    setProfilePhoto(profileData.avatar || null);
    localStorage.removeItem('cibin_profile_photo');
  };

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    const themeClass = nextDark ? 'dark-theme' : 'light-theme';
    document.body.className = themeClass;
    localStorage.setItem('theme', nextDark ? 'dark' : 'light');
  };

  return (
    <div className="portfolio-app">
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        profilePhoto={profilePhoto}
        onOpenResume={() => setIsResumeModalOpen(true)}
      />

      <main>
        <Hero
          profilePhoto={profilePhoto}
          onUploadPhoto={handleUploadPhoto}
          onRemovePhoto={handleRemovePhoto}
          onOpenResume={() => setIsResumeModalOpen(true)}
        />
        <About />
        <Skills />
        <Experience />
        <FeaturedMansion onOpenModal={() => setIsMansionModalOpen(true)} />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      {/* Interactive Modals */}
      <MansionModal
        isOpen={isMansionModalOpen}
        onClose={() => setIsMansionModalOpen(false)}
      />

      <ResumeModal
        isOpen={isResumeModalOpen}
        profilePhoto={profilePhoto}
        onClose={() => setIsResumeModalOpen(false)}
      />
    </div>
  );
}
