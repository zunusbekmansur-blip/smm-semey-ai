/** Знак: три формата контента, 9:16, 1:1 и 16:9 */
export function Logo() {
  return (
    <span className="flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight whitespace-nowrap">
      <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true">
        <rect width="11" height="28" rx="2.5" fill="#7957ff" />
        <rect x="14" width="14" height="14" rx="2.5" fill="#fff" />
        <rect x="14" y="17" width="14" height="11" rx="2.5" fill="#58b8ff" />
      </svg>
      SMM Semey AI
    </span>
  );
}
