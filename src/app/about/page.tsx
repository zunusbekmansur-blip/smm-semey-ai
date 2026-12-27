import { UserRound } from "lucide-react";
import Image from "next/image";
import { ContactBlock } from "@/components/contact-block";
import { Reveal } from "@/components/motion";
import { about } from "@/data/about";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "О нас: подход к SMM, контенту и AI | SMM Semey AI",
  "SMM Semey AI из Семея: как мы подходим к маркетингу, контенту и технологиям и зачем используем AI.",
  "/about/",
);

export default function AboutPage() {
  return (
    <>
      <section className="wrap grid gap-x-16 gap-y-12 pt-14 pb-20 md:pt-24 md:pb-28 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h1 className="h-page">О нас</h1>
          <p className="mt-10 max-w-3xl font-display text-[clamp(1.5rem,2.7vw,2.5rem)] leading-[1.2] font-medium tracking-[-0.03em]">{about.intro}</p>
          <p className="mt-6 max-w-2xl text-lg text-muted">{about.bio}</p>
          <dl className="mt-12 max-w-2xl border-t border-line">
            {about.facts.map((f) => (
              <div key={f.label} className="grid gap-x-6 border-b border-line py-4 sm:grid-cols-[14rem_1fr]">
                <dt className="text-muted">{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <figure className="max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-line bg-panel">
            {about.photo ? (
              <Image src={about.photo} alt={`${about.name}, ${about.role}`} fill loading="eager" sizes="(min-width: 1024px) 36vw, 92vw" className="object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-muted">
                <UserRound className="size-9" aria-hidden="true" />[ВАШЕ ФОТО]
              </div>
            )}
          </div>
          <figcaption className="mt-4">{about.name}<span className="block text-muted">{about.role}</span></figcaption>
        </figure>
      </section>
      <section className="bg-panel">
        <div className="wrap section-y">
          <h2 className="h-section max-w-3xl">Из чего складывается работа</h2>
          <div className="mt-14 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {about.principles.map((p, i) => (
              <Reveal key={p.title} delay={(i % 2) * 0.08} className="border-t border-line pt-6">
                <h3 className="h-item">{p.title}</h3>
                <p className="mt-3 max-w-lg text-lg text-muted">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <ContactBlock title="Познакомимся?" text="Напишите в WhatsApp или оставьте заявку. Начнём с разговора о вашем бизнесе." />
    </>
  );
}
