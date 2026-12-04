import Link from "next/link";
import {
  ButtonHTMLAttributes,
  ReactNode,
  AnchorHTMLAttributes,
} from "react";

interface BaseProps {
  children: ReactNode;
  variant?: "none" | "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  className?: string;
}

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type Props = ButtonProps | LinkButtonProps;

export default function Button({
  children,
  variant = "none",
  size = "md",
  fullWidth = false,
  className = "",
  ...props
}: Props) {
  const baseStyles =
    "group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden font-medium transition-all duration-300 focus:outline-none disabled:pointer-events-none disabled:opacity-50";

  const variants = {
    none: "",

    primary:
      "bg-[var(--color-secondary)] text-[var(--color-primary)]",

    secondary:
      "bg-[var(--color-primary)] text-white",

    outline:
      "border border-[var(--color-primary)] bg-transparent text-[var(--color-primary)]",

    ghost:
      "bg-transparent text-[var(--color-primary)]",
  };

  const sizes = {
    sm: "h-9 rounded-md px-4 text-sm",
    md: "h-11 rounded-lg px-5 text-sm",
    lg: "h-13 rounded-xl px-7 text-base",
  };

  const classes = [
    baseStyles,
    variants[variant],
    sizes[size],
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      {/* LEFT → RIGHT HOVER LAYER */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-0
          z-0
          origin-left
          scale-x-0
          bg-[#4a2917]
          transition-transform
          duration-500
          ease-out
          group-hover:scale-x-100
        "
      />

      {/* CONTENT */}
      <span
        className="
          relative
          z-10
          flex
          items-center
          gap-2
          transition-colors
          duration-300
          group-hover:text-white
        "
      >
        {children}
      </span>
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link
        href={props.href}
        className={classes}
        {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}