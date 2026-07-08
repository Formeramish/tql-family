import { cn } from "@/lib/utils";

interface TQLFamilyIconProps {
  className?: string;
  variant?: "light" | "dark" | "gold";
  size?: number;
}

export function TQLFamilyIcon({ className, variant = "gold", size = 40 }: TQLFamilyIconProps) {
  const primary = variant === "light" ? "#FAFAF7" : variant === "dark" ? "#0B1F36" : "#D4A437";
  const secondary = variant === "light" ? "#D4A437" : variant === "dark" ? "#D4A437" : "#0B1F36";
  const accent = variant === "light" ? "#19B8A6" : "#19B8A6";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="44" height="44" rx="10" fill={secondary} fillOpacity={variant === "gold" ? 0.15 : 0.1} />
      <path d="M8 36 L24 8 L40 36" stroke={primary} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" opacity="0.3" />
      <rect x="10" y="22" width="5" height="14" rx="1.5" fill={primary} />
      <rect x="17" y="16" width="5" height="20" rx="1.5" fill={accent} />
      <rect x="24" y="12" width="5" height="24" rx="1.5" fill={primary} />
      <rect x="31" y="18" width="5" height="18" rx="1.5" fill="#12715B" />
      <line x1="8" y1="36" x2="40" y2="36" stroke={primary} strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="8" r="3" fill={primary} />
    </svg>
  );
}