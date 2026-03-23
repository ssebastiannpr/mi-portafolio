/**
 * 📚 EJEMPLOS DE PERSONALIZACIÓN AVANZADA
 * 
 * Usa estos ejemplos para agregar más funcionalidad a tu portafolio.
 */

// ============================================
// 1. AGREGAR FRAMER MOTION PARA ANIMACIONES
// ============================================

/**
 * npm install framer-motion
 * 
 * Ejemplo en Hero.tsx:
 */

/*
import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.h1 variants={itemVariants}>
        Sebastian Carballo
      </motion.h1>
      <motion.p variants={itemVariants}>
        Full Stack Developer
      </motion.p>
    </motion.section>
  );
}
*/

// ============================================
// 2. INTEGRAR EMAILJS PARA CONTACTO
// ============================================

/**
 * npm install @emailjs/browser
 * 
 * Ejemplo en Contact.tsx handleSubmit:
 */

/*
import emailjs from '@emailjs/browser';

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  
  try {
    await emailjs.sendForm(
      'YOUR_SERVICE_ID',
      'YOUR_TEMPLATE_ID',
      e.currentTarget,
      'YOUR_PUBLIC_KEY'
    );
    
    // Reset form
    e.currentTarget.reset();
    // Show toast notification
  } catch (error) {
    console.error('Error:', error);
  }
};

<form onSubmit={handleSubmit}>
  {/* Form fields */}
  <button type="submit">Enviar</button>
</form>
*/

// ============================================
// 3. AGREGAR SCROLL ANIMATIONS CON REACT
// ============================================

/**
 * npm install react-intersection-observer
 * 
 * Ejemplo:
 */

/*
import { useInView } from 'react-intersection-observer';

export default function Section() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section ref={ref}>
      <h2 className={inView ? 'opacity-100' : 'opacity-0'}>
        Visible cuando scroll
      </h2>
    </section>
  );
}
*/

// ============================================
// 4. AGREGAR DARK MODE TOGGLE
// ============================================

/**
 * Ejemplo completo:
 */

/*
'use client';

import { useEffect, useState } from 'react';

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <button onClick={() => setIsDark(!isDark)}>
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
*/

// ============================================
// 5. CREAR SECCIÓN DE BLOG
// ============================================

/**
 * src/app/components/Blog.tsx
 */

/*
'use client';

import { useState, useEffect, useRef } from 'react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
}

export default function Blog() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(ref.current!);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const posts: BlogPost[] = [
    {
      id: 1,
      title: 'Guía completa de Next.js 14',
      excerpt: 'Aprende todo sobre el nuevo App Router...',
      date: '2024-03-10',
      readTime: '8 min',
      category: 'Next.js',
    },
    {
      id: 2,
      title: 'PostgreSQL para principiantes',
      excerpt: 'Entendiendo las bases de datos relacionales...',
      date: '2024-03-05',
      readTime: '12 min',
      category: 'Database',
    },
  ];

  return (
    <section id="blog" className="py-20 px-4 bg-black" ref={ref}>
      <h2 className="section-title">Blog & Artículos</h2>
      
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {posts.map((post, idx) => (
          <article
            key={post.id}
            className={`card hover:border-slate-600 cursor-pointer transition-all duration-300 hover:scale-105 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
            style={{ transitionDelay: `${idx * 100}ms` }}
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-bold text-white flex-1">{post.title}</h3>
              <span className="ml-4 px-3 py-1 bg-slate-800 text-slate-300 text-xs rounded-full whitespace-nowrap">
                {post.category}
              </span>
            </div>
            
            <p className="text-slate-300 mb-4">{post.excerpt}</p>
            
            <div className="flex justify-between text-sm text-slate-500">
              <span>{new Date(post.date).toLocaleDateString('es-ES')}</span>
              <span>{post.readTime}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
*/

// ============================================
// 6. AGREGAR TESTEMONIOS/REVIEWS
// ============================================

/**
 * src/app/components/Testimonials.tsx
 */

/*
'use client';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Carlos López',
      role: 'CEO, TechCorp',
      text: 'Juan es un desarrollador excepcional. Entrega código de calidad y es muy profesional.',
      image: '👨‍💼',
    },
    {
      name: 'María García',
      role: 'Product Manager, StartupXYZ',
      text: 'Trabajar con Juan fue una excelente experiencia. Muy atento a los detalles.',
      image: '👩‍💼',
    },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 bg-slate-950">
      <h2 className="section-title">Lo que dicen de mí</h2>
      
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {testimonials.map((testimonial) => (
          <div key={testimonial.name} className="card">
            <div className="flex items-center gap-4 mb-4">
              <div className="text-4xl">{testimonial.image}</div>
              <div>
                <h4 className="text-white font-semibold">{testimonial.name}</h4>
                <p className="text-slate-400 text-sm">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-slate-300 italic">"{testimonial.text}"</p>
          </div>
        ))}
      </div>
    </section>
  );
}
*/

// ============================================
// 7. ESTADÍSTICAS / NÚMEROS
// ============================================

/**
 * src/app/components/Stats.tsx
 */

/*
'use client';

export default function Stats() {
  const stats = [
    { number: '50+', label: 'Proyectos Completados', icon: '🚀' },
    { number: '30+', label: 'Clientes Satisfechos', icon: '😊' },
    { number: '5+', label: 'Años de Experiencia', icon: '⭐' },
    { number: '100%', label: 'Dedicación', icon: '💪' },
  ];

  return (
    <section className="py-20 px-4 bg-black">
      <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="text-center card hover:border-slate-600"
          >
            <div className="text-5xl mb-4">{stat.icon}</div>
            <div className="text-3xl font-bold text-white mb-2">
              {stat.number}
            </div>
            <p className="text-slate-400">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
*/

// ============================================
// 8. SEO OPTIMIZACIÓN
// ============================================

/**
 * Actualizar metadata en layout.tsx o page.tsx:
 */

/*
export const metadata: Metadata = {
  title: 'Sebastian Developer - Full Stack Developer | React, Next.js, PostgreSQL',
  description: 'Portafolio profesional de Sebastian Developer. Especializado en desarrollo full stack con React, Next.js y PostgreSQL. Disponible para proyectos.',
  keywords: ['React', 'Next.js', 'Full Stack', 'Developer', 'PostgreSQL', 'Supabase', 'JavaScript', 'TypeScript'],
  authors: [
    {
      name: 'Sebastian Developer',
      url: 'https://tudominio.com',
    },
  ],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    url: 'https://tudominio.com',
    siteName: 'Sebastian Developer',
    title: 'Sebastian Developer - Full Stack Developer',
    description: 'Portafolio profesional de desarrollo full stack...',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sebastian Developer',
    description: 'Full Stack Developer...',
  },
};
*/

// ============================================
// 9. AGREGAR ANALYTICS (GOOGLE ANALYTICS)
// ============================================

/**
 * npm install @react-google-analytics/core
 * O usar directamente script en layout.tsx
 */

/*
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
></script>
<script
  dangerouslySetInnerHTML={{
    __html: `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'G-XXXXXXXXXX');
    `,
  }}
/>
*/

// ============================================
// 10. VARIABLE DE ENTORNO
// ============================================

/**
 * Crear archivo .env.local
 */

/*
NEXT_PUBLIC_EMAIL_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAIL_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAIL_PUBLIC_KEY=your_public_key
DATABASE_URL=postgresql://user:password@host:port/dbname
*/

export {}
