import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Cpu, Code2, Server, Database, Cloud, Smartphone } from 'lucide-react';

export const TechStack = () => {
  const { t } = useLanguage();

  const techCategories = [
    {
      title: "Frontend & Web",
      icon: Code2,
      color: "text-[#00F2FE]",
      items: ["React 18", "Next.js", "Vite", "TailwindCSS", "TypeScript", "HTML5/CSS3"]
    },
    {
      title: "Backend & Bot Engine",
      icon: Server,
      color: "text-[#FF5E1E]",
      items: ["Python 3.12", "aiogram 3", "Node.js", "FastAPI", "Django REST", "Go"]
    },
    {
      title: "Mobile & Apps",
      icon: Server,
      color: "text-[#6157FF]",
      items: ["Android SDK", "Flutter", "Kotlin", "React Native", "Telegram WebApp API"]
    },
    {
      title: "Database & Cloud",
      icon: Database,
      color: "text-[#FF9F43]",
      items: ["PostgreSQL", "Redis", "MongoDB", "Docker", "Nginx", "Linux Server"]
    }
  ];

  return (
    <section id="tech" className="py-24 relative bg-[#080c14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-[#00F2FE] uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>{t.tech.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.tech.title}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {t.tech.sub}
          </p>
        </div>

        {/* Tech Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {techCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-slate-700 transition-all group"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                    <Icon className={`w-6 h-6 ${cat.color}`} />
                  </div>
                  <h3 className="text-base font-bold text-white">{cat.title}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item, i) => (
                    <span
                      key={i}
                      className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-xs font-mono font-medium text-slate-300 group-hover:border-slate-700 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
