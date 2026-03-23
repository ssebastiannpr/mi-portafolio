import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Sebastian Developer - Full Stack Developer',
  description: 'Portafolio profesional de desarrollo full stack con React, Next.js y PostgreSQL.',
  viewport: 'width=device-width, initial-scale=1',
  authors: [{ name: 'Sebastian Developer' }],
  keywords: ['React', 'Next.js', 'Full Stack', 'Developer', 'PostgreSQL', 'Supabase'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.className} antialiased bg-black text-white`}>
        {children}
      </body>
    </html>
  );
}
