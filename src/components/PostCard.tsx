"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, MessageCircle, Share2, Flag, Pencil, ChevronDown, ChevronUp } from "lucide-react";
import { Avatar } from "./Avatar";
import { ESGDots } from "./ESGIndicators";
import type { Post } from "@/lib/types";

export function PostCard({ post, expanded = false }: { post: Post; expanded?: boolean }) {
  const [showComments, setShowComments] = useState(expanded);
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      {/* Author header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <Avatar name={post.author.name} src={post.author.avatar} size={40} />
          <div>
            <div className="flex items-center gap-2">
              <Link href={`/voice/${post.author.id}`} className="text-sm font-semibold hover:underline">
                {post.author.name}
              </Link>
              {post.group && (
                <>
                  <span className="text-xs text-muted">in</span>
                  <Link href={`/group/${post.group.id}`} className="text-xs text-social hover:underline">
                    {post.group.name}
                  </Link>
                </>
              )}
            </div>
            <p className="text-xs text-muted">{post.date}</p>
          </div>
        </div>
        <button className="px-3 py-1 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
          Follow
        </button>
      </div>

      {/* Content */}
      <p className="text-sm leading-relaxed mb-3">{post.content}</p>

      {/* Images */}
      {post.images && post.images.length > 0 && (
        <div className="flex gap-2 mb-3">
          {post.images.map((img, i) => (
            <div key={i} className="flex-1 h-48 relative rounded-lg overflow-hidden">
              <Image
                src={img}
                alt={`Post image ${i + 1}`}
                fill
                className="object-cover"
              />
            </div>
          ))}
        </div>
      )}

      {/* ESG tags + actions */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-4">
          <ESGDots tags={post.esgTags} />
          <button
            onClick={() => setLiked(!liked)}
            className="flex items-center gap-1 text-xs text-muted hover:text-foreground transition-colors"
          >
            <Heart size={14} className={liked ? "fill-red-500 text-red-500" : ""} />
            {post.likes + (liked ? 1 : 0)}
          </button>
          <button
            onClick={() => setShowComments(!showComments)}
            className="flex items-center gap-1 text-xs text-muted hover:text-foreground transition-colors"
          >
            <MessageCircle size={14} />
            {post.comments.length} Comments
          </button>
          <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground transition-colors">
            <Share2 size={14} />
            {post.shares}
          </button>
        </div>
        <button className="text-xs text-muted hover:text-foreground transition-colors">
          <Flag size={14} />
        </button>
      </div>

      {/* Comments */}
      {showComments && (
        <div className="mt-4 pt-4 border-t border-border space-y-3">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center gap-1 text-xs font-medium text-muted"
            >
              Comments {showComments ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          </div>

          {/* Leave a comment input */}
          <div className="flex items-center gap-3">
            <Avatar name="You" size={28} />
            <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
              <input
                type="text"
                placeholder="Leave a comment"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
              />
              <Pencil size={14} className="text-muted" />
            </div>
          </div>

          {/* Existing comments */}
          {post.comments.map((comment) => (
            <div key={comment.id} className="ml-4 pl-4 border-l-2 border-border">
              <div className="flex items-center gap-2 mb-1">
                <Avatar name={comment.author.name} src={comment.author.avatar} size={24} />
                <span className="text-xs font-medium">{comment.author.name}</span>
              </div>
              <p className="text-xs leading-relaxed text-muted ml-8">{comment.content}</p>
              <div className="flex items-center gap-4 ml-8 mt-2">
                <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
                  <Heart size={12} /> {comment.likes}
                </button>
                <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
                  <Pencil size={12} /> Leave a reply
                </button>
                {comment.replies > 0 && (
                  <button className="text-xs text-social hover:underline">
                    View replies ({comment.replies})
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
