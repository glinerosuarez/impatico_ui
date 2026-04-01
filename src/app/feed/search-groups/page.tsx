"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Plus, ArrowRight } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { FeedLeftSidebar } from "@/components/FeedLeftSidebar";
import { FeedRightSidebar } from "@/components/FeedRightSidebar";
import { Avatar } from "@/components/Avatar";
import { groups } from "@/lib/data";

export default function SearchGroupsPage() {
  const [activeTab, setActiveTab] = useState<"groups" | "voices">("groups");

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        <FeedLeftSidebar />

        <main className="flex-1 min-w-0">
          <h1 className="text-xl font-semibold mb-4">Search Groups</h1>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 flex items-center gap-2 bg-card rounded-xl px-4 py-2.5 border border-border">
              <Search size={16} className="text-muted" />
              <input
                type="text"
                placeholder="Search for a group to follow"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6">
            <button
              onClick={() => setActiveTab("groups")}
              className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                activeTab === "groups" ? "bg-env text-white border-env" : "border-border hover:border-accent"
              }`}
            >
              Groups
            </button>
            <Link
              href="/feed/search-voices"
              className="px-4 py-1.5 rounded-full text-xs font-medium border border-border hover:border-accent transition-colors"
            >
              Voices
            </Link>
          </div>

          <h2 className="text-sm font-semibold mb-4">Recommended for you</h2>

          <div className="grid grid-cols-3 gap-4">
            {groups.map((group) => (
              <div key={group.id} className="bg-card rounded-xl border border-border overflow-hidden">
                <div className="h-28 bg-gradient-to-br from-amber-100 to-emerald-100" />
                <div className="p-4">
                  <h3 className="text-sm font-semibold mb-1">{group.name}</h3>
                  <p className="text-xs text-muted mb-2">{group.members} members</p>
                  <p className="text-xs text-muted line-clamp-2 mb-3">{group.description}</p>
                  <div className="flex items-center justify-between">
                    <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
                      <Plus size={12} /> Follow
                    </button>
                    <Link
                      href={`/group/${group.id}`}
                      className="flex items-center gap-1 text-xs text-social hover:underline"
                    >
                      View <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-6 text-xs text-muted hover:text-foreground flex items-center gap-1 mx-auto">
            See More <ArrowRight size={12} />
          </button>
        </main>

        <FeedRightSidebar />
      </div>
    </div>
  );
}
