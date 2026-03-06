import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Projects from './components/Projects/Projects';
import Features from './components/Features/Features';
import Technologies from './components/Technologies/Technologies';
import Team from './components/Team/Team';
import Blog from './components/Blog/Blog';
import Testimonials from './components/Testimonials/Testimonials';
import BookProject from './components/BookProject/BookProject';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const [theme, setTheme] = useState('dark');
  const [activeTab, setActiveTab] = useState('home');

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  return (
    <div className="app-container">
      <Navbar theme={theme} toggleTheme={toggleTheme} activeTab={activeTab} setActiveTab={setActiveTab} />
      <main>
        {activeTab === 'home' && (
          <>
            <Hero />
            <Features />
            <Technologies />
            <Testimonials />
          </>
        )}
        {activeTab === 'projects' && <Projects />}
        {activeTab === 'book-project' && <BookProject />}
        {activeTab === 'about' && (
          <>
            <Team />
            <Blog />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}

export default App;
