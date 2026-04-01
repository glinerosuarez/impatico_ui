"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Plus, ArrowRight } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { FeedLeftSidebar } from "@/components/FeedLeftSidebar";
import { FeedRightSidebar } from "@/components/FeedRightSidebar";
import { Avatar } from "@/components/Avatar";
import { voices } from "@/lib/data";

export default function SearchVoicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        <FeedLeftSidebar />

        <main className="flex-1 min-w-0">
          <h1 className="text-xl font-semibold mb-4">Search Voices</h1>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex-1 flex items-center gap-2 bg-card rounded-xl px-4 py-2.5 border border-border">
              <Search size={16} className="text-muted" />
              <input
                type="text"
                placeholder="Search for a voice to follow"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-6">
            <Link
              href="/feed/search-groups"
              className="px-4 py-1.5 rounded-full text-xs font-medium border border-border hover:border-accent transition-colors"
            >
              Groups
            </Link>
            <button className="px-4 py-1.5 rounded-full text-xs font-medium bg-env text-white border border-env">
              Voices
            </button>
          </div>

          <h2 className="text-sm font-semibold mb-4">Recommended for you</h2>

          <div className="grid grid-cols-2 gap-4">
            {voices.map((voice) => (
              <div key={voice.id} className="bg-card rounded-xl border border-border p-5 flex items-start gap-4">
                <Avatar name={voice.name} src={voice.avatar} size={48} />
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold mb-1">{voice.name}</h3>
                  <p className="text-xs text-muted line-clamp-2 mb-3">{voice.bio}</p>
                  <div className="flex items-center gap-3">
                    <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
                      <Plus size={12} /> Follow
                    </button>
                    <Link
                      href={`/voice/${voice.id}`}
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
