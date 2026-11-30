"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { banners } from "@/lib/catalog";
import { cn } from "@/lib/utils";

export function AccountView() {
  const [mode, setMode] = React.useState<"signin" | "register">("signin");
  const [show, setShow] = React.useState(false);
  const [done, setDone] = React.useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "");
    const password = String(data.get("password") ?? "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      toast.error("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    setDone(true);
    toast.success(mode === "signin" ? "Welcome back to Luxeurs." : "Your account is ready.", {
      description: "This is a demo storefront — no real account has been created.",
    });
  }

  return (
    <section className="wrap py-10 md:py-16">
      <div className="grid overflow-hidden border border-border lg:grid-cols-[0.95fr_1.05fr]">
        <div className="relative hidden min-h-[620px] lg:block">
          <Image
            src={banners[0]}
            alt="Luxeurs winter edit"
            fill
            sizes="50vw"
            className="object-cover object-[50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
          <div className="absolute inset-x-8 bottom-8 text-paper">
            <p className="eyebrow text-gold-soft">The private list</p>
            <p className="mt-3 max-w-xs font-display text-3xl leading-tight">
              Early access, saved pieces and a little more care.
            </p>
          </div>
        </div>

        <div className="bg-paper px-6 py-10 sm:px-10 md:p-14">
          <p className="eyebrow text-oxblood">Your account</p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,4.4vw,3.6rem)] leading-none text-ink">
            {mode === "signin" ? "Welcome back." : "Join the house."}
          </h1>
          <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-stone">
            {mode === "signin"
              ? "Sign in to track orders, save pieces and check out faster."
              : "Create an account for early access to drops and a faster checkout."}
          </p>

          <div className="mt-7 flex gap-6 border-b border-border">
            {[
              { id: "signin" as const, label: "Sign in" },
              { id: "register" as const, label: "Create account" },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setMode(tab.id);
                  setDone(false);
                }}
                className={cn(
                  "-mb-px border-b-2 pb-3 text-[10px] uppercase tracking-[0.18em] transition-colors",
                  mode === tab.id
                    ? "border-oxblood text-ink"
                    : "border-transparent text-stone hover:text-ink",
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {done ? (
            <div className="mt-8 border border-border bg-cream/40 p-6">
              <p className="font-display text-2xl text-ink">
                {mode === "signin" ? "You're signed in." : "Account created."}
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-stone">
                This is a demonstration storefront, so there&rsquo;s no account dashboard yet. Your bag
                and wishlist are saved on this device.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button asChild>
                  <Link href="/collections/new-arrivals">
                    Start shopping <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button variant="outline" onClick={() => setDone(false)}>
                  Back
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="mt-7 space-y-5">
              {mode === "register" && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="firstName">First name</Label>
                    <Input id="firstName" name="firstName" placeholder="Ayesha" required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last name</Label>
                    <Input id="lastName" name="lastName" placeholder="Khan" required />
                  </div>
                </div>
              )}
              <div>
                <Label htmlFor="email">Email address</Label>
                <Input id="email" name="email" type="email" placeholder="you@example.com" required />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={show ? "text" : "password"}
                    placeholder="At least 6 characters"
                    required
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShow((v) => !v)}
                    aria-label={show ? "Hide password" : "Show password"}
                    className="absolute right-0 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center text-stone hover:text-ink"
                  >
                    {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              </div>

              {mode === "signin" && (
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 text-[11px] text-stone">
                    <input type="checkbox" className="size-3.5 accent-[#6d1f2a]" /> Keep me signed in
                  </label>
                  <button
                    type="button"
                    onClick={() => toast.info("Password reset is disabled in this demo.")}
                    className="text-[10px] uppercase tracking-[0.12em] text-stone underline-offset-4 hover:text-ink hover:underline"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              <Button type="submit" className="w-full">
                {mode === "signin" ? "Sign in" : "Create account"}
                <ArrowRight className="size-4" />
              </Button>

              <p className="text-[10px] leading-relaxed text-stone">
                By continuing you agree to our{" "}
                <Link href="/pages/terms-conditions" className="text-ink underline underline-offset-2">
                  terms
                </Link>{" "}
                and{" "}
                <Link href="/pages/privacy-policy" className="text-ink underline underline-offset-2">
                  privacy policy
                </Link>
                . This is a demo — please don&rsquo;t use a real password.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
