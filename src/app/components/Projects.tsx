'use client';

import { useState, useEffect, useRef } from 'react';

const Projects = () => {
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

  const projects = [
    {
      title: 'TimeClock',
      description: 'Sistema de control de asistencia y jornada laboral en tiempo real. Permite registrar entrada/salida, generar reportes y gestionar horarios.',
      technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
      link: '#',
      status: 'Activo',
    },
    {
      title: 'API de Gestión de Datos',
      description: 'API RESTful escalable para gestión de datos empresariales. Implementa autenticación JWT, validación de datos y optimización de queries.',
      technologies: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'REST API'],
      link: '#',
      status: 'Completado',
    },
    {
      title: 'Dashboard Admin',
      description: 'Panel administrativo moderno para análisis y gestión de datos. Incluye gráficos interactivos, filtros avanzados y exportación de reportes.',
      technologies: ['React', 'Next.js', 'TypeScript', 'Chart.js', 'Tailwind CSS'],
      link: '#',
      status: 'Completado',
    },
    {
      title: 'Sistema de Autenticación',
      description: 'Solución completa de autenticación y autorización. Soporta login, registro, recuperación de contraseña y 2FA con buenas prácticas de seguridad.',
      technologies: ['Node.js', 'PostgreSQL', 'JWT', 'bcrypt', 'Express'],
      link: '#',
      status: 'Completado',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 md:px-0 bg-black" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center">Proyectos Destacados</h2>

        <div className="space-y-8">
          {projects.map((project, idx) => (
            <div
              key={project.title}
              className={`group p-8 border border-slate-800 rounded-xl bg-gradient-to-br from-slate-900/50 to-slate-950 hover:border-slate-700 transition-all duration-500 hover:shadow-xl hover:shadow-slate-900/50 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${idx * 100}ms` }}
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-slate-100 transition-colors">{project.title}</h3>
                  <span className="inline-block mt-2 px-3 py-1 bg-slate-800 text-slate-300 text-xs font-semibold rounded-full">
                    {project.status}
                  </span>
                </div>
              </div>

              <p className="text-slate-300 text-lg leading-relaxed mb-6">{project.description}</p>

              <div className="mb-6">
                <h4 className="text-sm font-semibold text-slate-300 mb-3">Tecnologías</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <div
                      key={tech}
                      className="px-3 py-1 bg-slate-800/50 text-slate-300 text-xs rounded-lg font-mono hover:bg-slate-800 transition-colors"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                <a
                  href={project.link}
                  className="px-6 py-2 bg-white text-black font-semibold rounded-lg hover:bg-slate-100 transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  Ver Demo
                </a>
                <a
                  href="#"
                  className="px-6 py-2 border border-slate-600 text-slate-300 font-semibold rounded-lg hover:border-slate-400 hover:text-white transition-all duration-300"
                >
                  Código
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
