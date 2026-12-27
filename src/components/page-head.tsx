import type { ReactNode } from "react";

export function PageHead({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="wrap grid items-end gap-6 pt-14 pb-12 md:pt-24 md:pb-16 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
      <h1 className="h-page">{title}</h1>
      <div className="max-w-lg text-lg text-muted lg:pb-2">{children}</div>
    </div>
  );
}
