import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/button";
import { ProjectMedia } from "@/components/media";
import { DemoBadge } from "@/components/project-card";
import { getProject, projects } from "@/data/projects";
import { asset } from "@/lib/asset";
import { ratio } from "@/lib/ratio";
import { pageMetadata } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) return {};
  return pageMetadata(`${project.title}: ${project.category} | SMM Semey AI`, project.summary, `/portfolio/${project.slug}/`);
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const wide = project.format === "16:9";

  return (
    <article>
      <div className="wrap pt-8 md:pt-12">
        <Link href="/portfolio/" className="inline-flex items-center gap-2 rounded py-2 text-muted transition-colors hover:text-white">
          <ArrowLeft className="size-4.5" aria-hidden="true" /> Все работы
        </Link>
      </div>
      <div className={`wrap grid gap-x-16 gap-y-10 pt-6 pb-20 md:pb-28 ${wide ? "" : "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]"}`}>
        <div className={wide ? "" : "lg:sticky lg:top-24 lg:order-2 lg:self-start lg:pt-4"}>
          <div className="flex items-center gap-3 text-muted">
            {project.category}, {project.format} {project.demo && <DemoBadge>Демо, не заказ клиента</DemoBadge>}
          </div>
          <h1 className="h-section mt-4">{project.title}</h1>
          {!wide && <Details project={project} />}
        </div>
        <div className={wide ? "" : "lg:order-1"}>
          {project.video ? (
            <video
              src={asset(project.video)}
              poster={asset(project.cover)}
              controls
              loop
              playsInline
              preload="metadata"
              aria-label={project.coverAlt}
              className={`mx-auto w-full rounded-lg bg-panel ${ratio[project.format]} ${project.format === "9:16" ? "max-w-md" : ""}`}
            />
          ) : (
            <ProjectMedia
              project={project}
              sizes="(min-width: 1024px) 45vw, 92vw"
              priority
              className={`mx-auto rounded-lg ${project.format === "9:16" ? "max-w-md" : ""}`}
            />
          )}
          {project.gallery?.map((g) => (
            <div key={g.src} className={`relative mx-auto mt-5 overflow-hidden rounded-lg ${ratio[project.format]} ${project.format === "9:16" ? "max-w-md" : ""}`}>
              <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
            </div>
          ))}
        </div>
        {wide && <div className="max-w-3xl"><Details project={project} /></div>}
      </div>
      <Link href={`/portfolio/${next.slug}/`} className="group block border-t border-line bg-panel">
        <div className="wrap flex items-center justify-between gap-6 py-12 md:py-16">
          <div>
            <p className="text-muted">Следующая работа</p>
            <p className="h-section mt-2 font-display leading-[1.05] font-semibold tracking-[-0.04em]">{next.title}</p>
          </div>
          <ArrowRight className="size-9 shrink-0 text-sky transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true" />
        </div>
      </Link>
    </article>
  );
}

function Details({ project }: { project: (typeof projects)[number] }) {
  return (
    <>
      <div className="mt-6 grid max-w-xl gap-4 text-lg text-muted">
        {project.description.map((p) => <p key={p}>{p}</p>)}
      </div>
      <h2 className="mt-9 text-xl tracking-tight">Что сделано</h2>
      <ul className="mt-4 grid gap-2">
        {project.done.map((d) => (
          <li key={d} className="flex gap-3">
            <Check className="mt-1 size-4.5 shrink-0 text-sky" aria-hidden="true" />{d}
          </li>
        ))}
      </ul>
      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href="/contacts/#form">Обсудить похожий проект</ButtonLink>
        {project.link && <ButtonLink href={project.link} variant="outline">Открыть публикацию</ButtonLink>}
      </div>
    </>
  );
}
