import Link from "next/link";
import { cn } from "@/lib/utils";
import { TQLFamilyIcon } from "./TQLFamilyIcon";

interface TQLFamilyLogoProps {
  variant?: "horizontal" | "stacked" | "icon";
  theme?: "light" | "dark" | "auto";
  className?: string;
  href?: string;
  showTagline?: boolean;
}

export function TQLFamilyLogo({
  variant = "horizontal",
  theme = "auto",
  className,
  href = "/",
  showTagline = false,
}: TQLFamilyLogoProps) {
  const isLight = theme === "light";
  const isDark = theme === "dark";

  const textColor = isLight ? "text-white" : isDark ? "text-navy" : "text-foreground";
  const subColor = isLight ? "text-tql-gold" : "text-muted";
  const iconVariant = isLight ? "light" : isDark ? "dark" : "gold";

  const content = (
    <div
      className={cn(
        "flex items-center gap-3",
        variant === "stacked" && "flex-col text-center gap-2",
        className
      )}
    >
      <TQLFamilyIcon variant={iconVariant} size={variant === "icon" ? 36 : 40} />
      {variant !== "icon" && (
        <div className={cn(variant === "stacked" && "items-center")}>
          <div className={cn("font-display font-bold tracking-tight leading-tight", textColor)}>
            <span className="text-tql-gold">TQL</span>{" "}
            <span className={cn("font-semibold", isLight ? "text-white" : "")}>Family</span>
          </div>
          {showTagline && (
            <p className={cn("text-xs mt-0.5", subColor)}>
              Building Companies That Help Other Companies Grow.
            </p>
          )}
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex focus:outline-none focus-visible:ring-2 focus-visible:ring-tql-gold rounded-lg" aria-label="The TQL Family - Home">
        {content}
      </Link>
    );
  }

  return content;
}