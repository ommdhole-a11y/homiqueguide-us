"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import { mainNav } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="container-main">
        <div className="flex h-16 items-center justify-between lg:h-18">
          <Link href="/" className="flex shrink-0 items-center gap-2" aria-label="Homique USA home">
          <img src="/logo.svg" alt="Homique" width="148" height="48" className="h-10 w-auto sm:h-11" />
          <span className="rounded-md bg-primary-light px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-primary">USA</span>
        </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {mainNav.map((item) =>
              item.children ? (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <Link
                    href={item.href}
                    className="flex items-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-primary-light hover:text-primary"
                  >
                    {item.label}
                    <ChevronDown className="h-4 w-4" />
                  </Link>
                  {openDropdown === item.label && (
                    <div className="absolute left-0 top-full w-52 rounded-lg border border-slate-200 bg-white py-2 shadow-lg">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-body transition-colors hover:bg-primary-light hover:text-primary"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-body transition-colors hover:bg-primary-light hover:text-primary"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="hidden xl:block">
            <Link href="/contact-us" className="btn-primary">
              Get in Touch
            </Link>
          </div>

          <button
            type="button"
            className="rounded-lg p-2 text-body xl:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "border-t border-slate-200 bg-white xl:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <nav className="container-main space-y-1 py-4">
          {mainNav.map((item) => (
            <div key={item.label}>
              <Link
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-heading hover:bg-primary-light"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
              {item.children && (
                <div className="ml-4 space-y-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className="block rounded-lg px-3 py-2 text-sm text-muted hover:bg-primary-light hover:text-primary"
                      onClick={() => setMobileOpen(false)}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
          <Link
            href="/contact-us"
            className="btn-primary mt-3 w-full"
            onClick={() => setMobileOpen(false)}
          >
            Get in Touch
          </Link>
        </nav>
      </div>
    </header>
  );
}
