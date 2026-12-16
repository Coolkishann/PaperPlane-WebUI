import * as React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type VButtonVariant = "primary" | "contrast" | "outline" | "ghost";
type VButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<VButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-brand hover:bg-accent-hover",
  contrast:
    "bg-[#f6f3ec] text-[#221d16] shadow-brand hover:bg-white",
  outline:
    "border-border bg-transparent text-text-1 hover:bg-surface-raised/60",
  ghost:
    "bg-transparent text-text-2 hover:bg-surface-raised/60 hover:text-text-1",
};

const SIZE_CLASSES: Record<VButtonSize, string> = {
  sm: "h-8 gap-1.5 px-4 text-xs",
  md: "h-10 gap-2 px-5 text-sm",
  lg: "h-11 gap-2 px-6 text-sm",
};

export interface VButtonProps
  extends Omit<React.ComponentProps<typeof Button>, "variant" | "size"> {
  href?: string;
  external?: boolean;
  variant?: VButtonVariant;
  size?: VButtonSize;
  arrow?: boolean;
}

export function VButton({
  href,
  external = false,
  variant = "primary",
  size = "md",
  arrow = false,
  className,
  children,
  ...props
}: VButtonProps) {
  const classes = cn(
    "rounded-full font-medium transition-all",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  const content = (
    <>
      {children}
      {arrow && (
        <ArrowRight className="size-4 transition-transform duration-200 group-hover/button:translate-x-0.5" />
      )}
    </>
  );

  if (href) {
    return (
      <Button
        className={classes}
        variant={variant === "outline" ? "outline" : variant === "ghost" ? "ghost" : "default"}
        nativeButton={false}
        render={
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
          />
        }
        {...props}
      >
        {content}
      </Button>
    );
  }

  return (
    <Button
      className={classes}
      variant={variant === "outline" ? "outline" : variant === "ghost" ? "ghost" : "default"}
      {...props}
    >
      {content}
    </Button>
  );
}
