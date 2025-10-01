
import React, { useState, useEffect } from 'react';
import { Globe, Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#concepto', label: 'Concepto' },
  { href: '#filosofia', label: 'Filosofía' },
  { href: '#santuario', label: 'Santuario' },
  { href: '#inteligencia', label: 'IA' },
  { href: '#vision', label: 'Visión' },
  { href: '#equipo', label: 'Equipo' },
  { href: '#contacto', label: 'Contacto' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || isOpen ? 'bg-white/95 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <a href="#hero" className={`text-2xl font-bold transition-colors duration-300 ${scrolled || isOpen ? 'text-slate-800' : 'text-white'}`}>MION</a>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={`text-sm tracking-wider uppercase transition-colors duration-300 ${scrolled ? 'text-slate-600 hover:text-emerald-700' : 'text-white/80 hover:text-white'}`}>{link.label}</a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-4">
              <div className="relative">
                  <Globe className={`w-5 h-5 transition-colors duration-300 ${scrolled ? 'text-slate-600' : 'text-white/80'}`}/>
              </div>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className={`transition-colors duration-300 ${scrolled ? 'text-slate-800' : 'text-white'}`}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
        
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-slate-200">
            <div className="flex flex-col space-y-4">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} onClick={() => setIsOpen(false)} className="text-slate-700 hover:text-emerald-700 text-center">{link.label}</a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
