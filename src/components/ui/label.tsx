import * as React from "react";
import { cn } from "@/lib/utils";

function Label({ className, ...props }: React.ComponentProps<"label">) {
  return (
    <label
      className={cn("mb-2 block text-[10px] uppercase tracking-[0.2em] text-stone", className)}
      {...props}
    />
  );
}

export { Label };
