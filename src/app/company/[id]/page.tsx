"use client";

import { use, useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ChevronDown, ChevronRight, Star, FileText, Award, Shield,
  ExternalLink, Pencil, ArrowRight, BarChart3, DollarSign,
  Users, Building, MapPin, Calendar, TrendingUp, Check,
  Heart, MessageCircle, BookOpen, Plus, ArrowUpRight
} from "lucide-react";
import Image from "next/image";
import { TopNav } from "@/components/TopNav";
import { CompanyLeftSidebar } from "@/components/CompanyLeftSidebar";
import { CompanyLogo } from "@/components/Logo";
import { Avatar } from "@/components/Avatar";
import { StarRating } from "@/components/StarRating";
import { ESGDots, ESGPills, ESGPercentageBar } from "@/components/ESGIndicators";
import { companies, reviews, articles, executives, walmartExecutives, walmartReviews, walmartArticles } from "@/lib/data";

const tabs = ["Summary", "ESG Strategy", "Disclosures", "Philanthropy", "Finances", "Reviews", "Insights", "News"];

/* ─── Scroll-triggered animation hook ─── */
function useScrollReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.unobserve(el); } },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, isVisible };
}

/* ─── Animated card wrapper ─── */
function AnimatedCard({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`bg-card rounded-xl border border-border p-5 transition-all duration-700 ease-out ${className} ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─── Animated grid item ─── */
function AnimatedItem({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out ${className} ${
        isVisible ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-95"
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ─── Animated counter ─── */
function AnimatedCounter({ value, suffix = "", prefix = "", className = "" }: { value: string; suffix?: string; prefix?: string; className?: string }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <span ref={ref} className={`inline-block transition-all duration-700 ease-out ${className} ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"}`}>
      {prefix}{value}{suffix}
    </span>
  );
}

/* ─── Animated progress bar ─── */
function AnimatedProgress({ percentage, color, delay = 0 }: { percentage: number; color: string; delay?: number }) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div ref={ref} className="flex-1 bg-gray-100 rounded-full h-2">
      <div
        className={`${color} h-2 rounded-full transition-all duration-1000 ease-out`}
        style={{ width: isVisible ? `${percentage}%` : "0%", transitionDelay: `${delay}ms` }}
      />
    </div>
  );
}

/* ─── SVG Bar Chart for Insights ─── */
function InsightsBarChart({ data }: { data: { name: string; values: number[] }[] }) {
  const { ref, isVisible } = useScrollReveal();
  const chartH = 180;
  const barW = 14;
  const groupGap = 4;
  const groupW = barW * 3 + groupGap * 2;
  const colors = ["var(--env-green)", "var(--social-blue)", "var(--gov-orange)"];
  const gridLines = [0, 25, 50, 75, 100];

  return (
    <div ref={ref}>
      <svg viewBox={`0 0 500 ${chartH + 30}`} className="w-full" preserveAspectRatio="xMidYMid meet">
        {/* Y-axis grid lines */}
        {gridLines.map((val) => {
          const y = chartH - (val / 100) * chartH;
          return (
            <g key={val}>
              <line x1="40" y1={y} x2="490" y2={y} stroke="#E2E8F0" strokeWidth="0.5" />
              <text x="34" y={y + 4} textAnchor="end" fill="#9CA3AF" fontSize="9">{val}</text>
            </g>
          );
        })}
        {/* Bars */}
        {data.map((group, gi) => {
          const cx = 40 + gi * (450 / data.length) + (450 / data.length) / 2;
          const startX = cx - groupW / 2;
          return (
            <g key={group.name}>
              {group.values.map((val, bi) => {
                const barH = (val / 100) * chartH;
                const x = startX + bi * (barW + groupGap);
                return (
                  <rect
                    key={bi}
                    x={x}
                    y={isVisible ? chartH - barH : chartH}
                    width={barW}
                    height={isVisible ? barH : 0}
                    rx={3}
                    fill={colors[bi]}
                    opacity={0.6}
                    style={{
                      transition: `all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)`,
                      transitionDelay: `${gi * 120 + bi * 60}ms`,
                    }}
                  />
                );
              })}
              {/* Label */}
              <text
                x={cx}
                y={chartH + 16}
                textAnchor="middle"
                fill="#6B7280"
                fontSize="10"
                fontFamily="Poppins, sans-serif"
                style={{
                  opacity: isVisible ? 1 : 0,
                  transition: "opacity 0.5s ease-out",
                  transitionDelay: `${gi * 120 + 200}ms`,
                }}
              >
                {group.name}
              </text>
            </g>
          );
        })}
        {/* Y-axis line */}
        <line x1="40" y1="0" x2="40" y2={chartH} stroke="#E2E8F0" strokeWidth="1" />
        {/* X-axis line */}
        <line x1="40" y1={chartH} x2="490" y2={chartH} stroke="#E2E8F0" strokeWidth="1" />
      </svg>
    </div>
  );
}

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
            <div className="h-44 relative overflow-hidden">
              {company.id === "walmart" ? (
                <Image src="/banners/walmart-cover.jpg" alt="Walmart sustainability" fill className="object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-amber-200 to-emerald-200" />
              )}
            </div>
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
                  <button className="flex items-center gap-1 px-4 py-1.5 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
                    Follow <Plus size={12} />
                  </button>
                </div>
              </div>
              <a
                href={company.id === "walmart" ? "https://corporate.walmart.com" : "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs text-muted hover:text-foreground mt-2 ml-[52px] transition-colors"
              >
                Visit website <ArrowUpRight size={12} />
              </a>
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
  const isWalmart = company.id === "walmart";
  const execs = isWalmart ? walmartExecutives : executives;
  const companyReviews = isWalmart ? walmartReviews : reviews;

  const walmartSubsidiaries = [
    { name: "Sam's Club", desc: "Membership warehouse" },
    { name: "Walmart International", desc: "19 countries" },
    { name: "Walmart Connect", desc: "Advertising platform" },
    { name: "Walmart GoLocal", desc: "Delivery as a service" },
    { name: "Flipkart", desc: "India eCommerce" },
  ];

  return (
    <div className="space-y-6">
      {/* Overview grid */}
      <AnimatedCard>
        <h2 className="text-sm font-semibold mb-4">Overview</h2>
        <div className="grid grid-cols-4 gap-4 text-xs">
          {[
            { label: "Industry", value: company.industry },
            { label: "Headquarters", value: company.headquarters },
            { label: company.ticker ? "Ticker" : "Type", value: company.ticker || company.type },
            { label: "Stock Price", value: company.stockPrice || "N/A" },
            { label: "Founded", value: company.founded },
            { label: "Annual Revenue", value: company.annualRevenue },
            { label: "# Employees", value: isWalmart ? "~2.1 Million" : company.employees },
            { label: "Type", value: company.type },
          ].map((item, i) => (
            <AnimatedItem key={item.label} delay={i * 60}>
              <span className="text-muted">{item.label}</span>
              <p className="font-medium mt-1">{item.value}</p>
            </AnimatedItem>
          ))}
        </div>
        {isWalmart && (
          <div className="grid grid-cols-4 gap-4 text-xs mt-4 pt-4 border-t border-border">
            {[
              { label: "Stores Worldwide", value: "10,750+" },
              { label: "Countries", value: "19" },
              { label: "Weekly Customers", value: "~270 Million" },
              { label: "Same-day Delivery", value: "93% of U.S." },
            ].map((item, i) => (
              <AnimatedItem key={item.label} delay={500 + i * 80}>
                <span className="text-muted">{item.label}</span>
                <p className="font-medium mt-1">{item.value}</p>
              </AnimatedItem>
            ))}
          </div>
        )}
      </AnimatedCard>

      {/* Mission */}
      <AnimatedCard delay={100}>
        <h2 className="text-sm font-semibold mb-2">Mission</h2>
        <p className="text-sm text-muted leading-relaxed">{company.mission}</p>
      </AnimatedCard>

      {/* Subsidiaries */}
      <AnimatedCard delay={150}>
        <h2 className="text-sm font-semibold mb-3">Subsidiaries & Affiliated Companies</h2>
        <div className="flex gap-3 flex-wrap">
          {isWalmart ? walmartSubsidiaries.map((s, i) => (
            <AnimatedItem key={s.name} delay={i * 80} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-hover transition-colors">
              <CompanyLogo company="walmart" size={20} />
              <div>
                <span className="text-xs font-medium">{s.name}</span>
                <p className="text-xs text-muted">{s.desc}</p>
              </div>
            </AnimatedItem>
          )) : companies.slice(0, 3).map((c, i) => (
            <AnimatedItem key={c.id} delay={i * 80}>
              <Link href={`/company/${c.id}`} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border hover:bg-hover transition-colors">
                <CompanyLogo company={c.logo} size={20} />
                <span className="text-xs font-medium">{c.name}</span>
              </Link>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      {/* CEO + Board */}
      <AnimatedCard delay={200}>
        <h2 className="text-sm font-semibold mb-4">{isWalmart ? "Board of Directors" : "CEO & Board"}</h2>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {execs.map((exec, i) => (
            <AnimatedItem key={i} delay={i * 60} className="shrink-0 text-center w-20">
              <Avatar name={exec.name} src={exec.image} size={56} className="mx-auto mb-2" />
              <p className="text-xs font-medium leading-tight">{exec.name}</p>
              <p className="text-xs text-muted leading-tight mt-0.5">{exec.title}</p>
            </AnimatedItem>
          ))}
        </div>
        {isWalmart && (
          <div className="mt-4 pt-4 border-t border-border grid grid-cols-4 gap-4 text-xs">
            {[
              { label: "Board Size", value: "14 Members" },
              { label: "Independent", value: "9 of 12 (75%)" },
              { label: "Median Tenure", value: "8 Years" },
              { label: "Attendance", value: "99%" },
            ].map((item, i) => (
              <AnimatedItem key={item.label} delay={800 + i * 100}>
                <span className="text-muted">{item.label}</span>
                <p className="font-medium mt-1">{item.value}</p>
              </AnimatedItem>
            ))}
          </div>
        )}
      </AnimatedCard>

      {/* Strategy preview */}
      <AnimatedCard delay={250}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold">Strategy</h2>
          <button className="px-3 py-1 text-xs rounded-full bg-emerald-50 text-env border border-emerald-200">ESG Strategy</button>
        </div>
        {isWalmart ? (
          <div className="grid grid-cols-3 gap-4 text-xs">
            {[
              { pillar: "Environmental", border: "border-l-env", text: "Zero emissions by 2040. Project Gigaton: 1.19B MT reduced." },
              { pillar: "Social", border: "border-l-social", text: "$2B annual giving. $803M training investment. 2.1M associates." },
              { pillar: "Governance", border: "border-l-gov", text: "75% independent board. 97% ethics training completion." },
            ].map((s, i) => (
              <AnimatedItem key={s.pillar} delay={i * 150} className={`border-l-4 ${s.border} pl-3`}>
                <p className="font-semibold">{s.pillar}</p>
                <p className="text-muted mt-1">{s.text}</p>
              </AnimatedItem>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-6 text-xs text-muted">
            <span>Standards & Frameworks Used</span>
            <span>Goals <strong className="text-foreground">17</strong></span>
            <span>Accomplishments</span>
          </div>
        )}
      </AnimatedCard>

      {/* Transparency */}
      <AnimatedCard delay={300}>
        <h2 className="text-sm font-semibold mb-2">Transparency</h2>
        <p className="text-sm text-muted leading-relaxed mb-3">{company.esgStatement || company.mission}</p>
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-env text-xs border border-emerald-200">
          <Shield size={12} /> Transparency Badge
        </div>
      </AnimatedCard>

      {/* Reviews Summary */}
      <AnimatedCard delay={350}>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-semibold">Reviews</h2>
          <button className="text-xs text-social hover:underline flex items-center gap-1">See Reviews <ChevronRight size={12} /></button>
        </div>
        <div className="flex items-center gap-3 mb-2">
          <AnimatedCounter value={String(company.averageRating)} className="text-2xl font-bold" />
          <StarRating rating={Math.round(company.averageRating || 0)} />
        </div>
        <p className="text-xs text-muted italic">&ldquo;{companyReviews[0].text.slice(0, 100)}...&rdquo;</p>
        <span className="inline-block mt-2 px-2 py-0.5 text-xs rounded-full bg-emerald-50 text-env border border-emerald-200">Healthy Organization</span>
      </AnimatedCard>

      {/* Key Metrics (Walmart only) */}
      {isWalmart && (
        <AnimatedCard>
          <h2 className="text-sm font-semibold mb-4">Key ESG Metrics at a Glance</h2>
          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Scope 1&2 Emissions", value: "15.65 MMT CO₂e", change: "-18.1% vs 2015", color: "text-env" },
              { label: "Renewable Energy", value: "48.5%", change: "of global electricity", color: "text-env" },
              { label: "Food Donated", value: "855M lbs", change: "97.7% store participation", color: "text-social" },
              { label: "Associate Training", value: "$803M", change: "toward $1B commitment", color: "text-social" },
              { label: "Board Independence", value: "75%", change: "9 of 12 directors", color: "text-gov" },
              { label: "Ethics Training", value: "97%", change: "completion rate", color: "text-gov" },
            ].map((m, i) => (
              <AnimatedItem key={m.label} delay={i * 100} className="border border-border rounded-lg p-3">
                <p className="text-xs text-muted">{m.label}</p>
                <AnimatedCounter value={m.value} className={`text-lg font-bold ${m.color} mt-1 block`} />
                <p className="text-xs text-muted">{m.change}</p>
              </AnimatedItem>
            ))}
          </div>
        </AnimatedCard>
      )}

      {/* Disclosures preview */}
      <AnimatedCard delay={400}>
        <h2 className="text-sm font-semibold mb-3">Disclosures</h2>
        <p className="text-sm text-muted mb-3">{company.mission.slice(0, 100)}...</p>
        <div className="flex gap-2">
          {(isWalmart ? ["GRI Standards", "TCFD", "SASB", "CDP", "UN SDGs", "SBTi"] : ["ISO 14001", "GRI Standards", "TCFD"]).map((cert, i) => (
            <AnimatedItem key={cert} delay={i * 80}>
              <span className="text-xs px-2 py-1 rounded border border-border text-muted">{cert}</span>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>
    </div>
  );
}

/* ─────────── ESG STRATEGY TAB ─────────── */
function ESGStrategyTab({ company }: { company: typeof companies[0] }) {
  const isWalmart = company.id === "walmart";

  const strategies = isWalmart ? [
    { pillar: "Environmental", color: "border-l-env", description: "Zero Scope 1&2 emissions by 2040. Project Gigaton achieved 1.19B MT supplier emissions reduced. 48.5% renewable energy. 43.3M acres in sustainable management." },
    { pillar: "Social", color: "border-l-social", description: "$2B annual giving via Walmart.org. $803M associate training investment. Average hourly wage $17.75+. 855M lbs food donated. 75% of management promoted from hourly." },
    { pillar: "Governance", color: "border-l-gov", description: "75% independent board. 97% ethics training completion. Separate Chair/CEO since 1988. 24/7 ethics helpline in 29 languages. Annual anti-corruption risk assessments." },
  ] : [
    { pillar: "Environmental", color: "border-l-env", description: "Committed to reducing carbon emissions by 50% by 2030. Implementing renewable energy across all operations and facilities." },
    { pillar: "Social", color: "border-l-social", description: "Prioritizing workforce diversity, equitable pay, and community investment. Maintaining ethical supply chain practices across all tiers." },
    { pillar: "Governance", color: "border-l-gov", description: "Ensuring board diversity, transparent executive compensation, and robust anti-corruption policies. Regular stakeholder engagement." },
  ];

  const frameworks = isWalmart ? [
    { name: "GRI Standards", org: "Global Reporting Initiative", description: "Comprehensive sustainability reporting aligned with GRI universal and sector standards." },
    { name: "TCFD", org: "Task Force on Climate-related Financial Disclosures", description: "Climate risk and opportunity disclosures across governance, strategy, risk management, and metrics." },
    { name: "SASB Standards", org: "IFRS Foundation", description: "Industry-specific material ESG factors for Multiline & Specialty Retailers and Food Retailers." },
    { name: "CDP", org: "Carbon Disclosure Project", description: "Annual climate, water, and forests disclosures scored by CDP for investor transparency." },
    { name: "Science Based Targets", org: "SBTi", description: "Emissions reduction targets validated by SBTi aligned with 1.5°C pathway." },
    { name: "UN SDGs", org: "United Nations", description: "Contributing to multiple SDGs including Zero Hunger, Decent Work, Responsible Consumption, and Climate Action." },
  ] : [
    { name: "GRI Standards", org: "Global Reporting Initiative", description: "Comprehensive sustainability reporting framework enabling organizations to report their ESG impacts." },
    { name: "TCFD", org: "Task Force on Climate-related Financial Disclosures", description: "Framework for climate-related financial risk disclosures and governance." },
    { name: "SASB Standards", org: "IFRS Foundation", description: "Industry-specific sustainability accounting standards for material ESG factors." },
    { name: "UN SDGs", org: "United Nations", description: "Alignment with the 17 Sustainable Development Goals for global impact measurement." },
  ];

  const walmartGoals = [
    { date: "2025", label: "50% Renewable Energy", status: "Near target (48.5%)" },
    { date: "2025", label: "Zero Operational Waste", status: "U.S. on pace" },
    { date: "2030", label: "65% Scope 1&2 Reduction", status: "Anticipate delays" },
    { date: "2030", label: "50M Acres Protected", status: "43.3M (87%)" },
    { date: "2035", label: "100% Renewable Energy", status: "On track" },
    { date: "2040", label: "Zero Emissions", status: "In progress" },
  ];

  const walmartAccomplishments = [
    { title: "Project Gigaton: 1.19B MT Reduced", desc: "Achieved 1 billion MT supplier emissions target in Feb 2024 — six years ahead of schedule." },
    { title: "Ocean Stewardship Goal Exceeded", desc: "1.93M sq mi of ocean under sustainable management, surpassing the 1M sq mi target." },
    { title: "$176B U.S. Manufacturing Sourced", desc: "Over half of $350B target for incremental U.S. manufacturing sourced since 2021." },
    { title: "6.1B lbs Cardboard Recycled", desc: "Leading waste diversion in U.S. operations with 6.1 billion pounds of cardboard recycled in 2024." },
  ];

  return (
    <div className="space-y-6">
      {/* ESG Statement */}
      <AnimatedCard>
        <h2 className="text-sm font-semibold mb-2">ESG Statement</h2>
        <p className="text-sm text-muted leading-relaxed">{company.esgStatement || company.mission}</p>
      </AnimatedCard>

      {/* Three pillars */}
      <AnimatedCard delay={100}>
        <h2 className="text-sm font-semibold mb-4">Strategy</h2>
        <div className="grid grid-cols-3 gap-4">
          {strategies.map((s, i) => (
            <AnimatedItem key={s.pillar} delay={i * 150} className={`border-l-4 ${s.color} pl-4 py-2`}>
              <h3 className="text-xs font-semibold mb-2">{s.pillar}</h3>
              <p className="text-xs text-muted leading-relaxed">{s.description}</p>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      {/* Emissions Detail (Walmart only) */}
      {isWalmart && (
        <AnimatedCard delay={200}>
          <h2 className="text-sm font-semibold mb-4">Emissions Overview (CY2024)</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-xs font-semibold mb-3">Scope 1 & 2</h3>
              <div className="space-y-2">
                {[
                  { label: "Total Scope 1&2", value: "15.65 MMT CO₂e", pct: 100 },
                  { label: "Transportation Fuel", value: "42.3%", pct: 42 },
                  { label: "Onsite Refrigerants", value: "32.9%", pct: 33 },
                  { label: "Electricity (Scope 2)", value: "13.9%", pct: 14 },
                  { label: "Stationary Fuel", value: "10.4%", pct: 10 },
                ].map((row, i) => (
                  <div key={row.label} className="flex items-center gap-3 text-xs">
                    <span className="w-36 text-muted">{row.label}</span>
                    <AnimatedProgress percentage={row.pct} color="bg-env/60" delay={i * 120} />
                    <span className="w-20 text-right font-medium">{row.value}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted mt-3">-18.1% vs CY2015 baseline • -47.4% emissions intensity</p>
            </div>
            <div>
              <h3 className="text-xs font-semibold mb-3">Scope 3 (Supply Chain)</h3>
              <div className="text-center mb-3">
                <AnimatedCounter value="636.57" className="text-3xl font-bold text-env block" />
                <p className="text-xs text-muted">MMT CO₂e estimated</p>
              </div>
              <h3 className="text-xs font-semibold mb-2">Project Gigaton Breakdown (FY2025)</h3>
              <div className="space-y-1.5">
                {[
                  { area: "Energy", value: 61.8 },
                  { area: "Waste", value: 49.5 },
                  { area: "Product", value: 43.4 },
                  { area: "Enterprise", value: 17.6 },
                  { area: "Nature", value: 10.5 },
                  { area: "Packaging", value: 9.8 },
                  { area: "Transport", value: 6.2 },
                ].map((item, i) => (
                  <div key={item.area} className="flex items-center gap-2 text-xs">
                    <span className="w-20 text-muted">{item.area}</span>
                    <AnimatedProgress percentage={(item.value / 62) * 100} color="bg-env/40" delay={i * 100} />
                    <span className="w-16 text-right">{item.value} MMT</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedCard>
      )}

      {/* Standards & Frameworks */}
      <AnimatedCard delay={250}>
        <h2 className="text-sm font-semibold mb-4">Standards & Frameworks</h2>
        <div className="grid grid-cols-2 gap-4">
          {frameworks.map((f, i) => (
            <AnimatedItem key={f.name} delay={i * 100} className="border border-border rounded-lg p-4">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs font-semibold">{f.name}</span>
                <span className="text-xs text-muted">by {f.org}</span>
                <ExternalLink size={10} className="text-social" />
              </div>
              <p className="text-xs text-muted">{f.description}</p>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      {/* Goals timeline */}
      <AnimatedCard delay={300}>
        <h2 className="text-sm font-semibold mb-4">Goals & Timeline</h2>
        <div className="flex items-start gap-0">
          {(isWalmart ? walmartGoals : [
            { date: "Apr 2026", label: "Milestone action item", status: "" },
            { date: "May 2026", label: "Milestone action item", status: "" },
            { date: "Jun 2026", label: "Milestone action item", status: "" },
            { date: "Jul 2026", label: "Milestone action item", status: "" },
          ]).map((goal, i, arr) => (
            <AnimatedItem key={goal.date + goal.label} delay={i * 120} className="flex-1 relative">
              <div className="flex items-center">
                <div className={`w-3 h-3 rounded-full z-10 ${goal.status?.includes("Achieved") || goal.status?.includes("Exceeded") ? "bg-env" : goal.status?.includes("delay") ? "bg-gov" : "bg-accent"}`} />
                {i < arr.length - 1 && <div className="flex-1 h-0.5 bg-accent" />}
              </div>
              <p className="text-xs font-medium mt-2">{goal.date}</p>
              <p className="text-xs text-muted mt-1 leading-tight">{goal.label}</p>
              {goal.status && <p className="text-xs text-muted mt-0.5 italic">{goal.status}</p>}
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      {/* Accomplishments */}
      <AnimatedCard delay={350}>
        <h2 className="text-sm font-semibold mb-4">Accomplishments</h2>
        <div className="grid grid-cols-2 gap-4">
          {(isWalmart ? walmartAccomplishments : [
            { title: "Carbon Neutral Operations", desc: "Verified achievement contributing to overall ESG performance." },
            { title: "100% Renewable Energy", desc: "Verified achievement contributing to overall ESG performance." },
            { title: "Zero Waste Certification", desc: "Verified achievement contributing to overall ESG performance." },
            { title: "Living Wage Employer", desc: "Verified achievement contributing to overall ESG performance." },
          ]).map((acc, i) => (
            <AnimatedItem key={acc.title} delay={i * 120} className="flex items-start gap-3 border border-border rounded-lg p-4">
              <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <Check size={12} className="text-env" />
              </div>
              <div>
                <p className="text-xs font-semibold mb-1">{acc.title}</p>
                <p className="text-xs text-muted">{acc.desc}</p>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>
    </div>
  );
}

/* ─────────── DISCLOSURES TAB ─────────── */
function DisclosuresTab({ company }: { company: typeof companies[0] }) {
  const isWalmart = company.id === "walmart";

  const walmartReports = [
    { title: "FY2025 ESG Report", org: "Walmart Inc.", date: "March 2026", tags: ["environment", "social", "governance"] as ("environment" | "social" | "governance")[] },
    { title: "FY2025 Annual Report (10-K)", org: "Walmart Inc.", date: "March 2026", tags: ["governance"] as ("environment" | "social" | "governance")[] },
    { title: "CDP Climate Change Response", org: "CDP", date: "February 2026", tags: ["environment"] as ("environment" | "social" | "governance")[] },
    { title: "CDP Water Security Response", org: "CDP", date: "February 2026", tags: ["environment"] as ("environment" | "social" | "governance")[] },
    { title: "Responsible Sourcing Report", org: "Walmart Inc.", date: "January 2026", tags: ["social", "governance"] as ("environment" | "social" | "governance")[] },
    { title: "Human Rights Due Diligence Report", org: "Walmart Inc.", date: "December 2025", tags: ["social"] as ("environment" | "social" | "governance")[] },
  ];

  const walmartPledges = [
    { title: "Zero Emissions by 2040", desc: "Commitment to achieve zero Scope 1 and 2 greenhouse gas emissions across global operations." },
    { title: "Project Gigaton", desc: "1 billion metric ton supplier emissions reduction goal — achieved February 2024, ahead of schedule." },
    { title: "Science Based Targets (SBTi)", desc: "Emissions reduction targets validated by the Science Based Targets initiative for 1.5°C pathway." },
    { title: "RE100 — 100% Renewable by 2035", desc: "Commitment to power 100% of global operations with renewable energy by 2035." },
    { title: "50M Acres Nature Protection", desc: "Protecting or sustainably managing 50 million acres of land and 1 million square miles of ocean by 2030." },
    { title: "Responsible Recruitment", desc: "1,000 suppliers setting goals on responsible recruitment practices by CY2024." },
  ];

  return (
    <div className="space-y-6">
      {/* Transparency */}
      <AnimatedCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Transparency</h2>
          <span className="text-xs text-muted">Last review: Transparency Criteria</span>
        </div>
        <div className="flex items-center gap-4 mb-4">
          {["Bronze", "Silver", "Gold", "Platinum"].map((badge, i) => (
            <AnimatedItem key={badge} delay={i * 80} className={`flex flex-col items-center ${(isWalmart ? i === 2 : i === 2) ? "scale-110" : "opacity-60"}`}>
              <Shield size={(isWalmart ? i === 2 : i === 2) ? 36 : 28} className={(isWalmart ? i === 2 : i === 2) ? "text-gov" : "text-gray-300"} />
              <span className="text-xs mt-1">{badge}</span>
            </AnimatedItem>
          ))}
          <div className="ml-auto border border-border rounded-lg p-3">
            <h3 className="text-xs font-semibold mb-2">Transparency Badge Criteria</h3>
            {(isWalmart ? [
              { label: "Public ESG report", met: true },
              { label: "Third-party assurance", met: true },
              { label: "TCFD alignment", met: true },
              { label: "GRI compliance", met: true },
              { label: "CDP disclosure", met: true },
              { label: "SBTi validated targets", met: true },
            ] : [
              { label: "Public ESG report", met: true },
              { label: "Third-party assurance", met: true },
              { label: "TCFD alignment", met: true },
              { label: "GRI compliance", met: true },
            ]).map((c) => (
              <div key={c.label} className="flex items-center gap-2 text-xs text-muted mb-1">
                <Check size={12} className="text-env" /> {c.label}
              </div>
            ))}
          </div>
        </div>
        <p className="text-sm text-muted">{isWalmart ? "Walmart publishes comprehensive ESG disclosures aligned with GRI, TCFD, SASB, and CDP frameworks. Third-party assurance is provided for key environmental and financial metrics." : company.mission.slice(0, 150) + "..."}</p>
      </AnimatedCard>

      {/* Disclosures breakdown */}
      <AnimatedCard delay={100}>
        <h2 className="text-sm font-semibold mb-4">Disclosures</h2>
        <div className="space-y-2 mb-4">
          <ESGPercentageBar label="Environmental" color="bg-env" percentage={isWalmart ? 48 : 45} />
          <ESGPercentageBar label="Social" color="bg-social" percentage={isWalmart ? 32 : 30} />
          <ESGPercentageBar label="Governance" color="bg-gov" percentage={isWalmart ? 20 : 25} />
        </div>
        <div className="flex gap-4">
          {(isWalmart ? [
            { icon: FileText, label: "Reports", count: 24 },
            { icon: Star, label: "Ratings", count: 12 },
            { icon: Award, label: "Certifications", count: 8 },
            { icon: Heart, label: "Pledges", count: 6 },
            { icon: BarChart3, label: "Indexes", count: 7 },
          ] : [
            { icon: FileText, label: "Reports", count: 12 },
            { icon: Star, label: "Ratings", count: 8 },
            { icon: Award, label: "Certifications", count: 5 },
            { icon: Heart, label: "Pledges", count: 3 },
            { icon: BarChart3, label: "Indexes", count: 4 },
          ]).map(({ icon: Icon, label, count }, i) => (
            <AnimatedItem key={label} delay={i * 80} className="flex flex-col items-center gap-1">
              <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center">
                <Icon size={16} className="text-muted" />
              </div>
              <span className="text-xs text-muted">{label}</span>
              <span className="text-xs font-medium">{count}</span>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      {/* Reports */}
      <AnimatedCard delay={150}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Reports & Document Library</h2>
          <div className="flex gap-2">
            <select className="text-xs border border-border rounded-lg px-2 py-1"><option>All Organizations</option></select>
            <select className="text-xs border border-border rounded-lg px-2 py-1"><option>Current</option></select>
          </div>
        </div>
        {(isWalmart ? walmartReports : [
          { title: "2026 Sustainability Report", org: "Organization", date: "March 28, 2026", tags: ["environment", "social", "governance"] as ("environment" | "social" | "governance")[] },
          { title: "Annual ESG Disclosure", org: "Organization", date: "March 28, 2026", tags: ["environment", "social", "governance"] as ("environment" | "social" | "governance")[] },
          { title: "Climate Risk Assessment", org: "Organization", date: "March 28, 2026", tags: ["environment", "social", "governance"] as ("environment" | "social" | "governance")[] },
        ]).map((report, i) => (
          <AnimatedItem key={report.title} delay={i * 80} className="flex items-center justify-between py-3 border-b border-border last:border-0">
            <div>
              <p className="text-xs font-medium">{report.title}</p>
              <p className="text-xs text-muted flex items-center gap-1">by {report.org} <ExternalLink size={10} /></p>
            </div>
            <div className="flex items-center gap-3">
              <ESGDots tags={report.tags} size={8} />
              <span className="text-xs text-muted">{report.date}</span>
            </div>
          </AnimatedItem>
        ))}
        <button className="text-xs text-social hover:underline mt-3">See all</button>
      </AnimatedCard>

      {/* Assurance */}
      <AnimatedCard delay={200}>
        <h2 className="text-sm font-semibold mb-4">Assurance</h2>
        <div className="grid grid-cols-2 gap-4">
          {(isWalmart ? [
            { org: "Ernst & Young LLP", status: "Active", desc: "Independent assurance of Scope 1 & 2 GHG emissions and select environmental metrics." },
            { org: "KPMG", status: "Active", desc: "Assurance of financial statements and internal controls over financial reporting." },
            { org: "Bureau Veritas", status: "Active", desc: "Third-party auditing of responsible sourcing facility compliance." },
            { org: "GFSI Certified Bodies", status: "Active", desc: "Food safety audits across 68,400 store/club inspections annually." },
          ] : [
            { org: "Deloitte", status: "Provisional", desc: "Third-party assurance provider for ESG data verification." },
            { org: "PwC", status: "Provisional", desc: "Third-party assurance provider for ESG data verification." },
            { org: "KPMG", status: "Provisional", desc: "Third-party assurance provider for ESG data verification." },
            { org: "EY", status: "Provisional", desc: "Third-party assurance provider for ESG data verification." },
          ]).map((item, i) => (
            <AnimatedItem key={item.org} delay={i * 80} className="border border-border rounded-lg p-4 flex items-start gap-3">
              <Shield size={20} className="text-env shrink-0" />
              <div>
                <p className="text-xs font-semibold">{item.org}</p>
                <span className="text-xs text-muted">{item.status}</span>
                <p className="text-xs text-muted mt-1">{item.desc}</p>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      {/* Ratings, Certifications, Pledges */}
      <AnimatedCard delay={250}>
        <h2 className="text-sm font-semibold mb-4">Ratings, Certifications, Pledges & Indexes</h2>
        <div className="flex gap-2 mb-4">
          <select className="text-xs border border-border rounded-lg px-2 py-1"><option>Pledges</option></select>
          <select className="text-xs border border-border rounded-lg px-2 py-1"><option>By Organization</option></select>
          <select className="text-xs border border-border rounded-lg px-2 py-1"><option>Current</option></select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {(isWalmart ? walmartPledges : [
            { title: "Net Zero Pledge", desc: "Commitment to sustainability standards and frameworks." },
            { title: "Science Based Targets", desc: "Commitment to sustainability standards and frameworks." },
            { title: "UN Global Compact", desc: "Commitment to sustainability standards and frameworks." },
            { title: "RE100 Commitment", desc: "Commitment to sustainability standards and frameworks." },
          ]).map((item, i) => (
            <AnimatedItem key={item.title} delay={i * 80} className="border border-border rounded-lg p-4">
              <p className="text-xs font-semibold">{item.title}</p>
              <p className="text-xs text-muted mt-1">{item.desc}</p>
            </AnimatedItem>
          ))}
        </div>
        <button className="text-xs text-social hover:underline mt-3">See all</button>
      </AnimatedCard>
    </div>
  );
}

/* ─────────── PHILANTHROPY TAB ─────────── */
function PhilanthropyTab({ company }: { company: typeof companies[0] }) {
  const isWalmart = company.id === "walmart";

  const walmartPrograms = [
    { title: "Walmart.org", desc: "Global philanthropic arm delivering $2B annually in cash and in-kind donations across disaster response, hunger relief, and workforce development." },
    { title: "Spark Good", desc: "Platform connecting 55,400 community organizations with customers, enabling $111M in customer donations and $14.2M in match donations." },
    { title: "Center for Racial Equity", desc: "$100M five-year initiative addressing systemic racism through philanthropic investments in education, criminal justice, and economic opportunity." },
    { title: "Live Better U", desc: "Education benefit program with 41,700 enrollees providing debt-free college and skills training for associates." },
    { title: "Acres for America", desc: "Partnership with the National Fish and Wildlife Foundation conserving 2 million acres of critical wildlife habitat since 2005." },
    { title: "Disaster Response", desc: "$24.3M committed to global disaster recovery and preparedness, with 178 truckloads of supplies for Hurricanes Helene/Milton alone." },
  ];

  const defaultPrograms = [
    { title: "Innovation", desc: "Supporting breakthrough technologies in sustainability and clean energy transition." },
    { title: "Social Impact", desc: "Community investment programs addressing education, health, and workforce development." },
    { title: "Sustainability", desc: "Environmental conservation and restoration projects in key ecosystems." },
    { title: "Advisory", desc: "Pro bono consulting for nonprofits and social enterprises on ESG strategy." },
  ];

  return (
    <div className="space-y-6">
      <AnimatedCard>
        <h2 className="text-sm font-semibold mb-2">Overview</h2>
        <p className="text-sm text-muted leading-relaxed">{isWalmart ? "Walmart.org channels the company's strengths to help people live better. Through philanthropy, volunteerism, and the business itself, Walmart serves communities and creates opportunity for associates and beyond." : company.mission}</p>
      </AnimatedCard>

      {/* Giving Summary (Walmart) */}
      {isWalmart && (
        <AnimatedCard delay={100}>
          <h2 className="text-sm font-semibold mb-4">FY2025 Giving Summary</h2>
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: "Total Giving", value: "$2.0B", sub: "Cash + In-kind" },
              { label: "Cash Donations", value: "$282M", sub: "Global" },
              { label: "In-Kind Donations", value: "$1.72B", sub: "Global" },
              { label: "Customer Donations", value: "$111M", sub: "U.S. via Spark Good" },
              { label: "Volunteer Hours", value: "295K", sub: "U.S. associates" },
              { label: "Food Donated", value: "855M lbs", sub: "97.7% store participation" },
              { label: "Local Facility Grants", value: "$54.6M", sub: "U.S. & Canada" },
              { label: "Community Murals", value: "1,680", sub: "Across the U.S." },
            ].map((item, i) => (
              <AnimatedItem key={item.label} delay={i * 80} className="text-center border border-border rounded-lg p-3">
                <p className="text-lg font-bold text-env">{item.value}</p>
                <p className="text-xs font-medium">{item.label}</p>
                <p className="text-xs text-muted">{item.sub}</p>
              </AnimatedItem>
            ))}
          </div>
        </AnimatedCard>
      )}

      <AnimatedCard delay={150}>
        <h2 className="text-sm font-semibold mb-4">Programs & Initiatives</h2>
        <div className="grid grid-cols-2 gap-4">
          {(isWalmart ? walmartPrograms : defaultPrograms).map((p, i) => (
            <AnimatedItem key={p.title} delay={i * 80} className="border border-border rounded-lg p-4">
              <h3 className="text-xs font-semibold mb-2">{p.title}</h3>
              <p className="text-xs text-muted">{p.desc}</p>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      <AnimatedCard delay={200}>
        <h2 className="text-sm font-semibold mb-4">Charitable Giving</h2>
        <p className="text-sm text-muted mb-4">{isWalmart ? "Walmart contributes through direct grants, in-kind product donations, associate matching programs, and customer-facing giving platforms." : company.mission.slice(0, 100) + "..."}</p>
        <div className="space-y-4">
          {(isWalmart ? [
            { amount: "$1.72B", label: "In-Kind Donations (FY2025)", desc: "Product donations including 855M lbs of food to food banks and hunger relief organizations globally." },
            { amount: "$282M", label: "Cash Donations (FY2025)", desc: "Direct grants to nonprofits, disaster response organizations, and community development programs." },
            { amount: "$24.3M", label: "Disaster Response (2024)", desc: "Hurricane relief, mobile generators powering facilities for 65,100 hours, and community resilience investments." },
          ] : [
            { amount: "$10k", label: "Annual Give (in-kind)", desc: "Technology donations, volunteer hours, and pro bono services." },
            { amount: "$100k", label: "Annual Give (financial)", desc: "Direct grants and donations to environmental and social causes." },
          ]).map((item, i) => (
            <AnimatedItem key={item.label} delay={i * 80} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center shrink-0">
                <DollarSign size={16} className="text-env" />
              </div>
              <div>
                <p className="text-xs font-semibold">{item.amount} — {item.label}</p>
                <p className="text-xs text-muted">{item.desc}</p>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      <AnimatedCard delay={250}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Partnerships</h2>
          <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
            Sort By <ChevronDown size={12} />
          </button>
        </div>
        <div className="grid grid-cols-5 gap-3">
          {companies.slice(0, 5).map((c, i) => (
            <AnimatedItem key={`${c.id}-${i}`} delay={i * 80} className="flex flex-col items-center gap-2 border border-border rounded-lg p-3">
              <CompanyLogo company={c.logo} size={28} />
              <span className="text-xs font-medium text-center">{c.name}</span>
              <button className="text-xs text-social hover:underline">See ratings</button>
            </AnimatedItem>
          ))}
        </div>
        <button className="text-xs text-muted hover:text-foreground flex items-center gap-1 mt-4">
          See more <ArrowRight size={12} />
        </button>
      </AnimatedCard>
    </div>
  );
}

/* ─────────── FINANCES TAB ─────────── */
function FinancesTab({ company }: { company: typeof companies[0] }) {
  const isWalmart = company.id === "walmart";
  const execs = isWalmart ? walmartExecutives.slice(0, 5) : executives.slice(0, 5);

  return (
    <div className="space-y-6">
      <AnimatedCard>
        <h2 className="text-sm font-semibold mb-4">Overview</h2>
        <div className="grid grid-cols-4 gap-4 text-xs">
          {[
            { label: "Ticker", value: company.ticker || "N/A" },
            { label: "Stock Price", value: company.stockPrice || "N/A" },
            { label: "Annual Revenue", value: company.annualRevenue },
            { label: "Type", value: company.type },
          ].map((item, i) => (
            <AnimatedItem key={item.label} delay={i * 60}>
              <span className="text-muted">{item.label}</span>
              <p className="font-medium mt-1">{item.value}</p>
            </AnimatedItem>
          ))}
        </div>
        {isWalmart && (
          <div className="grid grid-cols-4 gap-4 text-xs mt-4 pt-4 border-t border-border">
            {[
              { label: "Income-Based Taxes (FY2025)", value: "$5.88B" },
              { label: "Store Remodel Investment", value: "$5.55B" },
              { label: "401(k) Company Match", value: "$1.82B" },
              { label: "U.S. Manufacturing Sourced", value: "$176B since 2021" },
            ].map((item, i) => (
              <AnimatedItem key={item.label} delay={400 + i * 80}>
                <span className="text-muted">{item.label}</span>
                <p className="font-medium mt-1">{item.value}</p>
              </AnimatedItem>
            ))}
          </div>
        )}
      </AnimatedCard>

      <AnimatedCard delay={100}>
        <h2 className="text-sm font-semibold mb-4">{isWalmart ? "Leadership" : "Executive Compensation"}</h2>
        <div className="flex gap-4 overflow-x-auto">
          {execs.map((exec, i) => (
            <AnimatedItem key={i} delay={i * 60} className="shrink-0 text-center w-20">
              <Avatar name={exec.name} src={exec.image} size={56} className="mx-auto mb-2" />
              <p className="text-xs font-medium leading-tight">{exec.name}</p>
              <p className="text-xs text-muted leading-tight mt-0.5">{exec.title}</p>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      {/* Workforce Economics (Walmart) */}
      {isWalmart && (
        <AnimatedCard delay={150}>
          <h2 className="text-sm font-semibold mb-4">Workforce Economics</h2>
          <div className="grid grid-cols-3 gap-4 text-xs">
            {[
              { label: "Avg Starting Wage", value: "$15.75/hr" },
              { label: "Avg Hourly Wage", value: "$17.75/hr" },
              { label: "Avg Total Compensation", value: "$22.50/hr" },
              { label: "Associates with 401(k)", value: "860,000" },
              { label: "Stock Ownership (FT)", value: "43.6%" },
              { label: "Salaried Mgmt Pay", value: ">$100K/yr" },
            ].map((item, i) => (
              <AnimatedItem key={item.label} delay={i * 80} className="border border-border rounded-lg p-3">
                <p className="text-muted">{item.label}</p>
                <p className="font-bold text-base mt-1">{item.value}</p>
              </AnimatedItem>
            ))}
          </div>
        </AnimatedCard>
      )}

      <AnimatedCard delay={200}>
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
      </AnimatedCard>

      <AnimatedCard delay={250}>
        <h2 className="text-sm font-semibold mb-2">Political Disclosure</h2>
        <p className="text-sm text-muted mb-4">{isWalmart ? "Walmart publicly discloses federal lobbying expenditures and political contributions, maintaining transparency in public policy engagement." : company.mission.slice(0, 120) + "..."}</p>
        <div className="space-y-4">
          <AnimatedItem delay={0} className="flex items-start gap-3">
            <span className="px-2 py-1 bg-amber-50 text-gov rounded text-xs font-bold">{isWalmart ? "$7.24M" : "$10k"}</span>
            <div>
              <p className="text-xs font-semibold">{isWalmart ? "Federal Lobbying (2024)" : "Political Direct"}</p>
              <p className="text-xs text-muted">{isWalmart ? "Federal lobbying expenses reported for calendar year 2024." : "Direct political contributions and PAC spending disclosures."}</p>
            </div>
          </AnimatedItem>
          <AnimatedItem delay={80} className="flex items-start gap-3">
            <span className="px-2 py-1 bg-amber-50 text-gov rounded text-xs font-bold">{isWalmart ? ">$15B" : "$100k"}</span>
            <div>
              <p className="text-xs font-semibold">{isWalmart ? "Global Taxes Paid (FY2023-25)" : "Endorsements"}</p>
              <p className="text-xs text-muted">{isWalmart ? "Income-based taxes paid globally over three fiscal years (FY2023-FY2025)." : "Public endorsements and advocacy spending for policy initiatives."}</p>
            </div>
          </AnimatedItem>
        </div>
      </AnimatedCard>
    </div>
  );
}

/* ─────────── REVIEWS TAB ─────────── */
function ReviewsTab({ company }: { company: typeof companies[0] }) {
  const isWalmart = company.id === "walmart";
  const companyReviews = isWalmart ? walmartReviews : reviews;
  const tags = isWalmart ? ["Supply Chain", "Philanthropy", "Climate Goals", "Workforce"] : ["Compliance", "Work-Life Balance", "Flexible"];

  return (
    <div className="space-y-6">
      {/* Summary */}
      <AnimatedCard>
        <h2 className="text-sm font-semibold mb-4">Reviews Summary</h2>
        <div className="flex items-center gap-6 mb-4">
          <div>
            <p className="text-xs text-muted mb-1">Average Rating</p>
            <div className="flex items-center gap-2">
              <AnimatedCounter value={String(company.averageRating)} className="text-3xl font-bold" />
              <StarRating rating={Math.round(company.averageRating || 0)} size={20} />
            </div>
          </div>
          <div>
            <AnimatedCounter value={company.reviewCount?.toLocaleString() || "0"} className="text-2xl font-bold" />
            <p className="text-xs text-muted">Reviews</p>
          </div>
        </div>
        <div className="flex gap-2 mb-4">
          {tags.map((t) => (
            <span key={t} className="px-2 py-1 text-xs rounded-full bg-gray-50 border border-border">{t}</span>
          ))}
        </div>
        <div className="space-y-2">
          <ESGPercentageBar label="Environmental" color="bg-env" percentage={isWalmart ? 42 : 38} />
          <ESGPercentageBar label="Social" color="bg-social" percentage={isWalmart ? 38 : 35} />
          <ESGPercentageBar label="Governance" color="bg-gov" percentage={isWalmart ? 20 : 27} />
        </div>
      </AnimatedCard>

      {/* Top ratings */}
      <AnimatedCard delay={100}>
        <h2 className="text-sm font-semibold mb-4">Top Ratings</h2>
        <div className="grid grid-cols-2 gap-4">
          {companyReviews.slice(0, 2).map((r, i) => (
            <AnimatedItem key={r.id} delay={i * 80} className="bg-emerald-50/50 rounded-lg p-4 border border-emerald-100">
              <p className="text-xs text-muted italic mb-2">&ldquo;{r.text}&rdquo;</p>
              <p className="text-xs font-medium">{r.author}</p>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>

      {/* Leave review */}
      <AnimatedCard delay={150}>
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
      </AnimatedCard>

      {/* Reviews list */}
      <AnimatedCard delay={200}>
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
          {companyReviews.map((r, i) => (
            <AnimatedItem key={r.id} delay={i * 80} className="border-b border-border pb-4 last:border-0">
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
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>
    </div>
  );
}

/* ─────────── INSIGHTS TAB ─────────── */
function InsightsTab({ company }: { company: typeof companies[0] }) {
  const isWalmart = company.id === "walmart";
  const barData = isWalmart ? [
    { name: "Walmart", values: [78, 72, 68] },
    { name: "Costco", values: [72, 65, 70] },
    { name: "Target", values: [70, 68, 65] },
    { name: "Patagonia", values: [90, 85, 75] },
    { name: "Unilever", values: [75, 70, 72] },
  ] : [
    { name: company.name, values: [75, 60, 80] },
    { name: "USC", values: [65, 70, 55] },
    { name: "Figma", values: [80, 50, 70] },
    { name: "Patagonia", values: [90, 85, 75] },
    { name: "Unilever", values: [70, 65, 60] },
  ];

  return (
    <div className="space-y-6">
      <AnimatedCard>
        <h2 className="text-sm font-semibold mb-2">Benchmark Tool</h2>
        <p className="text-sm text-muted mb-4">Compare {company.name} against industry peers on ESG transparency and performance metrics.</p>
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted">Related Companies</span>
          {companies.slice(0, 3).map((c, i) => (
            <AnimatedItem key={c.id} delay={i * 80}>
              <Link href={`/company/${c.id}`} className="flex items-center gap-1 px-2 py-1 rounded border border-border text-xs hover:bg-hover transition-colors">
                <CompanyLogo company={c.logo} size={16} />
                {c.name}
              </Link>
            </AnimatedItem>
          ))}
          <button className="text-xs text-social hover:underline flex items-center gap-1">More <ArrowRight size={10} /></button>
        </div>
      </AnimatedCard>

      <AnimatedCard delay={100}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Insights</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 text-xs font-medium bg-env text-white rounded-full">Transparency Score</button>
            <button className="px-3 py-1 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">Ratings</button>
            <select className="text-xs border border-border rounded-lg px-2 py-1 ml-2"><option>All Sectors</option></select>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mb-3 text-xs">
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-env/60" /><span className="text-muted">Environmental</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-social/60" /><span className="text-muted">Social</span></div>
          <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-gov/60" /><span className="text-muted">Governance</span></div>
        </div>

        {/* Bar chart */}
        <InsightsBarChart data={barData} />
      </AnimatedCard>

      <AnimatedCard delay={200}>
        <h2 className="text-sm font-semibold mb-2">Summary</h2>
        <p className="text-sm text-muted mb-4">{isWalmart ? "Walmart demonstrates strong environmental performance through Project Gigaton and renewable energy investments, with notable social impact via workforce development and philanthropy. Governance transparency meets industry standards." : `Based on available data, ${company.name} demonstrates strong performance relative to industry peers in environmental transparency and governance practices.`}</p>
        <div className="flex gap-6">
          {[
            { icon: FileText, label: "Reports", count: 50 },
            { icon: Star, label: "Ratings", count: 50 },
            { icon: Award, label: "Certifications", count: 50 },
          ].map(({ icon: Icon, label, count }, i) => (
            <AnimatedItem key={label} delay={i * 80} className="flex items-center gap-2">
              <Icon size={16} className="text-muted" />
              <AnimatedCounter value={String(count)} className="text-lg font-bold" />
              <span className="text-xs text-muted">{label}</span>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedCard>
    </div>
  );
}

/* ─────────── NEWS TAB ─────────── */
function NewsTab({ company }: { company: typeof companies[0] }) {
  const isWalmart = company.id === "walmart";
  const companyArticles = isWalmart ? walmartArticles : articles;

  return (
    <div className="space-y-6">
      <AnimatedCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">News</h2>
          <button className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium border border-border rounded-full hover:bg-hover transition-colors">
            Follow <ChevronDown size={12} />
          </button>
        </div>
        <div className="space-y-4">
          {companyArticles.map((article, i) => (
            <AnimatedItem key={article.id} delay={i * 80} className="flex gap-4 border-b border-border pb-4 last:border-0">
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
            </AnimatedItem>
          ))}
        </div>
        <button className="text-xs text-muted hover:text-foreground flex items-center gap-1 mt-3">
          See more <ArrowRight size={12} />
        </button>
      </AnimatedCard>

      <AnimatedCard delay={100}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold">Posts</h2>
          <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground">
            Sort <ChevronDown size={12} />
          </button>
        </div>
        <div className="space-y-4">
          {(isWalmart ? [
          "How Walmart's Project Gigaton Is Reshaping Supplier Sustainability",
          "Inside Walmart's $803M Associate Training Investment",
          "Walmart's Path to Zero Emissions: Progress and Challenges",
        ] : [
          "How AI is Transforming ESG Data Analysis",
          "Building Transparent Supply Chains",
          "The Future of Corporate Accountability",
        ]).map((title, i) => (
            <AnimatedItem key={title} delay={i * 80} className="flex gap-4 border-b border-border pb-4 last:border-0">
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold mb-1">{title}</h3>
                <p className="text-xs text-muted mb-1">March {28 - i * 5}, 2026</p>
                <p className="text-xs text-muted line-clamp-2">{isWalmart ? "Analyzing Walmart's ESG initiatives, workforce investments, and sustainability strategy across its global retail operations." : "Exploring how artificial intelligence and sustainability metrics are transforming the way organizations approach ESG reporting and accountability."}</p>
                <button className="flex items-center gap-1 text-xs text-muted hover:text-foreground mt-2">
                  <Pencil size={12} /> Leave a comment
                </button>
              </div>
              <div className="w-24 h-20 bg-gradient-to-br from-amber-100 to-emerald-100 rounded-lg shrink-0" />
            </AnimatedItem>
          ))}
        </div>
        <button className="text-xs text-muted hover:text-foreground flex items-center gap-1 mt-3">
          See more <ArrowRight size={12} />
        </button>
      </AnimatedCard>
    </div>
  );
}
