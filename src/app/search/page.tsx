"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { CompanyLogo } from "@/components/Logo";
import { companies } from "@/lib/data";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const filtered = query
    ? companies.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    : companies;

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Search */}
        <div className="flex items-center gap-2 bg-card rounded-xl px-5 py-3 border border-border mb-6">
          <Search size={18} className="text-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a company or organization"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-xs text-muted">Filter by</span>
          {["Type", "Size", "Sector", "HQ Location"].map((f) => (
            <select key={f} className="text-xs border border-border rounded-full px-3 py-1.5 bg-card">
              <option>{f}</option>
            </select>
          ))}
        </div>

        {/* Results */}
        <section className="mb-12">
          <h2 className="text-sm font-semibold mb-4">Results</h2>
          <div className="flex flex-wrap gap-3">
            {filtered.map((c) => (
              <Link
                key={c.id}
                href={`/company/${c.id}`}
                className="flex items-center gap-2 px-4 py-2.5 bg-card rounded-xl border border-border hover:border-accent transition-colors"
              >
                <CompanyLogo company={c.logo} size={24} />
                <span className="text-sm font-medium">{c.name}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Advanced search */}
        <div className="flex justify-center mb-12">
          <button className="px-6 py-2 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
            Try advanced search
          </button>
        </div>

        {/* Recent searches */}
        <section>
          <h2 className="text-sm font-semibold mb-4">Recent searches</h2>
          <div className="flex flex-wrap gap-3">
            {companies.slice(0, 4).map((c) => (
              <Link
                key={c.id}
                href={`/company/${c.id}`}
                className="flex items-center gap-2 px-4 py-2.5 bg-card rounded-xl border border-border hover:border-accent transition-colors"
              >
                <CompanyLogo company={c.logo} size={24} />
                <span className="text-sm font-medium">{c.name}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
