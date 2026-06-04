import React from 'react';
import { ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Website',
      date: 'May 2026',
      desc: 'Developed a modern e-commerce application with product search, category filtering, and cart management. Implemented global state management and client-side routing for a seamless shopping experience.',
      techStack: ['React.js', 'Redux Toolkit', 'React Router', 'Tailwind CSS', 'JavaScript'],
      demoLink: 'https://yoki-ecommerce-site.netlify.app/',
      image: '/images/ecommerce.png',
    },
    {
      id: 2,
      title: 'Employee Attendance Management System',
      date: 'Sep 2025',
      desc: 'Created an employee attendance tracking system with an intuitive and responsive interface. Enabled efficient record management and smooth user interactions.',
      techStack: ['React.js', 'JavaScript', 'HTML5', 'CSS3'],
      demoLink: 'https://yogeshwarank7.github.io/Employee-Attendance-Management/',
      image: '/images/attendance.png',
    },
    {
      id: 3,
      title: 'Weather Application',
      date: 'Apr 2025',
      desc: 'Developed a real-time weather application with dynamic city search and live weather updates. Integrated weather data API and optimized the interface for multiple devices.',
      techStack: ['JavaScript', 'HTML5', 'CSS3', 'Weather API'],
      demoLink: 'https://yoki-weather-apk.netlify.app/',
      image: '/images/weather.png',
    },
    {
      id: 4,
      title: 'Apple iStore Clone',
      date: 'Jan 2025',
      desc: 'Built an Apple-inspired website showcasing products with a clean and professional design. Implemented responsive layouts and reusable UI components.',
      techStack: ['HTML5', 'CSS3', 'Bootstrap'],
      demoLink: 'https://yoki-istore.netlify.app/',
      image: '/images/istore.png',
    },
    {
      id: 5,
      title: 'BMW Landing Page',
      date: 'Dec 2024',
      desc: 'Designed and developed a BMW-inspired landing page with a modern and responsive user interface. Focused on clean layouts, visual appeal, and mobile-friendly design.',
      techStack: ['HTML5', 'CSS3'],
      demoLink: 'https://yoki-bmw-alt.netlify.app/',
      image: '/images/bmw.png',
    },
  ];

  return (
    <section id="projects" className="py-20 border-t border-slate-200/40 dark:border-slate-800/80 bg-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-outfit text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Projects
          </h2>
          <div className="h-1 w-16 bg-blue-600 dark:bg-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Projects Vertical Stack */}
        <div className="space-y-6">
          {projects.map((project) => (
            <div
              key={project.id}
              className="glass-panel flex flex-col gap-5 p-6 sm:p-8 rounded-2xl"
            >
              
              {/* Card Header: Image + Title on left, Date on right */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-200/60 dark:border-slate-800/60">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-14 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 shrink-0 bg-slate-100 dark:bg-slate-900 shadow-sm">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <h3 className="font-outfit text-lg font-bold text-slate-900 dark:text-white">
                    {project.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-blue-600 dark:text-sky-400 bg-blue-50/80 dark:bg-sky-950/20 px-3 py-1 rounded-full border border-blue-100 dark:border-sky-900/40 w-fit self-start sm:self-auto shadow-sm">
                  {project.date}
                </span>
              </div>

              {/* Project Body */}
              <div className="space-y-4">
                <p className="font-inter text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {project.desc}
                </p>
                
                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tag, idx) => (
                    <span 
                      key={idx} 
                      className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions Footer - Live Demo Only */}
              <div className="flex items-center justify-end pt-3 border-t border-slate-200/40 dark:border-slate-800/40">
                <a
                  href={project.demoLink}
                  className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 dark:bg-sky-500 dark:hover:bg-sky-600 text-white font-inter text-xs font-semibold tracking-wide transition shadow-sm liquid-button cursor-pointer"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={12} />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
