"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { categories, projects, type Category } from "@/data/projects";
import { ProjectCard } from "./project-card";

type Filter = Category | "Все";

export function PortfolioGallery() {
  const [filter, setFilter] = useState<Filter>("Все");
  const count = (f: Filter) => (f === "Все" ? projects.length : projects.filter((p) => p.category === f).length);
  const shown = projects.filter((p) => filter === "Все" || p.category === filter);

  // Ссылка вида /portfolio/?category=Reels сразу открывает нужный раздел
  useEffect(() => {
    const fromUrl = new URLSearchParams(window.location.search).get("category");
    if (categories.includes(fromUrl as Category)) setFilter(fromUrl as Category);
  }, []);

  const choose = (f: Filter) => {
    setFilter(f);
    const url = f === "Все" ? window.location.pathname : `?category=${encodeURIComponent(f)}`;
    window.history.replaceState(window.history.state, "", url);
  };

  return (
    <>
      <div
        role="group"
        aria-label="Категории работ"
        className="no-scrollbar -mx-5 flex gap-x-7 overflow-x-auto border-b border-line px-5 md:mx-0 md:flex-wrap md:px-0"
      >
        {(["Все", ...categories] as Filter[]).map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => choose(f)}
            className={`relative flex min-h-13 shrink-0 items-center gap-1.5 whitespace-nowrap outline-offset-[-3px] transition-colors ${
              filter === f ? "text-white" : "text-muted hover:text-white"
            }`}
          >
            {f}
            <span className="text-sm text-muted">{count(f)}</span>
            {filter === f && (
              <motion.span layoutId="filter-line" className="absolute inset-x-0 -bottom-px h-0.5 bg-violet" />
            )}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">Показано работ: {shown.length}</p>

      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={filter}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-10 gap-x-6 sm:columns-2 lg:columns-3"
        >
          {shown.map((p) => (
            <li key={p.slug} className="mb-12 break-inside-avoid">
              <ProjectCard project={p} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" />
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>
      {shown.length === 0 && (
        <p className="py-16 text-muted">В этой категории пока нет работ. Посмотрите остальные.</p>
      )}
    </>
  );
}
