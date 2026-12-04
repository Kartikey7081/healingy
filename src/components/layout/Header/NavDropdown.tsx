"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { NavigationItem } from "@/types/navigation";

interface NavDropdownProps {
  item: NavigationItem;
}

export default function NavDropdown({ item }: NavDropdownProps) {
  if (!item.children?.length) {
    return (
      <Link
        href={item.href ?? "#"}
        className="relative flex items-center gap-1 py-3 text-[15px] font-medium text-[var(--color-primary)] transition-colors hover:text-[var(--color-primary-light)]"
      >
        {item.label}

        {item.label === "Home" && (
          <span className="absolute bottom-0 left-0 h-[2px] w-full bg-[var(--color-primary)]" />
        )}
      </Link>
    );
  }

  return (
    <div className="group relative">
      <button
        type="button"
        className="flex items-center gap-1 py-3 text-[15px] font-medium text-[var(--color-primary)]"
        aria-haspopup="menu"
      >
        {item.label}

        <ChevronDown
          size={16}
          strokeWidth={1.8}
          className="transition-transform duration-200 group-hover:rotate-180"
        />
      </button>

      <div className="invisible absolute left-0 top-full z-50 w-56 translate-y-2 rounded-lg border border-[var(--color-border)] bg-white p-2 opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
        {item.children.map((child) => (
          <Link
            key={child.label}
            href={child.href ?? "#"}
            className="block rounded-md px-4 py-3 text-sm text-[var(--color-text)] transition-colors hover:bg-[var(--color-secondary-light)]"
          >
            {child.label}
          </Link>
        ))}
      </div>
    </div>
  );
}