import { ArrowUpRight, Play } from "lucide-react";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ProjectMedia } from "./media";

export function DemoBadge({ children = "Демо" }: { children?: string }) {
  return <span className="rounded bg-bg/85 px-2 py-1 text-sm leading-none text-white">{children}</span>;
}

export function ProjectCard({ project, sizes }: { project: Project; sizes: string }) {
  return (
    <article>
      <Link href={`/portfolio/${project.slug}/`} className="group block rounded-lg">
        <div className="relative overflow-hidden rounded-lg">
          <ProjectMedia
            project={project}
            sizes={sizes}
            className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
          />
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            {project.video && (
              <span className="grid size-6.5 place-items-center rounded bg-bg/85" title="Видео">
                <Play className="size-3 fill-current" aria-hidden="true" />
              </span>
            )}
            {project.demo && <DemoBadge />}
          </div>
        </div>
        <p className="mt-4 text-[0.9375rem] text-muted">{project.category}, {project.format}</p>
        <h3 className="h-item mt-1">{project.title}</h3>
        <p className="mt-2 max-w-md text-muted">{project.summary}</p>
        <span className="mt-3 inline-flex items-center gap-1.5 font-medium text-sky">
          Смотреть проект
          <ArrowUpRight className="size-4.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </Link>
    </article>
  );
}
