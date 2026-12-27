import { ContactBlock } from "@/components/contact-block";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Контакты: заказать SMM в Семее | SMM Semey AI",
  "WhatsApp, телефон и Instagram SMM Semey AI. Оставьте заявку на SMM, Reels, съёмку или дизайн. Работаем в Семее и онлайн по Казахстану.",
  "/contacts/",
);

export default function ContactsPage() {
  return (
    <ContactBlock
      as="h1"
      title="Обсудим проект"
      text="Работаем в Семее и онлайн по всему Казахстану. Напишите напрямую или заполните форму, она соберёт сообщение за вас."
    />
  );
}
