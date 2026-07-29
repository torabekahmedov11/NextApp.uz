import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X, ChevronRight } from 'lucide-react';

export const Navbar = ({ onOpenCalculator }) => {
  const { lang, t, toggleLanguage } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const navLinks = [
    { href: "#services", label: t.nav.services },
    { href: "#portfolio", label: t.nav.portfolio },
    { href: "#calculator", label: t.nav.calculator },
    { href: "#process", label: t.nav.process },
    { href: "#tech", label: t.nav.tech },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-[#080c14]/95 backdrop-blur-xl border-b border-slate-800/80 py-3 shadow-2xl' 
        : 'bg-[#080c14]/60 backdrop-blur-md py-4 md:py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#" className="flex items-center shrink-0">
            <Logo showTagline={true} size="md" />
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-[#00F2FE] transition-colors py-1 px-3 rounded-lg hover:bg-slate-800/50"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Controls: Lang Switcher & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            
            {/* Language Switcher Button */}
            <div className="flex items-center bg-slate-900/90 border border-slate-700/80 rounded-full p-1 text-xs font-bold">
              <button
                onClick={() => toggleLanguage('uz')}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  lang === 'uz' 
                    ? 'bg-gradient-to-r from-[#FF5E1E] to-[#FF9F43] text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                UZ
              </button>
              <button
                onClick={() => toggleLanguage('ru')}
                className={`px-3 py-1.5 rounded-full transition-all ${
                  lang === 'ru' 
                    ? 'bg-gradient-to-r from-[#00F2FE] to-[#6157FF] text-white shadow-md' 
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                RU
              </button>
            </div>

            {/* Action CTA Button */}
            <button
              onClick={onOpenCalculator}
              className="relative group overflow-hidden rounded-full p-[2px] focus:outline-none"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-[#FF5E1E] via-[#00F2FE] to-[#6157FF] rounded-full group-hover:opacity-90 transition-opacity"></span>
              <span className="relative flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#080c14] text-sm font-bold text-white transition-all duration-300 group-hover:bg-transparent">
                <span>{t.nav.ctaButton}</span>
                <ChevronRight className="w-4 h-4 text-[#00F2FE] group-hover:translate-x-1 transition-transform" />
              </span>
            </button>

          </div>

          {/* Mobile Right Controls */}
          <div className="md:hidden flex items-center space-x-2.5">
            
            {/* Mobile Lang Toggle */}
            <div className="flex items-center bg-slate-900 border border-slate-700 rounded-full p-0.5 text-xs font-bold">
              <button
                onClick={() => toggleLanguage('uz')}
                className={`px-2.5 py-1 rounded-full text-[11px] ${lang === 'uz' ? 'bg-[#FF5E1E] text-white shadow' : 'text-slate-400'}`}
              >
                UZ
              </button>
              <button
                onClick={() => toggleLanguage('ru')}
                className={`px-2.5 py-1 rounded-full text-[11px] ${lang === 'ru' ? 'bg-[#00F2FE] text-black shadow' : 'text-slate-400'}`}
              >
                RU
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
              className="p-2 rounded-xl bg-slate-900 border border-slate-700/80 text-slate-200 hover:text-white active:scale-95 transition-all"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#00F2FE]" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Full-Screen Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 top-[65px] z-40 bg-[#080c14]/98 backdrop-blur-2xl border-b border-slate-800 px-6 py-6 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200">
          
          <div className="space-y-3 pt-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 pb-2 border-b border-slate-800">
              Menyu / Меню
            </div>

            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between px-4 py-3.5 text-base font-semibold text-slate-200 hover:text-white hover:bg-slate-900/80 rounded-2xl border border-transparent hover:border-slate-800 transition-all active:bg-slate-900"
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>

          {/* Bottom Action CTA in Drawer */}
          <div className="pt-6 border-t border-slate-800 space-y-4 pb-8">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCalculator();
              }}
              className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#FF5E1E] via-[#FF7A00] to-[#00F2FE] text-white font-bold text-base shadow-xl active:scale-95 transition-all"
            >
              <span>{t.nav.ctaButton}</span>
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="text-center text-xs font-mono text-slate-400">
              NextApp.uz — Harakatni Boshlang
            </div>
          </div>

        </div>
      )}
    </header>
  );
};
