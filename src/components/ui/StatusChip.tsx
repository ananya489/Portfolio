import type { Status } from "@/types";
import { cn } from "@/lib/cn";

const copy: Record<Status, string> = {
  implemented: "Implemented",
  partial: "Partial",
  planned: "Planned",
};

export function StatusChip({ status, className }: { status: Status; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
        status === "implemented" && "border-accent/40 text-accent",
        status === "partial" && "border-warn/50 text-warn",
        status === "planned" && "border-dashed border-muted/60 text-muted",
        className
      )}
    >
      <span
        aria-hidden
        className={cn(
          "h-1.5 w-1.5 rounded-full",
          status === "implemented" && "bg-accent",
          status === "partial" && "bg-warn",
          status === "planned" && "border border-muted"
        )}
      />
      {copy[status]}
    </span>
  );
}
