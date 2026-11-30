import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      className={cn(
        "min-h-28 w-full resize-y border-b border-ink/20 bg-transparent py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-stone/60 focus:border-oxblood",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
