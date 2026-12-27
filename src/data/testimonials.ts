/**
 * ОТЗЫВЫ. Пока список пуст, раздел на сайте не показывается.
 * Добавляйте только настоящие отзывы и с разрешения клиента. Пример:
 *
 * {
 *   name: "Имя клиента",
 *   business: "Название бизнеса, Семей",
 *   text: "Текст отзыва",
 *   source: "https://ссылка-на-отзыв",   // необязательно
 * },
 */
export type Testimonial = { name: string; business: string; text: string; source?: string };

export const testimonials: Testimonial[] = [];
