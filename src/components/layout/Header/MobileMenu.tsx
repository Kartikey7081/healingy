"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navigationItems } from "@/data/navigation";
import Button from "@/components/common/Button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
}: MobileMenuProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[100] lg:hidden">
      <button
        type="button"
        aria-label="Close menu overlay"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
      />

      <aside className="absolute right-0 top-0 h-full w-[85%] max-w-[380px] overflow-y-auto bg-white p-5 shadow-2xl sm:p-7">
        <div className="mb-8 flex items-center justify-between">
          <span className="text-xl font-semibold text-[var(--color-primary)]">
            Menu
          </span>

          <button
            type="button"
            aria-label="Close menu"
            onClick={onClose}
            className="rounded-full p-2 text-[var(--color-primary)] hover:bg-[var(--color-secondary-light)]"
          >
            <X size={23} />
          </button>
        </div>

        <nav className="space-y-2">
          {navigationItems.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href ?? "#"}
                onClick={onClose}
                className="block border-b border-[var(--color-border)] py-4 text-base font-medium text-[var(--color-primary)]"
              >
                {item.label}
              </Link>

              {item.children && (
                <div className="ml-4">
                  {item.children.map((child) => (
                    <Link
                      key={child.label}
                      href={child.href ?? "#"}
                      onClick={onClose}
                      className="block py-3 text-sm text-[var(--color-text-muted)]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="mt-8">
          <Button fullWidth size="lg">
            Get Your Consult!
          </Button>
        </div>
      </aside>
    </div>
  );
}