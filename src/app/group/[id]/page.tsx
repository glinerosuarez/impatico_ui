"use client";

import { use } from "react";
import Link from "next/link";
import { Pencil, ChevronDown } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { FeedLeftSidebar } from "@/components/FeedLeftSidebar";
import { FeedRightSidebar } from "@/components/FeedRightSidebar";
import { PostCard } from "@/components/PostCard";
import { groups, posts } from "@/lib/data";

export default function GroupProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const group = groups.find((g) => g.id === id) ?? groups[0];
  const groupPosts = posts.slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        <FeedLeftSidebar />

        <main className="flex-1 min-w-0 space-y-5">
          {/* Banner */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="h-44 bg-gradient-to-br from-amber-200 to-emerald-200" />
            <div className="p-5">
              <h1 className="text-xl font-semibold mb-1">{group.name}</h1>
              <p className="text-xs text-muted mb-2">Created {group.createdDate}</p>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-xs text-muted">{group.members} followers</span>
                <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
                  Follow <ChevronDown size={12} />
                </button>
              </div>
              <p className="text-sm text-muted mb-4">{group.description}</p>

              {/* Post prompt */}
              <div className="flex items-center gap-3 bg-gray-50 rounded-xl px-4 py-3">
                <Pencil size={14} className="text-muted" />
                <span className="text-sm text-muted">Make an anonymous post</span>
              </div>
            </div>
          </div>

          {/* Posts */}
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Posts</h2>
            <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
              Sort by <ChevronDown size={12} />
            </button>
          </div>

          {groupPosts.map((post) => (
            <PostCard key={post.id} post={{ ...post, group }} expanded={false} />
          ))}
        </main>

        <FeedRightSidebar />
      </div>
    </div>
  );
}
