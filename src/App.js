import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ParticleBackground from './components/ParticleBackground';
import CustomCursor from './components/CustomCursor';
import TerminalModal from './components/TerminalModal';
import HeaderSection from './components/Header';
import AboutMe from './components/AboutMe';
import Skills from './components/Skills';
import AllProjects from './components/Projects';
import Marketplace from './components/Marketplace';
import Playground from './components/Playground';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Keyboard shortcut Ctrl+` or Cmd+K to open terminal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === '`' || e.key === 'k')) {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="App">
      {/* Interactive Particle Neural Network */}
      <ParticleBackground />

      {/* Futuristic Cursor Crosshair */}
      <CustomCursor />

      {/* Floating HUD Navigation */}
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Sections */}
      <HeaderSection onOpenTerminal={() => setIsTerminalOpen(true)} />
      <AboutMe />
      <Skills />
      <AllProjects />
      <Marketplace />
      <Playground />
      <ContactSection />
      <Footer onOpenTerminal={() => setIsTerminalOpen(true)} />

      {/* Interactive Developer HUD Console Modal */}
      <TerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        toggleTheme={toggleTheme}
      />
    </div>
  );
}

export default App;
