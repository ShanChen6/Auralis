import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium transition-all duration-300 ease-calm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary:
          "bg-accent text-accent-foreground hover:brightness-110 active:scale-[0.98]",
        soft: "bg-surface-strong text-foreground hover:brightness-110",
        ghost: "text-muted hover:bg-foreground/5 hover:text-foreground",
        outline: "border border-border text-foreground hover:border-primary/50 hover:text-primary",
        /* Nằm trên cảnh minh họa: màu cố định ở cả hai giao diện */
        onScene: "bg-accent text-accent-foreground hover:brightness-110 active:scale-[0.98]",
        onSceneOutline: "border border-white/50 bg-black/25 text-white hover:bg-black/45",
      },
      size: {
        sm: "h-11 sm:h-9 px-3.5 text-sm",
        md: "h-11 px-5",
        lg: "h-12 px-5 sm:px-7 text-base",
        icon: "size-11",
        "icon-sm": "size-11 sm:size-10",
        "icon-lg": "size-14",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

export function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "button";
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export { buttonVariants };
