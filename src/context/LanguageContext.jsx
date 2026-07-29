import React, { createContext, useContext, useState } from 'react';

const LanguageContext = createContext();

export const translations = {
  uz: {
    tagline: "Harakatni Boshlang",
    nav: {
      services: "Xizmatlar",
      portfolio: "Portfolio",
      calculator: "Kalkulyator",
      process: "Ish Bosqichlari",
      tech: "Texnologiyalar",
      contact: "Aloqa",
      ctaButton: "Harakatni Boshlang"
    },
    hero: {
      badge: "⚡ IT Xizmatlar & Dasturiy Studio",
      titleStart: "Biznesingiz uchun",
      titleHighlight: "Zamonaviy IT Yechimlar",
      titleEnd: "va Dasturlar",
      description: "Veb-saytlar, Telegram Botlar, Mini App'lar, CRM tizimlari hamda Android mobil ilovalarni noldan sifatli va kafolat bilan yaratib beramiz.",
      btnPrimary: "Loyiha Narxini Bilish",
      btnSecondary: "Portfolioni Ko'rish",
      stats: {
        projects: "50+ Muvaffaqiyatli Loyiha",
        satisfaction: "99.8% Mijozlar Mamnunligi",
        support: "24/7 Texnik Qo'llab-quvvatlash"
      }
    },
    services: {
      badge: "Xizmatlarimiz",
      title: "Har bir biznes uchun individual IT yechim",
      sub: "Eng so'nggi va ishonchli texnologiyalar yordamida g'oyangizni mahsulotga aylantiramiz.",
      items: [
        {
          id: "web",
          icon: "Globe",
          title: "Veb-Saytlar Yaratish",
          desc: "Landing Page, Korporativ veb-saytlar va E-commerce internet magazinlar.",
          features: ["Adaptiv Dizayn (Mobile/Desktop)", "SEO Optimizatsiya", "Boshqaruv Paneli (CMS)", "Tezkor Yuklanish Tezligi"],
          popular: true
        },
        {
          id: "bot",
          icon: "Bot",
          title: "Telegram Botlar",
          desc: "Biznes jarayonlarini 24/7 avtomatlashtiruvchi professional Telegram botlar.",
          features: ["Payme & Click Integratsiyasi", "Admin Panel va Tahlil", "Ko'p tilli qo'llab-quvvatlash", "Avtomatik Bildirishnomalar"]
        },
        {
          id: "miniapp",
          icon: "Smartphone",
          title: "Telegram Mini Apps",
          desc: "Telegram ilovasi ichida to'liq ishlovchi zamonaviy Web App va Mini o'yinlar.",
          features: ["Smooth Web App UI", "Telegram Auth & Data", "To'lovlar va Savat", "Push Bildirishnomalar"],
          popular: true
        },
        {
          id: "crm",
          icon: "Database",
          title: "CRM & ERP Tizimlar",
          desc: "Biznesingiz sotuvlari, moliya va ombor jarayonlarini yagona tizimda boshqaring.",
          features: ["Shaxsiy funksionallik", "Xodimlar huquqlarini cheklash", "Interaktiv Grafik va Tahlillar", "Eksport va Hisobotlar"]
        },
        {
          id: "mobile",
          icon: "AppWindow",
          title: "Android & Mobil Ilovalar",
          desc: "Play Market va App Store uchun zamonaviy va tezkor mobil dasturlar.",
          features: ["Cross-Platform & Native", "Push Notifications", "Offline Rejim", "Xavfsiz Ma'lumotlar Bazasi"]
        },
        {
          id: "uiux",
          icon: "Palette",
          title: "UI/UX & Brending",
          desc: "Foydalanuvchilar uchun qulay va jozibador vizual interfeyslar dizayni.",
          features: ["Figma Prototiplar", "Foydalanuvchi Tajribasi (UX)", "Brending & Logotip", "Dizayn Tizimi (Design System)"]
        }
      ],
      orderBtn: "Buyurtma Berish"
    },
    calculator: {
      badge: "Interaktiv Kalkulyator",
      title: "Loyiha Narxini Instant Hisoblang",
      sub: "Kerakli parametrlarni tanlang va taxminiy sarf-xarajat hamda muddatni darhol bilib oling.",
      step1: "1. Loyiha Turini Tanlang",
      step2: "2. Qo'shimcha Funksiyalarni Belgilang",
      step3: "3. Ishlash Muddatini Tanlang",
      resultTitle: "Taxminiy Hisob-Kitob",
      estimatedPrice: "Taxminiy Narx:",
      estimatedTime: "Bajarilish Muddati:",
      submitBtn: "Loyiha Buyurtmasini Yuborish",
      guarantee: "✓ Barcha loyihalarga 6 oylik bepul texnik kafolat beriladi.",
      days: "kun",
      features: {
        admin: "Admin Panel (Boshqaruv oynasi)",
        payment: "To'lov Tizimi (Click/Payme/Stripe)",
        multilang: "Ko'p Tilli Tizim (Multilingual)",
        seo: "SEO Optimizatsiya va Analytics",
        support: "VIP Express Yordam 24/7"
      }
    },
    portfolio: {
      badge: "Bizning Ishlarimiz",
      title: "Muvaffaqiyatli Amalga Oshirilgan Loyihalar",
      sub: "Mijozlarimiz va bizneslar uchun yaratilgan sifatli natijalar.",
      all: "Barchasi",
      web: "Veb-saytlar",
      bot: "Telegram Botlar",
      miniapp: "Mini Apps",
      crm: "CRM Tizimlar",
      mobile: "Mobil Ilovalar",
      detailsBtn: "Batafsil Ko'rish",
      modal: {
        client: "Mijoz:",
        category: "Kategoriya:",
        tech: "Texnologiyalar:",
        duration: "Bajarildi:",
        visit: "Sayt/Botga O'tish"
      }
    },
    process: {
      badge: "Ish Processi",
      title: "Loyiha Qanday Yaratiladi?",
      sub: "Shaffof va tizimli 5 bosqichli ish jarayoni.",
      steps: [
        { num: "01", title: "Tahlil & Texnik Topshiriq", desc: "Mijoz talablarini o'rganamiz va aniq texnik topshiriq (TT) tuzamiz." },
        { num: "02", title: "UI/UX Dizayn", desc: "Sayt va ilovaning interaktiv maketini va qulay dizaynini tayyorlaymiz." },
        { num: "03", title: "Dasturlash (Development)", desc: "Zamonaviy va xavfsiz kod yordamida loyihani ishlab chiqamiz." },
        { num: "04", title: "Testlash & Xavfsizlik", desc: "Loyihani turli qurilmalarda sifat nazoratidan va testdan o'tkazamiz." },
        { num: "05", title: "Ishga Tushirish va Qo'llab-quvvatlash", desc: "Saytni hostga/serverga joylaymiz va doimiy yordam beramiz." }
      ]
    },
    tech: {
      badge: "Texnologik Stak",
      title: "Faqat Zamonaviy va Ishonchli Texnologiyalar",
      sub: "Yuqori yuklamalarga chidamli, xavfsiz va tezkor arxitektura."
    },
    contact: {
      badge: "Bog'lanish",
      title: "Loyihangiz Muhokamasini Bugun Boshlang!",
      sub: "Savollaringiz bormi? Mutaxassislarimiz bepul konsultatsiya berishga tayyor.",
      nameLabel: "Ismingiz",
      namePlaceholder: "Masalan: Jasur Rahimov",
      phoneLabel: "Telefon Raqamingiz",
      phonePlaceholder: "+998 90 123 45 67",
      serviceLabel: "Xizmat Turi",
      messageLabel: "Loyiha Haqida Qisqacha",
      messagePlaceholder: "Loyihangiz g'oyasi yoki talablari haqida yozing...",
      sendBtn: "Xabarni Yuborish (Telegram)",
      directContact: "To'g'ridan-to'g'ri Aloqa:",
      telegramUser: "@NextAppUz",
      phoneNum: "+998 (90) 000-00-00",
      location: "Toshkent shahri, O'zbekiston",
      successMsg: "Rahmat! Xabaringiz Telegram orqali yuborilmoqda..."
    },
    footer: {
      rights: "Barcha huquqlar himoyalangan.",
      description: "Bizneslarni raqamli transformatsiyalash va yuqori darajadagi IT mahsulotlarni yaratish studiyasi."
    }
  },
  ru: {
    tagline: "Начни Действовать",
    nav: {
      services: "Услуги",
      portfolio: "Портфолио",
      calculator: "Калькулятор",
      process: "Этапы",
      tech: "Технологии",
      contact: "Контакты",
      ctaButton: "Начни Действовать"
    },
    hero: {
      badge: "⚡ IT-Услуги & Студия Разработки",
      titleStart: "Современные",
      titleHighlight: "IT-Решения",
      titleEnd: "для Вашего Бизнеса",
      description: "Разработка Веб-сайтов, Telegram-ботов, Mini Apps, CRM-систем и Мобильных Приложений под ключ на профессиональном уровне.",
      btnPrimary: "Рассчитать Стоимость",
      btnSecondary: "Смотреть Портфолио",
      stats: {
        projects: "50+ Успешных Проектов",
        satisfaction: "99.8% Довольных Клиентов",
        support: "24/7 Техническая Поддержка"
      }
    },
    services: {
      badge: "Наши Услуги",
      title: "Индивидуальные IT-решения для каждого бизнеса",
      sub: "Воплощаем ваши идеи в готовый цифровой продукт с использованием передовых технологий.",
      items: [
        {
          id: "web",
          icon: "Globe",
          title: "Разработка Веб-Сайтов",
          desc: "Landing Page, Корпоративные веб-сайты и Интернет-магазины.",
          features: ["Адаптивный Дизайн (Mobile/Desktop)", "SEO Оптимизация", "Панель Управления (CMS)", "Высокая Скорость Загрузки"],
          popular: true
        },
        {
          id: "bot",
          icon: "Bot",
          title: "Telegram-Боты",
          desc: "Профессиональные боты для автоматизации бизнес-процессов 24/7.",
          features: ["Интеграция Payme & Click", "Админ-Панель и Аналитика", "Мультиязычная Поддержка", "Автоматические Уведомления"]
        },
        {
          id: "miniapp",
          icon: "Smartphone",
          title: "Telegram Mini Apps",
          desc: "Современные Web Apps и интерактивные приложения прямо внутри Telegram.",
          features: ["Удобный Web App Интерфейс", "Авторизация через Telegram", "Корзина и Оплата", "Push-уведомления"],
          popular: true
        },
        {
          id: "crm",
          icon: "Database",
          title: "CRM и ERP Системы",
          desc: "Управляйте продажами, финансами и складом в единой надежной системе.",
          features: ["Индивидуальный Функционал", "Разграничение Прав Доступа", "Интерактивные Графики", "Экспорт и Отчеты"]
        },
        {
          id: "mobile",
          icon: "AppWindow",
          title: "Android и iOS Приложения",
          desc: "Современные и быстрые мобильные приложения для Play Market и App Store.",
          features: ["Кроссплатформенная и Native Разработка", "Push-уведомления", "Офлайн-режим", "Безопасная База Данных"]
        },
        {
          id: "uiux",
          icon: "Palette",
          title: "UI/UX & Брендинг",
          desc: "Удобный и привлекательный визуальный интерфейс для пользователей.",
          features: ["Прототипирование в Figma", "Пользовательский Опыт (UX)", "Брендинг и Логотип", "Дизайн-Система (Design System)"]
        }
      ],
      orderBtn: "Заказать Проект"
    },
    calculator: {
      badge: "Интерактивный Калькулятор",
      title: "Мгновенный Расчет Стоимости Проекта",
      sub: "Выберите нужные параметры и получите примерную стоимость и сроки выполнения.",
      step1: "1. Выберите Тип Проекта",
      step2: "2. Выберите Дополнительные Функции",
      step3: "3. Выберите Сроки Разработки",
      resultTitle: "Оценка Проекта",
      estimatedPrice: "Примерная Цена:",
      estimatedTime: "Срок Выполнения:",
      submitBtn: "Отправить Заявку в Telegram",
      guarantee: "✓ На все проекты предоставляется 6 месяцев бесплатной технической гарантии.",
      days: "дней",
      features: {
        admin: "Админ-Панель (Панель управления)",
        payment: "Платежная Система (Click/Payme/Stripe)",
        multilang: "Мультиязычность (Несколько языков)",
        seo: "SEO Оптимизация и Аналитика",
        support: "VIP Поддержка 24/7"
      }
    },
    portfolio: {
      badge: "Наши Работы",
      title: "Успешно Реализованные Проекты",
      sub: "Качественные IT-продукты, созданные для наших клиентов.",
      all: "Все",
      web: "Веб-сайты",
      bot: "Telegram-боты",
      miniapp: "Mini Apps",
      crm: "CRM Системы",
      mobile: "Мобильные Приложения",
      detailsBtn: "Подробнее",
      modal: {
        client: "Клиент:",
        category: "Категория:",
        tech: "Технологии:",
        duration: "Срок выполнения:",
        visit: "Перейти к Проекту"
      }
    },
    process: {
      badge: "Процесс Работы",
      title: "Как Создается Проект?",
      sub: "Прозрачный и поэтапный процесс из 5 шагов.",
      steps: [
        { num: "01", title: "Анализ и Техзадание", desc: "Изучаем ваши требования и составляем точное Техническое Задание (ТЗ)." },
        { num: "02", title: "UI/UX Дизайн", desc: "Создаем удобный и продуманный интерактивный прототип проекта." },
        { num: "03", title: "Разработка (Development)", desc: "Пишем чистый, безопасный и масштабируемый код." },
        { num: "04", title: "Тестирование", desc: "Проверяем проект на ошибки, безопасность и адаптивность." },
        { num: "05", title: "Запуск и Поддержка", desc: "Размещаем проект на сервере и предоставляем гарантию." }
      ]
    },
    tech: {
      badge: "Технологический Стек",
      title: "Только Современные и Надежные Технологии",
      sub: "Быстрая, безопасная и устойчивая к высоким нагрузкам архитектура."
    },
    contact: {
      badge: "Контакты",
      title: "Обсудим Ваш Проект Сегодня!",
      sub: "Есть вопросы? Наши специалисты готовы проконсультировать вас абсолютно бесплатно.",
      nameLabel: "Ваше Имя",
      namePlaceholder: "Например: Джасур Рахимов",
      phoneLabel: "Ваш Телефон",
      phonePlaceholder: "+998 90 123 45 67",
      serviceLabel: "Тип Услуги",
      messageLabel: "О Проекте",
      messagePlaceholder: "Опишите вашу идею или основные требования...",
      sendBtn: "Отправить в Telegram",
      directContact: "Прямая Связь:",
      telegramUser: "@NextAppUz",
      phoneNum: "+998 (90) 000-00-00",
      location: "г. Ташкент, Узбекистан",
      successMsg: "Спасибо! Ваше сообщение отправляется в Telegram..."
    },
    footer: {
      rights: "Все права защищены.",
      description: "Студия цифровой трансформации и создания IT-продуктов высокого уровня."
    }
  }
};

export const LanguageProvider = ({ children }) => {
  const [lang, setLang] = useState('uz');

  const t = translations[lang];

  const toggleLanguage = (newLang) => {
    if (newLang && (newLang === 'uz' || newLang === 'ru')) {
      setLang(newLang);
    } else {
      setLang((prev) => (prev === 'uz' ? 'ru' : 'uz'));
    }
  };

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
