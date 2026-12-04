import Link from "next/link";
import { Flower2 } from "lucide-react";

export default function Logo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2"
      aria-label="Healingy home"
    >
      <Flower2
        size={42}
        strokeWidth={1.5}
        className="text-[var(--color-primary)]"
      />

      <span className="text-2xl font-semibold tracking-tight text-[var(--color-primary)] sm:text-[28px]">
        Healingy
      </span>
    </Link>
  );
}