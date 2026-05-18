"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Features", href: "#features" },
  { label: "Statistics", href: "#statistics" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

type AuthUser = { name?: string; email?: string };

function ProfileAvatar({
  user,
  className,
}: {
  user: AuthUser;
  className?: string;
}) {
  const initial =
    user.name?.trim().charAt(0).toUpperCase() ||
    user.email?.trim().charAt(0).toUpperCase() ||
    "?";

  return (
    <span
      className={cn(
        "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--nv-border)] bg-[var(--nv-surface)] text-sm font-semibold text-[var(--nv-text)]",
        className
      )}
    >
      {initial}
    </span>
  );
}

function ProfileIcon({
  user,
  onClick,
  className,
}: {
  user: AuthUser;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link
      href="/settings#profile"
      onClick={onClick}
      className={cn(
        "shrink-0 transition-opacity hover:opacity-90",
        className
      )}
      aria-label="Profile and settings"
      title="Profile & settings"
    >
      <ProfileAvatar user={user} />
    </Link>
  );
}

export function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    let cancelled = false;
    setAuthChecked(false);

    fetch("/api/profile")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!cancelled) setUser(d?.user ?? null);
      })
      .catch(() => {
        if (!cancelled) setUser(null);
      })
      .finally(() => {
        if (!cancelled) setAuthChecked(true);
      });

    return () => {
      cancelled = true;
    };
  }, [pathname]);

  const showAuth = authChecked;
  const isLoggedIn = Boolean(user);

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-[var(--nv-border-subtle)] bg-[var(--nv-bg)]/80 backdrop-blur-xl">
      <div className="flex h-16 w-full items-center justify-between gap-4 pl-5 pr-4 sm:pl-8 sm:pr-6 lg:pl-12 lg:pr-10 xl:pl-16 xl:pr-14">
        <Link
          href="/"
          className="shrink-0 text-lg font-bold text-[var(--nv-text)] sm:text-xl"
          onClick={closeMenu}
        >
          Nova<span className="text-[#4F8EF7]">Vest</span> AI
        </Link>

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-6 lg:flex"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[var(--nv-text-muted)] transition-colors hover:text-[var(--nv-text)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 lg:gap-3">
          {showAuth &&
            (isLoggedIn ? (
              <ProfileIcon user={user!} />
            ) : (
              <>
                <Link href="/login" className="hidden lg:block">
                  <Button variant="ghost" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link href="/signup" className="hidden lg:block">
                  <Button size="sm">Sign up</Button>
                </Link>
              </>
            ))}

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--nv-border)] text-[var(--nv-text)] lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <ThemeToggle />
        </div>
      </div>

      <div
        className={cn(
          "border-t border-[var(--nv-border-subtle)] bg-[var(--nv-bg-elevated)] lg:hidden",
          menuOpen ? "block" : "hidden"
        )}
      >
        <nav
          className="flex flex-col gap-1 px-5 py-4 sm:px-8"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--nv-text-body)] transition-colors hover:bg-[var(--nv-surface-hover)] hover:text-[var(--nv-text)]"
              onClick={closeMenu}
            >
              {item.label}
            </Link>
          ))}
          {showAuth && !isLoggedIn && (
            <div className="mt-3 flex flex-col gap-2 border-t border-[var(--nv-border-subtle)] pt-4">
              <Link href="/login" className="w-full" onClick={closeMenu}>
                <Button variant="outline" size="sm" className="w-full">
                  Sign in
                </Button>
              </Link>
              <Link href="/signup" className="w-full" onClick={closeMenu}>
                <Button size="sm" className="w-full">
                  Sign up
                </Button>
              </Link>
            </div>
          )}
          {showAuth && isLoggedIn && (
            <div className="mt-3 border-t border-[var(--nv-border-subtle)] pt-4">
              <Link
                href="/settings#profile"
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--nv-text-body)] transition-colors hover:bg-[var(--nv-surface-hover)] hover:text-[var(--nv-text)]"
                onClick={closeMenu}
              >
                <ProfileAvatar user={user!} className="h-9 w-9 text-xs" />
                <span>Profile &amp; settings</span>
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
