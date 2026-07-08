import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "gold";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  external?: boolean;
  children: React.ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-navy text-white hover:bg-navy/90 dark:bg-tql-gold dark:text-navy dark:hover:bg-tql-gold/90",
  secondary: "bg-soft-blue text-navy hover:bg-soft-blue/80 dark:bg-charcoal-slate dark:text-white dark:hover:bg-charcoal-slate/80",
  outline: "border-2 border-navy/20 text-navy hover:border-tql-gold hover:text-tql-gold dark:border-white/20 dark:text-white dark:hover:border-tql-gold",
  ghost: "text-navy hover:bg-navy/5 dark:text-white dark:hover:bg-white/5",
  gold: "bg-tql-gold text-navy hover:bg-tql-gold/90 font-semibold",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  href,
  external,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-tql-gold focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}