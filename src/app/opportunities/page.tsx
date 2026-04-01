"use client";

import { TopNav } from "@/components/TopNav";
import { Calendar, MapPin, ExternalLink, ArrowRight } from "lucide-react";

const opportunities = [
  { id: 1, title: "ESG Data Analyst Internship", org: "Impatico", location: "Los Angeles, CA", type: "Internship", date: "March 2026", description: "Join our team to help analyze and verify corporate ESG data across multiple frameworks." },
  { id: 2, title: "Sustainability Reporting Workshop", org: "Global Reporting Initiative", location: "Virtual", type: "Program", date: "April 2026", description: "Comprehensive workshop on GRI Standards implementation for corporate sustainability teams." },
  { id: 3, title: "Climate Finance Fellowship", org: "UN Global Compact", location: "New York, NY", type: "Fellowship", date: "May 2026", description: "12-month fellowship program focused on developing climate finance solutions for emerging markets." },
  { id: 4, title: "ESG Strategy Consultant", org: "BSR", location: "San Francisco, CA", type: "Job", date: "Open", description: "Advise Fortune 500 companies on ESG strategy development and stakeholder engagement." },
  { id: 5, title: "Impact Measurement Hackathon", org: "World Benchmarking Alliance", location: "Virtual", type: "Event", date: "June 2026", description: "48-hour hackathon to develop innovative tools for measuring corporate impact on SDGs." },
];

export default function OpportunitiesPage() {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-4xl mx-auto px-6 py-8">
        <h1 className="text-xl font-semibold mb-6">Opportunities</h1>

        <div className="space-y-4">
          {opportunities.map((opp) => (
            <div key={opp.id} className="bg-card rounded-xl border border-border p-5 hover:border-accent transition-colors">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h2 className="text-sm font-semibold">{opp.title}</h2>
                    <span className="px-2 py-0.5 text-xs rounded-full bg-emerald-50 text-env border border-emerald-200">{opp.type}</span>
                  </div>
                  <p className="text-xs text-muted mb-2">{opp.org}</p>
                  <p className="text-sm text-muted mb-3">{opp.description}</p>
                  <div className="flex items-center gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1"><MapPin size={12} /> {opp.location}</span>
                    <span className="flex items-center gap-1"><Calendar size={12} /> {opp.date}</span>
                  </div>
                </div>
                <button className="text-social hover:underline text-xs flex items-center gap-1 shrink-0">
                  Apply <ExternalLink size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <button className="mt-6 text-xs text-muted hover:text-foreground flex items-center gap-1 mx-auto">
          See More <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}
