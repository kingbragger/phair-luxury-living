import { Link } from "@tanstack/react-router";
import logoMark from "@/assets/phair-logo-mark.png";
import { cn } from "@/lib/utils";

export function Logo({
  className,
  invert = false,
  showText = true,
}: {
  className?: string;
  invert?: boolean;
  showText?: boolean;
}) {
  return (
    <Link to="/" className={cn("flex items-center gap-2.5 group", className)} aria-label="PHAIR Lifestyle home">
      <img
        src={logoMark}
        alt="PHAIR Lifestyle"
        width={40}
        height={40}
        className="h-9 w-9 object-contain transition-transform duration-500 group-hover:rotate-[8deg]"
      />
      {showText && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-display text-xl font-bold tracking-tight",
              invert ? "text-primary-foreground" : "text-foreground",
            )}
          >
            PHAIR
          </span>
          <span
            className={cn(
              "text-[0.62rem] font-semibold uppercase tracking-[0.35em]",
              invert ? "text-primary-foreground/70" : "text-primary",
            )}
          >
            Lifestyle
          </span>
        </span>
      )}
    </Link>
  );
}
