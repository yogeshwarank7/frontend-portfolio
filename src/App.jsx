import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveSection } from './store/portfolioSlice';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.portfolio.theme);

  // Scrollspy effect
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'certifications', 'projects', 'contact'];
    
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          dispatch(setActiveSection(entry.target.id));
        }
      });
    };

    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -55% 0px', // Trigger when section occupies center area
      threshold: 0,
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
    };
  }, [dispatch]);

  const appBgClass = theme === 'dark' ? 'bg-dark-night text-slate-100 dark' : 'bg-sky-light text-slate-800 light';

  return (
    <div className={`min-h-screen transition-colors duration-300 ${appBgClass}`}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
