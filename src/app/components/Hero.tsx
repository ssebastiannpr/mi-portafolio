'use client';

import { useState, useEffect } from 'react';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 px-4 md:px-0">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950 -z-10"></div>
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.03)_1px,transparent_1px)] bg-[size:50px_50px] -z-10"></div>

      {/* Top prominent glow */}
      <div className="absolute top-0 left-0 right-0 h-96 bg-gradient-to-b from-blue-900 via-slate-800 to-transparent opacity-25 -z-10 pointer-events-none"></div>

      {/* Corner decorative circles */}
      <div className="absolute top-0 left-0 w-96 h-96 border-2 border-blue-600 rounded-full opacity-20 -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 border-2 border-purple-600 rounded-full opacity-20 -z-10"></div>

      {/* Vertical accent lines */}
      <div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-blue-500 to-transparent opacity-25 -z-10"></div>
      <div className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-purple-500 to-transparent opacity-25 -z-10"></div>

      {/* Horizontal accent lines */}
      <div className="absolute top-1/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-15 -z-10"></div>
      <div className="absolute top-2/3 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-15 -z-10"></div>

      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Animated badge */}
        <div
          className={`inline-block px-4 py-2 rounded-full border border-slate-700 bg-slate-900 bg-opacity-50 text-sm font-mono text-slate-300 transition-all duration-1000 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
        >
          Bienvenido a mi portafolio
        </div>

        {/* Main title */}
        <div className="space-y-4">
          <h1
            className={`text-5xl md:text-7xl font-bold text-white tracking-tight transition-all duration-1000 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Sebastian Developer
          </h1>
          <p
            className={`text-xl md:text-2xl text-slate-400 font-light transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Full Stack Developer
          </p>
        </div>

        {/* Description */}
        <p
          className={`text-base md:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          Especializado en sistemas escalables con React, Next.js y PostgreSQL. Apasionado por construir soluciones tecnológicas elegantes y funcionales.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <a
            href="#projects"
            className="px-8 py-3 bg-white text-black font-semibold rounded-lg hover:bg-slate-100 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Ver Proyectos
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-slate-500 text-white font-semibold rounded-lg hover:border-slate-300 hover:bg-slate-900 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Contactarme
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-slate-400"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
