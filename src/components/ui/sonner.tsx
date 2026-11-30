"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster(props: ToasterProps) {
  return (
    <Sonner
      theme="light"
      position="bottom-center"
      offset={24}
      gap={10}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-none !border !border-ink/15 !bg-paper !text-ink !font-sans !shadow-[0_18px_50px_-20px_rgba(26,22,17,0.4)]",
          title: "!text-[12px] !uppercase !tracking-[0.16em]",
          description: "!text-[12px] !text-stone",
          actionButton: "!rounded-none !bg-oxblood !text-paper",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
