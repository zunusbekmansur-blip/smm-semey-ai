import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ContactBlock } from "@/components/contact-block";
import { PageHead } from "@/components/page-head";
import { Plans } from "@/components/plans";
import { extras, terms } from "@/data/pricing";
import { orderLink, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Цены на SMM в Семее: тарифы и отдельные услуги | SMM Semey AI",
  "Тарифы START, STANDARD и PREMIUM, а также отдельные услуги: монтаж Reels, съёмка, оформление профиля, контент-план.",
  "/pricing/",
);

export default function PricingPage() {
  return (
    <>
      <PageHead title="Цены">
        <p>Три тарифа на месяц и отдельные услуги, если нужна одна конкретная задача.</p>
      </PageHead>
      <section className="wrap" aria-label="Тарифы"><Plans /></section>

      <section className="wrap section-y grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.7fr]">
        <div>
          <h2 className="h-section">Отдельные услуги</h2>
          <p className="mt-5 max-w-sm text-muted">Итоговая стоимость зависит от объёма. Точную сумму назовём до начала работы.</p>
        </div>
        <ul className="border-t border-line">
          {extras.map((e) => (
            <li key={e.title} className="border-b border-line">
              <Link href={orderLink({ service: e.service })} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[1.4fr_1fr_auto]">
                <span>
                  <span className="block text-xl font-medium">{e.title}</span>
                  <span className="text-muted">{e.note}</span>
                </span>
                <span className="col-start-1 font-medium sm:col-start-2 sm:text-right">{e.price}</span>
                <span className="col-start-2 row-span-2 row-start-1 inline-flex items-center gap-2 text-sky sm:col-start-3 sm:row-span-1">
                  Заказать <ArrowRight className="size-4.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-panel">
        <div className="wrap grid gap-10 py-16 md:grid-cols-3 md:py-20">
          <h2 className="sr-only">Условия работы</h2>
          {terms.map((t) => (
            <div key={t.title}>
              <h3 className="h-item">{t.title}</h3>
              <p className="mt-3 max-w-xs text-muted">{t.text}</p>
            </div>
          ))}
        </div>
      </section>
      <ContactBlock title="Посчитать под вас" text="Напишите, сколько контента нужно и какая площадка. Ответим с суммой и сроком." />
    </>
  );
}
