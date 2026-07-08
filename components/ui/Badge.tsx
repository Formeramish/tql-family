import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "gold" | "teal" | "emerald" | "bronze" | "coming-soon";
  className?: string;
}

const variants = {
  default: "bg-navy/10 text-navy dark:bg-white/10 dark:text-white",
  gold: "bg-tql-gold/15 text-tql-gold",
  teal: "bg-software-teal/15 text-software-teal",
  emerald: "bg-acquisition-emerald/15 text-acquisition-emerald",
  bronze: "bg-equipment-bronze/15 text-equipment-bronze",
  "coming-soon": "bg-equipment-bronze/20 text-equipment-bronze border border-equipment-bronze/30",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide uppercase",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}