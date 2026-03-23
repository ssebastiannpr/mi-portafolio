'use client';

import { useState, useEffect, useRef } from 'react';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(ref.current!);
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const categories = [
    {
      title: 'Frontend',
      icon: '⚛️',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
    },
    {
      title: 'Backend',
      icon: '🔧',
      skills: ['Node.js', 'Express', 'API REST', 'JWT Auth', 'WebSockets'],
    },
    {
      title: 'Databases',
      icon: '🗄️',
      skills: ['PostgreSQL', 'Supabase', 'SQL', 'Migrations', 'Optimization'],
    },
    {
      title: 'Tools & DevOps',
      icon: '🛠️',
      skills: ['Git', 'Docker', 'GitHub', 'npm/yarn', 'VS Code'],
    },
  ];

  return (
    <section id="skills" className="py-20 px-4 md:px-0 bg-slate-950" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">Skills & Expertise</h2>

        <div className="grid md:grid-cols-2 gap-8">
          {categories.map((category, idx) => (
            <div
              key={category.title}
              className={`p-8 border border-slate-800 rounded-xl bg-gradient-to-br from-slate-900 to-slate-950 hover:border-slate-700 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-2xl font-semibold text-white">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill}
                    className="px-4 py-2 rounded-full bg-slate-800 text-slate-200 text-sm font-medium hover:bg-slate-700 hover:text-white transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional expertise */}
        <div
          className={`mt-16 p-8 border border-slate-800 rounded-xl bg-slate-900/50 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <center>
            <h3 className="text-xl font-semibold text-white mb-4 text-center">Metodologías & Prácticas</h3>
          </center>
          <div className="grid md:grid-cols-3 gap-4 text-slate-300">
            <div className="flex items-start gap-2">
              <span>Clean Code & Best Practices</span>
            </div>
            <div className="flex items-start gap-2">
              <span>Responsive Design (Mobile-First)</span>
            </div>
            <div className="flex items-start gap-2">    
              <span>Performance Optimization</span>
            </div>
            <div className="flex items-start gap-2">        
              <span>RESTful API Design</span>
            </div>
            <div className="flex items-start gap-2">
              <span>Database Design & Optimization</span>
            </div>
            <div className="flex items-start gap-2">
              <span>Version Control & Collaboration</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
