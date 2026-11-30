"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { useCart, usePrefs, useWishlist } from "@/lib/store";

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    void useCart.persist.rehydrate();
    void usePrefs.persist.rehydrate();
    void useWishlist.persist.rehydrate();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={250}>
        {children}
        <Toaster />
      </TooltipProvider>
    </MotionConfig>
  );
}
