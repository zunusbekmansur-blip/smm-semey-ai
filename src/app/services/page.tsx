import { Check } from "lucide-react";
import { ButtonLink } from "@/components/button";
import { ContactBlock } from "@/components/contact-block";
import { PageHead } from "@/components/page-head";
import { serviceGroups, services } from "@/data/services";
import { orderLink, pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Услуги SMM в Семее: Reels, Instagram, TikTok, съёмка | SMM Semey AI",
  "Ведение Instagram, продвижение TikTok, создание Reels, мобилография, монтаж, дизайн, рекламные креативы и AI-контент для бизнеса в Семее и Казахстане.",
  "/services/",
);

export default function ServicesPage() {
  return (
    <>
      <PageHead title="Услуги">
        <p>Двенадцать услуг, которые можно взять по отдельности или вместе. Не знаете, с чего начать? Напишите, подскажем.</p>
      </PageHead>
      {serviceGroups.map((group) => (
        <section key={group} className="wrap grid gap-x-12 border-t border-line py-14 md:py-20 lg:grid-cols-[17rem_1fr] xl:grid-cols-[22rem_1fr]">
          <h2 className="h-item mb-8 text-sky lg:sticky lg:top-28 lg:self-start">{group}</h2>
          <div className="grid gap-14 md:gap-16">
            {services.filter((s) => s.group === group).map((s) => (
              <article key={s.slug} id={s.slug} className="grid gap-x-12 gap-y-6 md:grid-cols-[1.3fr_1fr]">
                <div>
                  <h3 className="text-3xl md:text-[2.5rem]">{s.title}</h3>
                  <p className="mt-4 max-w-xl text-muted">{s.description}</p>
                </div>
                <div className="flex flex-col items-start gap-6">
                  <ul className="grid gap-2">
                    {s.includes.map((x) => (
                      <li key={x} className="flex gap-3">
                        <Check className="mt-1 size-4.5 shrink-0 text-sky" aria-hidden="true" />{x}
                      </li>
                    ))}
                  </ul>
                  <ButtonLink href={orderLink({ service: s.slug })} variant="outline">
                    Заказать<span className="sr-only">: {s.title}</span>
                  </ButtonLink>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
      <ContactBlock title="Не нашли нужное?" text="Опишите задачу своими словами. Скажем, возьмёмся ли, и предложим решение." />
    </>
  );
}
