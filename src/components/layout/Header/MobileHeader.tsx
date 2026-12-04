"use client";

import { Menu, Search, ShoppingBag } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

export default function MobileHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <header className="border-b border-[var(--color-border)] bg-white lg:hidden">
        <div className="flex min-h-[76px] items-center justify-between px-4 sm:px-6">
          <Logo />

          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Search"
              className="text-[var(--color-primary)]"
            >
              <Search size={21} />
            </button>

            <button
              type="button"
              aria-label="Shopping cart"
              className="relative text-[var(--color-primary)]"
            >
              <ShoppingBag size={21} />

              <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[var(--color-primary)] px-1 text-[9px] text-white">
                2
              </span>
            </button>

            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen(true)}
              className="text-[var(--color-primary)]"
            >
              <Menu size={25} />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      />
    </>
  );
}