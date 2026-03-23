'use client';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-slate-800 py-8 px-4">
      <div className="max-w-5xl mx-auto text-center">
        <p className="text-slate-400 text-sm mb-2">
          Diseñado y construido por Sebastian Developer. Hecho con React, Next.js y Tailwind CSS.
        </p>
        <p className="text-slate-500 text-xs">
          ©{currentYear} Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
