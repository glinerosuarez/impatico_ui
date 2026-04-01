"use client";

import { X, Pencil } from "lucide-react";
import { ESGDots } from "./ESGIndicators";

export function CreatePostModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-card rounded-2xl w-full max-w-lg p-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Create a post</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-hover transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="mb-4">
          <div className="flex items-center justify-end mb-2">
            <div className="flex items-center gap-2 text-xs text-muted">
              Post to:
              <select className="bg-gray-50 border border-border rounded-lg px-2 py-1 text-xs">
                <option>Select</option>
                <option>Climate Action Network</option>
                <option>ESG Data & Analytics</option>
                <option>Responsible Investing</option>
              </select>
            </div>
          </div>
          <textarea
            placeholder="Write your post"
            className="w-full h-40 bg-gray-50 rounded-xl p-4 text-sm outline-none resize-none placeholder:text-muted border border-border focus:border-accent transition-colors"
          />
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="text-xs text-muted hover:text-foreground px-2 py-1 rounded border border-border">
              GIF
            </button>
            <span className="text-xs text-muted">Clip your post</span>
            <ESGDots tags={["environment", "social", "governance"]} />
          </div>
          <button className="flex items-center gap-2 bg-env text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
            <Pencil size={14} />
            Post
          </button>
        </div>
      </div>
    </div>
  );
}
