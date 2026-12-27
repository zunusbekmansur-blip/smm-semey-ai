"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/data/services";
import { ratio } from "@/lib/ratio";

/** Список услуг: при наведении справа меняется пример */
export function ServiceIndex() {
  const [active, setActive] = useState(0);
  const examples = services.filter((s, i) => services.findIndex((x) => x.image === s.image) === i);
  return (
    <div className="grid gap-16 lg:grid-cols-[1fr_minmax(0,24rem)] xl:grid-cols-[1fr_minmax(0,28rem)]">
      <ul className="border-t border-line">
        {services.map((s, i) => (
          <li key={s.slug} className="border-b border-line">
            <Link
              href={`/services/#${s.slug}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group grid grid-cols-[1fr_auto] items-center gap-x-6 py-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_auto]"
            >
              <h3 className="h-item transition-transform duration-300 ease-out-expo group-hover:translate-x-2">{s.title}</h3>
              <p className="col-start-1 mt-1 text-muted md:col-start-2 md:mt-0">{s.short}</p>
              <ArrowRight className="col-start-2 row-span-2 row-start-1 size-5 text-muted transition-colors group-hover:text-sky md:col-start-3 md:row-span-1" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <div className="sticky top-28 hidden aspect-[4/5] self-start lg:block" aria-hidden="true">
        {examples.map((e) => (
          <div
            key={e.image}
            className={`absolute top-0 right-0 overflow-hidden rounded-lg bg-panel transition-[opacity,translate] duration-400 ease-out ${ratio[e.imageFormat]} ${
              e.imageFormat === "9:16" ? "w-[78%]" : "w-full"
            } ${services[active].image === e.image ? "opacity-100" : "translate-y-3 opacity-0"}`}
          >
            <Image src={e.image} alt="" fill sizes="28rem" className="object-cover" />
          </div>
        ))}
      </div>
    </div>
  );
}
