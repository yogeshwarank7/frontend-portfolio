import React from 'react';
import { Calendar, GraduationCap, ExternalLink } from 'lucide-react';

const Experience = () => {
  const timelineData = [
    {
      title: 'MERN Stack Development with UI/UX & Software Testing',
      institution: 'KGiSL Micro College',
      date: 'Dec 2024 – Feb 2026',
      description: 'Completed hands-on training in modern web development, UI/UX design principles, software testing, and full-stack application development.',
      link: 'https://drive.google.com/file/d/1RQg9Xb2T7pQvy4sF2Tblhgk6qMSAdiHN/view?usp=sharing',
      icon: <GraduationCap className="text-blue-600 dark:text-sky-400" size={18} />,
    },
    {
      title: 'Basics of Python',
      institution: 'Infosys Springboard',
      date: 'Mar 2023',
      description: 'Gained foundational knowledge of Python programming, including core concepts, syntax, and problem-solving techniques.',
      link: 'https://drive.google.com/file/d/1tNetWyJfHiDDyhTyp0kwqC5Dd0iyI0oK/view?usp=sharing',
      icon: <GraduationCap className="text-blue-600 dark:text-sky-400" size={18} />,
    },
  ];

  return (
    <section id="certifications" className="py-20 border-t border-slate-200/40 dark:border-slate-800/80 bg-transparent">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-outfit text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Certifications
          </h2>
          <div className="h-1 w-16 bg-blue-600 dark:bg-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 sm:ml-6 space-y-8 py-2">
          
          {timelineData.map((item, index) => (
            <a 
              key={index} 
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="relative block group pl-6 sm:pl-8 cursor-pointer"
            >
              
              {/* Timeline Pin */}
              <span className="absolute -left-[13px] top-1.5 flex items-center justify-center w-7 h-7 rounded-full bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 group-hover:border-blue-500 group-hover:text-sky-400 group-hover:scale-110 transition-all duration-200">
                {item.icon}
              </span>

              {/* Glassmorphic Card */}
              <div className="glass-panel p-5 sm:p-6 space-y-3 rounded-2xl">
                
                {/* Date tag inside the card */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50/80 dark:bg-sky-950/20 border border-blue-100 dark:border-sky-900/40 text-[10px] font-semibold text-blue-600 dark:text-sky-400 w-fit shadow-sm">
                  <Calendar size={10} />
                  <span>{item.date}</span>
                </div>

                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-0.5">
                    <h3 className="font-outfit text-base sm:text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-sky-400 transition-colors">
                       {item.title}
                    </h3>
                    <p className="font-outfit text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {item.institution}
                    </p>
                  </div>
                  <ExternalLink size={14} className="text-slate-500 group-hover:text-sky-400 transition-colors shrink-0 mt-1" />
                </div>

                <p className="font-inter text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>

              </div>
            </a>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Experience;
