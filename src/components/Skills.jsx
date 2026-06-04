import React from 'react';
import { Layout, Settings, Terminal } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <Layout className="text-blue-600 dark:text-sky-400" size={18} />,
      skills: [
        { name: 'HTML5', level: 90 },
        { name: 'CSS3', level: 88 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'Bootstrap', level: 85 },
        { name: 'DaisyUI', level: 80 },
        { name: 'JavaScript (ES6+)', level: 85 },
        { name: 'React.js', level: 85 },
        { name: 'React Router', level: 80 },
        { name: 'Redux Toolkit', level: 75 },
        { name: 'React Query', level: 80 },
      ],
    },
    {
      title: 'Tools & Platforms',
      icon: <Settings className="text-blue-600 dark:text-sky-400" size={18} />,
      skills: [
        { name: 'VS Code', level: 95 },
        { name: 'Git', level: 75 },
        { name: 'GitHub', level: 80 },
        { name: 'Netlify', level: 85 },
        { name: 'Vercel', level: 80 },
      ],
    },
    {
      title: 'Programming Languages',
      icon: <Terminal className="text-blue-600 dark:text-sky-400" size={18} />,
      skills: [
        { name: 'Python', level: 50 },
        { name: 'C', level: 55 },
        { name: 'C++', level: 50 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-20 border-t border-slate-200/40 dark:border-slate-800/80 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="font-outfit text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Skills
          </h2>
          <div className="h-1 w-16 bg-blue-600 dark:bg-sky-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Skills Vertical Stack */}
        <div className="space-y-8">
          {skillCategories.map((category, catIdx) => (
            <div 
              key={catIdx} 
              className="glass-panel p-6 sm:p-8 rounded-2xl space-y-6"
            >
              {/* Category Header */}
              <div className="flex items-center gap-2.5 pb-3 border-b border-slate-200/60 dark:border-slate-800/60">
                <div className="p-1.5 rounded bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-blue-600 dark:text-sky-400">
                  {category.icon}
                </div>
                <h3 className="font-outfit text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {category.title}
                </h3>
              </div>

              {/* Category Skills Inner Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {category.skills.map((skill, skillIdx) => (
                  <div 
                    key={skillIdx} 
                    className="p-3.5 bg-white dark:bg-slate-950/20 border border-slate-300/80 dark:border-slate-800/60 rounded-xl space-y-2 hover:border-blue-600 dark:hover:border-sky-400 transition-colors duration-300 shadow-sm"
                  >
                    <div className="flex justify-between items-center text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <span>{skill.name}</span>
                      <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Progress Bar Container */}
                    <div className="w-full bg-slate-200 dark:bg-slate-800/80 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-blue-600 dark:bg-sky-500 h-full rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
