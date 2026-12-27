import { AMOUNT, PRICE } from "./placeholders";

export type Plan = {
  slug: string;
  name: string;
  tagline: string;
  /** Например: "50 000 ₸" */
  price: string;
  period: string;
  posts: string;
  reels: string;
  stories: string;
  /** Объём работы одной фразой */
  volume: string;
  features: string[];
  highlighted?: boolean;
};

/** Чтобы поставить цену, замените PRICE на текст в кавычках: price: "50 000 ₸" */
export const plans: Plan[] = [
  {
    slug: "start",
    name: "START",
    tagline: "Базовое продвижение",
    price: PRICE,
    period: "в месяц",
    posts: AMOUNT,
    reels: AMOUNT,
    stories: AMOUNT,
    volume: "Одна площадка, вы публикуете сами",
    features: ["Оформление профиля", "Контент-план на месяц", "Монтаж Reels", "Тексты к постам"],
  },
  {
    slug: "standard",
    name: "STANDARD",
    tagline: "Комплексное ведение социальных сетей",
    price: PRICE,
    period: "в месяц",
    posts: AMOUNT,
    reels: AMOUNT,
    stories: AMOUNT,
    volume: "Одна площадка, публикуем мы",
    features: ["Всё из START", "Дизайн постов и каруселей", "Stories по плану", "Публикация контента"],
    highlighted: true,
  },
  {
    slug: "premium",
    name: "PREMIUM",
    tagline: "Полноценное продвижение бизнеса",
    price: PRICE,
    period: "в месяц",
    posts: AMOUNT,
    reels: AMOUNT,
    stories: AMOUNT,
    volume: "Instagram и TikTok, полный цикл",
    features: ["Всё из STANDARD", "Контент-стратегия", "Съёмка на вашей точке", "Рекламные креативы", "AI-контент"],
  },
];

/** Отдельные услуги. service: slug из services.ts */
export const extras: { title: string; note: string; price: string; service: string }[] = [
  { title: "Монтаж одного Reels", note: "Из ваших исходников", price: PRICE, service: "editing" },
  { title: "Reels под ключ", note: "Идея, съёмка, монтаж", price: PRICE, service: "reels" },
  { title: "Съёмка на телефон", note: "Выезд по Семею", price: PRICE, service: "mobilography" },
  { title: "Оформление профиля", note: "Стиль, шаблоны, обложки", price: PRICE, service: "design" },
  { title: "Контент-план", note: "Темы и форматы на месяц", price: PRICE, service: "strategy" },
  { title: "Рекламный креатив", note: "Статика или видео", price: PRICE, service: "ad-creatives" },
  { title: "AI-ролик или изображение", note: "Под вашу задачу", price: PRICE, service: "ai-content" },
];

export const terms = [
  { title: "Предоплата 50%", text: "Остальное после того, как вы приняли работу." },
  { title: "Две правки в цене", text: "Дальнейшие изменения обсуждаем отдельно." },
  { title: "Объём до старта", text: "Список работ, срок и сумму согласуем в переписке заранее." },
];
