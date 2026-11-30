import * as React from "react";
import { cn } from "@/lib/utils";

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & { variant?: "default" | "sale" | "new" | "muted" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-[9px] uppercase tracking-[0.2em]",
        variant === "default" && "bg-ink text-paper",
        variant === "sale" && "bg-oxblood text-paper",
        variant === "new" && "bg-paper/90 text-ink backdrop-blur",
        variant === "muted" && "bg-cream text-stone",
        className,
      )}
      {...props}
    />
  );
}

export { Badge };
