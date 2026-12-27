import { ContactBlock } from "@/components/contact-block";
import { PageHead } from "@/components/page-head";
import { PortfolioGallery } from "@/components/portfolio-gallery";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Портфолио: Reels, TikTok, дизайн и реклама | SMM Semey AI",
  "Примеры Reels, роликов для TikTok, дизайна Instagram, рекламных креативов и AI-контента от SMM Semey AI, Семей.",
  "/portfolio/",
);

export default function PortfolioPage() {
  return (
    <>
      <PageHead title="Портфолио">
        <p>
          Ролики, посты и реклама в тех форматах, в которых их видят в ленте.
          {projects.some((p) => p.demo) && " Работы с пометкой «Демо» показывают форматы и не относятся к реальным клиентам."}
        </p>
      </PageHead>
      <section className="wrap pb-[clamp(4rem,8vw,7rem)]" aria-label="Работы">
        <PortfolioGallery />
      </section>
      <ContactBlock title="Хотите так же для себя?" text="Пришлите ссылку на свой профиль, и мы предложим идею под ваш бизнес." />
    </>
  );
}
