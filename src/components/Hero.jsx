import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { LogoIcon } from './Logo';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const Hero = ({ onOpenCalculator }) => {
  const { t } = useLanguage();

  return (
    <section className="relative pt-28 pb-16 md:pt-44 md:pb-32 overflow-hidden bg-grid-pattern">
      
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] bg-gradient-to-tr from-[#FF5E1E]/20 via-[#00F2FE]/15 to-[#6157FF]/20 rounded-full blur-[90px] sm:blur-[120px] pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute top-10 right-5 w-64 sm:w-96 h-64 sm:h-96 bg-[#00F2FE]/10 rounded-full blur-[80px] sm:blur-[100px] pointer-events-none -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-700/80 shadow-inner">
              <Sparkles className="w-4 h-4 text-[#00F2FE]" />
              <span className="text-xs sm:text-sm font-semibold text-slate-200">
                {t.hero.badge}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.18] text-white">
              {t.hero.titleStart}{' '}
              <span className="text-gradient-primary">
                {t.hero.titleHighlight}
              </span>{' '}
              {t.hero.titleEnd}
            </h1>

            {/* Description */}
            <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              {t.hero.description}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <button
                onClick={onOpenCalculator}
                className="w-full sm:w-auto flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-gradient-to-r from-[#FF5E1E] via-[#FF7A00] to-[#00F2FE] text-white font-bold text-base shadow-lg shadow-[#FF5E1E]/25 active:scale-98 transition-all duration-300"
              >
                <span>{t.hero.btnPrimary}</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href="#portfolio"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate-900/80 border border-slate-700/80 hover:border-[#00F2FE] text-slate-200 font-semibold text-base hover:bg-slate-800 active:scale-98 transition-all duration-300"
              >
                <span>{t.hero.btnSecondary}</span>
              </a>
            </div>

            {/* Metrics & Features Highlights */}
            <div className="pt-6 sm:pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-2 sm:gap-4 text-center lg:text-left">
              <div>
                <div className="text-xl sm:text-3xl font-black text-white">50+</div>
                <div className="text-[11px] sm:text-sm text-slate-400 font-medium">{t.hero.stats.projects}</div>
              </div>
              <div>
                <div className="text-xl sm:text-3xl font-black text-[#00F2FE]">99.8%</div>
                <div className="text-[11px] sm:text-sm text-slate-400 font-medium">{t.hero.stats.satisfaction}</div>
              </div>
              <div>
                <div className="text-xl sm:text-3xl font-black text-[#FF5E1E]">24/7</div>
                <div className="text-[11px] sm:text-sm text-slate-400 font-medium">{t.hero.stats.support}</div>
              </div>
            </div>

          </div>

          {/* Right Visual Card - Modern Tech Dashboard Mockup */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Card Frame */}
              <div className="glass-panel p-5 sm:p-8 rounded-3xl border border-slate-700/60 shadow-2xl relative overflow-hidden group">
                
                {/* Top Window Header */}
                <div className="flex items-center justify-between pb-4 sm:pb-6 border-b border-slate-800">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  <div className="text-[11px] sm:text-xs font-mono text-slate-400 bg-slate-900/80 px-3 py-1 rounded-full border border-slate-800">
                    NextApp.uz // System Active
                  </div>
                </div>

                {/* Animated Logo Core Feature */}
                <div className="py-8 sm:py-10 flex flex-col items-center justify-center text-center space-y-5 sm:space-y-6">
                  
                  <div className="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-[#080c14] border border-slate-700/80 shadow-2xl animate-float">
                    <LogoIcon className="w-20 h-20 sm:w-24 sm:h-24" />
                    <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FF5E1E] to-[#00F2FE] text-[10px] font-black tracking-widest uppercase text-white shadow-lg whitespace-nowrap">
                      Harakatni Boshlang
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-lg sm:text-xl font-bold text-white">Universal Adaptation System</div>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                      Web, Telegram Bot, Mini App, CRM va Android ilovalar uchun bitta yaxlit platforma.
                    </p>
                  </div>

                  {/* Feature Badges */}
                  <div className="w-full grid grid-cols-2 gap-2 pt-2 text-left">
                    <div className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] sm:text-xs font-medium text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00F2FE] shrink-0" />
                      <span className="truncate">Web & CRM</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] sm:text-xs font-medium text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF5E1E] shrink-0" />
                      <span className="truncate">Telegram Mini App</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] sm:text-xs font-medium text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FF5E1E] shrink-0" />
                      <span className="truncate">Android & iOS</span>
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 p-2 sm:p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-[11px] sm:text-xs font-medium text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#00F2FE] shrink-0" />
                      <span className="truncate">Fast Integratsiya</span>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
