"use client";

import * as React from "react";
import { Check } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [sent, setSent] = React.useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      toast.error("Tell us a little more so we can help.");
      return;
    }
    setSent(true);
    toast.success("Message received.", {
      description: "We usually reply within one working day.",
    });
  }

  if (sent) {
    return (
      <div className="border border-border bg-cream/40 p-8 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full border border-oxblood/30 bg-oxblood/5">
          <Check className="size-5 text-oxblood" />
        </span>
        <h3 className="mt-4 font-display text-2xl text-ink">Thank you for writing.</h3>
        <p className="mx-auto mt-2 max-w-sm text-[12px] leading-relaxed text-stone">
          Your message is with the studio. We reply within one working day. (Demo store — no message
          was actually sent.)
        </p>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setSent(false)}
          className="mt-5"
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="border border-border bg-paper p-5 sm:p-7">
      <h2 className="font-display text-2xl text-ink">Write to us</h2>
      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Your name</Label>
          <Input id="name" name="name" placeholder="Ayesha Khan" required />
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" placeholder="you@example.com" required />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="subject">Subject</Label>
          <Input id="subject" name="subject" placeholder="Order, sizing, press…" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">Message</Label>
          <Textarea id="message" name="message" placeholder="How can we help?" required />
        </div>
      </div>
      <Button type="submit" className="mt-6">
        Send message
      </Button>
    </form>
  );
}
