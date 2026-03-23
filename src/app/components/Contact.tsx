'use client';

import { useState, useEffect, useRef } from 'react';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import { supabase } from '../../lib/supabase';

const Contact = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const { error } = await supabase
        .from('messages')
        .insert([
          { 
            name: formData.name, 
            email: formData.email, 
            message: formData.message 
          }
        ]);

      if (error) throw error;

      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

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

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                placeholder="Tu nombre"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 transition-colors disabled:opacity-50"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Tu email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 transition-colors disabled:opacity-50"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <textarea
                placeholder="Tu mensaje"
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-slate-500 transition-colors resize-none disabled:opacity-50"
                disabled={isSubmitting}
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-slate-100 transition-all duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100"
            >
              {isSubmitting ? 'Enviando...' : 'Enviar Mensaje'}
            </button>

            {submitStatus === 'success' && (
              <p className="text-green-500 text-center mt-4">¡Mensaje enviado con éxito!</p>
            )}
            {submitStatus === 'error' && (
              <p className="text-red-500 text-center mt-4">Hubo un error al enviar el mensaje. Inténtalo de nuevo.</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
