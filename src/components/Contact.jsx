import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, Phone, MessageSquare, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';

export const Contact = () => {
  const { t, lang } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'web',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    const serviceName = formData.service === 'web' ? 'Veb-sayt' 
      : formData.service === 'bot' ? 'Telegram Bot' 
      : formData.service === 'miniapp' ? 'Telegram Mini App'
      : formData.service === 'crm' ? 'CRM Tizim'
      : formData.service === 'mobile' ? 'Android / Mobil Ilova' : 'UI/UX Dizayn';

    const text = encodeURIComponent(
      `📩 *NEXTAPP.UZ - Aloqa Formasi*\n\n` +
      `👤 *Ism:* ${formData.name}\n` +
      `📞 *Tel:* ${formData.phone}\n` +
      `📌 *Xizmat:* ${serviceName}\n` +
      `💬 *Xabar:* ${formData.message || "Izoh yo'q"}`
    );

    setTimeout(() => {
      window.open(`https://t.me/NextAppUz?text=${text}`, '_blank');
      setSubmitted(false);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 relative bg-slate-950/90 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-bold text-[#FF5E1E] uppercase tracking-wider">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t.contact.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            {t.contact.title}
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            {t.contact.sub}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Direct Contact Details */}
          <div className="lg:col-span-5 space-y-8 glass-panel p-8 rounded-3xl border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-6">
              {t.contact.directContact}
            </h3>

            <div className="space-y-6">
              
              {/* Telegram */}
              <a
                href="https://t.me/NextAppUz"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-[#00F2FE] transition-all group"
              >
                <div className="p-3 rounded-xl bg-[#00F2FE]/10 text-[#00F2FE] group-hover:scale-110 transition-transform">
                  <Send className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Telegram (24/7):</div>
                  <div className="text-base font-bold text-white group-hover:text-[#00F2FE] transition-colors">
                    {t.contact.telegramUser}
                  </div>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+998900000000"
                className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-[#FF5E1E] transition-all group"
              >
                <div className="p-3 rounded-xl bg-[#FF5E1E]/10 text-[#FF5E1E] group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Телефон / Telefon:</div>
                  <div className="text-base font-bold text-white group-hover:text-[#FF5E1E] transition-colors">
                    {t.contact.phoneNum}
                  </div>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/90 border border-slate-800">
                <div className="p-3 rounded-xl bg-[#6157FF]/10 text-[#6157FF]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium">Manzil / Адрес:</div>
                  <div className="text-base font-bold text-white">
                    {t.contact.location}
                  </div>
                </div>
              </div>

            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FF5E1E]/10 to-[#00F2FE]/10 border border-slate-800 text-xs text-slate-300">
              ⚡ Biz bilan bog'laning va 15 daqiqada bepul konsultatsiya hamda loyiha smetasini oling.
            </div>

          </div>

          {/* Right Interactive Form */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-3xl border border-slate-800">
            {submitted ? (
              <div className="py-16 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-white">{t.contact.successMsg}</h3>
                <p className="text-sm text-slate-400">Siz Telegram ilovasiga yo'naltirilasiz...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      {t.contact.nameLabel} *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t.contact.namePlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-900/90 border border-slate-800 focus:border-[#00F2FE] text-white text-sm outline-none transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                      {t.contact.phoneLabel} *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder={t.contact.phonePlaceholder}
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-900/90 border border-slate-800 focus:border-[#00F2FE] text-white text-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Service Selection */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    {t.contact.serviceLabel}
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-900 border border-slate-800 focus:border-[#00F2FE] text-white text-sm outline-none transition-colors"
                  >
                    <option value="web">Veb-sayt Yaratish / Разработка веб-сайта</option>
                    <option value="bot">Telegram Bot / Telegram-бот</option>
                    <option value="miniapp">Telegram Mini App</option>
                    <option value="crm">CRM & ERP Tizim / CRM система</option>
                    <option value="mobile">Android & Mobil Ilova / Мобильное приложение</option>
                    <option value="uiux">UI/UX & Dizayn / UI/UX Дизайн</option>
                  </select>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    {t.contact.messageLabel}
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.contact.messagePlaceholder}
                    className="w-full px-4 py-3.5 rounded-xl bg-slate-900/90 border border-slate-800 focus:border-[#00F2FE] text-white text-sm outline-none transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 py-4 rounded-xl bg-gradient-to-r from-[#FF5E1E] via-[#FF7A00] to-[#00F2FE] text-white font-bold text-base shadow-lg hover:shadow-[#00F2FE]/30 transition-all cursor-pointer"
                >
                  <Send className="w-5 h-5" />
                  <span>{t.contact.sendBtn}</span>
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
