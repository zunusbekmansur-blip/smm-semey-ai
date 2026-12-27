"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/projects";
import { asset } from "@/lib/asset";
import { ratio } from "@/lib/ratio";

type Props = {
  project: Pick<Project, "cover" | "coverAlt" | "video" | "format">;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Обложка проекта. Видео играет без звука, только пока видно на экране */
export function ProjectMedia({ project, sizes, priority, className = "" }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!el.src && el.dataset.src) el.src = el.dataset.src;
          // Браузер может запретить автозапуск: тогда остаётся обложка
          el.play().catch(() => {});
        } else el.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`relative overflow-hidden bg-panel ${ratio[project.format]} ${className}`}>
      <Image
        src={project.cover}
        alt={project.coverAlt}
        fill
        sizes={sizes}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="object-cover"
      />
      {project.video && (
        <video
          ref={ref}
          data-src={asset(project.video)}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}
