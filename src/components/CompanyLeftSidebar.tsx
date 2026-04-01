"use client";

import Link from "next/link";
import { Search, ChevronRight } from "lucide-react";
import { CompanyLogo } from "./Logo";
import { Avatar } from "./Avatar";
import { companies, voices, groups } from "@/lib/data";

export function CompanyLeftSidebar() {
  return (
    <aside className="w-64 shrink-0 space-y-6">
      <Link
        href="/search"
        className="flex items-center gap-2 bg-card rounded-xl px-4 py-2.5 border border-border hover:border-accent transition-colors"
      >
        <Search size={16} className="text-muted" />
        <span className="text-sm text-muted">Search</span>
      </Link>

      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="text-sm font-semibold mb-3">Similar companies</h3>
        <div className="space-y-2">
          {companies.slice(0, 3).map((c) => (
            <Link key={c.id} href={`/company/${c.id}`} className="flex items-center gap-3 hover:bg-hover rounded-lg p-2 -mx-2 transition-colors">
              <CompanyLogo company={c.logo} size={28} />
              <span className="text-sm font-medium">{c.name}</span>
            </Link>
          ))}
        </div>
        <Link href="/search" className="flex items-center gap-1 text-xs text-muted hover:text-foreground mt-3 transition-colors">
          View all <ChevronRight size={12} />
        </Link>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="text-sm font-semibold mb-3">Followed companies</h3>
        <div className="space-y-2">
          {companies.slice(0, 3).map((c) => (
            <Link key={c.id} href={`/company/${c.id}`} className="flex items-center gap-3 hover:bg-hover rounded-lg p-2 -mx-2 transition-colors">
              <CompanyLogo company={c.logo} size={28} />
              <span className="text-sm font-medium">{c.name}</span>
            </Link>
          ))}
        </div>
        <Link href="/search" className="flex items-center gap-1 text-xs text-muted hover:text-foreground mt-3 transition-colors">
          View all <ChevronRight size={12} />
        </Link>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="text-sm font-semibold mb-3">Suggested voices</h3>
        <div className="space-y-3">
          {voices.slice(0, 3).map((v) => (
            <Link key={v.id} href={`/voice/${v.id}`} className="flex items-center gap-3 hover:bg-hover rounded-lg p-1.5 -mx-1.5 transition-colors">
              <Avatar name={v.name} src={v.avatar} size={32} />
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{v.name}</p>
                <p className="text-xs text-muted">{v.followers.toLocaleString()} followers</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <h3 className="text-sm font-semibold mb-3">Suggested groups</h3>
        <div className="space-y-3">
          {groups.slice(0, 3).map((g) => (
            <Link key={g.id} href={`/group/${g.id}`} className="flex items-start gap-3 hover:bg-hover rounded-lg p-1.5 -mx-1.5 transition-colors">
              <Avatar name={g.name} size={32} />
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{g.name}</p>
                <p className="text-xs text-muted line-clamp-2">{g.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
