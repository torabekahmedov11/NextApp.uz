import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ProjectModal } from './ProjectModal';
import { Sparkles, ArrowUpRight } from 'lucide-react';

export const Portfolio = () => {
  const { t, lang } = useLanguage();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);

  const projectsData = [
    {
      id: "p1",
      category: "web",
      categoryLabel: lang === 'uz' ? "Veb-Sayt" : "Веб-Сайт",
      title: "NextMarket - E-Commerce Platform",
      description: lang === 'uz' 
        ? "Zamonaviy ko'p tarmoqli internet do'kon. Click, Payme to'lov tizimlari va avtomatlashtirilgan kuryer yetkazish paneli integratsiya qilingan."
        : "Современный многофункциональный интернет-магазин с интеграцией платежей Click/Payme и автоматизированной панелью доставки.",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80",
      client: "NextMarket Tashkent",
      duration: "14 kun / дней",
      tech: ["React", "Node.js", "PostgreSQL", "Payme API"],
      highlights: ["Tezkor qidiruv va savat", "SMS xabarnomalar", "Admin dashboard", "SEO 98/100"],
      link: "https://t.me/NextAppUz"
    },
    {
      id: "p2",
      category: "bot",
      categoryLabel: "Telegram Bot",
      title: "AutoDrive Uz - Avtosalon Boti",
      description: lang === 'uz'
        ? "Avtomobillar katalogi, lizing kalkulyatori va onlayn test-drayvga yozilish funksiyalariga ega professional Telegram bot."
        : "Профессиональный Telegram-бот с каталогом автомобилей, лизинговым калькулятором и записью на тест-драйв.",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
      client: "AutoDrive Leasing",
      duration: "6 kun / дней",
      tech: ["Python", "aiogram 3", "Redis", "PostgreSQL"],
      highlights: ["10,000+ faol foydalanuvchi", "Avtomatik hisob-kitob", "Admin bildirishnomalar"],
      link: "https://t.me/NextAppUz"
    },
    {
      id: "p3",
      category: "miniapp",
      categoryLabel: "Telegram Mini App",
      title: "FastFood Mini App Market",
      description: lang === 'uz'
        ? "Telegram ichida ishlovchi oziq-ovqat va taomlar buyurtma qilish Web App'i. Telegram profil orqali tezkor kirish va GPS joylashuv."
        : "Интерактивное Mini App для заказа еды прямо внутри Telegram с определением геопозиции и быстрой оплатой.",
      image: "https://images.unsplash.com/photo-1526367790999-0150786686a2?auto=format&fit=crop&w=800&q=80",
      client: "BurgerExpress",
      duration: "9 kun / дней",
      tech: ["React", "Telegram Web App API", "TailwindCSS"],
      highlights: ["Silliq animatsiyalar", "Geolokatsiya integratsiyasi", "Telegram To'lovlar"],
      link: "https://t.me/NextAppUz"
    },
    {
      id: "p4",
      category: "crm",
      categoryLabel: "CRM Tizim",
      title: "EduControl - O'quv Markaz CRM",
      description: lang === 'uz'
        ? "O'quv markazlari uchun o'quvchilar davomati, to'lovlar monitoringi, o'qituvchilar maoshi va SMS bildirishnomalar paneli."
        : "CRM-система для учебных центров: учет посещаемости, финансовый мониторинг, зарплаты учителей и автоматические SMS.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      client: "EduControl Academy",
      duration: "18 kun / дней",
      tech: ["Next.js", "Django REST", "PostgreSQL", "Eskiz SMS"],
      highlights: ["Ko'p filialli tizim", "Moliyaviy hisobotlar", "Abonementlar nazorati"],
      link: "https://t.me/NextAppUz"
    },
    {
      id: "p5",
      category: "mobile",
      categoryLabel: "Android & iOS",
      title: "ExpressTaxi Driver App",
      description: lang === 'uz'
        ? "Haydovchilar va yo'lovchilar uchun geolokatsiyali, xaritali va tezkor buyurtma qabul qilish Android mobil ilovasi."
        : "Мобильное приложение для водителей и пассажиров с навигацией в реальном времени и приемом заказов.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
      client: "ExpressTaxi LLC",
      duration: "21 kun / дней",
      tech: ["Flutter", "Firebase", "Google Maps API", "WebSockets"],
      highlights: ["Onlayn GPS kuzatuv", "Haydovchi balansi", "Push-xabarnomalar"],
      link: "https://t.me/NextAppUz"
    },
    {
      id: "p6",
      category: "uiux",
      categoryLabel: "UI/UX Design",
      title: "FinTech NeoBank Mobile UI",
      description: lang === 'uz'
        ? "Bank ilovalari va kripto hamyonlar uchun zamonaviy dark-mode interfeys dizayni va interaktiv Figma prototipi."
        : "Современный UI/UX дизайн мобильного банк-клиента и криптовалютного кошелька в темных тонах.",
      image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&w=800&q=80",
      client: "NeoBank International",
      duration: "5 kun / дней",
      tech: ["Figma", "Design System", "Prototyping"],
      highlights: ["Pixel Perfect dizayn", "Micro-animations", "iOS & Android Kit"],
      link: "https://t.me/NextAppUz"
    }
  ];

  const filteredProjects = activeTab === 'all' 
    ? projectsData 
    : projectsData.filter(p => p.category === activeTab);

  const categories = [
    { key: 'all', label: t.portfolio.all },
    { key: 'web', label: t.portfolio.web },
    { key: 'bot', label: t.portfolio.bot },
    { key: 'miniapp', label: t.portfolio.miniapp },
    { key: 'crm', label: t.portfolio.crm },
    { key: 'mobile', label: t.portfolio.mobile },
  ];

  return (
    <section id="portfolio" className="py-16 md:py-24 relative bg-[#080c14]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-[#00F2FE] uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.portfolio.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.portfolio.title}
          </h2>
          <p className="text-slate-400 text-sm sm:text-lg">
            {t.portfolio.sub}
          </p>
        </div>

        {/* Category Filter Tabs (Swipeable on Mobile) */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-4 sm:pb-0 mb-8 sm:mb-12 -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveTab(cat.key)}
              className={`shrink-0 px-4 sm:px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                activeTab === cat.key
                  ? 'bg-gradient-to-r from-[#FF5E1E] to-[#00F2FE] text-white shadow-lg shadow-[#FF5E1E]/20'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group glass-panel rounded-3xl overflow-hidden border border-slate-800/90 hover:border-slate-700 glass-panel-hover flex flex-col justify-between"
            >
              
              {/* Card Image Banner */}
              <div className="relative h-48 sm:h-52 overflow-hidden bg-slate-900">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a] via-transparent to-transparent"></div>
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-full bg-slate-900/95 border border-slate-700 text-[10px] sm:text-[11px] font-bold text-[#00F2FE]">
                    {project.categoryLabel}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-[#00F2FE] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-xs line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {project.tech.map((tItem, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded-md bg-slate-800/90 text-[10px] font-mono text-slate-300 border border-slate-700/60"
                    >
                      {tItem}
                    </span>
                  ))}
                </div>

                {/* Card Action Button */}
                <div className="pt-3 border-t border-slate-800">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-900 border border-slate-700/80 text-xs font-bold text-slate-200 hover:text-white hover:bg-slate-800 hover:border-[#00F2FE] active:scale-98 transition-all"
                  >
                    <span>{t.portfolio.detailsBtn}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#00F2FE]" />
                  </button>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Pop-up Details Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

    </section>
  );
};
