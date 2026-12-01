import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: "solid" | "outline" | "light";
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
};

const variants = {
  solid: "bg-ember text-paper hover:bg-[#d95c17]",
  outline: "border border-ink/25 text-ink hover:border-ink",
  light: "border border-paper/70 text-paper hover:bg-paper hover:text-ink",
};

/** Plain, static button. Renders a link when `href` is given. */
export function Button({
  children,
  href,
  variant = "solid",
  type = "button",
  disabled,
  className = "",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-colors ${variants[variant]} ${
    disabled ? "pointer-events-none opacity-50" : ""
  } ${className}`;

  if (href) {
    const external = href.startsWith("http");
    return external ? (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
