import React from 'react';
import { User, MapPin, Briefcase, Languages, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Projects Completed', value: '4+', color: 'text-blue-600 dark:text-sky-400' },
    { label: 'Certifications', value: '2', color: 'text-violet-600 dark:text-violet-400' },
    { label: 'Technologies', value: '12+', color: 'text-emerald-600 dark:text-emerald-400' },
    { label: 'Learning Hours', value: '1000+', color: 'text-amber-600 dark:text-amber-500' },
  ];

  const hobbies = [
    { emoji: '💻', text: 'Exploring New Technologies' },
    { emoji: '🎬', text: 'Watching Anime' },
    { emoji: '🎵', text: 'Listening to Music' },
    { emoji: '🎥', text: 'Tech Videos' },
    { emoji: '🎨', text: 'UI Design Exploration' },
  ];

  const languages = [
    { name: 'Tamil', level: 'Native Language', percentage: '100%' },
    { name: 'English', level: 'Professional Working Proficiency', percentage: '85%' },
  ];

  return (
    <section id="about" className="py-20 border-t border-slate-200/40 dark:border-slate-800/80 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-blue-600 dark:text-sky-400 uppercase mb-2">
            <User size={14} />
            <span>About Me</span>
          </div>
          <h2 className="font-outfit text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Professional Overview
          </h2>
          <div className="h-0.5 w-12 bg-blue-600 dark:bg-sky-500 mx-auto mt-3 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Details & Personal info */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-6">
            <div className="glass-panel p-6 sm:p-8 space-y-5 rounded-2xl flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-outfit text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug mb-3">
                  Frontend Developer specializing in React.js, JavaScript, HTML5, and CSS3.
                </h3>
                
                <p className="font-inter text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  Focused on building responsive, user-friendly web applications and delivering modern digital experiences through clean and efficient code.
                </p>
              </div>

              {/* Meta details list (Explicitly not clickable) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 mt-4">
                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                  <Briefcase className="text-blue-500 dark:text-sky-400 shrink-0" size={16} />
                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-500 font-bold uppercase tracking-wider">Role</p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-200">Frontend Developer | React Developer</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                  <MapPin className="text-blue-500 dark:text-sky-400 shrink-0" size={16} />
                  <div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-500 font-bold uppercase tracking-wider">Location</p>
                    <p className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-slate-200">Pollachi, Coimbatore, Tamil Nadu</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Languages and Hobbies Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Languages Box */}
              <div className="glass-panel p-6 space-y-4 rounded-2xl">
                <h4 className="font-outfit text-base font-bold flex items-center gap-1.5 text-slate-900 dark:text-white">
                  <Languages size={16} className="text-blue-500 dark:text-sky-400" />
                  <span>Languages</span>
                </h4>
                <div className="space-y-4">
                  {languages.map((lang) => (
                    <div key={lang.name} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold text-slate-800 dark:text-slate-300">
                        <span>{lang.name}</span>
                        <span className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold">{lang.percentage}</span>
                      </div>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-none">{lang.level}</p>
                      <div className="w-full bg-slate-200/60 dark:bg-slate-800/40 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-blue-600 dark:bg-sky-500 h-full rounded-full"
                          style={{ width: lang.percentage }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Hobbies Box */}
              <div className="glass-panel p-6 space-y-4 rounded-2xl">
                <h4 className="font-outfit text-base font-bold flex items-center gap-1.5 text-slate-900 dark:text-white">
                  <Heart size={16} className="text-blue-500 dark:text-sky-400" />
                  <span>Hobbies</span>
                </h4>
                <ul className="space-y-2">
                  {hobbies.map((hobby, index) => (
                    <li key={index} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-400 font-semibold">
                      <span className="text-sm shrink-0">{hobby.emoji}</span>
                      <span>{hobby.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* Right Column: Statistics Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="glass-panel p-6 flex flex-col items-center justify-center text-center rounded-2xl"
              >
                <div className={`font-outfit text-3xl sm:text-4xl font-extrabold tracking-tight ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mt-1.5">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
