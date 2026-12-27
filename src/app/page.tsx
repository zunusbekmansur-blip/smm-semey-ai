import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { ContactBlock } from "@/components/contact-block";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/motion";
import { Plans } from "@/components/plans";
import { ProjectCard } from "@/components/project-card";
import { ServiceIndex } from "@/components/service-index";
import { Testimonials } from "@/components/testimonials";
import { projects } from "@/data/projects";

const steps = [
  { title: "Знакомимся", text: "Вы пишете в WhatsApp, что за бизнес и какая задача. Мы уточняем детали и предлагаем формат." },
  { title: "Согласуем план", text: "Темы, сценарии, объём, срок и сумма. Всё в переписке, до начала работы." },
  { title: "Снимаем и собираем", text: "Съёмка у вас или ваши исходники, затем монтаж, дизайн и тексты." },
  { title: "Правим и публикуем", text: "Показываем результат, вносим правки и выкладываем или передаём файлы." },
];

function More({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 rounded py-2 font-medium text-sky">
      {children}
      <ArrowRight className="size-4.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}

export default function Home() {
  const featured = projects.filter((p) => p.featured);
  const wide = featured.find((p) => p.format === "16:9");
  const rest = featured.filter((p) => p !== wide).slice(0, 3);

  return (
    <>
      <Hero />

      <section className="border-t border-line bg-bg">
        <div className="wrap section-y">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
            <h2 className="h-section max-w-3xl">Берём одну задачу или соцсети целиком</h2>
            <More href="/services/">Все услуги подробно</More>
          </Reveal>
          <ServiceIndex />
        </div>
      </section>

      <section className="bg-panel">
        <div className="wrap section-y">
          <Reveal className="mb-12 grid gap-6 md:mb-16 lg:grid-cols-[1.6fr_1fr] lg:items-end">
            <h2 className="h-section">Портфолио</h2>
            <p className="max-w-md text-muted">
              Работы с пометкой «Демо» мы сделали, чтобы показать форматы. Это не заказы клиентов.
            </p>
          </Reveal>
          {wide && (
            <Reveal className="mb-14">
              <ProjectCard project={wide} sizes="(min-width: 1440px) 85rem, 92vw" />
            </Reveal>
          )}
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08} className={i === 1 ? "lg:mt-24" : i === 2 ? "lg:mt-10" : ""}>
                <ProjectCard project={p} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" />
              </Reveal>
            ))}
          </div>
          <div className="mt-14">
            <ButtonLink href="/portfolio/" variant="outline">Смотреть все работы</ButtonLink>
          </div>
        </div>
      </section>

      <section className="wrap section-y grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="h-section">Как проходит работа</h2>
          <p className="mt-6 max-w-sm text-muted">
            AI ускоряет поиск идей и черновики. Сценарий, монтаж и финальный вид проверяет человек.
          </p>
          <div className="mt-4"><More href="/about/">О подходе</More></div>
        </div>
        <ol>
          {steps.map((s, i) => (
            <li key={s.title}>
              <Reveal className="grid gap-x-8 gap-y-2 border-t border-line py-8 sm:grid-cols-[3rem_1fr]">
                <span className="font-display text-xl text-sky">{i + 1}</span>
                <div>
                  <h3 className="h-item">{s.title}</h3>
                  <p className="mt-3 max-w-lg text-muted">{s.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap pb-[clamp(4.5rem,10vw,9rem)]">
        <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <h2 className="h-section">Тарифы</h2>
          <More href="/pricing/">Условия и отдельные услуги</More>
        </Reveal>
        <Plans />
        <Reveal className="mt-20 grid gap-6 border-t border-line pt-10 lg:grid-cols-[1.6fr_1fr] lg:items-end">
          <h2 className="h-section">Кейсы: от задачи до результата</h2>
          <div>
            <p className="max-w-md text-muted">С чем пришёл клиент, что мы сделали и чем это подтверждается.</p>
            <div className="mt-2"><More href="/cases/">Смотреть кейсы</More></div>
          </div>
        </Reveal>
      </section>

      <Testimonials />

      <ContactBlock title="Расскажите о своём бизнесе" text="Напишите, чем занимаетесь и что хотите сделать. Предложим формат и посчитаем стоимость." />
    </>
  );
}
