import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "primary-on-paper" | "secondary-on-paper";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-pill px-6 text-[0.95rem] font-medium transition-[background-color,color,border-color,transform] duration-(--duration-fast) ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-electric-strong text-white hover:bg-electric",
  secondary: "border border-line-strong text-paper hover:border-paper hover:bg-paper hover:text-ink",
  ghost: "px-0 text-paper hover:text-electric-soft",
  "primary-on-paper": "bg-ink text-paper hover:bg-electric-strong hover:text-white",
  "secondary-on-paper": "border border-line-dark text-ink hover:border-ink hover:bg-ink hover:text-paper",
};

function Arrow() {
  return (
    <span aria-hidden="true" className="relative inline-flex size-4 overflow-hidden">
      <ArrowUpRight className="absolute size-4 transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover/btn:-translate-y-4 group-hover/btn:translate-x-4" strokeWidth={1.75} />
      <ArrowUpRight className="absolute size-4 -translate-x-4 translate-y-4 transition-transform duration-(--duration-base) ease-(--ease-out-expo) group-hover/btn:translate-x-0 group-hover/btn:translate-y-0" strokeWidth={1.75} />
    </span>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

export function ButtonLink({ variant = "primary", arrow = true, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={cn(base, variants[variant], className)} {...props}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; arrow?: boolean };

export function Button({ variant = "primary", arrow = false, className, children, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], className)} {...props}>
      <span className="inline-flex items-center gap-2">{children}</span>
      {arrow && <Arrow />}
    </button>
  );
}
