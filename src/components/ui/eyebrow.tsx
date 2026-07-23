import { cn } from "@/lib/utils";

/**
 * A permit-stamp style label — replaces the plain small-caps "eyebrow" text
 * pattern with something closer to an expedition dossier's ink stamp.
 */
export function Eyebrow({
  children,
  className,
  tone = "dark",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] uppercase",
        tone === "dark" ? "text-brass-light" : "text-rust-dark",
        className
      )}
    >
      <span className={cn("inline-block h-1 w-1 rounded-full", tone === "dark" ? "bg-brass-light" : "bg-rust")} />
      {children}
    </span>
  );
}
