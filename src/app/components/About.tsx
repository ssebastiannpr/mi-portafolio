'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';

const About = () => {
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

  return (
    <section id="about" className="py-20 px-4 md:px-0 relative bg-gradient-to-b from-slate-900 to-slate-950 overflow-hidden" ref={ref}>
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        {/* Left glow circle */}
        <div className="absolute -left-40 top-1/4 w-96 h-96 border-2 border-blue-600 rounded-full opacity-20"></div>
        
        {/* Right glow circle */}
        <div className="absolute -right-40 bottom-1/4 w-96 h-96 border-2 border-purple-600 rounded-full opacity-20"></div>
        
        {/* Vertical accent line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent opacity-20"></div>

        {/* Horizontal accent lines */}
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-15"></div>
        <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-15"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">Sobre mí</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image/Avatar side */}
          <div
            className={`transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            <div className="relative w-80 h-80 mx-auto rounded-2xl overflow-hidden border-2 border-slate-700 shadow-lg hover:shadow-xl hover:border-slate-600 transition-all duration-300">
              <Image
                src="/foto.jpg"
                alt="Sebastian Developer"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Content side */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            <p className="text-slate-300 text-lg leading-relaxed">
              Soy un desarrollador full stack con pasión por crear sistemas escalables y elegantes. Especializado en tecnologías modernas como React, Next.js, Python, Node.js, PostgreSQL y Supabase.
            </p>

            <p className="text-slate-300 text-lg leading-relaxed">
              Con experiencia en diseño de bases de datos relacionales y arquitectura de sistemas, he trabajado en proyectos que requieren alta disponibilidad y rendimiento optimizado.
            </p>

            <p className="text-slate-300 text-lg leading-relaxed">
              Me enfoco en escribir código limpio, mantenible y en seguir las mejores prácticas de desarrollo. Creo en la importancia de la documentación y la comunicación clara.
            </p>

            <div className="pt-6">
              <h3 className="text-white font-semibold mb-4">Experiencia clave</h3>
              <ul className="space-y-2 text-slate-400">
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">→</span>
                  <span>Desarrollo full stack con React, Next.js y Node.js</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">→</span>
                  <span>Diseño y optimización de bases de datos PostgreSQL</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">→</span>
                  <span>Arquitectura escalable con Supabase y APIs RESTful</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white mt-1">→</span>
                  <span>UI/UX responsivo con Tailwind CSS</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
