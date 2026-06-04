import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme, setActiveSection, toggleMenu, setMenuOpen } from '../store/portfolioSlice';
import { Sun, Moon, Menu, X, Download, Code } from 'lucide-react';

const Navbar = () => {
  const dispatch = useDispatch();
  const { theme, activeSection, isMenuOpen } = useSelector((state) => state.portfolio);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Projects', id: 'projects' },
    { label: 'Contact', id: 'contact' },
  ];

  // Sync theme with HTML class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  // Handle header scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Smooth scroll
  const handleScrollTo = (id) => {
    dispatch(setMenuOpen(false));
    dispatch(setActiveSection(id));
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b ${
      scrolled 
        ? 'liquid-nav shadow-md' 
        : 'bg-transparent border-transparent'
    }`}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo / Name */}
          <div 
            onClick={() => handleScrollTo('home')} 
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="p-1.5 rounded-lg bg-blue-50/50 dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-blue-600 dark:text-sky-400 shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Code size={18} />
            </div>
            <span className="font-outfit font-bold text-lg tracking-tight text-slate-900 dark:text-white">
              Yogeshwaran.K
            </span>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`font-inter text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer relative py-2 ${
                  activeSection === item.id 
                    ? 'text-blue-600 dark:text-sky-400 font-semibold' 
                    : 'text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-sky-400'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Buttons: Theme, Resume, Mobile Menu */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-950/80 dark:hover:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-700 dark:text-slate-400 transition cursor-pointer shadow-sm"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Download CV */}
            <a
              href="/YogeshwaranK-Resume.pdf"
              download="YogeshwaranK-Resume.pdf"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-sky-500 dark:hover:bg-sky-600 text-white font-inter text-xs font-semibold tracking-wide transition shadow-sm liquid-button cursor-pointer"
            >
              <Download size={14} />
              <span>Download CV</span>
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => dispatch(toggleMenu())}
              className="md:hidden p-2 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-950 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-800 transition shadow-sm"
              aria-label="Toggle Menu"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      <div
        className={`md:hidden absolute top-16 sm:top-20 left-0 w-full bg-white/95 dark:bg-slate-950/95 border-b border-slate-200 dark:border-slate-800 shadow-lg backdrop-blur-md transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleScrollTo(item.id)}
              className={`block w-full text-left py-2.5 px-3 rounded-lg text-sm font-medium transition ${
                activeSection === item.id
                  ? 'bg-blue-50 dark:bg-slate-900 text-blue-600 dark:text-sky-400 font-semibold'
                  : 'text-slate-800 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900/50'
              }`}
            >
              {item.label}
            </button>
          ))}
          {/* Download CV (Mobile) */}
          <div className="pt-2">
            <a
              href="/Yogeshwaran_K_CV.txt"
              download="Yogeshwaran_K_CV.txt"
              className="flex items-center justify-center gap-2 w-full py-2.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-sky-500 dark:hover:bg-sky-600 text-white text-sm font-semibold transition"
            >
              <Download size={16} />
              <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
