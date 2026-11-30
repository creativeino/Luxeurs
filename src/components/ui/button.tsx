import * as React from "react";
import { Slot } from "radix-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.18em] transition-all duration-300 disabled:pointer-events-none disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-oxblood/40 focus-visible:ring-offset-2 focus-visible:ring-offset-paper [&_svg]:size-4 [&_svg]:shrink-0 cursor-pointer",
  {
    variants: {
      variant: {
        primary: "bg-oxblood text-paper hover:bg-oxblood-deep",
        dark: "bg-ink text-paper hover:bg-oxblood",
        outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
        light: "border border-paper/35 text-paper hover:bg-paper hover:text-ink",
        ghost: "text-ink hover:bg-ink/[0.06]",
        link: "h-auto p-0 text-ink underline-offset-4 hover:underline tracking-[0.14em]",
      },
      size: {
        default: "h-12 px-7",
        sm: "h-9 px-4 text-[10px]",
        lg: "h-14 px-9",
        icon: "h-10 w-10 p-0",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & { asChild?: boolean };

function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { Button, buttonVariants };
