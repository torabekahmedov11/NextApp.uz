import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, CheckCircle } from 'lucide-react';

export const Process = () => {
  const { t } = useLanguage();

  return (
    <section id="process" className="py-24 relative bg-slate-950/80 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-[#6157FF] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.process.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.process.title}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {t.process.sub}
          </p>
        </div>

        {/* Process Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {t.process.steps.map((step, idx) => (
            <div
              key={idx}
              className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-[#00F2FE]/50 relative transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF5E1E] to-[#00F2FE] mb-4">
                  {step.num}
                </div>
                <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#00F2FE] transition-colors">
                  {step.title}
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  {step.desc}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800/60 flex items-center justify-end">
                <CheckCircle className="w-4 h-4 text-emerald-400 opacity-60 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
