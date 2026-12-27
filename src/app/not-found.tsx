import { ButtonLink } from "@/components/button";

export const metadata = { title: "Страница не найдена | SMM Semey AI", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="wrap section-y">
      <h1 className="h-page">Такой страницы нет</h1>
      <p className="mt-6 max-w-md text-lg text-muted">Возможно, ссылка устарела. Работы и контакты на месте.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/">На главную</ButtonLink>
        <ButtonLink href="/portfolio/" variant="outline">Портфолио</ButtonLink>
      </div>
    </section>
  );
}
