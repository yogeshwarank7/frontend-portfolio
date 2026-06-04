import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

const Hero = () => {
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsInitialLoad(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const animClass = (delayClass) => {
    return isInitialLoad ? `animate-fade-slide-in ${delayClass} opacity-0` : 'opacity-100';
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 overflow-hidden">
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 w-full z-10 text-center space-y-8 relative">
        
        {/* Available Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50/70 dark:bg-sky-950/20 border border-blue-200/50 dark:border-sky-900/40 text-blue-700 dark:text-sky-400 text-xs font-semibold tracking-wider">
          <span>Frontend Developer</span>
        </div>

        {/* Hello & Name (All on a single line, animating word-by-word slowly) */}
        <div className="space-y-4 font-bold flex flex-col items-center">
          <h1 className="font-outfit text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight flex flex-wrap justify-center gap-x-2.5 sm:gap-x-3.5 gap-y-2 select-none">
            <span className={`block transition-all duration-300 ${animClass('delay-100')}`}>Hi,</span>
            <span className={`block transition-all duration-300 ${animClass('delay-300')}`}>I'm</span>
            <span className={`text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-purple-400 block transition-all duration-300 ${animClass('delay-500')}`}>
              Yogeshwaran
            </span>
            <span className={`text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 dark:from-sky-400 dark:via-blue-400 dark:to-purple-400 block transition-all duration-300 ${animClass('delay-700')}`}>
              K
            </span>
          </h1>
          
          {/* Subtitle - Color Differentiated & Animated word-by-word */}
          <p className="font-outfit text-xl sm:text-2xl font-semibold flex items-center gap-1.5 sm:gap-2.5 flex-wrap justify-center select-none">
            <span className={`text-blue-600 dark:text-sky-400 transition-all duration-300 ${animClass('delay-900')}`}>Frontend</span>
            <span className={`text-blue-600 dark:text-sky-400 transition-all duration-300 ${animClass('delay-1000')}`}>Developer</span>
            <span className={`text-slate-400 dark:text-slate-600 font-normal transition-all duration-300 ${animClass('delay-1100')}`}>|</span>
            <span className={`text-violet-600 dark:text-purple-400 transition-all duration-300 ${animClass('delay-1200')}`}>React</span>
            <span className={`text-violet-600 dark:text-purple-400 transition-all duration-300 ${animClass('delay-1300')}`}>Developer</span>
          </p>
        </div>

        {/* Short Bio */}
        <p className={`max-w-xl mx-auto font-inter text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed text-justify transition-all duration-300 ${animClass('delay-1500')}`}>
          Frontend Developer passionate about crafting responsive and engaging web experiences. Skilled in React.js, JavaScript, HTML, and CSS, with a strong focus on clean code, performance, and user experience.
        </p>

        {/* CTA Buttons */}
        <div className={`flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2 transition-all duration-300 ${animClass('delay-1700')}`}>
          <button
            onClick={() => scrollToSection('projects')}
            className="flex items-center justify-center gap-1.5 w-full sm:w-auto px-7 py-3.5 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-sky-500 dark:hover:bg-sky-600 text-white font-inter text-sm font-semibold transition shadow-sm liquid-button cursor-pointer"
          >
            <span>View My Work</span>
            <ArrowRight size={16} />
          </button>

          <button
            onClick={() => scrollToSection('contact')}
            className="flex items-center justify-center gap-1.5 w-full sm:w-auto px-7 py-3.5 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-900/60 dark:hover:bg-slate-900 text-slate-800 dark:text-slate-200 font-inter text-sm font-semibold border border-slate-300 dark:border-slate-800 transition shadow-sm cursor-pointer"
          >
            <span>Let's Talk</span>
          </button>
        </div>

        {/* Social Icons Section */}
        <div className={`flex items-center justify-center gap-4 pt-4 transition-all duration-300 ${animClass('delay-1800')}`}>
          <a
            href="https://github.com/yogeshwarank7"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-900/50 dark:hover:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 transition transform hover:scale-105 duration-200 shadow-sm"
            aria-label="GitHub Profile"
          >
            <Github size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/yogeshwaran-k-251115282/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-900/50 dark:hover:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 transition transform hover:scale-105 duration-200 shadow-sm"
            aria-label="LinkedIn Profile"
          >
            <Linkedin size={18} />
          </a>

          <a
            href="mailto:yogeshwarank1969@gmail.com"
            className="p-3 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-900/50 dark:hover:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 hover:text-blue-600 dark:hover:text-sky-400 transition transform hover:scale-105 duration-200 shadow-sm"
            aria-label="Email Contact"
          >
            <Mail size={18} />
          </a>
        </div>

      </div>
    </section>
  );
};

export default Hero;
