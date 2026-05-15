import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [typedName, setTypedName] = useState("");
  const fullName = "Ahmad Raza Khan";

  // Typing Effect Logic
  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      setTypedName(fullName.slice(0, index));
      index++;
      if (index > fullName.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, []);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const handlePrint = () => window.print();

  return (
    <div className={`app-container ${isDarkMode ? 'dark' : 'light'}`}>
      {/* Navigation Controls */}
      <div className="topbar">
        <button className="btn btn-theme" onClick={toggleTheme}>
          {isDarkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
        </button>
        <button className="btn btn-download" onClick={handlePrint}>
          📄 Export PDF
        </button>
      </div>

      <div className="cv-card">
        {/* Header Section */}
        <header className="hero">
          <div className="avatar">ARK</div>
          <h1>{typedName}<span className="cursor">|</span></h1>
          <p className="role">Senior Frontend and React Developer & UI Designer</p>
          
          <div className="contact-info">
            <span>📍 Karachi, Pakistan</span>
            <span>📧 patniahmadraza@gmail.com</span>
            <span>📞 +92 321 2906651</span>
          </div>
        </header>

        {/* About Section */}
        <section>
          <h2>About Me</h2>
          <p>
            Passionate web developer specializing in high-end UI/UX and React ecosystems. 
            Focused on building scalable, performant, and visually stunning digital experiences 
            with a clean, "human-written" code philosophy.
          </p>
        </section>

        {/* Skills Section */}
        <section>
          <h2>Technical Expertise</h2>
          <div className="skills-grid">
            {['React', 'JavaScript (ES6+)', 'HTML5/CSS3', 'Tailwind', 'Framer Motion', 'Firebase', 'GSAP', 'UI/UX Design', 'Bootstrap'].map(skill => (
              <span key={skill} className="skill-tag">{skill}</span>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section>
          <h2>Professional Experience</h2>
          <div className="item-card">
            <h3>Frontend Developer (Freelance)</h3>
            <p style={{color: 'var(--primary)', fontSize: '0.85rem'}}>2024 — Present</p>
            <p style={{marginTop: '8px'}}>Developed custom SaaS dashboards, interactive portfolios, and enterprise-level landing pages with complex animations.</p>
          </div>
        </section>

        {/* Projects Section */}
        <section>
          <h2>Featured Projects</h2>
          <div className="project-grid">
            <div className="item-card">
              <h3>Vidhoto</h3>
              <p style={{fontSize: '0.9rem', opacity: 0.8}}>Premium social media UI with seamless image sharing and dark mode.</p>
            </div>
            <div className="item-card">
              <h3>Alpha Beat Studio</h3>
              <p style={{fontSize: '0.9rem', opacity: 0.8}}>Glassmorphic interactive sound station with keyboard mapping.</p>
            </div>
          </div>
        </section>

        <footer style={{textAlign: 'center', marginTop: '50px', opacity: 0.5, fontSize: '0.8rem'}}>
          © 2026 Ahmad Raza Khan • Built with React & Passion
        </footer>
      </div>
    </div>
  );
}

export default App;
