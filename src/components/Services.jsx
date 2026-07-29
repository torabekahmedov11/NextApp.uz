import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe, Bot, Smartphone, Database, AppWindow, Palette, CheckCircle, ArrowUpRight, Sparkles } from 'lucide-react';

const iconMap = {
  Globe: Globe,
  Bot: Bot,
  Smartphone: Smartphone,
  Database: Database,
  AppWindow: AppWindow,
  Palette: Palette
};

export const Services = ({ onSelectService }) => {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 relative bg-[#080c14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-[#00F2FE] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.services.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.services.title}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {t.services.sub}
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {t.services.items.map((item) => {
            const IconComponent = iconMap[item.icon] || Globe;

            return (
              <div
                key={item.id}
                className="relative group glass-panel p-8 rounded-3xl border border-slate-800 hover:border-slate-700 glass-panel-hover flex flex-col justify-between"
              >
                {/* Popular Tag if applicable */}
                {item.popular && (
                  <div className="absolute -top-3 right-6 px-3 py-1 rounded-full bg-gradient-to-r from-[#FF5E1E] to-[#FF9F43] text-[10px] font-black uppercase text-white shadow-lg tracking-wider">
                    TOP XIZMAT
                  </div>
                )}

                <div>
                  {/* Icon Header */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700/80 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-[#00F2FE] transition-all">
                    <IconComponent className="w-7 h-7 text-[#00F2FE] group-hover:text-[#FF5E1E] transition-colors" />
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#00F2FE] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>

                  {/* Bullet Features */}
                  <ul className="space-y-2.5 mb-8">
                    {item.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-300">
                        <CheckCircle className="w-4 h-4 text-[#00F2FE] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Action Button */}
                <button
                  onClick={() => onSelectService(item.id)}
                  className="w-full flex items-center justify-between px-5 py-3 rounded-xl bg-slate-900/90 border border-slate-700/80 group-hover:bg-gradient-to-r group-hover:from-[#FF5E1E] group-hover:to-[#00F2FE] group-hover:border-transparent text-slate-200 group-hover:text-white font-bold text-sm transition-all duration-300"
                >
                  <span>{t.services.orderBtn}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
