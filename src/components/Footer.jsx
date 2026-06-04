import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { Github, Linkedin } from './SocialIcons';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="liquid-footer py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Logo / Name */}
          <div className="text-center sm:text-left">
            <span className="font-outfit font-bold text-base tracking-tight text-slate-800 dark:text-white">
              Yogeshwaran.K
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Building responsive, high-performance web experiences.
            </p>
          </div>

          {/* Socials & Back to top */}
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-3.5">
              <a
                href="https://github.com/yogeshwarank7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-400 transition"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
              </a>

              <a
                href="https://www.linkedin.com/in/yogeshwaran-k-251115282/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-400 transition"
                aria-label="LinkedIn Profile"
              >
                <Linkedin size={16} />
              </a>

              <a
                href="mailto:yogeshwarank1969@gmail.com"
                className="text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-400 transition"
                aria-label="Email Contact"
              >
                <Mail size={16} />
              </a>
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-white hover:bg-slate-50 dark:bg-slate-800 dark:hover:bg-slate-700 border border-slate-300 dark:border-slate-700 text-slate-700 hover:text-blue-600 dark:text-slate-400 dark:hover:text-sky-400 transition cursor-pointer shadow-sm"
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>

        </div>

        <div className="text-center mt-6 pt-6 border-t border-slate-200/50 dark:border-slate-800/40 text-[11px] text-slate-500 dark:text-slate-500">
          &copy; {currentYear} Yogeshwaran K. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
