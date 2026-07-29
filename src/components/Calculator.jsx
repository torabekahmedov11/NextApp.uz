import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Calculator as CalcIcon, CheckSquare, Square, Clock, DollarSign, Send, ShieldCheck, Sparkles } from 'lucide-react';

export const Calculator = ({ selectedServiceId = "web", onRequestQuote }) => {
  const { t, lang } = useLanguage();

  const serviceOptions = [
    { id: "web", title: lang === 'uz' ? "Veb-sayt yaratish" : "Разработка веб-сайта", basePrice: 250, baseDays: 7 },
    { id: "bot", title: lang === 'uz' ? "Telegram Bot" : "Telegram-бот", basePrice: 150, baseDays: 4 },
    { id: "miniapp", title: lang === 'uz' ? "Telegram Mini App" : "Telegram Mini App", basePrice: 300, baseDays: 8 },
    { id: "crm", title: lang === 'uz' ? "CRM / ERP Tizim" : "CRM / ERP Система", basePrice: 500, baseDays: 14 },
    { id: "mobile", title: lang === 'uz' ? "Android & Mobil Ilova" : "Мобильное Приложение", basePrice: 400, baseDays: 12 },
    { id: "uiux", title: lang === 'uz' ? "UI/UX & Dizayn" : "UI/UX и Дизайн", basePrice: 150, baseDays: 5 }
  ];

  const featureOptions = [
    { id: "admin", label: t.calculator.features.admin, price: 100, days: 2 },
    { id: "payment", label: t.calculator.features.payment, price: 80, days: 2 },
    { id: "multilang", label: t.calculator.features.multilang, price: 70, days: 1 },
    { id: "seo", label: t.calculator.features.seo, price: 60, days: 1 },
    { id: "support", label: t.calculator.features.support, price: 100, days: 0 }
  ];

  const speedOptions = [
    { id: "standard", label: lang === 'uz' ? "Standart Rejim" : "Стандартный режим", multiplier: 1, dayDivider: 1 },
    { id: "fast", label: lang === 'uz' ? "Tezkor (Fast +25%)" : "Быстрый (Fast +25%)", multiplier: 1.25, dayDivider: 1.4 },
    { id: "express", label: lang === 'uz' ? "Express VIP (Super Tez)" : "Экспресс VIP (Супер быстро)", multiplier: 1.5, dayDivider: 2 }
  ];

  const [activeService, setActiveService] = useState(selectedServiceId);
  const [selectedFeatures, setSelectedFeatures] = useState(["admin", "payment"]);
  const [speed, setSpeed] = useState("standard");

  useEffect(() => {
    if (selectedServiceId) {
      setActiveService(selectedServiceId);
    }
  }, [selectedServiceId]);

  const toggleFeature = (fId) => {
    setSelectedFeatures(prev =>
      prev.includes(fId) ? prev.filter(id => id !== fId) : [...prev, fId]
    );
  };

  const currentServiceObj = serviceOptions.find(s => s.id === activeService) || serviceOptions[0];
  const currentSpeedObj = speedOptions.find(sp => sp.id === speed) || speedOptions[0];

  const featuresPriceSum = selectedFeatures.reduce((acc, fId) => {
    const feat = featureOptions.find(f => f.id === fId);
    return acc + (feat ? feat.price : 0);
  }, 0);

  const featuresDaysSum = selectedFeatures.reduce((acc, fId) => {
    const feat = featureOptions.find(f => f.id === fId);
    return acc + (feat ? feat.days : 0);
  }, 0);

  const rawPrice = (currentServiceObj.basePrice + featuresPriceSum) * currentSpeedObj.multiplier;
  const totalPriceUSD = Math.round(rawPrice);
  const totalPriceUZS = (totalPriceUSD * 12800).toLocaleString('uz-UZ');

  const rawDays = (currentServiceObj.baseDays + featuresDaysSum) / currentSpeedObj.dayDivider;
  const totalDays = Math.max(2, Math.round(rawDays));

  const handleSendTelegram = () => {
    const selectedFeatureNames = selectedFeatures
      .map(fId => featureOptions.find(f => f.id === fId)?.label)
      .filter(Boolean)
      .join(', ');

    const text = encodeURIComponent(
      `🚀 *NEXTAPP.UZ - Yangi Loyiha Buyurtmasi*\n\n` +
      `📌 *Xizmat turi:* ${currentServiceObj.title}\n` +
      `🛠 *Funksiyalar:* ${selectedFeatureNames || 'Standart'}\n` +
      `⚡ *Tezlik:* ${currentSpeedObj.label}\n` +
      `💰 *Taxminiy narx:* $${totalPriceUSD} (${totalPriceUZS} so'm)\n` +
      `⏱ *Bajarilish muddati:* ~${totalDays} ${t.calculator.days}\n\n` +
      `Aloqaga chiqishingizni so'rayman!`
    );

    window.open(`https://t.me/NextAppUz?text=${text}`, '_blank');
  };

  return (
    <section id="calculator" className="py-24 relative bg-slate-950/60 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-[#FF5E1E] uppercase tracking-wider">
            <CalcIcon className="w-3.5 h-3.5" />
            <span>{t.calculator.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.calculator.title}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {t.calculator.sub}
          </p>
        </div>

        {/* Calculator Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Inputs (Steps 1, 2, 3) */}
          <div className="lg:col-span-7 space-y-8 glass-panel p-6 sm:p-8 rounded-3xl border border-slate-800">
            
            {/* Step 1: Select Service */}
            <div>
              <h3 className="text-base font-bold text-slate-200 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#FF5E1E] text-white text-xs flex items-center justify-center font-black">1</span>
                <span>{t.calculator.step1}</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {serviceOptions.map((srv) => (
                  <button
                    key={srv.id}
                    onClick={() => setActiveService(srv.id)}
                    className={`p-3.5 rounded-xl border text-left text-xs sm:text-sm font-semibold transition-all ${
                      activeService === srv.id
                        ? 'bg-gradient-to-r from-[#FF5E1E]/20 to-[#00F2FE]/20 border-[#00F2FE] text-white shadow-md'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    {srv.title}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Features */}
            <div>
              <h3 className="text-base font-bold text-slate-200 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#00F2FE] text-black text-xs flex items-center justify-center font-black">2</span>
                <span>{t.calculator.step2}</span>
              </h3>
              <div className="space-y-2.5">
                {featureOptions.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <div
                      key={feat.id}
                      onClick={() => toggleFeature(feat.id)}
                      className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-slate-900 border-[#00F2FE]/60 text-white'
                          : 'bg-slate-900/40 border-slate-800/80 text-slate-400 hover:bg-slate-900/80'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5 text-[#00F2FE]" />
                        ) : (
                          <Square className="w-5 h-5 text-slate-600" />
                        )}
                        <span className="text-xs sm:text-sm font-medium">{feat.label}</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-[#FF5E1E]">+${feat.price}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Speed Options */}
            <div>
              <h3 className="text-base font-bold text-slate-200 mb-4 flex items-center gap-2">
                <span className="w-6 h-6 rounded-full bg-[#6157FF] text-white text-xs flex items-center justify-center font-black">3</span>
                <span>{t.calculator.step3}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {speedOptions.map((sp) => (
                  <button
                    key={sp.id}
                    onClick={() => setSpeed(sp.id)}
                    className={`p-3 rounded-xl border text-xs font-semibold text-center transition-all ${
                      speed === sp.id
                        ? 'bg-[#6157FF]/20 border-[#6157FF] text-white shadow-md'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Estimated Output Card */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="glass-panel p-8 rounded-3xl border border-slate-700/80 bg-gradient-to-b from-slate-900 via-slate-900 to-[#080c14] shadow-2xl space-y-6">
              
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  {t.calculator.resultTitle}
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#00F2FE]/10 border border-[#00F2FE]/30 text-[10px] font-bold text-[#00F2FE]">
                  NextApp.uz Live
                </span>
              </div>

              {/* Price Display */}
              <div className="space-y-1">
                <div className="text-xs text-slate-400 font-medium">{t.calculator.estimatedPrice}</div>
                <div className="flex items-baseline gap-3">
                  <span className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF5E1E] via-[#00F2FE] to-white">
                    ${totalPriceUSD}
                  </span>
                  <span className="text-sm font-mono text-slate-400">
                    (~{totalPriceUZS} UZS)
                  </span>
                </div>
              </div>

              {/* Time Display */}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#00F2FE]" />
                  <span className="text-xs sm:text-sm font-medium text-slate-300">{t.calculator.estimatedTime}</span>
                </div>
                <span className="text-base font-bold text-white">
                  ~{totalDays} {t.calculator.days}
                </span>
              </div>

              {/* Submit via Telegram Button */}
              <button
                onClick={handleSendTelegram}
                className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl bg-gradient-to-r from-[#00F2FE] via-[#4FACFE] to-[#FF5E1E] text-slate-950 font-black text-base shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
              >
                <Send className="w-5 h-5 text-slate-950 fill-slate-950" />
                <span>{t.calculator.submitBtn}</span>
              </button>

              <div className="pt-2 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>{t.calculator.guarantee}</span>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
