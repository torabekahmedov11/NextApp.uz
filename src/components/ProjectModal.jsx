import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { X, ExternalLink, Calendar, CheckCircle2, Tag, User } from 'lucide-react';

export const ProjectModal = ({ project, onClose }) => {
  const { t } = useLanguage();

  useEffect(() => {
    if (project) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [project]);

  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl glass-panel bg-[#080c14]/95 border border-slate-700/80 rounded-3xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-0.5 rounded-full bg-[#00F2FE]/10 border border-[#00F2FE]/30 text-[10px] sm:text-xs font-bold text-[#00F2FE]">
              {project.categoryLabel}
            </span>
            <h3 className="text-base sm:text-xl font-bold text-white truncate max-w-[200px] sm:max-w-none">{project.title}</h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="p-2 rounded-full bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 active:scale-95 transition-all shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 flex-1">
          
          {/* Main Visual Image Banner */}
          <div className="relative h-48 sm:h-80 rounded-2xl overflow-hidden border border-slate-800 group">
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-transparent to-transparent"></div>
          </div>

          {/* Project Overview */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Loyiha Haqida / О Проекте</h4>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{project.description}</p>
          </div>

          {/* Key Deliverables / Features */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">Amalga Oshirilgan Ishlar / Реализовано</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.highlights.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-200 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-[#00F2FE] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Metadata Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 pt-3 border-t border-slate-800">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
                <User className="w-3.5 h-3.5 text-[#FF5E1E]" />
                <span>{t.portfolio.modal.client}</span>
              </div>
              <div className="text-xs font-bold text-white">{project.client}</div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
                <Calendar className="w-3.5 h-3.5 text-[#00F2FE]" />
                <span>{t.portfolio.modal.duration}</span>
              </div>
              <div className="text-xs font-bold text-white">{project.duration}</div>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mb-1">
                <Tag className="w-3.5 h-3.5 text-[#6157FF]" />
                <span>{t.portfolio.modal.tech}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {project.tech.map((tItem, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-slate-300">
                    {tItem}
                  </span>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Modal Footer Action */}
        <div className="p-4 sm:p-6 border-t border-slate-800 bg-slate-900/80 flex items-center justify-between gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700 active:scale-95 transition-all"
          >
            Yopish / Закрыть
          </button>
          
          <a
            href={project.link || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF5E1E] to-[#00F2FE] text-white text-xs font-bold hover:shadow-lg active:scale-95 transition-all"
          >
            <span>{t.portfolio.modal.visit}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

      </div>
    </div>
  );
};
