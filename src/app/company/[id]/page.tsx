"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  ChevronDown, ChevronRight, Star, FileText, Award, Shield,
  ExternalLink, Pencil, ArrowRight, BarChart3, DollarSign,
  Users, Building, MapPin, Calendar, TrendingUp, Check,
  Heart, MessageCircle, BookOpen
} from "lucide-react";
import { TopNav } from "@/components/TopNav";
import { CompanyLeftSidebar } from "@/components/CompanyLeftSidebar";
import { CompanyLogo } from "@/components/Logo";
import { Avatar } from "@/components/Avatar";
import { StarRating } from "@/components/StarRating";
import { ESGDots, ESGPills, ESGPercentageBar } from "@/components/ESGIndicators";
import { companies, reviews, articles, executives } from "@/lib/data";

const tabs = ["Summary", "ESG Strategy", "Disclosures", "Philanthropy", "Finances", "Reviews", "Insights", "News"];

export default function CompanyProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const company = companies.find((c) => c.id === id) ?? companies[0];
  const [activeTab, setActiveTab] = useState("Summary");

  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="max-w-7xl mx-auto px-6 py-6 flex gap-6">
        <CompanyLeftSidebar />

        <main className="flex-1 min-w-0">
          {/* Banner + Header */}
          <div className="bg-card rounded-xl border border-border overflow-hidden mb-6">
            <div className="h-44 bg-gradient-to-br from-amber-200 to-emerald-200" />
            <div className="p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CompanyLogo company={company.logo} size={40} />
                  <div>
                    <h1 className="text-xl font-semibold">{company.name}</h1>
                    <p className="text-xs text-muted">{company.industry}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <button className="px-3 py-1.5 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
                    View resume
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
                    Follow <ChevronDown size={12} />
                  </button>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-t border-border px-5 flex gap-0 overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-3 text-xs font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab
                      ? "border-env text-foreground"
                      : "border-transparent text-muted hover:text-foreground"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "Summary" && <SummaryTab company={company} />}
          {activeTab === "ESG Strategy" && <ESGStrategyTab company={company} />}
          {activeTab === "Disclosures" && <DisclosuresTab company={company} />}
          {activeTab === "Philanthropy" && <PhilanthropyTab company={company} />}
          {activeTab === "Finances" && <FinancesTab company={company} />}
          {activeTab === "Reviews" && <ReviewsTab company={company} />}
          {activeTab === "Insights" && <InsightsTab company={company} />}
          {activeTab === "News" && <NewsTab company={company} />}
        </main>
      </div>
    </div>
  );
}

/* ─────────── SUMMARY TAB ─────────── */
function SummaryTab({ company }: { company: typeof companies[0] }) {
  return (
    <div className="space-y-6">
      {/* Overview grid */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Overview</h2>
        <div className="grid grid-cols-4 gap-4 text-xs">
          <div><span className="text-muted">Industry</span><p className="font-medium mt-1">{company.industry}</p></div>
          <div><span className="text-muted">Headquarters</span><p className="font-medium mt-1">{company.headquarters}</p></div>
          <div><span className="text-muted">{company.ticker ? "Ticker" : "Type"}</span><p className="font-medium mt-1">{company.ticker || company.type}</p></div>
          <div><span className="text-muted">Stock Price</span><p className="font-medium mt-1">{company.stockPrice || "N/A"}</p></div>
          <div><span className="text-muted">Founded</span><p className="font-medium mt-1">{company.founded}</p></div>
          <div><span className="text-muted">Annual Revenue</span><p className="font-medium mt-1">{company.annualRevenue}</p></div>
          <div><span className="text-muted"># Employees</span><p className="font-medium mt-1">{company.employees}</p></div>
          <div><span className="text-muted">Type</span><p className="font-medium mt-1">{company.type}</p></div>
        </div>
      </div>

      {/* Mission */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-2">Mission</h2>
        <p className="text-sm text-muted leading-relaxed">{company.mission}</p>
      </div>

      {/* Subsidiaries */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-3">Subsidiaries & Affiliated Companies</h2>
        <div className="flex gap-3">
          {companies.slice(0, 3).map((c) => (
            <Link key={c.id} href={`/company/${c.id}`} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-hover transition-colors">
              <CompanyLogo company={c.logo} size={20} />
              <span className="text-xs font-medium">{c.name}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* CEO + Board */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">CEO & Board</h2>
        <div className="flex gap-4 overflow-x-auto">
          {executives.map((exec, i) => (
            <div key={i} className="shrink-0 text-center">
              <Avatar name={exec.name} src={exec.image} size={56} className="mx-auto mb-2" />
              <p className="text-xs font-medium">{exec.name}</p>
              <p className="text-xs text-muted">{exec.title}</p>
              <p className="text-xs text-muted">Age: {exec.age}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Strategy preview */}
      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold">Strategy</h2>
          <button className="px-3 py-1 text-xs rounded-full bg-emerald-50 text-env border border-emerald-200">ESG Strategy</button>
        </div>
        <div className="flex items-center gap-6 text-xs text-muted">
          <span>Standards & Frameworks Used</span>
          <span>Goals <strong className="text-foreground">17</strong></span>
          <span>Accomplishments</span>
        </div>
      </div>

      {/* Transparency */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-2">Transparency</h2>
        <p className="text-sm text-muted leading-relaxed mb-3">{company.mission}</p>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-env text-xs border border-emerald-200">
          <Shield size={12} /> Transparency Badge
        </div>
      </div>

      {/* Reviews Summary */}
      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold">Reviews</h2>
          <button className="text-xs text-social hover:underline flex items-center gap-1">See Reviews <ChevronRight size={12} /></button>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl font-bold">{company.averageRating}</span>
          <StarRating rating={Math.round(company.averageRating || 0)} />
        </div>
        <p className="text-xs text-muted italic">&ldquo;{reviews[0].text.slice(0, 100)}...&rdquo;</p>
        <span className="inline-block mt-2 px-2 py-0.5 text-xs rounded-full bg-emerald-50 text-env border border-emerald-200">Healthy Organization</span>
      </div>

      {/* Disclosures preview */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-3">Disclosures</h2>
        <p className="text-sm text-muted mb-3">{company.mission.slice(0, 100)}...</p>
        <div className="flex gap-2">
          {["ISO 14001", "GRI Standards", "TCFD"].map((cert) => (
            <span key={cert} className="text-xs px-2 py-1 rounded border border-border text-muted">{cert}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────── ESG STRATEGY TAB ─────────── */
function ESGStrategyTab({ company }: { company: typeof companies[0] }) {
  const strategies = [
    { pillar: "Environmental", color: "border-l-env", description: "Committed to reducing carbon emissions by 50% by 2030. Implementing renewable energy across all operations and facilities." },
    { pillar: "Social", color: "border-l-social", description: "Prioritizing workforce diversity, equitable pay, and community investment. Maintaining ethical supply chain practices across all tiers." },
    { pillar: "Governance", color: "border-l-gov", description: "Ensuring board diversity, transparent executive compensation, and robust anti-corruption policies. Regular stakeholder engagement." },
  ];

  const frameworks = [
    { name: "GRI Standards", org: "Global Reporting Initiative", description: "Comprehensive sustainability reporting framework enabling organizations to report their ESG impacts." },
    { name: "TCFD", org: "Task Force on Climate-related Financial Disclosures", description: "Framework for climate-related financial risk disclosures and governance." },
    { name: "SASB Standards", org: "IFRS Foundation", description: "Industry-specific sustainability accounting standards for material ESG factors." },
    { name: "UN SDGs", org: "United Nations", description: "Alignment with the 17 Sustainable Development Goals for global impact measurement." },
  ];

  return (
    <div className="space-y-6">
      {/* ESG Statement */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-2">ESG Statement</h2>
        <p className="text-sm text-muted leading-relaxed">{company.esgStatement || company.mission}</p>
      </div>

      {/* Three pillars */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Strategy</h2>
        <div className="grid grid-cols-3 gap-4">
          {strategies.map((s) => (
            <div key={s.pillar} className={`border-l-4 ${s.color} pl-4 py-2`}>
              <h3 className="text-xs font-semibold mb-2">{s.pillar}</h3>
              <p className="text-xs text-muted leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Standards & Frameworks */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Standards & Frameworks</h2>
        <div className="grid grid-cols-2 gap-4">
          {frameworks.map((f) => (
            <div key={f.name} className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold">{f.name}</span>
                <span className="text-xs text-muted">by {f.org}</span>
                <ExternalLink size={10} className="text-social" />
              </div>
              <p className="text-xs text-muted">{f.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Goals timeline */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Goals & Timeline</h2>
        <div className="flex items-start gap-0">
          {["Apr 2026", "May 2026", "Jun 2026", "Jul 2026"].map((date, i) => (
            <div key={date} className="flex-1 relative">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full bg-env z-10" />
                {i < 3 && <div className="flex-1 h-0.5 bg-accent" />}
              </div>
              <p className="text-xs font-medium mt-2">{date}</p>
              <p className="text-xs text-muted mt-1">Milestone action item to be completed.</p>
            </div>
          ))}
          <button className="self-center ml-2 text-xs text-social flex items-center gap-1">
            More <ArrowRight size={12} />
          </button>
        </div>
      </div>

      {/* Accomplishments */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Accomplishments</h2>
        <div className="grid grid-cols-2 gap-4">
          {["Carbon Neutral Operations", "100% Renewable Energy", "Zero Waste Certification", "Living Wage Employer"].map((acc) => (
            <div key={acc} className="flex items-start gap-3 border border-border rounded-lg p-4">
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <Check size={12} className="text-env" />
              </div>
              <div>
                <p className="text-xs font-semibold mb-1">{acc}</p>
                <p className="text-xs text-muted">Verified achievement contributing to overall ESG performance.</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────── DISCLOSURES TAB ─────────── */
function DisclosuresTab({ company }: { company: typeof companies[0] }) {
  return (
    <div className="space-y-6">
      {/* Transparency */}
      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Transparency</h2>
          <span className="text-xs text-muted">Last review: Transparency Criteria</span>
        </div>
        <div className="flex items-center gap-4 mb-4">
          {["Bronze", "Silver", "Gold", "Platinum"].map((badge, i) => (
            <div key={badge} className={`flex flex-col items-center ${i === 2 ? "scale-110" : "opacity-60"}`}>
              <Shield size={i === 2 ? 36 : 28} className={i === 2 ? "text-gov" : "text-gray-300"} />
              <span className="text-xs mt-1">{badge}</span>
            </div>
          ))}
          <div className="ml-auto border border-border rounded-lg p-3">
            <h3 className="text-xs font-semibold mb-2">Transparency Badge Criteria</h3>
            {["Public ESG report", "Third-party assurance", "TCFD alignment", "GRI compliance"].map((c) => (
              <div key={c} className="flex items-center gap-2 text-xs text-muted mb-1">
                <Check size={12} className="text-env" /> {c}
              </div>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted">{company.mission.slice(0, 150)}...</p>
      </div>

      {/* Disclosures breakdown */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Disclosures</h2>
        <div className="space-y-2 mb-4">
          <ESGPercentageBar label="Environmental" color="bg-env" percentage={45} />
          <ESGPercentageBar label="Social" color="bg-social" percentage={30} />
          <ESGPercentageBar label="Governance" color="bg-gov" percentage={25} />
        </div>
        <div className="flex gap-4">
          {[
            { icon: FileText, label: "Reports", count: 12 },
            { icon: Star, label: "Ratings", count: 8 },
            { icon: Award, label: "Certifications", count: 5 },
            { icon: Heart, label: "Pledges", count: 3 },
            { icon: BarChart3, label: "Indexes", count: 4 },
          ].map(({ icon: Icon, label, count }) => (
            <div key={label} className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                <Icon size={16} className="text-muted" />
              </div>
              <span className="text-xs text-muted">{label}</span>
              <span className="text-xs font-medium">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reports */}
      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Reports & Document Library</h2>
          <div className="flex gap-2">
            <select className="text-xs border border-border rounded-lg px-2 py-1"><option>All Organizations</option></select>
            <select className="text-xs border border-border rounded-lg px-2 py-1"><option>Current</option></select>
          </div>
        </div>
        {["2026 Sustainability Report", "Annual ESG Disclosure", "Climate Risk Assessment"].map((title) => (
          <div key={title} className="flex items-center justify-between py-3 border-b border-border last:border-0">
            <div>
              <p className="text-xs font-medium">{title}</p>
              <p className="text-xs text-muted flex items-center gap-1">by Organization <ExternalLink size={10} /></p>
            </div>
            <div className="flex items-center gap-3">
              <ESGDots tags={["environment", "social", "governance"]} size={8} />
              <span className="text-xs text-muted">March 28, 2026</span>
            </div>
          </div>
        ))}
        <button className="text-xs text-social hover:underline mt-3">See all</button>
      </div>

      {/* Assurance */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Assurance</h2>
        <div className="grid grid-cols-2 gap-4">
          {["Deloitte", "PwC", "KPMG", "EY"].map((org) => (
            <div key={org} className="border border-border rounded-lg p-4 flex items-start gap-3">
              <Shield size={20} className="text-env shrink-0" />
              <div>
                <p className="text-xs font-semibold">{org}</p>
                <span className="text-xs text-muted">Provisional</span>
                <p className="text-xs text-muted mt-1">Third-party assurance provider for ESG data verification.</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ratings, Certifications, Pledges */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Ratings, Certifications, Pledges & Indexes</h2>
        <div className="flex gap-2 mb-4">
          <select className="text-xs border border-border rounded-lg px-2 py-1"><option>Pledges</option></select>
          <select className="text-xs border border-border rounded-lg px-2 py-1"><option>By Organization</option></select>
          <select className="text-xs border border-border rounded-lg px-2 py-1"><option>Current</option></select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {["Net Zero Pledge", "Science Based Targets", "UN Global Compact", "RE100 Commitment"].map((title) => (
            <div key={title} className="border border-border rounded-lg p-4">
              <p className="text-xs font-semibold">{title}</p>
              <p className="text-xs text-muted mt-1">March 28, 2026</p>
              <p className="text-xs text-muted mt-1">Commitment to sustainability standards and frameworks.</p>
            </div>
          ))}
        </div>
        <button className="text-xs text-social hover:underline mt-3">See all</button>
      </div>
    </div>
  );
}

/* ─────────── PHILANTHROPY TAB ─────────── */
function PhilanthropyTab({ company }: { company: typeof companies[0] }) {
  return (
    <div className="space-y-6">
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-2">Overview</h2>
        <p className="text-sm text-muted leading-relaxed">{company.mission}</p>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Programs & Initiatives</h2>
        <div className="grid grid-cols-2 gap-4">
          {[
            { title: "Innovation", desc: "Supporting breakthrough technologies in sustainability and clean energy transition." },
            { title: "Social Impact", desc: "Community investment programs addressing education, health, and workforce development." },
            { title: "Sustainability", desc: "Environmental conservation and restoration projects in key ecosystems." },
            { title: "Advisory", desc: "Pro bono consulting for nonprofits and social enterprises on ESG strategy." },
          ].map((p) => (
            <div key={p.title} className="border border-border rounded-lg p-4">
              <h3 className="text-xs font-semibold mb-2">{p.title}</h3>
              <p className="text-xs text-muted">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Charitable Giving</h2>
        <p className="text-sm text-muted mb-4">{company.mission.slice(0, 100)}...</p>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
              <DollarSign size={16} className="text-env" />
            </div>
            <div>
              <p className="text-xs font-semibold">$10k — Annual Give (in-kind)</p>
              <p className="text-xs text-muted">Technology donations, volunteer hours, and pro bono services.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
              <DollarSign size={16} className="text-env" />
            </div>
            <div>
              <p className="text-xs font-semibold">$100k — Annual Give (financial)</p>
              <p className="text-xs text-muted">Direct grants and donations to environmental and social causes.</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Partnerships</h2>
          <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
            Sort By <ChevronDown size={12} />
          </button>
        </div>
        <div className="grid grid-cols-5 gap-3">
          {companies.slice(0, 5).map((c, i) => (
            <div key={`${c.id}-${i}`} className="flex flex-col items-center gap-2 border border-border rounded-lg p-3">
              <CompanyLogo company={c.logo} size={28} />
              <span className="text-xs font-medium text-center">{c.name}</span>
              <button className="text-xs text-social hover:underline">See ratings</button>
            </div>
          ))}
        </div>
        <button className="text-xs text-muted hover:text-foreground flex items-center gap-1 mt-4">
          See more <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}

/* ─────────── FINANCES TAB ─────────── */
function FinancesTab({ company }: { company: typeof companies[0] }) {
  return (
    <div className="space-y-6">
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Overview</h2>
        <div className="grid grid-cols-4 gap-4 text-xs">
          <div><span className="text-muted">Ticker</span><p className="font-medium mt-1">{company.ticker || "N/A"}</p></div>
          <div><span className="text-muted">Stock Price</span><p className="font-medium mt-1">{company.stockPrice || "N/A"}</p></div>
          <div><span className="text-muted">Annual Revenue</span><p className="font-medium mt-1">{company.annualRevenue}</p></div>
          <div><span className="text-muted">Type</span><p className="font-medium mt-1">{company.type}</p></div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Executive Compensation</h2>
        <div className="flex gap-4 overflow-x-auto">
          {executives.slice(0, 5).map((exec, i) => (
            <div key={i} className="shrink-0 text-center">
              <Avatar name={exec.name} src={exec.image} size={56} className="mx-auto mb-2" />
              <p className="text-xs font-medium">{exec.name}</p>
              <p className="text-xs text-muted">{exec.title}</p>
              <p className="text-xs text-muted">Age: {exec.age}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Investment</h2>
        <div className="grid grid-cols-3 gap-6 text-xs">
          <div>
            <h3 className="font-semibold text-muted mb-2">ETFs</h3>
            <p>iShares ESG Aware, Vanguard ESG, SPDR S&P 500 ESG</p>
          </div>
          <div>
            <h3 className="font-semibold text-muted mb-2">Mutual Funds</h3>
            <p>Parnassus Core Equity, Calvert Equity, Domini Impact Equity</p>
          </div>
          <div>
            <h3 className="font-semibold text-muted mb-2">ESG Indexes</h3>
            <p>MSCI ESG Leaders, FTSE4Good, S&P 500 ESG</p>
          </div>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-2">Political Disclosure</h2>
        <p className="text-sm text-muted mb-4">{company.mission.slice(0, 120)}...</p>
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <span className="px-2 py-1 bg-amber-50 text-gov rounded text-xs font-bold">$10k</span>
            <div>
              <p className="text-xs font-semibold">Political Direct</p>
              <p className="text-xs text-muted">Direct political contributions and PAC spending disclosures.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="px-2 py-1 bg-amber-50 text-gov rounded text-xs font-bold">$100k</span>
            <div>
              <p className="text-xs font-semibold">Endorsements</p>
              <p className="text-xs text-muted">Public endorsements and advocacy spending for policy initiatives.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─────────── REVIEWS TAB ─────────── */
function ReviewsTab({ company }: { company: typeof companies[0] }) {
  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Reviews Summary</h2>
        <div className="flex items-center gap-6 mb-4">
          <div>
            <p className="text-xs text-muted mb-1">Average Rating</p>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold">{company.averageRating}</span>
              <StarRating rating={Math.round(company.averageRating || 0)} size={20} />
            </div>
          </div>
          <div>
            <span className="text-2xl font-bold">{company.reviewCount}</span>
            <p className="text-xs text-muted">Reviews</p>
          </div>
        </div>
        <div className="flex gap-2 mb-4">
          {["Compliance", "Work-Life Balance", "Flexible"].map((t) => (
            <span key={t} className="px-2 py-1 text-xs rounded-full bg-gray-50 border border-border">{t}</span>
          ))}
        </div>
        <div className="space-y-2">
          <ESGPercentageBar label="Environmental" color="bg-env" percentage={38} />
          <ESGPercentageBar label="Social" color="bg-social" percentage={35} />
          <ESGPercentageBar label="Governance" color="bg-gov" percentage={27} />
        </div>
      </div>

      {/* Top ratings */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-4">Top Ratings</h2>
        <div className="grid grid-cols-2 gap-4">
          {reviews.slice(0, 2).map((r) => (
            <div key={r.id} className="bg-emerald-50/50 rounded-lg p-4 border border-emerald-100">
              <p className="text-xs text-muted italic mb-2">&ldquo;{r.text}&rdquo;</p>
              <p className="text-xs font-medium">{r.author}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Leave review */}
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-3">Leave a review</h2>
        <div className="flex items-center gap-4 mb-3">
          <StarRating rating={0} interactive size={20} />
          <ESGPills tags={["environment", "social", "governance"]} />
        </div>
        <textarea
          placeholder="Your review"
          className="w-full h-20 bg-gray-50 rounded-lg p-3 text-sm outline-none resize-none border border-border focus:border-accent mb-3"
        />
        <button className="flex items-center gap-2 px-4 py-2 bg-env text-white rounded-lg text-xs font-medium hover:opacity-90">
          <Pencil size={12} /> Edit Review
        </button>
      </div>

      {/* Reviews list */}
      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search reviews"
              className="bg-gray-50 rounded-lg px-3 py-1.5 text-xs border border-border outline-none"
            />
          </div>
          <div className="flex gap-2">
            <select className="text-xs border border-border rounded-lg px-2 py-1"><option>Only 5</option></select>
            <select className="text-xs border border-border rounded-lg px-2 py-1"><option>Latest</option></select>
          </div>
        </div>
        <div className="space-y-4">
          {reviews.map((r) => (
            <div key={r.id} className="border-b border-border pb-4 last:border-0">
              <div className="flex items-center gap-2 mb-2">
                <StarRating rating={r.rating} size={14} />
                <span className="text-xs font-bold">{r.rating}.0</span>
              </div>
              <p className="text-sm text-muted mb-2">{r.text}</p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar name={r.author} size={20} />
                  <span className="text-xs font-medium">{r.author}</span>
                  <span className="text-xs text-muted">{r.date}</span>
                </div>
                <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
                  <Pencil size={12} /> Leave a reply
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────── INSIGHTS TAB ─────────── */
function InsightsTab({ company }: { company: typeof companies[0] }) {
  const barData = [
    { name: company.name, values: [75, 60, 80] },
    { name: "USC", values: [65, 70, 55] },
    { name: "Figma", values: [80, 50, 70] },
    { name: "Patagonia", values: [90, 85, 75] },
    { name: "Unilever", values: [70, 65, 60] },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-2">Benchmark Tool</h2>
        <p className="text-sm text-muted mb-4">Compare {company.name} against industry peers on ESG transparency and performance metrics.</p>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted">Related Companies</span>
          {companies.slice(0, 3).map((c) => (
            <Link key={c.id} href={`/company/${c.id}`} className="flex items-center gap-1 px-2 py-1 rounded border border-border text-xs hover:bg-hover transition-colors">
              <CompanyLogo company={c.logo} size={16} />
              {c.name}
            </Link>
          ))}
          <button className="text-xs text-social hover:underline flex items-center gap-1">More <ArrowRight size={10} /></button>
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Insights</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 text-xs font-medium bg-env text-white rounded-full">Transparency Score</button>
            <button className="px-3 py-1 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">Ratings</button>
            <select className="text-xs border border-border rounded-lg px-2 py-1 ml-2"><option>All Sectors</option></select>
          </div>
        </div>

        {/* Bar chart */}
        <div className="h-48 flex items-end gap-4 px-4 border-b border-l border-border relative">
          {barData.map((company) => (
            <div key={company.name} className="flex-1 flex items-end gap-1 justify-center">
              {company.values.map((val, i) => (
                <div
                  key={i}
                  className={`w-4 rounded-t ${i === 0 ? "bg-env/60" : i === 1 ? "bg-social/60" : "bg-gov/60"}`}
                  style={{ height: `${val * 1.8}px` }}
                />
              ))}
            </div>
          ))}
        </div>
        <div className="flex gap-4 px-4 mt-2">
          {barData.map((c) => (
            <span key={c.name} className="flex-1 text-xs text-center text-muted">{c.name}</span>
          ))}
        </div>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <h2 className="text-sm font-semibold mb-2">Summary</h2>
        <p className="text-sm text-muted mb-4">Based on available data, {company.name} demonstrates strong performance relative to industry peers in environmental transparency and governance practices.</p>
        <div className="flex gap-6">
          {[
            { icon: FileText, label: "Reports", count: 50 },
            { icon: Star, label: "Ratings", count: 50 },
            { icon: Award, label: "Certifications", count: 50 },
          ].map(({ icon: Icon, label, count }) => (
            <div key={label} className="flex items-center gap-2">
              <Icon size={16} className="text-muted" />
              <span className="text-lg font-bold">{count}</span>
              <span className="text-xs text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────── NEWS TAB ─────────── */
function NewsTab({ company }: { company: typeof companies[0] }) {
  return (
    <div className="space-y-6">
      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">News</h2>
          <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
            Follow <ChevronDown size={12} />
          </button>
        </div>
        <div className="space-y-4">
          {articles.map((article) => (
            <div key={article.id} className="flex gap-4 border-b border-border pb-4 last:border-0">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-emerald-100 rounded-lg shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold mb-1">{article.title}</h3>
                <p className="text-xs text-muted line-clamp-2 mb-1">{article.summary}</p>
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span>{article.date}</span>
                  <span>&middot;</span>
                  <span>{article.source}</span>
                </div>
                <button className="text-xs text-social hover:underline flex items-center gap-1 mt-1">
                  Read more <ArrowRight size={10} />
                </button>
              </div>
            </div>
          ))}
        </div>
        <button className="text-xs text-muted hover:text-foreground flex items-center gap-1 mt-3">
          See more <ArrowRight size={12} />
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Posts</h2>
          <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
            Sort <ChevronDown size={12} />
          </button>
        </div>
        <div className="space-y-4">
          {["How AI is Transforming ESG Data Analysis", "Building Transparent Supply Chains", "The Future of Corporate Accountability"].map((title, i) => (
            <div key={title} className="flex gap-4 border-b border-border pb-4 last:border-0">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold mb-1">{title}</h3>
                <p className="text-xs text-muted mb-1">March {28 - i * 5}, 2026</p>
                <p className="text-xs text-muted line-clamp-2">Exploring how artificial intelligence and sustainability metrics are transforming the way organizations approach ESG reporting and accountability.</p>
                <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground mt-2">
                  <Pencil size={12} /> Leave a comment
                </button>
              </div>
              <div className="w-24 h-20 bg-gradient-to-br from-amber-100 to-emerald-100 rounded-lg shrink-0" />
            </div>
          ))}
        </div>
        <button className="text-xs text-muted hover:text-foreground flex items-center gap-1 mt-3">
          See more <ArrowRight size={12} />
        </button>
      </div>
    </div>
  );
}
