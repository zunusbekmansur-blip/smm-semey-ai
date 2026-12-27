import type { CSSProperties } from "react";
import { projects, type Project } from "@/data/projects";
import { ButtonLink } from "./button";
import { ProjectMedia } from "./media";
import { Drift } from "./motion";

/** Работы на первом экране: по порядку из списка с featured: true */
const tiles = projects.filter((p) => p.featured);

function Tile({ project, delay, sizes, className = "", priority }: {
  project?: Project; delay: number; sizes: string; className?: string; priority?: boolean;
}) {
  if (!project) return null;
  return (
    <div className={`hero-tile ${className}`} style={{ "--d": `${delay}s` } as CSSProperties}>
      <ProjectMedia project={project} sizes={sizes} priority={priority} className="rounded-lg" />
    </div>
  );
}

export function Hero() {
  const wide = tiles.filter((t) => t.format === "16:9");
  const [a, b, c, d, e] = tiles.filter((t) => !wide.includes(t));
  const col = "absolute grid w-(--col) gap-4";
  return (
    <section className="relative overflow-hidden lg:h-[max(46rem,64vw)] lg:max-h-[62rem]">
      <div className="wrap relative pt-10 md:pt-16 lg:h-full lg:pt-[4.6vw] [--col:min(21vw,20rem)]">
        <h1 className="relative z-10 text-[clamp(2.4rem,12.4vw,4.5rem)] leading-[0.98] sm:text-[clamp(2.5rem,6.1vw,6rem)]">
          <span className="hero-line"><span>Продвигаем бизнес.</span></span>
          <span className="hero-line"><span>Создаём контент.</span></span>
          <span className="hero-line"><span>Привлекаем клиентов.</span></span>
        </h1>
        <div className="relative z-10 mt-7 lg:mt-12 lg:w-[23rem] lg:max-w-[27vw]">
          <p className="max-w-md text-lg xl:text-xl">
            Современный SMM, креативный контент и&nbsp;AI&#8209;решения для бизнеса в&nbsp;Семее.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:max-w-64">
            <ButtonLink href="/contacts/#form">Обсудить проект</ButtonLink>
            <ButtonLink href="/portfolio/" variant="outline">Посмотреть портфолио</ButtonLink>
          </div>
        </div>

        {/* Компьютер: ступени из форматов, у каждой колонки своя скорость */}
        <div className="absolute inset-0 hidden lg:block" aria-hidden="true">
          <Drift distance={-60} className={`${col} top-8 right-10`}>
            <Tile project={a} delay={0.1} sizes="21vw" priority />
            <Tile project={d} delay={0.35} sizes="21vw" />
          </Drift>
          <Drift distance={-150} className={`${col} top-[calc(8vw+min(18.3vw,18rem))] right-[calc(2.5rem+var(--col)+1rem)]`}>
            <Tile project={b} delay={0.25} sizes="21vw" />
            <Tile project={e} delay={0.4} sizes="21vw" />
          </Drift>
          <Drift distance={-250} className={`${col} hidden! xl:grid! top-[calc(18vw+min(18.3vw,18rem))] right-[calc(2.5rem+2*var(--col)+2rem)]`}>
            <Tile project={c} delay={0.4} sizes="21vw" />
          </Drift>
        </div>
      </div>

      {/* Телефон и планшет: лента, которую можно листать */}
      <div className="no-scrollbar mt-10 flex snap-x items-end gap-3 overflow-x-auto scroll-px-5 px-5 pb-14 md:scroll-px-10 md:px-10 lg:hidden" tabIndex={0} role="group" aria-label="Примеры контента, листайте вбок">
        {[a, b, c, ...wide, d].map((t, i) =>
          t ? (
            <Tile
              key={t.slug}
              project={t}
              delay={0.2 + i * 0.08}
              sizes="60vw"
              priority={i === 0}
              className={`shrink-0 snap-start ${t.format === "16:9" ? "w-[78vw] max-w-md" : t.format === "9:16" ? "w-[52vw] max-w-60" : "w-[62vw] max-w-72"}`}
            />
          ) : null,
        )}
      </div>
    </section>
  );
}
