'use client';

import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Gallery from '@/components/Gallery';
import Contact from '@/components/Contact';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <main className="relative min-h-screen bg-background text-foreground selection:bg-black selection:text-white">
      {/* Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent origin-left z-50"
        style={{ scaleX }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-40 px-6 py-6 flex justification-center pointer-events-none">
        <div className="hidden md:flex items-center gap-8 bg-white/70 backdrop-blur-md px-8 py-3 rounded-full border border-black/5 pointer-events-auto hover:border-black/20 transition-colors duration-300 shadow-sm">
          {['Hero', 'About', 'Gallery', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase() === 'hero' ? 'top' : item.toLowerCase())}
              className="text-sm font-medium text-gray-600 hover:text-black hover:text-accent transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden w-full flex justify-between pointer-events-auto">
          <span className="font-bold text-xl tracking-tighter text-black">FTAD</span>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-black">
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-0 z-30 bg-white/95 flex flex-col items-center justify-center gap-8 md:hidden text-black"
        >
          {['Hero', 'About', 'Gallery', 'Contact'].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase() === 'hero' ? 'top' : item.toLowerCase())}
              className="text-2xl font-bold text-black hover:text-accent"
            >
              {item}
            </button>
          ))}
        </motion.div>
      )}

      {/* Sections */}
      <div id="top">
        <Hero />
      </div>
      <About />
      <Gallery />
      <Contact />

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-black/5 bg-gray-50">
        <p>&copy; {new Date().getFullYear()} FTAD. All rights reserved.</p>
      </footer>
    </main>
  );
}
