"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Bars, BookOpen, Xmark } from "@gravity-ui/icons";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Learn", href: "/learn" },
  { name: "About", href: "/about" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-page";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-line/80 bg-page/85 backdrop-blur-md">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-10"
      >
        {/* Logo */}
        <Link
          href="/"
          onClick={() => setIsOpen(false)}
          aria-label="Sylora — home"
          className={`flex shrink-0 items-center gap-2.5 rounded-xl ${focusRing}`}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand to-brand-dark text-white shadow-sm shadow-brand/25">
            <BookOpen size={21} strokeWidth={2} aria-hidden="true" />
          </span>

          <span className="flex flex-col">
            <span className="text-2xl font-extrabold leading-none tracking-tight text-brand-dark">
              sylora
            </span>
            <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
              Learn Sylheti
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${focusRing} ${
                  active
                    ? "bg-brand-soft text-brand"
                    : "text-muted hover:bg-brand-soft/60 hover:text-brand"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/login"
            className={`rounded-lg px-3.5 py-2 text-sm font-semibold text-ink/80 transition-colors hover:text-brand ${focusRing}`}
          >
            Log in
          </Link>

          <Link
            href="/register"
            className={`group inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white shadow-sm shadow-brand/20 transition-all hover:bg-brand-dark hover:shadow-md motion-safe:hover:-translate-y-0.5 ${focusRing}`}
          >
            Get Started
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-brand-dark transition-colors hover:bg-brand-soft md:hidden ${focusRing}`}
        >
          {isOpen ? (
            <Xmark size={21} aria-hidden="true" />
          ) : (
            <Bars size={21} aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-page shadow-lg shadow-brand-dark/5 md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-5 pb-6 pt-4 sm:px-8">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${focusRing} ${
                    active
                      ? "bg-brand-soft text-brand"
                      : "text-ink/80 hover:bg-brand-soft hover:text-brand"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            <div className="my-3 border-t border-line" />

            <Link
              href="/login"
              onClick={() => setIsOpen(false)}
              className={`rounded-xl px-4 py-3 text-sm font-semibold text-ink/80 transition-colors hover:bg-brand-soft ${focusRing}`}
            >
              Log in
            </Link>

            <Link
              href="/register"
              onClick={() => setIsOpen(false)}
              className={`mt-2 flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-brand-dark ${focusRing}`}
            >
              Get Started
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
