import React from 'react';
import { Logo } from './Logo';
import { useLanguage } from '../context/LanguageContext';
import { Send, Instagram, Github, Linkedin, Heart } from 'lucide-react';

export const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#05080f] border-t border-slate-800/80 pt-16 pb-12 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-slate-800/60">
          
          {/* Col 1: Brand Logo & Description */}
          <div className="md:col-span-5 space-y-4">
            <Logo showTagline={true} size="md" />
            <p className="text-slate-400 text-xs sm:text-sm max-w-sm leading-relaxed pt-2">
              {t.footer.description}
            </p>
            <div className="pt-2 text-xs font-mono text-[#00F2FE]">
              NextApp.uz — Universal Adaptation System
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Bo'limlar / Навигация</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-[#00F2FE] transition-colors">{t.nav.services}</a></li>
              <li><a href="#portfolio" className="hover:text-[#00F2FE] transition-colors">{t.nav.portfolio}</a></li>
              <li><a href="#calculator" className="hover:text-[#00F2FE] transition-colors">{t.nav.calculator}</a></li>
              <li><a href="#process" className="hover:text-[#00F2FE] transition-colors">{t.nav.process}</a></li>
              <li><a href="#tech" className="hover:text-[#00F2FE] transition-colors">{t.nav.tech}</a></li>
              <li><a href="#contact" className="hover:text-[#00F2FE] transition-colors">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Col 3: Social & Telegram */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Ijtimoiy Tarmoqlar / Соцсети</h4>
            <div className="flex items-center space-x-3">
              <a
                href="https://t.me/NextAppUz"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[#00F2FE] hover:bg-[#00F2FE] hover:text-black transition-all"
                title="Telegram"
              >
                <Send className="w-5 h-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[#FF5E1E] hover:bg-[#FF5E1E] hover:text-white transition-all"
                title="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:bg-white hover:text-black transition-all"
                title="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-[#4FACFE] hover:bg-[#4FACFE] hover:text-black transition-all"
                title="LinkedIn"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
            <div className="text-xs text-slate-400">
              Telegram Chat: <a href="https://t.me/NextAppUz" className="text-[#00F2FE] font-bold">@NextAppUz</a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {currentYear} <span className="font-bold text-white">NextApp.uz</span>. {t.footer.rights}
          </div>
          <div className="flex items-center gap-1.5">
            <span>Yaratildi:</span>
            <Heart className="w-3.5 h-3.5 text-[#FF5E1E] fill-[#FF5E1E]" />
            <span className="font-semibold text-white">NextApp IT Studio</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
