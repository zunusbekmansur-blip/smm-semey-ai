/**
 * КЕЙСЫ. Сейчас здесь один пустой образец.
 * Замените поля в скобках реальными данными. Цифры ставьте только те,
 * которые можно подтвердить, и только с разрешения клиента.
 * Чтобы добавить второй кейс, скопируйте блок { ... } и измените slug.
 */
export type CaseStudy = {
  slug: string;
  title: string;
  client: string;
  niche: string;
  problem: string;
  task: string;
  strategy: string;
  actions: string[];
  /** Например: { value: "24", label: "ролика за месяц" } */
  results: { value: string; label: string }[];
  /** src: картинка из public. video: mp4, необязательно. Пустой src = рамка-заглушка */
  media: { src: string; alt: string; video?: string }[];
  /** true = пометка «Образец». Для настоящего кейса удалите эту строку */
  template?: boolean;
};

export const cases: CaseStudy[] = [
  {
    slug: "obrazets",
    title: "[НАЗВАНИЕ КЕЙСА]",
    client: "[НАЗВАНИЕ КЛИЕНТА]",
    niche: "[НИША БИЗНЕСА]",
    problem: "[С ЧЕМ КЛИЕНТ ПРИШЁЛ: ЧТО НЕ РАБОТАЛО ДО НАЧАЛА]",
    task: "[КАКУЮ ЗАДАЧУ ПОСТАВИЛИ И НА КАКОЙ СРОК]",
    strategy: "[НА ЧТО СДЕЛАЛИ УПОР И ПОЧЕМУ]",
    actions: ["[ДЕЙСТВИЕ 1]", "[ДЕЙСТВИЕ 2]", "[ДЕЙСТВИЕ 3]"],
    results: [
      { value: "[ЦИФРА]", label: "[ЧТО ИЗМЕРЯЛИ]" },
      { value: "[ЦИФРА]", label: "[ЧТО ИЗМЕРЯЛИ]" },
      { value: "[ЦИФРА]", label: "[ЧТО ИЗМЕРЯЛИ]" },
    ],
    media: [
      { src: "", alt: "Видео проекта" },
      { src: "", alt: "Фото до" },
      { src: "", alt: "Фото после" },
    ],
    template: true,
  },
];
