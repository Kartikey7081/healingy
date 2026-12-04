"use client";

import { Search, ShoppingBag } from "lucide-react";
import Button from "@/components/common/Button";

export default function HeaderActions() {
  return (
    <div className="hidden items-center gap-5 lg:flex">
      {/* Search */}
      <button
        type="button"
        aria-label="Search"
        className="
          text-[var(--color-primary)]
          transition-transform
          duration-200
          hover:scale-110
        "
      >
        <Search size={24} strokeWidth={1.8} />
      </button>

      {/* Shopping Bag */}
      <button
        type="button"
        aria-label="Shopping cart"
        className="
          relative
          text-[var(--color-primary)]
          transition-transform
          duration-200
          hover:scale-110
        "
      >
        <ShoppingBag size={23} strokeWidth={1.8} />

        <span
          className="
            absolute
            -right-2
            -top-2
            flex
            h-4
            min-w-4
            items-center
            justify-center
            rounded-full
            bg-[var(--color-primary)]
            px-1
            text-[10px]
            font-medium
            text-white
          "
        >
          2
        </span>
      </button>

      {/* Consultation Button */}
      <Button
        href="/contact"
        variant="none"
        size="lg"
        className="
          ml-1
          whitespace-nowrap
          rounded-full
          bg-[#fbd5bb]
          px-7
          py-4
          font-semibold
          text-[#4a2917]
        "
      >
        Get Your Consult!
      </Button>
    </div>
  );
}