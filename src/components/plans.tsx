import { Check } from "lucide-react";
import { plans } from "@/data/pricing";
import { orderLink } from "@/lib/site";
import { ButtonLink } from "./button";

export function Plans() {
  return (
    <div className="grid overflow-hidden rounded-xl border border-line lg:grid-cols-3">
      {plans.map((plan) => (
        <section
          key={plan.slug}
          aria-labelledby={`plan-${plan.slug}`}
          className={`flex flex-col border-line p-6 not-last:border-b sm:p-8 lg:not-last:border-r lg:not-last:border-b-0 ${plan.highlighted ? "bg-panel" : ""}`}
        >
          <h3 id={`plan-${plan.slug}`} className="text-4xl">{plan.name}</h3>
          <p className="mt-3 text-muted lg:min-h-[3.1em]">{plan.tagline}</p>
          <p className="mt-6 font-display text-[1.75rem] leading-tight font-semibold tracking-tight">{plan.price}</p>
          <p className="text-muted">{plan.period}</p>
          <dl className="mt-6 border-t border-line">
            {[["Публикации", plan.posts], ["Reels", plan.reels], ["Stories", plan.stories]].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-line py-2.5">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
            <div className="border-b border-line py-2.5">
              <dt className="text-muted">Объём работы</dt>
              <dd>{plan.volume}</dd>
            </div>
          </dl>
          <ul className="mt-6 mb-8 grid gap-2.5">
            {plan.features.map((f) => (
              <li key={f} className="flex gap-3">
                <Check className="mt-1 size-4.5 shrink-0 text-sky" aria-hidden="true" />{f}
              </li>
            ))}
          </ul>
          <ButtonLink href={orderLink({ plan: plan.slug })} variant={plan.highlighted ? "primary" : "outline"} className="mt-auto w-full">
            Заказать {plan.name}
          </ButtonLink>
        </section>
      ))}
    </div>
  );
}
