import Navigation from './components/Navigation';
import Hero from './components/Hero';
import SectionDivider from './components/SectionDivider';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

export const metadata = {
  title: 'Sebastian Developer - Full Stack Developer',
  description: 'Portafolio de Sebastian Developer. Especializado en React, Next.js, PostgreSQL y Supabase.',
  openGraph: {
    title: 'Sebastian Developer - Full Stack Developer',
    description: 'Portafolio profesional de desarrollador full stack.',
    type: 'website',
  },
};

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">
      <Navigation />
      <Hero />
      <SectionDivider />
      <About />
      <SectionDivider />
      <Skills />
      <SectionDivider />
      <Projects />
      <SectionDivider />
      <Contact />
      <Footer />
    </main>
  );
}
