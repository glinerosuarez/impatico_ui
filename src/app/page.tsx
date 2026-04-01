"use client";

import { useState } from "react";
import { TrendingUp, Pencil } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { FeedLeftSidebar } from "@/components/FeedLeftSidebar";
import { FeedRightSidebar } from "@/components/FeedRightSidebar";
import { PostCard } from "@/components/PostCard";
import { CreatePostModal } from "@/components/CreatePostModal";
import { posts, trendingTopics } from "@/lib/data";

export default function FeedPage() {
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [activeTopic, setActiveTopic] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        <FeedLeftSidebar />

        <main className="flex-1 min-w-0 space-y-5">
          {/* Trending Topics */}
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={16} className="text-gov" />
              <h2 className="text-sm font-semibold">Trending Topics</h2>
            </div>
            <div className="flex items-center gap-2 mb-4">
              {trendingTopics.map((topic) => (
                <button
                  key={topic}
                  onClick={() => setActiveTopic(activeTopic === topic ? null : topic)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                    activeTopic === topic
                      ? "bg-env text-white border-env"
                      : "border-border hover:border-accent"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>

            {/* Topic percentages */}
            <div className="flex items-center gap-4 text-xs text-muted">
              <span className="font-medium">2024</span>
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-sm bg-env" />
                <span>42%</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-sm bg-social" />
                <span>31%</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-2.5 h-2.5 rounded-sm bg-gov" />
                <span>27%</span>
              </div>
            </div>
          </div>

          {/* Create post prompt */}
          <button
            onClick={() => setShowCreatePost(true)}
            className="w-full bg-card rounded-xl border border-border p-4 text-left hover:border-accent transition-colors flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
              <Pencil size={14} className="text-env" />
            </div>
            <span className="text-sm text-muted">Make an announcement post</span>
          </button>

          {/* Posts */}
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </main>

        <FeedRightSidebar />
      </div>

      {showCreatePost && <CreatePostModal onClose={() => setShowCreatePost(false)} />}
    </div>
  );
}
