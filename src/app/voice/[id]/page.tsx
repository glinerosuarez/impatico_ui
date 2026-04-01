"use client";

import { use } from "react";
import Link from "next/link";
import { ChevronDown, GraduationCap, Award, Calendar, DollarSign } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { FeedLeftSidebar } from "@/components/FeedLeftSidebar";
import { FeedRightSidebar } from "@/components/FeedRightSidebar";
import { PostCard } from "@/components/PostCard";
import { Avatar } from "@/components/Avatar";
import { voices, posts } from "@/lib/data";

export default function VoiceProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const voice = voices.find((v) => v.id === id) ?? voices[0];
  const voicePosts = posts.slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        <FeedLeftSidebar />

        <main className="flex-1 min-w-0 space-y-5">
          {/* Banner + Profile */}
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="h-44 bg-gradient-to-br from-amber-200 to-emerald-200" />
            <div className="p-5 relative">
              <div className="absolute -top-10 left-5">
                <Avatar name={voice.name} src={voice.avatar} size={80} className="border-4 border-card" />
              </div>
              <div className="mt-10">
                <div className="flex items-center justify-between">
                  <h1 className="text-xl font-semibold">{voice.name}</h1>
                  <button className="flex items-center gap-1 px-3 py-1 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
                    Follow <ChevronDown size={12} />
                  </button>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted mb-2">
                  <span>{voice.followers.toLocaleString()} followers</span>
                  {voice.joinedDate && <span>Joined {voice.joinedDate}</span>}
                </div>
                <p className="text-sm text-muted mb-4">{voice.bio}</p>

                {/* Metadata */}
                <div className="flex flex-wrap gap-4 text-xs text-muted">
                  {voice.school && (
                    <div className="flex items-center gap-1">
                      <GraduationCap size={12} />
                      <span>{voice.school}</span>
                    </div>
                  )}
                  {voice.certifications && (
                    <div className="flex items-center gap-1">
                      <Award size={12} />
                      <span>{voice.certifications.join(", ")}</span>
                    </div>
                  )}
                  {voice.founded && (
                    <div className="flex items-center gap-1">
                      <Calendar size={12} />
                      <span>Founded {voice.founded}</span>
                    </div>
                  )}
                  {voice.annualRevenue && (
                    <div className="flex items-center gap-1">
                      <DollarSign size={12} />
                      <span>{voice.annualRevenue}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Posts */}
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">Posts {voicePosts.length}</h2>
            <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
              Sort by <ChevronDown size={12} />
            </button>
          </div>

          {voicePosts.map((post) => (
            <PostCard key={post.id} post={{ ...post, author: voice }} />
          ))}
        </main>

        <FeedRightSidebar />
      </div>
    </div>
  );
}
