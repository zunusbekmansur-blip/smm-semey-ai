/**
 * ВСЕ КОНТАКТЫ И ОБЩИЕ НАСТРОЙКИ САЙТА.
 * Меняйте только текст в кавычках. Пустая строка "" значит «ещё не указано».
 */
export const siteConfig = {
  name: "SMM Semey AI",
  city: "Семей",
  country: "Казахстан",

  /** Заголовок и описание для Google, Яндекса и превью ссылок */
  seo: {
    title: "SMM-агентство в Семее: Reels, Instagram, TikTok | SMM Semey AI",
    description:
      "SMM Semey AI: ведение Instagram и TikTok, съёмка и монтаж Reels, дизайн и реклама для бизнеса в Семее и по всему Казахстану. Заявка через WhatsApp.",
  },

  contacts: {
    /** Телефон, как его видит посетитель */
    phoneLabel: "+7 776 744 84 24",
    /** Тот же телефон без пробелов, для звонка */
    phone: "+77767448424",
    /** Номер WhatsApp: только цифры, без плюса */
    whatsapp: "77767448424",
    instagramLabel: "@smm.semey.ai_kz",
    instagram: "https://www.instagram.com/smm.semey.ai_kz/",
    /** TikTok: впишите ссылку и имя, и он появится на сайте как кнопка */
    tiktokLabel: "",
    tiktok: "",
  },

  /** Первое сообщение, когда нажимают на кнопку WhatsApp */
  whatsappGreeting: "Здравствуйте! Пишу с сайта SMM Semey AI. Хочу обсудить проект.",
} as const;
