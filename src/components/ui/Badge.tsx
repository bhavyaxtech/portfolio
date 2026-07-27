import { cn } from "~/lib/utils";

export function Badge({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-3 py-1 font-mono text-[11px] tracking-wide text-ink-300",
        className
      )}
    >
      {children}
    </span>
  );
}
