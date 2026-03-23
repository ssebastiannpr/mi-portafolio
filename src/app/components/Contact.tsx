'use client';

import { useState, useEffect, useRef } from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';

const Contact = () => {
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

  const contactMethods = [
    {
      title: 'Email',
      value: 'sebastiancarballo2208@gmail.com',
      icon: SiGmail,
      action: 'mailto:sebastiancarballo2208@gmail.com',
      type: 'social',
    },
    {
      title: 'WhatsApp',
      value: '+504 9527-5334',
      icon: FaWhatsapp,
      action: 'https://web.whatsapp.com/',
      type: 'social',
    },
    {
      title: 'LinkedIn',
      value: 'linkedin.com/in/tuprofile',
      icon: FaLinkedin,
      action: 'https://www.linkedin.com/in/sebasti%C3%A1n-carballo-528827258/',
      type: 'social',
    },
    {
      title: 'GitHub',
      value: 'github.com/tuperfil',
      icon: FaGithub,
      action: 'https://github.com/ssebastiannpr',
      type: 'social',
    },
  ];

  return (
    <section id="contact" className="py-20 px-4 md:px-0 bg-slate-950" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 text-center">¿Hablamos?</h2>
        <p className="text-center text-slate-400 text-lg mb-16 max-w-2xl mx-auto">
          Estoy disponible para proyectos, colaboraciones o simplemente para conversar. No dudes en contactarme.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {contactMethods.map((method, idx) => {
            const IconComponent = typeof method.icon === 'function' ? method.icon : null;
            
            return (
              <a
                key={method.title}
                href={method.action}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-6 border border-slate-800 rounded-lg bg-gradient-to-br from-slate-900 to-slate-950 hover:border-slate-700 hover:bg-slate-900/80 transition-all duration-300 group cursor-pointer transform hover:scale-105 flex flex-col items-center justify-center min-h-32 gap-3 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                {IconComponent && (
                  <IconComponent className="text-5xl text-slate-400 group-hover:text-white transition-colors" />
                )}
                {(method.title === 'WhatsApp' || method.title === 'Email') && (
                  <p className="text-slate-400 text-sm group-hover:text-slate-300 transition-colors text-center">
                    {method.value}
                  </p>
                )}
              </a>
            );
          })}
        </div>

        {/* CTA Form */}
        <div
          className={`p-8 border border-slate-800 rounded-lg bg-gradient-to-br from-slate-900 to-slate-950 transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <h3 className="text-xl font-semibold text-white mb-6">Envíame un mensaje</h3>

          <form className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Tu nombre"
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 transition-colors"
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Tu email"
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 transition-colors"
              />
            </div>

            <div>
              <textarea
                placeholder="Tu mensaje"
                rows={4}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 transition-colors resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-slate-100 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
