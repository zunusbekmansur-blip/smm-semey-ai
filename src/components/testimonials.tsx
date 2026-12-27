import { testimonials } from "@/data/testimonials";

/** Раздел появится сам, когда в testimonials.ts будет хотя бы один отзыв */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section className="wrap section-y">
      <h2 className="h-section">Отзывы</h2>
      <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2">
        {testimonials.map((t) => (
          <figure key={t.name + t.business} className="border-t border-line pt-6">
            <blockquote className="text-xl">{t.text}</blockquote>
            <figcaption className="mt-5 text-muted">
              <span className="text-white">{t.name}</span>, {t.business}
              {t.source && (
                <> · <a href={t.source} target="_blank" rel="noopener noreferrer" className="text-sky underline underline-offset-4">Источник</a></>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
