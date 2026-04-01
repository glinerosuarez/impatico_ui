"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings } from "lucide-react";
import { Logo } from "./Logo";

const navLinks = [
  { href: "/", label: "Feed" },
  { href: "/search", label: "Search" },
  { href: "/opportunities", label: "Opportunities" },
];

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border px-6 py-3 flex items-center justify-between">
      <Link href="/">
        <Logo size="md" />
      </Link>
      <nav className="flex items-center gap-8">
        {navLinks.map((link) => {
          const isActive =
            link.href === "/"
              ? pathname === "/" || pathname.startsWith("/feed") || pathname.startsWith("/group") || pathname.startsWith("/voice")
              : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isActive ? "text-foreground" : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        <button className="p-2 rounded-full hover:bg-hover transition-colors">
          <Settings size={18} className="text-muted" />
        </button>
      </nav>
    </header>
  );
}
