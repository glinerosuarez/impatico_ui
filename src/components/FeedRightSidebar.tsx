"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Avatar } from "./Avatar";
import { CompanyLogo } from "./Logo";
import { voices, groups, companies } from "@/lib/data";

function SectionHeader({ title }: { title: string }) {
  return <h3 className="text-sm font-semibold mb-3">{title}</h3>;
}

export function FeedRightSidebar() {
  return (
    <aside className="w-64 shrink-0 space-y-6">
      <div className="bg-card rounded-xl p-4 border border-border">
        <SectionHeader title="Followed voices" />
        <div className="space-y-3">
          {voices.slice(0, 4).map((v) => (
            <Link key={v.id} href={`/voice/${v.id}`} className="flex items-center gap-3 hover:bg-hover rounded-lg p-1.5 -mx-1.5 transition-colors">
              <Avatar name={v.name} src={v.avatar} size={32} />
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{v.name}</p>
                <p className="text-xs text-muted">{v.followers.toLocaleString()} followers</p>
              </div>
            </Link>
          ))}
        </div>
        <Link href="/feed/search-voices" className="flex items-center gap-1 text-xs text-muted hover:text-foreground mt-3 transition-colors">
          View all <ChevronRight size={12} />
        </Link>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <SectionHeader title="Followed groups" />
        <div className="space-y-3">
          {groups.slice(0, 3).map((g) => (
            <Link key={g.id} href={`/group/${g.id}`} className="flex items-start gap-3 hover:bg-hover rounded-lg p-1.5 -mx-1.5 transition-colors">
              <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 relative">
                <Image src={g.avatar} alt={g.name} fill className="object-cover" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{g.name}</p>
                <p className="text-xs text-muted line-clamp-2">{g.description}</p>
              </div>
            </Link>
          ))}
        </div>
        <Link href="/feed/search-groups" className="flex items-center gap-1 text-xs text-muted hover:text-foreground mt-3 transition-colors">
          View all <ChevronRight size={12} />
        </Link>
      </div>

      <div className="bg-card rounded-xl p-4 border border-border">
        <SectionHeader title="Followed companies" />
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
        <SectionHeader title="Followed organizations" />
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
    </aside>
  );
}
