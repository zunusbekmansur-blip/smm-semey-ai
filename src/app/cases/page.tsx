import { ImageIcon } from "lucide-react";
import Image from "next/image";
import { ContactBlock } from "@/components/contact-block";
import { Reveal } from "@/components/motion";
import { PageHead } from "@/components/page-head";
import { DemoBadge } from "@/components/project-card";
import { cases } from "@/data/cases";
import { asset } from "@/lib/asset";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Кейсы SMM-продвижения | SMM Semey AI",
  "Как устроена работа SMM Semey AI над проектом: задача бизнеса, стратегия, действия и подтверждённые результаты.",
  "/cases/",
);

export default function CasesPage() {
  return (
    <>
      <PageHead title="Кейсы">
        <p>Каждый кейс построен одинаково: с чем пришёл клиент, что мы решили и сделали, что изменилось.</p>
      </PageHead>
      {cases.map((c) => (
        <article key={c.slug} id={c.slug} className="wrap border-t border-line py-14 md:py-20">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <h2 className="h-section max-w-4xl">{c.title}</h2>
            {c.template && <DemoBadge>Образец, ждёт данных</DemoBadge>}
          </div>
          <dl className="mt-8 flex flex-wrap gap-x-16 gap-y-4 text-lg">
            <div><dt className="text-muted">Клиент</dt><dd>{c.client}</dd></div>
            <div><dt className="text-muted">Ниша бизнеса</dt><dd>{c.niche}</dd></div>
          </dl>

          <Reveal className="mt-12 grid gap-4 md:grid-cols-[2fr_1fr] md:grid-rows-2">
            {c.media.map((m, i) => (
              <div key={m.alt + i} className={`relative aspect-video overflow-hidden rounded-lg border border-line bg-panel ${i === 0 ? "md:row-span-2 md:aspect-auto md:min-h-[26rem]" : i < 3 ? "md:aspect-auto" : ""}`}>
                {m.video ? (
                  <video src={asset(m.video)} poster={m.src ? asset(m.src) : undefined} controls playsInline preload="none" aria-label={m.alt} className="absolute inset-0 h-full w-full object-cover" />
                ) : m.src ? (
                  <Image src={m.src} alt={m.alt} fill sizes={i === 0 ? "(min-width: 768px) 62vw, 92vw" : "(min-width: 768px) 30vw, 92vw"} className="object-cover" />
                ) : (
                  <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-muted">
                    <ImageIcon className="size-7" aria-hidden="true" />{m.alt}
                  </div>
                )}
              </div>
            ))}
          </Reveal>

          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {[["Исходная проблема", c.problem], ["Поставленная задача", c.task], ["Стратегия", c.strategy]].map(([title, text]) => (
              <div key={title}>
                <h3 className="h-item">{title}</h3>
                <p className="mt-3 text-muted">{text}</p>
              </div>
            ))}
            <div>
              <h3 className="h-item">Реализованные действия</h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted">
                {c.actions.map((a) => <li key={a}>{a}</li>)}
              </ul>
            </div>
          </div>

          <h3 className="h-item mt-14">Результаты</h3>
          <dl className="mt-5 grid border-t border-line sm:grid-cols-3">
            {c.results.map((r, i) => (
              <div key={i} className="flex flex-col-reverse border-b border-line py-6 sm:border-b-0">
                <dt className="mt-1 text-muted">{r.label}</dt>
                <dd className="font-display text-4xl font-semibold tracking-tight">{r.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
      <ContactBlock title="Разберём вашу задачу" text="Расскажите, что сейчас не получается в соцсетях. Предложим, с чего начать." />
    </>
  );
}
