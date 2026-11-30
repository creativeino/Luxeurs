"use client";

import * as React from "react";
import { toast } from "sonner";
import { ArrowRight, Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function NewsletterForm({
  variant = "dark",
  className,
  placeholder = "Your email address",
}: {
  variant?: "dark" | "light";
  className?: string;
  placeholder?: string;
}) {
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);
  const dark = variant === "dark";

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setDone(true);
    toast.success("You're on the list.", {
      description: "Look out for our first letter from the atelier.",
    });
  }

  return (
    <form onSubmit={onSubmit} className={cn("w-full", className)}>
      <div
        className={cn(
          "flex items-center gap-3 border-b pb-2",
          dark ? "border-paper/25" : "border-ink/25",
        )}
      >
        <Input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={placeholder}
          aria-label="Email address"
          className={cn(
            "h-11 border-0 text-sm focus:border-0",
            dark ? "text-paper placeholder:text-paper/40" : "text-ink placeholder:text-stone/60",
          )}
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className={cn(
            "flex size-10 shrink-0 items-center justify-center transition-colors",
            dark ? "bg-paper text-ink hover:bg-gold-soft" : "bg-ink text-paper hover:bg-oxblood",
          )}
        >
          {done ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
        </button>
      </div>
      <p className={cn("mt-3 text-[10px] tracking-[0.06em]", dark ? "text-paper/40" : "text-stone")}>
        {done ? "Thank you — welcome to Luxeurs." : "Occasional letters. New drops, nothing else."}
      </p>
    </form>
  );
}
