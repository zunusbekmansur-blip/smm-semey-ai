import Link from "next/link";
import type { ReactNode } from "react";

const base =
  "inline-flex min-h-13 items-center justify-center gap-2.5 rounded-lg px-6 font-medium transition-colors duration-200";
const variants = {
  primary: "bg-violet text-white hover:bg-violet-deep",
  outline: "border border-white/25 text-white hover:border-white hover:bg-white hover:text-bg",
  light: "bg-white text-bg hover:bg-bg hover:text-white",
};

export const buttonClass = (variant: keyof typeof variants = "primary", extra = "") =>
  `${base} ${variants[variant]} ${extra}`;

type Props = { href: string; children: ReactNode; variant?: keyof typeof variants; className?: string };

export function ButtonLink({ href, children, variant = "primary", className = "" }: Props) {
  const cls = buttonClass(variant, className);
  if (href.startsWith("/")) return <Link href={href} className={cls}>{children}</Link>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={cls} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {children}
    </a>
  );
}
