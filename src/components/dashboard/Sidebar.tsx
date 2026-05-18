"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: "📊" },
  { href: "/analytics", label: "Analytics", icon: "📈" },
  { href: "/settings", label: "Settings", icon: "⚙️" },
  { href: "/admin", label: "Admin", icon: "🛡️" },
];

export function Sidebar({
  className,
  onNavigate,
}: {
  className?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex w-64 max-w-[85vw] flex-col border-r border-[var(--nv-border)] bg-[var(--nv-bg-elevated)] p-6",
        className
      )}
    >
      <Link
        href="/"
        className="mb-10 text-xl font-bold text-[var(--nv-text)]"
        onClick={onNavigate}
      >
        Nova<span className="text-[#4F8EF7]">Vest</span>
      </Link>
      <nav className="flex flex-1 flex-col gap-1">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition",
              pathname === link.href || pathname.startsWith(link.href + "/")
                ? "bg-[#4F8EF7]/20 text-[#4F8EF7]"
                : "text-[var(--nv-text-soft)] hover:bg-[var(--nv-nav-hover)] hover:text-[var(--nv-text)]"
            )}
          >
            <span>{link.icon}</span>
            {link.label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto space-y-2">
        <ThemeToggle showLabel className="w-full justify-start" />
        <button
          type="button"
          className="w-full rounded-lg px-4 py-3 text-left text-sm text-[var(--nv-text-muted)] hover:bg-[var(--nv-nav-hover)] hover:text-[var(--nv-text)]"
          onClick={async () => {
            await fetch("/api/auth/logout", { method: "POST" });
            window.location.href = "/login";
          }}
        >
          Sign out
        </button>
      </div>
    </aside>
  );
}
